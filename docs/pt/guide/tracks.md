# Pistas

Anterior: [Princípios básicos](basics.md) · [Índice](../GUIDE.md) · Seguinte: [Kits e sampling](kits-and-sampling.md)

## Selecionar uma pista

Mantém **PAD BANK** premido e prime um pad. Funciona em qualquer página. O
pad 1 é a pista 1. Para ver as pistas lado a lado, abre o
[mixer](mixer-and-effects.md#o-mixer): os pads dele também selecionam
pistas.

Enquanto **PAD BANK** está premido, os pads são as pistas e o ecrã fica na
página em que estás. Só mudam as teclas: **TRACKS**, **MOVE** e **COPY**.
Manter **PAD BANK** premido nunca muda o banco; só um toque o muda.
**K1**–**K3** definem o nível, o pan e o send para o bus A da pista
selecionada enquanto está premido, em qualquer página.

- Prime **B1** (**TRACKS**) para abrir o mixer nas pistas.
- Prime **B2** (**MOVE**), depois uma pista e depois um pad para mover a
  pista para lá. Uma pista que já lá esteja troca de lugar com ela. A pista
  leva consigo o seu som, os seus clips e a sua faixa de mixer, e tudo o que
  a refere: os seus clips da Song, as fontes do Looper, as pistas do Knob
  FX, as chaves de sidechain, os punches do Pad FX guardados em qualquer
  clip, e as faixas **MOD** e **MACRO**.
- Prime **B3** (**COPY**) ou **SHIFT** + **ERASE**, depois uma pista e
  depois um pad para copiar a pista para lá.
- Durante um movimento ou uma cópia, o ecrã mostra as pistas. **B1**
  (**BACK**) recua um passo.
- Prime **ERASE** + pad para limpar essa pista (um anular).
- Roda o codificador ou prime **−** / **+** para mudar o banco do kit.

![Mover uma pista](../../images/screens/movetrack.png)

## Cor da pista

Cada pista tem uma cor: a pista 1 coral, a pista 2 âmbar, e assim por
diante. Podes dar outra cor a uma pista, por exemplo um azul aquoso para um
som de pad.

1. Seleciona a pista.
2. No mixer, mantém o codificador premido para abrir o Menu. Carrega em
   **TRACK COLOUR**.
3. Os pads acendem-se nas 16 cores. Prime um pad, ou roda o codificador,
   para escolher uma cor. A pista mostra-a logo: no ecrã, nos pads e na luz
   do fader.
4. Prime **B3** (**DONE**) ou carrega no codificador para a manter. **B1**
   (**BACK**) mantém a cor que a pista tinha. **B2** (**DEFAULT**) dá à
   pista outra vez a cor do seu lugar.

Uma pista mantém a sua cor quando a moves ou copias, e quando a limpas. Os
seus clips, os clips da Song e os pads do kit definidos para a cor da pista
também a assumem. Anular repõe a cor. O projeto guarda-a; as versões mais
antigas do Melodee abrem o projeto com cada pista na cor do seu lugar.

## Velocidade da pista

Uma pista pode tocar os seus clips mais devagar ou mais depressa: ×1/64,
×1/32, ×1/16, ×1/8, ×¼, ×½, ×¾, ×1, ×1½, ×2 ou ×4. Define-a em Clips com
**SHIFT** + **K3** (**SPEED**). A ×1/64, um compasso do clip dura 64
compassos. As notas ficam como foram escritas. O cabeçalho de Clips e a
lista de pistas mostram a velocidade quando não é ×1.

## Direção da pista

Uma pista pode tocar os passos dos seus clips para a frente (**FWD**), para
trás (**REV**) ou numa ordem nova a cada passagem (**RND**). Prime
**SHIFT** + **LOOP** em Clips para percorrer as opções. Um passo é um passo
do Q do clip; cada nota mantém o seu lugar dentro do passo e a sua duração.

- **REV** toca primeiro o último passo.
- **RND** toca cada passo uma vez por passagem, numa ordem própria em cada
  passagem. As ordens são as mesmas de cada vez que o clip toca desde o
  início.
- O Motion e os seus locks seguem os passos. Uma faixa de kit com duração
  própria volta atrás na sua própria duração.
- O cursor de reprodução dos editores mostra o passo que está a tocar.
- Uma pista de áudio toca para a frente.

O cabeçalho de Clips mostra ◀ ou um dado ao lado da velocidade, e a célula
do clip em reprodução também.

## Criar uma pista nova

Um projeto novo não tem pistas: abre na pista 1 com os tipos de pista.

Seleciona uma pista vazia com **PAD BANK** + pad (no mixer, e depois
carrega no codificador), ou prime **SAMPLE** numa pista vazia. O Stage
mostra os tipos de pista como na MPC: **Drum**, **Keygroup**, **Plugin**,
**MIDI** e **Audio**, e depois **Learn** para as lições. Roda o codificador
para andar pelos cartões e carrega nele para escolher o cartão do meio.
Criar uma pista é um passo de anular.

![Uma pista vazia](../../images/screens/stageemptytypes.png)

| Tipo | Carregar |
| --- | --- |
| **Drum** | Abre as fontes de Drum (abaixo). |
| **Keygroup** | Cria uma [pista keygroup](instrument-and-midi-tracks.md#pistas-keygroup): um instrumento ou sample tocado ao longo das teclas. Abre-se o navegador Samples. **B1** (**CANCEL**) no topo de Samples deixa a pista vazia. |
| **Plugin** | Cria uma pista de plug-in. Abre-se o seletor de plug-ins. A pista fica vazia até escolheres um plug-in. |
| **MIDI** | Abre as portas MIDI (abaixo). |
| **Audio** | Cria uma [pista de áudio](audio-tracks.md), que grava a entrada nos seus clips. O Stage abre no seu **INPUT**. |
| **Learn** | Não cria nenhuma pista: abre o **LEARN**, as lições com voz (ver [Lições](basics.md#lições)). **B1** volta ao **GO** do Menu. |

Drum e MIDI mostram a seguir as suas fontes. Carregar cria o cartão do
meio. **B1** (**BACK**) volta aos tipos.

![Fontes de Drum](../../images/screens/stageemptykit.png)

| Fonte | Cria |
| --- | --- |
| **DRUM** Card | Um kit. Abre-se o navegador Samples para o seu primeiro sample. **B1** (**CANCEL**) no topo de Samples deixa a pista vazia. |
| **DRUM** Empty | Um kit sem samples. |
| **DRUM** Input | Um kit. Abre-se o Sample Record para gravar o seu primeiro sample. |
| **MIDI** Out jack | Uma pista MIDI na saída MIDI Out. |
| **MIDI** USB-C | Uma pista MIDI na porta USB-C. |
| **MIDI** All USB | Uma pista MIDI em todos os dispositivos MIDI USB. |

Até a pista estar criada, os outros botões esperam. **PLAY**, **STOP** e
**TAP TEMPO** continuam a funcionar, e **PAD BANK** + pad seleciona outra
pista. **SHIFT** + **Pad 16** abre Project e **SHIFT** + **Pad 8** abre
Settings, como está impresso. O [Menu](basics.md#o-menu) também lá chega.

Nos tipos, **B1** (**CANCEL**) seleciona a pista mais próxima que não esteja
vazia. Quando todas as pistas estão vazias, **B1** não faz nada.

Quando escolhes uma pista vazia com um pad (no mixer, com **PAD BANK**
premido, ou numa faixa da Song), o Stage abre e, assim que a pista está
criada, voltas à página em que a escolheste.

## Congelar uma pista

Congelar converte os clips de uma pista em ficheiros de áudio (prints) no
cartão. A pista congelada toca os prints em vez do seu som e da sua cadeia
de efeitos. Isto poupa CPU. Os pads continuam a tocar o som em direto.

1. Seleciona a pista.
2. Prime **SAMPLE RECORD** para abrir a folha **PRINT**. Num kit, prime
   **SAMPLE RECORD** para Record e depois **B3** (**PRINT**).
3. Os pads são os clips da pista. Os pads acesos são impressos. Toca num pad
   para deixar o seu clip de fora ou voltar a incluí-lo. **B2** (**ALL**)
   acende todos os clips com notas. **−** / **+** mudam o banco de clips.
4. **K1** (**TAP**): **Post FX** imprime o som com a sua cadeia de efeitos;
   **Pre FX** imprime só o som, e a cadeia corre em direto.
5. **K2** (**TAIL**): **Loop** (o fim volta ao princípio), **Ring** (uma
   passagem e a sua cauda) ou **Cut** (uma passagem).
6. Prime **B3** (**FREEZE**).

![A folha PRINT](../../images/screens/print.png)

Ao lado dos pads, duas barras mostram o cartão e o CPU. **CARD**: o espaço
usado do cartão, com a parte que os prints ocupam a azul-gelo e o seu
tamanho em MB. **CPU**: a carga da pista, com a parte que o congelamento
poupa a azul-gelo e quanto é (**−22 %**). Enquanto os prints
são feitos, **B1** (**CANCEL**) cancela-os. A pista toca em direto até os
prints estarem prontos e depois muda numa linha de compasso.

Para congelar clips individuais, mantém **SEQ** premido e prime **SAMPLE
RECORD**: cada pad de clip congela ou descongela esse clip. Os prints são
feitos quando largas **SEQ**. Os outros clips tocam em direto.

**SHIFT** + **B3** (**DEEP FREEZE**) congela todos os clips com notas e
também descarrega os plug-ins da pista para poupar memória; os seus pads
deixam então de tocar. Funciona na folha PRINT e no Stage de uma pista
congelada.

Um plug-in nos [MIDI FX](instrument-and-midi-tracks.md#midi-fx) da pista
pode tocar num clip que não tenha notas. Enquanto esse plug-in está ligado,
**ALL** e **DEEP FREEZE** também incluem os clips sem notas que a pista
usa: aquele em que está, e os da sua cadeia de clips, de uma cena ou da song
(um clip da Song silenciado não conta). Quando uma pista em deep freeze
começa mais tarde a usar outro clip desses, o Perfect'OS imprime-o nessa
altura. O clip fica em silêncio até o seu print estar pronto.

As pistas MIDI ainda não podem ser congeladas: a sua folha diz **MIDI
TRACKS** Later.

O nível, o pan, os sends, o mute e o solo continuam em direto numa pista
congelada. Os sends dos pads de um kit são impressos com ele e continuam a
chegar aos buses. O Stage e o cabeçalho do Menu mostram um floco de neve
numa pista congelada; o Stage mostra o print do clip em reprodução. Os
cartões cujos valores o print contém ficam esbatidos, com um floco de neve.

Alterar qualquer coisa de que um print é feito (o som, um pad, a cadeia, as
notas de um clip congelado) pergunta primeiro **Unfreeze track N?**: **B3**
(**UNFREEZE**) ou **B1** (**CANCEL**). Uma pista em deep freeze não toca
nada em direto, por isso qualquer alteração a um dos seus clips pergunta,
mesmo num clip sem print. Nas outras pistas congeladas podes alterar um clip
sem print: ele toca em direto. **SEQ RECORD** pergunta em todas as pistas
congeladas. Se o armares noutra pista e depois premires **PLAY** numa
congelada, os clips tocam, o Perfect'OS pergunta e nada é gravado.

Outra pista copiada para cima de uma congelada é impressa de novo. Uma
pista em deep freeze recebe todos os clips que chegaram. Uma pista MIDI, ou
um kit com pads enviados para submisturas, toca aí em direto.

Para descongelar, abre a folha **PRINT** e prime **SHIFT** + **B1**
(**UNFREEZE**), ou prime **B3** (**UNFREEZE**) sem nenhum clip aceso. Uma
pista em deep freeze mostra **THAWING** enquanto os seus plug-ins voltam a
carregar; entretanto os prints tocam. Os prints ficam no cartão. No
congelamento seguinte, só os clips que alteraste são impressos de novo.

---

Anterior: [Princípios básicos](basics.md) · [Índice](../GUIDE.md) · Seguinte: [Kits e sampling](kits-and-sampling.md)
