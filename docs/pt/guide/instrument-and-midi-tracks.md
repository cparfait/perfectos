# Pistas de instrumento e MIDI

Anterior: [Plug-ins](plug-ins.md) · [Índice](../GUIDE.md) · Seguinte: [Pistas de áudio](audio-tracks.md)

## Stage numa pista de plug-in

| Tecla | Páginas |
| --- | --- |
| **B1** | **PANEL** (um plug-in que desenha o seu próprio ecrã), **PRESETS** (ou **PLUG-IN**), **EDIT** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

Numa página de **B1**, mantém **SHIFT** premido para as teclas próprias do plug-in:

| Tecla | Com **SHIFT** |
| --- | --- |
| **B1** | **PLUG-INS**: o seletor de plug-ins |
| **B2** | **PRESETS**: a lista inteira de presets |
| **B3** | **TRANSPORT**: se o plug-in ouve o Play e o Stop |

**PRESETS**: os presets do plug-in. O nome do que está a tocar aparece grande,
com os anteriores e seguintes nos cantos. Roda o codificador para carregar o
seguinte; carrega quando páras de rodar. Prime o codificador para ver a lista
inteira. Um plug-in sem presets mostra **PLUG-IN** em vez disso: o seu nome, o
seu formato e quanto de cada bloco de áudio usa.

**K1**–**K3** são os mesmos três botões rotativos em todos os plug-ins, aplicados
ao que ele toca:

- **K1** (**FILTER**): à esquerda do meio um passa-baixo, à direita um passa-alto,
  desligado no meio.
- **K2** (**ECHO**): quanto vai para um eco de colcheia pontuada ao tempo.
- **K3** (**SPACE**): quanto vai para um reverb.

As repetições do eco e a cauda do reverb continuam a soar quando voltas a rodar o
botão para trás. Os botões são guardados com a pista e gravam-se como Motion.
**ERASE** + botão rotativo repõe um em desligado.

![PRESETS](../../images/screens/stagepluginpresets.png)

**PANEL**: a página própria do plug-in, quando ele desenha uma (vê
[O ecrã próprio de um plug-in](plug-ins.md#o-ecrã-próprio-de-um-plug-in)). É a primeira
página sob **B1**; um plug-in sem ela começa em **PRESETS**.

**EDIT**: todos os parâmetros do plug-in. Roda o codificador ou prime **−** / **+**
para te moveres por eles. Escolher um plug-in abre esta página, ou **PANEL** assim
que o plug-in está aberto, quando desenha o seu próprio ecrã.

O nível, o pan e os envios da pista estão no [mixer](mixer-and-effects.md#o-mixer).

**ARP**: **K1** modo (Up, Down, Up-down, Random, Order), **K2** taxa (1/4 a 1/64T),
**K3** oitavas (1–4). **SHIFT** + **K1** gate, **SHIFT** + **K2** liga ou desliga o
arpejador, **SHIFT** + **K3** hold. O arpejador é independente do **NOTE REPEAT**:
o Note Repeat toca em cada passo todos os pads mantidos premidos em conjunto. A
luz da tecla da página está acesa enquanto o arpejador está ligado.

![ARP](../../images/screens/stagearp.png)

**CHORD**: um pad toca um acorde da escala. **K1** tipo (Triad, Dia 7, Sus2, Sus4,
Power, Dia 9), **K2** voicing (Close, Open, Drop 2, Spread), **K3** inversão.
**SHIFT** + **K1** liga ou desliga os acordes. **SHIFT** + **K3** hold. A luz da
tecla da página está acesa enquanto os acordes estão ligados.

![CHORD](../../images/screens/stagechord.png)

### MIDI FX

**MIDI FX** é a última página de **B2** numa pista de plug-in, keygroup ou MIDI.
Guarda uma cadeia de até quatro efeitos que alteram as notas da pista antes de
chegarem ao seu som ou à sua saída MIDI. As notas passam pelos efeitos da
esquerda para a direita, depois de **CHORD**, **ARP** e **NOTE REPEAT**. Os clips,
os pads e a entrada MIDI tocam todos através da cadeia. Um kit também tem a
página, com algumas diferenças (vê [MIDI FX em kits](#midi-fx-em-kits)).

Um efeito é um dos quatro integrados abaixo ou um plug-in (vê
[Plug-ins MIDI FX](plug-ins.md#plug-ins-midi-fx)).

A luz da tecla da página está acesa enquanto um efeito da cadeia está ligado.

1. Prime **B2** até aparecer **MIDI FX**.
2. Prime o codificador no **+**.
3. Roda o codificador até um efeito e prime **B3** (**ADD**) ou prime o
   codificador. **Plug-ins** abre a lista de plug-ins MIDI FX. **B1** (**BACK**)
   fecha a lista.
4. Define o efeito com **K1**–**K3**.

| Controlo | Ação |
| --- | --- |
| **K1**–**K3** | Os valores do efeito. **SHIFT**: a sua segunda fila. |
| **ERASE** + botão rotativo | O valor volta ao predefinido |
| **−** / **+** | O efeito anterior ou seguinte, e o **+** |
| Premir o codificador | A página completa do efeito. Prime outra vez ou prime **B2** para a fechar. |
| **SHIFT** + premir o codificador | A folha do efeito: **CHANGE**, **BYPASS**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE**. Um plug-in também tem **TRANSPORT**, e **PRESETS** quando tem alguns. |
| Toque em **MUTE** | Efeito desligado ou ligado |
| Toque em **ERASE** | Remove o efeito |
| **SHIFT** + **ERASE** | Copia o efeito, colocado a seguir a si próprio |

| Efeito | K1 | K2 | K3 | Com **SHIFT** |
| --- | --- | --- | --- | --- |
| **STRUM** | **TIME**: 0–120 ms entre notas | **DIR**: Up, Down ou Alternate | **TILT**: mudança de velocity da primeira nota à última, −100 a 100 % | Nenhum |
| **ECHO** | **TIME**: 1/32 a 1/1, com tercinas e pontuadas | **REPEATS**: 1–8 | **DECAY**: velocity perdida em cada repetição, 0–100 % | **K1** **PITCH**: −12 a +12 semitons em cada repetição. **K2** **GATE**: a repetição mais longa, 10–100 % de **TIME** |
| **SCALE** | **MODE**: Steps, Convert, Nearest, Up, Down ou Drop | **KEY**: Project ou C a B | **SCALE**: Project ou uma escala | **K1** **MOVE**: −14 a +14 graus ao longo da escala, depois de **MODE**. **K2** **HOME**: a tecla que toca a fundamental em **Steps** |
| **RANDOM** | **VELOCITY**: maior mudança para cima ou para baixo, 0–100 % | **CHANCE**: com que frequência uma nota toca, 0–100 % | **OCTAVE**: com que frequência uma nota muda de oitava, 0–100 % | **K1** **RANGE**: o máximo que se move, 1–3 oitavas para cima ou para baixo |

O **STRUM** toca as notas de um acorde uma a seguir à outra, por ordem de altura.
A primeira nota não é atrasada. Uma nota até 30 ms depois da primeira junta-se ao
acorde. **DIR** em **Alternate** muda de direção a cada acorde. Uma nota sozinha
conta como um acorde, por isso também inverte a direção.

![STRUM](../../images/screens/stagemidifxstrum.png)

O **ECHO** repete cada nota ao tempo. Cada repetição é tão longa como a nota, até
ao **GATE**. A imagem é a sua página completa.

![A página completa do ECHO](../../images/screens/stagemidifxechopage.png)

O **SCALE** toca a pista noutra tonalidade e escala. **KEY** e **SCALE** definem a
que ouves. **Project** é a tonalidade e a escala definidas em [Keys](#keys). A
imagem mostra que tecla toca que nota.

- **Steps**: cada tecla toca a nota seguinte da escala, também as teclas pretas.
  Usa-o quando os pads ou o teclado tocam as doze notas. Doze teclas cobrem mais
  do que uma oitava: com uma escala de sete notas, uma oitava nas teclas é uma
  oitava e cinco notas da escala. **HOME** é a tecla que toca a fundamental. As
  teclas longe de **HOME** ficam em silêncio, porque as suas notas passariam o
  alcance do MIDI. Num **SCALE** novo, o pad 1 toca a fundamental. Depois de
  mudares a oitava da pista com **−** / **+** ou a sua transposição, define
  **HOME** ou **MOVE** outra vez.
- **Convert**: para pads e clips que já estão na tonalidade e escala do projeto.
  Cada nota passa a ser o mesmo grau da nova tonalidade e escala: uma melodia em
  Dó maior toca em Dó menor. Lê as notas na tonalidade do projeto, por isso
  mantém a transposição da pista em 0. Duas teclas podem tocar a mesma nota
  quando uma não está na escala do projeto, ou quando as duas escalas não têm o
  mesmo número de notas.
- **Nearest**, **Up** e **Down** só movem as notas que não estão na escala, para
  uma que esteja. Duas teclas podem então tocar a mesma nota. **Nearest** desce
  quando duas estão à mesma distância. **Drop** deixa a nota de fora.

O **MOVE** move o resultado ao longo da escala: +2 é uma terceira acima numa
escala de sete notas. Um **SCALE** novo começa em **Steps** se a escala do projeto
for Chromatic, e em **Convert** nos outros casos. Na disposição Drums, o **SCALE**
não faz nada, e sozinho não acende a luz da tecla da página.

![SCALE em Steps](../../images/screens/stagemidifxscale.png)

![SCALE em Convert](../../images/screens/stagemidifxconvert.png)

O **RANDOM** altera cada nota de um acorde em separado.

![RANDOM](../../images/screens/stagemidifxrandom.png)

- Os MIDI FX nunca alteram um clip. Com os efeitos desligados ou removidos, a
  pista toca as notas do clip tal como estão.
- **SEQ RECORD** escreve as notas antes dos MIDI FX, com as do **ARP** e do **NOTE
  REPEAT**.
- As exportações MIDI file, Live Set e MPC escrevem as notas sem MIDI FX. As
  prints de uma pista de plug-in numa exportação Live Set ou MPC têm o som com
  MIDI FX.
- Uma pista congelada tem o som com MIDI FX. Mudar a cadeia pergunta primeiro
  **Unfreeze track N?** (vê [Congelar uma pista](tracks.md#congelar-uma-pista)).
- Numa pista com MIDI FX, uma nota que toques à mão sai por MIDI até 3 ms mais
  tarde.
- Enquanto um efeito está ligado, **STOP** também termina uma nota que seguras à
  mão, num kit um pad Note On.

### MIDI FX em kits

A página **MIDI FX** de um kit é a quinta em **B2**, depois de **CLOUD**. No Basic
vem logo a seguir a **PLAY**. Os seus efeitos são do kit inteiro, não de um pad.
Nesta página, **−** / **+** movem-se entre os efeitos e não mudam o banco.

![STRUM num kit, com um plug-in a seguir](../../images/screens/stagekitmidifx.png)

- Os pads A01 a F12 passam pelos efeitos. Os pads F13 a H16 tocam ao lado deles,
  sem alteração.
- O **STRUM** toca pads batidos em conjunto um a seguir ao outro, por ordem de pad:
  **DIR** em **Up** começa no pad mais baixo, **Down** no mais alto, e
  **Alternate** muda de direção de cada vez.
- O **ECHO** não tem **PITCH**, o **RANDOM** não tem **OCTAVE** nem **RANGE**, e o
  **SCALE** não está na lista. Num kit, outra nota é outro pad.
- Uma pancada mantém a sua altura, filtro e fatia, e o som que o seu passo tem. As
  repetições do **ECHO** também os têm.
- Um pad One Shot que faz loop pára na pancada seguinte, por isso cada repetição
  do **ECHO** desliga-o ou liga-o.
- Um plug-in toca os pads A01 a F12 com as notas 36 a 127: 36 é A01, 52 é B01. As
  suas próprias notas tocam os pads tal como estão definidos. Uma pancada que ele
  reenvia com a mesma nota e ao mesmo tempo mantém a sua altura, filtro, fatia e
  som do passo; uma que ele atrasa toca o pad como está definido.
- As notas do próprio plug-in estão na mistura final e nos stems da música. Não
  estão nas exportações MIDI file, Live Set e MPC.
- Uma pista que se torna um kit perde os seus MIDI FX, por exemplo uma pista
  keygroup onde carregas um kit MPC.

![RANDOM num kit](../../images/screens/stagekitmidifxrandom.png)

Limites enquanto os MIDI FX de um kit estão ligados:

- Quando dois pads de um mesmo grupo de mute tocam no mesmo passo e um deles passa
  de F12, ouves o que vai até F12.
- Enquanto um plug-in da cadeia está ligado e envia notas, um pad Note On segura
  uma altura de cada vez. Em **16 LEVELS**, uma segunda altura termina a primeira.
- Um plug-in que não termina uma nota deixa um pad Note On a soar. Prime **STOP**,
  dá mute à pista ou faz bypass ao plug-in para a terminar.
- Enquanto um plug-in com latência está ligado, os pads F13 a H16 soam mais cedo
  do que os outros.

### FX

**FX**: a cadeia de efeitos da pista. **K1**–**K3** definem o efeito à vista;
mantém **SHIFT** premido para a sua segunda fila. **−** / **+** movem para o
efeito antes ou depois dele e para o **+**. Prime o codificador num efeito para o
editar na página da cadeia da pista (todas as filas, e o ecrã próprio de um
plug-in); **SAMPLE** volta ao Stage. Prime-o no **+** para abrir o seletor de
efeitos: depois de acrescentares um efeito, ou de premires **B1** (**BACK**),
voltas ao Stage. Toca em **MUTE** para desligar ou ligar o efeito e em **ERASE**
para o remover; **SHIFT** + **ERASE** copia-o. Estas são as teclas FX do mixer
(vê [FX](mixer-and-effects.md#fx)).

## Pistas keygroup

Uma pista keygroup toca um instrumento ao longo dos seus pads e teclas: um SFZ, um
programa keygroup da MPC, um EXS, um preset DecentSampler, um preset SoundFont, ou
um único sample. Os seus pads tocam notas, como numa pista de plug-in.

Para criar uma: escolhe uma pista vazia, roda até **Keygroup** e prime o
codificador. Escolhe o instrumento ou o sample no navegador. **SAMPLE SELECT** na
pista abre outra vez o navegador para o mudares. **B2** (**PREVIEW**) toca cada
sample, programa ou instrumento quando chegas a ele, como num kit. O fader define
o nível da pré-escuta. O Perfect'OS guarda ambos quando reinicias.

| Tecla | Páginas |
| --- | --- |
| **B1** | **TRIM** (**ZONES** num instrumento), **TUNE**, **AMP ENV**, **FILTER**, **FILT ENV** |
| **B2** | **PLAY**, **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

![ZONES numa pista keygroup](../../images/screens/keygroupzones.png)

O **TUNE** move todas as notas. **AMP ENV** e **FILT ENV** têm a fila **SHIFT** de
um pad de kit: **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay a partir do
início ou do fim, **SHIFT** + **K3** o release (o decay no modo Note On).

O fader começa no volume do som e pode receber pitch bend. A roda de pitch e o
pedal de sustain de um teclado MIDI também o tocam.

Numa exportação MPC 3, uma pista keygroup é uma pista keygroup da MPC, e as pistas
keygroup de um projeto MPC 3 abrem como pistas keygroup.

### A nota de um sample único

Quando um sample é carregado ou gravado, o Perfect'OS encontra a nota que ele
contém: uma nota de baixo, uma nota cantada, uma nota de sintetizador, ou a
fundamental de um stab de acorde. Uma pista keygroup com esse único sample toca-o
na sua própria altura na tecla dessa nota, entre G3 e F#4. Os pads e um teclado
MIDI tocam então as notas que nomeiam.

1. Cria uma pista keygroup e carrega uma nota de baixo tocada em E.
2. Toca E4 nos pads ou num teclado MIDI. O sample toca como foi gravado.
3. Toca D4. O sample toca um tom abaixo.

- Uma bateria, uma frase, um ruído ou uma altura deslizante não tem nota. Toca na
  sua própria altura em C4 (nota 60).
- Um instrumento (SFZ, programa, EXS, DecentSampler, SoundFont) mantém as notas
  definidas no seu ficheiro.
- Os samples em projetos guardados com versões mais antigas tocam em C4, como
  antes.
- O **TUNE** move o sample a partir daí.
- Uma exportação MPC 3 toca o sample a partir da mesma nota.

### Auto sample de um plug-in

O Auto sample toca uma pista de plug-in uma tecla de cada vez e grava cada nota. O
resultado é um programa keygroup da MPC numa pista keygroup nova, que quase não usa
CPU e abre na MPC One, Live, Key, X, Force e MPC Beats.

1. Escolhe a pista de plug-in e define o som que queres.
2. Prime **SHIFT** + **Pad 11** (Resample). **SHIFT** + **Pad 11** outra vez fecha a
   folha.
3. Espera pela verificação (**CHECKING**, uns segundos). Toca algumas notas e
   descobre o que o plug-in é. Enquanto o plug-in ainda está a abrir, a folha
   mostra **OPENING** e começa a verificação quando ele está pronto; **WAITING**
   quer dizer que há uma print em curso.
4. Define os cartões. **B2** (ou o codificador) mostra a fila seguinte.
5. Prime **B3 SAMPLE** (ou prime o codificador). Para pôr cada nota num pad de um
   kit, mantém **SHIFT** premido: **B3** diz **TO PADS** (vê
   [Auto sample para os pads](#auto-sample-para-os-pads)).

| Fila | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **KEYS** | **LOW**: nota mais grave | **HIGH**: nota mais aguda | **STEP**: semitons entre notas, 1–24 |
| **NOTE** | **LAYERS**: camadas de velocity, Auto ou 1–8 | **HOLD**: quanto tempo cada tecla é mantida (até 20 s), ou Auto | **TAIL**: o release mais longo medido |
| **SOUND** | **TAP**: Pre FX ou Post FX | **LOOP**: Auto, On ou Off | **LEVEL**: como tocado, ou o mais alto a −1 dB |

![A folha AUTO SAMPLE](../../images/screens/autosample.png)

Sob as teclas, a folha mostra quantos samples cria, as teclas, mais ou menos
quanto demora o sampling (**TIME**, depois de a verificação ter tocado o plug-in)
e o máximo que ocupa no cartão (**CARD**).

Os pads tocam o plug-in para que possas experimentar o som primeiro; **−** / **+**
movem a oitava deles. Enquanto faz sampling, as marcas sobre as teclas acendem-se
à medida que cada nota fica pronta, e a nota que está a ser gravada é desenhada
enquanto toca: a parte mantida, depois o release. **B1 CANCEL** pára-o e apaga o
que foi feito.

Quando termina, o programa está em **PerfectOS/Samples/Keygroups/<name>/**:

- **<name>.xty**: o ficheiro de pista para a MPC 3. O navegador do Perfect'OS
  mostra este.
- **<name>_[TrackData]**: os samples, e **<name>.xpm**, o programa para uma MPC na
  versão 2 e o MPC Beats. Para o usar lá, copia a pasta **<name>** inteira e
  carrega o .xpm a partir de dentro de **<name>_[TrackData]**. Um .xpm guarda 4
  camadas de velocity por keygroup. Com mais, cada uma das suas 4 toca as
  velocities de duas (8 camadas: as camadas 2, 4, 6 e 8). O .xty e a pista
  keygroup no Perfect'OS têm-nas todas.

A primeira pista vazia torna-se uma pista keygroup com os clips da pista de
plug-in, os clips da Song, a mistura e o pitch bend. Com **TAP** em Pre FX, recebe
também os efeitos da pista de plug-in (não os plug-ins de efeito); em Post FX, os
efeitos estão nos samples. A pista de plug-in fica como estava. **SHIFT** + **−**
anula a pista nova; os ficheiros ficam no cartão.

A verificação define isto por ti; a etiqueta da folha mostra o tipo:

| Encontrado | O que o Auto sample faz |
| --- | --- |
| **KEYS** | Faz sampling a cada **STEP** teclas, como definido. |
| **MONO** | O programa toca uma nota de cada vez e desliza como o plug-in (**GLIDE** mostra o tempo). **Mono, legato**: uma tecla premida enquanto outra é mantida continua a nota. **Mono, retrigger**: começa a nota de novo. |
| **SPLIT** | O plug-in tem dois sons lado a lado no teclado (um baixo sob um lead). Uma linha nas teclas mostra onde começa o de cima. Cada lado é verificado por si e recebe o seu próprio modo mono ou poli, hold, loops, release e resposta de velocity. |
| **DRUMS** | Faz sampling de cada tecla que produz som, um sample por tecla. **STEP** não é usado. Cada bateria toca inteira, por mais curto que seja o toque. |
| **VELOCITY** | Quantas camadas de velocity o som precisa: **Tone, 5 layers** onde o timbre muda com a velocity, **Accent at 101** onde dá um salto (começa aí uma camada), **Level only** onde só o nível muda (uma camada: a Velocity do keygroup segue-a). **LAYERS** em Auto usa essas, até 8. |
| **TAKES ×3** | Cada tecla é gravada três vezes e o programa toca-as à vez. |
| **LOOPS** | O som continua a soar enquanto uma tecla é mantida, por isso cada nota faz loop e continua a tocar enquanto seguras o pad. Com **LOOP** em Auto isto segue a verificação; põe-no em On ou Off para escolheres tu. |
| **HOLD Auto** | Um som estável é mantido 2 s. Um som que se move enquanto mantido (um LFO lento, osciladores desafinados) é mantido 8 s e recebe um loop longo, para que o seu movimento continue. Um som que se desvanece é mantido até se extinguir. |

Numa pista keygroup vinda de um programa **MONO**, uma tecla premida enquanto outra
é mantida faz o que o plug-in fazia: passa a nota para a nova tecla (legato), ou
começa a nota de novo (retrigger). Larga essa tecla enquanto a primeira ainda é
mantida e a nota volta para a primeira. Um passo **Slide** passa sempre a nota,
em qualquer pista keygroup. O glide é guardado no programa, por isso também
funciona numa MPC. As exportações MPC 3 definem **Mono Retrig** em conformidade.
Uma MPC na versão 2 não tem essa definição e começa sempre a nota de novo.

- Cada tecla cobre as notas até meio caminho da tecla seguinte com sampling.
- O **LOOP** encontra um loop na parte mantida de cada nota e faz-lhe crossfade,
  para que pads e órgãos sustenham. Os sons que se movem enquanto mantidos
  recebem um loop de vários segundos. Os sons que se desvanecem enquanto mantidos
  (pizzicatos, um 303) não fazem loop em Auto; põe **LOOP** em On para os manter.
- Quando largas uma tecla, a nota desvanece-se como a do plug-in: o Auto sample
  mede a rapidez com que o plug-in cai e quanto dele continua a soar (ecos,
  reverb), e define o release do programa em conformidade. Um som que continua a
  soar toca como dois keygroups sobre as mesmas teclas, um com o release curto e
  outro com o longo.
- **VEL**, na fila por cima dos cartões, mostra as 16 pancadas da verificação de
  uma tecla, de suave a forte, cada barra tão alta como o seu timbre. As camadas
  alternam entre cheias e ténues; as de um acento são âmbar. Cada camada é gravada
  na sua velocity máxima.
- **LEVEL** começa como tocado: a pista keygroup é tão alta como a pista de
  plug-in com as mesmas definições. A −1 dB, cada sample é subido pela mesma
  quantidade (o mais alto até −1 dB), para que as camadas de velocity mantenham o
  equilíbrio.
- O programa segue a velocity tanto quanto o plug-in seguia. Um plug-in que toca
  todas as notas ao mesmo nível dá um programa que faz o mesmo.
- Uma tecla em que o plug-in não produz som é deixada de fora.
- Um sample igual nos dois lados (um sintetizador mono) é guardado como WAV mono.
  Ocupa metade do espaço no cartão e na memória e soa igual.

Algumas coisas os samples não conseguem guardar, por isso o programa não as tem:

- O que a roda de modulação, o aftertouch e outros controladores fazem no
  plug-in.
- O movimento que segue o tempo (um arpejo, um LFO ou delay sincronizado). É
  gravado ao tempo a que foi feito o sampling.
- Mais do que um split. É encontrado um; um plug-in com três sons lado a lado fica
  com dois.
- Numa MPC, o lado mono de um split corta a sua última nota mas não desliza, e um
  programa toca como mono ou poli no seu todo. No Perfect'OS, cada lado toca como
  o plug-in tocava, a menos que o programa tenha mais de 4 camadas de velocity: a
  pista toca então o .xty, onde o lado mono também não desliza.

### Auto sample de um instrumento externo

O Auto sample também funciona numa pista MIDI. O Perfect'OS toca o instrumento por
MIDI e grava o seu som a partir de uma entrada. Isto corre em tempo real: cada
nota toca durante o seu hold e o seu release.

1. Liga o instrumento: MIDI a partir da MPC (a saída MIDI Out ou USB) e o seu áudio
   às entradas traseiras.
2. Escolhe a pista MIDI e toca nos pads para verificares que o instrumento
   responde.
3. Prime **SHIFT** + **Pad 11** (Resample).
4. Na fila **SOUND**, define **SOURCE** (**K1**) para a entrada em que o
   instrumento está: Rear, Rear L, Rear R, Mic ou USB. Começa em Rear.
5. Toca num pad e vê o medidor **IN**. Âmbar está perto de saturar: baixa o
   instrumento.
6. Define os outros cartões como para um plug-in e prime **B3 SAMPLE**.

![A folha AUTO SAMPLE numa pista MIDI](../../images/screens/autosamplemidi.png)

O Perfect'OS ouve primeiro a entrada uma vez sem nada a tocar, depois toca uma
nota curta para medir quanto tempo o instrumento demora a responder. A
verificação (**CHECKING**) segue-se, e o sampling começa logo a seguir sem ouvir a
entrada de novo. Cada sample começa onde o seu som começa.

- Não toques no instrumento enquanto faz sampling. Premir **PLAY** pára-o.
- **SOURCE** é a própria entrada de áudio da pista (a página **AUDIO** em Edit; vê
  [Ouvir o instrumento através da pista](#ouvir-o-instrumento-através-da-pista)),
  por isso ouves o instrumento através da pista. A fonte do Input Config não é
  usada e não muda; o seu ganho aplica-se.
- **No sound at the input** (**NO SOURCE** quando nenhuma está definida):
  verifica os cabos, o canal MIDI e **SOURCE**.
- **The input is not quiet**: algo está a soar ou a zumbir na entrada antes da
  primeira nota.
- **G#3 clips** (a tecla nomeada): o instrumento chegou ao fundo de escala nessa
  tecla, três samples seguidos ou mais. Baixa o instrumento e faz sampling outra
  vez. Um pico que toca o fundo de escala durante um ou dois samples é mantido.
- Quando o sampling pára, o motivo fica no topo da folha a âmbar, com a tecla em
  que parou a âmbar nas teclas, até premires **SAMPLE** outra vez.
- O programa vai para a primeira pista vazia como pista keygroup, com os clips da
  pista MIDI, os clips da Song e a mistura. A pista MIDI fica como estava.

### Auto sample para os pads

Como faz o auto sampler do DFOS, o Perfect'OS pode pôr cada nota com sampling no
seu próprio pad de um kit novo, em vez de criar um keygroup. Isto funciona numa
pista de plug-in e numa pista MIDI.

1. Abre a folha AUTO SAMPLE e define-a como acima.
2. Mantém **SHIFT** premido. **B3** diz agora **TO PADS**.
3. Prime **SHIFT** + **B3** (ou **SHIFT** + premir o codificador).

O sampling é o mesmo. Depois a primeira pista vazia torna-se um kit, com o nome do
programa. Cada nota vai para o seu próprio pad, a nota mais grave no pad A01, e a
partir daí para cima. Quando uma nota tem várias camadas de velocity, usa-se a
mais forte. O cabeçalho diz quantos pads foram preenchidos.

Isto serve para uma caixa de ritmos com sampling som a som (uma nota MIDI por som,
**STEP** em 1), ou para one-shots de sintetizador. Os samples ficam em
**PerfectOS/Samples/Keygroups/<name>/** com o programa. Sem nenhuma pista vazia, os
ficheiros são guardados e não se cria nenhum kit.

## Keys

Mantém **SAMPLE** premido numa pista de instrumento para ver **Keys**. Os 16 pads
enchem o ecrã. Cada pad mostra a sua nota e o seu grau na escala. As notas
fundamentais estão na cor da pista. Enquanto manténs **SAMPLE** premido, **K1**
define a fundamental, **K2** a escala e **K3** a disposição dos pads.

![Keys](../../images/screens/keys.png)

- **K1**: fundamental. **K2**: escala. **K3**: disposição (Scale, Chromatic,
  Chords, 16 Levels, Drums ou Prog). O Chromatic toca todos os semitons a partir
  da fundamental, por isso não tem **K2**. O Drums dispõe os pads como os de um
  kit, só com **K3**; vê
  [Plug-ins de caixa de ritmos](plug-ins.md#plug-ins-de-caixa-de-ritmos). O Prog toca
  progressões de acordes; vê [Progressões de acordes](#progressões-de-acordes).
- **−** / **+**: oitava.
- **SHIFT** + **K3**: transpõe os pads −12 a +12 semitons.
- Premir o codificador: abre o Edit.

A tonalidade e a escala pertencem ao projeto. A disposição pertence a cada pista.
Para tocar a escala nas teclas brancas de um teclado MIDI, vê
[Tocar a escala nas teclas brancas](midi-and-sync.md#tocar-a-escala-nas-teclas-brancas).

## Progressões de acordes

O caminho mais rápido para os acordes, em qualquer pista exceto uma pista de áudio
ou uma na disposição Drums: mantém **16 LEVELS** premido e prime **B2**
(**CHORDS**). Os pads tocam então a progressão de acordes da pista. Mantém
**16 LEVELS** premido outra vez para **B2** (**FILE**), os ficheiros de progressões
do cartão, e **B3** (**SET**), para criares acordes teus. Vê
[16 Levels](kits-and-sampling.md#16-levels). O **HERE** do Menu do codificador no
Stage também tem **CHORDS** e **CHORD FILE**.

A disposição **Prog** toca uma progressão de acordes: cada pad toca um acorde. O
Perfect'OS lê ficheiros de progressões da MPC 3 (`.progression`). Uma progressão
tem até 48 acordes, 16 em cada um dos bancos de pads A a C.

![A disposição Prog](../../images/screens/keysprog.png)

1. Mantém **SAMPLE** premido numa pista de instrumento para ver **Keys**.
2. Roda **K3** até **Prog**.
3. Roda o codificador para escolher uma progressão. O seu nome aparece no ecrã.
4. Toca nos pads. Prime **PAD BANK** para os bancos B e C.

O acorde marcado como fundamental no ficheiro está na cor da pista. Um pad sem
acorde está escuro.

| Controlo | Ação |
| --- | --- |
| Codificador | Escolhe a progressão |
| **K1** | Tonalidade. Todos os acordes passam para a nova tonalidade. |
| **K2** | Voicing: File (como no ficheiro), Close, Open ou Spread |
| **K3** | Disposição |
| **−** / **+** | Oitava |
| **PAD BANK** | Bancos A–C |

O Perfect'OS procura progressões nestas pastas do cartão SD, e nas suas subpastas
até quatro níveis de profundidade (por exemplo uma pasta para cada género):

- `PerfectOS/Progressions` (as tuas progressões)
- `Progressions`
- `PerfectOS/Samples/Expansions` (nas pastas de cada expansão)

### Cria os teus acordes

1. Em **Keys**, define **K3** em Scale, Chromatic ou Chords.
2. Mantém premidos os pads do acorde. **B2** mostra **STORE**.
3. Prime **B2**. A disposição muda para **Prog**. Os pads vazios aparecem
   contornados.
4. Prime o pad do acorde. Para cancelar, prime **B1** (**BACK**).

![Guardar um acorde](../../images/screens/keysprogstore.png)

O Perfect'OS guarda a progressão em `PerfectOS/Progressions` no cartão SD. Uma
progressão nova chama-se Mine 1, Mine 2 e assim por diante. Quando acrescentas um
acorde a uma progressão de outra pasta, o Perfect'OS guarda a cópia alterada em
`PerfectOS/Progressions` e não altera o ficheiro original.

O projeto guarda a progressão de cada pista, a sua tonalidade e o seu voicing.

## Pistas MIDI

Uma pista MIDI envia os seus pads, clips e arpejador para um instrumento externo,
na sua própria porta e canal.

Para criar uma: escolhe uma pista vazia, roda até **MIDI** e prime o codificador.
Roda até **Out jack**, **USB-C** ou **All USB** e prime outra vez.

| Tecla | Páginas |
| --- | --- |
| **B1** | **DEVICE**, **PROGRAM**, **CC** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **EDIT**: abre as páginas Edit. |

**DEVICE**: **K1** porta (a saída MIDI Out, USB-C, todos os dispositivos USB, ou um
dispositivo USB pelo nome), **K2** canal. A imagem mostra as notas a sair.

![DEVICE](../../images/screens/stagemidi.png)

**PROGRAM**: bank MSB, bank LSB e número de programa. O Perfect'OS envia-os quando
mudam e quando a pista carrega. **Off** não envia nenhum. A imagem mostra os 128
programas, dezasseis por fila, com o que foi enviado aceso; os cartões dizem os
números.

**EDIT** (**B3**): todas as páginas da pista MIDI (vê
[Páginas Edit numa pista MIDI](#páginas-edit-numa-pista-midi)). Prime **SAMPLE** para
voltares ao Stage.

**CC**: três CCs MIDI em **K1**–**K3**. **SHIFT** + botão rotativo define o que o
botão envia: um número de CC, um CC de 14 bits, pitch bend, channel pressure ou um
NRPN. Os movimentos dos botões gravam-se como Motion. Cada controlador mostra o seu
nome General MIDI sobre uma barra do seu nível; os cartões dizem os números.

![CC](../../images/screens/stagemidicc.png)

**SHIFT** + **Pad 11** faz sampling do instrumento para um programa keygroup; vê
[Auto sample de um instrumento externo](#auto-sample-de-um-instrumento-externo). Para
saberes como as pistas MIDI foram pensadas, vê as
[notas de conceção das pistas MIDI](../../MIDI_TRACKS.md).

### Páginas Edit numa pista MIDI

Prime **B3** (**EDIT**) no Stage. **B1** e **B3** vão para a página anterior e
seguinte. **B2** (**MAP**) lista todas as páginas: roda o codificador até uma e
prime para a abrir. Numa página com duas filas de cartões, roda o codificador para
mudares de fila.

| Página | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **DEVICE** | **PORT** | **CHANNEL** | **DELAY**: −50 a +50 ms. − envia as notas do clip tanto mais cedo, para um instrumento que se ouve tarde (um no computador: cerca de −12 ms); + mais tarde. O que tocas sai de imediato (até 3 ms mais tarde com MIDI FX), mais tarde só com um atraso + |
| **PROGRAM** | **BANK MSB** | **BANK LSB** | **PROGRAM**. Segunda fila: o programa próprio deste clip, enviado quando o clip começa |
| **SLOTS 1**–**8** | Três botões por página, 24 ao todo. Segunda fila: o que cada um envia (CC, CC de 14 bits, pitch bend, channel pressure ou NRPN). | | |
| **PADS** | **LAYOUT**, como em Keys | **NOTE**: em Drums, a nota do último pad tocado, com o seu nome de bateria General MIDI | |
| **EXPRESS** | **BEND** | **PRESSURE**: como a pressão do pad sai (Poly, Channel ou Off) | |
| **AUDIO** | **SOURCE** | **MONITOR** | **LEVEL** |
| **SYSEX** | **FILE**: um ficheiro `.syx` em `PerfectOS/SysEx` no cartão | **ON LOAD**: envia-o quando o projeto carrega | Prime o codificador para o enviar agora |

Os três primeiros slots são os botões da página **CC** no Stage.

### Ouvir o instrumento através da pista

A página **AUDIO** traz o som do instrumento de volta para o Perfect'OS, na pista
MIDI. Passa então pelo nível, pan, efeitos e envios da pista, como o som de
qualquer outra pista.

1. Liga o áudio do instrumento às entradas traseiras (ou à entrada de microfone, ou
   ao USB).
2. Escolhe a pista MIDI e prime **B3** (**EDIT**) no Stage.
3. Prime **B2** (**MAP**), roda até **Audio** e prime o codificador.
4. Roda **K1** (**SOURCE**) até à entrada em que o instrumento está, como o
   **SOURCE** do Record e de uma pista de áudio.
5. Toca nos pads. O instrumento toca através da pista.

| Controlo | Ação |
| --- | --- |
| **K1** (**SOURCE**) | None, Rear L, Rear R, Rear, Mic ou USB. |
| **K2** (**MONITOR**) | On: a entrada toca através da pista. Off: a pista fica em silêncio. |
| **K3** (**LEVEL**) | O nível da entrada na pista. |

O USB de um computador toca diretamente para as fichas enquanto o **USB-C in** das
Settings está em **Direct** (o predefinido), ao **LEVEL** da pista, nível e pan mas
sem os seus efeitos, para que um instrumento no computador responda mais cedo aos
pads. **MONITOR** continua a ligá-lo e desligá-lo, e dar mute à pista faz-lhe um
fade out. Põe **USB-C in** em **Tracks** para o ouvires através dos efeitos da
pista.

A MPC recebe som do microfone ou das entradas traseiras, não dos dois ao mesmo
tempo, e as entradas traseiras têm prioridade. Enquanto outra pista MIDI ou um loop
do Looper usa as entradas traseiras, uma pista definida em **Mic** mostra **IN USE**
e fica em silêncio. Duas pistas MIDI podem usar Rear L e Rear R. O Input Config e as
pistas de áudio seguem a mesma regra.

## Gravar um instrumento ou uma voz como notas

Numa pista de plug-in, keygroup ou MIDI, o Record ouve o que tocas ou cantas e
escreve-o como notas num clip da pista.

1. Seleciona a pista e prime **SAMPLE RECORD**.
2. Escolhe a entrada com **K1** (**SOURCE**), a duração com **K2**
   (**REC LENGTH**) e o nível que inicia a gravação com **K3** (**THRESHOLD**),
   como [num kit](kits-and-sampling.md#gravar-um-sample).
3. Prime **SHIFT** + **B1** (**NOTES**) e define o que tocas (em baixo).
   **SHIFT** + **B1** outra vez traz de volta o **SOURCE**.
4. Carrega no codificador e toca. A gravação começa no limiar; carrega outra vez
   para começar logo.
5. Carrega no codificador ou prime **STOP** para terminar. Com uma
   **REC LENGTH** termina sozinha.

![A take on a plug-in track](../../images/screens/record_notes_take.png)

As notas vão para o clip selecionado se estiver vazio, senão para o próximo
vazio. Não são quantizadas. Um **UNDO** volta a tirá-las. Uma gravação pode ter
60 segundos, e o seu som não é guardado.

| **NOTES** | Valores |
| --- | --- |
| **K1** (**SOUND**) | **Voice**, **Guitar**, **Bass**, **Piano**, ou **Other** para uma flauta, um trompete e o resto. |
| **K2** (**PLAY**) | **Mono**: uma nota de cada vez. **Poly**: acordes. Voice é sempre Mono. |
| **K3** (**BENDS**) | **Off**: uma corda puxada é uma nota, à altura em que começa. **Steps**: cada meio-tom que um bend mantém é uma nota própria. **Bend**: uma nota, com o bend na faixa de pitch bend do clip. Piano é sempre Off. |
| **SHIFT** + **K3** (**RANGE**) | Até onde chega o **Bend**: 2, 3, 4 ou 12 meios-tons. Define-o para o alcance de pitch bend do sintetizador. O de um keygroup é sempre 2. |

Os acordes são um rascunho. Conta com algumas notas em falta ou erradas e
corrige-as no [Roll](sequencing.md#os-editores-de-clip). **Piano** e **Guitar**
acertam na maior parte das notas dos acordes, e as linhas simples saem mais
certas do que os acordes. Em **Poly**, o **Bend** só escreve um bend enquanto uma
nota soa sozinha.

### Guitar e Piano demoram mais

Com **SOUND** em **Guitar** ou **Piano**, uma rede treinada nesse instrumento
encontra as notas. Corre na própria MPC e não envia nada para lado nenhum.

- Uma gravação precisa de cerca da sua própria duração para ser lida, até ao
  dobro num projeto carregado. A linha de cima mostra a percentagem. Os outros
  sons precisam de poucos segundos.
- Podes sair do Record e continuar a trabalhar. As notas entram no clip quando
  estiverem prontas.
- Carrega no codificador para cancelar. A gravação perde-se.
- Se a mensagem disser **basic**, como em **A1 · 12 basic**, a rede não correu e
  as notas foram encontradas como as dos outros sons. O projeto deixa pouca
  memória livre (são precisos cerca de 600 MB), ou falta a pasta `notes` em
  `autorun/perfectos` no cartão.

### Depois da gravação

A imagem mostra as notas sobre o som. As notas fracas que ficaram de fora
aparecem como contornos. Os botões mudam o clip que a gravação criou:

- **K1** (**SENSITIVITY**): roda para cima para incluir as notas fracas, para
  baixo para deixar mais de fora. Se a mensagem disser **Only faint notes**, ainda
  não há nada no clip: roda para cima.
- **K2** (**PLAY**) e **K3** (**BENDS**), como acima.
- **SHIFT** + **B1** passa para **SOUND**, depois para **SOURCE**. Um novo
  **SOUND** ou **PLAY** volta a ler a gravação.

Isto dura até à gravação seguinte, ou até saíres do Record ou selecionares outra
pista. Se editares o clip tu próprio, os botões largam-no.

### Uma frase que já tocaste

**SHIFT** + **SAMPLE RECORD** (Audio Recall) transforma em notas a última frase
da entrada, com as mesmas definições. Recua até à **Recall length** de Settings,
no máximo 60 segundos.

### Tocar a pista ao vivo com uma guitarra ou um baixo

Com **LIVE** ligado, a guitarra ou o baixo na entrada toca a pista enquanto
tocas.

1. No Record, prime **SHIFT** + **B1** (**NOTES**) e define **SOUND** como
   **Guitar** ou **Bass**. O **LIVE** funciona com estes dois.
2. Prime **SHIFT** + **B3** (**LIVE**) e toca uma nota de cada vez, sem acordes.
3. Se as notas suaves não tocarem, baixa o **THRESHOLD**. Se o ruído tocar notas,
   sobe-o.

O ecrã mostra a nota, o quanto está desafinada e as últimas oito notas.

- Com **SEQ RECORD** ligado, as notas entram no clip, como com os pads.
- **SENSITIVITY**: mais alto é mais rápido, com mais notas erradas. Prime
  **SHIFT** + **B1** com **LIVE** ligado até aparecer.
- As notas graves demoram mais a encontrar do que as agudas, por isso um baixo
  responde mais tarde do que uma guitarra.
- Uma corda puxada toca as notas mais próximas. **PLAY** e **BENDS** não fazem
  nada aqui.
- **SHIFT** + **B3** outra vez termina. Sair do Record, começar uma gravação ou
  selecionar outra pista também.

---

Anterior: [Plug-ins](plug-ins.md) · [Índice](../GUIDE.md) · Seguinte: [Pistas de áudio](audio-tracks.md)
