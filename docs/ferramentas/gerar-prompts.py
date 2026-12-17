# Gera docs/palimpsesto-prompts.md a partir de blocos de estilo + assuntos
import sys
OUT = sys.argv[1]

GLOBAL = ("Digital board game art with a hand-painted look: gouache and ink on lightly textured cotton paper, "
          "soft grain, clean readable silhouettes that still work at small sizes, warm natural light. "
          "Setting: the old gold road from Paraty to Ouro Preto, Brazil — Atlantic Forest, Serra do Mar, "
          "Paraíba valley, Serra da Mantiqueira and the Minas Gerais highlands.")
STYLE = {
 "P": ("Layer PRESENT DAY: contemporary travel-illustration feel, fresh natural colors (sea teal, forest green, "
       "terracotta, warm yellow, clear sky blue), crisp shapes, subtle photographic framing, everyday modern details "
       "(bicycles, backpacks, asphalt, road signs with no readable text)."),
 "C": ("Layer COLONIAL 18TH CENTURY: painted in the manner of Brazilian ex-voto folk paintings and 18th-century "
       "Portuguese manuscript maps — naive perspective, flat frontal figures, iron-gall ink outlines, palette of sepia, "
       "ochre, oxblood red and faded indigo on aged laid paper with foxing stains, a blank cream caption band at the "
       "bottom like an ex-voto (left empty, no letters)."),
 "T": ("Layer TRAIL, BEFORE THE COLONY: quiet, nature-centered imagery without decorative human ornament — "
       "bare footprints on red clay, ferns, roots, river stones, mist between mountains, firefly and star light; "
       "palette of deep forest green, clay red, charcoal and mist white; soft brush texture, generous negative space, "
       "contemplative and respectful."),
 "N": ("NIGHT SKY: deep indigo fading to black, a dense Milky Way band, scattered stars, faint mountain silhouettes "
       "at the bottom; no constellation lines, no figures drawn in the stars."),
}
LAYER_NAME = {"P": "Presente", "C": "Colônia", "T": "Trilha", "N": "Céu"}
NEG = ("Avoid: any text, letters, numbers, logos or watermarks; Japanese or East Asian elements; tribal patterns, "
       "feathered headdresses, face paint or any invented Indigenous graphic design; caricature; high-fantasy look; "
       "glossy 3D render look.")

def prompt(frame, subject, layer, extra=""):
    parts = [frame, f"Subject: {subject}.", GLOBAL, STYLE[layer]]
    if extra: parts.append(extra)
    parts.append(NEG)
    return " ".join(parts)

out = []
w = out.append
def block(id_, title, text, fmt):
    w(f"**`{id_}`** — {title} · formato **{fmt}**\n")
    w("```text\n" + text + "\n```\n")

# ---------- frames ----------
F_TILE = ("Square scene illustration for a board-game space, one centered subject inside the central circle of the "
          "image so it can be cropped into a round medallion later, simple readable composition that still reads at "
          "120 pixels, the scene continues to the edges, no border, no frame.")
F_POUSO = ("Landscape illustration for an inn stop (pouso) on a board game route, wide establishing view, "
           "clear focal point in the center third, room at the top for a name plate added later.")
F_CARDART = ("Card illustration for a board game card, portrait framing, single clear subject, "
             "simple background, the subject fills the upper two thirds.")
F_PORTRAIT = ("Character portrait for a board game player card, half-body, three-quarter view, looking slightly "
              "toward the viewer, plain softly textured background, same framing and lighting for the whole cast, "
              "dignified and contemporary, a real person rather than a type.")
F_TOKEN = ("Single game component seen from above, centered, isolated on a plain flat light-grey background, "
           "soft contact shadow, looks like a real physical piece on a table.")
F_BOARD = ("Wide panoramic board-game board background of one stretch of the route, gentle left-to-right journey, "
           "a winding path running through the whole width at mid height with space along it for round space "
           "markers added later, no markers drawn.")

# ---------- content ----------
TILES = [
 ("feira", "Feira / Troca (≈ Loja)", {
   "P": "a small street-market stall with handmade ceramic bowls, woven textiles, bottles and jars of sweets",
   "C": "a mule-train trading stop: saddlebags, salt sacks, iron tools and cloth bundles on the ground beside a wooden customs post",
   "T": "a bundle of fruit and a fish wrapped in leaves resting on a flat stone beside a river, as if left there for exchange"}),
 ("trabalho", "Trabalho (≈ Fazenda)", {
   "P": "a small family coffee and banana plot with harvest crates and a straw hat hanging on a fence post",
   "C": "gold panning in a muddy stream: wooden gold pans and a heap of washed gravel, the water clouded brown",
   "T": "a small forest clearing with manioc and maize growing among old stumps"}),
 ("mar", "Panorama: Mar", {
   "P": "Paraty bay with green islands and a painted wooden fishing boat",
   "C": "Paraty bay drawn as a manuscript map view with a sailing ship and tiny anchored boats",
   "T": "the bay at dawn seen from the forest edge, untouched shore and calm water"}),
 ("serra", "Panorama: Serra", {
   "P": "a mountain road curving through the misty Serra do Mar with a lone cyclist",
   "C": "a mule train climbing a stone-paved switchback trail on a steep mountain",
   "T": "barefoot footprints on a clay trail climbing through fog and tree ferns"}),
 ("vale", "Panorama: Vale", {
   "P": "the wide Paraíba river valley with farmland and the blue Mantiqueira range far behind",
   "C": "the Paraíba valley as a map-like view, the river as a ribbon, a small chapel and a farmhouse",
   "T": "a wide river valley with wetland birds and no buildings at all"}),
 ("agua", "Águas (≈ Águas Termais)", {
   "P": "a waterfall pool with towels and sandals left on the warm rocks",
   "C": "a stone public fountain (chafariz) with clay water jars waiting in line",
   "T": "a clear river crossing on stepping stones"}),
 ("festa", "Festa / Devoção (≈ Templo)", {
   "P": "a small-town street festival with paper lanterns, colored ribbons and a congado drum",
   "C": "the interior of a modest colonial chapel of a Black lay brotherhood, candles and small painted ex-voto panels on the walls",
   "T": "a forest clearing at dusk around a single ancient tree, empty and quiet (placeholder until community guidance)"}),
 ("encontro", "Encontro", {
   "P": "a roadside bench with two backpacks and two cups of coffee, a conversation implied",
   "C": "a resting place under a tree with a mule driver's hat, a water gourd and a coiled rope, no people",
   "T": "two sets of footprints meeting on a forest trail"}),
]
POUSOS = [
 ("paraty", "Paraty (início)", {
   "P": "colorful colonial houses on stone streets partly flooded by the high tide, warm lit inn windows at dusk",
   "C": "the port of Paraty as an ex-voto view, chests being carried down to boats, ships in the bay",
   "T": "the shore at the foot of the Serra do Mar where a forest trail meets the sea, before any town"}),
 ("cunha", "Cunha (topo da Serra do Mar)", {
   "P": "a highland village with smoking wood-fired ceramic kilns among rolling green hills",
   "C": "a muleteers' ranch at the top of the serra, mules resting in a wooden corral, cooking smoke",
   "T": "high grassland at the top of the Serra do Mar where the trail leaves the forest"}),
 ("embau", "Garganta do Embaú (Mantiqueira)", {
   "P": "a road through a mountain gap of the Serra da Mantiqueira with a small roadside inn",
   "C": "the Embaú gorge pass with a Crown checkpoint gate and a mule train waiting",
   "T": "a narrow mountain gap with a stream and a trail threading through it"}),
 ("sjdr", "São João del-Rei", {
   "P": "baroque church towers at evening with church bells and a small restaurant on the street",
   "C": "a mining town as an ex-voto view with church, mule trains and a gold smelting house",
   "T": "the open hills of the Campos das Vertentes with the trail crossing them"}),
 ("ouropreto", "Ouro Preto (chegada)", {
   "P": "steep stone streets and baroque churches on the hills of Ouro Preto, and on a distant hill the raw scar of an open-pit mine",
   "C": "Vila Rica as an ex-voto view, mine tunnels dug into the hills above the churches",
   "T": "the Itacolomi peak over untouched hills, a stream with glittering golden sand"}),
]
MEALS = {
 "P": [("azul-marinho", "a clay pot of caiçara fish stew with green banana, dark bluish broth"),
       ("feijao-tropeiro", "a plate of feijão tropeiro with kale, crackling and fried egg"),
       ("frango-quiabo", "chicken with okra and a mound of soft angu in an iron pan"),
       ("pao-de-queijo", "cheese breads and filtered coffee in a cloth strainer"),
       ("doce-de-leite", "dulce de leche with a slice of fresh Minas cheese on a wooden board"),
       ("pastel-palmito", "crisp pastries filled with heart of palm on paper")],
 "C": [("matula", "a muleteer's ration: beans, bacon and manioc flour in a gourd"),
       ("pacoca-carne", "pounded dried meat with manioc flour in a wooden mortar"),
       ("angu-panela", "angu in a blackened clay pot over embers"),
       ("rapadura", "blocks of rapadura and a small jug beside a saddlebag")],
 "T": [("mandioca", "manioc roots roasting in the embers of a small fire"),
       ("milho", "ears of maize roasting on hot stones"),
       ("peixe-folha", "a river fish wrapped in large leaves on the coals"),
       ("frutas-mata", "wild Atlantic Forest fruits — pitanga, jabuticaba, araçá, cambuci — on a broad leaf")],
}
TROCA = [("ceramica", "Cerâmica", {"P": "a wood-fired stoneware bowl with ash glaze", "C": "a glazed clay jar sealed with cloth", "T": "a simple unglazed clay pot drying on a stone"}),
         ("tecido", "Tecido", {"P": "a folded hand-woven blanket with stripes", "C": "a bolt of coarse cotton cloth tied with string", "T": "a coil of plant fiber cord"}),
         ("pedra-madeira", "Pedra e madeira", {"P": "a small soapstone sculpture of a bird", "C": "a carved wooden saint figure with worn paint", "T": "a smooth river stone and a piece of driftwood"}),
         ("sabor", "Comer e beber", {"P": "a bottle of artisanal cachaça and a jar of guava paste", "C": "a small wooden barrel and a cone of brown sugar", "T": "a gourd of water and a handful of pinhão-like nuts on a leaf"})]
ENCONTROS = {
 "P": [("guia", "a trail guide in her forties with a map tube and boots"),
       ("ceramista", "a ceramist with clay-covered hands beside a kiln"),
       ("caminhoneiro", "a truck driver taking a coffee break by his truck"),
       ("estudante", "a history student with a notebook and a camera"),
       ("caicara", "an older caiçara fisherwoman mending a net"),
       ("ciclista", "a tired long-distance cyclist resting under a tree")],
 "C": [("tropeiro", "a muleteer with a wide hat leading a pack mule"),
       ("fiscal", "a Crown tax collector at a checkpoint table with scales"),
       ("quitandeira", "a Black street-food seller of colonial Minas with a tray of sweets on her head, confident and proud"),
       ("fugitiva", "a young enslaved woman escaping through the forest at night, determined, in motion, shown with dignity and agency, no chains, no suffering spectacle"),
       ("quilombola", "a quilombola man working a hidden field at the forest edge, calm and self-possessed"),
       ("garimpeiro", "a gold panner kneeling in a stream, tired")],
 "T": [("fogueira", "the warm ashes of a fire that someone left not long ago"),
       ("canoa", "a dugout canoe pulled up on a riverbank"),
       ("trilha-cruzada", "a fresh branch bent to mark a fork in the trail")],
}
VIAJANTES = [
 ("guarani", "a Guarani Mbyá young woman of about twenty going home to her village, contemporary everyday clothes, backpack, no headdress, no face paint (PLACEHOLDER — final version must be made with the community)"),
 ("grio", "a quilombola elder and storyteller of about seventy, white hair, contemporary clothes, calm authority (PLACEHOLDER — final version must be made with the community)"),
 ("arqueologa", "a Brazilian archaeologist in her fifties, field hat, trowel in her shirt pocket"),
 ("fotografa", "a young Black Brazilian photographer with a film camera around her neck"),
 ("cozinheira", "a cook from Minas in her sixties, apron, wooden spoon, warm smile"),
 ("violeiro", "a viola caipira player in his thirties carrying a ten-string viola"),
 ("geologa", "a geologist in her thirties wearing a work vest and a hard hat clipped to her bag"),
 ("ciclista", "a long-distance cyclist in his twenties with a loaded touring bike helmet in hand"),
]
PRESENCAS = [
 ("nevoa", "A Névoa que Anda", "a presence made of mountain mist walking uphill along the trail, visible only as a person-shaped gap moving through the fog", "T"),
 ("calcamento", "O Calçamento que Lembra", "the old stone pavement of the road at dusk, each stone faintly glowing with the handprint of the person who laid it, many hands of different people, solemn and dignified", "C"),
 ("guardia", "A Guardiã da Garganta", "a tall presence formed of rock, roots and moss standing in the mountain gap, with eyes like wet river stones, calm and ancient, not monstrous", "T"),
 ("rio", "O Rio que Leva", "a river current shaped like a slow, huge animal carrying glittering gold dust downstream and away", "C"),
 ("tropa", "A Tropa sem Fim", "a mule train of translucent shadows crossing the serra at dusk, a journey that never arrives", "P"),
]
BACKS = [("memoria", "Memória", "three torn paper layers stacked: a modern road map on top, a colonial manuscript map below, plain red earth at the bottom"),
         ("pouso", "Pouso / Refeição", "a clay pot with rising steam"),
         ("encontro", "Encontro", "two paths crossing"),
         ("troca", "Troca", "a knotted cord joining two bundles"),
         ("agua", "Águas", "a water drop with rings of ripples"),
         ("ceu", "Céu", "a band of stars over a mountain line"),
         ("presenca", "Presença", "a slow spiral of mist")]
COMPONENTES = [
 ("peao", "Peões de jogador (5 cores)", "five simple wooden walking-figure pawns in terracotta red, forest green, sky blue, sunflower yellow and charcoal black, painted wood grain visible, standing in a row"),
 ("ficha", "Ficha de viagem (moeda do Presente)", "a round brass travel token with an embossed winding road symbol"),
 ("ouro", "Ouro (moeda da Colônia)", "a small rough gold nugget with a dull, uneven shine"),
 ("marca", "Marca (cicatriz da extração)", "a round token of cracked, dried reddish earth with a dark scar running across it"),
 ("exvoto", "Ex-voto (doação)", "a tiny painted wooden plaque in ex-voto style, a blank caption band"),
 ("memoria-ficha", "Ficha de Memória", "a small torn piece of layered paper, three visible strata of different paper textures"),
]
TRECHOS = [("t1", "Trecho 1 — Paraty → Cunha (subida da Serra do Mar)", "from the bay of Paraty up the steep Serra do Mar through dense Atlantic Forest to the highland grasslands"),
           ("t2", "Trecho 2 — Cunha → Embaú (Vale do Paraíba)", "from the highlands down into the broad Paraíba river valley and toward the blue wall of the Mantiqueira"),
           ("t3", "Trecho 3 — Embaú → São João del-Rei (Mantiqueira e Campos das Vertentes)", "through the Mantiqueira gap and over the open rolling hills of the Campos das Vertentes"),
           ("t4", "Trecho 4 — São João del-Rei → Ouro Preto (terras do ouro)", "through iron-red hills and mining country to the steep hills under the Itacolomi peak")]

SYMBOLS = [
 # (id, nome, desenho, onde aparece)
 ("camada-presente","Camada Presente","a simple round road-sign shape with a winding road inside","casas, cartas, filtro de camada, botão do controle de tempo"),
 ("camada-colonia","Camada Colônia","a mule's horseshoe","casas, cartas, filtro de camada"),
 ("camada-trilha","Camada Trilha","a single bare footprint","casas, cartas, filtro de camada"),
 ("ceu","Céu / noite","a band of small stars over a mountain line","fase de noite, trilho do céu, verso de carta"),
 ("feira","Feira / Troca","a knotted cord joining two bundles","casa, verso do baralho de Troca, carimbo Colecionador"),
 ("trabalho","Trabalho","a hoe crossed with a gold pan","casa"),
 ("mar","Panorama Mar","three wave lines under a small island","casa, cartas de panorama, conquista"),
 ("serra","Panorama Serra","two mountain peaks with a zigzag path","casa, cartas de panorama, conquista"),
 ("vale","Panorama Vale","a river ribbon between two gentle slopes","casa, cartas de panorama, conquista"),
 ("agua","Águas","a water drop with ripple rings","casa, verso do baralho de Águas, carimbo"),
 ("festa","Festa / Devoção","a small drum with two ribbons","casa, ranking de doações"),
 ("encontro","Encontro","two paths crossing","casa, verso do baralho de Encontro, carimbo Prosa boa"),
 ("pouso","Pouso","a roof over a clay pot with steam","casas de pouso, verso do baralho de Refeição, carimbo Bom de garfo"),
 ("viver","Ação: Viver","an open hand","botão de ação, ajuda"),
 ("raspar","Ação: Raspar","a curled corner of torn paper","botão de ação, animação, ajuda"),
 ("memoria","Memória","three stacked torn paper layers","ficha, verso do baralho, carimbo Palimpsesto, placar"),
 ("ficha","Ficha de viagem (moeda)","a round coin with a winding road","placar, preços nas cartas, ficha física"),
 ("ouro","Ouro","a rough nugget","placar, preços nas cartas da Colônia"),
 ("marca","Marca","a crack splitting a circle","casa marcada, cartas, placar"),
 ("exvoto","Ex-voto","a small hanging plaque with a heart","doação, ranking"),
 ("presenca","Presença","a slow spiral of mist","verso do baralho, aviso de Presença"),
 ("ceramica","Família Cerâmica","a round bowl","cartas de Troca, conjuntos"),
 ("tecido","Família Tecido","a folded striped cloth","cartas de Troca, conjuntos"),
 ("pedra-madeira","Família Pedra e madeira","a small carved bird","cartas de Troca, conjuntos"),
 ("sabor","Família Comer e beber","a bottle beside a jar","cartas de Troca, conjuntos"),
 ("pontos","Pontos","a small flag on a path","placar, cartas"),
 ("jogador-vez","Sua vez","an arrow following a curved path","interface"),
]
ICON_STYLE = ("Pictogram style: single-weight brush-ink line with a slightly hand-made edge, flat solid black on pure white, "
              "no shading, no gradients, no color, generous padding, consistent stroke width across the whole set, "
              "designed to be recolored and to read clearly at 24 pixels on a phone screen. "
              "No text, letters or numbers.")

# ---------- document ----------
w("# Palimpsesto — caderno de prompts para os elementos gráficos (v0.1)\n")
w("> Prompts em **inglês** (os geradores de imagem respondem melhor), com título e uso em português.\n"
  "> Cada prompt já vem **completo**: estilo global + estilo da camada + restrições. É só copiar e colar.\n"
  "> Testado como texto para Gemini, mas serve para Midjourney, Firefly, DALL·E, Ideogram etc.\n"
  "> Os IDs (`tile-feira-P`, `card-meal-C-angu-panela`…) são os nomes de arquivo sugeridos, que o app vai usar depois.\n")
w("---\n\n## 0. Como usar (leia antes)\n")
w("""1. **Gere primeiro as 4 folhas de estilo (seção 1).** Escolha a melhor de cada camada e **anexe-a como imagem de referência**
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
""")

w("---\n\n## A. O sistema reutilizável (como as peças se montam)\n")
w("""Em vez de gerar cada peça como uma imagem única, o jogo é montado a partir de **quatro famílias de elementos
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
""")

w("---\n\n## B. Biblioteca de símbolos\n")
w("| ID | Símbolo | Desenho | Onde aparece |\n|---|---|---|---|")
for id_, nm, dsg, uso in SYMBOLS:
    w(f"| `sym-{id_}` | {nm} | {dsg} | {uso} |")
w("")
w("Gere os símbolos **em folhas de 9** (todos do mesmo jeito na mesma imagem, o que mantém a consistência do traço):\n")
for i in range(0, len(SYMBOLS), 9):
    grp = SYMBOLS[i:i+9]
    lst = "; ".join(f"{k+1}) {d}" for k,(_,_,d,_) in enumerate(grp))
    names = ", ".join(n for _,n,_,_ in grp)
    w(f"**`symsheet-{i//9+1}`** — {names} · formato **1:1**\n")
    w("```text\n" + f"An icon sheet of nine pictograms for a board game, arranged in a 3 by 3 grid with equal spacing, each icon centered in its own cell, in this order: {lst}. " + ICON_STYLE + " Avoid: Japanese or East Asian elements, tribal patterns, any text.\n```\n")

w("---\n\n## C. Kit de molduras e texturas\n")
KIT = [
 ("tex-papel-P","Papel — Presente","Seamless flat texture of smooth off-white recycled paper with faint fiber, even light, nothing printed.","P"),
 ("tex-papel-C","Papel — Colônia","Seamless flat texture of aged laid paper with chain lines and light foxing stains, even light, nothing printed.","C"),
 ("tex-papel-T","Papel — Trilha","Seamless flat texture of handmade rough paper tinted with red clay, subtle fibers, even light, nothing printed.","T"),
 ("tex-papel-N","Papel — Céu","Seamless flat texture of deep indigo paper with a very fine speckle like distant stars, even light.","N"),
 ("tex-rasgo","Borda rasgada (máscara da raspagem)","A long horizontal strip of torn paper edge, white paper torn against a pure black background, irregular fibrous edge, high contrast, for use as a mask.","P"),
]
for id_,nm,txt,L in KIT:
    block(id_, nm, txt + " " + STYLE[L] + " " + NEG, "1:1" if id_!="tex-rasgo" else "16:9")
for L in "PCT":
    block(f"frame-medalhao-{L}", f"Moldura de casa (medalhão vazio) — {LAYER_NAME[L]}",
          prompt("Empty circular board-space medallion frame seen from above, ornament only on the ring, the inner circle left completely blank and flat for content added later, plain off-white background outside.", "an empty medallion frame", L), "1:1")
    block(f"frame-placa-{L}", f"Plaquinha de nome (vazia) — {LAYER_NAME[L]}",
          prompt("Empty horizontal name plate / banner for a game interface, blank center, ornament only at the ends, plain flat background.", "an empty name plate", L), "4:1 (ou 16:9 e recortar)")
block("frame-carimbo","Moldura de carimbo (vazia)", prompt(F_TOKEN, "an empty round rubber-stamp ink impression with a double ring border and a blank center, black ink on white, slightly uneven ink", "P"), "1:1")
block("frame-verso","Verso de carta (modelo único, vazio no centro)",
      prompt("Board game card back template, portrait, symmetrical border ornament, a blank circular area in the center for an emblem added later, background showing three subtle torn paper layers (present colors on top, colonial sepia in the middle, clay red at the edges).", "an empty card back", "P"), "3:4")
block("comp-base-ficha","Base de ficha (vazia)", prompt(F_TOKEN, "an empty round cardboard game token with a thin beveled edge and a blank flat face", "P"), "1:1")

w("---\n\n## 1. Folhas de estilo (gerar primeiro)\n")
for L, subj in [("P", "a style reference sheet with six small vignettes of the same mountain road: a cyclist, a pousada window, a plate of food, a waterfall, a market stall, a bus stop"),
                ("C", "a style reference sheet with six small ex-voto style vignettes of the same mountain road: a mule train, a customs post, a chapel, gold panning, a trading stop, a ship in a bay"),
                ("T", "a style reference sheet with six small vignettes of the same mountain trail: footprints on clay, tree ferns in fog, river stones, a quiet clearing, roots, fireflies"),
                ("N", "a style reference sheet with three night-sky vignettes over the Serra do Mar")]:
    block(f"style-{L}", f"Folha de estilo — {LAYER_NAME[L]}", prompt("Style reference sheet, 2 by 3 grid of small square vignettes with thin gutters.", subj, L), "1:1")

w("---\n\n## 2. Casas do tabuleiro (8 tipos × 3 camadas)\n")
w("São as **cenas** das casas. No tabuleiro, a casa é `frame-medalhao-[camada]` + símbolo; a cena aparece ao tocar na casa, vira a arte da **carta de Memória** e entra no álbum final.\nGere a camada **Presente** primeiro e use-a como referência de composição para as outras duas.\n")
for id_, name, subs in TILES:
    w(f"### {name}\n")
    for L in "PCT":
        block(f"tile-{id_}-{L}", f"{name} — {LAYER_NAME[L]}", prompt(F_TILE, subs[L], L), "1:1")

w("---\n\n## 3. Pousos (5 estalagens × 3 camadas)\n")
w("Pousos sugeridos para o Caminho Velho (a validar na pesquisa): Paraty → Cunha → Garganta do Embaú → São João del-Rei → Ouro Preto.\n")
for id_, name, subs in POUSOS:
    w(f"### {name}\n")
    for L in "PCT":
        block(f"pouso-{id_}-{L}", f"{name} — {LAYER_NAME[L]}", prompt(F_POUSO, subs[L], L), "4:3")

w("---\n\n## 4. Tabuleiro: os 4 trechos × 3 camadas\n")
w("Fundos panorâmicos que ficam por trás das casas. No app, o trecho troca de camada conforme os jogadores raspam.\n")
for id_, name, subj in TRECHOS:
    w(f"### {name}\n")
    for L in "PCT":
        block(f"board-{id_}-{L}", f"{name} — {LAYER_NAME[L]}", prompt(F_BOARD, subj, L), "16:9")
block("board-ceu", "Trilho do céu (fase de noite nos pousos)",
      prompt("Long horizontal night-sky board strip with a gentle arc of space along the Milky Way for round markers added later, no markers drawn.",
             "the Milky Way arching over the dark silhouette of the whole mountain route", "N",
             "Placeholder: constellations and their meanings will be defined with Guarani collaborators."), "16:9")

w("---\n\n## 5. Cartas\n\n> **Versos:** não há um prompt por baralho. Todos usam `frame-verso` (seção C) + o símbolo do baralho no centro\n> (`sym-memoria`, `sym-pouso`, `sym-encontro`, `sym-feira`, `sym-agua`, `sym-ceu`, `sym-presenca`).\n\n### 5.1 Molduras de carta (uma por camada, usadas por todos os baralhos)\n")
for L in "PCT":
    block(f"frame-{L}", f"Moldura — {LAYER_NAME[L]}",
          prompt("Empty board game card frame template, portrait, blank illustration window in the upper 60 percent, blank text box in the lower part, ornament only on the border.",
                 "an empty frame, nothing inside the windows", L), "3:4")
w("### 5.2 Refeições\n")
for L, items in MEALS.items():
    for id_, subj in items:
        block(f"card-meal-{L}-{id_}", f"Refeição — {LAYER_NAME[L]}: {id_}", prompt(F_CARDART, subj, L), "3:4")
w("### 5.3 Troca / artesanato (4 famílias × 3 camadas)\n")
for id_, name, subs in TROCA:
    for L in "PCT":
        block(f"card-troca-{id_}-{L}", f"{name} — {LAYER_NAME[L]}", prompt(F_CARDART, subs[L], L), "3:4")
w("### 5.4 Encontros\n")
w("Na camada **Trilha**, os encontros são **vestígios**, não pessoas: as pessoas dessa camada serão definidas com as comunidades.\n")
for L, items in ENCONTROS.items():
    for id_, subj in items:
        block(f"card-enc-{L}-{id_}", f"Encontro — {LAYER_NAME[L]}: {id_}", prompt(F_CARDART, subj, L), "3:4")

w("---\n\n## 6. Viajantes (personagens jogáveis)\n")
w("Todos na camada Presente, com o mesmo enquadramento. Gere um, aprove, e use-o como referência para os outros.\n")
for id_, subj in VIAJANTES:
    block(f"viajante-{id_}", f"Viajante — {id_}", prompt(F_PORTRAIT, subj, "P"), "3:4")

w("---\n\n## 7. Presenças (entidades encantadas)\n")
w("> Conforme D5: as entidades **não** vêm de nenhum folclore conhecido (nada de Saci, Curupira, Mãe d'Água). São **originais**, "
  "nascidas do próprio caminho e das suas camadas. São tratadas como **presenças reais do lugar**, sérias e pouco explicadas, "
  "não como personagens fofos ou monstros. Nomes provisórios.\n")
for id_, name, subj, L in PRESENCAS:
    block(f"presenca-{id_}", f"Presença — {name} ({LAYER_NAME[L]})",
          prompt(F_CARDART, subj, L, "Render the presence slightly luminous and semi-transparent, felt more than seen; quiet, uncanny, never cute or monstrous."), "3:4")

w("---\n\n## 8. Componentes (aparência de peça física)\n")
w("> **Carimbos de conquista** não têm prompt próprio: são `frame-carimbo` + símbolo, na cor da conquista\n> (Bom de garfo = `sym-pouso`, Andarilho das águas = `sym-agua`, Prosa boa = `sym-encontro`, Colecionador = `sym-feira`,\n> Palimpsesto completo = `sym-memoria`, Leitor do céu = `sym-ceu`). Fichas de moeda, Marca e Memória podem ser\n> `comp-base-ficha` + símbolo; os prompts abaixo são a versão ilustrada, para quando a peça aparece grande na tela.\n")
for id_, name, subj in COMPONENTES:
    block(f"comp-{id_}", name, prompt(F_TOKEN, subj, "P"), "1:1")

w("---\n\n## 9. Mesa e interface do celular (simulação de jogo físico)\n")
block("ui-mesa", "Superfície da mesa (fundo do app)",
      prompt("Seamless top-down texture of a game table surface, even lighting, no objects.",
             "worn linen cloth over old wooden planks", "P"), "16:9")
block("ui-mesa-noite", "Superfície da mesa à noite (fase de pouso)",
      prompt("Seamless top-down texture of a game table surface lit by a single warm lamp, vignette at the corners, no objects.",
             "worn linen cloth over old wooden planks", "P"), "16:9")
block("ui-keyart", "Arte da tela inicial (key art)",
      prompt("Vertical key art for a mobile game title screen, the upper third left calm for a title added later.",
             "one continuous mountain road seen from above, whose surface peels back like torn paper: on top the present-day road with a cyclist, underneath the colonial stone-paved road with a mule train, and at the bottom a barefoot trail in red clay under the stars",
             "P", "Blend the three layer styles from top to bottom within the same image."), "9:16")
block("ui-icone", "Ícone do app",
      prompt("App icon, bold simple shape centered, readable at 48 pixels, no text.",
             "a single winding road shown as three stacked torn paper layers (modern, colonial sepia, red clay)", "P"), "1:1")
block("ui-caixa", "Caixa do jogo (para a tela de abertura, simulando o jogo físico)",
      prompt("Photograph-like image of a board game box lid lying on a wooden table, soft daylight, the lid artwork fills the box, no text anywhere.",
             "the lid shows the torn-layer road: present road, colonial road and red clay trail under the stars", "P"), "4:3")

w("---\n\n## 10. Ordem sugerida de produção\n")
w("""0. Folhas de símbolos (seção B) → escolher a linguagem → eu redesenho em SVG.
1. Folhas de estilo (seção 1) e kit de molduras e texturas (seção C) → escolher e guardar as referências.
2. Casas do tabuleiro **Presente** (seção 2) → depois Colônia e Trilha com referência de composição.
3. Mesa, peões e fichas (seções 8 e 9) → já dá para montar um protótipo jogável no app.
4. Pousos e trechos (seções 3 e 4).
5. Cartas (seção 5), viajantes (seção 6) e Presenças (seção 7).
6. Revisão das imagens provisórias da camada Trilha e dos personagens indígena e quilombola com as comunidades.
""")
open(OUT, "w", encoding="utf-8").write("\n".join(out))
print(sum(1 for l in out if l.startswith("**`")), "prompts")
