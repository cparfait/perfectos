# Kits e sampling

Anterior: [Pistas](tracks.md) · [Índice](../GUIDE.md) · Seguinte: [Plug-ins](plug-ins.md)

Um kit tem 128 pads em 8 bancos (A–H). Cada pad toca uma região de um
sample, ou um instrumento com samples. Um projeto guarda tantos samples
quantos couberem na memória. Quando a memória enche, um sample com mais de 2
segundos toca antes a partir do cartão. Um mais curto não é carregado: o seu
pad fica em silêncio e **Memory full** aparece no ecrã.

Para esvaziar um pad, ou para fechar o intervalo que um pad vazio deixa, ver
[Apagar e copiar](basics.md#apagar-e-copiar).

## Stage num kit

Prime **SAMPLE** para abrir o Stage. Num kit, o Stage mostra as páginas do
último pad que tocaste. Toca num pad para o editar, ou mantém **SAMPLE**
premido e prime um pad para o selecionar sem o tocar.

| Tecla | Páginas |
| --- | --- |
| **B1** | **TRIM**, **LAYERS**, **TUNE**, **AMP ENV** |
| **B2** | **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, [**MIDI FX**](instrument-and-midi-tracks.md#midi-fx-em-kits) |
| **B3** | **MIX**, **SENDS**, **FX**, **FILTER**, **FILT ENV** |

Todas as pistas usam as teclas da mesma maneira: **B1** para a origem do
som, **B2** para como toca, **B3** para para onde vai. Prime a tecla acesa
outra vez para passar à sua página seguinte. Cada pista lembra-se da sua
última página. Prime **SAMPLE** no Stage para voltar a **TRIM**. Prime **−**
/ **+** para mudar de banco.

No Basic, um pad de kit tem as sete páginas da aplicação original e os seus
efeitos: **TRIM**, **TUNE** e **AMP ENV** em **B1**, **PLAY** em **B2**, e
**MIX**, **FX**, **FILTER** e **FILT ENV** em **B3**. Os **MIDI FX** do kit
estão em **B2**, depois de **PLAY**. As outras páginas, e o filtro do kit em
**FILTER**, estão no Full (ver [Basic e Full](settings.md#basic-e-full)).

**TRIM**

![TRIM](../../images/screens/trim.png)

- **K1**: início. **K2**: fim. **K3**: ponto de loop.
- Depois de rodares **K1**–**K3**, roda o codificador para mover esse ponto
  em passos finos. Com o zoom ao máximo, um passo é uma amostra (frame).
  Roda-o depressa para ir mais longe.
- **SHIFT** + **K1**–**K3**: zoom nesse ponto.
- **SHIFT** + **B1**: Loop Lock. **SHIFT** + **B2**: Normalize (a forma de
  onda cresce com ele). **SHIFT** + **B3**: Stems (ver [Stems](#stems)).

A forma de onda de um sample estéreo mostra os dois lados, esquerdo por cima
do direito, em todas as páginas do Stage e em Chop.

**LAYERS**: até oito samples num pad. Um pad com um instrumento com samples
não tem página **LAYERS** (ver
[Instrumentos com samples](#instrumentos-com-samples)).

![LAYERS](../../images/screens/stagekitlayers.png)

- **K1**: a camada. A página mostra quatro de cada vez e desloca-se. **K2** /
  **K3**: a velocidade mais baixa e mais alta que a toca.
- **SHIFT** + **K1**: como um toque escolhe camadas: **Velocity** (toda a
  camada no intervalo toca), **Cycle** (a camada seguinte a cada toque),
  **Random**, **Cycle hold** ou **Random hold**, e depois **CC 1** a **CC
  127**. As escolhas hold escolhem como Cycle e Random, mas enquanto o **NOTE
  REPEAT** repete o pad, cada repetição toca a camada que a primeira escolheu
  até largares.
- Com um **CC**, um controlador MIDI escolhe a camada, por exemplo um pedal
  de prato de choque no CC 4 (a primeira escolha **CC** depois das escolhas
  hold é CC 1; roda até **CC 4**). **K2** / **K3** (**CC LOW** / **CC HIGH**)
  definem os valores do controlador que tocam a camada, de 0 a 127. Quando
  escolhes um **CC** pela primeira vez e todas as camadas ainda tocam o
  intervalo inteiro, o intervalo é repartido pelas camadas por ordem: com
  quatro, 0-31, 32-63, 64-95 e 96-127 (prato de choque fechado, um quarto,
  meio e aberto). Até o controlador se mover, toca a primeira camada. Com
  **SEQ RECORD** ligado, o controlador é gravado como uma faixa **CC** no
  Motion e toca de volta com o clip.
- **SHIFT** + **K2** / **K3**: a afinação e o nível da camada.
- **SHIFT** + **B1** (**LOAD**): carrega um sample na camada. **SHIFT** +
  **B2** (**CLEAR**): remove a camada.

**MIX**: **K1** nível (**LEVEL**), **K2** o nível do kit (**KIT LEVEL**),
**K3** pan.

**AMP ENV**: **K1** attack, **K2** decay (release no modo Note On), **K3**
sensibilidade à velocidade. A 100 %, um toque com velocidade 64 toca 6 dB
abaixo de um toque máximo, e toques mais suaves ainda mais baixo. **SHIFT** +
**K2** define se o decay começa a partir do início ou do fim. A partir do
início, um one shot desvanece-se até ao silêncio durante o seu decay; o
sustain é para o modo Note On. **SHIFT** + **K1** define o sustain, **SHIFT**
+ **K3** o release (o decay no modo Note On).

**SENDS**: os sends próprios do último pad. **K1** define o send do pad para
o bus mostrado, **K2** seleciona o bus A–D, **K3** o retorno do bus. Os sends
da própria pista do kit estão no [mixer](mixer-and-effects.md#sends). O send
de um pad é tirado depois do seu Pad FX, nível e pan, e segue o nível, o pan
e o mute do kit. Os pads acendem-se tão fortes quanto o seu send para o bus
mostrado; os pads que não enviam nada ficam escuros. Com o Seq Record
ligado, rodar o send de um pad escreve uma faixa desse pad. Ver
[Sends de pad](mixer-and-effects.md#sends-de-pad) para um exemplo.

![SENDS num kit](../../images/screens/stagekitsends.png)

**FX**: os efeitos próprios do último pad (quatro ranhuras), tocados antes da
cadeia da pista. **K1**–**K3** definem o efeito à vista; mantém **SHIFT**
premido para a sua segunda fila. **−** / **+** passam ao efeito anterior ou
seguinte e ao **+**. Carrega no codificador num efeito para o editar na
página da cadeia do pad (todas as filas, e o ecrã próprio de um plug-in);
**SAMPLE** volta ao Stage. Carrega nele no **+** para abrir o seletor de
efeitos: depois de acrescentares um efeito, ou de premires **B1** (**BACK**),
voltas ao Stage. Toca em **MUTE** para ligar ou desligar o efeito e em
**ERASE** para o remover; **SHIFT** + **ERASE** copia-o. Estas são as teclas
FX do mixer (ver [FX](mixer-and-effects.md#fx)). A página da cadeia do pad em
[Cadeias de efeitos](mixer-and-effects.md#cadeias-de-efeitos) mostra a mesma
cadeia.

![FX num kit: a cadeia própria do pad](../../images/screens/stagekitfx.png)

**TUNE**: **K1** semitons, **K2** afinação fina em cents (−90 a +90), **K3**
Warp (Off, 50–200 %, ou Seq para ajustar o sample ao tempo). **SHIFT** +
**K3** define o número de tempos do sample.

O afinador por baixo da forma de onda mostra a nota que um toque do pad toca
e a quantos cents está dessa nota (âmbar desafinado, verde a menos de 3
cents). Prime **SHIFT** + **B1** (**TUNE**) para definir **K2** de modo a que
essa nota fique afinada; Anular (**SHIFT** + **−**) desfaz. Um sample sem uma
nota única (uma bateria, uma frase, um acorde) mostra **No note**, e **TUNE**
não faz nada. Uma pista keygroup com um só sample também mostra o afinador;
um instrumento com vários samples não.

Num pad cortado numa parte do seu sample, o afinador lê só essa parte e lê-a
de novo quando moves **START** ou **END**. Dois pads que tocam partes
diferentes de um sample podem mostrar notas diferentes. O 16 Levels, os
acordes e as pistas keygroup tocam então a partir dessa nota. Um pad cortado
numa versão anterior mantém aí a sua altura antiga até moveres **START** ou
**END** ou premires **TUNE**.

![TUNE: o afinador lê A, 18 cents abaixo](../../images/screens/tunenote.png)

**PLAY**: **K1** Mono ou Poly, **K2** grupo de mute, **K3** offset de início.
**SHIFT** + **K2**: Pad Link. **SHIFT** + **K3**: crossfade do loop. Os pads
novos são Mono: um toque novo pára o último do pad, também no 16 Levels.
Define Poly para tocar acordes. Um instrumento carregado num pad vazio é
Poly. Por baixo da forma de onda, três painéis mostram as definições:
**VOICES** uma cabeça para Mono, quatro para Poly; **MUTE GROUP** os pads do
banco, os pads do grupo acesos e este pad branco; **OFFSET** uma régua de uma
semicolcheia com o offset de início marcado.

**COLOUR**: os pads do banco, cada um na sua cor; o último pad que tocaste
tem um anel. **K1** ou o codificador mudam a cor desse pad: **Track** (a cor
da pista), uma de 16 cores, ou **Kit** (a cor com que o pad veio de um kit
da MPC; roda até ao fim da lista para a recuperar). Toca noutro pad para lhe
dar cor. Os pads acendem-se nas suas cores em todas as páginas do kit.

![COLOUR](../../images/screens/stagekitcolour.png)

**FOLLOW**: o kit segue o tempo do projeto. **K1** ligado ou desligado, **K2**
o modo (Beats, Tones ou Tape), **K3** como a altura acompanha. Só os loops do
kit acompanham, samples com um ritmo constante; os toques de bateria, mesmo
longos como um prato, mantêm a sua velocidade. Para ajustar um pad sem ritmo
constante, define o seu Warp. A luz de **B2** está acesa enquanto o kit
acompanha.

![FOLLOW](../../images/screens/stagekitfollow.png)

**CLOUD**: o pad selecionado toca como uma nuvem de grãos. Cada pad tem as
suas próprias definições de Cloud. **K1** posição, **K2** tamanho do grão,
**K3** densidade. **SHIFT** + **K1** scan, **SHIFT** + **K2** spread,
**SHIFT** + **K3** Cloud ligado ou desligado. A luz de **B2** está acesa
enquanto o pad toca como nuvem.

![CLOUD](../../images/screens/stagekitcloud.png)

**MIDI FX**: até quatro efeitos que mudam os toques do kit enquanto tocam, ou
acrescentam novos. São do kit inteiro, não do último pad (ver
[MIDI FX em kits](instrument-and-midi-tracks.md#midi-fx-em-kits)).

**FILTER**: o filtro do pad. **K1** cutoff, **K2** ressonância, **K3** tipo
(Off, Classic, LPF2, LPF4, HPF2, HPF4, BPF2, BPF4). Mantém **SHIFT** premido
para o filtro do kit, um filtro depois de todos os pads do kit: **SHIFT** +
**K1** cutoff, **SHIFT** + **K2** ressonância, **SHIFT** + **K3** tipo (LPF2,
BPF2, HPF2). O cabeçalho mostra **KIT** enquanto manténs **SHIFT** premido. A
faixa por baixo da forma de onda desenha os dois filtros: o que os botões
definem a traço contínuo, o outro a tracejado. O filtro do kit está no Full.

![FILTER: o filtro do pad, o filtro do kit a tracejado](../../images/screens/stagekitfilter.png)

**FILT ENV**: **K1** attack, **K2** decay (release no modo Note On), **K3**
profundidade. **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay a partir
do início ou do fim, **SHIFT** + **K3** o release (o decay no modo Note On).

## A página Pads

Mantém **SAMPLE** premido num kit para ver **Pads**: o banco à vista, cada
pad com a sua própria forma de onda. Enquanto o manténs premido, prime um pad
para o selecionar sem o tocar, e roda **K1** altura, **K2** nível, **K3** pan
do último pad. Mantém **SHIFT** premido para ver a tonalidade do projeto no
cabeçalho. **B1**–**B3** abrem as páginas do Stage. No **Step Edit** e no
**Roll**, o editor fica à vista e o cabeçalho nomeia o pad mantido.

![Pads](../../images/screens/pads.png)

## Carregar samples

Prime **SAMPLE SELECT** num kit para abrir o navegador de samples. Prime-o
outra vez para fechar. O cabeçalho mostra o pad onde um ficheiro é carregado
(→ A09), o último pad que tocaste.

O navegador abre no topo do cartão da primeira vez. Depois disso abre onde o
deixaste. Os kits, os keygroups, as pistas de áudio e o resto guardam cada um
a sua pasta.

![O navegador de samples](../../images/screens/samples.png)

| Controlo | Ação |
| --- | --- |
| Codificador, **−** / **+** | Percorrem a lista. |
| **K1** (**JUMP**) | Salta pela lista. |
| **K2** (**END**) | Num sample: abre a vista de trim (ver abaixo). |
| Carregar no codificador | Abre uma pasta, ou carrega o ficheiro no último pad que tocaste. O pad mantém as suas definições. |
| **B1** | Sai de uma pasta. No topo, **CANCEL** fecha o navegador. |
| **B2** | **PREVIEW**: toca cada ficheiro quando passas por ele, como **B2** em Chop. O Perfect'OS guarda esta definição quando reinicias. |
| **B3** | Alterna entre o cartão (**CARD**) e os samples de fábrica da MPC (**INTERNAL**). A tecla nomeia a outra unidade. Cada unidade guarda a sua pasta e linha. A unidade interna é só de leitura. |
| Fader | O nível da pré-escuta. Também muda o ficheiro que está a tocar agora. O Perfect'OS guarda o nível quando reinicias. |
| **SHIFT** + **B3** | **STAR**: marca com estrela o ficheiro sob o cursor, ou tira-lhe a estrela. A luz da tecla mostra se tem estrela. |
| **SHIFT** + pad 1-15 | Carrega o ficheiro no próximo pad vazio. Enquanto **SHIFT** está premido, esse pad pulsa (**SHIFT** + Pad 16 continua a abrir o Project). |
| **ERASE** | Apaga do cartão o ficheiro ou a pasta sob o cursor. O Perfect'OS pergunta primeiro: **B3 DELETE**, **B1 CANCEL**. Em **STARRED** ou **RECENT**: tira o ficheiro dessa lista. O ficheiro fica no cartão. |

### Cortar um sample antes de o carregar

A vista de trim define o início e o fim do sample sob o cursor antes de ele ir
para um pad. Roda **K2** (**END**) num sample para a abrir sobre a lista. Aí
**K1** é **START** e **K2** **END**, como em Trim, e **K3** salta para outro
ficheiro. Mostra o sample inteiro e, por baixo, uma vista mais próxima à volta
do ponto que rodaste por último. O ficheiro no cartão não é alterado: o pad
recebe o início e o fim.

![Cortar no navegador](../../images/screens/samples-trim.png)

1. Passa a um sample e roda **K2** (**END**). Depois **K1** (**START**) move o
   início.
2. Roda o codificador para mover esse ponto em passos mais finos.
3. Carrega no codificador para carregar o sample no último pad que tocaste,
   com o início e o fim definidos. **SHIFT** + pad 1-15 carrega-o no próximo
   pad vazio.

Com **PREVIEW** ligado, a parte que manténs toca uma vez de cada vez que
paras de mover **START**. De cada vez que paras de mover **END**, toca o seu
último segundo.

Enquanto a vista de trim está aberta, um pad toca a parte que manténs, não o
seu próprio som, e passa a ser o pad onde o toque no codificador carrega.
Aberta a partir de **LOAD** de Layers, o sample vai para a camada na mão desse
pad. Com **SEQ RECORD**, 16 Levels, Note Repeat ou o arp ligados, os pads
tocam como sempre.

| Controlo | Ação |
| --- | --- |
| **K1** / **K2** | Início e fim. Na lista, **K2** abre a vista de trim. |
| **SHIFT** + **K1** / **K2** | Zoom no início ou no fim, como em Trim. Qualquer um abre a vista de trim. |
| **K3** (**JUMP**) | Passa a outro ficheiro. A vista de trim fecha. |
| Codificador | Move o ponto que rodaste por último, em passos mais finos. |
| Carregar no codificador | Carrega o sample cortado no último pad que tocaste. |
| Pad | Toca a parte que manténs. O pad passa a ser aquele onde o toque no codificador carrega. |
| **SHIFT** + pad 1-15 | Carrega o sample cortado no próximo pad vazio. |
| **−** / **+** | Passam a outro ficheiro. A vista de trim fecha. |
| **B1** | Fecha a vista de trim sem carregar. |
| **ERASE** | Repõe o início e o fim em todo o sample. **ERASE** + **K1** ou **K2**: só esse. |

Numa pasta, os kits da MPC vêm primeiro, depois os instrumentos, depois as
pastas, depois os samples.

As duas primeiras linhas de `PerfectOS/Samples`, e da pasta de topo do cartão,
são **STARRED** e **RECENT**. Cada uma mostra quantos ficheiros contém.
Carregar abre uma como uma pasta; **B1** volta atrás.

- **STARRED**: os ficheiros a que puseste estrela, por nome. Um ficheiro com
  estrela mostra uma estrela em todas as pastas.
- **RECENT**: os últimos 16 ficheiros que carregaste a partir do navegador,
  o mais recente primeiro.

Cada linha mostra a pasta em que o seu ficheiro está. Um ficheiro apagado ou
movido no cartão fica de fora. O Perfect'OS guarda as duas listas em
`PerfectOS/Starred.txt` e `PerfectOS/Recent.txt`. Carregar num ficheiro MIDI
(um ícone de nota, **MIDI**) põe as suas notas no clip da pista no lugar das
notas que lá estão.

**ERASE** apaga de vez; o anular não traz um ficheiro de volta.

- Uma pasta vai com tudo o que tem dentro.
- Um ficheiro de pista da MPC 3 (`.xty`) ou um programa vai com a sua pasta
  de dados, por isso um keygroup criado por auto sample vai inteiro. Para
  apagar um, prime **ERASE** na sua pasta em
  `PerfectOS/Samples/Keygroups`, ou no seu `.xty` lá dentro.
- Um ficheiro que o projeto aberto usa não é apagado (**IN USE**). Tira-o
  primeiro do seu pad ou pista, ou abre outro projeto.
- Só se podem apagar ficheiros do cartão, e não as pastas do topo do cartão
  nem nada da pasta `PerfectOS` fora de `PerfectOS/Samples`. Os plug-ins
  apagam-se no seletor de plug-ins, os projetos na página Project.

Põe os teus samples em `PerfectOS/Samples` no cartão, ou em qualquer outro
sítio dele. O Perfect'OS lê ficheiros WAV (16, 24 ou 32 bits), MP3, FLAC, Ogg
Vorbis e AIFF, a qualquer taxa de amostragem. Um sample pode ter até 6 horas.
Um com mais de 10 segundos toca a partir do cartão, não da memória: um WAV
diretamente do seu ficheiro, um MP3, FLAC, Ogg ou AIFF a partir de um WAV que
o Perfect'OS faz dele em `PerfectOS/Cache` no cartão. Fazer esse WAV demora um
momento na primeira vez que o sample é carregado; os carregamentos seguintes
reutilizam-no. O teu ficheiro não é alterado. Sem cartão, ou sem espaço nele,
um MP3, FLAC, Ogg ou AIFF longo é lido inteiro para a memória. As linhas de
MP3, FLAC, Ogg e AIFF mostram o seu formato à direita. Uma linha com uma
etiqueta de pad é um sample que este kit já toca. O Perfect'OS também escreve
gravações e edições em `PerfectOS/Samples`. O Perfect'OS não cria pastas no
topo do cartão: tudo o que escreve está em `PerfectOS`.

As versões antigas guardavam samples numa pasta `Samples` no topo do cartão.
Esses ainda carregam. Para arrumar o cartão, move o que lá está para
`PerfectOS/Samples`: os projetos passam então a encontrar os seus samples no
novo sítio.

Para mover samples sem tirar o cartão, liga a MPC a um computador por USB-C e
abre **http://perfectos.local** enquanto o Perfect'OS funciona. Em **Files**,
abre uma pasta e depois larga ficheiros na lista ou prime **Upload**. Prime um
sample para o ouvir no navegador, a seta para o descarregar, o caixote para o
apagar. **Folder** cria uma pasta nova. **Kit folder** envia uma pasta
inteira, e o `.zip` de um kit ou uma expansão da MPC (`.xpn`) pode ser
descompactado pelo caminho (ver
[Enviar um kit a partir da página web](projects-and-files.md#enviar-um-kit-a-partir-da-página-web)).

## Instrumentos com samples

Para tocar um instrumento ao longo das teclas, cria para ele uma
[pista keygroup](instrument-and-midi-tracks.md#pistas-keygroup). Num kit, o
navegador carrega um instrumento num pad. Cada linha tem um ícone de teclado e
o seu tipo à direita.

| Tipo | Ficheiros |
| --- | --- |
| SFZ | `.sfz`, mostrado como **SFZ**. As regiões escolhidas por um controlador (`locc`, `hicc`, por exemplo um prato de choque no CC 4) seguem-no enquanto tocas. |
| Programa keygroup da MPC | `.xpm` (**XPM**), ou `.xty` da MPC 3 (**XTY**) |
| Programa de bateria da MPC | `.xpm`, `.xty` ou o `.xtd` de um kit de bateria da MPC 3 (**XTD**), com um ícone de pads: carregar abre **LOAD KIT** (ver [Carregar bancos de um kit da MPC](#carregar-bancos-de-um-kit-da-mpc)) |
| Expansão da MPC | `.xpn` com uma seta para baixo: instala-se em `PerfectOS/Samples/Expansions` |
| Logic EXS24 / Sampler | `.exs` (**EXS**), com os seus samples na mesma pasta |
| SoundFont | `.sf2` (**SF2**): abre como uma pasta de presets |
| DecentSampler | `.dspreset` (**DS**): abre com os seus controlos como o seu próprio ecrã os define |

![Instrumentos no navegador](../../images/screens/samplesinstruments.png)

Um instrumento é transmitido a partir do cartão. Um feito de ficheiros WAV
abre de imediato: os seus ficheiros tocam como estão. Os samples FLAC, Ogg,
AIFF e SoundFont são descodificados para `PerfectOS/Cache` no cartão da
primeira vez, o que pode demorar um pouco numa biblioteca grande. Depois
disso, o instrumento abre de imediato.

Até 256 notas de instrumento, em todas as pistas em conjunto, são lidas do
cartão ao mesmo tempo. Acima disso, uma nota nova ocupa o lugar da nota mais
antiga já libertada, que se desvanece.

Num pad de instrumento, a página **TRIM** do Stage mostra **ZONES**: as zonas
de tecla e de velocidade do instrumento sobre um teclado. A tecla que tocas
seleciona a zona. **K1** seleciona uma zona, **K2** afina-a e **K3** define o
seu nível, só para este pad. Se o instrumento pedir algo que o Perfect'OS não
toca, isso é nomeado nesta página.

Um instrumento tem as suas camadas de velocidade nas suas zonas, por isso um
pad de instrumento não tem página **LAYERS**: **B1** percorre **ZONES**,
**TUNE** e **AMP ENV**. Carregar um instrumento num pad remove as camadas do
pad.

![ZONES num instrumento](../../images/screens/triminstrument.png)

Para tocar um instrumento afinado num kit, usa **16 LEVELS** com o tipo Scale
ou Tune (ver [16 Levels](#16-levels)). Com o 16 Levels ligado, um teclado MIDI
toca o instrumento com o **TUNE** do pad: o C4 (tecla 60) toca-o como o pad o
toca. Em Zones, o teclado toca-o à sua altura real, como os pads.

Um projeto guardado antes das pistas keygroup abre o pad de instrumento de
cada kit como uma pista keygroup própria, com as suas notas. Um pad de um
programa de bateria da MPC fica no seu kit.

## Expansões e capas

O navegador mostra a capa das expansões da MPC, e de outras bibliotecas de
sons que tenham uma imagem.

Em `PerfectOS/Samples/Expansions` mostra uma expansão de cada vez: a sua capa,
o seu nome, o seu autor, e quantos kits (ícone de pads) e keygroups (ícone de
teclado) contém. Os pontos mostram onde estás na pasta. Roda o botão **Data**
para as percorrer e prime **Push** para abrir uma. Uma expansão sem imagem
mostra as suas iniciais. Um `.xpn` que ainda não está instalado mostra a sua
capa com uma seta para baixo: **Push** instala-o.

Qualquer outra pasta mostra a mesma vista quando pelo menos metade das suas
linhas são expansões (pastas com um `Expansion.xml`, ou ficheiros `.xpn`),
por isso os pacotes guardados numa pasta tua, como `Packs`, também mostram as
suas capas. Uma pasta de samples com uma expansão no meio continua a ser uma
lista.

![A pasta Expansions](../../images/screens/samplesexpansions.png)

Numa pista keygroup, as expansões com keygroups vêm primeiro, e numa pasta os
programas keygroup vêm antes dos kits. Em qualquer outra pista, os kits vêm
primeiro. Settings > SCREEN > **Expansions** define a ordem das expansões:
**Track type** (como acima), **Name**, ou **Maker** (o autor no
`Expansion.xml` da expansão, depois o nome). Track type e Maker precisam de
cada expansão lida uma vez: da primeira vez que uma pasta abre, é listada por
nome. O Perfect'OS lê cada programa para distinguir um kit de um keygroup,
por isso não importa como a expansão se descreve.

Dentro de uma expansão, uma faixa da sua capa corre sobre a lista. As pastas
lá dentro mostram a mesma faixa.

![Dentro de uma expansão](../../images/screens/samplesexpansion.png)

Com o cursor num `.xpn` em qualquer outra pasta, uma folha por baixo da sua
linha mostra a sua capa, nome, autor, programas e tamanho antes de o
instalares.

![Uma expansão antes de ser instalada](../../images/screens/samplesxpn.png)

A capa também aparece em **LOAD KIT**, ao lado dos dados de um keygroup em
**ZONES**, e nas linhas de **STARRED** e **RECENT**, onde ocupa o lugar do
nome da pasta. O **Screensaver art** das Settings pode fazê-la saltar pelo
ecrã (ver [Settings](settings.md#protetor-de-ecrã)).

De onde vem uma capa:

| O quê | A sua capa |
| --- | --- |
| Uma expansão | A imagem que o seu `Expansion.xml` nomeia, senão qualquer JPEG, PNG ou GIF na sua pasta de topo |
| Qualquer outra pasta | Uma imagem chamada `cover`, `folder` ou `artwork` (`.jpg`, `.png` ou `.gif`) |
| Um preset DecentSampler | A sua imagem de fundo; uma pasta de presets usa a do primeiro |
| Um ficheiro | A capa da sua pasta, ou a de uma pasta acima dela dentro de `PerfectOS/Samples` |

## Bancos

Um ficheiro de banco guarda bancos do teu kit, com as definições e os efeitos
dos seus pads: um banco de 16 pads, vários bancos, ou todos os bancos
preenchidos. Os ficheiros de banco são guardados em
`PerfectOS/Samples/Banks`.

### Guardar bancos

1. Abre o navegador de samples e prime **SHIFT** + **SAMPLE SELECT**. **SAVE
   BANK** abre-se com o banco à vista escolhido.
2. Para acrescentar um banco, roda até ao seu cartão e carrega. Carrega outra
   vez para o deixar de fora.
3. Roda até **SAVE** e carrega. Dá nome ao ficheiro e prime **B3** (**SAVE**).

| Cartão | O que faz |
| --- | --- |
| **SAVE** | Guarda num só ficheiro os bancos escolhidos abaixo. |
| **WHOLE KIT** | Guarda num só ficheiro todos os bancos preenchidos do kit. |
| **BANK A** a **BANK H** | Os bancos do teu kit. Carregar escolhe um banco ou deixa-o de fora. Um banco vazio não pode ser escolhido. |

Um kit com um só banco preenchido vai direto ao nome. **B1** (**BACK**) fecha
a folha sem guardar.

### Carregar bancos

- Um ficheiro de um banco: seleciona o banco com **PAD BANK** e depois
  carrega no codificador no ficheiro de banco (o ícone de camadas empilhadas)
  no navegador. Substitui o banco à vista.
- Um ficheiro de vários bancos: carrega no codificador nele. Abre-se **LOAD
  KIT**, e cada banco do ficheiro vai para o banco de onde foi guardado (`from
  A`, `from B`). Muda os cartões como para um kit da MPC (abaixo), depois roda
  até **LOAD** e carrega. **WHOLE KIT** põe cada banco do ficheiro no seu
  próprio banco e esvazia os outros bancos do teu kit.

Um banco de um ficheiro substitui os 16 pads do banco para onde vai.

Um ficheiro de banco nomeia os seus samples e não os contém. Quando um já não
está onde estava, o Perfect'OS procura no cartão um ficheiro com o mesmo nome,
como num projeto (vê
[Samples movidos antes](projects-and-files.md#samples-movidos-antes)). Um sample
que já não está no cartão fica em silêncio.

Num kit ainda sem sons, **LOAD KIT** abre em **WHOLE KIT**: carrega outra vez
para carregar tudo, ou escolhe bancos. Um kit da MPC com um só banco
preenchido carrega de imediato.

![Ficheiros de banco no navegador](../../images/screens/banks.png)

### Carregar bancos de um kit da MPC

**LOAD KIT** põe bancos de um programa de bateria da MPC (`.xpm` ou `.xty`,
um ícone de pads no navegador) em bancos do teu kit. Só os pads preenchidos do
programa são carregados: os outros pads e bancos do teu kit ficam como estão.

![LOAD KIT](../../images/screens/samplesloadkit.png)

1. Seleciona o banco C com **PAD BANK**.
2. Prime **SAMPLE SELECT**, passa ao kit da MPC e carrega no codificador.
   **LOAD KIT** abre-se. **BANK C** diz `from A · 16 pads`: o primeiro banco
   preenchido do kit vai para o banco à vista.
3. Para acrescentar o banco B do kit como o teu banco D, roda até **BANK D** e
   carrega até dizer `from B`.
4. Roda até **LOAD** e carrega (ou prime **B3**, **LOAD**, em qualquer
   cartão). **B1** (**BACK**) fecha a folha e não carrega nada.

O cabeçalho mostra os bancos preenchidos do kit e quantos pads tem cada um.
Roda o codificador para te moveres entre os cartões; carrega nele para
premir um.

| Cartão | O que faz |
| --- | --- |
| **LOAD** | Põe no teu kit os bancos escolhidos abaixo, num só anular. |
| **WHOLE KIT** | Carrega o programa inteiro como o kit da pista, com as cores e os sends dos seus pads, no lugar de todos os pads que tens. |
| **BANK A** a **BANK H** | Os bancos do teu kit. Carregar percorre os bancos preenchidos do programa, e depois nenhum. |

Um cartão a vermelho substitui pads que já tens. **B1** (**BACK**) fecha a
folha sem carregar.

Alguns kits da MPC espalham as camadas de velocidade de um som por vários
pads ligados. Um pad ligado no mesmo banco passa a ser o **Pad Link** do pad
na página **PLAY**. Os pads ligados noutros bancos dão as suas camadas ao
primeiro pad, com a sua própria afinação, volume e pan, para que todas as
camadas toquem a partir desse pad. Um pad ligado noutro banco com um filtro,
envelope ou sends diferentes fica de fora.

### Os efeitos de send de um kit

Um pad pode enviar para um bus (**A** a **D**) ou tocar para uma submistura.
Quando carregas um kit assim de outro projeto ou de um ficheiro de banco, os
efeitos desses buses e submisturas vêm com ele, com os seus níveis, EQ e
compressor.

- Só vêm os buses e as submisturas que os pads carregados usam.
- Se o teu projeto já tem o mesmo, os pads usam-no. Se não, vai para um bus ou
  submistura livre, e os sends dos pads seguem-no. Livre quer dizer que não
  tem efeitos e que nada no projeto o usa.
- Se nenhum estiver livre, os efeitos do teu projeto ficam como estão. Os pads
  tocam sem esse efeito, e uma mensagem diz quantos (`2 pads dry`).
- Os plug-ins nesses buses e submisturas não vêm (`Plug-ins left out`).

Um **UNDO** desfaz o kit e os seus efeitos.

Para carregar um kit sem eles, prime **B2** (**SEND FX**) em **LOAD KIT**: a
sua luz apaga-se. Os pads enviam então para os buses do próprio projeto. A
tecla só está lá quando o kit tem esses efeitos.

![LOAD KIT com SEND FX](../../images/screens/samplesloadkitfx.png)

Os ficheiros de banco têm os efeitos se os guardaste com esta versão ou
posterior.

### Tempo do kit

Quando carregas um kit, o Perfect'OS define o tempo do projeto como o do kit,
para que a sua demo toque à velocidade para que foi feita. O cabeçalho diz,
por exemplo, **Tempo 92 BPM, as the kit**.

- O tempo vem primeiro do nome do kit: um número de 60 a 200 nele, como em
  "Funk 92 BPM" ou "Boom Bap 90". Com vários, conta o último.
- Sem um, o Perfect'OS usa o tempo a que o projeto do kit foi guardado.
- Nada muda quando o kit não tem tempo, quando o projeto já toca a esse tempo,
  ou enquanto o MIDI clock in comanda o tempo (ver
  [MIDI e sincronização](midi-and-sync.md)).

Para voltar ao teu tempo, define-o outra vez (mantém **TAP TEMPO** premido
para a página Tempo, ou mantém **SEQ** premido e roda o codificador).

## Chop

Prime **CHOP** para cortar em slices o sample do último pad. Os pads tocam os
slices: toca num pad para tocar o seu slice e selecioná-lo. Com o Seq Record
ligado, os slices que tocas são gravados (ver
[Gravar slices](#gravar-slices)). Prime **CHOP** outra vez para voltar a
**TRIM**. O Chop não funciona num instrumento com samples.

![Chop](../../images/screens/chop.png)

| Controlo | Ação |
| --- | --- |
| **K1** / **K2** | Início / fim do slice selecionado. |
| **K3** | Tipo de chop: Threshold, Regions, Beats, Manual ou Auto. Um sample ainda sem slices abre no último tipo que escolheste. |
| **SHIFT** + **K3** | A quantidade para esse tipo: limiar, número de slices ou divisão. Em Auto: **SLICES**. |
| Codificador | Move o início do slice selecionado em passos finos (o seu fim depois de **K2**). |
| **SHIFT** + codificador | Move esse corte para o toque seguinte ou anterior. |
| **−** / **+** | O slice anterior / seguinte. |
| **SHIFT** + **K1** / **K2** | Zoom no início / fim do slice. |
| **PAD BANK** | Os 16 slices seguintes nos pads (A: 1–16, B: 17–32, até H). **SHIFT** + **PAD BANK**: os 16 anteriores. Na folha **TO PADS**: o banco onde os slices começam. |
| **B1** (**CANCEL**) | Sai do Chop e repõe os slices como estavam quando o abriste, também no ficheiro WAV do sample. Os pads não são alterados. **UNDO** traz os cortes de volta. Enquanto **CLEAN** separa, **B1** cancela. Para manter os cortes, sai com **CHOP** ou com qualquer outra página. |
| **B2** (**PREVIEW**) | Liga ou desliga ouvir um corte depois de o moveres. O LED mostra que está ligado. Não em Auto, onde **B2** é **CLEAN**. |
| **B3** (**TO PADS**) | Premir: põe os slices nos pads de imediato, com a tua última escolha. Manter premido: abre a folha **TO PADS** para escolher Poly, Mono, Thru ou Kit, o banco e o clip. |
| **SHIFT** + **B1** (**EXTRACT**) | Guarda o slice como um ficheiro novo em `PerfectOS/Samples/Edits` e põe-no no próximo pad vazio. **SHIFT** + **ERASE** faz o mesmo. |
| **SHIFT** + **B2** (**SPLIT**) | Divide o slice em dois. |
| **SHIFT** + **B3** (**MERGE**) | Junta o slice ao anterior. |
| **ERASE** + pad | Retira um slice: junta-se ao anterior (o do pad 1 junta-se ao seguinte), e os pads depois dele descem um. **ERASE** sozinho retira o slice selecionado. |
| **ERASE** + **CHOP** | Retira todos os cortes. |

Cada corte cai num cruzamento por zero, e cada slice faz fade in e fade out
durante 2 ms, para que os slices não estalem. Se um corte em graves ou ruído
ainda estala, define um fade mais longo em Settings > PADS > **Slice fade**.

O pad de um slice toca-o com a afinação e o Warp do pad cortado, como o toca
depois de estar num pad. Uma gravação Manual toca o sample à sua própria
velocidade.

Com mais de 16 slices, os pads mostram o banco do slice selecionado. O banco
aceso e o cabeçalho (**BANK B**) mostram qual. Selecionar um slice com **−** /
**+** move os pads para o seu banco.

### Corrigir um corte

1. Toca no pad do slice. Toca uma vez e o seu início fica selecionado: a
   linha mais larga, com **START** em baixo à esquerda.
2. Roda o codificador para mover o início. O ecrã faz zoom no corte. Quando
   paras, ouves o corte uma vez, de um pouco antes dele até ao slice (com **B2**
   **PREVIEW** ligado).
3. Para saltar o corte de toque em toque, mantém **SHIFT** premido e roda o
   codificador. Os toques são as pequenas marcas ao longo da base da forma de
   onda.

![Corrigir um corte, com zoom](../../images/screens/chopfine.png)

- Para mover o fim do slice, roda **K2**. O codificador move então o fim
  (**END**) até selecionares outro slice. Ouves o último segundo do slice.
- Um salto fica entre os cortes de cada lado. Sem nenhum toque nesse sentido,
  o corte fica onde está.
- O pad seguinte, **−** / **+** ou **K1** / **K2** voltam a afastar o zoom.
  **SHIFT** + **K1** / **K2** definem um zoom teu, que fica.

### Tipos de chop

**Threshold chop**: corta em cada toque pelo menos tão forte como o limiar
(0–100 %: quanto mais alto, menos slices). Um toque é uma mudança no som: uma
bateria, um prato de choque sobre uma nota mantida, ou uma mudança de acorde
com o mesmo volume. Cada corte cai um pouco antes do ataque do toque.

**Regions chop**: corta a região em 2 a 64 slices iguais.

**Beats chop**: o Perfect'OS encontra o tempo próprio do sample e onde caem
os seus tempos quando ele carrega. O Beats corta um slice a cada divisão:
1/16, 1/8, 1/4 (um tempo), 1/2, 1 compasso, 2 compassos ou 4 compassos (um
compasso segue a fórmula de compasso do projeto). Conta a partir do tempo
mais próximo do início da região, por isso uma entrada antes do primeiro
tempo recebe um slice próprio. Uma introdução ou um final livre sem ritmo
constante fica como um só slice. O tempo aparece em cima à direita. Cada
corte cai no toque desse lugar, se houver um. Para cortar no compasso,
define o início da região perto do primeiro tempo do compasso. Um sample sem
ritmo constante usa o tempo do projeto.

**Auto chop**: o Perfect'OS descobre o que o sample é e corta-o em
conformidade. O que encontrou aparece em cima à direita:

- **DRUMS**: um ritmo constante conduzido por bateria.
- **MUSIC**: um ritmo constante conduzido por notas ou acordes.

  Ambos são cortados nos tempos que o Perfect'OS encontra no sample, cada
  corte no toque que está aí: cada tempo, cada 2, 4, 8 ou 16 tempos, ou
  colcheias (cada tempo, e o seu toque mais forte a meio caminho do
  seguinte), o que ficar mais perto de **SLICES**. O tempo também aparece.
- **SHOTS**: sons isolados com silêncio entre eles. Um slice por cada som.
  Cada slice termina onde o seu som termina, e o silêncio fica de fora.
- **HITS**: tudo o resto. Um corte nos toques mais fortes, distribuídos pela
  região, com pelo menos 150 ms de intervalo.

**SHIFT** + **K3** define **SLICES**: 8, 16 (ao início), 32 ou 64, o número de
slices a que o Auto aponta. SHOTS faz sempre um slice por cada som. Nenhum
slice é mais curto do que 80 % de uma colcheia (150 ms onde não há ritmo), e
o Auto mantém os seus cortes a essa distância dos teus cortes à mão.

**B2** (**CLEAN**) no Auto encontra os cortes só nas baterias do sample. Da
primeira vez, o Perfect'OS separa o sample como o **STEMS** faz (com **BEST**
desligado: cerca de 15 segundos para 13 segundos de som); o cabeçalho mostra
**SEPARATING** e o tempo que falta, e **B1** (**CANCEL**) cancela. Depois a
imagem mostra o stem de bateria e os cortes são encontrados nele, por isso os
toques sob acordes ou uma voz também contam. Os pads continuam a tocar o
sample, e **KIT** dispõe o stem de bateria. Prime **B2** outra vez para cortar
a partir do sample. Os quatro stems ficam em `PerfectOS/Samples/Stems`.

Um chop tem no máximo 128 slices: se um tipo precisar de mais, o último slice
vai até ao fim, e o Perfect'OS di-lo.

### Chop Manual

O Manual corta onde tocas nos pads enquanto o sample toca.

![Uma gravação Manual](../../images/screens/chopmanual.png)

1. Define **K3** como Manual. Os cortes que os outros tipos fizeram são
   retirados; os teus cortes à mão ficam (ver [Cortes à mão](#cortes-à-mão)). Sem
   cortes, o pad 1 pisca a vermelho. Para recomeçar num chop com cortes, prime
   **ERASE** + **CHOP**.
2. Toca no pad 1. O sample toca e o pad 2 pisca a vermelho.
3. Toca no pad vermelho em cada toque onde queres cortar. O vermelho passa ao
   pad seguinte. Depois do pad 16, os pads passam para o banco B e o seu pad 1
   pisca a vermelho, até ao banco H (128 slices).
4. Deixa o sample tocar até ao fim. A gravação está feita e os pads tocam os
   slices.

- Enquanto a gravação toca, só o pad vermelho corta. Cada corte move-se para o
  toque mais forte imediatamente antes do teu toque.
- Toca num pad aceso para recuar: o sample toca outra vez a partir desse
  slice, e os cortes depois dele são retirados.
- Para parar uma gravação antes do fim, prime outro botão, roda um botão
  rotativo ou sai do Chop. O vermelho fica no pad seguinte: toca nele para
  continuar a tocar a partir do último corte.
- Anular (**SHIFT** + **−**) desfaz uma gravação inteira.

### Cortes à mão

Um corte que fazes ou moves com **K1**, **K2**, o codificador, **SHIFT** +
**B2** (**SPLIT**) ou uma gravação Manual é um corte à mão. Os cortes à mão
ficam quando mudas o tipo de chop, o limiar, a divisão ou o número de slices.
Aparecem na cor da pista com uma aba em cima. Um corte que retiras com
**ERASE** ou **SHIFT** + **B3** (**MERGE**) fica retirado. Onde um corte
automático cairia mesmo ao lado de um corte à mão, o corte à mão ganha e não
fica nenhuma lasca. **ERASE** + **CHOP** também retira os cortes à mão.

### Slices em pads

Prime **B3** (**TO PADS**) para pôr os slices nos pads de imediato, com a
escolha que fizeste da última vez, a partir do primeiro pad vazio. O Stage
abre-se e uma mensagem diz para onde foram, quantos e como tocam, como
**B01 · 12 POLY**; com **CLIP** ligado, o clip escrito no lugar de como
tocam: **B01 · 12 → A2**. **UNDO** desfaz. Para escolher primeiro, mantém
**B3** premido:

1. Mantém **B3** (**TO PADS**) premido. A folha mostra o número de slices e o
   primeiro pad vazio para onde vão, como **from A05**. Começa na tua última
   escolha.
2. Para começar noutro banco, prime **PAD BANK** (**SHIFT** + **PAD BANK**
   para o banco anterior). A folha mostra o primeiro pad vazio a partir do pad
   1 desse banco, como **from C01**.
3. Roda o codificador até **POLY**, **MONO**, **THRU** ou **KIT**:
   - **POLY**: os slices tocam uns sobre os outros.
   - **MONO**: um slice de cada vez. Os slices partilham um grupo de mute.
   - **THRU**: um slice de cada vez, e cada um toca até ao fim da região, por
     isso o pad de um slice continua o loop a partir daí.
   - **KIT**: um pad por cada som. Os slices que soam igual (os bombos de um
     break, por exemplo) partilham um pad, que recebe o mais longo deles. Os
     bombos vêm primeiro, depois as tarolas, os pratos de choque e o resto. Os
     pratos de choque partilham um grupo de mute. O cartão mostra quantos sons
     há.
4. Carrega no codificador. Os slices vão para os pads vazios a partir desse
   pad, e o Stage abre-se.

Os pads preenchidos são saltados: os slices contornam-nos. Sem nenhum pad vazio
a partir do banco, a folha mostra **FULL FROM C01** e fica aberta.

**B1** (**BACK**) fecha a folha. MONO, THRU e os pratos de choque do KIT usam
o grupo de mute do pad cortado, ou o primeiro livre. Os slices postos em pads
mantêm a afinação, o Warp, o grupo de mute e as outras definições do pad
cortado. Com o Warp em Seq e um número de tempos definido, cada slice mantém o
tempo que esses tempos dão ao pad cortado, por isso toca à mesma velocidade.

O cartão **CLIP** liga ou desliga o clip (carrega no codificador nele). Quando
está ligado, o TO PADS também escreve um clip com uma nota por cada slice onde
ele cai, para que **PLAY** te devolva o loop, agora em pads que podes mudar.
Com KIT, a nota de cada slice toca o pad do seu som. O clip vai para o clip da
pista se estiver vazio, senão para o primeiro vazio, que passa então a tocar.
As notas seguem a maneira como os pads tocam: com Warp ou Follow ao tempo
próprio do loop, senão como foi gravado. Anular desfaz os pads, o clip e qual
clip toca, num só passo. Se o Seq Record estiver ligado, o TO PADS desliga-o
primeiro, para que a gravação seja um passo próprio antes dele.

### Gravar slices

Podes gravar slices num clip diretamente a partir do Chop, como na MPC Sample
original. Os pads do kit ficam como estão: nenhum pad é tomado por um slice.

1. Seleciona o pad e prime **CHOP**.
2. Prime **SEQ RECORD** e depois **PLAY**.
3. Toca nos pads de slice. Cada slice toca com o som do próprio pad
   (afinação, envelope, filtro, efeitos) e é gravado como uma nota desse pad.
   Uma nota dura tanto quanto manténs o seu pad premido. **PAD BANK** chega
   aos slices 17–128.
4. Prime **SEQ RECORD** outra vez para parar a gravação.

Com o Seq Record desligado ou o transporte parado, os pads só tocam os
slices, como antes. Durante uma gravação Manual, os pads continuam a cortar e
nada é gravado.

Uma nota de slice gravada toca o seu slice como o chop está agora. Quando
moves um corte com **K1**, **K2** ou o codificador, as notas desse slice
acompanham-no. No Step Edit e no Roll, a nota mostra o seu pad e slice, como
**A05 · 5**. Uma nota de slice num slice que o chop já não tem fica em
silêncio.

Mudar o tipo ou a quantidade do chop, **SPLIT**, **MERGE**, **ERASE** + pad e
**ERASE** + **CHOP** mudam que parte do sample um número de slice toca.
Quando as notas de slice gravadas usam os slices que mudariam, o Perfect'OS
diz quantas mudaram de som (`3 slice hits changed`), uma vez por visita ao
Chop. Anular (**SHIFT** + **−**) desfaz a alteração.

Uma exportação para a MPC 3 põe cada slice tocado num pad livre do kit e move
as suas notas para lá, como o TO PADS faria. Se o kit não tiver nenhum pad
livre, as notas tocam o pad inteiro, e o Perfect'OS diz quantas.

### Slices no ficheiro WAV

Como na MPC, os slices pertencem ao sample e são guardados no seu ficheiro
WAV. O Perfect'OS também guarda aí o tipo de chop, a sua quantidade e os teus
cortes à mão, para serem mantidos após um reinício. Quando mudas os slices, o
Perfect'OS escreve-os de volta no ficheiro WAV, para que a MPC e outros
projetos que usem o ficheiro vejam os mesmos slices. Os slices feitos numa MPC
carregam com o ficheiro, a partir de um projeto da MPC ou do navegador de
samples. Abrem como um chop Manual, com todos os cortes à mão. **CHOP** em
qualquer pad de um sample cortado mostra os seus slices, com o slice do pad
selecionado. Um sample que não é um ficheiro WAV guarda os seus slices só
enquanto o projeto está aberto.

Cada slice tem o seu próprio início e fim, por isso os intervalos entre slices
ficam. **K1** ou **K2** move um limite sozinho através de um intervalo, e
move os dois slices onde dois slices se tocam.

## Gravar um sample

Prime **SAMPLE RECORD** num kit para abrir **Record**.

![Record](../../images/screens/record.png)

1. Usa **K1** para escolher a fonte, **K2** a duração (Free, Seq, 1–16
   compassos, ou 24 a 128 compassos) e **K3** o limiar.
2. Toca num pad, ou carrega no codificador para gravar no primeiro pad vazio.
   A gravação começa no limiar, ou quando o clip dá a volta se a duração for
   Seq. Para começar de imediato, carrega outra vez no codificador.
3. Toca noutros pads durante a gravação para a cortar aí.
4. Para parar, toca outra vez no pad, prime **STOP** ou carrega no
   codificador. Para parar e abrir **TRIM**, prime **SAMPLE RECORD**.

As gravações são guardadas em `PerfectOS/Samples/Recorded`. Com cartão, uma
gravação pode durar até 6 horas; sem ele, 60 segundos. Com a duração Free,
uma gravação também termina sozinha depois de um período de silêncio.

Em Record, **B1** (**MONITOR**) define a monitorização, **B2** (**FX**) abre
os efeitos da entrada, e **B3** (**PRINT**) abre a folha PRINT para
[congelar a pista](tracks.md#congelar-uma-pista).

O Record é também a página da entrada. **SHIFT** + **SAMPLE** (Input Config,
como está impresso) abre-a; **SHIFT** + **SAMPLE** outra vez volta atrás.
Antes de uma gravação, e por um momento enquanto rodas **K1**, a página mostra
as entradas como fichas: a fonte em uso brilha, com os seus lados (MONO, L +
R, L, R) e uma linha para o indicador. Depois de uma gravação mostra a
gravação. **K1** fonte: Mic, Rear (L, R ou ambos), USB (L, R ou ambos),
Resample, ou qualquer pista com som. **K2** duração, **K3** limiar, **SHIFT**
+ **K3** ganho. Com uma pista como fonte, **SHIFT** + **K1** grava-a **Post
FX** (com a sua cadeia de efeitos) ou **Pre FX**. Numa pista que não é um kit,
os pads tocam a pista.

Enquanto o Record espera, o pad onde o toque no codificador grava pulsa. Com
**SHIFT** premido, pulsa o pad onde o Audio Recall vai. Uma gravação num pad
que tinha um som dá-lhe as definições por omissão; a mensagem diz **pad
reset**, e **UNDO** traz as definições de volta.

- **B1** (**MONITOR**): Off, Auto ou On. Ouves a entrada tão alta quanto a
  gravação vai tocar. Escolher Mic enquanto o altifalante toca define o
  Monitor como Off; escolher outra fonte repõe-no como estava. Com
  auscultadores ou saída de linha ligados, o Monitor fica como está. Enquanto
  o microfone é monitorizado, o altifalante fica em silêncio.
- **B2** (**FX**): abre os efeitos da entrada, até seis efeitos e plug-ins. O
  LED está aceso enquanto houver algum. Aí, **B1** (**RECORD**) volta atrás,
  **B2** é **MONITOR** e **B3** (**REC WET**) grava as gravações com os
  efeitos. Ver
  [Tocar uma guitarra através de efeitos](mixer-and-effects.md#tocar-uma-guitarra-através-de-efeitos).
- **SHIFT** + **B2** (**KNOB FX**): corre o Knob FX na entrada. Liga o Knob FX
  se estiver desligado. Com **SHIFT** premido, o LED está aceso enquanto o
  Knob FX se ouve na entrada. Ouves-o enquanto a entrada é monitorizada, e é
  gravado.

O microfone e as entradas traseiras não podem ser usados ao mesmo tempo.
Enquanto uma pista MIDI usa as entradas traseiras, ou um loop do Looper espera
por uma gravação, grava ou faz overdub a partir delas, a fonte Mic mostra **IN
USE**, está em silêncio e não grava. Enquanto uma usa o microfone e nenhuma
usa as entradas traseiras, Rear mostra **IN USE** do mesmo modo. Um loop que
está vazio, toca ou está parado não ocupa a sua entrada.

![Record antes de uma gravação: as entradas](../../images/screens/inputconfig.png)

Para fazer sampling de uma pista do Perfect'OS, escolhe **Track** como fonte.
Durante a gravação, os pads tocam essa pista.

Numa pista de plug-in, keygroup ou MIDI, **SAMPLE RECORD** grava antes como notas
o que tocas. Vê
[Gravar um instrumento ou uma voz como notas](instrument-and-midi-tracks.md#gravar-um-instrumento-ou-uma-voz-como-notas).

## Audio Recall e Resample

- **Audio Recall** (**SHIFT** + **SAMPLE RECORD**): a entrada é sempre gravada
  num buffer. O Audio Recall põe a última frase no próximo pad vazio depois do
  último pad que tocaste (em Record, pulsa enquanto **SHIFT** está premido). O
  buffer tem 25 segundos; define **Recall length** em Settings (**SAMPLING**)
  como 1, 2 ou 4 minutos para mais. Um buffer mais longo ocupa mais memória (4
  minutos a 48 kHz: cerca de 92 MB), e uma duração nova começa com o buffer
  vazio. Numa pista de plug-in, keygroup ou MIDI, a frase torna-se notas num clip.
- Com **Resample** como fonte do Input Config, o buffer grava a mistura antes
  do **MAIN VOLUME**: os clips a tocar, as mudanças de efeitos e de samples à
  medida que as fazes, e uma entrada que monitorizas através de uma pista de
  áudio, de um loop ou da entrada **AUDIO** de uma pista MIDI. O som de um
  computador por USB-C só vem nele com **USB-C in** em **Tracks** (Settings,
  **AUDIO**): **Direct** toca-o diretamente para as saídas.
- **Resample** (**SHIFT** + **Pad 11**, depois um pad): grava o clip
  selecionado com todas as pistas a tocar para o pad que premes. Um pad que
  tinha um som recebe as definições por omissão (**pad reset**; **UNDO** traz
  as definições de volta). Na página Song, grava a song. Numa pista de plug-in
  ou MIDI, **SHIFT** + **Pad 11** abre antes **AUTO SAMPLE** (ver
  [Auto sample de um plug-in](instrument-and-midi-tracks.md#auto-sample-de-um-plug-in)).
- **Trim Sample** (**SHIFT** + **Pad 13**): guarda a região do pad como um
  ficheiro novo em `PerfectOS/Samples/Edits` e define o pad para toda ela.
- **Save Sample** (**SHIFT** + **SAMPLE SELECT**): guarda o pad como um sample
  novo para qualquer projeto. Escreve um nome e prime **B3** (**SAVE**). O
  ficheiro WAV vai para `PerfectOS/Samples`, com um número quando o nome já
  existe. As suas camadas, tune, warp, envelopes, filtro, Cloud e efeitos
  próprios estão no ficheiro, como se batido uma vez com velocity máxima. Volume,
  pan e sends não. O pad em si não muda. O ficheiro de um pad em loop toca o loop
  duas vezes: volta a ligar **LOOP** onde o usares. Um pad com mais de 2 minutos
  é guardado sem as suas definições.

## Stems

O Stems separa o sample de um pad em quatro samples novos: a sua bateria, o
seu baixo, a sua música (todos os outros instrumentos) e as suas vozes.

1. Seleciona o pad e abre **TRIM**.
2. Prime **SHIFT** + **B3** (**STEMS**). A folha STEMS mostra os pads vazios
   para onde vão os stems, a duração do sample e quanto tempo demora a tarefa.
   **STEMS** no Menu do Stage abre a mesma folha.
3. **B2** (**BEST**) está ligado ao início: os stems são separados até 16 kHz,
   em duas passagens. Desliga-o para uma tarefa cerca de três vezes mais
   rápida que separa até 11 kHz numa só passagem; os agudos acima disso são
   repartidos como a banda abaixo deles.
4. **K1** (**MAKE**) define o que obténs. A folha guarda a tua escolha:
   - **4 stems**: bateria, baixo, música e vozes, um pad cada.
   - **Vocals + instr.**: as vozes num pad, e a bateria, o baixo e a música
     juntos no seguinte (o instrumental).
   - **Vocals** ou **Instrumental**: só isso, num pad.
   - **Drums + rest**: a bateria num pad, e tudo o resto junto no seguinte.
5. Prime **B3** (**SEPARATE**) ou **Push**.

![STEMS](../../images/screens/stems.png)

![STEMS a fazer vozes e um instrumental](../../images/screens/stemstwo.png)

Com **BEST** ligado, um sample de 13 segundos demora cerca de 40 segundos e um
de 60 segundos menos de 2 minutos; desligado, cerca de 15 e 40 segundos.
Podes sair da folha e continuar a tocar enquanto a tarefa decorre. Para a
parar, prime **B1** (**CANCEL**) na folha.

Quando a tarefa termina, os stems ficam nos próximos pads vazios depois do pad
do sample. Cada um toca como o pad do sample: o mesmo início, fim, loop,
afinação, warp, envelope e filtro, e os mesmos slices no Chop. Tocadas em
conjunto, todas as partes devolvem o sample. Um Undo remove-os todos. Os
ficheiros estão em `PerfectOS/Samples/Stems`.

O Stems precisa de um sample de um segundo ou mais e de um pad vazio na pista
para cada parte. Não funciona num instrumento com samples. O **BEST** precisa
de mais memória: quando um sample longo não cabe, o aviso diz **MEMORY FULL**,
ou **BEST OFF FITS** quando cabe com o **BEST** desligado.

## 16 Levels

Toca em **16 LEVELS** para espalhar o último pad (ou a última nota de uma
pista de plug-in) pelos 16 pads. Toca outra vez para voltar atrás. O 16
Levels não tem página própria: a página à vista fica.

Mantém **16 LEVELS** premido para o configurar a partir de qualquer página.
Os cartões mostram **LEVELS** (o tipo) e os seus dois extremos, **LOW** e
**HIGH**.

![16 LEVELS premido: Velocity](../../images/screens/levels.png)

Roda **K1** enquanto manténs **16 LEVELS** premido, ou prime **SHIFT** + **16
LEVELS**, para escolher o tipo:

- **Velocity**: cada pad toca mais forte, do pad 1 ao pad 16.
- **Filter** (kits): cada pad abre mais o filtro.
- **Tune**: cada pad toca um semitom mais alto. A altura original está no pad
  4.
- **Scale**: cada pad toca a nota seguinte da escala do projeto. **K2**
  (**ROOT**) define a fundamental, **K3** (**SCALE**) a escala.
- **Zones** (um pad com um instrumento): cada pad toca uma tecla que tem som
  no instrumento, a mais grave no pad 1, por isso um instrumento de bateria ou
  de percussão tem cada toque num pad. As teclas sem som são saltadas. Com
  mais de 16 teclas, mantém **16 LEVELS** premido e prime **−** / **+** para
  as 16 seguintes. Num instrumento com um som por tecla, como um kit de
  bateria, o 16 Levels abre em Zones quando Scale ou Tune estava escolhido.
- **Chords**: cada pad toca um acorde da progressão de acordes da pista, com o
  único sample do pad em cada nota do acorde. Mantém **16 LEVELS** premido e
  roda o codificador para escolher uma progressão do cartão: as próprias do
  Perfect'OS em `PerfectOS/Progressions`, e os ficheiros `.progression` das
  expansões da MPC. **K2** (**KEY**) move a progressão para outra tonalidade e
  **K3** (**VOICING**) define como as notas se distribuem. Um kit toca os
  primeiros 16 acordes; os pads sem acorde ficam escuros. Numa pista de
  instrumento, os acordes são os do banco à vista, como na disposição Prog da
  página Keys.

Enquanto manténs **16 LEVELS** premido, **B1**–**B3** são as suas teclas.
Mudam com o tipo:

| Tipo | B1 | B2 | B3 |
| --- | --- | --- | --- |
| Qualquer tipo menos Chords | **SCALE** | **CHORDS** | |
| Chords | **SCALE** | **FILE** | **SET** |

- **SCALE** e **CHORDS** escolhem esse tipo e ligam o 16 Levels, numa só
  pressão.
- **FILE** lista os ficheiros de progressão no cartão, uma pasta de cada vez:
  primeiro as suas pastas, depois os seus ficheiros. Abre na pasta do ficheiro
  que a pista toca. Roda o codificador até uma pasta e carrega, ou prime **B3**
  (**OPEN**), para ver o que há nela. **B1** (**BACK**) sobe uma pasta; no
  topo fecha a lista e deixa a progressão como estava. Roda o codificador até
  um ficheiro e carrega, ou prime **B3** (**PICK**). O ficheiro que a pista
  toca tem um visto. As tuas progressões e as suas pastas estão no topo, com
  **Progressions** (a pasta `Progressions` do cartão) e **Expansions**. Podes
  largar **16 LEVELS** enquanto a lista está aberta.
- **SET** cria um acorde teu. Toca no pad onde o acorde vai. Depois **K1**
  (**ROOT**), **K2** (**CHORD**: m7, maj9, 7sus4 e assim por diante) e **K3**
  (**INVERSION**) definem-no; toca no pad para o ouvir. **B3** (**DONE**)
  guarda a progressão e espera pelo pad seguinte. **B1** (**BACK**) repõe o
  acorde como estava; premido outra vez, sai de SET. Uma pista sem progressão
  começa uma nova, chamada Mine 1, Mine 2 e assim por diante, em
  `PerfectOS/Progressions`. Uma progressão de outra pasta é guardada aí como
  uma cópia.

Com Chords ligado, manter **16 LEVELS** premido mostra o acorde de cada pad,
disposto como os pads. A primeira etiqueta do cabeçalho diz **CHORDS** em
todas as páginas enquanto os pads tocam acordes.

Para Velocity, Filter e Tune, **K2** (**LOW**) define o valor do pad 1 e
**K3** (**HIGH**) o do pad 16. Mantém **16 LEVELS** premido e prime **−** /
**+** para mudar a oitava em Scale, Tune e Chords. Largar depois de manter
premido não liga nem desliga o 16 Levels.

Em Scale e Chords, um sample que contém uma só nota, como uma nota de baixo,
uma nota cantada ou uma nota de sintetizador, toca a partir dessa nota, por
isso o pad 1 toca a fundamental da tonalidade. Um stab de acorde toca a
partir da fundamental do seu acorde. O Perfect'OS encontra a nota quando o
sample é carregado ou gravado. Uma bateria ou uma frase toca como se fosse um
C, tal como os samples de projetos guardados com versões mais antigas.

Enquanto o 16 Levels está ligado num pad de kit, um teclado MIDI toca esse
pad em todas as teclas. Num sample que contém uma só nota, cada tecla toca a
sua própria nota. Noutros samples e num instrumento, o C4 (tecla 60) toca o
sample como o pad o toca, com o **TUNE** do pad. Em Zones, um instrumento toca
à sua altura real.

![16 LEVELS premido: Scale](../../images/screens/levelsscale.png)

## Loop, reverse e Note On

Estes atuam no último pad a partir de qualquer página:

- **LOOP**: o loop do pad. Cada toque passa ao seguinte: **On**, **Ping-pong**,
  **Quantum**, **Off**.
- **SHIFT** + **LOOP**: inverte o pad.
- **SHIFT** + **CHOP**: alterna entre Note On (toca enquanto premido) e One
  Shot.
- **SHIFT** + **Pad 15** (Warp): Time stretch ou Pitch para o kit.

**On** toca até **END** e volta a partir do ponto de loop.

**Ping-pong** toca até **END**, volta ao ponto de loop e sobe de novo. Os pontos
de inversão não precisam de crossfade, por isso **SHIFT** + **K3** em **PLAY**
está vazio.

**Quantum** segura o fim do som. O ataque e o decay tocam como foram gravados,
depois a cauda continua ao nível que tinha, enquanto o pad tocar: até largares no
modo Note On, até voltares a bater no pad como One Shot. Usa-o para transformar
uma nota de baixo, um acorde ou um prato num som sustentado.

- **END** em **TRIM** define onde a cauda é segurada. Puxa-o para mais cedo para
  uma cauda mais alta e mais brilhante.
- O Perfect'OS encontra o loop sozinho, e outra vez quando moves **START** ou
  **END**. **TRIM** mostra a parte segurada como uma faixa. O ficheiro do sample
  não muda.
- Um som sem cauda para segurar, como um toque curto, mostra **No loop** e toca
  uma vez. O mesmo num pad invertido e num com **CLOUD** ligado.
- Num pad com camadas, só a camada 1 é segurada.

**TRIM** mostra o loop do pad em baixo à esquerda: um anel para **On**, duas
setas para **Ping-pong**, **∞** para **Quantum**. Um projeto MPC 3 exportado da
Song tem ambos como loops simples.

![TRIM: a Quantum loop holds the tail](../../images/screens/trimquantum.png)

---

Anterior: [Pistas](tracks.md) · [Índice](../GUIDE.md) · Seguinte: [Plug-ins](plug-ins.md)
