# Palimpsesto — conceito do jogo (v0.1)

> Documento de conceito. Parte do *Tokaido* (relatório em `tokaido-engenharia-reversa.md`)
> e da análise `estrada-real-vs-peabiru.md`. Ainda **não** é um livro de regras: define o
> mundo, o sistema e as decisões em aberto.
>
> *Palimpsesto*: pergaminho raspado e reescrito, em que o texto antigo continua visível por
> baixo do novo. Nome de trabalho.

---

## 1. Premissa

Um mesmo caminho, três tempos sobrepostos. Os jogadores atravessam a serra **hoje**, mas
cada parada guarda, por baixo, uma **estrada colonial** e, mais fundo, uma **trilha
indígena**. Viajar é também **ler o chão**: decidir quando aproveitar o presente e quando
raspar a superfície para lembrar o que veio antes.

**Pergunta do jogo:** *o que se vê de um caminho quando se olha para o que está por baixo
dele?*

---

## 2. Por que este caminho: o Caminho Velho já é um palimpsesto

A sobreposição não é uma licença poética: está documentada.

- O **Caminho Velho** da Estrada Real (Paraty → Minas) atravessava a Serra do Mar na altura de
  Cunha **usando uma trilha dos Guaianás**. Os Guaianás chegavam ao vale do Paraíba por
  trilhas que cruzavam a serra.
- A trilha foi depois **aberta por pessoas escravizadas** e transformada em rota oficial do
  ouro. Ganhou o nome "Caminho Velho" quando a rota nova foi concluída, por volta de 1725.
- Hoje o trecho Paraty–Cunha é estrada, parque nacional (Serra da Bocaina) e rota turística.
  O Instituto Estrada Real divide o Caminho Velho em 710 km e 27 trechos.

Três camadas reais no mesmo traçado:

| Camada | Tempo | O que o caminho era |
|---|---|---|
| **Superfície — Presente** | hoje | rota turística, estrada, parque, comunidades vivas |
| **Meio — Colônia** | séc. XVII–XVIII | estrada do ouro, registros da Coroa, tropas, trabalho escravizado |
| **Fundo — Trilha** | antes da colônia | trilha indígena pela serra; ligação, troca, deslocamento |

> **O Peabiru no projeto:** o Peabiru (rede guarani mais ao sul) não é este traçado. Ele
> entra como **referência de lógica e de cosmologia**: caminho como rede, caminho na terra
> espelhado no céu. Se quiser, pode virar uma expansão ou um "ramal" no futuro (decisão D1).

**Comunidades vivas no trecho inicial (a confirmar e contatar):** aldeias Guarani Mbyá na
região de Paraty, o Quilombo do Campinho da Independência e comunidades caiçaras. Elas são
interlocutoras naturais do projeto, não apenas "tema".

---

## 3. A mecânica central: raspar camadas

### 3.1 Base herdada do *Tokaido* (mantida)

- Caminho linear com **pousos obrigatórios** (as estalagens).
- **Quem está mais atrás joga.** Avançar depressa custa paradas.
- Espaços ocupados bloqueiam os outros.
- Pontuação imediata, coleções e maiorias.

### 3.2 O que é novo: cada espaço tem três camadas

Cada espaço do tabuleiro é uma **pilha de três camadas**. No início só a camada **Presente**
está visível. Ao parar num espaço, o jogador escolhe:

| Ação | Efeito |
|---|---|
| **Viver** (camada visível) | Faz a ação daquele espaço, como no *Tokaido* (comer, comprar artesanato, banho de cachoeira, paisagem…). Pontos imediatos |
| **Raspar** | Revela a camada de baixo **para todos, permanentemente**. Quem raspa ganha uma carta de **Memória** daquela camada, mas não faz a ação de superfície |

**Consequências do raspar:**
- **O tabuleiro muda durante a partida.** Ao longo da viagem o caminho vai "envelhecendo":
  espaços que eram restaurante viram registro da Coroa, e depois trilha. Os jogadores que
  vêm atrás encontram uma estrada diferente da que os primeiros viram.
- **Escolha individual com efeito coletivo:** raspar é bom para mim (Memória) e muda as
  opções de todos, o que pode ajudar ou atrapalhar quem vem atrás.
- **Tensão nova, somada à do *Tokaido*:** além de "andar ou parar", o jogador decide
  **aproveitar ou lembrar**.

### 3.3 Cartas de Memória: as coleções atravessam o tempo

A coleção principal do jogo (equivalente aos souvenirs) passa a ser de **Memórias**, e os
conjuntos premiam **ler o mesmo tipo de lugar em tempos diferentes**:

| Conjunto | Exemplo | Pontuação (proposta, a testar) |
|---|---|---|
| 1 camada | Memória do Presente | baixa |
| 2 camadas do mesmo tipo de lugar | Pouso hoje + pouso tropeiro | média |
| **Palimpsesto completo** (3 camadas) | Pousada + rancho de tropeiros + pouso de trilha | alta |

É a mecânica de set collection do *Tokaido* (1/3/5/7) com outro eixo: o tempo, em vez da
variedade.

### 3.4 A noite nos pousos: o caminho do céu

Nos pousos (estalagens) entra uma **fase de noite**. Na astronomia tupi-guarani, a Via
Láctea é lida como o **Caminho das Antas**, e a constelação da Anta (Tapi'i) marca a
passagem das estações. O tabuleiro ganha um **segundo trilho, no céu**, espelhando o da terra:

- à noite, cada jogador pode "ler o céu" e avançar no trilho celeste;
- o trilho celeste dá objetivos de fim de jogo (substitui ou complementa as Conquistas).

> **Atenção:** esta camada é a mais sensível do projeto. Constelações, nomes e sentidos
> variam entre povos e comunidades. Ela **só deve ser desenvolvida com participação
> indígena** (seção 7). Até lá, fica como espaço reservado no design.

### 3.5 O custo da riqueza (camada colonial)

A camada Colônia oferece **moedas rápidas** (ouro, comércio, contrabando), mas cada
extração deixa uma **Marca** no espaço: ele fica pior para quem vier depois, ou some uma
Memória possível. É assim que o jogo torna visível, sem discurso, o custo de uma estrada feita
para tirar riqueza do lugar. A proposta exata está em aberto (decisão D4).

---

## 4. Tradução do *Tokaido* para as camadas

| *Tokaido* | Presente | Colônia | Trilha |
|---|---|---|---|
| Estalagem / refeição | Pousada, comida caiçara e mineira | Rancho de tropeiros, feijão tropeiro | Pouso de trilha, alimento da mata (pesquisa) |
| Loja / souvenirs | Feira de artesanato (cerâmica, tecelagem, cachaça, doces) | Comércio de tropa, registro da Coroa | Troca entre povos |
| Fazenda (+moedas) | Trabalho temporário, colheita | Mineração, ouro (gera **Marca**) | — (a trilha não acumula moeda) |
| Panoramas | Mar de Paraty, Serra da Bocaina, Vale do Paraíba | Mesma paisagem desenhada como cartografia colonial | Mesma paisagem como percurso a pé, marcos naturais |
| Águas termais | Cachoeira, poço | Bica, chafariz | Rio, travessia |
| Templo (doações) | Festa, romaria, congado | Igreja, irmandades (incluindo irmandades negras) | Lugar sagrado (só com orientação indígena) |
| Encontros | Pessoas de hoje (moradores, guias, artesãos) | Tropeiro, escravizado em fuga, quilombola, fiscal da Coroa | (definido com as comunidades) |

**O tipo de lugar se mantém nas três camadas** (onde se come, onde se troca, onde se reza).
É isso que permite os conjuntos de Memória da seção 3.3.

---

## 5. Viajantes: cada um lê uma camada

No *Tokaido* cada viajante tem um poder. Aqui, **cada viajante é um leitor do caminho**,
com facilidade para uma camada. Proposta inicial (nomes e perfis a desenvolver):

| Viajante | Camada que lê melhor | Ideia de poder |
|---|---|---|
| Jovem Guarani Mbyá voltando para a aldeia | Trilha | Raspa até a Trilha de uma vez (pula a Colônia) |
| Griô do quilombo | Colônia | Encontros da Colônia rendem Memória extra |
| Arqueóloga | Trilha / Colônia | Pode olhar a camada de baixo antes de decidir |
| Fotógrafa | Presente | Paisagens rendem mais |
| Cozinheira | Presente | Refeição mais barata; Memória ao comer pratos de outra camada |
| Violeiro | Presente / Colônia | Ganha nos encontros e nas festas |
| Geóloga (mineração) | Colônia | Vê as Marcas; tem bônus ao **não** extrair |
| Ciclista | Presente | Pode andar mais longe sem pular pousos |

Isso conversa com a sua forma de trabalhar: **cada viajante é um guia diferente dentro do
mesmo sistema**, com uma leitura própria do mesmo mapa.

> Personagens indígenas e quilombolas devem ser escritos **com** as pessoas dessas
> comunidades, não só inspirados nelas (seção 7).

---

## 6. Direção estética: três linguagens visuais

| Camada | Linguagem | Referências |
|---|---|---|
| **Presente** | Fotografia, cor saturada, sinalização de estrada, carimbo de passaporte | Guias de viagem, cartazes de festa |
| **Colônia** | **Cartografia setecentista**, tinta ferrogálica, **pintura de ex-voto** | Mapas coloniais, ex-votos de igrejas mineiras e paulistas |
| **Trilha** | **Não inventar grafismo.** Linguagem a ser criada com artistas indígenas; até lá, só natureza e chão (pegadas, folhas, pedra, estrelas) | Artistas Guarani contemporâneos (a convidar) |

**Recurso visual central:** a **raspagem**.
- **Físico:** espaços em peças empilhadas, ou cartas com camadas, ou acetato transparente.
- **Digital:** efeito de "raspadinha" ao revelar a camada; um controle deslizante de tempo para
  ver o tabuleiro inteiro em qualquer camada; o caminho envelhece visualmente durante a partida.

---

## 7. Princípios éticos (fazem parte do design)

1. **Co-criação com as comunidades** do trecho (Guarani Mbyá, quilombolas, caiçaras), com
   **crédito e remuneração**. Modelo de referência: *Huni Kuin: Yube Baitana*.
2. **A camada Trilha não é exótica nem extinta.** Os povos indígenas aparecem também no
   **Presente**: estão vivos e caminham por ali hoje.
3. **A camada Colônia não é celebrada nem apagada.** O barroco e o ouro aparecem com seu custo.
4. **Fontes, não mistério.** Pesquisa acadêmica e conhecimento das comunidades; nada de
   imaginário pseudoarqueológico.
5. **Conhecimento sagrado ou restrito fica de fora**, a menos que as comunidades indiquem o
   contrário.

---

## 8. Decisões

### Tomadas (17/12/2026)

| # | Decisão | Escolha | Consequência para o projeto |
|---|---|---|---|
| **D1** | Recorte | **Caminho Velho inteiro**, Paraty → Ouro Preto (~710 km) | 4 trechos e 5 pousos; proposta inicial: Paraty → Cunha → Garganta do Embaú → São João del-Rei → Ouro Preto (validar na pesquisa) |
| **D2** | Formato | **Digital**, mas simulando a experiência física; **vários jogadores, cada um no seu celular** | Visual de peças, cartas e mesa reais; arquitetura com servidor e estado filtrado por jogador (relatório do *Tokaido*, seções 13 e 17) |
| **D3** | Camadas | **Três**: Presente, Colônia, Trilha | — |
| **D4** | Crítica | **Na mecânica e também nos textos e cartas** | Cartas e encontros com texto de contexto; exige revisão histórica |
| **D5** | Fantástico | **Entidades mágicas e encantadas podem aparecer, mas não como folclore** | Categoria própria, as **Presenças**: entidades originais, nascidas do caminho e das suas camadas, tratadas como presenças reais do lugar. Nada de Saci, Curupira etc. |
| **D6** | Público | **Hobby e escola** | Regras em camadas de complexidade (modo introdutório) e material de apoio para professores |

### Ainda em aberto

- O papel mecânico das Presenças (eventos? encontros especiais? efeitos sobre a raspagem?).
- O peso exato das Marcas (3.5) e a pontuação das Memórias (3.3), que dependem de teste.

---

## 9. Próximos passos sugeridos

1. ~~Fechar D1–D3~~ (feito). Produzir os elementos gráficos com o caderno `palimpsesto-prompts.md`.
2. Levantar os **espaços reais** do recorte escolhido e as três camadas de cada um (pesquisa de
   campo e fontes).
3. Protótipo de papel com **apenas Presente + Colônia** para testar se "viver × raspar" é
   divertido antes de entrar na camada mais sensível.
4. Em paralelo, iniciar o **contato com as comunidades**.

---

## Fontes desta etapa

- [Caminho Velho e a trilha dos Guaianás — Revista Geonomos/UFMG](https://periodicos.ufmg.br/index.php/revistageonomos/article/view/11711/8451)
- [Caminho Velho, trilha indígena e abertura por escravizados — Iluminuras/UFRGS](https://seer.ufrgs.br/index.php/iluminuras/article/download/101035/pdf/454363)
- [Uma breve história de Paraty — Ibram](https://www.gov.br/museus/pt-br/centrais-de-conteudo/publicacoes/livros/uma-breve-historia-de-paraty/@@download/file)
- [Caminho Velho, trecho Cunha–Guaratinguetá — Instituto Estrada Real](https://institutoestradareal.com.br/en/roteiros-planilhados/caminho-velho/trecho/cunha-sp+guaratingueta-sp)
- [Caminho do Mambucaba — ICMBio / PARNA Serra da Bocaina](https://assiste.icmbio.gov.br/parnaserradabocaina/images/stories/Folder_PARNASerraBocaina_CaminhoMambucaba.pdf)
- [Astronomia tupi-guarani e a constelação da Anta — UFRPE](https://www.arandu.ufrpe.br/bitstreams/2520925b-f621-4b0d-bc33-29ed4c5ace2b/download)
- [Astronomia indígena — TecMundo](https://www.tecmundo.com.br/ciencia/288772-astronomia-indigena-importancia-conhecimento-ancestral-brasil.htm)
- [O homem que mapeia o céu dos índios (Germano Afonso) — Vice](https://www.vice.com/pt/article/astronomo-germano-afonso-homem-que-mapeia-o-ceu-dos-indios/)
- [Culturas Estelares vol. 4: Anta do Norte Guarani — Fiocruz](https://www.museudavida.fiocruz.br/images/Publicacoes_Educacao/PDFs/CulturasEstelares2021vol4.pdf)
- [Constelação do Cervo e cosmologia Guarani-Mbyá — eduCAPES](https://educapes.capes.gov.br/bitstream/capes/1174826/2/Volume10CERVOConstelacaocomISBN.pdf)
