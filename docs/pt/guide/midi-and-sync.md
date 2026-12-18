# MIDI e sincronização

Anterior: [Mixer e efeitos](mixer-and-effects.md) · [Índice](../GUIDE.md) · Seguinte: [Projetos e ficheiros](projects-and-files.md)

Prime **SHIFT** + **Pad 8** e depois abre **MIDI**. Roda o codificador até uma
linha. **K1** define-a: o seu cartão (**VALUE**) mostra o valor da linha. **−** / **+**
avançam-no um valor de cada vez. O **MIDI panic** faz-se com **Push**. **Push** numa
linha Remote CC aprende-a: move um controlo no controlador, e a linha fica com o seu
CC e **Remote channel** com o seu canal. **B1** volta atrás. O cabeçalho acende **IN**
e **OUT** quando passa MIDI.

![MIDI Config](../../images/screens/midiconfig.png)

| Linha | Definição |
| --- | --- |
| MIDI port | External (as fichas MIDI) ou USB |
| MIDI in channel | All ou 1–16. As notas neste canal tocam a pista escolhida. |
| MIDI out channel | O canal para pads e clips |
| Track channel | Off ou 1–16: o canal próprio da pista escolhida. Toca essa pista seja qual for a pista escolhida, e as notas da pista saem por ele. |
| Track MIDI in | Onde o canal próprio da pista é ouvido: Any, External ou USB |
| Pad MIDI in | On ou off: se as notas e a pressão recebidas tocam as pistas |
| Scale on white keys | On ou off. Numa pista Scale ou Chords, as teclas brancas tocam a escala com a fundamental em C4, e as teclas pretas não tocam nada. Vê [Tocar a escala nas teclas brancas](#tocar-a-escala-nas-teclas-brancas). |
| Pad MIDI out | Never, Always ou Empty (só os pads e as pistas sem som próprio enviam notas) |
| MIDI sync in / out | Off, MIDI Clock ou MTC |
| MIDI thru | On ou off |
| Receive program change | Off, Scene ou Plug-in. Scene: uma mudança de programa lança essa cena, como um pad em Scenes. Plug-in: carrega esse preset no plug-in da pista que toca. Vê o [Exemplo 5](#exemplo-5-mudar-presets-de-plug-ins-a-partir-de-um-controlador). |
| Send program change | On ou off. On: quando escolhes um preset numa pista de plug-in, sai como uma mudança de programa. Vê [Enviar mudanças de programa](#enviar-mudanças-de-programa). |
| Remote channel | Off ou 1–16: o canal dos Remote CCs |
| Remote track CC | Escolhe uma pista. O valor 0 é a pista 1. CC predefinido 102. |
| Remote clip CC | Lança um clip na pista escolhida. O valor 0 é A1. CC predefinido 103. |
| Remote scene CC | Lança uma cena. O valor 0 é a primeira cena. CC predefinido 104. |
| Remote play CC | Off ou um CC: um toque toca, e pára durante a reprodução. Vê o [Exemplo 7](#exemplo-7-começar-e-parar-com-um-pedal). |
| Remote record CC | Off ou um CC: um toque faz o que **SEQ RECORD** faz |
| Remote loop record CC | Off ou um CC: um toque grava, fecha, faz overdub ou toca o loop em uso, como o seu pad de cima em **LOOPER**. Com o Looper desligado, o primeiro toque liga-o. Vê o [Exemplo 8](#exemplo-8-trabalhar-o-looper-com-pedais). |
| Remote loop play CC | Off ou um CC: um toque toca ou pára o loop em uso no limite seguinte |
| Remote loop undo CC | Off ou um CC: um toque anula o último overdub, e o toque seguinte traz-o de volta |
| Remote next loop CC | Off ou um CC: um toque passa para o loop em uso seguinte, de L1 a L4 e outra vez |
| Remote preset CC | Off ou um CC: um botão rotativo que avança pelos presets da pista escolhida. Vê o [Exemplo 6](#exemplo-6-avançar-presets-com-um-botão-rotativo). |
| Remote preset knob | Como esse botão envia: Absolute, Binary offset, 2's complement, Signed bit ou Signed bit 2 |
| CV/sync out | On ou off: pulsos de relógio na saída de sync. **CV/sync base** (1–8) e **CV/sync division** (1–24) definem quantos por semínima. |
| MIDI panic | Push: termina todas as notas em todos os canais e portas |

As linhas de takeover estão em Settings, **KNOBS**, e **Reset factory settings** em
Settings, **SYSTEM**.

- **MIDI in**: notas, pressão, CC 1 (roda de modulação), a roda de pitch, o pedal de
  sustain e outros CCs, e All Notes Off, em todas as páginas e em todos os tipos de
  pista. Um kit toca a nota 36 como o pad A01. As notas gravam-se com **SEQ RECORD**.
  - A roda de pitch dobra as pistas de plug-in e os kits (2 semitons para cada lado
    num kit). A roda de modulação e a roda de pitch gravam-se como lanes de Motion na
    pista escolhida, e a pressão também numa pista de plug-in ou MIDI.
  - O pedal de sustain (CC 64) mantém as notas de um kit. As pistas de plug-in
    recebem cada CC à medida que chega. As pistas MIDI enviam CCs e mudanças de
    programa pela sua própria porta e canal. Com **Receive program change** em
    **Scene**, as mudanças de programa que lançam cenas não são reenviadas.
  - Cada pista pode ter o seu próprio controlador. Escolhe a pista (**PAD BANK** +
    pad), define **Track channel**, depois **Track MIDI in**. A pista escolhida, a
    sincronização, o Thru e as mudanças de programa para cenas escutam em **MIDI
    port**; o canal próprio de uma pista usa o seu Track MIDI in. O Seq Record grava
    de uma só vez todas as pistas que um canal toca.
  - Os Remote CCs ouvem-se de qualquer porta e não são passados às pistas. Um valor
    além da última pista, clip ou cena não faz nada.
  - Em **Step Edit** e **Roll**, as teclas escrevem notas como os pads (no Roll com
    **SEQ RECORD** armado). O Step Edit escreve no cursor e avança quando todas as
    teclas são largadas. Com um passo mantido nos pads do Step Edit, as teclas
    tocadas vão para esse passo.
- **MIDI clock in**: Start, Continue, Stop, Song Position e tempo. O cabeçalho mostra
  **EXT CLOCK**. O Continue segue a partir do Song Position, contado à velocidade da
  pista escolhida (vê [Velocidade da pista](tracks.md#velocidade-da-pista)), como
  **SHIFT** + **PLAY** o conta. Enquanto o relógio chega, define o tempo: rodar o
  tempo ou tocar em **TAP TEMPO** mostra um cadeado e **MIDI SYNC**. Põe **MIDI sync
  in** em **Off** para definir o tempo na MPC.
- **MTC in** (24, 25, 29,97 drop-frame e 30 fps): o Perfect'OS segue o timecode: a
  música na Song, senão os clips. O cabeçalho mostra **EXT MTC**. Um cue com a
  reprodução parada move o cursor de reprodução para lá, contado da mesma maneira.
- **MIDI out**: pads, clips, o arpejador, o relógio MIDI (com Start, Continue, Stop e
  Song Position), o MTC e o relógio CV. O que tocas (pads, teclas, MIDI in, o fader,
  botões) sai de imediato. Os clips, o arpejador e os relógios saem à medida que o
  seu som é ouvido, para que o equipamento externo toque a tempo com as próprias
  pistas do Perfect'OS.
  - Uma pista com [MIDI FX](instrument-and-midi-tracks.md#midi-fx) envia o resultado
    da sua cadeia. As notas que tocas nela saem até 3 ms mais tarde.

## Usar um controlador MIDI

Os exemplos usam um Arturia MiniLab 3: 25 teclas, 8 pads em dois bancos, uma faixa de
pitch, uma faixa de modulação, 8 codificadores, 4 faders e uma entrada de pedal de
sustain. Qualquer controlador que envie notas e CCs funciona da mesma maneira.

O que o MiniLab 3 envia de origem. Os números de Shift e de pads nesta secção são os
botões do próprio MiniLab 3, não os da MPC.

| Controlo | Envia |
| --- | --- |
| Teclas | Notas no canal 1. Para mudar o canal, mantém o Shift do MiniLab 3 premido e prime uma tecla: o primeiro F é o canal 1, cada tecla acima é mais um, até ao canal 16. |
| Pads, banco A | Notas 36–43 no canal 10 |
| Pads, banco B (Shift do MiniLab 3 + pad 2) | Notas 44–51 no canal 10 |
| Faixa de pitch | Pitch bend |
| Faixa de modulação | CC 1 |
| Entrada de pedal | O CC do pedal (CC 64 para um pedal de sustain) |

### Ligá-lo

A porta USB-C da MPC é para um computador; um controlador não se pode ligar a ela.

- **Ficha MIDI In**: liga o MIDI Out de 5 pinos do MiniLab 3 à ficha MIDI In da MPC
  com um adaptador MIDI de 5 pinos para 3,5 mm. Alimenta o MiniLab 3 com um
  adaptador de alimentação USB. Põe **MIDI port** em **External**.
- **Através de um computador**: liga o MiniLab 3 e a MPC ao computador. Encaminha o
  MiniLab 3 para a porta MIDI da MPC na tua DAW ou app MIDI. Põe **MIDI port** em
  **USB**.

### Exemplo 1: tocar a pista escolhida

1. Põe **MIDI in channel** em **All**.
2. Escolhe uma pista e toca as teclas. Dobra com a faixa de pitch, usa a faixa de
   modulação, mantém notas com o pedal de sustain.
3. Prime **SEQ RECORD** e **PLAY** para gravar. A faixa de pitch e a faixa de
   modulação gravam-se como lanes de Motion.

No **Step Edit**, cada tecla escreve uma nota no cursor. No **Roll**, pára e prime
**SEQ RECORD**: uma tecla escreve então no cursor. Com **SEQ RECORD** desligado, as
teclas só tocam.

#### Tocar a escala nas teclas brancas

1. Mantém **SAMPLE** premido numa pista de instrumento para ver **Keys**. Define a
   fundamental com **K1**, a escala com **K2** e a disposição em **Scale** ou
   **Chords** com **K3**.
2. Em **MIDI Config**, põe **Scale on white keys** em **On**.
3. Toca as teclas brancas. C4 toca a fundamental, D4 a segunda nota da escala, e
   assim por diante. As teclas pretas não tocam nada.

Numa escala de sete notas, todos os C tocam a fundamental. Uma escala com menos ou
mais notas, como a Minor pent, continua pelas teclas brancas acima, uma nota por
tecla. Com a escala Chromatic, cada tecla toca como está. Os kits, e as pistas na
disposição Chromatic, Drums ou Prog, não são alterados.

### Exemplo 2: teclas numa pista de sintetizador, pads num kit

Os pads enviam as notas 36–51 no canal 10, e um kit toca a nota 36 como o pad A01. O
banco A toca A01–A08 e o banco B toca A09–A16.

1. Escolhe a pista do kit. Põe **Track channel** em **10**.
2. Escolhe a pista de sintetizador ou de plug-in. Põe **Track channel** em **1**.
3. Toca os pads e as teclas. As duas pistas tocam, seja qual for a pista escolhida.
4. Prime **SEQ RECORD** e **PLAY**. O Perfect'OS grava as duas pistas de uma só vez.

### Exemplo 3: dois controladores numa só ficha MIDI In

A MPC tem uma ficha MIDI In. Para tocar dois controladores, junta-os com uma caixa
de merge MIDI e liga a sua saída à ficha MIDI In. O Perfect'OS distingue os
controladores pelo canal, por isso cada um precisa do seu canal.

Isto continua o Exemplo 2: o MiniLab 3 toca um sintetizador (teclas, canal 1) e um kit
(pads, canal 10). Um segundo teclado toca uma pista de baixo.

1. Põe o segundo teclado no canal 2.
2. Escolhe a pista de baixo. Põe **Track channel** em **2**.
3. Toca os dois controladores. As teclas, os pads e o segundo teclado tocam cada um a
   sua pista, seja qual for a pista escolhida, e **SEQ RECORD** grava as três pistas.

**Track MIDI in** distingue a ficha MIDI In de um computador no USB-C: uma pista
definida em **External** não ouve as notas do computador no seu canal, e uma
definida em **USB** não ouve a ficha. A pista escolhida, a sincronização, o Thru e as
mudanças de programa para cenas escutam só em **MIDI port**.

### Exemplo 4: mudar pistas, clips e cenas a partir do MiniLab 3

Cria um programa User no MIDI Control Center da Arturia e envia-o para o MiniLab 3.
Para o escolher, mantém o Shift do MiniLab 3 premido e prime o seu pad 3: cada toque
percorre, no ecrã do MiniLab 3, os programas Arturia, DAW e User. Os nomes das opções
podem diferir entre versões do MIDI Control Center.

| Controlo do MiniLab 3 | Define-o para enviar | No Perfect'OS |
| --- | --- | --- |
| Fader 1 | CC 102, canal 16, alcance 0–15 | Escolhe as pistas 1–16 |
| Pads 1–8, banco A | CC 103, canal 16, valores 0–7 | Lança os clips A1–A8 na pista escolhida |
| Pads 1–8, banco B | CC 104, canal 16, valores 0–7 | Lança as cenas 1–8 |

1. No Perfect'OS, põe **Remote channel** em **16**. **Remote track CC**, **Remote clip
   CC** e **Remote scene CC** já são 102, 103 e 104.
2. Move o fader 1 para escolheres uma pista. Prime um pad do banco A para lançar o clip
   dessa pista, ou um pad do banco B para lançar uma cena. Ambos começam como diz
   Settings > **SEQ** > **Launch** (de imediato quando parado).

Usa para o Remote um canal em que nenhuma pista toque. Os Remote CCs não chegam às
pistas. Com **Receive program change** ligado, um pad definido para enviar Program
Change lança essa cena.

### Exemplo 5: mudar presets de plug-ins a partir de um controlador

Põe **Receive program change** em **Plug-in**. Uma mudança de programa carrega então um
preset no plug-in da pista que toca, como faria uma nota no mesmo canal: a pista com
esse **Track channel**, senão a pista escolhida. Isto funciona para plug-ins VST3,
VST2, CLAP, LV2 e MPC, também para plug-ins que ignoram as mudanças de programa MIDI.

| Mensagem | Carrega |
| --- | --- |
| Program 1 (enviado como 0) | O primeiro preset |
| Program 2–128 | Os presets a seguir, pela ordem em que o codificador passa por eles em **PRESETS** |
| Bank Select CC 32 = 1, depois program 1 | O preset 129 |
| Bank Select CC 0 = 1, CC 32 = 0, depois program 1 | O preset 16385 |

1. Escolhe a pista de plug-in.
2. No controlador, envia o programa 5. O ecrã mostra **Program 5** e o nome do quinto
   preset.
3. Prime **SHIFT** + **B2** (**PRESETS**) para ver o preset na lista.

O banco fica definido nesse canal até ao Bank Select seguinte. Um programa além do
último preset mostra **No preset** e não altera nada. O plug-in de uma pista congelada
mantém o seu preset.

As mudanças de programa que chegam depressa, de um botão **PROG +** mantido premido ou
de um botão rotativo que envia uma por passo, não se acumulam em fila. O preset em
carregamento termina, e depois carrega o último enviado. Uma só mudança de programa
carrega de imediato.

### Exemplo 6: avançar presets com um botão rotativo

Aprende um botão rotativo do controlador como **Remote preset CC**. Rodá-lo para a
direita carrega o preset seguinte da pista escolhida, para a esquerda o anterior, em
qualquer página.

1. Abre **MIDI** (**SHIFT** + **Pad 8**). Roda o codificador até **Remote preset CC**.
2. Prime **Push**. A linha mostra **Learning**.
3. Roda o botão devagar para a direita, depois larga-o. O ecrã mostra o CC, o canal e
   como o botão envia. **Remote channel** fica definido no canal do botão. As rotações
   que continuam depois disso não fazem nada até o botão ter descansado um momento.
4. Escolhe uma pista de plug-in e roda o botão. O ecrã mostra o nome de cada preset. O
   preset carrega quando o botão pára.

| Pista | O botão avança |
| --- | --- |
| Plug-in | Os seus presets, como o codificador em **PRESETS** |
| MIDI | **PROGRAM** 1–128, enviado de imediato |

Se o botão avança para o lado errado ou salta, põe **Remote preset knob** como o
controlador envia:

| Remote preset knob | O controlador envia | Por exemplo |
| --- | --- | --- |
| Absolute | A sua posição, 0–127 | Um botão com batentes. Pára de avançar nos extremos. |
| Binary offset | 65 um passo à direita, 63 um passo à esquerda | Codificadores do MiniLab 3 em Relative1, botões do SMK-37 em modo DAW REL |
| 2's complement | 1 um passo à direita, 127 um passo à esquerda | Codificadores do MiniLab 3 em Relative2 |
| Signed bit | 1 um passo à direita, 65 um passo à esquerda | |
| Signed bit 2 | 65 um passo à direita, 1 um passo à esquerda | |

Usa um codificador sem fim num modo relativo: continua a avançar nos dois sentidos.
**Push** outra vez na linha pára a aprendizagem. A aprendizagem também pára passados
10 segundos, ou quando sais de **MIDI**.

### Exemplo 7: começar e parar com um pedal

Aprende um pedal (um footswitch num teclado ou controlador MIDI que envie um CC) como
**Remote play CC**. Cada toque começa então a reprodução, e o toque seguinte pára-a,
enquanto as tuas mãos ficam nas teclas.

1. Abre **MIDI** (**SHIFT** + **Pad 8**). Roda o codificador até **Remote play CC**.
2. Prime **Push**. A linha mostra **Learning**.
3. Prime o pedal. O ecrã mostra o CC e o canal. **Remote channel** fica definido no
   canal do pedal.
4. Prime o pedal para tocar. Prime-o outra vez para parar.

Aprende um segundo pedal ou botão como **Remote record CC** da mesma maneira. Um toque
arma a gravação, grava, ou pára a gravação, como faz **SEQ RECORD**.

Um toque é um valor de 64 ou mais. A libertação do pedal (um valor abaixo de 64 ) não
faz nada. Um pedal definido em latch envia 127 num toque e 0 no seguinte, por isso atua
de dois em dois toques: define-o como momentâneo. Os Remote CCs não chegam às pistas,
por isso usa um pedal que não seja o pedal de sustain, ou outro canal.

### Exemplo 8: trabalhar o Looper com pedais

1. Abre **MIDI** (**SHIFT** + **Pad 8**). Roda o codificador até **Remote loop record CC**.
2. Prime **Push** e depois prime o pedal. A linha mostra o seu CC.
3. Faz o mesmo para **Remote loop play CC**, **Remote loop undo CC** e **Remote next loop
   CC**, se tiveres mais pedais. Todos têm de enviar no mesmo canal.
4. Prime o pedal de gravação. Se o Looper estiver desligado, isto liga-o; prime outra
   vez para gravar. Os toques seguintes fecham o loop, fazem overdub e tocam.

Um loop espera pelo **PLAY** enquanto a reprodução está parada, como a partir dos pads,
por isso começa primeiro a reprodução, ou aprende também o **Remote play CC**.

Os pedais funcionam em todas as páginas, no último loop usado (L1 no início). Nenhum
pedal limpa um loop: mantém premido o seu pad de baixo em **LOOPER** para isso. Um CC
faz uma só função: uma linha que o aprende tira-o à linha que o tinha.

### Enviar mudanças de programa

Põe **Send program change** em **On**. Quando escolhes um preset numa pista de plug-in,
o Perfect'OS envia-o a partir de **MIDI port** no canal da pista: o seu **Track
channel**, senão **MIDI out channel**. Um controlador com ecrã ou um segundo
instrumento nesse canal pode então segui-lo.

| Enviado | Valor |
| --- | --- |
| Bank Select MSB (CC 0) | O banco ÷ 128 |
| Bank Select LSB (CC 32) | O resto do banco ÷ 128 |
| Program change | O lugar do preset no banco, 1–128 |

Os números são os mesmos que em **Receive program change**: o preset 1 é o banco 0,
programa 1, e o preset 129 é o banco 1 (CC 32 = 1), programa 1. Rodar o codificador em
**PRESETS** ou o botão de presets envia só o preset em que páras. Uma mudança de
programa que chegou por MIDI não é reenviada.

---

Anterior: [Mixer e efeitos](mixer-and-effects.md) · [Índice](../GUIDE.md) · Seguinte: [Projetos e ficheiros](projects-and-files.md)
