# Sair e resolução de problemas

Anterior: [Settings](settings.md) · [Índice](../GUIDE.md) · Seguinte: [Tabelas de atalhos](shortcut-tables.md)

## Sair

Prime **POWER** brevemente. O ecrã Exit abre.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**), ou **POWER** outra vez: volta ao Perfect'OS.
- **B2** (**POWER OFF**): guarda o projeto e desliga a MPC.
- **B3** (**MPC APP**): guarda o projeto e corre a app original até à próxima vez que
  a MPC for ligada.
- **OTHER OS**, a linha por baixo delas: reinicia a MPC no menu de arranque do cartão,
  como o SampleBoot, para iniciar outro sistema. Roda o codificador depois de **MPC
  APP** até a linha dizer **OTHER OS - PUSH TO RESTART**, e prime-o. Com o **Autosave**
  ligado, o projeto é guardado primeiro. Sem um menu de arranque no cartão, o
  Perfect'OS arranca de novo (vê [Outro SO](basics.md#outro-so)).

Ou roda o codificador para escolheres uma e prime-o. **STAY** está escolhida quando o
ecrã abre. O cabeçalho mostra **UNSAVED** enquanto o projeto tem alterações, e
**SAVED** quando elas ficam guardadas. Com o **Autosave** desligado (página Project,
**SHIFT** + **B2**), **POWER OFF** e **MPC APP** não guardam: dizem **DISCARDS**
enquanto o projeto tem alterações.

Da próxima vez que o Perfect'OS arrancar, abre o projeto definido para abrir no
arranque, ou então o último projeto que abriste ou guardaste.

## Resolução de problemas

**O Perfect'OS não arranca.** Verifica se a MPC tem o firmware 1.3.0.12, 1.4.0.7 ou
1.4.0.8, e se a pasta `autorun` e o `autorun.sh` estão no nível superior do cartão,
com os seus ficheiros sem alterações. No firmware 1.4, o Developer Mode tem de estar
ligado (Settings da app original, **DEV ENHANCEMENTS (BETA)**), e a app original
pergunta antes de executar o script autorun do cartão: prime Yes.

**A app original voltou.** Se o Perfect'OS falhar ou não conseguir arrancar, a app
original arranca em vez dele. Desliga e liga a MPC para arrancar o Perfect'OS outra
vez. No firmware 1.4, a app original pergunta se deve executar o script autorun do
cartão de cada vez que arranca: prime Yes para arrancar o Perfect'OS outra vez. Uma
falha escreve um relatório em `PerfectOS/Crashes` no cartão, um ficheiro por falha,
com os últimos botões premidos e as páginas em que estavam. Junta-o quando relatares o
problema.

**Uma página ou tecla deste manual não está lá.** O Perfect'OS está em Basic. Prime
**SHIFT** + **Pad 8** e roda **K1** (**FEATURES**) até **Full** (vê
[Basic e Full](settings.md#basic-e-full)).

**Estalidos ou falhas.** Abre as Settings, **SYSTEM**. Mostra a carga do processador
por núcleo, as falhas de áudio e os problemas de leitura do cartão, cada um a âmbar com
uma contagem quando acontece. Usa um audio buffer maior em **AUDIO**, ou tira efeitos
ou plug-ins da pista mais ocupada (o cabeçalho do Menu mostra o CPU e a carga da pista
escolhida).

![System com falhas e problemas de leitura do cartão](../../images/screens/abouttrouble.png)

**Um plug-in não carrega.** O seletor mostra o motivo, por exemplo "Windows and Mac
builds only". O Perfect'OS só corre builds para Linux ARM. Um plug-in que carrega mas
não consegue abrir mostra **WON'T OPEN** ou **MISSING LIBRARY** na página **EDIT** do
Stage. Um slot cujo plug-in ou módulo já não está no cartão mostra
**NOT INSTALLED**: volta a pô-lo, ou instala-o outra vez, e depois carrega o
projeto de novo. Se um plug-in de 32 bits falhar, a sua página diz **STOPPED**:
escolhe-o outra vez para o reabrir. Um plug-in com **Stopped Perfect'OS** na sua
linha parou o Perfect'OS enquanto a lista olhava para ele (vê
[Plug-ins de instrumento](plug-ins.md#plug-ins-de-instrumento)). Para um módulo
Schwung, vê [Quando um módulo não carrega](plug-ins.md#quando-um-módulo-não-carrega).

**perfectos.local não abre depois de um Mac deixar de partilhar a internet.** O
Mac pode ficar sem endereço no cabo. Quando nada no cabo responde à MPC depois de
a partilha parar, o Perfect'OS desliga a rede USB da MPC durante cinco segundos e
volta a ligá-la, uma vez, como faria se desligasses o cabo. Isto acontece cerca de
meio minuto depois de desligares a partilha, sem teres de premir nada. Se
perfectos.local continuar sem abrir, desliga o cabo USB-C, espera uns segundos e
volta a ligá-lo.

**Um instrumento ou um sample longo carrega devagar.** Os samples FLAC, Ogg, AIFF e
SoundFont de um instrumento, e os samples longos MP3, FLAC, Ogg e AIFF, são
descodificados para `PerfectOS/Cache` da primeira vez. Os carregamentos seguintes são
rápidos. Os samples WAV não precisam de descodificação.

**O SD card access não encontra nenhum cartão.** Abre **perfectos.local/storage** no
navegador do computador. Mostra, em texto simples, como a MPC vê o seu armazenamento e
a última palavra do SD card access. Junta-o quando relatares o problema.

**A página web diz que o cartão está emprestado ao computador.** O SD card access está
ligado. Ejeta o cartão no computador, ou desliga o cabo: a MPC volta a ficar com ele
sozinha (vê [Acesso ao cartão SD](projects-and-files.md#acesso-ao-cartão-sd)).

**Uma lição não arranca.** As lições precisam do cartão e dos kits de fábrica da MPC no
seu armazenamento interno, e não arrancam durante uma take. Um projeto da MPC Sample
que acabaste de abrir tem de ser guardado primeiro (vê [Lições](basics.md#lições)).

Quando relatares um problema, diz o que premiste, o que viste, e a versão (prime **B3**
na página **SYSTEM**).

---

Anterior: [Settings](settings.md) · [Índice](../GUIDE.md) · Seguinte: [Tabelas de atalhos](shortcut-tables.md)
