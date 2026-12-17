# Tokaido — Engenharia reversa para uma versão digital

> Relatório técnico-funcional: mecânicas, regras, conteúdos, casos-limite e o que
> seria necessário para implementar o jogo em software.
>
> **Fontes:** (1) *Livro de Regras* oficial em português (Funforge / Galápagos Jogos,
> edição 2016, 8 páginas) — fonte das regras; (2) *Tokaido Character Guide (Crossroads
> and Matsuri)*, de Alex Krasny (agreeordie.com, 18/04/2018) — fonte das moedas
> iniciais e dos personagens das expansões (seção 20). Onde o manual **não** responde algo, o relatório diz isso
> explicitamente e marca como **[decisão de design]** — são pontos que o
> desenvolvedor precisa decidir ou confirmar olhando os componentes físicos.

**Ficha do jogo**

| Campo | Valor |
|---|---|
| Autor | Antoine Bauza |
| Arte | Naïade |
| Editora | Funforge (França) · Galápagos Jogos (Brasil) |
| Jogadores | 2 a 5 (2 jogadores usa um Viajante Neutro) |
| Duração | ~45 min |
| Idade | 8+ |
| Mecânicas centrais | ordem de turno pela posição ("quem está mais atrás joga"), movimento livre com bloqueio de espaços, coleção de conjuntos, poderes assimétricos, maiorias (Templo e Conquistas), pontuação imediata |
| Versão digital oficial existente | *Tokaido* (Funforge Digital) — útil como referência de UX |
| Expansões | *Crossroads*, *Matsuri*, edições *Deluxe*/*Collector*, spin-off *Tokaido Duo*. Personagens de *Crossroads* e *Matsuri* na seção 20 |

---

## 1. O jogo em uma frase

Os jogadores são viajantes no Japão antigo, percorrendo a estrada Tokaido de Kyoto
a Edo. Ganha quem **aproveitar melhor a viagem**: paisagens, comida, souvenirs,
banhos termais, encontros e oferendas no templo.

O motor de tensão é simples e elegante: **quem está mais atrás na estrada é quem
joga.** Pular espaços significa perder ações para sempre; parar devagar significa
deixar os outros escolherem antes. Cada espaço ocupado é um espaço negado aos
outros.

---

## 2. Componentes (lista oficial) e como viram dados

| Componente | Qtd. | Entidade digital |
|---|---|---|
| Tabuleiro | 1 | `Board` (lista ordenada de `Space`, em JSON) |
| Peões de Viajante | 5 | `Player.color`, `Player.position` |
| Marcadores de Pontos de Viagem | 5 | `Player.score` |
| Fichas de cor do jogador (bagagem) | 5 | só visual (liga cor ↔ personagem) |
| Moedas | 50 | `Player.coins` — banco tratado como **ilimitado** **[decisão de design]**: o manual diz que não há limite de moedas por jogador e não trata o banco esgotado |
| Peças de Viajante (personagens) | 10 | `TravelerDef` |
| Cartas de Águas Termais | 12 | `HotSpringCard` (valem 2 ou 3; proporção não informada no manual — contar nas cartas) |
| Cartas de Panorama | 60 | `PanoramaCard` — Mar (1–5), Montanha (1–4), Arrozal (1–3) = 12 cartas por "jogo completo" × 5 cópias (uma por jogador) |
| Cartas de Refeição | 25 | `MealCard` (preço 1–3, sempre 6 pontos, cada uma é um prato com nome) |
| Cartas de Souvenir | 24 | `SouvenirCard` (preço 1–3, tipo entre 4) |
| Cartas de Encontro | 14 | `EncounterCard` (5 tipos; distribuição não informada no manual — contar nas cartas) |
| Cartas de Conquista | 7 | 3 de Panorama (durante o jogo) + 4 de fim de jogo |

**Pilhas de cartas (7 no tabuleiro):** Refeição (verso vermelho), Souvenir (verso
preto), Encontro (verso preto), Águas Termais (verso azul-claro) — todas embaralhadas,
viradas para baixo — e 3 pilhas de Panorama abertas, ordenadas por valor (menor no topo).

> **Dados a extrair dos componentes físicos** (o manual não lista): moedas iniciais
> de cada viajante, preço e tipo de cada Souvenir, preço e nome de cada Refeição,
> quantas Águas Termais valem 2 e quantas valem 3, composição das 14 cartas de Encontro,
> e o layout exato das casas do tabuleiro.

---

## 3. O tabuleiro

### 3.1 Estrutura

Uma estrada linear com **5 Estalagens**: Kyoto (início), 3 Estalagens intermediárias
e Edo (fim). Isso divide a partida em **4 trechos**. As Estalagens são marcadas em
vermelho no tabuleiro e são **paradas obrigatórias** para todos.

```
Kyoto → [trecho 1] → Estalagem → [trecho 2] → Estalagem → [trecho 3] → Estalagem → [trecho 4] → Edo
```

> Atenção a um detalhe que importa para o código: poderes de Hiroshige e Chuubei
> ativam só nas **3 Estalagens intermediárias** — não em Kyoto nem em Edo. Já a
> compra de Refeição acontece em **todas as 4 Estalagens após Kyoto** (incluindo Edo).

### 3.2 Espaços simples e duplos

- Alguns espaços são **duplos**. Quem chega primeiro ocupa o lugar **na estrada**;
  quem chega depois ocupa o **segundo lugar (fora da estrada)**.
- O segundo lugar é considerado **mais distante de Edo** — ou seja, mais atrás.
- Espaços duplos só funcionam com **4 ou 5 jogadores**. Com 2 ou 3, o segundo lugar
  não pode ser ocupado.
- Estalagens comportam todos, em **fila por ordem de chegada**: o primeiro fica mais
  perto da estrada, os seguintes atrás dele.

### 3.3 Os 8 tipos de espaço

Loja · Fazenda · Panorama Mar · Panorama Montanha · Panorama Arrozal · Águas Termais ·
Templo · Encontro (+ a Estalagem, que é especial).

```ts
type SpaceType =
  | 'inn' | 'shop' | 'farm'
  | 'panorama_sea' | 'panorama_mountain' | 'panorama_paddy'
  | 'hot_spring' | 'temple' | 'encounter';

interface Space {
  index: number;
  type: SpaceType;
  slots: 1 | 2 | 'all';   // 'all' só para Estalagem
}
```

---

## 4. Preparação

1. Conquistas viradas para cima ao lado do tabuleiro.
2. Embaralhar Refeição, Souvenir, Encontro, Águas Termais (4 pilhas viradas para baixo).
3. Panoramas separados por tipo, ordenados por valor, menor no topo.
4. Moedas formam o banco.
5. Cada jogador escolhe uma cor (peão, marcador no 0, ficha de bagagem).
6. Cada jogador recebe **2 peças de Viajante aleatórias, escolhe 1**; as outras voltam
   para a caixa.
7. Cada jogador recebe moedas iguais ao número no canto do seu Viajante (Reserva inicial).
8. Peões colocados **em ordem aleatória**, em fila, na Estalagem de Kyoto.

**Digital:** escolha de viajante simultânea e oculta; a ordem em Kyoto é sorteada
**depois** da escolha (o manual reforça isso na variante *Preparativos*). Guardar a
`seed` do sorteio no estado para replay e depuração.

---

## 5. Regra de turno

### 5.1 Quem joga

Joga sempre o Viajante **mais atrás na estrada**. Desempates:

- Em espaço duplo, quem está no **segundo lugar** (chegou depois) está mais atrás.
- Na Estalagem, o **último a chegar** está mais atrás → é o primeiro a sair.
- Se depois de mover o jogador continua sendo o último, **joga de novo**
  imediatamente.

Um único contador resolve todos os desempates:

```ts
// arrivalOrder: contador global incrementado a cada chegada
function activePlayer(s: GameState) {
  return [...s.players].sort(
    (a, b) => a.position - b.position || b.arrivalOrder - a.arrivalOrder
  )[0];
}
```

### 5.2 Movimento

O jogador ativo move o Viajante **para frente, para qualquer espaço livre**, podendo
pular quantos espaços livres quiser. Restrições:

| Restrição | Fonte |
|---|---|
| Não pode passar de uma Estalagem (parada obrigatória) | p. 5 |
| Não pode parar em espaço ocupado (segundo lugar do duplo só com 4–5 jogadores) | p. 3 |
| **Precisa ter pelo menos 1 moeda para parar numa Loja** (mesmo sem comprar) | p. 4 |
| Precisa ter pelo menos 1 moeda para parar no Templo (doação mínima obrigatória) | p. 4 (implícito) |
| Não pode parar num Panorama de um tipo que já completou | p. 4 |

```ts
function legalMoves(s: GameState, p: Player): number[] {
  const innAhead = s.board.find(sp => sp.index > p.position && sp.type === 'inn')!;
  return s.board
    .filter(sp => sp.index > p.position && sp.index <= innAhead.index)
    .filter(sp => hasFreeSlot(s, sp))
    .filter(sp => !(sp.type === 'shop' && p.coins < 1))
    .filter(sp => !(sp.type === 'temple' && p.coins < 1))
    .filter(sp => !isCompletedPanorama(p, sp))
    .map(sp => sp.index);
}
```

A Estalagem sempre aceita todos, então **sempre existe ao menos um movimento legal**.

### 5.3 Fim de trecho

Quando todos chegam à Estalagem e tiveram chance de comer:
1. Refeições não compradas vão para baixo da pilha, viradas para baixo.
2. O último a chegar sai primeiro.

---

## 6. Efeitos dos espaços

Todos os pontos são marcados **imediatamente**. As cartas ficam viradas para cima na
"coleção" do jogador, o que permite recontar tudo no fim.

### 6.1 Loja (Souvenirs)

- Revela as **3 primeiras** cartas de Souvenir.
- Pode comprar **quantas quiser** (inclusive nenhuma), pagando o preço de cada (1–3).
- Não compradas voltam **para baixo da pilha**, viradas para baixo.
- 4 tipos: **pequenos objetos, roupas, arte, alimentação**.

**Pontuação:** o jogador agrupa os Souvenirs em conjuntos; cada conjunto aceita no
máximo 1 de cada tipo. Pode manter vários conjuntos em paralelo; não precisa completar
um para começar outro.

| Posição no conjunto | Pontos |
|---|---|
| 1º Souvenir | 1 |
| 2º (tipo diferente) | 3 |
| 3º (tipo diferente) | 5 |
| 4º (tipo diferente) | 7 |

Exemplos do manual: 4 tipos diferentes = 16 · A, B, A = 5 (1+3+1) · A, A, A = 3 ·
A, B, A, B = 8 (1+3+1+3).

**Digital:** alocar cada Souvenir novo no conjunto aberto **mais avançado** que ainda
não tem aquele tipo. Esse algoritmo guloso maximiza a pontuação, então o jogador não
precisa decidir manualmente — mas a UI deve mostrar a alocação.

### 6.2 Fazenda

+3 moedas do banco. Não há limite de moedas.

### 6.3 Panorama (Mar 5 · Montanha 4 · Arrozal 3 seções)

- Se ainda não tem nenhuma carta daquele tipo, pega a de valor 1; senão, a próxima
  em ordem crescente.
- Marca pontos iguais ao valor da carta (Arrozal completo = 6, Montanha = 10, Mar = 15).
- Cada jogador só monta **um panorama de cada tipo**.
- Quem completou um tipo não pode mais parar nesse tipo de espaço.
- **Conquista de Panorama:** o primeiro a completar cada tipo recebe a carta e marca
  **+3 imediatamente** (3 cartas, uma por tipo).

### 6.4 Águas Termais

Pega 1 carta da pilha: vale **2 ou 3 pontos**.

### 6.5 Templo

- Doa **1, 2 ou 3 moedas** (mínimo 1, máximo 3), que ficam na área da sua cor no Templo.
- +1 ponto por moeda doada.
- O total doado conta para a premiação final (seção 8).

### 6.6 Encontro

Revela a primeira carta de Encontro, aplica o efeito e **guarda a carta na coleção**
(conta para a Conquista Tagarela).

| Encontro | Efeito |
|---|---|
| **Shokunin** (Mercador Ambulante) | Pega a primeira carta de Souvenir da pilha, de graça, e pontua normalmente (1/3/5/7) |
| **Annaibito** (Guia) — ilustra um tipo de panorama | Pega a próxima carta daquele panorama. **Se esse panorama já estiver completo, pode começar ou continuar um panorama à escolha.** Pontua normalmente |
| **Samurai** | +3 pontos |
| **Kuge** (Nobre) | +3 moedas |
| **Miko** (Sacerdotisa Xintoísta) | Pega 1 moeda do banco e a doa ao Templo na sua cor; +1 ponto |

### 6.7 Estalagem (Refeição)

1. O **primeiro** a chegar compra **(nº de jogadores + 1)** cartas de Refeição e olha
   **sem mostrar** aos outros. → *informação oculta*: a UI deve esconder o "cardápio"
   de quem ainda não chegou.
2. Ele pode comprar **uma** delas, pagando 1, 2 ou 3 moedas. Toda Refeição vale **6 pontos**.
3. As restantes ficam separadas, viradas para baixo. Cada jogador, ao chegar, pode
   comprar uma das que sobraram.

Restrições:
- Não pode provar a **mesma especialidade** duas vezes na jornada.
- No máximo **1 Refeição por Estalagem**.
- Comer é opcional. Sem dinheiro, o jogador "passa fome".

O primeiro a chegar tem mais opções — essa é a recompensa por correr.

---

## 7. Viajantes (poderes)

| Viajante | Poder (texto do manual, resumido) | Gancho no motor |
|---|---|---|
| **Hiroshige**, o artista | Em cada uma das 3 Estalagens intermediárias, **antes da Refeição**, pega 1 carta de Panorama à escolha e pontua | `onInnArrive` (só intermediárias) |
| **Chuubei**, o mensageiro | Em cada uma das 3 Estalagens intermediárias, antes da Refeição, compra 1 Encontro e aplica | `onInnArrive` (só intermediárias) |
| **Kinko**, o ronin | Cada Refeição custa 1 a menos (as de 1 moeda saem de graça) | `modifyMealCost` |
| **Yoshiyasu**, o funcionário público | Em cada Encontro, compra 2, escolhe 1 e coloca a outra embaixo da pilha, sem mostrar | `onEncounterDraw` |
| **Satsuki**, a órfã | Ao chegar numa Estalagem, recebe de graça a primeira Refeição da pilha; pode recusá-la e comprar uma normalmente | `onInnArrive` + escolha |
| **Mitsukuni**, o ancião | +1 ponto por carta de Águas Termais e por carta de Conquista | pontuação (ao ganhar ou no fim) |
| **Sasayakko**, a gueixa | Na Loja, comprando 2 ou mais Souvenirs, o mais barato é grátis — mas ela precisa **ter** moedas para pagar todos | `onShopPurchase` (validação + desconto) |
| **Hirotada**, o sacerdote | Em cada Templo, pode pegar 1 moeda do banco e doá-la (+1 ponto), **além** das 1–3 doadas da própria Reserva | `onTempleDonate` |
| **Umegae**, a artista de rua | +1 ponto e +1 moeda por Encontro, **antes** do efeito da carta | `beforeEncounter` |
| **Zen-emon**, o mercador | Uma vez por Loja, compra 1 Souvenir por 1 moeda em vez do preço | `onShopPurchase` |

**Moedas iniciais** (impressas nas peças; valores do guia de Alex Krasny, batendo com
o exemplo do manual, em que Hiroshige = 3):

| Viajante | Moedas |
|---|---|
| Satsuki | 2 |
| Hiroshige | 3 |
| Chuubei | 4 |
| Sasayakko | 5 |
| Umegae | 5 |
| Mitsukuni | 6 |
| Zen-emon | 6 |
| Kinko | 7 |
| Hirotada | 8 |
| Yoshiyasu | 9 |

O desenho é claro: **quanto mais forte o poder, menos moedas.** Satsuki (refeição grátis)
começa com 2, e Yoshiyasu (poder fraco) começa com 9. Isso precisa ser mantido em
qualquer rebalanceamento.

**Pontos que o manual deixa em aberto [decisão de design]:**
- Satsuki: a Refeição grátis vem do **topo da pilha** ou das cartas abertas na
  Estalagem? O texto diz "da pilha". Ela continua limitada a 1 Refeição por Estalagem.
- Mitsukuni: o bônus por Conquista de Panorama é contado no momento ou só no fim?
  O resultado final é o mesmo; afeta só o placar exibido durante o jogo.
- Kinko + Conquista Gourmet: o Gourmet soma **o valor das cartas** de Refeição
  ("maior soma de moedas em suas cartas"), então conta o **preço impresso**, não o
  que Kinko pagou. Isso **resolve** a dúvida: basta somar o preço impresso das cartas.

```ts
interface TravelerDef {
  id: string;
  startingCoins: number;
  hooks: Partial<{
    onInnArrive(ctx: Ctx, inn: { intermediate: boolean }): void;
    modifyMealCost(cost: number): number;
    beforeEncounter(ctx: Ctx): void;
    onEncounterDraw(ctx: Ctx): Promise<CardId>;
    onShopPurchase(ctx: Ctx, cards: CardId[]): PurchaseQuote;
    onTempleDonate(ctx: Ctx): void;
    scoreBonus(p: Player): number;
  }>;
}
```

---

## 8. Fim da jornada e pontuação final

O jogo acaba quando **todos chegam a Edo** (e fazem a última Refeição).

### 8.1 Templo

| Colocação em moedas doadas | Pontos |
|---|---|
| 1º | 10 |
| 2º | 7 |
| 3º | 4 |
| demais | 2 |
| doou 0 | 0 |

**Empate:** todos os empatados marcam os pontos da sua colocação (dois empatados em
1º marcam 10 cada). No exemplo do manual, com 1º isolado e dois empatados em 2º, os dois
marcam 7.

> **[decisão de design]** O manual não diz qual é a colocação **seguinte** a um empate
> (dois empatados em 1º: o próximo é "2º" e marca 7, ou "3º" e marca 4?). Recomendo o
> ranking "denso" (o próximo marca 7) por ser a leitura mais literal de "os pontos da
> sua colocação" — mas vale deixar isso configurável.

### 8.2 Conquistas de fim de jogo (3 pontos cada)

| Conquista | Critério |
|---|---|
| **Gourmet** | Maior soma de preços nas suas cartas de Refeição |
| **Banhista** | Mais cartas de Águas Termais |
| **Tagarela** | Mais cartas de Encontro |
| **Colecionador** | Mais cartas de Souvenir |

Empate em 1º: **cada empatado recebe 3 pontos**. (Digital: a "carta" vira um selo;
fisicamente há só uma de cada.)

### 8.3 Vencedor

Mais pontos. Empate: **mais cartas de Conquista**. Persistindo o empate, o manual não
define **[decisão de design: vitória compartilhada]**.

---

## 9. Regras para 2 jogadores (Viajante Neutro)

- Na preparação entra um **terceiro peão neutro** na Estalagem inicial; a ordem dos três
  é sorteada.
- O Neutro também precisa ser movido quando está mais atrás. **Quem move é o jogador
  cujo Viajante está na frente.**
- O Neutro não pega nada nos espaços, exceto:
  - **Templo:** pega 1 moeda do banco e a coloca na área da cor dele → ele participa da
    premiação final do Templo.
  - **Estalagem:** com 2 jogadores, o primeiro a chegar compra **4** Refeições (o Neutro
    conta como jogador). Quando o Neutro chega, quem o moveu pega as Refeições restantes e
    **descarta uma aleatoriamente** embaixo da pilha, sem revelar.
- O manual destaca: os movimentos do Neutro são a **chave da vitória** em 2 jogadores —
  serve para bloquear espaços e "roubar" Refeições.

**Digital:** o Neutro é um `Player` com `controller: 'neutral'`; quando ele for o
ativo, o motor pede o movimento ao jogador da frente (humano ou IA).

---

## 10. Variantes oficiais (todas combináveis, inclusive com 2 jogadores)

| Variante | Regra | Parâmetro |
|---|---|---|
| **Jornada de Iniciação** | Sem peças de Viajante; todos começam com 7 moedas | `useTravelers=false, startingCoins=7` |
| **Viagem de Volta** | Jornada de Edo para Kyoto | `direction='reverse'` (inverter o array do tabuleiro) |
| **Gastronomia** | O primeiro na Estalagem compra Refeições = nº de jogadores (sem o +1) | `mealsRevealed=n` |
| **Preparativos** | Ajuste das moedas iniciais conforme a ordem de saída de Kyoto. Exemplo com 4: último a sair +2, terceiro +1, segundo normal, primeiro −1 | tabela por nº de jogadores |

> Para a variante *Preparativos*, o manual mostra a tabela em ícones (+2, +1, 0, −1, −2…).
> O exemplo com 4 jogadores é explícito; a tabela de 5 (provavelmente até −2) deve ser
> confirmada na ilustração.

---

## 11. Máquina de estados

```
SETUP
 └─ TRAVELER_PICK (simultâneo, oculto)
     └─ SHUFFLE_KYOTO_ORDER
         └─ LOOP
             ├─ ACTIVE = mais atrás (Neutro → controlado pelo jogador da frente)
             ├─ CHOOSE_MOVE
             ├─ RESOLVE_SPACE
             │   ├─ SHOP          → input: quais comprar
             │   ├─ TEMPLE        → input: 1–3 (+ Hirotada: sim/não)
             │   ├─ ENCOUNTER     → input: Yoshiyasu escolhe; Guia com panorama completo escolhe tipo
             │   ├─ INN           → poderes (Hiroshige/Chuubei/Satsuki) → REFEIÇÃO (input)
             │   └─ automáticos   → fazenda, panorama, termas
             ├─ CHECK_PANORAMA_ACHIEVEMENT
             └─ se todos na Estalagem:
                   ├─ refeições não compradas → fundo da pilha
                   └─ se Edo → FINAL_SCORING → RESULTS
```

Toda ação do jogador é um comando serializável aplicado por uma função pura:

```ts
type Action =
  | { type: 'PICK_TRAVELER'; player: Id; traveler: string }
  | { type: 'MOVE'; player: Id; to: number }          // inclui mover o Neutro
  | { type: 'BUY_SOUVENIRS'; player: Id; cards: CardId[]; zenEmonCard?: CardId }
  | { type: 'DONATE'; player: Id; amount: 1 | 2 | 3; hirotadaBonus?: boolean }
  | { type: 'CHOOSE_ENCOUNTER'; player: Id; card: CardId }
  | { type: 'CHOOSE_PANORAMA'; player: Id; kind: 'sea' | 'mountain' | 'paddy' }
  | { type: 'MEAL'; player: Id; card: CardId | null; acceptSatsukiFree?: boolean };

function reduce(state: GameState, action: Action): GameState;
```

Isso dá, praticamente de graça: desfazer, salvar/carregar, replay, multijogador
(só trafegam ações) e testes determinísticos.

---

## 12. Modelo de estado

```ts
interface GameState {
  seed: string;
  config: { players: number; variants: VariantFlags };
  board: Space[];
  players: Player[];               // inclui o Neutro em 2 jogadores
  decks: { souvenir: CardId[]; meal: CardId[]; hotSpring: CardId[]; encounter: CardId[] };
  panoramaSupply: Record<'sea'|'mountain'|'paddy', number[]>;
  shopReveal: CardId[];            // 3 cartas da Loja em aberto
  innMeals: CardId[];              // ocultas: só visíveis para quem já chegou
  temple: Record<PlayerId, number>;
  panoramaAchievement: Partial<Record<'sea'|'mountain'|'paddy', PlayerId>>;
  arrivalCounter: number;
  phase: Phase;
  pending?: PendingInput;
  log: LogEntry[];
}

interface Player {
  id: Id;
  controller: 'human' | 'ai' | 'remote' | 'neutral';
  traveler?: string;
  position: number;
  arrivalOrder: number;
  coins: number;
  score: number;
  panoramas: { sea: number; mountain: number; paddy: number };
  souvenirSets: CardId[][];
  meals: CardId[];
  hotSprings: CardId[];
  encounters: CardId[];
  achievements: string[];
}
```

---

## 13. Informação oculta

O jogo é quase todo aberto, exceto:

| O que é oculto | Quem vê |
|---|---|
| Ordem das pilhas | ninguém |
| Refeições na Estalagem | só quem já chegou nela (cada um vê o que sobrou ao chegar) |
| Carta rejeitada por Yoshiyasu | só ele |
| Carta descartada pelo Neutro na Estalagem | ninguém |
| Peça de Viajante não escolhida | só o dono (ou ninguém) |

No online, essas informações ficam **só no servidor**.

---

## 14. Casos-limite (lista para testes)

1. Jogador com 0 moedas: não pode parar em Loja nem Templo.
2. Sasayakko precisa ter dinheiro para o total, mesmo com o desconto.
3. Zen-emon só usa o poder 1 vez por Loja; combinação com Sasayakko não se aplica (são personagens diferentes).
4. Guia (Annaibito) de um panorama já completo → escolhe outro tipo; e se **todos** estiverem completos? **[decisão de design]** (sem efeito).
5. Hiroshige numa Estalagem com todos os panoramas completos → sem efeito **[decisão de design]**.
6. Conquista de Panorama ganha via Guia ou Hiroshige também conta.
7. Satsuki recusando a Refeição grátis e comprando outra.
8. Ninguém consegue comer (falta de dinheiro ou pratos repetidos) — as cartas voltam para o fundo.
9. Espaço duplo em 2 ou 3 jogadores (segundo lugar inexistente).
10. Pilha esgotada (Souvenir, Encontro, Águas Termais, Refeição) — o manual não trata.
    **[decisão de design]**: recomendação = o efeito não acontece; registrar no log.
11. Empates no Templo (incluindo com o Neutro) e em todas as Conquistas.
12. Empate final → mais Conquistas → depois, vitória compartilhada.
13. Jogador que continua sendo o último após mover joga de novo.
14. Variante *Viagem de Volta*: os poderes "Estalagens intermediárias" continuam sendo as 3 do meio.

---

## 15. IA (adversários)

Turno com poucas opções (geralmente menos de 10 espaços legais) → IA viável sem
aprendizado de máquina.

- **Fácil:** escolhe aleatoriamente, com tendência a espaços próximos.
- **Médio:** heurística
  `valor = ganho_imediato + valor_futuro_de_moedas − custo_de_pular × espaços_pulados + bônus_de_bloqueio`,
  com pesos por personagem (Kinko valoriza comida; Mitsukuni, termas e conquistas;
  Hirotada, templo).
- **Difícil:** rollouts de Monte Carlo até o fim do trecho, embaralhando as pilhas
  ocultas a cada simulação (determinização).
- **Neutro (2 jogadores):** quem move escolhe o espaço que mais prejudica o adversário
  (bloquear o melhor espaço dele, levar o Neutro à Estalagem antes dele para descartar
  uma Refeição).

### 15.1 Modelo de valor (base para a heurística e para balanceamento)

O guia de Alex Krasny propõe um modelo simples para medir a força de cada personagem.
Ele também serve como **função de avaliação da IA** e como ferramenta para ajustar
personagens novos:

| Componente | Valor |
|---|---|
| Cada moeda | **≈ 3 pontos** (conversão típica de moeda em ponto ao longo da partida) |
| "Rico" (começa com 6+ moedas) | +3 — pode reservar 3 para a refeição e ainda gastar 3 livremente, sem depender de Fazenda |
| "Consistente" (poder que ninguém consegue bloquear, ex.: ativa na Estalagem) | +3 |
| Vantagem rumo a uma Conquista | +2 (a Conquista vale 3; espera-se ganhar ~2/3 das vezes) |
| Valor médio de um Encontro | ≈ 3,5 pontos |
| Valor médio de uma Água Termal | 2,5 pontos |
| Desempate entre personagens de mesma força | mais moedas iniciais |

Exemplos do jogo base no ranking do autor (posição entre 32 personagens): Kinko 4º
(41 pts), Hirotada 5º (35), Yoshiyasu 7º e Zen-emon 8º (32), Chuubei 10º (27,5),
Mitsukuni 13º (27), Sasayakko 17º (26), Satsuki 18º (25,5), Umegae 21º e
Hiroshige 24º (23).

**Uso no digital:** (a) a IA média pode usar "1 moeda = 3 pontos" para comparar
Fazenda × Loja × Templo; (b) num modo competitivo, sortear os 2 viajantes do draft
evitando pares com diferença grande de força; (c) testar personagens novos com
simulação de milhares de partidas entre bots e comparar com essa tabela.

---

## 16. Interface e UX

**Telas:** Lobby (local / contra bots / online) → Escolha de Viajante → Tabuleiro →
Modais de decisão → Resultado.

- Tabuleiro em rolagem horizontal; espaços legais destacados; **pré-visualização do
  ganho** ao tocar ("+3 pontos — Mar 3/5").
- Indicador permanente de **quem joga e por quê** ("Você está mais atrás").
- Painel do jogador: moedas, pontos, panoramas, conjuntos de Souvenir, corrida de
  cada Conquista (quem lidera), doações no Templo.
- Loja: 3 cartas, total a pagar e pontos que cada uma renderia.
- Estalagem: cardápio com pratos já provados desabilitados; esconder o cardápio de
  quem ainda não chegou.
- Resultado: pontuação quebrada por categoria — o manual sugere que a coleção permite
  recontar tudo; no digital isso vira uma tela de "recontagem animada".
- Tom contemplativo: animações lentas, som ambiente; o jogo é sobre apreciar a viagem.
- Acessibilidade: tipos de espaço por **ícone + cor**, toque mínimo de 44 pt, leitura
  por leitor de tela.

---

## 17. Multijogador online

- Servidor autoritativo executando o mesmo `reduce`.
- Cliente envia ações; servidor valida e devolve o estado **filtrado por jogador**
  (seção 13).
- Sem ações simultâneas além da escolha de Viajante → funciona bem de forma
  assíncrona (partidas por turnos com notificação).

---

## 18. Pontos ainda em aberto (checklist final)

Resolvidos pelo manual: regras de movimento e de espaço duplo; moeda mínima para Loja
e Templo; Gourmet usa o preço impresso; Templo com empates na colocação; desempate final;
regra de 2 jogadores; variantes; poderes dos 10 Viajantes; quantidade de cada componente.

Ainda dependem das peças físicas ou de uma decisão:
- [x] Moedas iniciais de cada Viajante (resolvido pelo guia de personagens)
- [ ] Preço e tipo de cada um dos 24 Souvenirs; preço e nome das 25 Refeições
- [ ] Distribuição 2/3 das 12 Águas Termais
- [ ] Composição das 14 cartas de Encontro
- [ ] Layout das casas do tabuleiro (para o JSON)
- [ ] Tabela da variante *Preparativos* para 5 jogadores
- [ ] Pilha esgotada, colocação após empate no Templo, Guia com tudo completo — decisões de design

---

## 19. Propriedade intelectual

Mecânicas, em geral, não são protegidas por direito autoral; já o **nome *Tokaido*,
a arte, os textos das cartas, os nomes dos personagens e a identidade visual** são da
Funforge (e, no Brasil, licenciados pela Galápagos). Publicar uma versão digital com
esses elementos exige **licença**. Para estudo ou protótipo privado não há problema.
Um projeto próprio pode usar essa estrutura de mecânicas com tema, arte e nomes
originais.

---

## 20. Expansões: personagens de *Crossroads* e *Matsuri*

> **Fonte e limite:** guia de estratégia de Alex Krasny (agreeordie.com, 2018). É um
> texto de **análise**, não um manual. Ele descreve os 22 personagens novos e cita várias
> regras das expansões de passagem, mas **não** traz as regras completas. Para
> implementar as expansões, ainda é necessário o manual de *Crossroads* e o de *Matsuri*.

### 20.1 O que *Crossroads* muda (reconstruído a partir das menções no guia)

*Crossroads* transforma cada tipo de espaço em uma **escolha entre duas ações** — é por
isso que alguns personagens têm como poder "fazer as duas ações" num espaço.

| Espaço | Novidade citada no guia |
|---|---|
| Templo | escolher entre **doar** ou **comprar um Amuleto** |
| Encontro | escolher entre **comprar uma carta de Caligrafia** ou **ter um Encontro** ("meet a friend") |
| Loja | além dos Souvenirs, **Objetos Lendários** (Espadas por 3; Emaki e Shodo por 1; Ema e Buppatsu por 2) |
| Fazenda | receber 3 moedas **ou apostar** no **dado da sorte** (faces: 0, ×1, ×2, ×3, ×3, ×4) |
| Panorama | **flores de cerejeira** (6 no total; "expiram" quando a 6ª é pega) que dão moeda |
| Águas Termais | aparece também a opção de **casa de banho** (*bathhouse*), que custa 1 moeda |

**Cartas de Caligrafia citadas** (pontuação de fim de jogo / objetivos): Perfeição
(*Perfection*, ponto por caligrafia e por conquista), Contemplação (*Contemplation*,
panoramas), Nostalgia (*Nostalgia*, souvenirs), Jejum (*Fasting*, refeições não feitas),
Paciência (*Patience*), Previdência (*Foresight*, moedas guardadas no fim).

**Amuletos citados** (efeito de uso único): Fortuna (*Fortune*, aposta), Hospitalidade
(*Hospitality*, refeição grátis), Devoção (*Devotion*, doação ao Templo atrelada a moedas
gastas numa compra), Amizade (*Friendship*, parada extra), Saúde (*Health*, fazer duas
ações numa parada), Vitalidade (*Vitality*).

> Os efeitos exatos de Caligrafias e Amuletos estão **resumidos pelo autor**; os números
> precisam vir das cartas. *Matsuri* (festival) também tem regras próprias que o guia não
> descreve — só os personagens.

**Impacto na arquitetura:** o motor descrito nas seções 10–12 aguenta essas mudanças se:
- cada espaço tiver uma **lista de ações possíveis** (e não um efeito fixo);
- existir um inventário de **itens de uso único** (Amuletos) com gatilhos;
- existir pontuação de fim de jogo **por objetivos** (Caligrafias);
- existir um **dado** no gerador aleatório com semente (aposta na Fazenda).

### 20.2 Personagens de *Crossroads* (6)

| Personagem | Moedas | Poder | Força* |
|---|---|---|---|
| Nampo, o gourmet | 2 | +1 ponto por moeda gasta em refeições | 16 (32º) |
| Miyataka, a supersticiosa | 4 | Faz as **duas** ações no Templo | 18 (30º) |
| Kita, a velha senhora | 4 | Faz as **duas** ações no Encontro | 21 (27º) |
| Daigoro, o menino | 3 | Recebe 1 Souvenir aleatório em cada Estalagem intermediária | 24,5 (20º) |
| Gotozaemon, o vendedor de souvenirs | 0 | +1 moeda a cada parada em Panorama | 27 (16º) |
| Jirocho, o yakuza | 5 | Pode apostar 1 moeda (dado da sorte) em cada Estalagem intermediária | 28,5 (9º) |

### 20.3 Personagens de *Matsuri* (16)

| Personagem | Moedas | Poder | Força* |
|---|---|---|---|
| Kamui, o andarilho | 3 | +3 pontos em cada Estalagem intermediária e na final se **não** comprar refeição | 18 (31º) |
| Suseri, a erudita | 3 | No fim, +1 ponto por **tipo diferente** de carta na coleção (12 tipos possíveis) | 21 (29º) |
| Mari, a poetisa | 4 | No Templo, 2 pontos por moeda doada (em vez de 1); Amuletos de graça | 21 (28º) |
| Iyasaka, o trabalhador | 5 | Na Fazenda: +1 moeda se pegar as 3, ou pode rolar de novo o dado se apostar | 21 (26º) |
| Chihaya, a banhista | 3 | Recebe 1 carta de Águas Termais em cada Estalagem intermediária | 21,5 (25º) |
| Kidzuna, a cozinheira | 3 | Nas Estalagens intermediárias, pode comprar uma 2ª refeição: revela o topo da pilha e decide se paga | 23 (23º) |
| Rakuren, o colecionador | 5 | Na Loja, pode tirar 4 Souvenirs + 1 Objeto Lendário aleatórios em vez da oferta normal | 23 (22º) |
| Marihito, o escritor | 5 | No fim, **dobra** uma de suas cartas de Caligrafia | 25 (19º) |
| Kushinada, a viajante do mundo | 4 | No início, cada outro jogador lhe dá 1 moeda; pode ver em segredo as Caligrafias e Amuletos dos outros | 24–31 (15º) |
| Yashima, a nobre | 4 | Recebe 1 Amuleto aleatório em cada Estalagem intermediária | 27 (14º) |
| Mutsumi, o brutamontes | 7 | Nas 4 primeiras Estalagens, **sai primeiro**, independentemente da ordem de chegada | 27 (12º) |
| Titia, a turista holandesa | 6 | Souvenirs de arte e Objetos Lendários custam 1 a menos | 27 (11º) |
| Ayumu, o caminhante | 5 | Toda refeição custa 1 moeda; Souvenirs de pequenos objetos são grátis | 35 (6º) |
| Misaki, o discípulo | 4 | Sempre que **qualquer** viajante para num Templo, Misaki pega 1 moeda do banco | 33–42 (3º) |
| Takeru, o conselheiro | 4 | Sempre que **qualquer** viajante para num Encontro, Takeru pega 1 moeda do banco | 36–42 (2º) |
| Musubi, o ladino | 6 | Nas Estalagens intermediárias, pega 1 moeda de cada um dos dois vizinhos na fila (ou do banco, se não puder) | 48 (1º) |

\* Força = nota de poder calculada pelo autor (modelo da seção 15.1) e posição no ranking
dos 32 personagens. É uma estimativa, não um dado oficial.

### 20.4 O que esses personagens pedem do motor

Os poderes novos usam **gatilhos que o jogo base não tem**. O sistema de ganchos da
seção 7 precisa ganhar estes:

| Gatilho novo | Personagens |
|---|---|
| Quando **outro** jogador para num espaço (`onAnyPlayerStop`) | Misaki, Takeru |
| Ao configurar a partida, mexendo nos outros jogadores (`onSetup`) | Kushinada |
| Mudar a **ordem de saída** da Estalagem (`overrideInnDeparture`) | Mutsumi |
| Ler a **posição na fila** da Estalagem e os vizinhos (`onInnArrive` com contexto da fila) | Musubi |
| Fazer as duas ações de um espaço de escolha (`allowBothActions`) | Miyataka, Kita |
| Substituir a oferta da Loja (`replaceShopOffer`) | Rakuren |
| Refeição extra antes da refeição normal | Kidzuna |
| Pontuação de fim de jogo baseada na coleção inteira | Suseri, Marihito, Kamui |
| Ver informação oculta dos outros | Kushinada |
| Desconto por tipo de Souvenir | Titia, Ayumu |
| Rolar o dado de novo | Iyasaka |

**Pontos de atenção para a UI:**
- Musubi e Mutsumi mexem com a **fila da Estalagem**, então ela precisa ficar
  visível e clara.
- O poder de Kushinada depende de **informação oculta por jogador**, o que reforça a
  necessidade do estado filtrado por jogador (seção 13).
- Misaki e Takeru ganham moedas **no turno dos outros**, então a interface precisa de
  notificações discretas desses ganhos.

