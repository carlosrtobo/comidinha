# Palimpsesto — contexto para continuar o projeto

> Leia este arquivo primeiro. Ele resume uma conversa anterior com o Claude e diz onde está
> cada coisa, o que já foi decidido e o que falta. Os detalhes estão nos outros documentos.

## Quem é o autor e como trabalhar com ele

Carlos é professor de comunicação e design, artista, game master de RPG e escritor de fantasia.
Trabalha construindo **sistemas com regras claras** e, dentro deles, guiando as pessoas. Não confia
em julgamento estético solto: quer estrutura antes de decidir o que é bom. Responder em português,
de forma direta e organizada (tabelas, decisões numeradas, critérios explícitos).

## O projeto em uma frase

Um jogo digital (simulando a experiência de um jogo físico, multijogador com cada pessoa no seu
celular) baseado nas mecânicas do *Tokaido*, ambientado no **Caminho Velho da Estrada Real**
(Paraty → Ouro Preto). Cada espaço do caminho tem **três camadas de tempo**: Presente, Colônia e
Trilha (indígena, anterior à colônia). Os jogadores escolhem entre **viver** a camada visível ou
**raspá-la** para revelar a de baixo.

## Documentos (pasta `docs/`)

| Arquivo | Conteúdo |
|---|---|
| `tokaido-engenharia-reversa.md` | Engenharia reversa completa do *Tokaido*: regras do manual oficial em português, componentes, viajantes, moedas iniciais, variantes, máquina de estados, modelo de dados, IA, interface, multijogador, casos-limite, personagens das expansões *Crossroads* e *Matsuri* |
| `estrada-real-vs-peabiru.md` | Análise comparativa dos dois cenários (concorrentes, estética, caráter reflexivo, riscos), com fontes |
| `palimpsesto-conceito.md` | Conceito do jogo: premissa, mecânica de raspar camadas, Memórias, noite e céu, Marcas, tradução do *Tokaido* para as camadas, viajantes, direção estética, princípios éticos, **decisões D1–D6** |
| `palimpsesto-prompts.md` | Caderno com 141 prompts de imagem e o **sistema de peças reutilizáveis** (símbolos, molduras, texturas, cenas) |
| `palimpsesto-prompts.txt` | Os mesmos 141 prompts numerados, só o texto |
| `ferramentas/gerar-prompts.py` | Script que gera o caderno de prompts a partir de blocos de estilo; editar aqui e rodar de novo para atualizar tudo |

## Decisões tomadas

- **D1** Caminho Velho inteiro, Paraty → Ouro Preto. Pousos propostos: Paraty → Cunha → Garganta do Embaú → São João del-Rei → Ouro Preto (a validar).
- **D2** Digital, simulando jogo físico; vários jogadores, cada um no seu celular.
- **D3** Três camadas: Presente, Colônia, Trilha.
- **D4** A crítica histórica entra na mecânica **e** nos textos e cartas.
- **D5** Entidades mágicas e encantadas podem aparecer, mas **não como folclore**: são as **Presenças**, entidades originais nascidas do caminho (nomes provisórios no caderno de prompts).
- **D6** Público: hobby e escola.

## Princípios que não podem se perder

- A camada **Trilha**, os personagens **indígena** e **quilombola** e tudo que envolve cosmologia guarani (o trilho do céu, a Via Láctea como Caminho das Antas) são **provisórios** até haver **co-criação com as comunidades** (Guarani Mbyá, quilombolas e caiçaras da região de Paraty, a confirmar). Não inventar grafismo indígena.
- Não copiar a arte, os nomes nem os textos do *Tokaido*: as mecânicas servem de base, o resto é original.
- A camada Colônia não é celebrada nem apagada: o custo da riqueza aparece (mecânica das Marcas).

## Sistema visual reutilizável (resumo)

- **Símbolos** (27, `sym-…`): pictogramas em preto sobre branco, recoloridos pelo app conforme a camada. O mesmo símbolo serve para casa, verso de baralho, carimbo, preço e botão.
- **Molduras** (`frame-…`): medalhão de casa, carta, carimbo, plaquinha, verso; uma por camada; vazias por dentro.
- **Texturas** (`tex-…`): papel de cada camada; `tex-rasgo` é a **máscara do efeito de raspagem** (a camada de cima se rasga seguindo essa borda), usada também nas transições e nas fichas de Memória.
- **Cenas**: a cena de cada casa também é a arte da carta de Memória e entra no álbum final.
- As folhas de estilo e de símbolos são **só referência**, não entram no jogo.

## Estado atual e próximos passos

1. **Agora:** o Carlos gerou as imagens a partir dos prompts e salvou em `D:\palimpsesto`. Próximo passo: **conferir as imagens** (ID certo, mesma composição nas três camadas, estilo consistente, sem texto e sem elementos proibidos) e ajustar os prompts que falharam.
2. Escolher a linguagem dos símbolos a partir das folhas `symsheet-…` e **redesenhar os 27 símbolos em SVG**.
3. Levantar os espaços reais de cada trecho do Caminho Velho e as três camadas de cada um.
4. Protótipo de papel/digital só com Presente + Colônia, para testar se "viver × raspar" é divertido.
5. Contato com as comunidades.
6. Criar um **repositório próprio para o jogo** (hoje os documentos estão no repositório do app Comidinha, que não tem relação com o jogo).

## Observações técnicas

- A Ludopedia bloqueia acesso automático (verificação da Cloudflare); dados de lá precisam ser colados pelo Carlos.
- Ainda faltam dados dos componentes físicos do *Tokaido*: preços e tipos de cada carta, composição das 14 cartas de Encontro e layout das casas (ver checklist no relatório).
