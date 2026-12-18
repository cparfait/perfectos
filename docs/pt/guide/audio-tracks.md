# Pistas de áudio

Anterior: [Pistas de instrumento e MIDI](instrument-and-midi-tracks.md) · [Índice](../GUIDE.md) · Seguinte: [Sequenciação](sequencing.md)

Uma pista de áudio grava o que entra na MPC Sample, tal como uma pista de
áudio da MPC 3. Cada gravação vai para o clip em que a fazes e toca onde
esse clip tocar: nas páginas dos pads, em **Clips** e na **Song**. Os pads
não tocam nada numa pista de áudio.

## Criar uma pista de áudio

1. Seleciona uma pista vazia com **PAD BANK** + pad. O Stage mostra os
   [tipos de pista](tracks.md#criar-uma-pista-nova). Um projeto novo abre na
   pista 1 com os tipos de pista.
2. Roda o codificador até **Audio**, o último cartão, e carrega nele. O
   Stage abre em **INPUT**.

![O cartão Audio](../../images/screens/stageemptyaudio.png)

O projeto tem de ter sido guardado uma vez antes de gravares: as gravações
ficam junto dele, na pasta `<project> Audio`.

## Input

Prime **SAMPLE RECORD** numa pista de áudio, ou **B2** no Stage, para abrir
**INPUT**. A moldura mostra o clip que tens na mão, numerado pelos seus
compassos, e as barras por baixo mostram o nível da entrada, esquerda sobre
direita.

![INPUT](../../images/screens/stageaudioinput.png)

| Controlo | Ação |
| --- | --- |
| **K1** (**SOURCE**) | O que a pista grava: Rear L+R, Rear L, Rear R, Mic, USB L+R, USB L ou USB R. |
| **K2** (**MONITOR**) | **Auto**: ouves a entrada enquanto a pista está armada ou a gravar. **On**: ouves-a sempre, também enquanto tocas ou paras, e enquanto está selecionada uma pista que não é de áudio (a primeira pista de áudio definida como On). **Off**: nunca a ouves. |
| **K3** (**GAIN**) | O ganho da entrada, de −12 a +24 dB (o mesmo ganho do Input Config). |

Com o microfone integrado como fonte, o altifalante fica em silêncio
enquanto ouves o microfone, para não haver feedback. O cabeçalho mostra
então **SPEAKER OFF**. Liga uns auscultadores para te ouvires.

Enquanto uma pista MIDI usa a outra entrada (as entradas traseiras para
Mic, o microfone para Rear), ou um loop do Looper grava ou faz overdub a
partir dela, a fonte mostra **IN USE**, está em silêncio e não grava.

### Ouvir os efeitos da pista

A entrada que ouves passa pela pista, tal como as suas gravações: os efeitos
da pista, o EQ e o compressor, o nível, o pan e os sends. **MUTE** na pista
também a silencia.

- As gravações são feitas sem os efeitos da pista, por isso podes mudar os
  efeitos mais tarde.
- Os efeitos do canal Input do mixer vêm antes dos da pista. Com **RECORD**
  em **WET** aí, as gravações têm esses efeitos, e os efeitos da pista são
  acrescentados quando a gravação toca.
- Um efeito com latência na pista atrasa a entrada que ouves. Um efeito com
  latência noutra pista não atrasa. Um efeito numa submistura para onde a
  pista toca, num bus ou no master atrasa.
- Uma fonte USB com **USB-C in** definido como **Direct** toca sem efeitos,
  ao nível e pan da pista. Define-o como **Tracks** (Settings, **AUDIO**)
  para os ouvires.

## Gravar

1. Seleciona o clip onde gravar. Um clip vazio é **Free**: a gravação define
   a sua duração (ver [Duração livre](#duração-livre)). Um clip com uma
   duração definida em **Clips** (**K1**), ou com uma gravação, grava uma
   passagem dessa duração. **INPUT** diz qual: **RECORDS A1 BAR BY BAR** ou
   **RECORDS A1 ONCE**.
2. Prime **SEQ RECORD**. A etiqueta do clip fica vermelha: a pista está
   armada. Mostra **FREE** para um clip vazio e **REPLACES** quando o clip
   já tem uma gravação. Nas outras páginas, o cabeçalho mostra **FREE**,
   **1 PASS** ou **REPLACES TAKE** a vermelho.
3. Prime **PLAY**. Depois da contagem de entrada (quando Count-In está
   ligado), a gravação começa no início do clip. Para uma passagem: no fim
   da passagem a gravação para, **SEQ RECORD** desliga-se e o clip continua
   a tocar com a sua gravação nova.

![Armada](../../images/screens/stageaudioarmed.png)

![A gravar](../../images/screens/stageaudiorec.png)

- Prime **SEQ RECORD** enquanto o clip toca: a gravação começa da próxima
  vez que o clip der a volta.
- Na Song, **SEQ RECORD** grava num clip novo no cursor. Ver
  [Gravar na song](song.md#pistas-de-áudio).
- Prime **STOP** para terminar uma gravação mais cedo. O que foi gravado
  fica.
- Gravar num clip que já tem uma gravação substitui-a. Prime **SHIFT** +
  **−** (Undo) para trazer a gravação antiga de volta.

### Duração livre

Um clip de áudio vazio cresce enquanto gravas, como um clip de notas (ver
[Duração livre](sequencing.md#duração-livre)).

1. Seleciona um clip vazio e prime **SEQ RECORD** e depois **PLAY**. A
   gravação começa no início do clip, e o clip cresce um compasso de cada
   vez. A moldura mostra os compassos até agora e **BAR 3**.
2. Prime **SEQ RECORD** outra vez, ou **STOP**. O clip termina no fim do
   compasso que está a tocar, e a gravação com ele. Um aviso indica a
   duração: **A1 · 3 BARS**.

![Uma gravação Free](../../images/screens/stageaudiofree.png)

- Se premires no primeiro oitavo de nota de um compasso, o clip termina na
  linha de compasso que acabou de passar. A gravação toca até essa linha; o
  que foi gravado depois fica no ficheiro, e **END** em **CLIP** traz isso
  de volta.
- Quando outras pistas tocam clips com notas, o clip assume a duração do
  mais longo deles e grava uma passagem dessa duração.
- Uma gravação sem nada gravado deixa o clip Free. Um anular remove a
  gravação e volta a deixar o clip Free.

### Gravar um loop do Looper

**COMMIT** na folha do Looper coloca o loop no clip que tens na mão da pista
de áudio selecionada, como a sua gravação; a folha indica-o: **TO 13 · A1**.
O clip assume a duração do loop em compassos inteiros, e o loop continua a
tocar. Um loop não pode ser enviado com commit enquanto grava ou faz
overdub. **SHIFT** + **−** (Undo) repõe o clip como estava. Ver
[Looper](looper.md).

## Editar a gravação

**B1** (**CLIP**) edita a gravação do clip que tens na mão. A gravação toca
sempre desde o início do seu clip; **START** e **END** definem que parte da
gravação toca. Roda o codificador para passos finos.

![CLIP](../../images/screens/stageaudioclip.png)

| Página | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **CLIP** | **START** | **END** | **LEVEL** (−60 a +12 dB) |
| **FADES** (**B1** outra vez) | **FADE IN** | **FADE OUT** | **REVERSE** |
| **WARP** (**B1** uma terceira vez) | **WARP**: Off, Stretch ou Repitch | **BPM** | **SEMI** (**SHIFT**: **FINE**) |

**B3** abre **FX**, como nas outras pistas: **−** / **+** percorrem os
efeitos, carregar no codificador edita um, **MUTE** liga-o ou desliga-o e
**ERASE** remove-o (ver [Pistas de instrumento e MIDI](instrument-and-midi-tracks.md)). O nível, o pan e os sends da pista estão no
[mixer](mixer-and-effects.md#o-mixer).

## Clips e a Song

Uma gravação pertence ao seu clip. Copia o clip, ou a pista inteira, e a
gravação vai com ele. Na Song, coloca o clip na faixa da pista como qualquer
outro clip: cada clip mostra a onda da gravação e toca-a de cada vez que o
clip começa.

![Gravações na Song](../../images/screens/songaudio.png)

## Warp

Uma gravação toca à velocidade a que foi gravada. Para ela seguir o tempo,
liga **WARP** (**B1** três vezes, **K1**), como o Warp na MPC:

- **Stretch** toca-a mais depressa ou mais devagar e mantém a sua altura.
  **SEMI** e **FINE** mudam a altura sem mudar a duração.
- **Repitch** toca-a mais depressa ou mais devagar, e a altura muda com
  isso.

**BPM** é o tempo a que a gravação foi feita. O Perfect'OS define-o quando
gravas; muda-o se a gravação foi tocada a outro tempo.

![WARP](../../images/screens/stageaudiowarp.png)

## Ficheiros

Cada gravação é um ficheiro WAV de 24 bits à taxa de amostragem a que o
Perfect'OS funciona, chamado `Take 001.wav`, `Take 002.wav` e assim por
diante, em `<project> Audio` junto ao projeto. Um ficheiro `.peaks` junto a
cada gravação guarda a sua visão geral para o ecrã. **Save As** copia a
pasta com o projeto.

Quando um projeto abre, os ficheiros de gravação que nenhum clip toca já
(gravações que anulaste ou sobre as quais gravaste) são apagados.

Quando [exportas para a MPC 3](song.md#export), cada pista de áudio passa a
ser uma pista Audio da MPC 3, e a gravação de cada clip uma região de áudio
na sua cena.

Quando abres um projeto da MPC 3, cada uma das suas pistas Audio passa a ser
uma pista de áudio: a região no início de cada cena passa a ser a gravação
desse clip, com o seu nível, fades, warp e afinação. Um clip toca uma
gravação desde o início, por isso as outras regiões ficam de fora (a nota
depois de abrir di-lo). Até guardares o projeto, as gravações esperam numa
pasta oculta junto aos projetos; o primeiro guardar copia-as
para a pasta Audio do próprio projeto.

---

Anterior: [Pistas de instrumento e MIDI](instrument-and-midi-tracks.md) · [Índice](../GUIDE.md) · Seguinte: [Sequenciação](sequencing.md)
