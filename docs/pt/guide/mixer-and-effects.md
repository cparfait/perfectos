# Mixer e efeitos

Anterior: [Looper](looper.md) · [Índice](../GUIDE.md) · Seguinte: [MIDI e sincronização](midi-and-sync.md)

## Fluxo do sinal

Cada pista toca através da sua cadeia de efeitos (seis ranhuras) e depois da
sua **faixa**: trim, um EQ de nove bandas, um compressor e largura. Depois
vêm o nível e o pan. Uma pista vai para o master ou para uma de oito
**submisturas**, e envia para os quatro buses (A–D).

Uma submistura tem as mesmas partes que uma pista: uma cadeia, uma faixa,
nível, pan, mute, solo e quatro sends. Toca para o master. Cada bus tem a
sua cadeia, uma faixa e um nível de retorno. O master tem uma faixa, a sua
cadeia (seis ranhuras), o compressor master e o **MAIN VOLUME**.

Um pad de kit pode ter a sua própria cadeia de quatro efeitos antes da
cadeia da pista, e os seus próprios sends para os quatro buses (ver
[Sends de pad](#sends-de-pad)).

A entrada que monitorizas passa pelo Knob FX (quando o **KNOB FX** de Record
está ligado), pela sua própria cadeia (seis ranhuras) e pela sua própria
faixa. A entrada de uma pista de áudio toca depois através dessa pista, tal
como as suas gravações: os seus efeitos, faixa, nível, pan e sends (ver
[Ouvir os efeitos da pista](audio-tracks.md#ouvir-os-efeitos-da-pista)).
Qualquer outra entrada junta-se à mistura antes da cadeia do master. Ver
[Tocar uma guitarra através de efeitos](#tocar-uma-guitarra-através-de-efeitos).

### Indicadores de nível

As luzes do indicador, à direita do ecrã, mostram a mistura, esquerda e
direita, antes do **MAIN VOLUME**. Em Record e Input Config, e enquanto uma
gravação espera ou decorre, mostram antes a entrada. Acendem-se como na
MPC Sample original:

| Luz, de baixo para cima | Acende-se acima de |
| --- | --- |
| 1, verde | −24,1 dBFS |
| 2, verde | −12,1 dBFS |
| 3, verde | −6,1 dBFS |
| 4, amarela | −3,1 dBFS |
| 5, vermelha | −0,1 dBFS |

Um nível aparece de imediato e desce 60 dB por segundo.

## O mixer

Prime **PAD FX** e **KNOB FX** em simultâneo, em qualquer página, para abrir
o mixer. É também o pad 9 (**MIXER**) do **GO** do Menu.

![O mixer](../../images/screens/mixer.png)

O mixer abre nas faixas: todos os canais da fila lado a lado, cada um com o
seu número, um indicador estéreo, o seu fader e **M** ou **S** quando
ativos. A faixa do canal selecionado está acesa. O seu nome aparece na sua
cor junto a **SELECT**.

As marcas à esquerda de um indicador estão a 6 dB umas das outras, de 0 dB
no topo até −48 dB. A marca à direita do fader de uma pista ou de uma
submistura é 0 dB.

Mantém **+** premido para abrir o cartão do canal selecionado. Mantém **−**
premido para voltar às faixas. O mixer fica na vista em que o deixaste até o
Perfect'OS reiniciar.

![O cartão](../../images/screens/mixercard.png)

O cartão está no meio. Os vizinhos são faixas estreitas à esquerda e à
direita. O cartão mostra o nome do canal, **M** e **S**, o seu indicador, o
seu fader, o seu pan e um bloco: o que **B1**–**B3** acendem. Nas faixas,
**K1**–**K3** continuam a definir o bloco aceso.

| Tecla | Bloco | **K1**–**K3** |
| --- | --- | --- |
| **B1** | **SENDS**: os quatro sends, com o primeiro efeito de cada bus. | Send A, B, C. **SHIFT**: pan, saída, send D. |
| **B1** outra vez | **FX**: a cadeia de efeitos do canal. | Os valores do efeito aceso. **SHIFT**: a sua segunda fila. |
| **B2** | **EQ**: as nove bandas como curva. **B2** outra vez: as três bandas seguintes. | As três bandas na mão. **SHIFT**: trim, largura. |
| **B3** | **COMP**: a curva do compressor e a sua redução de ganho. | Quantidade, ratio, velocidade. **SHIFT**: key, mix, ganho. |

Os pontos por baixo de uma tecla são as suas páginas; o ponto comprido é o
que está à vista. O bloco que escolhes mantém-se quando escolhes outro
canal.

### Controlos

| Controlo | Faz |
| --- | --- |
| Pads | Selecionam um canal. Sem som. Uma pista vazia só é selecionada: carrega no codificador para ver os seus [cartões de pista nova](tracks.md#criar-uma-pista-nova). Aí, **B1** (**CANCEL**) volta ao mixer. |
| Codificador | Rodar: seleciona o canal seguinte. |
| Carregar no codificador | EQ ou COMP: ligar ou desligar. FX: edita o efeito aceso na sua página FX; no **+**, o seletor de efeitos. Uma pista vazia: os seus cartões de pista nova. |
| **SHIFT** + carregar no codificador | Dá nome à pista selecionada (ver [Dar nomes](projects-and-files.md#nomes)). |
| **−** / **+** | Percorrem o bloco aceso: SENDS e COMP a primeira e a segunda fila, EQ os seus três grupos, FX os seus efeitos e o **+**. Atuam quando largas. |
| Manter **+** | O cartão. |
| Manter **−** | As faixas. |
| **SHIFT** + **−** / **+** | Anular / refazer, como em todas as páginas. |
| Fader | O nível do canal selecionado. |
| **PAD BANK** | As pistas, ou as submisturas, buses, entrada e master (ver [Submisturas, buses, entrada e master](#submisturas-buses-entrada-e-master)). |
| **MUTE** | Como está impresso. Premido ou fixo: um pad silencia o seu canal, **SHIFT** + pad faz solo. **SHIFT** + **MUTE**: desfaz todos os mutes. Em FX, um toque liga ou desliga o efeito aceso. |
| **ERASE** + pad | Limpa essa pista (um anular). |
| **ERASE** | Em FX: remove o efeito aceso. **SHIFT** + **ERASE** copia-o. |
| **SHIFT** + **KNOB FX** | A página de efeitos completa do canal selecionado. **B1** (**MIXER**) volta. |

Um pad acende-se na cor do seu canal, tão forte quanto o seu nível. O pad do
canal selecionado está aceso por inteiro; o de um canal silenciado é
vermelho.

No Basic, o mixer mostra **SENDS** só com o send A, e **SHIFT** + **K1**
pan. Não há EQ, COMP, FX nem submisturas (ver
[Basic e Full](settings.md#basic-e-full)).

### SENDS

Cada coluna é um bus: a quantidade do send, uma barra, a letra do bus e o
primeiro efeito do bus. **K1**–**K3** definem os sends A, B e C. Prime **+**
para a segunda fila: **K1** pan, **K2** saída, **K3** send D. **−** volta
atrás. Manter **SHIFT** premido mostra a outra fila enquanto está premido.

**OUTPUT** envia uma pista para o master ou para a submistura 1–8. Uma pista
que vai para uma submistura mostra o número da submistura, na cor desta, no
seu cartão.

![Uma pista que toca para a submistura 2](../../images/screens/mixerrouted.png)

### FX

Prime **B1** outra vez para ver a cadeia de efeitos do canal no cartão. O
efeito aceso é o que **K1**–**K3** definem; **−** / **+** passam ao efeito
seguinte e ao **+**.

![FX no mixer](../../images/screens/mixerfx.png)

- Carrega no codificador num efeito para o editar na sua página FX (todas as
  filas, e o ecrã próprio de um plug-in). **B1** (**MIXER**) volta.
- Carrega no codificador no **+** para abrir o seletor de efeitos. Depois de
  acrescentares um efeito ou um plug-in, ou de premires **B1** (**BACK**),
  voltas ao mixer.
- Toca em **MUTE** para ligar ou desligar o efeito aceso. Um efeito
  desligado fica esbatido.
- Toca em **ERASE** para remover o efeito aceso. **SHIFT** + **ERASE**
  copia-o.

### EQ

Nove bandas fixas, a uma oitava de distância: 63, 125, 250 e 500 Hz, e 1, 2,
4, 8 e 16 kHz, cada uma ±12 dB. **K1**–**K3** definem três bandas de cada
vez:

| Premir | **K1**–**K3** |
| --- | --- |
| **B2** | 63, 125, 250 Hz (**EQ LOW**) |
| **B2** outra vez, ou **+** | 500 Hz, 1 kHz, 2 kHz (**EQ MID**) |
| **B2** outra vez, ou **+** | 4, 8, 16 kHz (**EQ HIGH**) |

![EQ](../../images/screens/mixereq.png)

**SHIFT** + **K1** define o trim do canal (antes do EQ) e **SHIFT** + **K2**
a sua largura. Na entrada e no master, **SHIFT** + **K1** não faz nada: o
trim da entrada é o **K1** de **INPUT**, o do master é o seu fader.

A curva mostra as nove bandas; as três na mão estão sombreadas e desenhadas
nas cores dos botões. Atrás da curva, a cinzento, está o que o canal toca
agora. Carrega no codificador para ligar ou desligar o EQ; os seus valores
são guardados. Uma banda a 0 dB não usa processamento.

### COMP

**K1** quantidade: onde o compressor começa, em dB abaixo da escala máxima
(OFF a 0). **K2** ratio, de 1,5:1 a 20:1. **K3** velocidade: **FAST**,
**MED**, **SLOW** ou **AUTO**. A segunda fila: **K1** key (o próprio canal,
uma pista, um bus ou uma submistura), **K2** mix (seco contra comprimido),
**K3** ganho depois dele.

![COMP](../../images/screens/mixercomp.png)

A imagem mostra a curva com o ponto do som sobre ela, e a redução de ganho
nos últimos segundos. Carrega no codificador para ligar ou desligar o
compressor.

### Submisturas, buses, entrada e master

Prime **PAD BANK** para a segunda fila: as oito submisturas nos pads 1–8, os
buses A–D nos pads 9–12, a entrada no pad 15 e o master no pad 16. Prime
**PAD BANK** outra vez para as pistas. Mantém **PAD BANK** premido e prime um
pad para selecionar uma pista e voltar a ver as pistas.

![Uma submistura](../../images/screens/mixersub.png)

| Canal | Fader | **B1** | **B3** |
| --- | --- | --- | --- |
| Submistura | O seu nível | **SENDS**, outra vez **FX** | **COMP** |
| Bus | O seu retorno | **FX** | **COMP** |
| Entrada | O ganho do Input Config | **INPUT**, outra vez **FX** | **COMP** |
| Master | O seu trim | **FX** | O compressor master |

Todos os canais têm **EQ** em **B2**. As submisturas têm cores próprias; os
buses têm as do Looper.

![Um bus](../../images/screens/mixerfxbus.png)

Na entrada, **INPUT** mostra o que ela toca depois da sua faixa, com o pico
em dB. **K1** trim, **K2** monitor (**OFF**, **AUTO**, **ON**, como no Input
Config), **K3** record: **DRY** (as gravações registam a entrada antes dos
seus efeitos e da sua faixa) ou **WET** (depois). Em **FX**, o cabeçalho
mostra **REC DRY** ou **REC WET**. Ver
[Tocar uma guitarra através de efeitos](#tocar-uma-guitarra-através-de-efeitos).

![A entrada](../../images/screens/mixerinput.png)

![A cadeia de efeitos da entrada](../../images/screens/mixerinputfx.png)

No master, **B3** é o compressor master (**SHIFT** + **Pad 5**, ver
[Compressor](#compressor)), com os mesmos valores: **K1** attack, **K2**
release, **K3** amount, **SHIFT** + **K3** In Boost. Carrega no codificador
para o ligar ou desligar.

![O master](../../images/screens/mixermaster.png)

No modo mute nesta fila, um pad silencia a sua submistura ou bus, e **SHIFT**
+ pad faz solo a uma submistura. O solo de uma submistura faz solo às pistas
que vão para ela.

### Gravar movimentos do mixer

Com **SEQ RECORD** ligado, o nível, o pan, os sends e a faixa (trim,
largura, as nove bandas e os valores do compressor) da pista selecionada
são gravados como faixas de Motion no clip. Edita-as ou apaga-as na página
Motion. Os movimentos das submisturas, dos buses, da entrada e do master não
são gravados.

## Sends de pad

Num kit, cada pad tem o seu próprio send para cada um dos quatro buses.
Vários pads podem partilhar um efeito num bus. O efeito corre uma só vez,
por muitos pads que enviem para ele. A cadeia de efeitos própria de cada pad
continua a funcionar como antes.

O send de um pad é tirado depois da sua própria cadeia, do seu volume e do
seu pan, antes da cadeia da pista do kit. Depois segue o nível, o pan, o
mute e o solo da pista do kit: baixa o kit e a sua reverberação baixa com
ele.

Define-os no Stage do kit: prime **SAMPLE** e depois **B3** até **SENDS**
estar aceso.

![SENDS num kit](../../images/screens/stagekitsends.png)

| Controlo | Faz |
|---|---|
| Tocar num pad | Seleciona o pad. |
| **K1** | O send do pad selecionado para o bus mostrado. |
| **K2** | Seleciona o bus, A–D. |
| **K3** | O retorno do bus. |

Um pad acende-se tão forte quanto o seu send para o bus mostrado. Um pad que
não envia nada fica escuro. O pad selecionado é branco.

Os sends da própria pista do kit estão em **SENDS** no mixer. Enviam o kit
inteiro depois da sua cadeia. O send de um pad envia um pad antes dessa
cadeia. Ambos chegam ao mesmo bus e somam-se.

### Exemplo: uma só reverberação para a tarola e o prato de choque, bombo seco

1. Põe a reverberação no bus A. Prime **PAD FX** e **KNOB FX** em
   simultâneo, prime **PAD BANK** e depois o pad 9 (bus A). Carrega no
   codificador em **+** e escolhe uma reverberação.
2. Prime **SAMPLE** na pista do kit para o Stage. Prime **B3** até **SENDS**
   estar aceso.
3. Toca no pad da tarola. Roda **K1** para 30 %.
4. Toca no pad do prato de choque. Roda **K1** para 15 %.
5. Deixa o bombo a 0 %. No mixer, confirma que o send A do kit está a 0 %,
   senão o kit inteiro, bombo incluído, vai para o bus.

### Gravar movimentos de send

Com **SEQ RECORD** ligado, rodar o send de um pad escreve uma faixa desse
pad no clip, tal como o volume e o pan do pad. Edita-a ou apaga-a na página
Motion.

### Congelamento

Um kit congelado mantém os sends dos seus pads. Os prints contêm-nos, e o
kit congelado toca-os para os buses ao seu nível, pan e mute. Ver
[Congelar uma pista](tracks.md#congelar-uma-pista).

### Programas MPC

Carregar um programa de bateria da MPC (`.xpm` ou `.xty`) como kit traz o
Send 1–4 dos seus pads como os seus sends para os buses A–D, e o Send 1–4
do próprio programa como os sends da pista do kit. Os projetos da MPC Sample
original (`.xpj`) não trazem sends.

## Saídas de pad

Num kit, cada pad pode tocar para uma submistura em vez de para o kit, como
na MPC 3. Na página **SENDS** do Stage do kit, toca no pad, mantém **SHIFT**
premido e roda **K2** (**OUTPUT**): **KIT** (o valor por omissão) ou **SUB
1** a **SUB 8**. A página mostra a submistura por baixo do nome do pad, na
cor da submistura.

![Um pad enviado para a submistura 3](../../images/screens/stagekitsends.png)

- O pad vai para a submistura depois dos seus próprios efeitos, volume e
  pan, ao nível, pan e mute da pista do kit, onde os seus sends de pad são
  tirados. Os efeitos e a faixa da pista do kit não estão nela.
- Fazer solo à submistura mantém o kit audível.
- **STEMS** escreve o pad no WAV da submistura, não no do kit. Uma
  exportação **MPC 3** envia-o para a mesma submistura na MPC 3. Um **LIVE
  SET** toca-o no kit e diz **MIXER LEFT OUT**.
- Um kit com pads enviados para submisturas não pode ser congelado: define-os
  primeiro como **KIT**.

## Cadeias de efeitos

Cada pista, submistura e bus, a entrada e o master têm uma cadeia de
efeitos. No mixer, prime **B1** outra vez para ver a cadeia do canal
selecionado no cartão (ver [FX](#fx)), ou **SHIFT** + **KNOB FX** para a sua
página FX completa. **SHIFT** + **KNOB FX** abre a cadeia da pista
selecionada a partir de qualquer outra página. Para a cadeia da entrada,
prime **B2** (**FX**) em Record.

Na página FX, **B1** (**MIXER**) volta ao mixer nesse canal. A cadeia da
entrada tem as suas próprias teclas (ver
[Uma cadeia na entrada](#uma-cadeia-na-entrada)).
**B3** (**FX**) passa à cadeia seguinte: a da pista, a de um bus (o último
que viste), a do master e, num kit, a cadeia própria do último pad (quatro
ranhuras). O cabeçalho indica a cadeia à vista, e o ponto comprido por baixo
de **FX** também. A cadeia de um pad de kit também está no Stage do kit:
prime **SAMPLE** e depois **B3** até **FX** (ver
[Kits e sampling](kits-and-sampling.md)). O **FX** do Stage de uma pista de
sintetizador ou keygroup mostra a cadeia da pista.

![A cadeia de efeitos de uma pista](../../images/screens/rack.png)

![A cadeia de efeitos de uma submistura](../../images/screens/fxsub.png)

![A cadeia de efeitos de um pad](../../images/screens/padfx.png)

- **−** / **+** selecionam o efeito anterior ou seguinte e o **+**, como em
  FX no mixer e em **FX** no Stage: um só mapa em todas as portas para uma
  cadeia.
- Roda o codificador para ver as filas do efeito selecionado: a sua segunda
  fila e, num Compressor ou Gate, **KEY**. Num efeito de plug-in, percorre as
  filas do plug-in.
- Carrega no codificador no **+** para abrir o seletor de efeitos. Escolhe
  uma família e depois um efeito.
- Carrega no codificador num efeito para abrir a sua folha: mudar, presets,
  bypass, mover e remover como cartões, com o bypass escolhido. A luz depois
  de **BYPASS** (e de **TRANSPORT**) está acesa enquanto está ligado. Roda o
  codificador para escolher um e carrega nele. **B1** fecha-a. A folha de um
  efeito de plug-in também tem **TRANSPORT**: se o plug-in ouve **PLAY** e
  **STOP** (ver [Efeitos de plug-in](plug-ins.md#plug-ins-de-efeitos)).
- **SHIFT** + **B3** (**OPTIONS**) também abre a folha do efeito
  selecionado. Não na cadeia própria de um pad: aí carrega no codificador.
- Toca em **MUTE** para ligar ou desligar o efeito selecionado (premido,
  silencia como em todo o lado).
- **ERASE** premido sozinho remove o efeito selecionado. **SHIFT** +
  **ERASE** copia-o, colocado depois dele próprio.
- **K1**–**K3** definem os valores do efeito; **SHIFT** + **K1**–**K3** a
  sua segunda fila. Num Compressor, os botões funcionam como em COMP no
  mixer: **K1** **THRESH**, **K2** **RATIO** (como **4:1**), **K3**
  **ATTACK**; a segunda fila **K1** **RELEASE**, **K2** **MIX**, **K3**
  **MAKEUP**. O **TYPE** do Filter é LPF2, BPF2 ou HPF2, como o filtro de um
  pad.

![O seletor de efeitos](../../images/screens/fxpick.png)

O Perfect'OS tem 41 efeitos em seis famílias:

| Família | Efeitos |
| --- | --- |
| Space | Room, Reverb, Plate, Shimmer, Spring |
| Time | Echo, Tape echo, Ping pong, Looper, Diff delay, Sample delay |
| Motion | Chorus, Flanger, Phaser, Pedal chorus, Pedal phaser, Auto-pan, Tremolo, Ensemble, Multi-chorus |
| Dirt | Drive, Tape, Crush, Spit, Fuzz, Amp sim, Tube drive, Soft clipper, Vintage, Vinyl, Tape emulator |
| Tone | EQ, Filter, Formant, Width, Auto-wah |
| Dynamics | Compressor, Gate, Transient, Limiter, Pumper |

A sétima família, **Plug-ins**, carrega um efeito de plug-in (VST3, LV2, CLAP
ou VST2). A cadeia própria de um pad não aceita plug-ins. Para capturas de
amplificador além do **Amp sim**, carrega o plug-in Neural Amp Modeler (ver
[Neural Amp Modeler](plug-ins.md#neural-amp-modeler)).

- **Sidechain**: a última fila de um Compressor ou Gate tem **KEY**. Define-a
  como uma pista ou um bus, e esse som controla o efeito. Por exemplo, baixa
  um baixo por baixo do bombo.
- **Sincronização ao tempo**: os delays têm uma definição **SYNC**. Define um
  valor de nota (1/32 a 1/1, com tercinas e pontuadas) e o tempo do delay
  segue o tempo.

![Um compressor com key numa pista](../../images/screens/rackkey.png)

### Achatar um pad

Num kit, a página da cadeia própria do pad tem **SHIFT** + **B1**
(**FLATTEN**). Toca uma vez o último pad tocado, com velocidade máxima, e
guarda o som como um novo sample em `Samples/Flattened`: as suas camadas,
afinação, warp, envelopes, filtro, Cloud e os seus próprios efeitos. O novo
sample fica no mesmo pad, essas definições voltam aos valores por omissão e
a cadeia é esvaziada, o que liberta as suas quatro ranhuras e o CPU que
ocupavam. O volume, o pan, os sends, a saída, a velocidade, o offset, o
grupo de mute, Mono / Poly, Pad Link e a cor ficam como estavam. Um pad em
loop continua em loop. O Motion gravado para as definições que foram
incorporadas é apagado.

**SHIFT** + **B1** outra vez enquanto trabalha cancela. Anular (**SHIFT** +
**−**) repõe o pad, os seus efeitos e o seu Motion.

## Knob FX

Prime **KNOB FX** para ligar o modo Knob FX. **K1**–**K3** controlam um
efeito de atuação em qualquer página até premires **KNOB FX** outra vez. Uma
moldura laranja à volta dos cartões mostra que os botões são os do efeito.

![Knob FX](../../images/screens/knobfx.png)

- Roda o codificador ou prime **−** / **+** para escolher o efeito: os 28 da
  MPC e depois os 15 do Perfect'OS. Carrega no codificador para o carregar.
  Os efeitos têm os nomes que o seletor de efeitos lhes dá (**Room**, não
  Reverb Small); um filtro acrescenta o seu tipo (**Filter LPF2**). Com os
  controlos da aplicação original ligados, o Knob FX mantém os nomes da MPC.
- **B1** (**A**) e **B2** (**B**) guardam duas definições dos botões. O fader
  move o efeito de A para B.
- Prime pads para enviar pads do kit (num kit) ou pistas através do efeito.
  **SHIFT** + **B2** (**ALL**) seleciona todas as pistas, ou os 16 pads do
  banco do kit; outra vez, nenhum. **B3** faz bypass ao efeito.

## Tocar uma guitarra através de efeitos

Funciona com qualquer instrumento ou microfone nas entradas. Os passos usam
uma guitarra nas entradas traseiras.

### Uma cadeia na entrada

1. Prime **SHIFT** + **SAMPLE** para abrir Record. Roda **K1** (**SOURCE**)
   para a entrada traseira onde está a guitarra.
2. Prime **B1** (**MONITOR**) até estar On.
3. Prime **B2** (**FX**) para abrir os efeitos da entrada. Carrega no
   codificador no **+** e escolhe um efeito ou um
   [plug-in](plug-ins.md#plug-ins-de-efeitos). Acrescenta até seis.
4. Para gravar a guitarra com os efeitos, prime **B3** (**REC WET**). A sua
   luz está acesa enquanto as gravações têm os efeitos. Desligado, ouves os
   efeitos mas as gravações não os têm.
5. Prime **B1** (**RECORD**) para voltar e gravar.

![Os efeitos da entrada, abertos a partir de Record](../../images/screens/fxinputrecord.png)

Nos efeitos da entrada, **B2** (**MONITOR**) percorre Off, Auto e On, como em
Record. Com Auto ouves a entrada em Record e nesta página.

Os mesmos efeitos estão no canal Input do mixer: **B1** até aparecer **FX**.
**REC WET** é **K3** (**RECORD**) na sua página **INPUT**.

Um plug-in com latência atrasa a guitarra que ouves nesse tempo, e uma
gravação **WET** fica igualmente atrasada. As pistas não são atrasadas por
isso. Com **WET** os efeitos correm sempre; com **DRY**, só enquanto
monitorizas.

Numa pista de áudio, podes pôr antes os efeitos na pista. Ouves-os enquanto
tocas, e as suas gravações ficam sem eles (ver
[Ouvir os efeitos da pista](audio-tracks.md#ouvir-os-efeitos-da-pista)).

A cadeia não corre com **Resample** como fonte, nem em USB-C enquanto **USB-C
in** estiver em **Direct**.

### Um efeito: Knob FX

Em Record, prime **SHIFT** + **B2** (**KNOB FX**). Com **SHIFT** premido, a
sua luz mostra que o Knob FX se ouve na entrada. Se o Knob FX estiver
desligado, isto liga-o com o último efeito que tinha. **K1**–**K3** mudam
então o efeito, também em Record: prime **KNOB FX** para recuperar os botões
de Record, o que também tira o efeito da entrada.

O Knob FX na entrada é gravado com a gravação, também com **DRY**. Não aceita
plug-ins.

## Pad FX

Prime **PAD FX**. Mantém pads premidos para tocar punches de efeito: até
quatro de uma vez. A pressão no pad define a profundidade. Por cima dos pads,
o ecrã desenha o compasso em que o clip está: uma fila por punch, onde ele
soa.

![Pad FX](../../images/screens/punch.png)

- 47 punches em três bancos: os 16 da MPC pela ordem original, depois
  Melodee 1 e Melodee 2. Prime **PAD BANK** ou **−** / **+** para mudar de
  banco. O cabeçalho indica o banco.
- Nos punches do Melodee, **K1** define a profundidade, **K2** a grelha
  **SNAP** e **K3** a cauda. Um punch da MPC tem os seus próprios
  **K1**–**K3**; com **SHIFT**, profundidade, snap e cauda.
- **B1** (**LATCH**) mantém o último punch ligado.
- **B2** alterna entre o master e a pista selecionada.
- **B3** (**KEEP**) grava no clip os punches da última passagem. Tocam com
  ele e terminam onde o clip termina. **ERASE** + pad remove os punches
  guardados de um pad. **ERASE** + **B3** remove-os todos (um anular). Os
  punches guardados numa pista vão com ela quando a moves (ver
  [Selecionar uma pista](tracks.md#selecionar-uma-pista)).
- **SHIFT** + **B3** (**QUANTIZE**) liga ou desliga a quantização. Ligada (o
  valor por omissão), um punch premido enquanto a cena toca começa na linha
  seguinte da grelha **SNAP**. Desligada, começa de imediato, e o cabeçalho
  mostra um íman com **OFF**. Os punches param sempre de imediato.

![Pad FX com a quantização desligada](../../images/screens/punchfree.png)

**SHIFT** + **PAD FX** abre o **Flex Beat**: o pad 1 é Empty, os pads 2–16
são 15 efeitos de tempo no master. **K1** One Shot ou Loop, **K3** mix, **B3**
quantização.

Com **SEQ RECORD** ligado e a cena a tocar, os pads que premes e a mistura
são gravados como Motion no clip da pista selecionada, nas faixas **FLEX
BEAT** e **FLEX MIX**. One Shot, Loop e a quantização não são gravados. Ver
[Motion](sequencing.md).

![Flex Beat](../../images/screens/flexbeat.png)

## Compressor

Prime **SHIFT** + **Pad 5** para o compressor master. É também o **B3** do
master no mixer.

![Compressor](../../images/screens/compressor.png)

- **K1** attack, **K2** release, **K3** amount. **SHIFT** + **K3** In Boost.
- **B1** Sidechain, **B2** Color, **B3** On (aceso enquanto o compressor
  trabalha).
- Com o Sidechain ligado, os pads selecionam a pista que dispara o
  compressor. Num kit, carrega no codificador para selecionar um único pad
  (por exemplo o bombo).

A imagem mostra um compasso: a redução de ganho ao longo dele e os toques de
disparo ao fundo.

## Fader

O fader controla o último botão que rodaste na pista selecionada: um
parâmetro do motor, um efeito, um valor de pad, o nível, o pan ou um send.
Algumas páginas dão-lhe uma função própria: o nível do canal selecionado no
mixer, de A para B no Knob FX, a quantidade no Compressor, a mistura no Flex
Beat e o nível de pré-escuta no navegador de samples.

Prime **SHIFT** + **Pad 9** para abrir a página **Fader**. Mostra o valor
que o fader segue, o seu nome e o fader. Prime **SHIFT** + **Pad 9** outra
vez para a fechar.

![A página Fader](../../images/screens/fader.png)

- **K1**–**K3** são os valores favoritos da pista. Roda um e o fader assume-o.
  Qualquer botão em qualquer página faz o mesmo enquanto o fader não está
  fixo.
- **B1** (**LOCK**) bloqueia o fader no nível do último pad que tocaste, em
  todas as páginas exceto o mixer, onde continua a controlar o nível do canal
  selecionado. Os botões e os alvos do fader não o mudam. Numa pista sem pads
  controla o nível da pista. O bloqueio aplica-se a todas as pistas e também
  está em Settings, **KNOBS**, Fader lock.
- **B2** (**PIN**) mantém o fader no seu alvo atual.
- **B3** (**FADER**) liga ou desliga o fader.
- Roda o codificador para escolher um alvo do fader. O alvo que escolhes fica
  fixo: **B2** solta-o. Numa pista de kit: Pad Level, Pad Pan, Pad Tune, Pad
  Attack, Pad Decay, Pad Cutoff, Kit Level. Em todas as pistas: Mod Wheel,
  Track Level, Track Pan, Send A, Send B, Send C, Send D. Numa pista de
  plug-in, keygroup ou MIDI: Pitch Bend, depois de Mod Wheel.

Em Pitch Bend, a zona larga do meio do fader é sem inflexão. Quando largas
as tuas notas e deixas o fader quieto durante um segundo, a inflexão volta ao
meio; traz o fader de novo pelo meio para voltar a fazer inflexão. O plug-in
tem de responder ao pitch bend (o Melodee Poly, o PD e o Chip respondem).

A luz do fader mostra o valor. Com **SEQ RECORD** ligado, o fader grava
Motion.

---

Anterior: [Looper](looper.md) · [Índice](../GUIDE.md) · Seguinte: [MIDI e sincronização](midi-and-sync.md)
