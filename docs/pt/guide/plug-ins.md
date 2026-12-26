# Plug-ins

Anterior: [Kits e sampling](kits-and-sampling.md) · [Índice](../GUIDE.md) · Seguinte: [Pistas de instrumento e MIDI](instrument-and-midi-tracks.md)

O Perfect'OS aloja plug-ins VST3, LV2, CLAP e VST2, instrumentos e efeitos. Os
plug-ins CLAP e VST2 de 64 bits também podem ser [MIDI FX](#plug-ins-midi-fx).
O Perfect'OS também toca [módulos Schwung](#módulos-schwung), sintetizadores e
efeitos feitos para o Ableton Move.

## O que funciona

Põe os plug-ins em `PerfectOS/Plugins` no cartão (a pasta `Plugins` dentro da pasta
`PerfectOS` no nível superior), em quaisquer subpastas. As versões anteriores liam
uma pasta `Plugins` no nível superior do cartão: move o seu conteúdo para
`PerfectOS/Plugins`. Os projetos guardados com uma versão anterior encontram lá os
seus plug-ins.

O seletor de plug-ins abre em `PerfectOS/Plugins` (o cabeçalho diz **PLUGINS**) e,
depois disso, na pasta e na linha em que o deixaste. Os instrumentos e os efeitos lembram cada um a sua pasta, e a
lista de MIDI FX tem a sua própria lista. Depois de um reinício, o seletor volta a
começar no topo. Prime **B1** (**BACK**) para
subir uma pasta, até ao topo do cartão, para carregares um plug-in guardado noutro
sítio do cartão. No topo do cartão, o cabeçalho diz **CARD** e **B1** diz
**CANCEL**.

O Perfect'OS carrega plug-ins feitos para o processador ARM da MPC:

- Bundles VST3 com uma build `Contents/aarch64-linux/`.
- Bundles LV2 (pastas `.lv2`) feitos para Linux ARM de 64 bits (aarch64).
- Plug-ins CLAP (ficheiros `.clap`) feitos para Linux ARM de 64 bits (aarch64). O
  Surge XT precisa da sua pasta de dados: põe `SurgeXTData` (a pasta
  `resources/data` do código-fonte do Surge XT, da mesma versão) ao lado de
  `Surge XT.clap`. Sem ela, o Surge XT não tem presets nem wavetables.
- Pastas de plug-ins MPC, com o nome `Maker - VST - Name`: a pasta de um
  `-mpc-sdk.zip` (o formato de plug-ins da Akai, com um `plugin.json`), ou uma
  pasta [Open MPC](https://open-mpc.github.io) (um `.so` VST2 com um
  `plugin-meta.xml`). O Perfect'OS abre a build de 64 bits quando a pasta tem uma,
  senão a de 32 bits. Os dados do plug-in (samples, skins, presets) são lidos do
  cartão. Os plug-ins guardados em `VST2 Plugins` no topo do cartão, onde a MPC
  Sample 1.4 os lê, também carregam: prime **B1** (**BACK**) até ao topo do cartão
  e abre `VST2 Plugins`.
- Ficheiros `.so` VST2 para ARM de 64 bits (aarch64), ou ARM de 32 bits (armv7). Os
  plug-ins de 32 bits correm num processo de ponte separado. Se um falhar, só a
  ponte pára.

A maioria dos plug-ins comerciais não tem build para Linux ARM. O seletor mostra
esbatidos os plug-ins que não podem funcionar, com o motivo.

O Perfect'OS traz as bibliotecas de que os plug-ins muitas vezes precisam, ao lado
dos seus próprios ficheiros: libsndfile, libsamplerate e FFTW. Um plug-in que
precise de outra biblioteca mostra **MISSING LIBRARY** quando abre.

Os sintetizadores Melodee são plug-ins Open MPC:

| Plug-in | Som |
| --- | --- |
| **Melodee Poly** | Dois osciladores com sync e ruído, filtro ladder de quatro polos, duas envolventes, LFO, poly mod, glide, unison, drift. Oito vozes. |
| **Melodee PD** | Phase distortion com oito formas de onda, duas linhas, envolventes DCW e DCA. Oito vozes. |
| **Melodee Chip** | Voz chip com ring e sync, LFO de largura de pulso, crush e um filtro multimodo. Seis vozes. |

Cada um tem presets de fábrica, pressão do pad e a sua própria matriz de
modulação. São transferências gratuitas: [Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest), [Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) e
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest). De cada versão, transfere o
`-mpc-sample.zip` e copia-o para `PerfectOS/Plugins`. Da próxima vez que o seletor
de plug-ins abrir, o Perfect'OS descompacta-o, apaga o zip e lista a pasta do
plug-in (por exemplo `Ellic Studio - VST - Melodee Poly`). Um zip que não possa ser
descompactado fica, esbatido, com **Won't unzip** (ou **Card full** quando o cartão
não tem espaço para ele). Os zips noutras pastas do cartão ficam como estão. Outras
versões de plug-ins MPC instalam-se da mesma maneira: copia o seu `-mpc-sdk.zip`
para `PerfectOS/Plugins`.

Para instalar um plug-in sem mexer no cartão, liga a MPC a um computador com USB-C
e abre **http://perfectos.local** (ou **http://192.168.155.1**) enquanto o
Perfect'OS está a funcionar. Em **Device**, larga o `-mpc-sample.zip` em
**Plug-ins** e prime **Install**. O Perfect'OS descompacta-o em `PerfectOS/Plugins` e
o cabeçalho mostra **Plug-in installed**. Um seletor de plug-ins aberto lista-o logo.
Para remover um, prime o botão de apagar na sua linha em **Installed**. A mesma
página atualiza o Perfect'OS: larga o zip da versão em **Update**, prime **Send** e
depois prime **INSTALL** na MPC. Os seus separadores **First steps** e **Manual**
têm este manual.

Uma build nova de um plug-in que uma pista usa assume o lugar sozinha. Copia-a por
cima do ficheiro antigo no cartão (a partir desta página, pelo acesso ao cartão, ou
de qualquer outra maneira) e um momento depois de a cópia terminar o Perfect'OS
abre-o de novo, com o som que tinha. O cabeçalho mostra o nome do plug-in e
**RELOADED**. Essa pista fica em silêncio enquanto o plug-in abre. O Perfect'OS só
olha para o ficheiro do próprio plug-in (a biblioteca de um bundle), não para as
pastas ao lado: depois de as alterares, escolhe o plug-in outra vez com **SAMPLE
SELECT**.

### Obter mais plug-ins

O Perfect'OS transfere plug-ins da lista da Ellic Studio: os sintetizadores
Melodee, MPC Plaits, Neural Amp Modeler e os efeitos do GreasyCratez com os seus
painéis. A lista é assinada, e o Perfect'OS verifica a assinatura e cada
transferência antes de instalar o que quer que seja.

Precisa de um cartão na MPC e de internet, seja pelo computador (vê
[Partilhar a internet do computador](#partilhar-a-internet-do-computador)), por
[um adaptador USB Ethernet](projects-and-files.md#um-adaptador-usb-ethernet) ou
por [um iPhone](projects-and-files.md#a-internet-de-um-iphone).

**Na MPC**, abre o seletor de plug-ins para um slot de instrumento ou de efeito.
A lista principal termina com **Get more**. Carrega no codificador em cima dele: a
MPC lista os plug-ins para esse slot. Os efeitos do GreasyCratez estão na pasta
**GreasyCratez**.

![Get more, with a download in progress](../../images/screens/getmore.png)

- Roda o codificador para percorrer a lista. Carrega nele para ler sobre o
  plug-in; carrega outra vez para voltar.
- **B3** (**INSTALL**) instala o plug-in enquanto a song toca. A sua linha mostra
  quanto já foi.
- Depois de instalado, **B3** diz **LOAD**: carrega o plug-in no slot para que
  abriste o seletor.
- **B3** diz **UPDATE** quando há outra versão. Os ficheiros que juntaste à pasta
  do plug-in ficam.
- **B2** (**REMOVE**) remove o plug-in do cartão, depois de confirmares. A
  pergunta diz se os ficheiros que juntaste ficam ou também vão. Vão com um
  plug-in que tenhas copiado para o cartão tu próprio. Se a pergunta disser que
  ficam e o cartão mudar antes de confirmares, de modo que iriam, nada é removido:
  a MPC diz **Card changed** ou **Not removed**. Prime **B2** outra vez.
- **B1** (**BACK**) volta atrás.

**No navegador**, abre **http://perfectos.local** e clica em **Mais plug-ins** (Get more), depois
em **Ellic Studio**. Pesquisa, ou clica em **Instruments**, **Effects**,
**GreasyCratez**, **Installed** ou **Updates** para reduzir a lista.
**Install**, **Update** e **Remove** fazem o mesmo que na MPC, e **Update all**
instala as atualizações, exceto as de plug-ins que copiaste para o cartão tu
próprio: clica em **Update** em cada um desses. Carrega o plug-in na MPC, a partir
do seletor de plug-ins.

Se uma linha disser **Its panel is missing**, o efeito funciona sem o seu próprio
ecrã. Clica em **Install again** para transferir o painel; na MPC, carrega no
codificador em cima do plug-in e prime **B3** (**INSTALL AGAIN**).

**Atualizar um plug-in em uso.** Um momento depois da atualização, o Perfect'OS
abre o plug-in outra vez, com as suas definições, e o cabeçalho mostra o nome e
**RELOADED**. Enquanto abre, uma pista que o toca fica em silêncio, e um efeito
deixa passar o som sem o alterar.

**Um plug-in removido em uso.** O projeto aberto continua a tocar o plug-in até
ele ter de abrir outra vez, por exemplo quando carregas o projeto de novo. Então o
seu slot fica e mostra **NOT INSTALLED**: um instrumento fica em silêncio, um
efeito deixa passar o som sem o alterar. O projeto guarda as definições do
plug-in. Instala o plug-in outra vez e carrega o projeto de novo para o
recuperares.

Sem internet, a lista é a que a MPC leu pela última vez, e diz a sua idade.

## Plug-ins de instrumento

1. Escolhe uma pista vazia com **PAD BANK** + pad. O Stage mostra os tipos de
   pista. Um projeto novo abre na pista 1 com os tipos de pista.
2. Roda o codificador até **Plugin** e prime-o. O seletor de plug-ins abre.
3. Roda o codificador até um plug-in e prime para o carregar.

![O seletor de plug-ins](../../images/screens/plugins.png)

O seletor marca cada plug-in com o seu formato (VST3, LV2, CLAP, VST2, ARMV7,
SCHWUNG) e
mostra um teclado para os instrumentos ou cursores para os efeitos. Um visto marca
o plug-in carregado. Um bundle com muitos plug-ins aparece como uma só linha com
uma contagem; prime para o abrir. **K1** salta pela lista.

**ERASE** apaga do cartão o plug-in ou a pasta sob o cursor. O Perfect'OS pergunta
primeiro (**B3 DELETE**, **B1 CANCEL**) e a anulação não o traz de volta. Um
plug-in que o projeto aberto usa não é apagado. Para remover um plug-in com os seus
dados (o Surge XT com os seus patches), apaga a sua pasta. Na lista de MIDI FX,
**ERASE** numa linha com um alfinete só tira o plug-in da lista (vê
[Plug-ins MIDI FX](#plug-ins-midi-fx)).

**Stopped Perfect'OS** numa linha: o Perfect'OS parou enquanto o seletor olhava
para esse plug-in. O seletor não o volta a abrir sozinho. Premir continua a
carregá-lo. Se abrir, a linha aparece como antes.

![Um bundle de plug-ins, aberto](../../images/screens/pluginsbundle.png)

Para mudar o plug-in de uma pista, prime **SAMPLE SELECT** na pista.

Na página **PRESETS** do Stage, **K1**–**K3** são **FILTER**, **ECHO** e **SPACE** em
todos os plug-ins (vê
[Stage numa pista de plug-in](instrument-and-midi-tracks.md#stage-numa-pista-de-plug-in)).

**EDIT**: depois de escolheres um plug-in, o Stage abre em **EDIT**, a última página
sob **B1**. Um plug-in que desenha o seu próprio ecrã mostra-o em **PANEL**, a
primeira página sob **B1**, e o Stage passa para lá assim que o plug-in está aberto
(vê [O ecrã próprio de um plug-in](#o-ecrã-próprio-de-um-plug-in)).

![EDIT: os parâmetros de um plug-in](../../images/screens/pluginedit.png)

- A página mostra os parâmetros do plug-in em filas de três, cada um sobre o seu
  potenciómetro: **K1**, **K2**, **K3**. A fila que os potenciómetros rodam está
  elevada, nas cores deles. Um potenciómetro que ainda não chegou ao valor do seu
  parâmetro aparece ténue, com um ponto branco onde o potenciómetro está.
- Os parâmetros do plug-in vêm em páginas, nomeadas no canto superior esquerdo; os
  pontos à direita mostram que página está aberta. As páginas são as do próprio
  plug-in (os separadores de skin de um plug-in Open MPC, as páginas de um plug-in
  CLAP), depois os seus grupos de parâmetros.
- Roda o codificador para passares à fila de três seguinte. Prime **−** / **+** para
  ires à página anterior ou seguinte.
- Uma página com uma envolvente (attack, decay, sustain, release) ou um filtro
  (cutoff e ressonância) desenha-a por cima da fila.
- Um ficheiro de página define as páginas à mão: que parâmetros, a sua ordem, nomes
  mais curtos e uma imagem. Põe-no em `PerfectOS/Plugin Pages/` no cartão; alguns
  plug-ins trazem o seu, e o Perfect'OS tem um para o Neural Amp Modeler. O formato
  está em [Ficheiros de página de plug-ins](../../PLUGIN_PAGES.md).
- Um ficheiro de página pode trazer uma skin: a arte do próprio autor para a
  página, com os seus botões e cursores a rodar com os valores. Nos controlos que
  **K1**–**K3** rodam, um ponto branco mostra onde um potenciómetro está até chegar
  ao valor. Settings > SCREEN > **Plug-in screens** desliga as skins e os ecrãs
  próprios dos plug-ins para todos os plug-ins.
- **SHIFT** + codificador avança o parâmetro rodado por último por um dos seus
  próprios valores.
- **ERASE** + um potenciómetro repõe o seu parâmetro no predefinido do plug-in.
- Mantém **SHIFT** premido em **PRESETS**, **PANEL** ou **EDIT** para as teclas
  próprias do plug-in. **SHIFT** + **B1** (**PLUG-INS**) abre o seletor, como
  **SAMPLE SELECT**. **SHIFT** + **B2** (**PRESETS**) abre os presets do plug-in,
  quando tem alguns. Escolher outro plug-in no seletor substitui de imediato o que
  está em uso, numa pista ou num slot de efeito. **SHIFT** + **−** (anular) traz o
  antigo de volta com as suas definições.
- Todos os plug-ins ouvem o Play e o Stop do Perfect'OS, o tempo e o ponto na
  música, por isso o seu próprio sequenciador só toca enquanto o Perfect'OS toca.
  **SHIFT** + **B3** (**TRANSPORT**) define se o plug-in ouve o Play e o Stop. A sua
  luz está ligada por predefinição. Desliga-a num plug-in com sequenciador ou
  arpejador próprio, para que só as notas da pista o toquem. Continua a seguir o
  tempo.

**Presets**: roda o codificador até um preset e prime para o carregar. A página
continua aberta, por isso podes tocar cada preset à vez. **K1**–**K3** continuam a
definir os três parâmetros mostrados em **EDIT**. **B1** volta atrás. Prime o
codificador na página **PRESETS** do Stage, ou prime **SHIFT** + **B2**, para abrir a
mesma lista. Cada carregamento de preset é um passo de anulação: **SHIFT** + **−**
(anular) traz de volta o som anterior, incluindo as edições feitas à mão, depois de
o plug-in abrir de novo.

![Presets do plug-in](../../images/screens/pluginpresets.png)

Um plug-in que guarda os seus presets em pastas (a maioria dos plug-ins CLAP) lista
primeiro as pastas, cada uma com o número de presets que tem. Prime para abrir uma
pasta; **B1** sai dela. Um visto marca o preset carregado e a pasta em que está. A
lista abre na pasta do último preset escolhido.

![Presets em pastas](../../images/screens/pluginpresetfolders.png)

Os plug-ins LV2 também listam os seus presets. Os ficheiros de preset próprios de
uma pasta de plug-in MPC (os ficheiros `.xpl` na sua pasta `Presets`) listam-se
depois dos programas do plug-in, numa pasta **Presets**, ou no topo quando o
plug-in não tem programas próprios. Um ficheiro de preset com o mesmo nome que um
dos programas do plug-in não é listado duas vezes. Os presets de um plug-in CLAP, e
os ficheiros de preset de um plug-in MPC, aparecem um momento depois de ele
carregar; até lá a página diz **LOOKING**. Da primeira vez, o Perfect'OS lê todos os
ficheiros de preset, o que demora um pouco num plug-in com milhares. Guarda o que
leu em `PerfectOS/Plugin Data/.cache`, para que mais tarde só leia ficheiros novos
ou alterados.

O projeto guarda o estado de cada plug-in, por isso os presets e as edições voltam
quando carregas o projeto.

## Plug-ins de caixa de ritmos

Um plug-in de caixa de ritmos que nomeia as suas vozes (por exemplo as caixas de
ritmos Open MPC) define os pads da sua pista em **Drums**: o pad 1 do banco A toca a
nota 36, a disposição de drum rack da MPC e da maioria das DAWs. Cada pad mostra a
voz que toca. Para qualquer outro plug-in de bateria, define **K3** em Drums em
**Keys**.

![Keys com a disposição Drums](../../images/screens/keysdrums.png)

## Plug-ins de efeitos

Numa cadeia de efeitos (vê [Cadeias de efeitos](mixer-and-effects.md#cadeias-de-efeitos)),
abre o seletor de efeitos e escolhe a última família, **Plug-ins**. As cadeias de
pista, submistura, bus, entrada, master e loop aceitam plug-ins.

![Um plug-in de efeito numa cadeia de pista](../../images/screens/rackplugin.png)

Prime o codificador no slot de um plug-in de efeito para abrir a sua folha.
**PRESETS** abre os seus presets, quando tem alguns. **TRANSPORT** funciona como
**SHIFT** + **B3** no Stage de uma pista de plug-in. A cadeia própria de um pad de kit
e o Knob FX não aceitam plug-ins.

Um plug-in de efeito que desenha o seu próprio ecrã desenha-o sob os slots (vê
[O ecrã próprio de um plug-in](#o-ecrã-próprio-de-um-plug-in)).

Um loop, um eco ou uma reverberação num plug-in de efeito continua a soar depois
de a song parar. Prime **STOP** outra vez para acabar com ele.

![A folha de um plug-in de efeito](../../images/screens/rackpluginsheet.png)

### Sidechain

Um plug-in de efeito com uma entrada de sidechain pode ouvir nela outra pista ou
um bus, por exemplo um EQ dinâmico na pista 3 que segue o kick da pista 1.

1. Abre os parâmetros do plug-in de efeito.
2. Roda o codificador para além da última linha até à página **SIDECHAIN**.
3. Roda **K1**, **KEY**: **Off**, uma pista 1-16 ou um bus A-D.

A key é ouvida como por um compressor com key: uma pista tal como sai da sua
cadeia e nível, um bus depois da sua cadeia. Enquanto **KEY** está em **Off**, a
entrada de sidechain está em silêncio.

| Formato | Entrada de sidechain |
| --- | --- |
| CLAP | A sua segunda entrada de áudio |
| Efeito VST2 com quatro entradas, também os de 32 bits | Entradas 3 e 4 |
| VST3, LV2 | Ainda nenhuma |

## Plug-ins MIDI FX

Um plug-in pode ser um dos [MIDI FX](instrument-and-midi-tracks.md#midi-fx) de uma
pista. Recebe as notas da pista e reenvia as notas a tocar. Pode alterá-las,
acrescentar-lhes ou tocar notas próprias.

1. No Stage de um kit ou de uma pista de plug-in, keygroup ou MIDI, prime **B2** até
   aparecer **MIDI FX**.
2. Prime o codificador no **+**.
3. Roda o codificador até **Plug-ins** e prime. A lista de MIDI FX abre.
4. Roda o codificador até um plug-in e prime para o carregar. **B1** (**CANCEL**)
   fecha a lista.

![A lista de MIDI FX](../../images/screens/pluginsmidifx.png)

A lista tem os plug-ins de `PerfectOS/Plugins` que dizem ser MIDI FX. Da primeira
vez, o Perfect'OS abre os plug-ins do cartão para os encontrar, o que demora cerca
de 5 segundos. As linhas vão entrando à medida que são encontradas. Mais tarde só
abre os novos e os alterados.

**ALL PLUG-INS**, a última linha, abre a pasta `Plugins`, para um MIDI FX que não
está na lista. Um que escolhas aí é acrescentado à lista, com um alfinete. **ERASE**
numa linha com um alfinete tira o plug-in da lista. O ficheiro fica no cartão.
**ERASE** numa linha sem alfinete apaga o plug-in do cartão, e pergunta primeiro. Um
plug-in que o projeto usa não é apagado, nem um de vários num bundle.

Os plug-ins CLAP e VST2 de 64 bits funcionam como MIDI FX. Os plug-ins VST3, LV2 e
VST2 de 32 bits ainda não. **ALL PLUG-INS** mostra-os esbatidos.

![O ecrã próprio de um plug-in MIDI FX sob os slots](../../images/screens/stagemidifxplugin.png)

Um plug-in que desenha o seu próprio ecrã desenha-o sob os slots. Qualquer outro
mostra os seus parâmetros, três de cada vez. Roda o codificador para os três
seguintes.

| Controlo | Ação |
| --- | --- |
| **K1**–**K3** | Os três parâmetros no ecrã |
| **SHIFT** + **K1**–**K3** | Os segundos valores do plug-in, quando o seu ecrã tem alguns; senão os mesmos três |
| Premir o codificador | A página completa do plug-in. Prime **B2** para a fechar. |
| **SHIFT** + premir o codificador | A folha: **CHANGE**, **PRESETS** (quando o plug-in tem alguns), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| Toque em **MUTE** | Plug-in desligado ou ligado |
| Toque em **ERASE** | Remove o plug-in da cadeia |

Na sua página completa, o codificador, o seu toque e **−** / **+** são do plug-in.
Na página completa de um módulo Schwung, **SHIFT** + carregar no codificador
também é do módulo: abre a folha a partir da página MIDI FX. Uma página também
pode receber toques em **MUTE** e **ERASE** e acender os pads (os pads de um kit
mantêm as suas próprias luzes). Os pads continuam a tocar a pista. Um plug-in sem
ecrã próprio mostra aí as suas páginas de parâmetros, e premir fecha a página.

**TRANSPORT** define se o plug-in ouve o Play e o Stop, como **SHIFT** + **B3** faz
numa pista de plug-in.

- Um plug-in pode tocar notas próprias, também enquanto o Perfect'OS está parado. O
  Stop termina as notas que soam; um plug-in que não segue o Stop pode começar
  novas depois dele. **BYPASS**, **REMOVE** ou dar mute à pista silencia-as.
- Num kit, um plug-in toca os pads (vê
  [MIDI FX em kits](instrument-and-midi-tracks.md#midi-fx-em-kits)).
- Numa pista MIDI com um **DELAY** −, as notas próprias de um plug-in podem sair
  menos cedo do que as do clip.
- Um plug-in que não envia notas silencia a pista. Um instrumento ou um efeito de
  áudio escolhido em **ALL PLUG-INS** faz isto.
- Um plug-in que não está no cartão, ou que não abre, deixa passar as notas sem
  alteração. O projeto guarda as suas definições.
- Um plug-in MIDI FX corre à taxa de amostragem do Perfect'OS. Um plug-in MPC que
  conta o seu próprio tempo a 44,1 kHz corre depressa demais a 48 ou 96 kHz. Põe
  Settings > AUDIO > **Sample rate** em 44.1 kHz.

Para autores de plug-ins: [MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md)
no Sample Plugin SDK tem três exemplos: Octaver, Pulse e Drum Euclid, que toca um
kit.

## Os plug-ins que vêm com o Perfect'OS

Quando arranca pela primeira vez com um cartão, o Perfect'OS põe estes plug-ins
gratuitos em `PerfectOS/Plugins`. Não há nada para transferir.

| Plug-in | Para que serve |
| --- | --- |
| **SLIP** (instrumento) | Faz scratch a um sample com o fader. |
| **Orbit** (instrumento) | Um pad toca um acorde inteiro: 100 estilos, arpejos, strums. Não precisa de samples. |
| **Melodee Poly** (instrumento) | Sintetizador de estilo analógico para baixos e pads, com presets. |
| **Melodee PD** (instrumento) | Sintetizador de phase distortion: baixos, piano elétrico, cordas. |
| **Melodee Chip** (instrumento) | Sons de consolas de jogos. |
| **hdslave MoonBass** (instrumento) | Sintetizador de baixo. |
| **hdslave TB-MPC-3-P-0** (instrumento) | Linha de baixo acid que se escreve sozinha, na pasta `hdslave TB-303`. |
| **Rhythm Slicer** (efeito) | Corta um som mantido ou um loop num ritmo: **Speed**, **Cutoff**, **Space**. |
| **Loopsy** (efeito) | Looper com até oito camadas, anular e envelhecimento de fita. |
| **Neural Amp Modeler** (efeito) | Capturas de amplificadores de guitarra (vê [Neural Amp Modeler](#neural-amp-modeler)). |
| **HS Effects** (efeitos) | Saturador, channel strip, compressor de bus e mais (vê [HS Effects](#hs-effects)). |

- Uma pasta de plug-in que apagues não volta, e uma que já lá tivesses posto não é
  substituída. Uma atualização do Perfect'OS traz versões mais recentes.
- A licença e o manual de cada plug-in estão na sua pasta. São trabalho dos seus
  autores: o Perfect'OS não é feito nem apoiado por eles.

Para fazer scratch com o **SLIP**:

1. Carrega o **SLIP** numa pista de plug-in. Está vazio no início.
2. Toca num pad, prime o codificador, escolhe um ficheiro WAV e prime outra vez para
   o carregar nesse pad.
   No navegador, cada WAV toca quando paras nele.
3. Prime **SHIFT** + pad 9 e roda o codificador até **Mod Wheel**: o fader fica
   com ele (**B2** soltava-o). Se o fader estiver desligado, **B3** liga-o.
   **SHIFT** + pad 9 fecha a página.
4. Mantém o pad premido e move o fader.

O Perfect'OS também põe o **GeneralUser GS** em `PerfectOS/Samples/Instruments`, um
SoundFont de S. Christian Collins com os 128 instrumentos General MIDI e kits de
bateria. Abre-o no navegador como uma pasta e carrega um preset numa pista
keygroup.

## HS Effects

Os **HS Effects** são os efeitos de estúdio do HenrySkillz D.S.B (Drums. Sample.
Bass.), de Henry Skillz, sob a licença MIT. Incluem HS Saturator, HS Channel Strip,
HS Bus Compressor, HS Pump, HS Heat, HS Para EQ, HS Crush, HS Bass Focus e HS Tube
Strip.

Quando arranca, o Perfect'OS copia `HS Effects.clap` para `PerfectOS/Plugins` no
cartão, se ainda lá não estiver ou se a cópia que lá está não tiver o mesmo tamanho
(uma mais antiga). Encontras os efeitos com os outros plug-ins de efeitos: numa
cadeia de efeitos, na família **Plug-ins** do seletor de efeitos.

O Perfect'OS não é feito nem apoiado por Henry Skillz. Vê `THIRD_PARTY.md` no
código-fonte para saberes de onde vêm os HS Effects.

## O ecrã próprio de um plug-in

Alguns plug-ins desenham a sua própria página na MPC Sample. O Perfect'OS mantém
**B1**–**B3** e não desenha nada sobre os botões do plug-in: o plug-in mostra onde um
potenciómetro está até chegar ao seu valor. **K1**–**K3** rodam os três parâmetros
que ele nomeia. Com o Knob FX ligado, **K1**–**K3** continuam a ser do plug-in na sua
página completa e voltam a ser do Knob FX quando a deixas.

- **Numa pista de plug-in**: no Stage, **B1** percorre **PANEL** (a sua página),
  **PRESETS**, **EDIT** (as páginas do Perfect'OS dos seus parâmetros). **PANEL**
  vem primeiro: a pista abre na página própria do plug-in, presets e tudo, quando
  escolhes o plug-in e quando voltas à pista. Na sua página, o codificador, o seu
  toque e **−** / **+** são do plug-in. Uma página com uma lista própria (uma cadeia
  de efeitos dentro do plug-in) também pode receber toques em **MUTE** e **ERASE**:
  **MUTE** liga ou desliga o item aceso, **ERASE** remove-o, e **ERASE** acende-se
  enquanto pode. Mantido com pads, **MUTE** continua a dar mute a pistas. Um
  plug-in também pode acender ele próprio os pads, por exemplo para mostrar que pads
  têm um sample; as funções de pad do próprio Perfect'OS (**MUTE** mantido, Pad FX,
  os pads de **SHIFT**) continuam a acender-se como de costume.

![PANEL: a página própria de um plug-in](../../images/screens/stagepluginpanel.png)

- **Como efeito**: numa cadeia, o plug-in desenha tudo sob os slots, sem cartões.
  Premir abre a sua página completa; **B3** ou **SHIFT** + premir volta atrás (na página de um módulo Schwung, só **B3**).
  **SHIFT** + **B3** (**OPTIONS**) abre a folha do slot, como em todos os efeitos de
  uma pista, submistura, bus, loop ou do master.

![A faixa própria de um plug-in de efeito](../../images/screens/rackpluginscreen.png)

![Premir: a sua página completa](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** desligado: as páginas do próprio
  Perfect'OS para todos os plug-ins.

A página de um módulo Schwung (os seus menus, listas e até oito botões) funciona
com os comandos da própria MPC, em **PANEL**, na página completa de um efeito e na
de um MIDI FX:

| Comando | Ação |
| --- | --- |
| Codificador | A página seguinte; num menu ou numa lista, a linha seguinte |
| Carregar no codificador | Abre o que está por baixo: um menu, uma lista, as secções da página |
| **B1** | **BACK** enquanto um menu, uma lista ou as secções estão abertos: sobe um nível. No topo, **B1** mantém a sua própria função. |
| **K1**–**K3** | Três dos botões da página. Os cartões sob a página dão-lhes o nome; as pintas mostram quais três: 1–3, 4–6, 7–8. Um potenciómetro apanha um valor antes de o rodar. Numa lista, um potenciómetro percorre-a. Num ficheiro, um potenciómetro abre os ficheiros da pasta, e aquele em que está carrega um segundo depois de o potenciómetro parar. |
| **−** / **+** | Os três anteriores ou seguintes, numa página ou numa página desenhada aberta ao carregar; depois do último, a página seguinte (antes do primeiro, a anterior). Num menu ou lista, uma linha. |
| **SHIFT** + codificador, carregar, **K1**–**K3** | As funções **SHIFT** do próprio módulo |

Um nome que a página peça, uma pesquisa ou o nome de um preset, abre o ecrã de
nomes do Perfect'OS: **OK** dá o nome à página, **CANCEL** deixa-o como estava. Um
texto que o ecrã de nomes não consiga conter por inteiro (uma letra acentuada, ou
mais de 31 carateres) abre antes o teclado do próprio módulo, para nunca ser
cortado. Guardar em My Presets continua a usar o teclado do próprio módulo: o
codificador escolhe uma letra, carregar escreve-a, **B1** cancela.

Para autores de plug-ins: [Ecrãs de plug-ins](../../PLUGIN_SCREENS.md).

### Um ecrã instalado à parte do plug-in

Um ecrã de acompanhamento dá a um plug-in VST2 uma página própria sem alterar o
plug-in. Instala o zip do ecrã como o de um plug-in: em **Plug-ins** em
**http://perfectos.local**, ou copiado para `PerfectOS/Plugins/`. O Perfect'OS põe a
pasta do ecrã em `PerfectOS/Plugin Screens/` no cartão. Um zip com o plug-in e o seu
ecrã instala os dois. Também podes copiar tu as pastas para lá.

- Aparece em **PANEL** como o ecrã próprio de um plug-in, quando o plug-in não tem
  nenhum.
- O Perfect'OS verifica se o ecrã é para esse plug-in e se todos os parâmetros que
  usa estão onde ele espera. Quando um não está, o Perfect'OS mostra as suas
  próprias páginas e diz porquê em `PerfectOS/Plugin Screens/problems.txt`.
- Um ecrã que deixa de funcionar é fechado: as páginas do Perfect'OS voltam com um
  aviso, e o plug-in continua a tocar.
- Apaga a pasta do ecrã para voltares às páginas do Perfect'OS. Os projetos nunca
  precisam do ecrã.

Para autores de ecrãs: [Ecrãs de acompanhamento](../../PLUGIN_COMPANIONS.md).

## Módulos Schwung

[Schwung](https://github.com/charlesvestal/schwung) é um sistema de módulos para o
Ableton Move. Os seus sintetizadores, efeitos de áudio e efeitos MIDI tocam no
Perfect'OS. Instala-os na própria MPC, em **Get more** no seletor de plug-ins, ou
no separador **Get more** da página web, e depois escolhe-os como escolhes um
plug-in.

### Instalar um módulo

1. Liga a MPC ao computador por USB-C e partilha a internet do computador com a
   MPC (vê
   [Partilhar a internet do computador](#partilhar-a-internet-do-computador)).
2. Abre **http://perfectos.local** e clica em **Mais plug-ins** (Get more), depois em
   **Schwung**. O separador lista o catálogo da Schwung.
3. Pesquisa, ou clica em **Synths**, **Audio FX**, **MIDI FX**, **Installed** ou
   **Updates** para reduzir a lista.
4. Clica em **Install**. Os módulos de que ele precisa são instalados primeiro.

A MPC instala um módulo de cada vez, no cartão, e o separador mostra quanto já
foi. Podes fechar a página entretanto e continuar a tocar: instalar, atualizar e
remover módulos não para a song. Os módulos só se instalam com o cartão na MPC,
não enquanto o SD card access o empresta ao computador.

- **Update** instala a versão mais recente de um módulo, **Update all** todos.
  Os ficheiros que juntaste à pasta de um módulo ficam.
- **Remove** apaga a pasta de um módulo do cartão, incluindo os ficheiros que
  juntaste, depois de confirmares. Um módulo de que outro módulo instalado precisa
  fica: remove esse primeiro. Um projeto aberto com o módulo continua a tocá-lo
  até fechares o projeto. Aberto outra vez, o projeto mantém o slot do módulo, em
  silêncio, com **NOT INSTALLED**: instala o módulo outra vez e abre o projeto de
  novo para o recuperares com as definições.
- **Check again** lê o catálogo outra vez. Sem internet, o separador mostra o
  catálogo tal como a MPC o leu pela última vez, e a sua idade.

Os módulos precisam de internet para serem encontrados e instalados, não para
tocar. Um módulo que use a internet, como o Radio Garden, precisa da internet do
computador enquanto toca.

**Install from a file**, por baixo da lista, recebe o arquivo de um módulo
(`.tar.gz` ou `.tgz`) que transferiste no computador: larga-o na página ou clica
para o escolher. A MPC não precisa de internet para isso. Os módulos de que ele
precisa não vêm com ele: instala-os também.

### Instalar a partir da MPC

A pasta **Schwung** do seletor de plug-ins termina com **Get more**, mesmo antes de
haver algum módulo instalado. Carrega no codificador em cima dele: a MPC lista os
módulos da Schwung para o slot para que abriste o seletor. O instrumento de uma
pista lista sintetizadores, um slot de efeito efeitos de áudio, um slot MIDI FX
efeitos MIDI. Os módulos já instalados também estão na lista, e no fim os que não
podem correr nesse slot, como os que só correm no Move.

- Roda o codificador para percorrer a lista. Carrega nele para ler sobre o
  módulo: o que faz, quem o fez, a versão e o que precisa (ficheiros teus, um
  Python próprio e o seu tamanho, outro módulo que instala primeiro). Roda o
  codificador para ler mais; carrega outra vez para voltar.
- **B3** (**INSTALL**) instala o módulo. A sua linha mostra quanto já foi
  (**Downloading 1.3 of 3.4 MB**, depois **Installing**). A song continua a tocar.
  Instala outros entretanto: esperam a sua vez (**Queued**). Também podes sair da
  lista; o cabeçalho diz **Installing** até acabar.
- Depois de instalado um módulo, a mesma tecla diz **LOAD**: carrega o módulo no
  slot para que abriste o seletor. Nada carrega sozinho.
- **B3** diz **UPDATE** num módulo com uma versão mais recente.
- **B2** (**REMOVE**) remove um módulo instalado do cartão, depois de confirmares.
  Um módulo de que outro módulo instalado precisa fica: a MPC diz qual, e removes
  esse primeiro. Um projeto que toque o módulo continua como depois de o removeres
  na página web.
- **B1** (**BACK**) volta ao seletor.

Um módulo que só corre no Move, ou que não corre na MPC, aparece a cinzento e diz
porquê quando o abres. Não tem tecla de instalação.

Sem internet, a lista é o catálogo tal como a MPC o leu pela última vez, e diz a
sua idade. **INSTALL** diz então como a MPC fica online: com o cabo USB ligado e o
computador a partilhar a internet (em baixo). **TRY AGAIN** pergunta outra vez.
Sem nenhum catálogo lido, a lista mostra os mesmos passos.

Sem cartão, **Get more** diz **Needs a card**: os módulos ficam no cartão.

### Partilhar a internet do computador

A MPC não tem Wi-Fi: fica online através do computador a que está ligada por
USB-C. Liga a partilha uma vez. O separador **Get more** mostra estes passos quando
a MPC não tem internet.

Partilha só com a rede USB da MPC: não também com o Wi-Fi, nem como ponte. Todos
os dispositivos na rede com que partilhas poderiam chegar à MPC.

**macOS**

1. Abre **System Settings**, depois **General**, depois **Sharing**.
2. Clica no **i** ao lado de **Internet Sharing**.
3. Em **Share your connection from**, escolhe como o teu Mac está online, por
   exemplo Wi-Fi.
4. Em **To devices using**, liga apenas a rede USB que apareceu quando ligaste a
   MPC.
5. Clica em **Done** e depois liga **Internet Sharing**.

**Windows**

1. Prime Windows+R, escreve `ncpa.cpl` e prime Enter.
2. Clica com o botão direito na ligação com que o computador está online, como o
   Wi-Fi, e escolhe **Properties**.
3. No separador **Sharing**, marca **Allow other network users to connect through
   this computer's Internet connection**. Não uses **Bridge Connections**.
4. Se pedir uma **Home networking connection**, escolhe a rede USB que apareceu
   quando ligaste a MPC. Clica em **OK**.

**Linux**

1. Abre as definições de rede e encontra a ligação com fios que apareceu quando
   ligaste a MPC (`nm-connection-editor` mostra-a na maioria dos ambientes).
2. Nas suas definições **IPv4**, define o método como **Shared to other
   computers** e guarda.
3. Desliga essa ligação e liga-a outra vez, ou desliga o cabo e volta a ligá-lo.

A MPC encontra a internet em cerca de um minuto. **Try again** no separador
pergunta logo.

- O endereço do computador no cabo muda quando a partilha começa ou para.
  **http://perfectos.local** abre em ambos os casos, até cerca de um minuto depois
  da mudança. Enquanto um Mac partilha, **http://192.168.155.1** não abre.
- Um Mac pode ficar sem endereço no cabo quando desligas a partilha. O Perfect'OS
  desliga então a rede USB da MPC e liga-a outra vez, cerca de meio minuto depois,
  como faria se desligasses o cabo. Se perfectos.local continuar sem abrir, vê
  [Resolução de problemas](exit-and-troubleshooting.md#resolução-de-problemas).
- Enquanto o computador partilha, a página web responde só a esse computador. A
  partilha de ficheiros, e o Screen Mirror pela rede enquanto está ligado,
  respondem a qualquer dispositivo na rede com que o computador partilha. Um
  dispositivo feito para copiar os endereços do teu computador poderia mesmo assim
  chegar à página.

### Tocar um módulo

Os módulos instalados estão na pasta **Schwung** do seletor de plug-ins, no topo de
**PLUGINS**: **Synths**, **Audio FX** e **MIDI FX**, cada uma enquanto houver um
desse tipo instalado. As suas linhas dizem **SCHWUNG**.

- Um sintetizador é o instrumento de uma pista: escolhe-o como qualquer
  [plug-in de instrumento](#plug-ins-de-instrumento).
- Um efeito de áudio vai para uma cadeia de efeitos: abre no seletor de efeitos
  **Plug-ins**, depois **Schwung** (vê [Plug-ins de efeitos](#plug-ins-de-efeitos)).
- Um efeito MIDI vai para o MIDI FX de uma pista: a lista MIDI FX tem todos os
  instalados (vê [Plug-ins MIDI FX](#plug-ins-midi-fx)). No seletor de plug-ins
  aparece esbatido, com **MIDI FX only**.

Os módulos desenham as suas próprias páginas, usadas com os comandos da MPC (vê
[O ecrã próprio de um plug-in](#o-ecrã-próprio-de-um-plug-in)). O projeto guarda as
definições de cada módulo. Como em qualquer plug-in, o anular e o motion não
abrangem os botões de um módulo. Os sintetizadores e os efeitos de áudio correm a
44.1 kHz: a 48 ou 96 kHz o Perfect'OS converte-os, como faz com os plug-ins Open
MPC. Os efeitos MIDI correm à taxa do próprio Perfect'OS.

Um módulo que ouve a entrada, como Belt-In ou Smack-In, ouve a fonte que escolheste
no Record (**Mic**, **Rear** ou **USB**, esquerda ou direita) com o ganho definido
aí (vê [Kits e sampling](kits-and-sampling.md)). Só o faz enquanto Settings >
AUDIO > **Sample rate** for 44.1 kHz: a 48 ou 96 kHz ouve silêncio. Com
**Resample** ou uma pista como fonte também ouve silêncio, e os efeitos na entrada
não estão no que ele ouve.

Os sintetizadores grandes feitos para o Move, como Helm, Vial e Surge XT, podem
usar a maior parte da potência da MPC: se o som falhar, toca menos notas ou
[congela a pista](tracks.md#congelar-uma-pista).

### Webstream

O Webstream pesquisa no YouTube, SoundCloud, archive.org e Freesound, vasculha
caixas de discos no Discogs e toca o que encontra. Precisa de Python para cada
pesquisa e cada reprodução, e a MPC não o tem, por isso o Webstream traz o seu
próprio Python: instalá-lo instala também esse Python, na sua pasta no cartão. Os
seus **Details** dizem o que traz: cerca de 26 MB a mais para transferir e cerca
de 41 MB no cartão. Atualizar o Webstream volta a buscar esse Python; remover o
Webstream remove-o. O Perfect'OS prepara-o uma vez, ao instalar, por isso a
instalação demora um pouco mais do que a transferência. A preparação usa por um
momento cerca de 160 MB da memória da MPC, além dos 300 MB que o Perfect'OS
mantém livres; se não houver, a instalação para com **Not enough memory to prepare
its Python**: tenta outra vez com menos módulos e plug-ins carregados.

Um Webstream instalado por um Perfect'OS anterior, ou copiado para o cartão, não
tem Python: carrega, mas não consegue pesquisar nem tocar. A sua linha di-lo:
clica em **Install again**.

O Webstream precisa da internet do computador (vê
[Partilhar a internet do computador](#partilhar-a-internet-do-computador))
enquanto pesquisa e toca: chega aos sites que pesquisa e, ao instalar, ao GitHub,
de onde vem o seu Python. Mesmo instalado a partir de um ficheiro, vai buscar o
Python, por isso partilha primeiro a internet.

Duas das suas fontes precisam de uma chave tua, gratuita, escrita nas definições
do módulo: no separador **Get more**, em **Schwung**, clica em **Details** na
linha do Webstream, escreve-a em **Settings** e clica em **Save**. O Perfect'OS
guarda-a no cartão, na pasta `secrets` do Webstream, e não a volta a mostrar;
**Clear** apaga-a. Atualizar o Webstream mantém-na. O Webstream lê-a ao arrancar,
por isso uma chave guardada é usada a partir do próximo carregamento do Webstream.

- **Crate Dig** precisa de um token do Discogs: sem ele, o Discogs recusa as
  pesquisas. A ajuda do próprio Webstream diz que é opcional, mas na MPC não é.
  Cria um em discogs.com, com a sessão iniciada: **Settings**, **Developers**,
  **Generate new token**. Escreve-o em **Discogs Token**.
- **Freesound** precisa de uma chave de API. Pede uma, com a sessão iniciada em
  freesound.org, em freesound.org/apiv2/apply, e escreve-a em **FreeSound API
  Key**.

YouTube, SoundCloud e archive.org não precisam de chave.

O Webstream é grande: ao carregar, os seus programas (ffmpeg, o seu Python e os
outros) são copiados para a memória da MPC, cerca de 390 MB. Se mostrar **Not
enough memory for it**, vê
[Quando um módulo não carrega](#quando-um-módulo-não-carrega).

### Onde os módulos guardam os ficheiros

Os módulos, e tudo o que guardam, ficam no cartão em `PerfectOS/Schwung`, nunca no
armazenamento interno da MPC. Sem cartão, nada se instala.

| Pasta | Conteúdo |
| --- | --- |
| `PerfectOS/Schwung/modules/` | Os módulos, uma pasta cada, em `sound_generators`, `audio_fx` e `midi_fx` |
| `PerfectOS/Schwung/presets/` | O que guardas em **My Presets** de um módulo, uma pasta por módulo |
| `PerfectOS/Schwung/UserData/` | O que os módulos guardam ao lado da Schwung no Move, como `UserLibrary` |
| `PerfectOS/Schwung/` | Definições e dados que os módulos guardam, em `config`, `cache` e outras pastas |

Um módulo que precise de ficheiros teus (bancos de sons, dumps de ROM, samples)
di-lo na sua linha no separador, com a pasta onde vão: a sua própria pasta,
`PerfectOS/Schwung/modules/<kind>/<module>/`. Depois de instalado, **Open the
folder in Files** abre essa pasta no separador **Ficheiros**. Copia os ficheiros
para lá, ou com SD card access ou partilha de ficheiros. Os módulos que leem a
User Library do Move encontram-na em `PerfectOS/Schwung/UserData/UserLibrary`.

### Não na MPC

- **Move only**: as ferramentas e os módulos de overtake tomam conta dos pads,
  passos e ecrã do Move. O separador lista-os no fim, em **Move only**, e não os
  instala.
- **Can't run here**: alguns módulos mostram isto na sua linha, com o motivo, por
  exemplo um que faz falhar o Perfect'OS, precisa de uma parte do Move que a MPC
  não tem, ou precisa de uma Schwung mais recente do que a que o Perfect'OS traz.
  O separador não os instala. Structor, StreamRTSP e AirPlay estão entre eles. A
  MPC não tem Avahi, de que o AirPlay precisa.

### Quando um módulo não carrega

O seletor mostra esbatido um módulo que não pode carregar, com o motivo. Um módulo
que não abre mostra **WON'T OPEN** na sua página, com o motivo. Um slot cujo
módulo já não está no cartão mostra **NOT INSTALLED**, na página FX, na página MIDI
FX e na página do próprio módulo. **WON'T OPEN** é para um módulo que existe mas
não abre.

- **NOT INSTALLED**: a pasta do módulo não está no cartão, por exemplo porque foi
  removido, ou o cartão é outro. Volta a pô-la, ou instala-o outra vez (vê
  [Instalar um módulo](#instalar-um-módulo)), e depois carrega o projeto de novo.
  O slot mantém as definições entretanto.

- **Not enough memory for it**: um módulo é copiado para a memória da MPC ao
  carregar, e o Perfect'OS mantém 300 MB livres. A maioria dos módulos é pequena;
  o Radio Garden ocupa cerca de 133 MB, o Webstream cerca de 390 MB. Remove módulos
  ou plug-ins de que o projeto não precise (um módulo carregado em duas pistas é
  copiado uma vez) e escolhe-o outra vez.
- **Needs Schwung's v2 API**: o módulo foi feito para uma Schwung mais antiga.
  Procura uma versão mais recente.
- **No dsp library**: falta o código de som na pasta do módulo. Instala-o outra
  vez.

## Neural Amp Modeler

O simulador de amplificador do próprio Perfect'OS é o efeito **Amp sim** da família
Dirt. Para capturas de amplificadores e pedais, o plug-in
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler) vem
com o Perfect'OS. Toca ficheiros `.nam` com uma IR de coluna, e vem sem capturas.
Põe os ficheiros que ele toca em `PerfectOS/Plugin Data/Neural Amp Modeler`:

- `Models`: capturas `.nam`, em pastas se quiseres.
- `IRs`: respostas de impulso de coluna (`.wav`).

O Perfect'OS cria as duas pastas da primeira vez que o plug-in abre. Os ficheiros
acrescentados mais tarde aparecem da vez seguinte que abrir.

Carrega-o como plug-in de efeito numa cadeia de pista. A sua primeira fila é
**Model**, **Cab** e **Output**; roda **K1** ou **K2** para escolheres um ficheiro. A
segunda fila é **Bass**, **Middle** e **Treble**. **Slim** define o tamanho a que uma
captura A2 toca: 0 (lite) corre em cerca de um sexto de um bloco na MPC, o completo
custa cerca de quatro vezes isso. O Perfect'OS deixa-o como o definiste. Uma IR de
coluna com mais de 8192 samples é cortada aí.

O plug-in TONE3000 toca as suas capturas de amplificador ao tamanho que o seu preset
ou o projeto guardado dá, lite ou completo. O completo usa cerca de três vezes o
processador do lite e pode estalar. O TONE3000 lê os seus presets de
`.config/TONE3000/Presets` em `PerfectOS/Plugin Data`.

## Plugin Data

Os plug-ins guardam as suas definições e presets em `PerfectOS/Plugin Data` no
cartão, organizado como uma pasta pessoal de Linux. A maioria usa lá uma pasta
`.config` oculta. Num Mac, prime Cmd-Shift-. no Finder para a mostrar.

## Latência e taxa de amostragem

O Perfect'OS compensa a latência dos plug-ins: as pistas, os buses e a saída MIDI
sequenciada são atrasados para ficarem alinhados com o caminho mais lento. O MIDI
que tocas sai de imediato. A página **AUDIO** das Settings mostra a compensação
(**PDC**). Os plug-ins Open MPC correm a 44,1 kHz. A 48 ou 96 kHz o Perfect'OS
converte o seu áudio, por isso tocam afinados a qualquer taxa. Como MIDI FX correm
à taxa do próprio Perfect'OS (vê [Plug-ins MIDI FX](#plug-ins-midi-fx)).

---

Anterior: [Kits e sampling](kits-and-sampling.md) · [Índice](../GUIDE.md) · Seguinte: [Pistas de instrumento e MIDI](instrument-and-midi-tracks.md)
