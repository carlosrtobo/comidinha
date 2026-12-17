# Tokaido — Engenharia reversa para uma versão digital

> Relatório técnico-funcional: todas as mecânicas, regras, conteúdos, casos-limite
> e a arquitetura necessária para implementar o jogo em software.

**Ficha do jogo**

| Campo | Valor |
|---|---|
| Autor | Antoine Bauza |
| Arte | Xavier Gueniffey Durin |
| Editora original | Funforge (2012) |
| Jogadores | 2 a 5 (ótimo com 3–5) |
| Duração | ~45 min |
| Idade | 8+ |
| Mecânicas centrais | movimento com ordem de turno pela posição ("último joga"), coleção de conjuntos (set collection), draft aberto de cartas, maiorias (templo e conquistas), pontuação imediata |
| Versão digital oficial existente | *Tokaido* (Funforge Digital, 2016 — PC/iOS/Android), útil como referência de UX |
| Expansões | *Crossroads* (Encruzilhadas), *Matsuri*, edição *Deluxe*/*Collector*, e o spin-off *Tokaido Duo* |

> ⚠️ **Sobre as fontes.** A página da Ludopedia não abriu a partir deste ambiente
> (o domínio está bloqueado pela rede da sessão). O relatório foi montado a partir
> das regras publicadas do jogo base. Os números marcados com **(verificar)** —
> quantidade exata de cartas e moedas iniciais de alguns viajantes — precisam ser
> conferidos com o manual físico antes de virarem dado no código. Tudo que é
> **regra** está descrito de forma que dá para parametrizar, então corrigir um número
> não exige mexer no motor.

---

## 1. O jogo em uma frase

Cada jogador é um viajante percorrendo a estrada Tōkaidō, de Kyoto a Edo. Em vez de
correr, o jogo recompensa **aproveitar a viagem**: quem está mais atrás sempre joga,
então avançar muito rápido significa perder paradas. Vence quem acumular mais pontos
com paisagens, comida, lembranças, encontros, banhos termais e doações.

O motor do jogo é a **tensão entre tempo e oportunidade**: cada casa onde você para
é uma casa que tirou do oponente; cada casa que você pula é uma ação que você
perdeu para sempre.

---

## 2. Componentes (e como viram dados)

| Componente físico | Quantidade | Entidade digital |
|---|---|---|
| Tabuleiro (estrada com casas) | 1 | `Board` — lista ordenada de `Space` |
| Viajantes (personagens com poder) | 10 | `TravelerDef` |
| Peões + marcadores de pontos | 5 cores | `Player.color`, `Player.position`, `Player.score` |
| Cartas de Panorama (Mar, Montanha, Arrozal) | Mar 1–5, Montanha 1–4, Arrozal 1–3, várias cópias de cada seção **(verificar)** | `PanoramaPiece` |
| Cartas de Lembrança (souvenir) | 24 **(verificar)** em 4 famílias | `SouvenirCard` |
| Cartas de Refeição | 25 **(verificar)** | `MealCard` |
| Cartas de Fonte Termal | 12 **(verificar)** — valem 2 ou 3 | `HotSpringCard` |
| Cartas de Encontro | 14 **(verificar)** | `EncounterCard` |
| Cartas de Conquista | 3 de panorama + 4 de fim de jogo | `Achievement` |
| Moedas | — | `Player.coins` (inteiro) |
| Templo (área de doações) | 1 | `Temple.donations: Map<PlayerId, number>` |

---

## 3. O tabuleiro

### 3.1 Estrutura

A estrada é uma sequência linear de casas, dividida em **4 trechos** por
**Estalagens** (Relais):

```
Kyoto (início) → [trecho 1] → Estalagem 1 → [trecho 2] → Estalagem 2
               → [trecho 3] → Estalagem 3 → [trecho 4] → Edo (fim, também é estalagem)
```

Cada trecho tem uma mistura de tipos de casa. Para a versão digital, o tabuleiro deve
ser **dado (JSON)**, não código — isso permite reproduzir o tabuleiro oficial,
testar tabuleiros alternativos e criar o seu próprio mundo.

### 3.2 Casas simples e duplas

- Algumas casas têm **dois lugares**. O segundo lugar só fica disponível em partidas de
  **4 ou 5 jogadores**. Em 2–3 jogadores, toda casa comporta apenas um viajante.
- Na casa dupla, quem chega primeiro ocupa o lugar principal (na estrada); quem chega
  depois ocupa o lugar lateral e é considerado **mais atrás** (portanto joga antes).
- Estalagens comportam **todos** os jogadores, em fila, por ordem de chegada.

```ts
type SpaceType =
  | 'inn' | 'village' | 'farm'
  | 'panorama_sea' | 'panorama_mountain' | 'panorama_paddy'
  | 'hot_spring' | 'temple' | 'encounter';

interface Space {
  index: number;          // posição na estrada
  type: SpaceType;
  capacity: 1 | 2 | 'all'; // 'all' só para estalagens
  minPlayersForSecondSlot?: 4; // casas duplas
}
```

---

## 4. Preparação da partida

1. Cada jogador recebe **2 viajantes aleatórios** e escolhe **1** (o outro volta à caixa).
2. Cada jogador recebe as moedas iniciais indicadas no seu viajante.
3. Embaralhar separadamente: lembranças, refeições, fontes termais, encontros.
   Panoramas ficam em pilhas abertas, ordenadas por seção.
4. Conquistas ficam disponíveis ao lado do tabuleiro.
5. Peões são colocados em Kyoto em ordem aleatória (fila da estalagem inicial).
6. Marcadores de ponto em 0.

**Digital:** a escolha de viajante é uma tela de draft simultâneo (todos escolhem
ao mesmo tempo, revela junto). A semente aleatória (`seed`) deve ser salva no estado
para permitir replays, desfazer e depuração.

---

## 5. Regra de turno (o coração do jogo)

### 5.1 Quem joga

Não existe ordem fixa. **Joga sempre o viajante mais atrás na estrada.**

- Se dois estão na mesma casa dupla, joga o que está no lugar lateral (chegou depois).
- Na estalagem, joga primeiro quem **chegou por último** (o último da fila).
- Um jogador pode jogar várias vezes seguidas, enquanto continuar sendo o último.

```ts
function nextPlayer(state: GameState): PlayerId {
  // ordenar por (posição crescente, ordem de chegada decrescente)
  return [...state.players]
    .sort((a, b) => a.position - b.position || b.arrivalOrder - a.arrivalOrder)[0].id;
}
```

`arrivalOrder` é um contador global que incrementa toda vez que alguém entra numa
casa — resolve todos os desempates de uma vez.

### 5.2 Movimento

O jogador ativo avança **para qualquer casa livre à frente**, quantas quiser, com
duas restrições:

1. **Não pode passar de uma estalagem.** Toda estalagem é parada obrigatória para
   todos os jogadores.
2. **Não pode parar numa casa ocupada** (lugar livre só se for casa dupla com 4–5
   jogadores e o segundo lugar estiver vago).
3. **Não pode parar numa casa de panorama** cujo panorama ele já completou
   (ver 6.3). *Casa de fonte, aldeia etc. não têm essa restrição.*

Após parar, resolve-se **imediatamente** o efeito da casa (seção 6).

```ts
function legalMoves(state, playerId): number[] {
  const p = player(state, playerId);
  const nextInn = state.board.findIndex(s => s.index > p.position && s.type === 'inn');
  return state.board
    .filter(s => s.index > p.position && s.index <= nextInn)
    .filter(s => hasFreeSlot(state, s))
    .filter(s => !isCompletedPanorama(p, s))
    .map(s => s.index);
}
```

> **Caso-limite:** é possível um jogador não ter movimento legal além da estalagem —
> a estalagem sempre está disponível (capacidade = todos), então sempre existe pelo
> menos um movimento. O motor deve garantir isso nos testes.

### 5.3 Fim de trecho

Quando **todos** os jogadores chegam à estalagem, o trecho termina. A partida segue
com o último a chegar saindo primeiro.

---

## 6. Efeitos de cada tipo de casa

### 6.1 Aldeia (lembranças / souvenirs)

- Revela as **3 cartas do topo** do baralho de lembranças.
- O jogador compra **quantas quiser** (0 a 3), pagando o preço de cada uma (1 a 3 moedas).
- As não compradas vão para o **fundo** do baralho.

**Pontuação de lembranças (imediata, por conjunto):**

Existem 4 famílias: **Pequenos objetos, Roupas, Arte, Comida & Bebida**.
O jogador monta "conjuntos" — cada conjunto aceita no máximo 1 carta de cada família.

| Carta no conjunto | Pontos que ela vale |
|---|---|
| 1ª família distinta | 1 |
| 2ª família distinta | 3 |
| 3ª família distinta | 5 |
| 4ª família distinta | 7 |

Ou seja, um conjunto completo vale 1+3+5+7 = **16**. Se o jogador compra uma família
que já existe em todos os conjuntos abertos, inicia um novo conjunto (vale 1).

**Digital:** o jogador pode querer escolher em qual conjunto a carta entra. A regra
que maximiza pontos é "coloque no conjunto aberto que ainda não tem essa família e
que tem mais cartas". Recomendação: alocar automaticamente com esse algoritmo guloso
(é ótimo para esse sistema de pontos) e mostrar a alocação na UI.

### 6.2 Fazenda

- Ganha **3 moedas**. Nada mais.

### 6.3 Panoramas (Mar, Montanha, Arrozal)

- Três paisagens de tamanhos diferentes: **Arrozal = 3 seções**, **Montanha = 4**,
  **Mar = 5**.
- Ao parar na casa, o jogador pega **a próxima seção** do seu panorama daquele tipo
  (sempre em ordem: 1, depois 2, depois 3...).
- A seção *n* vale **n pontos** (Arrozal completo = 1+2+3 = 6; Montanha = 10; Mar = 15).
- Quem **completar primeiro** cada panorama ganha a conquista correspondente: **+3 pontos**.
- Panorama completo bloqueia a parada naquele tipo de casa para aquele jogador.

### 6.4 Fonte termal

- Compra 1 carta do baralho de fontes: vale **2 ou 3 pontos** (sorte).

### 6.5 Templo

- O jogador doa **1, 2 ou 3 moedas** (mínimo 1 — doar é obrigatório se parar, desde que
  tenha moeda; se tiver 0, não doa **(verificar se pode parar com 0)**).
- Cada moeda doada = **1 ponto imediato**.
- As moedas ficam registradas no templo para a premiação final (seção 8).

### 6.6 Encontro

Compra 1 carta de encontro e aplica imediatamente:

| Encontro | Efeito |
|---|---|
| Guia (Annaibito) — versões Mar, Montanha, Arrozal | Ganha a próxima seção do panorama indicado (pontua normalmente e conta para a conquista). Se já completou esse panorama, **(verificar)** a regra alternativa |
| Artesão (Shokunin) | Ganha a carta do topo do baralho de lembranças, de graça |
| Samurai | +3 pontos |
| Nobre (Kuge) | +3 moedas |
| Sacerdotisa (Miko) | Doa 1 moeda **do banco** ao templo em seu nome (+1 ponto) |

### 6.7 Estalagem (refeição)

- Ao entrar na estalagem, se o jogador é o **primeiro** a chegar, ele revela
  **(nº de jogadores + 1)** cartas de refeição.
- Cada jogador, ao chegar, pode comprar **uma** refeição do que estiver disponível,
  pagando o preço (1 a 3 moedas). Cada refeição vale **6 pontos**.
- **Não pode comer o mesmo prato duas vezes** na viagem.
- Comer é opcional. Sobras voltam ao fundo do baralho quando o trecho termina.

---

## 7. Viajantes (poderes assimétricos)

| Viajante | Moedas iniciais **(verificar)** | Poder |
|---|---|---|
| Chuubei (mensageiro) | 4 | Em cada estalagem, compra 1 carta de encontro e aplica |
| Hiroshige (artista) | 3 | Em cada estalagem, ganha a próxima seção de um panorama à escolha |
| Hirotada (sacerdote) | 8 | Em cada templo, doa 1 moeda extra **do banco** (+1 ponto) |
| Kinko (ronin) | 7 | Refeições custam 1 moeda a menos |
| Mitsukuni (ancião) | 6 | No fim, +1 ponto por cada carta de conquista e por cada fonte termal |
| Sasayakko (gueixa) | 5 | Na aldeia, ao comprar 2+ lembranças, a mais barata sai de graça |
| Satsuki (órfã) | 2 | Na estalagem, recebe de graça a carta do topo das refeições (pode recusar e comprar normalmente) |
| Umegae (artista de rua) | 5 | Em cada encontro, +1 moeda e +1 ponto |
| Yoshiyasu (funcionário) | 9 | No encontro, compra 2 cartas e escolhe 1 |
| Zen-emon (mercador) | 6 | Na aldeia, compra 1 lembrança por apenas 1 moeda |

**Arquitetura:** poderes devem ser implementados como **ganchos (hooks)** no motor,
não como `if (traveler === 'kinko')` espalhado pelo código:

```ts
interface TravelerDef {
  id: string;
  startingCoins: number;
  hooks: Partial<{
    onInnArrive(ctx): void;
    modifyMealCost(cost: number): number;
    onTempleDonate(ctx): void;
    onVillageBuy(ctx): PurchasePlan;
    onEncounterDraw(ctx): EncounterChoice;
    onEncounterResolved(ctx): void;
    endGameBonus(player): number;
  }>;
}
```

Isso é o que torna expansões (Crossroads, novos personagens) baratas de adicionar.

---

## 8. Fim de jogo e pontuação final

A partida termina quando **todos os jogadores chegam a Edo** e fazem a última refeição.

Pontuação final (além do que já foi marcado durante o jogo):

1. **Templo** — ranking de doações totais:
   - 1º lugar: **10** · 2º: **7** · 3º: **4** · demais que doaram ≥1: **2**
   - Quem não doou nada não recebe.
   - Empate: todos os empatados recebem a pontuação da posição **(verificar regra
     exata de empate no manual)**.
2. **Conquistas de fim de jogo** — **3 pontos** cada, empatados recebem todos:
   - **Gourmet** — quem gastou mais moedas em refeições
   - **Banhista** — quem tem mais cartas de fonte termal
   - **Tagarela** — quem tem mais cartas de encontro
   - **Colecionador** — quem tem mais cartas de lembrança
3. Bônus de viajante (Mitsukuni).

**Desempate final:** mais cartas de conquista **(verificar)**.

---

## 9. Variante de 2 jogadores

O jogo base inclui um **viajante neutro** (sem poder) que ocupa casas e bloqueia.
Quando o neutro é o último na estrada, um dos jogadores o move **(verificar quem
decide e as restrições de movimento)**. Digital: tratar como `Player` com
`controller: 'neutral'` e uma política de movimento simples.

---

## 10. Máquina de estados

```
SETUP
  └─ TRAVELER_DRAFT (simultâneo)
       └─ ROUND_LOOP
            ├─ DETERMINE_ACTIVE (quem está mais atrás)
            ├─ CHOOSE_MOVE (input do jogador / IA)
            ├─ RESOLVE_SPACE
            │    ├─ VILLAGE_SHOP (input: quais comprar)
            │    ├─ TEMPLE_DONATE (input: 1–3)
            │    ├─ ENCOUNTER (input só se Yoshiyasu / Hiroshige)
            │    ├─ INN_MEAL (input: qual refeição ou nenhuma)
            │    └─ automáticos (fazenda, panorama, fonte)
            ├─ CHECK_ACHIEVEMENTS (panoramas)
            └─ se todos na estalagem → END_OF_SEGMENT
                   └─ se estalagem = Edo → END_GAME_SCORING → RESULTS
```

Toda ação é um **comando** serializável:

```ts
type Action =
  | { type: 'PICK_TRAVELER'; player: Id; traveler: string }
  | { type: 'MOVE'; player: Id; to: number }
  | { type: 'BUY_SOUVENIRS'; player: Id; cardIds: string[] }
  | { type: 'DONATE'; player: Id; amount: 1 | 2 | 3 }
  | { type: 'CHOOSE_ENCOUNTER'; player: Id; cardId: string }
  | { type: 'CHOOSE_PANORAMA'; player: Id; kind: PanoramaKind }
  | { type: 'BUY_MEAL'; player: Id; cardId: string | null };

function reduce(state: GameState, action: Action): GameState; // função pura
```

Função pura + ações serializáveis = de graça: **desfazer**, **replay**, **salvar/carregar**,
**multijogador em rede** (só trafegam ações), **testes determinísticos**.

---

## 11. Modelo de estado completo

```ts
interface GameState {
  seed: string;
  rngCursor: number;
  board: Space[];
  players: Player[];
  decks: {
    souvenirs: CardId[]; meals: CardId[];
    hotSprings: CardId[]; encounters: CardId[];
  };
  revealed: { mealsAtInn: CardId[]; village: CardId[] }; // cartas abertas no momento
  temple: Record<PlayerId, number>;
  achievementsClaimed: Partial<Record<'sea'|'mountain'|'paddy', PlayerId>>;
  arrivalCounter: number;
  phase: Phase;
  pendingInput?: PendingInput; // o que o motor está esperando
  log: LogEntry[];
}

interface Player {
  id: string;
  traveler: string;
  controller: 'human' | 'ai' | 'neutral' | 'remote';
  position: number;
  arrivalOrder: number;
  coins: number;
  score: number;
  panoramas: { sea: number; mountain: number; paddy: number }; // seções obtidas
  souvenirs: CardId[][];   // lista de conjuntos
  mealsEaten: CardId[];
  moneySpentOnMeals: number;
  hotSprings: CardId[];
  encounters: CardId[];
  achievements: string[];
}
```

Obs.: as moedas **gastas em refeição** precisam de um contador próprio (conquista
Gourmet) — não dá para derivar do preço impresso se houver descontos (Kinko).
Confirmar no manual se o Gourmet conta o preço pago ou o preço impresso.

---

## 12. Inteligência artificial (bots)

O jogo tem informação quase completa e baixo fator de ramificação (≤ ~10 movimentos
por turno), o que torna a IA viável sem aprendizado de máquina.

**Nível fácil:** escolhe aleatoriamente entre os movimentos legais, com viés para
casas próximas.

**Nível médio — heurística de valor por casa:**

```
valor(casa) = ganho_esperado(casa)
            − custo_tempo × (distância − 1)        // casas puladas = ações perdidas
            + bônus_negação × valor_para_oponente(casa)
```

- `ganho_esperado` usa o estado do jogador: próxima seção de panorama vale n,
  aldeia vale o melhor encaixe esperado em conjunto, templo considera a corrida
  pelo ranking, fazenda vale mais quando está sem moedas antes de estalagem etc.
- Ajuste de pesos por viajante (Kinko valoriza moedas para comer; Mitsukuni
  persegue conquistas e fontes).

**Nível difícil:** Monte Carlo (MCTS ou rollouts com a heurística média) com
*determinização* das cartas ocultas — embaralha os baralhos restantes N vezes e
simula até o fim do trecho.

---

## 13. Interface e UX

### Telas
1. **Lobby** — local (passe o celular), contra bots, online.
2. **Draft de viajante** — duas cartas, poder explicado em uma linha.
3. **Tabuleiro** — estrada com rolagem horizontal; casas legais destacadas;
   prévia do ganho ao tocar/hover ("+3 pontos, panorama Mar 3/5").
4. **Modais de decisão** — aldeia (3 cartas, total e pontos resultantes), templo
   (slider 1–3), refeição (cartas com preço; pratos já comidos desabilitados).
5. **Painel do jogador** — moedas, pontos, panoramas em progresso, conjuntos
   de lembrança, contagem para cada conquista (com quem está liderando).
6. **Resultados** — quebra da pontuação por categoria (gráfico empilhado).

### Princípios
- **Sempre mostrar quem joga a seguir** e por quê ("Você está mais atrás").
- **Pré-visualizar a consequência** de cada casa antes de confirmar.
- Tabuleiro calmo e contemplativo — o jogo é sobre apreciar a viagem; animações
  lentas, som ambiente, nada de pressa.
- Celular: tabuleiro em paisagem; ações em *bottom sheet*.
- Acessibilidade: tipos de casa distinguidos por **ícone + cor** (não só cor),
  leitores de tela descrevendo cada casa, tamanho mínimo de toque 44pt.

---

## 14. Multijogador online

- Servidor autoritativo roda o mesmo `reduce` (TypeScript compartilhado).
- Cliente envia `Action`; servidor valida (`isLegal`) e retransmite o estado.
- Informação oculta: os baralhos ficam só no servidor; o cliente recebe
  apenas as cartas reveladas.
- Jogo é assíncrono por natureza (sem simultaneidade além do draft) — dá para
  suportar partidas "por turnos" com notificação push.
- Reconexão: o estado é a seed + lista de ações, então reconstrói rápido.

---

## 15. Casos-limite que o motor precisa cobrir (lista para testes)

1. Jogador sem moedas na aldeia/estalagem/templo.
2. Baralho de lembranças/refeições/encontros/fontes esgotado → reembaralhar descarte ou
   pular efeito **(verificar)**.
3. Encontro de Guia para panorama já completo.
4. Hiroshige na estalagem com todos os panoramas completos.
5. Dois jogadores completando panoramas no mesmo turno (impossível — turnos são
   sequenciais — mas Hiroshige + estalagem exige ordem definida).
6. Satsuki recusando a refeição gratuita.
7. Sasayakko comprando 3 cartas de preços iguais.
8. Casa dupla em partida de 3 jogadores (segundo lugar não existe).
9. Empates em todas as conquistas e no templo.
10. Jogador que só pode ir para a estalagem.
11. Variante de 2 jogadores com o neutro sendo o último.
12. Refeições reveladas insuficientes para todos (ninguém é obrigado a comer).

---

## 16. Stack sugerida (alinhada a este repositório)

- **Motor:** TypeScript puro em `src/engine/` (sem dependência de UI) — o mesmo padrão
  já usado em `src/systems/` neste projeto.
- **Cliente:** Expo (SDK 57) + expo-router; tabuleiro com `react-native-skia` ou SVG;
  animações com Reanimated.
- **Dados:** tabuleiro, cartas e viajantes em JSON versionado.
- **Testes:** Jest com seeds fixas + testes de propriedade (fast-check) sobre
  `legalMoves` e somas de pontuação.
- **Online:** servidor Node com WebSocket (ou Colyseus) reaproveitando o motor.

---

## 17. Roteiro de desenvolvimento

| Fase | Entrega |
|---|---|
| 1 | Motor de regras + testes (sem UI), simulando partidas completas de bots |
| 2 | Hot-seat local com UI mínima |
| 3 | Bots fácil/médio |
| 4 | Arte, som, animações, tutorial interativo |
| 5 | Online assíncrono |
| 6 | Conteúdo extra (novos viajantes, tabuleiros) via JSON |

---

## 18. Propriedade intelectual — importante

Mecânicas de jogo, em geral, **não são protegidas por direito autoral**; já o
**nome "Tokaido", a arte, os textos das cartas, os nomes dos personagens e a
identidade visual** são da Funforge e dos artistas. Ou seja:

- Para **publicar** uma versão digital de *Tokaido*, é preciso **licença da Funforge**.
- Para estudo, protótipo privado ou exercício de aula, o motor pode ser construído
  com arte e nomes provisórios.
- O caminho mais seguro **e** mais interessante: usar este relatório como
  **gramática de mecânicas** e vestir o sistema com um mundo próprio — outra
  estrada, outras paisagens, outros viajantes, outro tema simbólico. Como o motor
  foi desenhado orientado a dados (tabuleiro, cartas e poderes em JSON), trocar o
  mundo não exige reescrever as regras.

### Checklist do que conferir no manual físico antes de codar
- [ ] Moedas iniciais de cada viajante
- [ ] Quantidade e preços de cada carta de lembrança e refeição
- [ ] Distribuição 2/3 das fontes termais
- [ ] Composição exata do baralho de encontros
- [ ] Desempate do templo e da partida
- [ ] Regra do viajante neutro em 2 jogadores
- [ ] Gourmet: preço pago ou impresso
- [ ] Comportamento com baralho esgotado
- [ ] Layout exato das casas do tabuleiro (para o JSON)
