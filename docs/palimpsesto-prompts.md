# Palimpsesto — caderno de prompts para os elementos gráficos (v0.1)

> Prompts em **inglês** (os geradores de imagem respondem melhor), com título e uso em português.
> Cada prompt já vem **completo**: estilo global + estilo da camada + restrições. É só copiar e colar.
> Testado como texto para Gemini, mas serve para Midjourney, Firefly, DALL·E, Ideogram etc.
> Os IDs (`tile-feira-P`, `card-meal-C-angu-panela`…) são os nomes de arquivo sugeridos, que o app vai usar depois.

---

## 0. Como usar (leia antes)

1. **Gere primeiro as 4 folhas de estilo (seção 1).** Escolha a melhor de cada camada e **anexe-a como imagem de referência**
   em todas as gerações seguintes daquela camada, com a frase: *"Use the attached image as the style reference."*
   Sem isso, cada imagem sai num estilo diferente.
2. **Mesma composição em três camadas:** o gerador não mantém a composição sozinho. Gere a versão **Presente** primeiro e
   anexe-a ao pedir a Colônia e a Trilha, com: *"Keep exactly the same composition, viewpoint and layout as the attached
   image, only change the era and style as described."* É isso que faz o efeito de raspagem funcionar.
3. **Sem texto nas imagens.** Nomes, números e títulos entram depois, no app ou num editor (Figma, Canva).
   Os geradores erram letras, por isso todo prompt proíbe texto.
4. **Fundo:** os geradores não fazem transparência de verdade. Peças e fichas pedem fundo cinza liso, que se recorta depois
   (remove.bg, Photoshop, Figma).
5. **Formatos:** 1:1 (casas, fichas, carimbos), 3:4 (cartas, retratos), 4:3 (pousos), 16:9 (trechos do tabuleiro, mesa),
   9:16 (tela inicial do celular).
6. **Imagens provisórias (PLACEHOLDER):** a camada **Trilha**, os viajantes **indígena** e **quilombola** e a casa de devoção da
   Trilha são versões provisórias, para testar o jogo. A versão final deve ser feita **com** as comunidades (princípios na
   seção 7 do documento de conceito). Os prompts já evitam cocar, pintura corporal e grafismos inventados.
7. **Uso comercial:** confira os termos do gerador escolhido sobre uso comercial e direitos antes de publicar.

---

## A. O sistema reutilizável (como as peças se montam)

Em vez de gerar cada peça como uma imagem única, o jogo é montado a partir de **quatro famílias de elementos
reutilizáveis**, que o app combina na hora:

| Família | O que é | Quantidade | Por que reaproveita |
|---|---|---|---|
| **Símbolos** | pictogramas de uma cor, coloridos pelo app | ~27 | o mesmo símbolo marca a casa, o verso do baralho, o carimbo, o preço e o botão |
| **Molduras** | casa (medalhão), carta, carimbo, plaquinha de nome — uma por camada | 3 × 4 | toda carta e toda casa usa a moldura da camada em que está |
| **Texturas** | papel de cada camada + borda rasgada | 5 | fundo das molduras, efeito de raspagem, mesa |
| **Cenas** | ilustrações de lugar, comida, gente | ~100 | cada cena tem mais de um uso (abaixo) |

**Regra de cor:** símbolos são gerados em **preto sobre branco** e o app aplica a cor da camada
(Presente: azul-petróleo e terracota; Colônia: sépia e vermelho-sangue; Trilha: vermelho-argila e verde-escuro; Céu: índigo e branco).
Um único arquivo de símbolo serve para as três camadas.

**Uma cena, vários usos:**

| Cena | Usos |
|---|---|
| Cena da casa (seção 2) | casa ampliada ao tocar · **arte da carta de Memória** ganha ao raspar aquela casa · álbum de viagem no fim da partida |
| Cena do pouso (seção 3) | tela de chegada ao pouso · fundo da fase de noite (versão escurecida pelo app) · álbum |
| Trecho do tabuleiro (seção 4) | fundo do tabuleiro · tela de transição entre trechos |
| Retrato do viajante (seção 6) | carta de personagem · avatar no celular · peão ilustrado no tabuleiro (recorte circular) |
| Comida e artesanato (seção 5) | carta · ícone grande na tela de compra · conjunto no painel do jogador |

**Como uma peça é montada (exemplos):**

| Peça | Montagem |
|---|---|
| Casa "Águas" na camada Colônia | `frame-medalhao-C` + símbolo `agua` (sépia) + recorte de `tile-agua-C` |
| Verso do baralho de Encontro | `frame-verso` + símbolo `encontro` grande no centro |
| Carimbo "Prosa boa" | `frame-carimbo` + símbolo `encontro` (verde) |
| Carta de refeição Colônia | `frame-C` + `card-meal-C-…` + símbolos `ouro` (preço) e `pontos` |
| Ficha de Marca no tabuleiro | `comp-base-ficha` + símbolo `marca` |

> **Os símbolos são a parte em que a IA de imagem mais erra** (traço inconsistente de um ícone para outro).
> As folhas de símbolos abaixo servem para **explorar a linguagem**. A versão final deve ser **redesenhada em vetor (SVG)**.
> Essa parte eu consigo fazer: escrevo os SVGs a partir da folha que você aprovar.

---

## B. Biblioteca de símbolos

| ID | Símbolo | Desenho | Onde aparece |
|---|---|---|---|
| `sym-camada-presente` | Camada Presente | a simple round road-sign shape with a winding road inside | casas, cartas, filtro de camada, botão do controle de tempo |
| `sym-camada-colonia` | Camada Colônia | a mule's horseshoe | casas, cartas, filtro de camada |
| `sym-camada-trilha` | Camada Trilha | a single bare footprint | casas, cartas, filtro de camada |
| `sym-ceu` | Céu / noite | a band of small stars over a mountain line | fase de noite, trilho do céu, verso de carta |
| `sym-feira` | Feira / Troca | a knotted cord joining two bundles | casa, verso do baralho de Troca, carimbo Colecionador |
| `sym-trabalho` | Trabalho | a hoe crossed with a gold pan | casa |
| `sym-mar` | Panorama Mar | three wave lines under a small island | casa, cartas de panorama, conquista |
| `sym-serra` | Panorama Serra | two mountain peaks with a zigzag path | casa, cartas de panorama, conquista |
| `sym-vale` | Panorama Vale | a river ribbon between two gentle slopes | casa, cartas de panorama, conquista |
| `sym-agua` | Águas | a water drop with ripple rings | casa, verso do baralho de Águas, carimbo |
| `sym-festa` | Festa / Devoção | a small drum with two ribbons | casa, ranking de doações |
| `sym-encontro` | Encontro | two paths crossing | casa, verso do baralho de Encontro, carimbo Prosa boa |
| `sym-pouso` | Pouso | a roof over a clay pot with steam | casas de pouso, verso do baralho de Refeição, carimbo Bom de garfo |
| `sym-viver` | Ação: Viver | an open hand | botão de ação, ajuda |
| `sym-raspar` | Ação: Raspar | a curled corner of torn paper | botão de ação, animação, ajuda |
| `sym-memoria` | Memória | three stacked torn paper layers | ficha, verso do baralho, carimbo Palimpsesto, placar |
| `sym-ficha` | Ficha de viagem (moeda) | a round coin with a winding road | placar, preços nas cartas, ficha física |
| `sym-ouro` | Ouro | a rough nugget | placar, preços nas cartas da Colônia |
| `sym-marca` | Marca | a crack splitting a circle | casa marcada, cartas, placar |
| `sym-exvoto` | Ex-voto | a small hanging plaque with a heart | doação, ranking |
| `sym-presenca` | Presença | a slow spiral of mist | verso do baralho, aviso de Presença |
| `sym-ceramica` | Família Cerâmica | a round bowl | cartas de Troca, conjuntos |
| `sym-tecido` | Família Tecido | a folded striped cloth | cartas de Troca, conjuntos |
| `sym-pedra-madeira` | Família Pedra e madeira | a small carved bird | cartas de Troca, conjuntos |
| `sym-sabor` | Família Comer e beber | a bottle beside a jar | cartas de Troca, conjuntos |
| `sym-pontos` | Pontos | a small flag on a path | placar, cartas |
| `sym-jogador-vez` | Sua vez | an arrow following a curved path | interface |

Gere os símbolos **em folhas de 9** (todos do mesmo jeito na mesma imagem, o que mantém a consistência do traço):

**`symsheet-1`** — Camada Presente, Camada Colônia, Camada Trilha, Céu / noite, Feira / Troca, Trabalho, Panorama Mar, Panorama Serra, Panorama Vale · formato **1:1**

```text
An icon sheet of nine pictograms for a board game, arranged in a 3 by 3 grid with equal spacing, each icon centered in its own cell, in this order: 1) a simple round road-sign shape with a winding road inside; 2) a mule's horseshoe; 3) a single bare footprint; 4) a band of small stars over a mountain line; 5) a knotted cord joining two bundles; 6) a hoe crossed with a gold pan; 7) three wave lines under a small island; 8) two mountain peaks with a zigzag path; 9) a river ribbon between two gentle slopes. Pictogram style: single-weight brush-ink line with a slightly hand-made edge, flat solid black on pure white, no shading, no gradients, no color, generous padding, consistent stroke width across the whole set, designed to be recolored and to read clearly at 24 pixels on a phone screen. No text, letters or numbers. Avoid: Japanese or East Asian elements, tribal patterns, any text.
```

**`symsheet-2`** — Águas, Festa / Devoção, Encontro, Pouso, Ação: Viver, Ação: Raspar, Memória, Ficha de viagem (moeda), Ouro · formato **1:1**

```text
An icon sheet of nine pictograms for a board game, arranged in a 3 by 3 grid with equal spacing, each icon centered in its own cell, in this order: 1) a water drop with ripple rings; 2) a small drum with two ribbons; 3) two paths crossing; 4) a roof over a clay pot with steam; 5) an open hand; 6) a curled corner of torn paper; 7) three stacked torn paper layers; 8) a round coin with a winding road; 9) a rough nugget. Pictogram style: single-weight brush-ink line with a slightly hand-made edge, flat solid black on pure white, no shading, no gradients, no color, generous padding, consistent stroke width across the whole set, designed to be recolored and to read clearly at 24 pixels on a phone screen. No text, letters or numbers. Avoid: Japanese or East Asian elements, tribal patterns, any text.
```

**`symsheet-3`** — Marca, Ex-voto, Presença, Família Cerâmica, Família Tecido, Família Pedra e madeira, Família Comer e beber, Pontos, Sua vez · formato **1:1**

```text
An icon sheet of nine pictograms for a board game, arranged in a 3 by 3 grid with equal spacing, each icon centered in its own cell, in this order: 1) a crack splitting a circle; 2) a small hanging plaque with a heart; 3) a slow spiral of mist; 4) a round bowl; 5) a folded striped cloth; 6) a small carved bird; 7) a bottle beside a jar; 8) a small flag on a path; 9) an arrow following a curved path. Pictogram style: single-weight brush-ink line with a slightly hand-made edge, flat solid black on pure white, no shading, no gradients, no color, generous padding, consistent stroke width across the whole set, designed to be recolored and to read clearly at 24 pixels on a phone screen. No text, letters or numbers. Avoid: Japanese or East Asian elements, tribal patterns, any text.
```

---

## C. Kit de molduras e texturas

**`tex-papel-P`** — Papel — Presente · formato **1:1**

```text
Seamless flat texture of smooth off-white recycled paper with faint fiber, even light, nothing printed. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tex-papel-C`** — Papel — Colônia · formato **1:1**

```text
Seamless flat texture of aged laid paper with chain lines and light foxing stains, even light, nothing printed. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tex-papel-T`** — Papel — Trilha · formato **1:1**

```text
Seamless flat texture of handmade rough paper tinted with red clay, subtle fibers, even light, nothing printed. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tex-papel-N`** — Papel — Céu · formato **1:1**

```text
Seamless flat texture of deep indigo paper with a very fine speckle like distant stars, even light. NIGHT SKY: deep indigo fading to black, a dense Milky Way band, scattered stars, faint mountain silhouettes at the bottom; no constellation lines, no figures drawn in the stars. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tex-rasgo`** — Borda rasgada (máscara da raspagem) · formato **16:9**

```text
A long horizontal strip of torn paper edge, white paper torn against a pure black background, irregular fibrous edge, high contrast, for use as a mask. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-medalhao-P`** — Moldura de casa (medalhão vazio) — Presente · formato **1:1**

```text
Empty circular board-space medallion frame seen from above, ornament only on the ring, the inner circle left completely blank and flat for content added later, plain off-white background outside. Subject: an empty medallion frame. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-placa-P`** — Plaquinha de nome (vazia) — Presente · formato **4:1 (ou 16:9 e recortar)**

```text
Empty horizontal name plate / banner for a game interface, blank center, ornament only at the ends, plain flat background. Subject: an empty name plate. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-medalhao-C`** — Moldura de casa (medalhão vazio) — Colônia · formato **1:1**

```text
Empty circular board-space medallion frame seen from above, ornament only on the ring, the inner circle left completely blank and flat for content added later, plain off-white background outside. Subject: an empty medallion frame. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-placa-C`** — Plaquinha de nome (vazia) — Colônia · formato **4:1 (ou 16:9 e recortar)**

```text
Empty horizontal name plate / banner for a game interface, blank center, ornament only at the ends, plain flat background. Subject: an empty name plate. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-medalhao-T`** — Moldura de casa (medalhão vazio) — Trilha · formato **1:1**

```text
Empty circular board-space medallion frame seen from above, ornament only on the ring, the inner circle left completely blank and flat for content added later, plain off-white background outside. Subject: an empty medallion frame. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-placa-T`** — Plaquinha de nome (vazia) — Trilha · formato **4:1 (ou 16:9 e recortar)**

```text
Empty horizontal name plate / banner for a game interface, blank center, ornament only at the ends, plain flat background. Subject: an empty name plate. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-carimbo`** — Moldura de carimbo (vazia) · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: an empty round rubber-stamp ink impression with a double ring border and a blank center, black ink on white, slightly uneven ink. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-verso`** — Verso de carta (modelo único, vazio no centro) · formato **3:4**

```text
Board game card back template, portrait, symmetrical border ornament, a blank circular area in the center for an emblem added later, background showing three subtle torn paper layers (present colors on top, colonial sepia in the middle, clay red at the edges). Subject: an empty card back. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`comp-base-ficha`** — Base de ficha (vazia) · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: an empty round cardboard game token with a thin beveled edge and a blank flat face. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 1. Folhas de estilo (gerar primeiro)

**`style-P`** — Folha de estilo — Presente · formato **1:1**

```text
Style reference sheet, 2 by 3 grid of small square vignettes with thin gutters. Subject: a style reference sheet with six small vignettes of the same mountain road: a cyclist, a pousada window, a plate of food, a waterfall, a market stall, a bus stop. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`style-C`** — Folha de estilo — Colônia · formato **1:1**

```text
Style reference sheet, 2 by 3 grid of small square vignettes with thin gutters. Subject: a style reference sheet with six small ex-voto style vignettes of the same mountain road: a mule train, a customs post, a chapel, gold panning, a trading stop, a ship in a bay. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`style-T`** — Folha de estilo — Trilha · formato **1:1**

```text
Style reference sheet, 2 by 3 grid of small square vignettes with thin gutters. Subject: a style reference sheet with six small vignettes of the same mountain trail: footprints on clay, tree ferns in fog, river stones, a quiet clearing, roots, fireflies. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`style-N`** — Folha de estilo — Céu · formato **1:1**

```text
Style reference sheet, 2 by 3 grid of small square vignettes with thin gutters. Subject: a style reference sheet with three night-sky vignettes over the Serra do Mar. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. NIGHT SKY: deep indigo fading to black, a dense Milky Way band, scattered stars, faint mountain silhouettes at the bottom; no constellation lines, no figures drawn in the stars. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 2. Casas do tabuleiro (8 tipos × 3 camadas)

São as **cenas** das casas. No tabuleiro, a casa é `frame-medalhao-[camada]` + símbolo; a cena aparece ao tocar na casa, vira a arte da **carta de Memória** e entra no álbum final.
Gere a camada **Presente** primeiro e use-a como referência de composição para as outras duas.

### Feira / Troca (≈ Loja)

**`tile-feira-P`** — Feira / Troca (≈ Loja) — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a small street-market stall with handmade ceramic bowls, woven textiles, bottles and jars of sweets. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-feira-C`** — Feira / Troca (≈ Loja) — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a mule-train trading stop: saddlebags, salt sacks, iron tools and cloth bundles on the ground beside a wooden customs post. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-feira-T`** — Feira / Troca (≈ Loja) — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a bundle of fruit and a fish wrapped in leaves resting on a flat stone beside a river, as if left there for exchange. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Trabalho (≈ Fazenda)

**`tile-trabalho-P`** — Trabalho (≈ Fazenda) — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a small family coffee and banana plot with harvest crates and a straw hat hanging on a fence post. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-trabalho-C`** — Trabalho (≈ Fazenda) — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: gold panning in a muddy stream: wooden gold pans and a heap of washed gravel, the water clouded brown. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-trabalho-T`** — Trabalho (≈ Fazenda) — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a small forest clearing with manioc and maize growing among old stumps. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Panorama: Mar

**`tile-mar-P`** — Panorama: Mar — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: Paraty bay with green islands and a painted wooden fishing boat. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-mar-C`** — Panorama: Mar — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: Paraty bay drawn as a manuscript map view with a sailing ship and tiny anchored boats. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-mar-T`** — Panorama: Mar — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: the bay at dawn seen from the forest edge, untouched shore and calm water. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Panorama: Serra

**`tile-serra-P`** — Panorama: Serra — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a mountain road curving through the misty Serra do Mar with a lone cyclist. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-serra-C`** — Panorama: Serra — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a mule train climbing a stone-paved switchback trail on a steep mountain. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-serra-T`** — Panorama: Serra — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: barefoot footprints on a clay trail climbing through fog and tree ferns. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Panorama: Vale

**`tile-vale-P`** — Panorama: Vale — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: the wide Paraíba river valley with farmland and the blue Mantiqueira range far behind. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-vale-C`** — Panorama: Vale — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: the Paraíba valley as a map-like view, the river as a ribbon, a small chapel and a farmhouse. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-vale-T`** — Panorama: Vale — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a wide river valley with wetland birds and no buildings at all. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Águas (≈ Águas Termais)

**`tile-agua-P`** — Águas (≈ Águas Termais) — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a waterfall pool with towels and sandals left on the warm rocks. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-agua-C`** — Águas (≈ Águas Termais) — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a stone public fountain (chafariz) with clay water jars waiting in line. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-agua-T`** — Águas (≈ Águas Termais) — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a clear river crossing on stepping stones. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Festa / Devoção (≈ Templo)

**`tile-festa-P`** — Festa / Devoção (≈ Templo) — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a small-town street festival with paper lanterns, colored ribbons and a congado drum. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-festa-C`** — Festa / Devoção (≈ Templo) — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: the interior of a modest colonial chapel of a Black lay brotherhood, candles and small painted ex-voto panels on the walls. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-festa-T`** — Festa / Devoção (≈ Templo) — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a forest clearing at dusk around a single ancient tree, empty and quiet (placeholder until community guidance). Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Encontro

**`tile-encontro-P`** — Encontro — Presente · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a roadside bench with two backpacks and two cups of coffee, a conversation implied. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-encontro-C`** — Encontro — Colônia · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: a resting place under a tree with a mule driver's hat, a water gourd and a coiled rope, no people. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`tile-encontro-T`** — Encontro — Trilha · formato **1:1**

```text
Square scene illustration for a board-game space, one centered subject inside the central circle of the image so it can be cropped into a round medallion later, simple readable composition that still reads at 120 pixels, the scene continues to the edges, no border, no frame. Subject: two sets of footprints meeting on a forest trail. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 3. Pousos (5 estalagens × 3 camadas)

Pousos sugeridos para o Caminho Velho (a validar na pesquisa): Paraty → Cunha → Garganta do Embaú → São João del-Rei → Ouro Preto.

### Paraty (início)

**`pouso-paraty-P`** — Paraty (início) — Presente · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: colorful colonial houses on stone streets partly flooded by the high tide, warm lit inn windows at dusk. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-paraty-C`** — Paraty (início) — Colônia · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: the port of Paraty as an ex-voto view, chests being carried down to boats, ships in the bay. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-paraty-T`** — Paraty (início) — Trilha · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: the shore at the foot of the Serra do Mar where a forest trail meets the sea, before any town. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Cunha (topo da Serra do Mar)

**`pouso-cunha-P`** — Cunha (topo da Serra do Mar) — Presente · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: a highland village with smoking wood-fired ceramic kilns among rolling green hills. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-cunha-C`** — Cunha (topo da Serra do Mar) — Colônia · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: a muleteers' ranch at the top of the serra, mules resting in a wooden corral, cooking smoke. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-cunha-T`** — Cunha (topo da Serra do Mar) — Trilha · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: high grassland at the top of the Serra do Mar where the trail leaves the forest. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Garganta do Embaú (Mantiqueira)

**`pouso-embau-P`** — Garganta do Embaú (Mantiqueira) — Presente · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: a road through a mountain gap of the Serra da Mantiqueira with a small roadside inn. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-embau-C`** — Garganta do Embaú (Mantiqueira) — Colônia · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: the Embaú gorge pass with a Crown checkpoint gate and a mule train waiting. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-embau-T`** — Garganta do Embaú (Mantiqueira) — Trilha · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: a narrow mountain gap with a stream and a trail threading through it. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### São João del-Rei

**`pouso-sjdr-P`** — São João del-Rei — Presente · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: baroque church towers at evening with church bells and a small restaurant on the street. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-sjdr-C`** — São João del-Rei — Colônia · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: a mining town as an ex-voto view with church, mule trains and a gold smelting house. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-sjdr-T`** — São João del-Rei — Trilha · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: the open hills of the Campos das Vertentes with the trail crossing them. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Ouro Preto (chegada)

**`pouso-ouropreto-P`** — Ouro Preto (chegada) — Presente · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: steep stone streets and baroque churches on the hills of Ouro Preto, and on a distant hill the raw scar of an open-pit mine. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-ouropreto-C`** — Ouro Preto (chegada) — Colônia · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: Vila Rica as an ex-voto view, mine tunnels dug into the hills above the churches. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`pouso-ouropreto-T`** — Ouro Preto (chegada) — Trilha · formato **4:3**

```text
Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, clear focal point in the center third, room at the top for a name plate added later. Subject: the Itacolomi peak over untouched hills, a stream with glittering golden sand. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 4. Tabuleiro: os 4 trechos × 3 camadas

Fundos panorâmicos que ficam por trás das casas. No app, o trecho troca de camada conforme os jogadores raspam.

### Trecho 1 — Paraty → Cunha (subida da Serra do Mar)

**`board-t1-P`** — Trecho 1 — Paraty → Cunha (subida da Serra do Mar) — Presente · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: from the bay of Paraty up the steep Serra do Mar through dense Atlantic Forest to the highland grasslands. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t1-C`** — Trecho 1 — Paraty → Cunha (subida da Serra do Mar) — Colônia · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: from the bay of Paraty up the steep Serra do Mar through dense Atlantic Forest to the highland grasslands. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t1-T`** — Trecho 1 — Paraty → Cunha (subida da Serra do Mar) — Trilha · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: from the bay of Paraty up the steep Serra do Mar through dense Atlantic Forest to the highland grasslands. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Trecho 2 — Cunha → Embaú (Vale do Paraíba)

**`board-t2-P`** — Trecho 2 — Cunha → Embaú (Vale do Paraíba) — Presente · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: from the highlands down into the broad Paraíba river valley and toward the blue wall of the Mantiqueira. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t2-C`** — Trecho 2 — Cunha → Embaú (Vale do Paraíba) — Colônia · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: from the highlands down into the broad Paraíba river valley and toward the blue wall of the Mantiqueira. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t2-T`** — Trecho 2 — Cunha → Embaú (Vale do Paraíba) — Trilha · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: from the highlands down into the broad Paraíba river valley and toward the blue wall of the Mantiqueira. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Trecho 3 — Embaú → São João del-Rei (Mantiqueira e Campos das Vertentes)

**`board-t3-P`** — Trecho 3 — Embaú → São João del-Rei (Mantiqueira e Campos das Vertentes) — Presente · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: through the Mantiqueira gap and over the open rolling hills of the Campos das Vertentes. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t3-C`** — Trecho 3 — Embaú → São João del-Rei (Mantiqueira e Campos das Vertentes) — Colônia · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: through the Mantiqueira gap and over the open rolling hills of the Campos das Vertentes. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t3-T`** — Trecho 3 — Embaú → São João del-Rei (Mantiqueira e Campos das Vertentes) — Trilha · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: through the Mantiqueira gap and over the open rolling hills of the Campos das Vertentes. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### Trecho 4 — São João del-Rei → Ouro Preto (terras do ouro)

**`board-t4-P`** — Trecho 4 — São João del-Rei → Ouro Preto (terras do ouro) — Presente · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: through iron-red hills and mining country to the steep hills under the Itacolomi peak. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t4-C`** — Trecho 4 — São João del-Rei → Ouro Preto (terras do ouro) — Colônia · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: through iron-red hills and mining country to the steep hills under the Itacolomi peak. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-t4-T`** — Trecho 4 — São João del-Rei → Ouro Preto (terras do ouro) — Trilha · formato **16:9**

```text
Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, a winding path running through the whole width at mid height with space along it for round space markers added later, no markers drawn. Subject: through iron-red hills and mining country to the steep hills under the Itacolomi peak. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`board-ceu`** — Trilho do céu (fase de noite nos pousos) · formato **16:9**

```text
Long horizontal night-sky board strip with a gentle arc of space along the Milky Way for round markers added later, no markers drawn. Subject: the Milky Way arching over the dark silhouette of the whole mountain route. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. NIGHT SKY: deep indigo fading to black, a dense Milky Way band, scattered stars, faint mountain silhouettes at the bottom; no constellation lines, no figures drawn in the stars. Placeholder: constellations and their meanings will be defined with Guarani collaborators. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 5. Cartas

> **Versos:** não há um prompt por baralho. Todos usam `frame-verso` (seção C) + o símbolo do baralho no centro
> (`sym-memoria`, `sym-pouso`, `sym-encontro`, `sym-feira`, `sym-agua`, `sym-ceu`, `sym-presenca`).

### 5.1 Molduras de carta (uma por camada, usadas por todos os baralhos)

**`frame-P`** — Moldura — Presente · formato **3:4**

```text
Empty board game card frame template, portrait, blank illustration window in the upper 60 percent, blank text box in the lower part, ornament only on the border. Subject: an empty frame, nothing inside the windows. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-C`** — Moldura — Colônia · formato **3:4**

```text
Empty board game card frame template, portrait, blank illustration window in the upper 60 percent, blank text box in the lower part, ornament only on the border. Subject: an empty frame, nothing inside the windows. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`frame-T`** — Moldura — Trilha · formato **3:4**

```text
Empty board game card frame template, portrait, blank illustration window in the upper 60 percent, blank text box in the lower part, ornament only on the border. Subject: an empty frame, nothing inside the windows. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### 5.2 Refeições

**`card-meal-P-azul-marinho`** — Refeição — Presente: azul-marinho · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a clay pot of caiçara fish stew with green banana, dark bluish broth. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-P-feijao-tropeiro`** — Refeição — Presente: feijao-tropeiro · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a plate of feijão tropeiro with kale, crackling and fried egg. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-P-frango-quiabo`** — Refeição — Presente: frango-quiabo · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: chicken with okra and a mound of soft angu in an iron pan. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-P-pao-de-queijo`** — Refeição — Presente: pao-de-queijo · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: cheese breads and filtered coffee in a cloth strainer. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-P-doce-de-leite`** — Refeição — Presente: doce-de-leite · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: dulce de leche with a slice of fresh Minas cheese on a wooden board. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-P-pastel-palmito`** — Refeição — Presente: pastel-palmito · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: crisp pastries filled with heart of palm on paper. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-C-matula`** — Refeição — Colônia: matula · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a muleteer's ration: beans, bacon and manioc flour in a gourd. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-C-pacoca-carne`** — Refeição — Colônia: pacoca-carne · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: pounded dried meat with manioc flour in a wooden mortar. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-C-angu-panela`** — Refeição — Colônia: angu-panela · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: angu in a blackened clay pot over embers. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-C-rapadura`** — Refeição — Colônia: rapadura · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: blocks of rapadura and a small jug beside a saddlebag. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-T-mandioca`** — Refeição — Trilha: mandioca · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: manioc roots roasting in the embers of a small fire. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-T-milho`** — Refeição — Trilha: milho · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: ears of maize roasting on hot stones. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-T-peixe-folha`** — Refeição — Trilha: peixe-folha · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a river fish wrapped in large leaves on the coals. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-meal-T-frutas-mata`** — Refeição — Trilha: frutas-mata · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: wild Atlantic Forest fruits — pitanga, jabuticaba, araçá, cambuci — on a broad leaf. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### 5.3 Troca / artesanato (4 famílias × 3 camadas)

**`card-troca-ceramica-P`** — Cerâmica — Presente · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a wood-fired stoneware bowl with ash glaze. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-ceramica-C`** — Cerâmica — Colônia · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a glazed clay jar sealed with cloth. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-ceramica-T`** — Cerâmica — Trilha · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a simple unglazed clay pot drying on a stone. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-tecido-P`** — Tecido — Presente · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a folded hand-woven blanket with stripes. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-tecido-C`** — Tecido — Colônia · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a bolt of coarse cotton cloth tied with string. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-tecido-T`** — Tecido — Trilha · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a coil of plant fiber cord. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-pedra-madeira-P`** — Pedra e madeira — Presente · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a small soapstone sculpture of a bird. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-pedra-madeira-C`** — Pedra e madeira — Colônia · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a carved wooden saint figure with worn paint. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-pedra-madeira-T`** — Pedra e madeira — Trilha · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a smooth river stone and a piece of driftwood. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-sabor-P`** — Comer e beber — Presente · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a bottle of artisanal cachaça and a jar of guava paste. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-sabor-C`** — Comer e beber — Colônia · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a small wooden barrel and a cone of brown sugar. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-troca-sabor-T`** — Comer e beber — Trilha · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a gourd of water and a handful of pinhão-like nuts on a leaf. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

### 5.4 Encontros

Na camada **Trilha**, os encontros são **vestígios**, não pessoas: as pessoas dessa camada serão definidas com as comunidades.

**`card-enc-P-guia`** — Encontro — Presente: guia · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a trail guide in her forties with a map tube and boots. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-P-ceramista`** — Encontro — Presente: ceramista · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a ceramist with clay-covered hands beside a kiln. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-P-caminhoneiro`** — Encontro — Presente: caminhoneiro · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a truck driver taking a coffee break by his truck. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-P-estudante`** — Encontro — Presente: estudante · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a history student with a notebook and a camera. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-P-caicara`** — Encontro — Presente: caicara · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: an older caiçara fisherwoman mending a net. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-P-ciclista`** — Encontro — Presente: ciclista · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a tired long-distance cyclist resting under a tree. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-C-tropeiro`** — Encontro — Colônia: tropeiro · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a muleteer with a wide hat leading a pack mule. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-C-fiscal`** — Encontro — Colônia: fiscal · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a Crown tax collector at a checkpoint table with scales. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-C-quitandeira`** — Encontro — Colônia: quitandeira · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a Black street-food seller of colonial Minas with a tray of sweets on her head, confident and proud. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-C-fugitiva`** — Encontro — Colônia: fugitiva · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a young enslaved woman escaping through the forest at night, determined, in motion, shown with dignity and agency, no chains, no suffering spectacle. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-C-quilombola`** — Encontro — Colônia: quilombola · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a quilombola man working a hidden field at the forest edge, calm and self-possessed. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-C-garimpeiro`** — Encontro — Colônia: garimpeiro · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a gold panner kneeling in a stream, tired. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-T-fogueira`** — Encontro — Trilha: fogueira · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: the warm ashes of a fire that someone left not long ago. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-T-canoa`** — Encontro — Trilha: canoa · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a dugout canoe pulled up on a riverbank. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`card-enc-T-trilha-cruzada`** — Encontro — Trilha: trilha-cruzada · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a fresh branch bent to mark a fork in the trail. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 6. Viajantes (personagens jogáveis)

Todos na camada Presente, com o mesmo enquadramento. Gere um, aprove, e use-o como referência para os outros.

**`viajante-guarani`** — Viajante — guarani · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a Guarani Mbyá young woman of about twenty going home to her village, contemporary everyday clothes, backpack, no headdress, no face paint (PLACEHOLDER — final version must be made with the community). Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`viajante-grio`** — Viajante — grio · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a quilombola elder and storyteller of about seventy, white hair, contemporary clothes, calm authority (PLACEHOLDER — final version must be made with the community). Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`viajante-arqueologa`** — Viajante — arqueologa · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a Brazilian archaeologist in her fifties, field hat, trowel in her shirt pocket. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`viajante-fotografa`** — Viajante — fotografa · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a young Black Brazilian photographer with a film camera around her neck. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`viajante-cozinheira`** — Viajante — cozinheira · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a cook from Minas in her sixties, apron, wooden spoon, warm smile. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`viajante-violeiro`** — Viajante — violeiro · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a viola caipira player in his thirties carrying a ten-string viola. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`viajante-geologa`** — Viajante — geologa · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a geologist in her thirties wearing a work vest and a hard hat clipped to her bag. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`viajante-ciclista`** — Viajante — ciclista · formato **3:4**

```text
Character portrait for a board game player card, half-body, three-quarter view, looking slightly toward the viewer, plain softly textured background, same framing and lighting for the whole cast, dignified and contemporary, a real person rather than a type. Subject: a long-distance cyclist in his twenties with a loaded touring bike helmet in hand. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 7. Presenças (entidades encantadas)

> Conforme D5: as entidades **não** vêm de nenhum folclore conhecido (nada de Saci, Curupira, Mãe d'Água). São **originais**, nascidas do próprio caminho e das suas camadas. São tratadas como **presenças reais do lugar**, sérias e pouco explicadas, não como personagens fofos ou monstros. Nomes provisórios.

**`presenca-nevoa`** — Presença — A Névoa que Anda (Trilha) · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a presence made of mountain mist walking uphill along the trail, visible only as a person-shaped gap moving through the fog. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Render the presence slightly luminous and semi-transparent, felt more than seen; quiet, uncanny, never cute or monstrous. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`presenca-calcamento`** — Presença — O Calçamento que Lembra (Colônia) · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: the old stone pavement of the road at dusk, each stone faintly glowing with the handprint of the person who laid it, many hands of different people, solemn and dignified. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Render the presence slightly luminous and semi-transparent, felt more than seen; quiet, uncanny, never cute or monstrous. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`presenca-guardia`** — Presença — A Guardiã da Garganta (Trilha) · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a tall presence formed of rock, roots and moss standing in the mountain gap, with eyes like wet river stones, calm and ancient, not monstrous. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, contemplative and respectful. Render the presence slightly luminous and semi-transparent, felt more than seen; quiet, uncanny, never cute or monstrous. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`presenca-rio`** — Presença — O Rio que Leva (Colônia) · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a river current shaped like a slow, huge animal carrying glittering gold dust downstream and away. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the bottom like an ex-voto (left empty, no letters). Render the presence slightly luminous and semi-transparent, felt more than seen; quiet, uncanny, never cute or monstrous. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`presenca-tropa`** — Presença — A Tropa sem Fim (Presente) · formato **3:4**

```text
Card illustration for a board game card, portrait framing, single clear subject, simple background, the subject fills the upper two thirds. Subject: a mule train of translucent shadows crossing the serra at dusk, a journey that never arrives. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Render the presence slightly luminous and semi-transparent, felt more than seen; quiet, uncanny, never cute or monstrous. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 8. Componentes (aparência de peça física)

> **Carimbos de conquista** não têm prompt próprio: são `frame-carimbo` + símbolo, na cor da conquista
> (Bom de garfo = `sym-pouso`, Andarilho das águas = `sym-agua`, Prosa boa = `sym-encontro`, Colecionador = `sym-feira`,
> Palimpsesto completo = `sym-memoria`, Leitor do céu = `sym-ceu`). Fichas de moeda, Marca e Memória podem ser
> `comp-base-ficha` + símbolo; os prompts abaixo são a versão ilustrada, para quando a peça aparece grande na tela.

**`comp-peao`** — Peões de jogador (5 cores) · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: five simple wooden walking-figure pawns in terracotta red, forest green, sky blue, sunflower yellow and charcoal black, painted wood grain visible, standing in a row. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`comp-ficha`** — Ficha de viagem (moeda do Presente) · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: a round brass travel token with an embossed winding road symbol. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`comp-ouro`** — Ouro (moeda da Colônia) · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: a small rough gold nugget with a dull, uneven shine. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`comp-marca`** — Marca (cicatriz da extração) · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: a round token of cracked, dried reddish earth with a dark scar running across it. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`comp-exvoto`** — Ex-voto (doação) · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: a tiny painted wooden plaque in ex-voto style, a blank caption band. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`comp-memoria-ficha`** — Ficha de Memória · formato **1:1**

```text
Single game component seen from above, centered, isolated on a plain flat light-grey background, soft contact shadow, looks like a real physical piece on a table. Subject: a small torn piece of layered paper, three visible strata of different paper textures. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 9. Mesa e interface do celular (simulação de jogo físico)

**`ui-mesa`** — Superfície da mesa (fundo do app) · formato **16:9**

```text
Seamless top-down texture of a game table surface, even lighting, no objects. Subject: worn linen cloth over old wooden planks. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`ui-mesa-noite`** — Superfície da mesa à noite (fase de pouso) · formato **16:9**

```text
Seamless top-down texture of a game table surface lit by a single warm lamp, vignette at the corners, no objects. Subject: worn linen cloth over old wooden planks. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`ui-keyart`** — Arte da tela inicial (key art) · formato **9:16**

```text
Vertical key art for a mobile game title screen, the upper third left calm for a title added later. Subject: one continuous mountain road seen from above, whose surface peels back like torn paper: on top the present-day road with a cyclist, underneath the colonial stone-paved road with a mule train, and at the bottom a barefoot trail in red clay under the stars. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Blend the three layer styles from top to bottom within the same image. Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`ui-icone`** — Ícone do app · formato **1:1**

```text
App icon, bold simple shape centered, readable at 48 pixels, no text. Subject: a single winding road shown as three stacked torn paper layers (modern, colonial sepia, red clay). Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

**`ui-caixa`** — Caixa do jogo (para a tela de abertura, simulando o jogo físico) · formato **4:3**

```text
Photograph-like image of a board game box lid lying on a wooden table, soft daylight, the lid artwork fills the box, no text anywhere. Subject: the lid shows the torn-layer road: present road, colonial road and red clay trail under the stars. Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, soft grain, clean readable silhouettes that still work at small sizes, warm natural light. Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands. Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details (bicycles, backpacks, asphalt, road signs with no readable text). Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; glossy 3D render look.
```

---

## 10. Ordem sugerida de produção

0. Folhas de símbolos (seção B) → escolher a linguagem → eu redesenho em SVG.
1. Folhas de estilo (seção 1) e kit de molduras e texturas (seção C) → escolher e guardar as referências.
2. Casas do tabuleiro **Presente** (seção 2) → depois Colônia e Trilha com referência de composição.
3. Mesa, peões e fichas (seções 8 e 9) → já dá para montar um protótipo jogável no app.
4. Pousos e trechos (seções 3 e 4).
5. Cartas (seção 5), viajantes (seção 6) e Presenças (seção 7).
6. Revisão das imagens provisórias da camada Trilha e dos personagens indígena e quilombola com as comunidades.
