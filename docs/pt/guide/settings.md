# Settings

Anterior: [Beat-Train](beat-train.md) · [Índice](../GUIDE.md) · Seguinte: [Sair e resolução de problemas](exit-and-troubleshooting.md)

Prime **SHIFT** + **Pad 8**. Roda o codificador até uma página e prime-o (ou prime
**B3**, **OPEN**) para a abrires. **B1** volta atrás.

Numa página, roda o codificador até uma linha. **K1** define-a: o seu cartão (**VALUE**)
mostra o valor da linha. **−** / **+** avançam-no um valor de cada vez. Numa linha com
dois valores (On / Off), prime o codificador para alternar; em **Language**, premir
passa ao idioma seguinte. **Sample rate**, **Audio buffer** e as três linhas do Screen
Mirror mudam depois de **K1** parar de rodar; até lá o valor novo aparece a âmbar. Uma
página com mais linhas do que o ecrã comporta desloca-se: uma barra na margem direita
mostra onde estás, com uma seta no topo ou no fundo enquanto houver mais linhas nesse
sentido. Na primeira página e em **AUDIO**, o cabeçalho mostra a taxa de amostragem e o
buffer (em ms) a que o áudio funciona, e a âmbar as falhas de áudio desde que o
Perfect'OS arrancou.

![Settings](../../images/screens/settings.png)

| Página | Definições |
| --- | --- |
| **PADS** | Pad response (light, soft, medium, hard, full level; light torna os toques suaves os mais fortes), pad pressure, Repeat velocity (Strike: cada repetição tão forte como o pad foi batido; Pressure: tão forte como o pad é mantido), luzes dos pads (cores das pistas, branco, desligado), **Pad colours** (Normal, ou Vivid: as mesmas dezasseis cores sem o seu branco, mais fáceis de distinguir), **Pad fade** (com que rapidez a luz de um pad se apaga depois de o seu som parar: 60, 100, 150 ou 250 ms), **Slice fade** (quanto tempo uma fatia ou um sample cortado faz fade in e fade out onde é cortado: 2, 5, 10 ou 20 ms; aumenta-o se os cortes ainda estalarem), **Tap Tempo light** (pisca ao ritmo enquanto toca, on ou off) |
| **SEQ** | **Metronome** (o seu som: Beep, Woodblock, Claves, Sticks, Side stick, Cowbell, Shaker ou Pendulum, um metrónomo de corda com um sino no compasso; cada um ouve-se uma vez quando o escolhes), **Scenes** (**Off**, o predefinido: só clips, sem página Scenes; **On**: cenas, vê [Sequenciação](sequencing.md#cenas)), **Rec quantize** (on ou off, como **SHIFT** + **Pad 10**: as notas gravadas caem no **Q** do clip), **Follow** (Step Edit e Roll enquanto o clip toca: Off, Page ou Step; vê [Sequenciação](sequencing.md)), **Note preview** (on ou off: uma nota que escreves ou moves no Step Edit ou Roll sem a tocares ouve-se uma vez; vê [Sequenciação](sequencing.md)), **Mute** (**Audio**: uma pista ou um pad com mute fica em silêncio de imediato; **Notes**: não toca notas novas e o que toca soa até ao fim; vê [Princípios básicos](basics.md)), **Mute quantize** (on ou off: enquanto um clip toca, os mutes e solos esperam pelo passo seguinte do seu **Q**; vê [Princípios básicos](basics.md#mute-e-solo)), **Launch** (**Clip end**: um clip ou cena que lanças durante a reprodução começa quando o que está a tocar termina, como na app original; **Next bar**: no compasso seguinte; vê [Sequenciação](sequencing.md#quando-um-lançamento-começa)), **Seq + pad** (**Clips**: **SEQ** + pad lança um clip, **SEQ** + **SHIFT** + pad uma cena; **Scenes**: ao contrário; vê [Sequenciação](sequencing.md)), o que o Double Seq copia, comprimento e grelha do Capture. O **Autosave** está na página Project (**SHIFT** + **B2**; vê [Projetos e ficheiros](projects-and-files.md#guardar)) |
| **KNOBS** | Takeover dos botões, do Knob FX e do fader: Pickup, Scaled ou Instant. **Fader lock** (on ou off: o fader controla o nível do último pad em todas as páginas exceto o mixer; vê [Mixer e efeitos](mixer-and-effects.md#fader)) |
| **SCREEN** | **Language** (o idioma das lições: English, Français, Deutsch, Italiano, Español, Polski, chinês, japonês, coreano, neerlandês, russo, ucraniano ou português; vê [Idioma](#idioma)), **Language at start** (os cartões de idioma a cada arranque, on ou off), **Last project** (**Ask at start** ou **Open at start**; vê [O último projeto no arranque](basics.md#o-último-projeto-no-arranque)), **Palette** e **Font** (vê abaixo), **Brightness** (20 a 100 %), **Screensaver** (Off, 1, 2, 5, 10 ou 30 min; vê abaixo), **Screensaver art** (Logo ou Cover), **Expansions** (a ordem das expansões no navegador: Track type, Name ou Maker), barra de posição no topo ou no fundo, **Plug-in screens** (o ecrã próprio de um plug-in e a arte dos ficheiros de página, on ou off), Screen mirror (on ou off), a sua resolução e taxa de imagens: o ecrã como câmara USB para um computador |
| **AUDIO** | Sample rate (44.1, 48 ou 96 kHz; 44.1 kHz apenas no firmware 1.4 da MPC) e audio buffer (256 a 1024 frames). Um buffer mais longo dá menos estalidos num projeto carregado. Um mais curto responde mais depressa. **USB volume**: o que um computador grava da MPC por USB-C (entradas 1 e 2). **Full** (o predefinido) envia a mistura ao nível máximo seja qual for o valor de **MAIN VOLUME**; **Knob** segue o **MAIN VOLUME**, como as fichas. **USB out**: o que um computador grava nas entradas 3 a 18 depois da mistura. **Tracks** (o predefinido): as pistas 1 a 16, uma entrada mono cada. **Submixes**: as submisturas 1 a 8 em estéreo (3 e 4 a submistura 1, até 17 e 18 a submistura 8), cada uma como entra no master. Mudá-lo mantém o computador ligado. **USB-C in**: **Direct** (o predefinido) toca o que um computador envia diretamente para as fichas, cerca de 3 ms depois de chegar, onde quer que o Perfect'OS o tocasse (a entrada **AUDIO** de uma pista MIDI em USB com **MONITOR** ligado, o monitor do Input Config, a entrada de uma pista de áudio, um loop), ao nível e pan que teria aí mas sem efeitos; **Tracks** toca-o através deles, com os seus efeitos, cerca de 8 ms mais tarde. **Direct level**: −24 a +6 dB por cima (0 dB: tão alto como **Tracks**), depois o **MAIN VOLUME**. Ligá-lo ou desligá-lo, o mute e o botão de volume fazem fade em alguns milissegundos. Sob as linhas: **DSP**, a carga do processador do áudio, com as falhas a âmbar, e **PDC**, quanto tempo a compensação de atraso dos plug-ins retém o som enquanto um plug-in precisa dela. |
| **SAMPLING** | **Recall length** (25 s, 1, 2 ou 4 min: até onde o Audio Recall alcança; vê [Kits e sampling](kits-and-sampling.md#audio-recall-e-resample)), as outras definições do Audio Recall, quando uma take Free termina por si, e o nível que conta como silêncio (**Silence below**) |
| **MIDI** | MIDI Config (vê [MIDI e sincronização](midi-and-sync.md)) |
| **SYSTEM** | Como está a MPC: carga do processador, falhas de áudio, espaço do cartão, carga dos plug-ins. **USB HOST**: Minus/Plus fazem da porta USB-C um host USB para controladores MIDI e outros dispositivos USB (a porta não dá alimentação: usa um hub alimentado ou um dispositivo com alimentação própria). A porta muda um segundo depois do teu último toque, e pelo menos dois segundos depois da mudança anterior. Enquanto está On, o áudio USB, o MIDI e o acesso a ficheiros de um computador estão desligados. Está Off em cada arranque. Um dispositivo que seja áudio e MIDI em um só (um M-VAVE FM-1, por exemplo) funciona nos dois sentidos: o seu MIDI é uma porta **USB** no MIDI Config, e a fonte **USB** do Input Config grava o seu áudio, pelo nome do dispositivo. **DEVICES**: o nome do primeiro dispositivo, e quantos mais há; **Push** abre **USB DEVICE**: os medidores de entrada e saída do dispositivo de áudio, **K1 OUT TO** (a mistura principal nas **Jacks**, no dispositivo, ou em **Both**), **K2 OUT LEVEL** (−24 a +6 dB, depois do **MAIN VOLUME**) e **K3 IN GAIN** (−24 a +24 dB no que ele envia). **Minus**/**Plus** avançam o cartão rodado por último; a roda escolhe outro dispositivo quando há dois ou mais. Os cartões são guardados por nome de dispositivo. **NETWORK**: o endereço que um adaptador USB Ethernet ou um iPhone deu, ou aquilo por que espera (**No adapter**, **No cable**, **Tap Trust on the iPhone**, **Turn on Personal Hotspot** ou **Connecting**); **Push** abre **NETWORK** com o endereço da página web e o seu **PIN**, e **B3 NEW PIN** cria outro e termina a sessão de todos os navegadores (vê [Um adaptador USB Ethernet](projects-and-files.md#um-adaptador-usb-ethernet) e [A internet de um iPhone](projects-and-files.md#a-internet-de-um-iphone)). **FILE SHARING**: **Minus**/**Plus** ligam ou desligam o cartão como unidade de rede para um computador no USB-C (vê [Projetos e ficheiros](projects-and-files.md#partilha-de-ficheiros)). **RESET**: **Push**, depois **B3** repõe todas as definições de fábrica, **B1** mantém-nas. Os projetos, os teus sons com estrela e o Basic ou Full são mantidos. **B3** mostra a versão, o site **perfectos.cparfait.ovh**, em que se baseia o Perfect'OS (Melodee de Kerem Kilic, Ellic Studio) e com que foi construído, e a sua licença (AGPL-3.0). |

![SLICE FADE em PADS](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM: USB HOST e DEVICES](../../images/screens/about.png)

![USB DEVICE: os medidores e cartões de um FM-1](../../images/screens/usbdevice.png)

As Settings são as mesmas para todos os projetos. Mudar a taxa de amostragem pára a
reprodução durante cerca de um segundo enquanto o áudio reinicia.

O Perfect'OS guarda as definições no cartão, em `PerfectOS/settings`. Estas escolhas
feitas fora das Settings também lá ficam guardadas:

- **Full Level** (**SHIFT** + **Pad 1**), **Count-In** (**SHIFT** + **Pad 4**) e **Rec
  Quantize** (**SHIFT** + **Pad 10**)
- O metrónomo, ligado ou desligado, e o seu nível
- O Input Config
- Os teus sons com estrela
- **PREVIEW** no navegador de samples, ligado ou desligado, e o seu nível (o fader)
- **BEST** (**B2**) nos stems de um sample
- Como o **TO PADS** do Chop toca as fatias: **POLY**, **MONO**, **THRU** ou **KIT**
- O último tipo de Chop escolhido (**K3** no Chop)
- Os cursos que terminaste em LEARN

## Basic e Full

Na primeira página das Settings, **K1** (**FEATURES**) alterna entre **Basic** e
**Full**. Uma instalação nova do Perfect'OS começa em **Basic**, mais simples para
começar; muda para Full quando quiseres todas as páginas. Uma instalação anterior
mantém a sua definição.

O **Full** mostra todas as páginas. O **Basic** mostra as páginas da app original mais
as pistas, os plug-ins, o mixer e a Song. A mudança não apaga nem altera nada: o que um
projeto contém continua a tocar, e o Full volta a mostrá-lo.

| Área | O Basic deixa de fora |
| --- | --- |
| O **GO** do MENU | **MOTION** e **LOOPER**. Os outros locais mantêm os seus pads. |
| O **HERE** do MENU | **LOOPER**, **FREEZE** e **FOLLOW TO ALL** |
| **SEQ** | **B3** (**MOTION**, **MOD**, **MACRO**), a menos que o clip tenha Motion. Follow actions e **VARY**. |
| O mixer | **EQ**, **COMP**, **FX** e as submisturas. **SENDS** mantém o envio A, **SHIFT** + **K1** o pan, e o fader o nível. |
| As páginas **SAMPLE** de um pad de kit | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS** e o filtro do kit (**SHIFT** em **FILTER**). As sete páginas da app original ficam: Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env, o **FX** do pad e o **MIDI FX** do kit. |
| **LOOP** | O Looper: **LOOP** mantido premido e **LOOP** + **16 LEVELS**. Um toque em **LOOP** continua a fazer loop ao último pad. |

Isto continua a funcionar no Basic pelas suas próprias teclas: todos os tipos de pista,
os cartões **TRIG** e **EUCLID** do Step Edit, o freeze (**SAMPLE RECORD**, depois **B3**, numa pista
de plug-in), o auto sampler, os stems de um sample (**SHIFT** + **B3** em **TRIM**), os
stems e a exportação MPC na Song, as cadeias de efeitos dos buses.

## Idioma

Em **SCREEN**, **Language** define o idioma das lições: **English** (o predefinido),
**Français**, **Deutsch**, **Italiano**, **Español**, **Polski**, chinês,
japonês, coreano, neerlandês, russo, ucraniano ou português. A voz das lições,
os títulos dos cursos em LEARN e a ajuda das páginas (**HELP**) seguem-no. O
resto do ecrã fica em inglês. Prime o codificador na linha, ou roda **K1**,
para o mudares.

O Perfect'OS pergunta-o no primeiro arranque, e **B2** em LEARN também o muda (vê
[Idioma das lições](basics.md#idioma-das-lições)).

**Language at start** (**On** de início) mostra os cartões de idioma, com as
suas bandeiras, a cada arranque. **B2** (**AT START**) nesses cartões põe-no
em **Off**; volta a pô-lo em **On** aqui para os voltares a ver.

## Registo de utilização

Na primeira página das Settings, **K2** (**USAGE LOG**) liga ou desliga o registo de
utilização. Está desligado até o ligares.

Com ele ligado, o Perfect'OS escreve o que as tuas mãos fazem num ficheiro em
`PerfectOS/Usage` no cartão: as páginas que abres, toques e rotações que não fizeram
nada numa página, anular, escolhas do MENU e passos de lições. Não escreve nomes de
projetos, samples, plug-ins nem ficheiros. Começa um ficheiro novo de cada vez que o
Perfect'OS arranca. Envia os ficheiros ao programador para mostrar onde o Perfect'OS é
difícil de usar. `tools/usage_report.py` no código-fonte lista o que eles contêm.

## Protetor de ecrã

Com o **Screensaver** definido, o logótipo do Perfect'OS salta pelo ecrã quando os
controlos descansaram esse tempo. Muda de cor em cada margem, e o ecrã baixa para o
segundo nível mais baixo de brilho. Não arranca enquanto o sequenciador toca, uma take
de sample está armada ou a gravar, ou uma renderização corre. Qualquer botão, botão
rotativo, pad ou nota MIDI traz a página de volta, e faz também a sua função.
Desligado por predefinição.

**Screensaver art** define o que salta: **Logo**, ou **Cover**, a capa do kit ou
keygroup da pista escolhida (vê [Expansões e capas](kits-and-sampling.md#expansões-e-capas)).
Uma pista sem capa mostra o logótipo.

## Palette e Font

Em **SCREEN**, prime **Push** em **Palette** ou **Font** para mostrar as escolhas como
cartões. Roda a roda **Data** (ou prime **−**/**+**) para te moveres entre elas. O ecrã
inteiro muda à medida que avanças, por isso vês cada uma na página. Prime **Push** ou
**B3 KEEP** para a manteres, ou **B1 BACK** para voltares à que tinhas.

Paletas: NIGHT (a predefinida), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY, LO-FI e LCD.
A LCD parece o LCD retroiluminado de um sampler antigo: letras escuras num ecrã
verde-acinzentado, sem cor, sempre com o tipo de letra Melodee Pixel. Cada pista mantém
a sua família de cores em todas as paletas, por isso a pista 1 é sempre coral; em DAY e
CANDY as cores são mais escuras para se lerem no ecrã claro. Os pads mantêm as suas
cores.

Tipos de letra: Rubik (o predefinido), Inter Tight, Atkinson, Space Grotesk, IBM Plex e
Manrope, e dois tipos pixel: Melodee Pixel e VT323. O Melodee Pixel só é desenhado em
tamanhos inteiros da sua grelha, para que os seus contornos fiquem nítidos.

![Cartões de paleta](../../images/screens/settingspalette.png)

## Screen Mirror

O caminho mais simples, em todos os firmwares: abre **http://perfectos.local** no
navegador do computador. O separador **Device** mostra o ecrã da MPC em direto no topo.
Nada para definir na MPC.

Em **SCREEN**, com **Screen mirror** ligado, um computador ligado por USB-C pode mostrar
o ecrã da MPC. No firmware 1.3.0.12 a MPC é uma câmara USB. No firmware 1.4 envia, em
vez disso, o ecrã pela rede USB-C: vê [Pela rede](#pela-rede-firmware-14).

### Como câmara (firmware 1.3.0.12)

Um computador ligado por USB-C vê a MPC como uma câmara com o nome **MPC Sample**.
Escolhe-a em qualquer app de câmara (QuickTime Player, OBS, uma videochamada) para
mostrar o ecrã. Macs, computadores Windows e Linux e iPads com USB-C aceitam-na; os
iPhones não aceitam câmaras USB.

**Resolution** define o tamanho da imagem que o computador recebe, e **Frame rate**
quantas imagens por segundo (30 ou 60). Cada tamanho é o ecrã ampliado por um número
inteiro, para que os seus píxeis fiquem quadrados nítidos:

| Resolução | Escala | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | sem compressão | sem compressão |
| 640 x 480 | 2 | sem compressão | JPEG |
| 1280 x 720 | 3, barras pretas dos lados | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

As imagens sem compressão são exatas ao píxel; usa-se JPEG onde o USB não as conseguia
transportar sem compressão. As imagens saem espaçadas por igual, cerca de duas imagens
atrás do ecrã da MPC. Se a imagem parecer mole numa app, escolhe um tamanho maior: a
app estica-a então menos.

Sob as linhas enquanto está ligado: **READY** (o computador tem a câmara), **LIVE** (uma
app mostra-a), **CARD MOUNTED** (a câmara faz pausa enquanto o cartão está montado num
computador, e volta depois). O áudio USB, o MIDI e a rede caem cerca de um segundo
quando o ligas ou desligas ou mudas a resolução.

A MPC nunca desliga a câmara enquanto uma app a mostra. Desligá-la ou mudar a resolução
ou a taxa de imagens espera então, com **IN USE** sob as linhas, até fechares a câmara
nessa app. O SD card access diz **CAMERA IN USE** e não arranca, e uma taxa de
amostragem nova só chega ao computador depois de a câmara ser fechada. Se o Perfect'OS
reiniciar enquanto uma app mostra a câmara, a imagem pára por um momento e depois
continua.

![Screen Mirror em SCREEN](../../images/screens/settingsmirror.png)

### Pela rede (firmware 1.4)

O firmware 1.4 não deixa as apps carregar o driver de kernel da câmara, por isso a MPC
envia, em vez disso, o ecrã como uma transmissão de vídeo pela rede USB-C:

- Num navegador do computador, abre **perfectos.local/mirror**. O ecrã enche a janela,
  com os píxeis nítidos. No canto estão os passos para o OBS e o endereço da
  transmissão: clica nele para o copiares. O canto esconde-se quando o rato descansa;
  move o rato para o trazer de volta.
- No OBS, acrescenta uma **Media Source**, desliga **Local File** e cola
  `http://perfectos.local:8090/stream.mjpg` como entrada. Para píxeis nítidos, clica com
  o botão direito na fonte e escolhe **Scale Filtering** > **Point**. O VLC abre o mesmo
  endereço (**File** > **Open Network**).

Com um [adaptador USB Ethernet](projects-and-files.md#um-adaptador-usb-ethernet) ou
[a internet de um iPhone](projects-and-files.md#a-internet-de-um-iphone), abre
**perfectos.local/mirror** num navegador que já tenha dado o PIN. O OBS e o VLC não
o conseguem dar, por isso precisam do cabo USB-C.

As apps que só aceitam câmaras, como o QuickTime Player ou uma videochamada, não a
veem. A **Virtual Camera** do OBS pode passá-la a elas.

**Resolution** e **Frame rate** funcionam como acima; todos os tamanhos são JPEG. A MPC
faz as imagens ela própria, só enquanto um navegador ou uma app as mostra e só quando o
ecrã mudou. Sob as linhas: **READY** (ninguém a ver) ou **LIVE** (um navegador ou uma app
mostra-o), e o endereço à direita. Nada volta a ligar-se quando o ligas ou desligas ou
mudas a resolução: o áudio USB e o MIDI continuam.

---

Anterior: [Beat-Train](beat-train.md) · [Índice](../GUIDE.md) · Seguinte: [Sair e resolução de problemas](exit-and-troubleshooting.md)
