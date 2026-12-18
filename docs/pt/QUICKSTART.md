# Arranque rápido do Perfect'OS

Este guia leva-te do zip da versão até um beat guardado, com um kit e um
instrumento plug-in. O Perfect'OS é um fork do Melodee 0.18.1, de Kerem Kilic
(Ellic Studio), sob a AGPL-3.0. Para ver todas as páginas e controlos, lê o
[manual do utilizador](GUIDE.md).

**És novo na MPC?** Instala com o passo 1, depois segue este arranque rápido e
tem a [folha de consulta](cheat-sheet.md) de uma página ao lado da máquina.

1. [Instalar](#1-instalar)
2. [Aprender os controlos](#2-aprender-os-controlos)
3. [Escolher uma pista](#3-escolher-uma-pista)
4. [Carregar samples para um kit](#4-carregar-samples-para-um-kit)
5. [Editar um pad](#5-editar-um-pad)
6. [Gravar um beat](#6-gravar-um-beat)
7. [Juntar um instrumento plug-in](#7-juntar-um-instrumento-plug-in)
8. [Guardar o projeto](#8-guardar-o-projeto)
9. [Sair do Perfect'OS](#9-sair-do-perfectos)

## 1. Instalar

Precisas de:

- Uma Akai MPC Sample com o firmware **1.3.0.12**, **1.4.0.7** ou
  **1.4.0.8**. Com qualquer outro firmware, o Perfect'OS não arranca e a app original continua a funcionar.
- No firmware 1.4: o **Developer Mode** ligado, nas Settings da app original,
  na página **DEV ENHANCEMENTS (BETA)**.
- Um cartão microSD.
- O zip da versão, `PerfectOS-MPC-Sample-<version>.zip`.

O zip contém a pasta `autorun` e um ficheiro `autorun.sh`. O `README.txt` e as
licenças estão em `autorun/perfectos/`.

Para instalar o Perfect'OS:

1. Faz uma cópia de segurança do cartão. Se tiver uma pasta `autorun` no nível
   superior, move essa pasta para um sítio seguro. A pasta `autorun` do
   Perfect'OS substitui-a.
2. Descompacta a versão e copia a pasta `autorun` e o `autorun.sh` para o nível
   superior do cartão. O cartão fica com `autorun.sh`, `autorun/autorun.sh` e
   `autorun/perfectos/`. Não edites nem mudes o nome a nada lá dentro: a MPC não
   arranca um autorun cujos ficheiros tenham sido alterados.
3. Opcional: para usar plug-ins, cria uma pasta chamada `Plugins` dentro da
   pasta `PerfectOS` do cartão (`PerfectOS/Plugins`) e copia para lá os teus
   plug-ins. O zip de um plug-in pode ir tal como está: o Perfect'OS
   descompacta-o da próxima vez que o seletor de plug-ins abrir. Vê
   [Plug-ins](guide/plug-ins.md) para saberes o que funciona.
4. Põe o cartão na MPC e liga-a. A app original arranca primeiro. No firmware
   1.4, pergunta se deve executar o script autorun do cartão: prime Yes. Uns
   segundos depois, o Perfect'OS arranca, com um projeto novo aberto na pista 1.
5. Na primeira vez, o Perfect'OS pergunta o idioma das lições: **English**
   (o predefinido), **Français**, **Deutsch**, **Italiano**, **Español**,
   **Polski**, **简体中文** (chinês), **日本語** (japonês), **한국어** (coreano),
   **Nederlands**, **Русский** (russo), **Українська** (ucraniano) ou
   **Português**. Roda o codificador até um deles e prime-o (**B1** mantém o
   inglês). Abre a seguir a **LEARN**, a lista de lições: prime para começar a
   primeira, ou prime **B1** duas vezes para ires para o teu projeto. Podes
   mudar o idioma mais tarde (vê [Idioma das
   lições](guide/basics.md#idioma-das-lições)).

O Perfect'OS não altera nada na própria MPC. Para o impedir de arrancar, apaga
a pasta `autorun` e o `autorun.sh` do cartão.

Enquanto o Perfect'OS está a funcionar, liga a MPC a um computador com USB-C e
abre **http://perfectos.local** num navegador. A página instala plug-ins e
atualizações, move ficheiros de e para o cartão, e contém este arranque rápido e
o manual do utilizador. Para atualizar o Perfect'OS mais tarde, vê
[Atualizar o Perfect'OS](guide/projects-and-files.md#atualizar-o-perfectos).

> **E agora?** O Perfect'OS está instalado. Continua com o passo 2 abaixo e
> depois lê [Os princípios básicos](guide/basics.md) no manual do utilizador.
> Na MPC, as lições com voz (mantém o codificador premido, **B3** **GO**,
> pad 16 **LEARN**) guiam-te por cada gesto. Se lês francês, o curso para
> principiantes [Premiers pas](../fr/premiers-pas/README.md) leva-te passo a
> passo desde os primeiros sons até uma música acabada.

## 2. Aprender os controlos

Os botões impressos mantêm o seu significado na MPC. As funções impressas por
baixo dos pads são **SHIFT** + pad, como na app original. O mapa abaixo mostra o
que cada botão faz no Perfect'OS.

![Os controlos da MPC Sample no Perfect'OS](../images/guide/panel.png)

Todas as páginas usam a mesma disposição:

![As partes de uma página do Perfect'OS](../images/guide/screen.png)

Estes controlos funcionam da mesma maneira em todas as páginas:

| Controlo | Ação |
| --- | --- |
| **B1**, **B2**, **B3** | Escolhem a página ou a ação indicada por cima de cada tecla. |
| **K1**, **K2**, **K3** | Definem o valor do cartão que está por cima de cada botão rotativo. |
| Codificador (rodar) | Move-se por uma lista, ou afina o cartão contornado. |
| Codificador (premir) | Abre o item sob o cursor, ou passa ao cartão seguinte. |
| Codificador (manter premido) | Abre o **Menu**: as funções da página (**HERE**) e os 16 locais (**GO**). |
| **SHIFT** + premir o codificador | Volta uma página atrás. |
| **SHIFT** + **−** / **+** | Anular / refazer. |

O Perfect'OS arranca em **Full**, que mostra todas as páginas. O **Basic** mostra
as páginas da app original mais as pistas, os plug-ins, o mixer e a Song. Para
mudar, prime **SHIFT** + **Pad 8** (Settings) e roda **K1** (**FEATURES**). Vê
[Basic e Full](guide/settings.md#basic-e-full).

O Perfect'OS tem nove lições com voz em **LEARN**: uma voz explica cada passo
no teu idioma e os pads que ela nomeia acendem-se. Roda o codificador para a
esquerda para ouvires um passo outra vez. Para abrir LEARN, mantém o
codificador premido, prime **B3** (**GO**) e depois o pad 16, ou escolhe o
cartão **Learn** numa pista vazia. Vê [Lições](guide/basics.md#lições).

## 3. Escolher uma pista

O Perfect'OS tem 16 pistas, uma para cada pad. O pad 1 (em baixo à esquerda) é a
pista 1.

Para escolheres uma pista, mantém **PAD BANK** premido e prime um pad. Isto
funciona em qualquer página.

Um projeto novo não tem pistas. Abre na pista 1 com os tipos de pista, por isso
escolhes primeiro o que ela é (o [passo 4](#4-carregar-samples-para-um-kit) faz dela
um kit). As outras pistas ficam vazias até escolheres o que são (vê o
[passo 7](#7-juntar-um-instrumento-plug-in)).

Para misturar as pistas, prime **PAD FX** e **KNOB FX** ao mesmo tempo para
abrir o mixer. Cada pista é uma faixa; a escolhida está acesa. Mantém **+**
premido para ver o seu cartão (os seus envios, EQ ou compressor), mantém **−**
premido para voltares às faixas. Prime um pad ou roda o codificador para
escolheres uma pista. O fader define o seu nível, **K1**–**K3** os seus envios
A–C. Prime **B2** para o seu EQ e **B3** para o seu compressor (vê
[O mixer](guide/mixer-and-effects.md#o-mixer)).

![O mixer](../images/screens/mixer.png)

## 4. Carregar samples para um kit

O Perfect'OS lê ficheiros WAV (16, 24 ou 32 bits), MP3, FLAC, Ogg Vorbis e AIFF
(qualquer taxa de amostragem; um WAV até 6 horas) a partir de `PerfectOS/Samples`
no cartão, ou de qualquer outro sítio dele. Também consegue ler os samples de
fábrica internos da MPC.

1. Escolhe a pista 1 (mantém **PAD BANK** premido, prime o pad 1). Num projeto
   novo, mostra os tipos de pista.
2. Roda o codificador até **Drum** e prime-o, depois prime-o em **Card**. A pista
   1 é agora um kit, e o navegador de samples abre. Numa pista que já é um kit,
   prime **SAMPLE SELECT** para abrir o navegador.
3. Roda o codificador para te moveres pela lista. Prime o codificador para abrir
   uma pasta. Prime **B1** para saíres de uma pasta.
4. Prime **B2** para alternares entre o cartão (**CARD**) e os samples de fábrica
   da MPC (**INTERNAL**).
5. Prime **B3** para ligar o **PREVIEW**. Cada ficheiro toca quando chegas a ele.
   O **PREVIEW** fica ligado até o desligares.
6. Toca no pad para onde queres carregar e depois prime o codificador num
   ficheiro. O ficheiro carrega para o último pad em que tocaste.

Para carregar um ficheiro para o pad vazio seguinte, mantém **SHIFT** premido e
prime qualquer pad.

![O navegador de samples](../images/screens/samples.png)

O navegador também carrega para um pad instrumentos SFZ, programas e expansões
MPC, EXS24, SoundFont e DecentSampler. Vê
[Instrumentos com samples](guide/kits-and-sampling.md#instrumentos-com-samples).
Prime num kit MPC para abrir **LOAD KIT**: carrega o kit inteiro, ou só os
bancos que escolheres. Vê [Carregar samples](guide/kits-and-sampling.md#carregar-samples).

## 5. Editar um pad

Prime **SAMPLE** para abrir **Stage**. O Stage guarda as páginas rápidas da pista
escolhida. Num kit, são as páginas do modo Sample original para o último pad em
que tocaste.

![Stage num kit: TRIM](../images/screens/trim.png)

- **B1** percorre **TRIM**, **LAYERS**, **TUNE** e **AMP ENV** (num instrumento
  com samples: **ZONES**, **TUNE** e **AMP ENV**).
- **B2** percorre **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD** e **MIDI FX** (os
  do kit inteiro).
- **B3** percorre **MIX**, **SENDS**, **FX** (os efeitos do próprio pad),
  **FILTER** e **FILT ENV**. Em **FILTER**, mantém **SHIFT** premido para o filtro
  do kit.

Prime outra vez a tecla com a barra para ires à página seguinte dela. Os pontos
por baixo de uma tecla são as suas páginas; o ponto comprido é o da página
aberta. Vê [O ecrã](guide/basics.md#o-ecrã) para as outras marcas nas teclas.

No Basic, um kit tem as sete páginas da app original, **FX** e **MIDI FX**:
**TRIM**, **TUNE** e **AMP ENV** em **B1**, **PLAY** e **MIDI FX** em **B2**, e
**MIX**, **FX**, **FILTER** e **FILT ENV** em **B3**. O Full acrescenta as outras
páginas.

Em **TRIM**, usa **K1** para definir o ponto de início, **K2** o ponto final e
**K3** o ponto de loop. Mantém **SHIFT** premido e roda um botão rotativo para
aproximar nesse ponto.

Para cortar um sample em fatias, prime **CHOP**. Vê [Chop](guide/kits-and-sampling.md#chop).

## 6. Gravar um beat

1. Prime **SEQ** para abrir **Clips**. Se abrir Roll ou Motion, prime **B1**
   (**CLIPS**). Os clips do banco A da pista escolhida estão dispostos como os
   pads: o pad 1, em baixo à esquerda, é **A1** (banco A, pad 1). Uma pista
   nova está em **A1**. Em Clips, um pad lança o seu clip na pista escolhida. Não
   toca o kit.
2. Usa **K1** para definir o comprimento do clip em compassos, **K2** a grelha (Q)
   e **K3** o swing do clip da pista escolhida (50 % é direito). O swing de todas
   as pistas é **K2** na página Tempo (mantém **TAP TEMPO** premido). Um clip novo
   é **Free**: deixa o **K1** em **Free** e a primeira take define o comprimento
   (vê [Comprimento livre](guide/sequencing.md#duração-livre)). Para definir estes
   cartões em qualquer página, mantém **SEQ** premido e roda **K1**–**K3**.
3. Prime **SAMPLE** para abrir **Stage**. Os pads voltam a tocar o kit.
4. Prime **SEQ RECORD**. O botão pisca e o ecrã mostra que a gravação está
   armada.
5. Prime **PLAY**. A gravação começa. Toca nos pads.

   ![SEQ RECORD armado](../images/screens/recarmed.png)

6. Prime **SEQ RECORD** outra vez para parar de gravar. A reprodução continua.
7. Prime **STOP** para parar.

Cada take é um passo de anulação. Prime **SHIFT** + **−** para a anulares.

Opções de gravação:

- **SHIFT** + **Pad 4**: liga ou desliga a contagem de um compasso.
- **SHIFT** + **Pad 10**: liga ou desliga o **Rec Quantize**. Está ligado no
  início: as notas gravadas caem no Q do clip.
- **SHIFT** + **TAP TEMPO**: define o metrónomo em Off, On ou Rec.

Para gravar noutro clip, mantém **SEQ** premido e prime o pad dele, em qualquer
página. Durante a reprodução, começa quando o clip que está a tocar terminar.

As cenas estão desligadas por predefinição. Uma cena guarda um clip para cada
pista, por isso um só pad muda todas as pistas. Para as usares, vê
[Cenas](guide/sequencing.md#cenas).

Para editares as notas, prime **SEQ** e depois **B2** (**ROLL**) para o piano
roll, ou prime **SHIFT** + **SEQ** para o **Step Edit**. No Step Edit, prime
**SHIFT** + **B1** (**PADS**) para o modo **STEPS**: cada pad liga ou apaga um
passo do compasso. Num kit, o STEPS edita o último pad em que tocaste.

![Step Edit no modo STEPS](../images/screens/stepeditsteps.png)

## 7. Juntar um instrumento plug-in

O Perfect'OS carrega instrumentos VST3, LV2, CLAP e VST2 feitos para o
processador ARM da MPC, incluindo os sintetizadores Melodee Poly, Melodee PD e
Melodee Chip. Põe-nos primeiro na pasta `PerfectOS/Plugins` do cartão (vê o
[passo 1](#1-instalar)). Os sintetizadores Melodee são transferências gratuitas;
vê [Plug-ins](guide/plug-ins.md).

1. Mantém **PAD BANK** premido e prime o pad 2 para escolher a pista 2.
2. A pista está vazia, por isso o Stage abre com os tipos de pista, como na MPC:
   **Drum** (um kit vazio, samples do cartão, ou uma gravação), **Keygroup** (um
   instrumento tocado ao longo das teclas), **Plugin** (um instrumento plug-in),
   **MIDI** (um instrumento externo na saída MIDI Out ou USB) e **Audio** (uma
   gravação da entrada).

   ![Stage numa pista vazia](../images/screens/stageemptysynth.png)

3. Roda o codificador até **Plugin** e prime-o. O seletor de plug-ins abre na
   pasta `PerfectOS/Plugins`.
4. Roda o codificador até um plug-in e prime-o para o carregar. Os plug-ins que
   não podem funcionar na MPC aparecem esbatidos. Depois de carregar, o
   Perfect'OS volta à página em que estavas.

   ![O seletor de plug-ins](../images/screens/plugins.png)

5. Prime **SAMPLE** para abrir o Stage e toca nos pads. Para definires a nota
   base e a escala em que os pads tocam, mantém **SAMPLE** premido para ver
   **Keys** e roda **K1** para a fundamental, **K2** para a escala e **K3** para
   a disposição dos pads. Prime **−** / **+** para mudar de oitava.

   ![Keys](../images/screens/keys.png)

6. Prime **SAMPLE** outra vez para **PRESETS**, a primeira página de **B1**. Roda
   o codificador para passares pelos presets do plug-in, ou prime-o para ver a
   lista toda. **K1**–**K3** são **FILTER**, **ECHO** e **SPACE** em todos os
   plug-ins.

   ![Stage PRESETS numa pista de plug-in](../images/screens/stagepluginpresets.png)

7. Prime **B1** para **EDIT**, a página seguinte: os parâmetros do próprio
   plug-in vêm em **K1**–**K3**, em filas de três. Roda o codificador para te
   moveres pelas filas e prime **−** / **+** para a página anterior ou seguinte
   do plug-in.

   ![Stage EDIT: os parâmetros de um plug-in](../images/screens/stagepluginedit.png)

Grava a pista de plug-in da mesma maneira que o kit no
[passo 6](#6-gravar-um-beat).

## 8. Guardar o projeto

O Perfect'OS guarda o projeto sozinho, três segundos depois de teres usado um
controlo pela última vez e enquanto nada toca. Um projeto novo é guardado como
**Project 1**, **Project 2** e assim por diante. Para lhe dares um nome teu:

1. Prime **SHIFT** + **Pad 16** para abrir **Project**.
2. Prime **B1** (**SAVE AS**).

![Project: SAVE AS, OPEN, NEW](../images/screens/project.png)

O Perfect'OS pede um nome. Os pads escrevem como as teclas de um telemóvel: toca
em cada tecla uma vez por cada letra e o Perfect'OS encontra a palavra. Os pads 1
e 3 percorrem as outras opções, o pad 2 escreve um espaço, o pad 12 passa para
os dígitos e o pad 16 apaga. Roda o codificador para mover o cursor. Prime **B3**
(**SAVE**) ou prime o codificador para guardar. Prime **B1** para cancelar.

![A dar nome a um projeto](../images/screens/nameproject.png)

Os projetos são guardados em `PerfectOS/Projects` no cartão. Para abrir outro
projeto, prime **B2** (**OPEN**) na página Project.

## 9. Sair do Perfect'OS

Prime **POWER** brevemente. O ecrã Exit abre:

- **B1** (**STAY**): volta ao Perfect'OS.
- **B2** (**POWER OFF**): guarda o projeto e desliga a MPC.
- **B3** (**MPC APP**): guarda o projeto e volta à app original até a próxima vez
  que a MPC for ligada.
- **OTHER OS**: roda o codificador até à linha por baixo das teclas e prime-o. A
  MPC reinicia no menu de arranque do cartão, como o SampleBoot, para iniciar
  outro sistema (vê [Outro SO](guide/basics.md#outro-so)).

![O ecrã Exit](../images/screens/exitcard.png)

Quando o Perfect'OS arrancar outra vez, abre o projeto que tinhas aberto.

## Próximos passos

- [Os princípios básicos](guide/basics.md): o ecrã, como te moves, botões
  mantidos premidos, o Menu, as lições e a anulação.
- [Folha de consulta](cheat-sheet.md): os botões e os gestos básicos numa página
  imprimível.
- [Quem vem da MPC Sample original](guide/coming-from-the-stock-mpc-sample.md): o que
  é igual e o que é diferente.
- [Sequenciação](guide/sequencing.md): clips, cenas, Roll, Step Edit e bloqueios
  de parâmetros.
- [Song](guide/song.md): organiza clips e exporta uma mistura final ou um
  projeto MPC 3.
- [Pistas keygroup](guide/instrument-and-midi-tracks.md#pistas-keygroup) e o auto
  sampler, que faz samples de um plug-in ou de um instrumento externo.
- [Pistas de áudio](guide/audio-tracks.md): grava a entrada num clip.
- [Progressões de acordes](guide/instrument-and-midi-tracks.md#progressões-de-acordes):
  mantém **16 LEVELS** premido e prime **B2** (**CHORDS**).
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx): toca as notas de uma
  pista em arpejo, repete-as ou torna-as aleatórias, ou toca-as noutra escala.
- [Looper](guide/looper.md): prime **LOOP** e **16 LEVELS** ao mesmo tempo (no
  Full).
- [Efeitos](guide/mixer-and-effects.md): cadeias de efeitos, Knob FX e Pad FX.
- [O que o Perfect'OS acrescenta](guide/overview.md#o-que-o-perfectos-acrescenta): o que o
  Perfect'OS traz a mais do Melodee.
