# Sequenciação

Anterior: [Pistas de áudio](audio-tracks.md) · [Índice](../GUIDE.md) · Seguinte: [Song](song.md)

## Cenas

Um clip são as notas e o Motion de uma pista. Uma cena é um conjunto de
clips, um por pista. Até à versão 0.4.5, o Perfect'OS chamava padrão a um
clip e sequência a uma cena.

As cenas vêm desligadas por omissão: cada pista toca o clip em que a puseste
e mais nada o muda. Para usar cenas, define [Settings](settings.md) >
**SEQ** > **Scenes** como **On**. Com **Scenes** desligado:

- **SEQ** abre Clips. Não há página Scenes, e **B1** fica em Clips.
- Um clip que lanças e um mute que defines não ficam guardados em nenhuma
  cena. O cabeçalho de Clips não mostra nenhuma cena, as células não mostram
  **S1** e a lista de pistas não mostra ≠.
- **SHIFT** + pad com **SEQ** premido lança um clip, como um pad.
- Desligar **Scenes** deixa cada pista onde está. O que as cenas do projeto
  guardam fica no ficheiro e volta quando voltas a ligar **Scenes**.

Durante uma lição, o Perfect'OS define **Scenes** como **On** e **Launch**
como **Next bar** (ver [Quando um lançamento começa](#quando-um-lançamento-começa)),
para que tudo responda no compasso seguinte. Quando a lição termina, as duas
definições voltam ao que tinhas (ver [Lições](basics.md#lições)).

O resto desta secção é para **Scenes** ligado.

Uma cena guarda um clip por pista, ou guarda a pista desligada. Lançar uma
cena põe cada pista no seu clip quando a cena em reprodução termina, como na
aplicação original (ver [Quando um lançamento começa](#quando-um-lançamento-começa)).

- A cena que lançaste por último é a cena na mão. Quando lanças um clip numa
  pista (em Clips, ou com **SEQ** premido), a cena na mão guarda-o.
- Uma cena nova não guarda nada: lançá-la não muda nenhum clip, e todas as
  pistas continuam a tocar. O primeiro clip que nela lanças guarda os clips
  de todas as pistas tal como tocam agora.
- **SEQ** + **STOP** desliga a pista selecionada na cena na mão. Pára onde um
  lançamento começaria. Prime **SEQ** + **STOP** outra vez, ou lança um dos
  seus clips, para a voltar a ligar.
- Uma cena guarda os mutes das pistas. Silencia uma pista (**MUTE** + pad) e
  a cena na mão guarda-a silenciada. Lançar uma cena silencia e ativa as suas
  pistas como ela as guarda, quando os seus clips começam. Uma pista para a
  qual a cena não guarda nada mantém o seu mute.
- Os clips são partilhados. Quando duas cenas guardam o mesmo clip, uma
  edição muda ambas. Para mudar só uma delas, copia o clip (mantém um pad
  premido e prime outro) e lança a cópia. Uma cópia de cena (**SHIFT** +
  **ERASE** em Scenes) recebe cópias dos clips.
- As follow actions, as cadeias e a song não mudam o que uma cena guarda.

### Quando um lançamento começa

Durante a reprodução, [Settings](settings.md) > **SEQ** > **Launch** define
quando começa um lançamento:

- **Clip end** (o valor por omissão, como na aplicação original): um clip que
  lanças começa quando termina o clip em reprodução na sua pista. Uma cena
  começa quando termina o clip mais longo em reprodução em qualquer pista.
  Todas as suas pistas começam juntas, com o tempo e os mutes da cena. Uma
  pista desligada com **SEQ** + **STOP** também pára aí.
- **Next bar**: o lançamento começa no compasso seguinte.

Um lançamento começa sempre numa linha de compasso. Quando a duração de um
clip não é de compassos inteiros, o lançamento começa na primeira linha de
compasso depois de o clip terminar. Enquanto um lançamento espera, a sua
célula ou o seu pad pisca, a barra de colocação fica âmbar e o aviso tem um
relógio. Prime outro pad para mudar o que vem a seguir. Com a reprodução
parada, um lançamento começa de imediato.

As cadeias, o resultado de VARY, uma gravação nova, uma captura, um anular e
um clip aberto na Song começam no compasso seguinte. Enquanto a song toca, o
Seq Record escreve um lançamento onde ele começa (ver [Song](song.md)).

Prime **SEQ** para abrir as páginas de cena. **B1**–**B3** são **SCENES**
(**CLIPS** com Settings > SEQ > **Scenes** Off), **ROLL** e **MOTION**.
**SEQ** abre a página que esteve aberta por último na pista selecionada
(Scenes, ou Clips com **Scenes** desligado, até abrires outra). Numa destas
páginas, **SEQ** vai para Scenes (Clips com **Scenes** desligado). **SHIFT**
+ **SEQ** abre o Step Edit (ver [Os editores de clip](#os-editores-de-clip)).

**Scenes** mostra as 16 cenas do banco, dispostas como os pads: o pad 1 em
baixo à esquerda, o pad 13 em cima à esquerda. Prime um pad para lançar a sua
cena no compasso seguinte (de imediato com a reprodução parada). Ver
[Página Scenes](#página-scenes) para o resto da página.

![Scenes](../../images/screens/scenes.png)

## Clips

Prime **B1** outra vez em Scenes para abrir **Clips**. O ponto comprido por
baixo de **B1** mostra qual das duas páginas está aberta. Clips é a página de
uma só pista: usa-a para escolher o clip que a pista toca na cena na mão.

**Clips** mostra os 16 clips da pista selecionada no banco à vista, dispostos
como os pads. Prime um pad para lançar o clip dessa célula só na pista
selecionada. A cena na mão guarda-o. O cabeçalho mostra a cena na mão
(**SCENE 2**), com o seu nome quando tem um. Quando há espaço, o cabeçalho
também mostra o banco (**BANK A**) e o Rec Quantize: um íman com **ON** ou
**OFF**. Uma pista a outra velocidade mostra a sua velocidade (**×2**) à
direita.

![Clips](../../images/screens/patterns.png)

Cada célula mostra:

- O nome do clip: o seu banco e pad, **A1** a **H16**. Todas as páginas e
  avisos nomeiam um clip assim. ▶ quando toca. Um relógio e um anel a
  piscar quando está em fila (ver
  [Quando um lançamento começa](#quando-um-lançamento-começa)).
- Uma tonalidade quando o clip tem notas.
- Uma seta quando o clip tem uma follow action.
- As cenas que guardam o clip: **S1 S2**, ou **S1 +2** para mais. Uma edição
  ao clip muda todas elas.

O lado direito lista as oito pistas à vista: a direção da pista (▶ para a
frente, ◀ **REV**, um dado **RND**), o clip que cada uma toca, a velocidade
da pista quando não é ×1 e uma barra de progresso (– quando nada toca).
**OFF** marca uma pista desligada na sua cena. Uma marca ≠ mostra uma pista
que não está no clip que a cena na mão guarda para ela (uma follow action,
uma cadeia ou a Song moveu-a). Carrega no codificador para pôr todas as
pistas de volta. Os pads acendem-se como as células.

| Controlo | Ação |
| --- | --- |
| Pad | Lança o clip da pista selecionada (ver [Quando um lançamento começa](#quando-um-lançamento-começa); de imediato com a reprodução parada). |
| Manter um pad + pad | Copia o clip. Prime **PAD BANK** entre os dois para copiar para outro banco. |
| **ERASE** + pad | Limpa o clip: as suas notas e Motion (um anular). |
| **ERASE** sozinho | Limpa do mesmo modo o clip da pista selecionada. |
| **SHIFT** + **ERASE** | Copia um clip: prime o clip e depois o destino (nesta ou noutra pista). |
| **SHIFT** + pad | As funções de **SHIFT** impressas. |
| Codificador | Seleciona a pista anterior / seguinte. |
| **SHIFT** + codificador | Move o cursor de reprodução um passo da grelha. Com a reprodução parada, define onde **SHIFT** + **PLAY** continua. |
| Carregar no codificador | Lança de novo a cena na mão: cada pista volta ao clip que ela guarda. |
| **PAD BANK** | Banco de clips A–H. Os LEDs do banco mostram-no. |
| **−** / **+** | Selecionam a pista anterior / seguinte. |
| **K1** | Duração do clip: Free, 1 a 16 compassos de um em um, depois 24, 32, 48, 64, 96 e 128 compassos. **Free** serve para um clip vazio: a primeira gravação define a duração (ver [Duração livre](#duração-livre)). **SHIFT**: a duração em semicolcheias, 1 a 64 (até quatro compassos de 4/4). O cartão mostra uma duração que não é de compassos inteiros em semicolcheias: **7/16**. As notas além de uma duração mais curta são guardadas e voltam a tocar quando o clip é mais longo. |
| **K2** | Grelha (Q): 1/4 a 1/64, com tercinas. **SHIFT**: fórmula de compasso: a do projeto, ou, com um tempo para cada clip, a do próprio clip selecionado (ver [Tempo](#tempo)). |
| **K3** | Swing do clip da pista selecionada (50–75 %, 50 % é reto): cada nota mais próxima de cada segundo passo da grelha toca tanto mais tarde. O **K3** do Time Correct define o mesmo swing. O swing de todas as pistas está em [Tempo](#tempo). **SHIFT**: a velocidade da pista, ×1/64 a ×4 (ver [Velocidade da pista](tracks.md#velocidade-da-pista)). O nível do metrónomo está em [Tempo](#tempo). |
| **SHIFT** + **LOOP** | A direção da pista: **FWD**, **REV** ou **RND**, à vez (ver [Direção da pista](tracks.md#direção-da-pista)). |
| **SHIFT** + **B1** | **SCENE**: o tempo e o nome da cena na mão. Não com **Scenes** desligado. |
| **SHIFT** + **B2** | **FOLLOW**: a follow action do clip selecionado. |
| **SHIFT** + **B3** | **VARY**: a folha de variação. |

**SHIFT** + **B1** ou **B2** outra vez volta aos cartões do clip. **B1** vai
para Scenes (com **Scenes** desligado, **B1** fica em Clips).

**SHIFT** + **PLAY** continua de onde a reprodução parou: o lugar da pista
selecionada no seu clip, também numa pista a outra velocidade.

**VARY**

![VARY](../../images/screens/patternsvary.png)

- Roda o codificador para escolher Thinner, Busier, Humanised, Reversed,
  Octave up ou Octave down. Octave up e Octave down não estão disponíveis
  num kit. O título da folha indica o clip para onde vai o resultado (**Into
  A3**).
- **K1** define a quantidade de Thinner, Busier e Humanised. O seu cartão
  fica à vista por baixo da folha.
- Carrega no codificador ou prime **B3** (**DO IT**) para escrever o
  resultado no próximo clip vazio. Toca a partir do compasso seguinte. **B1**
  (**BACK**) fecha a folha.

## Manter SEQ premido

Mantém **SEQ** premido em qualquer página. Os pads passam a ser os clips da
pista selecionada, como em Clips:

- O clip em reprodução está brilhante, um clip em fila pisca, os clips com
  notas estão esbatidos.
- Prime um pad para lançar esse clip na pista selecionada (ver
  [Quando um lançamento começa](#quando-um-lançamento-começa); de imediato com a
  reprodução parada). As outras pistas continuam a tocar. Um clip vazio
  começa com a duração do que está em reprodução. A cena na mão guarda-o.
- Cada pad que premes lança o seu clip: toca o último que premiste.
- Para fazer uma **cadeia** de clips (até oito), mantém o primeiro pad
  premido e prime os outros por ordem. Cada um toca uma vez e depois o
  seguinte. Um pad que premas mais tarde lança o seu clip e termina a cadeia.
- **SHIFT** + pad lança essa **cena** em todas as pistas, como em Scenes.
  Enquanto **SHIFT** está premido, os pads e a folha mostram as cenas.
  Mantém o pad da primeira cena premido e prime outros para uma cadeia de
  cenas. Cada cena toca durante o tempo do clip da pista selecionada nela e
  depois começa a seguinte.
- Para copiar um clip, usa **SHIFT** + **ERASE** (abaixo), ou mantém um pad
  premido e prime outro em Clips sem manter **SEQ** premido.
- **ERASE** + pad limpa as notas e o Motion do clip (um anular). **SHIFT** +
  **ERASE** copia um clip: prime o clip e depois o destino.
- **−** / **+** lançam o clip anterior / seguinte.
- Para lançar cenas com **SEQ** + pad e clips com **SEQ** + **SHIFT** + pad,
  define **Seq + pad** como **Scenes** em [Settings](settings.md) > **SEQ**.
  Uma cadeia de clips passa então a ser **SEQ** + **SHIFT** + pad premido +
  pad.
- **STOP** desliga a pista selecionada onde um lançamento começaria (com
  **Scenes** ligado, na cena na mão). Prime-o outra vez para voltar a ligar a
  pista.
- **K1**–**K3** definem a duração, a grelha e o swing do clip da pista
  selecionada. O codificador define o tempo. Carrega nele para alternar entre
  BPM inteiros e décimas.
- **B1**–**B3** abrem Scenes (Clips com **Scenes** desligado), Roll e Motion.
- **PAD BANK** percorre o banco A–H (**SHIFT**: para trás).
- **SEQ RECORD** começa uma gravação nova no próximo clip vazio da pista.
  Durante a reprodução, a gravação começa de imediato e a gravação propriamente
  dita começa no compasso seguinte. As notas que tocas antes desse compasso
  ficam no último compasso da gravação.
- **SAMPLE RECORD** congela ou descongela clips. Ver
  [Congelar uma pista](tracks.md#congelar-uma-pista).

Passados 0,3 segundos, a folha mostra os clips da pista selecionada e o
tempo. O clip que toca está aceso, o que toca a seguir pisca, e com uma
cadeia um pequeno número num pad mostra o seu lugar na cadeia. Com **SHIFT**
premido, a folha mostra as cenas, e **OWN** mostra uma pista que não está no
clip que a cena na mão guarda para ela. **NOW** **OFF** mostra uma pista
desligada na cena na mão.

![SEQ premido: a folha](../../images/screens/seqchain.png)

## Gravar

1. Seleciona uma pista e um clip.
2. Prime **SEQ RECORD**. Com a reprodução parada, isto arma a gravação.
3. Prime **PLAY**. A gravação começa. Durante a reprodução, **SEQ RECORD**
   grava de imediato.
4. Prime **SEQ RECORD** outra vez para parar a gravação. A reprodução
   continua.

![Gravação armada](../../images/screens/recarmed.png)

A gravação acrescenta-se às notas que o clip já tem. Cada gravação é um passo
de anular. Roda um botão durante a gravação para o gravar como Motion. Em
Chop, os pads de slice também gravam (ver
[Gravar slices](kits-and-sampling.md#gravar-slices)).

- **SHIFT** + **Pad 4**: contagem de entrada ligada ou desligada. Um pad
  tocado na última semicolcheia da contagem grava no início da gravação, com
  a duração que o mantiveres premido.
- **SHIFT** + **TAP TEMPO**: metrónomo Off, On, ou Rec (só durante a
  gravação).
- **SHIFT** + **Pad 10**: **Rec Quantize** ligado ou desligado, como na MPC
  original. As notas assentam no Q do clip (**K2** em Clips). Enquanto a
  gravação está armada, o cabeçalho mostra-o a vermelho: um íman e **Q
  1/16** (o Q do clip), ou **Q OFF**. O cabeçalho de Clips também mostra um
  íman com **ON** ou **OFF** quando há espaço. Os mutes e solos têm a sua
  própria definição, **Mute quantize** (ver
  [Mute e solo](basics.md#mute-e-solo)).
- Mantém **PLAY** premido durante a reprodução: Fill. As notas com uma
  condição FILL tocam.
- **ERASE** + **SEQ RECORD** num kit: apaga todas as notas do pad
  selecionado (um anular).

### Duração livre

Um clip novo é **Free**: não defines a sua duração antes de gravares. O
cartão **K1** mostra **Free**.

1. Seleciona um clip vazio. **K1** mostra **Free**.
2. Prime **SEQ RECORD** e toca. O clip cresce um compasso de cada vez. O
   cartão mostra **A1 FREE** e os compassos até agora.
3. Prime **SEQ RECORD** outra vez, ou **STOP**. O clip termina no fim do
   compasso que está a tocar, e repete-se em loop a partir daí.

- Se premires no primeiro oitavo de nota de um compasso, o clip termina na
  linha de compasso que acabou de passar. O que tocaste depois da linha passa
  para o início.
- Quando outras pistas tocam clips com notas, um clip novo assume a duração
  do mais longo deles, e **K1** mostra essa duração. Para o gravar antes Free,
  roda **K1** abaixo de 1 compasso: o cartão mostra **Free**, e a gravação
  cresce a partir do compasso que está a tocar. O clip continua Free quando o
  lanças outra vez.
- Um clip que lanças em Clips ou com **SEQ** premido assume a duração do clip
  em reprodução, como antes.
- Roda **K1** para um número de compassos, ou usa Half ou Double Seq, para
  definires tu a duração. Num clip vazio, roda **K1** abaixo de 1 compasso
  para voltar a Free.
- Uma gravação sem nada gravado deixa o clip Free. Um anular remove a
  gravação e volta a deixar o clip Free.
- Um clip cresce até 128 compassos no máximo. Enquanto a song toca, as
  gravações não crescem.

**Recall** (**SHIFT** + **SEQ RECORD**): o Perfect'OS guarda sempre as notas
que tocas, estejas a gravar ou não. O Recall põe a última frase em clips:
cada pista que tocou vai para o clip que toca, quando esse está vazio, senão
para o seu próximo clip vazio, e esses clips começam a tocar. Num projeto
novo, um jam cai em A1. É um passo de anular. Em [Settings](settings.md)
(**SEQ**), **Capture bars** define quantos compassos o Recall leva e
**Capture quantize** como coloca as notas.

Enquanto a song toca, **SEQ RECORD** também escreve na song os clips que
lanças. Ver [Gravar na song](song.md#gravar-na-song).

## Os editores de clip

**B2** (**ROLL**) e **B3** (**MOTION**) abrem os editores de clip. Prime
**SHIFT** + **SEQ** para o **Step Edit**, em qualquer página.

O cabeçalho de Roll, Motion e Step Edit nomeia o clip que editam (**B4**).
Enquanto a pista toca outro clip (um lançamento espera pelo fim do clip),
fica âmbar, e ao lado dele ▶ e o clip que ouves: **B4** **▶A1**. Numa pista
desligada, a etiqueta não tem a parte ▶ e é desenhada como um contorno. Os
cartões que pertencem a um clip também o nomeiam: **B4 LENGTH**, **B4 Q**.

Um teclado MIDI que toque a pista escreve notas em Roll e Step Edit como os
pads: em Roll com **SEQ RECORD** armado, em Step Edit sempre.

**Roll**
O Roll é um piano roll. Num kit, cada linha é um pad.

![Roll](../../images/screens/roll.png)

- Roda o codificador para percorrer as notas de um passo, de baixo para
  cima, e depois passar ao passo seguinte. **−** / **+** percorrem o acorde
  do passo e depois movem a altura do cursor um semitom.
- A nota sob o cursor é branca e vem nomeada no cabeçalho. A régua mostra o
  lugar do cursor na cor da pista: compasso, tempo e passo (**3.4.2**).
- Para escrever notas com os pads, pára e prime **SEQ RECORD** (a sua luz
  pisca). Um pad escreve então uma nota no cursor, com a duração de um passo.
  Prime **SEQ RECORD** outra vez quando acabares. **PLAY** enquanto pisca
  inicia uma gravação.
- Com **SEQ RECORD** desligado, parado ou a tocar, um pad só toca o seu som e
  move o cursor para a sua linha. Numa nota que começa no cursor, escolhe
  essa nota.
- **PAD BANK** sobe os pads uma oitava (**SHIFT**: desce).
- **K1** duração, **K2** velocidade, **K3** probabilidade da nota sob o
  cursor. **SHIFT** + **K1**: desloca a nota para mais cedo ou mais tarde.
- Mantém um pad premido na nota sob o cursor e roda **K1**–**K3** para fixar
  faixas de Motion nela. Mantém também **ERASE** premido e roda um botão para
  limpar o lock desse botão. A nota fica.
- **ERASE** premido sozinho apaga a nota sob o cursor. **ERASE** + pad apaga
  todas as notas da tecla desse pad (um anular).
- Carrega no codificador para a folha da nota: accent, slide, tie e apagar
  como cartões. Uma luz depois da palavra de um cartão está acesa enquanto a
  nota o tem. Roda o codificador para escolher um e carrega nele. **B1**
  fecha-a.
- Prime **B2** (**ROLL**) outra vez para os cartões **TRIG** da nota: **K1**
  ratchet, **K2** ramp, **K3** condição de trig, como no Step Edit. A tecla
  passa então a dizer **TRIG**. Prime-a outra vez para voltar. O **HERE** do
  Menu tem o mesmo interruptor: **TRIG CARDS** e **NOTE CARDS**. O Roll
  guarda os cartões em que o deixaste: enquanto forem os cartões **TRIG**,
  **B2** diz **TRIG** também em Scenes, Clips, Motion, MOD e MACRO.
- Num kit com 16 Levels ligado, o Roll mostra o pad 16 Levels, uma linha por
  altura. As linhas têm o nome da própria nota do sample quando ele tem uma.

**Notas marcadas**: mantém **SHIFT** premido e roda o codificador para marcar
notas uma a uma. O cabeçalho mostra quantas (**4 SEL**). Para marcar todas as
notas de um pad, mantém o pad premido e depois prime **SHIFT**: todas as suas
notas no clip ficam marcadas, somadas às que já estavam marcadas. Mantém mais
pads premidos para marcar as notas deles também. Repetir tira-as. Com **SEQ
RECORD** armado, um pad premido num lugar vazio não escreve nenhuma nota se
**SHIFT** se seguir enquanto está premido. Num pad com chop cuja nota sob o
cursor toca um slice, o primeiro **SHIFT** marca as notas desse slice, o
segundo todas as notas do pad, o terceiro nenhuma. Larga **SHIFT**, e os
controlos atuam em todas as notas marcadas:

![Notas marcadas no Roll](../../images/screens/rollmarks.png)

- O codificador move-as um passo. **SHIFT** + codificador move-as uma linha.
- **−** / **+** movem-nas uma oitava.
- **K1** e **K3** definem a sua duração e probabilidade.
- **SHIFT** + **K1** (**NUDGE**) move-as todas para mais cedo ou mais tarde
  pelo mesmo número de ticks, fora da grelha. O cartão mostra a que
  distância da sua linha da grelha está a nota sob o cursor (ou a primeira
  nota marcada). Quando uma nota sairia do clip ou cairia sobre outra nota da
  sua linha, nada se move.
- **K2** move as suas velocidades em conjunto: 60, 85 e 100 aumentadas em 10
  passam a 70, 95 e 110. O cartão mostra a mais baixa e a mais alta
  (**60-100**). Pára quando a mais alta chega a 127 ou a mais baixa a 1.
- **SHIFT** + **K2** (**VEL RAMP**) faz uma rampa da sua velocidade, da
  primeira à última. A 0, todas assumem a velocidade da primeira nota, por
  isso **K2** passa então a defini-las todas com um só valor.
- **ERASE** + codificador puxa-as para a grelha, um quarto do caminho em cada
  clique.
- **ERASE** apaga-as. **MUTE** silencia-as (desenhadas vazias); prime-o outra
  vez para as tocar.
- **NOTE REPEAT** percorre o seu ratchet: 2, 3, 4, 6, 8, off.
- **SHIFT** + **ERASE** copia-as. Move o cursor e carrega no codificador para
  as colar aí.
- Toca em **SHIFT** para limpar as marcas.

**SELECT**: para marcar notas que não estão lado a lado, toca duas vezes
depressa em **SHIFT**. O cabeçalho mostra **SELECT**, e as marcas que tinhas
ficam. O codificador e **−** / **+** movem o cursor e deixam as notas
marcadas onde estão; carrega no codificador para marcar a nota sob o cursor,
ou para a desmarcar. Toca uma vez em **SHIFT** para sair de **SELECT**: as
notas marcadas passam então a receber os controlos, como acima.

Os botões impressos atuam nas notas marcadas, ou então na nota sob o cursor.
Também funcionam no Step Edit:

- **CHOP** divide cada nota em duas.
- **SHIFT** + **CHOP** torna as notas legato: cada uma dura até à seguinte.
- **SHIFT** + **LOOP** inverte-as (sem nenhuma marcada, as notas à vista).
- **SHIFT** + **NOTE REPEAT** escreve o arp da pista sobre cada acorde como
  notas. Não em pads de kit.
- **LOOP** toca em repetição só os compassos à vista (no Roll com notas
  marcadas, os compassos delas), também numa pista a outra velocidade. Pára
  quando premes **LOOP** outra vez, sais do editor, ou selecionas outra pista
  ou outro clip.

**Follow**: com **Follow** definido em [Settings](settings.md) (**SEQ**), o
Step Edit e o Roll movem-se com o cursor de reprodução enquanto o clip toca:

- **Off**: a vista fica onde a deixaste.
- **Page**: quando o cursor de reprodução sai do compasso à vista, o compasso
  seguinte passa a estar à vista. O cursor de edição mantém o seu lugar no
  compasso.
- **Step**: o cursor de edição vai para cada passo à medida que toca.

Enquanto acompanha, o codificador não move o cursor de edição. Pára para o
mover. Enquanto manténs um passo ou uma nota premidos, ou há uma folha
aberta, a vista fica quieta.

**Pré-escuta de notas**: com **Note preview** ligado em
[Settings](settings.md) (**SEQ**, ligado por omissão), uma nota que escreves
ou moves sem a tocar é ouvida uma vez:

- Step Edit no modo STEPS: um passo que defines com um pad, e um passo
  mantido depois de rodares o codificador (a sua nova altura, ou, num kit, o
  pad para onde se moveu).
- Roll: as notas marcadas depois de as moveres para cima ou para baixo
  (**SHIFT** + codificador, **−** / **+** uma oitava) ou de as colares
  (carregar no codificador).

Um movimento com o codificador ouve-se quando o codificador pára. Os pads e
as teclas MIDI ouvem-se quando os tocas, com a definição ligada ou desligada.

**Step Edit**

Prime **SHIFT** + **SEQ** para abrir o **Step Edit**, o editor de passos.
Mostra o compasso do cursor de edição: as notas de cada passo empilham-se por
altura e ficam mais altas com a velocidade. Os toques de ratchet ficam lado a
lado. Um passo pode mostrar um ponto de accent, um arco de tie, um sinal de
slide, um quadrado de lock, um anel de condição e a marca do cursor de
reprodução. O passo do cursor de edição é âmbar. Os compassos do clip são
blocos no rodapé. O painel por baixo mostra os pads mantidos, ou as notas do
passo e o passo seguinte. O cabeçalho mostra **STEP** e **BAR**.

![Step Edit](../../images/screens/stepedit.png)

Os pads têm dois modos. **SHIFT** + **B1** (**PADS**) alterna entre eles. O
LED de **PADS** está aceso no modo **STEPS**. Cada pista guarda o seu modo: o
Step Edit abre no modo em que o deixaste na pista selecionada. Carregar um
projeto põe todas as pistas no modo PLAY.

Modo PLAY (entrada de passos):

- Toca um pad ou um acorde. É escrito no cursor de edição. O cursor avança
  quando largas os pads.
- **B2** (**REST**) avança sem escrever. **B3** (**BACKSPACE**) recua e
  remove esse passo.
- O codificador move o cursor de edição por todos os compassos.
- **K1** duração, **K2** velocidade (Played usa a tua velocidade), **K3**
  probabilidade do que um pad escreve.
- Depois de um pad escrever, **K1**-**K3** definem a nota desse pad no seu
  passo, a sua própria duração, velocidade e probabilidade: um piano a 100 %
  e uma voz a 50 % podem partilhar um passo. O pad seguinte parte outra vez
  dos valores acima. Mover o cursor de edição com o codificador, **REST** ou
  **BACKSPACE** traz esses valores de volta.
- **ERASE** + pad apaga todos os eventos desse pad (um anular). **ERASE**
  premido sozinho apaga a nota no cursor de edição.

Modo STEPS:

![Modo STEPS](../../images/screens/stepeditsteps.png)

- Os pads são os 16 passos do compasso do cursor de edição para um som. Num
  kit ou numa pista Drums, é o último pad que tocaste; mantém **SAMPLE**
  premido e prime um pad para escolher outro. Num sintetizador, é a última
  nota. O cabeçalho mostra **STEPS** e o nome do som.
- Prime um pad para definir ou limpar um passo. Os pads acendem os passos do
  compasso.
- **Mantém um passo** premido e roda **K1**–**K3** para fixar faixas de
  Motion nele (um parameter lock). Roda o codificador para mudar a sua altura;
  num kit, isto move a nota para o pad seguinte.
- **Limpar um lock**: mantém o passo premido, depois mantém **ERASE** premido
  e roda o botão do lock. As notas do passo e os seus outros locks ficam.
  **SHIFT** + **−** traz o lock de volta.
- **K1** duração, **K2** velocidade, **K3** probabilidade do passo. Num kit,
  **SHIFT** + **K1** (**LANE**) define a duração da faixa do pad. Ver
  [Faixas com duração própria](#faixas-com-duração-própria).
- **ERASE** + pad limpa o passo. **ERASE** premido sozinho limpa o passo do
  cursor de edição.

![Um lock de passo](../../images/screens/stepslock.png)

Nos dois modos:

- **B1** percorre os conjuntos de cartões: **NOTE**, **LOCK** (as faixas de
  Motion fixadas no passo do cursor de edição; **ERASE** + botão limpa uma),
  **TRIG**, num kit ou keygroup **SOUND** (ver
  **O som próprio de um passo**, em baixo) e, num kit ou faixa Drums,
  **EUCLID**.
- **TRIG**: **K1** ratchet (1–8 toques), **K2** ramp, **K3** condição de trig
  (Always, n:m, Fill, First, Pre, Nei e os seus opostos). Num kit, **SHIFT**
  + **K2** define a rampa de altura de um pad.
- **EUCLID**: **K1** toques, **K2** passos, **K3** rotação. **SHIFT** +
  **K1** define a duração da faixa.
- **SHIFT** + **B2** (**TIE**) liga as notas do cursor de edição ao passo
  seguinte. Prime-o outra vez para desligar.
- **SHIFT** + **B3** (**INSERT**) põe um passo vazio no cursor de edição e
  empurra o resto para mais tarde. As notas do último passo caem para fora do
  fim.
- De resto, **SHIFT** + **K1**–**K3** definem a duração do clip em
  semicolcheias (o cartão **STEPS**, até 64), o Q e a fórmula de compasso.
- **−** / **+** mudam a oitava (num kit, o banco).
- Carregar no codificador, **SEQ** ou **SHIFT** + **SEQ** voltam a Scenes,
  Clips, Roll ou Motion, o que tiver estado aberto por último na pista.

![SHIFT premido no Step Edit](../../images/screens/stepeditshift.png)

### O som próprio de um passo

Numa pista de kit ou keygroup, **B1** no Step Edit tem um quarto conjunto de
cartões, **SOUND**. Define o que toca o passo do cursor de edição, ou o passo
mantido no modo STEPS. Num kit, atua na nota da faixa (a do último pad).

| Cartão | Valores |
| --- | --- |
| **K1** **SOUND** | **PAD** (o sample do próprio pad), ou qualquer sample num pad de kit ou keygroup do projeto. O passo toca-o através do seu próprio pad: a afinação, o envelope, o filtro, o Pad FX e os sends do pad. |
| **K2** **SLICE** | **PAD** (a região inteira), um slice do chop do sample, ou **RND** (um slice ao acaso a cada toque). |
| **K3** **PLAY** | **PAD** (como o pad o toca), **FWD**, **REV**, ou **RND** (para a frente ou invertido ao acaso a cada toque). |

- **ERASE** + botão repõe esse cartão em **PAD**.
- Um passo com um sample próprio tem um anel à volta da sua nota. As pontas
  de uma nota mostram **PLAY**: apontada para trás para **REV**, para a frente
  para **FWD**, ambas para **RND**.
- O painel mostra de onde vem o som (a sua pista e pad), o seu nome e o sample
  inteiro com o slice do passo aceso.
- **RND** escolhe sempre da mesma maneira de cada vez que o clip toca desde o
  início, por isso um print ou um render toca como o ouviste.

**SAMPLE SELECT** no Step Edit com um passo mantido (ou nos cartões
**SOUND**) põe os sons nos pads:

| Controlo | Ação |
| --- | --- |
| Pad | O passo toca o sample desse pad. É ouvido uma vez. |
| **−** / **+** | A pista cujos pads são mostrados (kits e keygroups). |
| **PAD BANK** | O banco A–H (**SHIFT**: para trás). |
| Codificador | O som seguinte ou anterior de todas as pistas. |
| **B1** (**CLEAR**) | O passo volta a tocar o seu próprio pad: **SOUND**, **SLICE** e **PLAY** voltam a **PAD**. |
| **B2** (**SLICES**) | Os pads passam a ser os slices do sample do passo. Prime um pad para definir **SLICE**. |
| **SAMPLE SELECT** ou carregar no codificador | De volta aos passos. |

Um passo guarda o sample, não o pad: um pad carregado mais tarde com outro
sample deixa o passo como está.

**Alongar o clip**: quando o cursor de edição está no último compasso, um
**+** e uma seta aparecem na margem direita. O clip pode crescer.

1. Roda o codificador para lá do último passo, ou prime **REST**, ou continua
   a escrever. O cursor de edição segue para um compasso novo. Os seus passos
   são contornos e o cabeçalho mostra **NEW BAR**.
2. Escreve um passo aí: um pad no modo PLAY, um pad no modo STEPS, ou uma
   tecla num teclado MIDI. O clip cresce até ao fim desse compasso. O passo e
   a nova duração são um só anular.

- Deixa o compasso novo vazio e o clip fica como estava. Continua a rodar para
  lá dele e o cursor de edição volta ao passo 1.
- No modo STEPS, os pads para lá do fim do clip acendem-se ténues, como os
  passos vazios. Prime um para fazer o clip crescer.
- Um clip cresce até 128 compassos no máximo.

![Um compasso novo no Step Edit](../../images/screens/stepeditspare.png)

![Os cartões TRIG](../../images/screens/stepsratchet.png)

![Os cartões EUCLID](../../images/screens/stepseuclid.png)

**Motion**

O Motion lista todas as faixas do clip que contêm movimentos de botões
gravados, uma linha cada: o nome da faixa à esquerda, a sua linha ao longo do
clip à direita. O cabeçalho mostra quantas faixas o clip contém. Uma faixa
cuja ranhura de efeito foi entretanto esvaziada também é listada, pela sua
ranhura e parâmetro (**FX 2 PARAM 1**), para que os seus pontos possam ser
apagados. Para gravar Motion, roda um botão com **SEQ RECORD** ligado, em
qualquer página. Um movimento gravado sobre um mais antigo substitui-o: os
pontos antigos desaparecem enquanto o botão se move e ficam onde o deixas
quieto. Numa pista de plug-in ou MIDI, a pressão dos pads também grava, uma
faixa **PRESSURE** por nota (**PRESSURE C4**). Um clip sem nenhuma mostra
**No motion**.

A faixa na mão tem a linha alta. **K1**–**K3** são o seu grupo de três
faixas (faixas 1–3, 4–6 e assim por diante), cada uma marcada na cor do seu
botão; as outras linhas são cinzentas. Veem-se sete linhas de cada vez. Com
mais, a lista segue a faixa na mão, e uma seta com um número indica quantas
faixas há abaixo.

| Controlo | O que faz |
|---|---|
| **−** / **+** | A faixa anterior ou seguinte. Depois de **K3**, as três faixas seguintes passam para os botões. |
| **K1**–**K3** | Rodar: essa faixa na mão. Com **SEQ RECORD** ligado, o movimento é gravado nela. A faixa de um pad de kit seleciona esse pad. |
| Pad (kit) | Toca o pad e põe a sua primeira faixa na mão. Os pads com Motion estão acesos, o pad da faixa na mão branco. |
| Codificador | Percorre os pontos da faixa na mão. O cabeçalho mostra onde está o ponto sob o cursor e o seu valor. |
| **ERASE** (parado) | Apaga o ponto sob o cursor. |
| **ERASE** premido (a tocar) | Apaga os pontos da faixa na mão à medida que o cursor de reprodução passa por eles, mostrados a vermelho. Larga para parar. Um anular. |
| **ERASE** + **K1**–**K3** | Apaga de imediato a faixa desse botão. **SHIFT** + **−** traz-a de volta. |

Para apagar um ponto:

1. Escolhe a faixa com **−** / **+**, o seu botão ou o seu pad.
2. Roda o codificador para percorrer os pontos da faixa. O ponto sob o
   cursor é branco.
3. Prime **ERASE**. O ponto desaparece e o cursor passa ao seguinte.

Num kit, os mutes de pad também são gravados. Com **SEQ RECORD** ligado,
mantém **MUTE** premido e prime um pad: o mute vai para o clip na faixa
**MUTE** do pad, ligado ou desligado, sem passos intermédios. Cada passagem
do clip começa com os mutes como os definiste, e **STOP** repõe-nos. A faixa
aparece no Motion como **A05 MUTE**; roda o seu botão para silenciar ou
reativar o pad aí.

O mute de uma pista inteira é gravado do mesmo modo, em qualquer tipo de
pista. Com **SEQ RECORD** ligado, abre o mixer, mantém **MUTE** premido e
prime o pad da pista. O mute vai para o clip que essa pista toca, qualquer
que seja a pista selecionada, e aparece no Motion dessa pista como **TRACK
MUTE**. Um anular desfaz a gravação toda, com os mutes de todas as pistas. O
mixer e os pads mostram o mute que ouves, e **MUTE** + pad alterna-o. As
pistas congeladas e os clips vazios não recebem mutes, e os solos não são
gravados.

O Flex Beat também é gravado. Com **SEQ RECORD** ligado, prime um pad no Flex
Beat (**SHIFT** + **PAD FX**): o efeito vai para a faixa **FLEX BEAT** da
pista selecionada, e **K3** para a sua faixa **FLEX MIX**. Cada passagem do
clip começa com o Flex Beat em Empty e a mistura como a definiste, e **STOP**
repõe ambos. Com Loop ligado, um efeito que ainda esteja a tocar quando o clip
dá a volta recebe um ponto no início, para continuar a tocar. Um One Shot
toca até ao fim do seu compasso. As duas faixas mudam o master, por isso usa-as
numa pista de cada vez: quando duas pistas as têm, conta o ponto mais
recente. Um pad que premes à mão toca até ao ponto seguinte da faixa.

![Motion](../../images/screens/motion.png)

Também podes desenhar Motion à mão, como pontos unidos por linhas retas, sem
**SEQ RECORD**. Mantém **SHIFT** premido e prime **B3** (**DRAW**) para
ligar ou desligar o modo de desenho. Enquanto está ligado, o cabeçalho mostra
**DRAW** e onde está o cursor, e a luz da tecla está acesa enquanto manténs
**SHIFT** premido.

Os pontos vão para a faixa na mão. Para começar uma faixa nova, roda primeiro
o seu parâmetro, em qualquer página: com o modo de desenho ligado, o Motion
lista-a como uma linha vazia, e **SHIFT** + **B3** põe-na na mão. Num clip
ainda sem Motion, a primeira faixa oferecida é a afinação do último pad do
kit, senão o primeiro favorito da pista.

| Controlo | O que faz no modo de desenho |
|---|---|
| Codificador | Move o cursor um passo de Q de cada vez. Pára em cada ponto da faixa pelo caminho, e vai até ao fim do clip: um ponto aí é o valor que a faixa atinge quando o clip dá a volta. |
| **PUSH** | Acrescenta um ponto no cursor, com o valor que a faixa tem aí. A faixa segue em linha reta desde ele até ao ponto seguinte. Antes do primeiro ponto a faixa mantém o valor do primeiro ponto, depois do último ponto o do último. |
| **PUSH** num ponto | Alterna-o entre uma linha até ao ponto seguinte e um degrau que se mantém (os pontos gravados mantêm-se). Os pontos numa faixa **MUTE** ou **FLEX BEAT** mantêm-se sempre. |
| **K1**–**K3** | Com **SEQ RECORD** desligado: define o valor do ponto sob o cursor. O cartão mostra o valor do ponto. O fader faz o mesmo quando segue esse botão. |
| **SHIFT** + codificador | Move o ponto sob o cursor ao longo do clip. |
| **ERASE** | Apaga o ponto sob o cursor. |

Os pontos cheios são pontos com linha, os pontos com anel são pontos que se
mantêm. Cada edição é um passo de anular.

![Pontos de Motion](../../images/screens/motionpoints.png)

**B3** tem três páginas: **MOTION**, **MOD** e **MACRO**. Prime **B3** outra
vez para as percorrer. O ponto comprido por baixo da tecla mostra qual está
aberta. **B1** e **B2** continuam a ser **SCENES** (**CLIPS** com Scenes Off)
e **ROLL** (ou **TRIG**) nas três.

- **MOD**: oito moduladores. Cada um é um LFO (sincronizado ou livre) ou um
  seguidor de envelope de uma pista ou bus. Move até quatro parâmetros em
  qualquer ponto do projeto.
- **MACRO**: oito macros. Cada uma roda até oito parâmetros ao mesmo tempo,
  cada um entre o seu próprio valor baixo e alto.
- **SHIFT** + **B3** (**ADD**) atribui o último botão que rodaste ao
  modulador ou à macro à vista.
- **−** / **+** selecionam o modulador ou a macro. Roda o codificador para
  escolher um alvo. Carrega no codificador ou prime **ERASE** para o remover.

| Página | **K1** | **K2** | **K3** |
| --- | --- | --- | --- |
| **MOD** | Modulador 1–8 | Rate (um seguidor: rise) | A profundidade do alvo |
| **MOD**, **SHIFT** | Off, LFO ou Follow | Forma do LFO, ou a fonte do seguidor | Free ou Sync (um seguidor: fall) |
| **MACRO** | Macro 1–8 | O seu valor | O extremo alto do alvo |
| **MACRO**, **SHIFT** | | | O extremo baixo do alvo |

![Um modulador LFO](../../images/screens/modlfo.png)

## Faixas com duração própria

Num kit, a faixa de cada pad pode repetir-se em loop com uma duração própria,
mais curta do que o clip. Uma faixa de prato de choque de 6 passos num clip
de 16 passos dá a volta por si contra os outros pads.

![Uma faixa de 6 passos](../../images/screens/stepslane.png)

1. Prime **SHIFT** + **SEQ** para abrir o Step Edit.
2. Prime **SHIFT** + **B1** (**PADS**) para o modo STEPS.
3. Mantém **SAMPLE** premido e prime o pad cuja faixa queres definir.
4. Mantém **SHIFT** premido e roda **K1** (**LANE**) para definir a duração
   da faixa em passos. **All** é a duração do clip.

O cabeçalho mostra a duração da faixa (**LANE 6**). Os passos para lá do seu
fim ficam escuros, e o cursor de reprodução dá a volta com a faixa.

| Controlo | Ação |
| --- | --- |
| **SHIFT** + **K1** no modo STEPS | Define a duração da faixa: 1 passo a **All**. |
| **SHIFT** + **K1** nos cartões **EUCLID** | O mesmo. |

- A faixa começa com o clip e depois repete-se por si. As condições de trig
  contam as passagens da própria faixa.
- **SEQ RECORD** e o Note Repeat escrevem as notas da faixa onde a faixa as
  toca.
- O Time Correct e o feeling do clip mantêm as notas da faixa dentro da
  faixa.
- As notas para lá do fim da faixa são guardadas mas não tocadas.

## Clips de durações ímpares

O clip de cada pista repete-se com a sua própria duração. Um clip de 7
semicolcheias numa pista contra 16 noutra dá a volta contra ela: um
polirritmo entre pistas.

1. Em Clips, seleciona a pista.
2. Mantém **SHIFT** premido e roda **K1** para definir a duração em
   semicolcheias, de 1 a 64. O cartão mostra **7/16**.

- O clip começa no compasso em que é lançado e depois repete-se por si.
- Para compassos inteiros, roda **K1** sem **SHIFT**.

## Time Correct

Prime **SHIFT** + **Pad 14**. O Time Correct muda a maneira como o clip toca
sem mover as notas, até o aplicares.

![Time Correct](../../images/screens/timecorrect.png)

- **K1** força, **K2** grelha (**Q**, em **K2** como em Clips), **K3** o
  swing do clip, o mesmo swing de **K3** em Clips. A força aproxima as notas
  da grelha; o swing toca com qualquer força.
- **SHIFT** + **K1** humanização, **SHIFT** + **K2** humanização da
  velocidade, **SHIFT** + **K3** quantidade de groove.
- **ERASE** + um botão repõe esse valor no seu valor por omissão.
- Os pads tocam os sons da pista, por isso ouves o timing enquanto rodas.
- **−** / **+** vão para o clip anterior ou seguinte da pista.
- **B3** (**QUANTIZE**) desliga-o e liga-o, para comparar.
- **SHIFT** + **B2** (**ALL**) aplica as mesmas definições aos outros clips
  da pista.
- **B1** (**APPLY**) move as notas para onde o Time Correct as toca, com as
  velocidades que ouves, e volta a pôr o Time Correct desligado. O clip soa
  igual, e o Roll e o Step Edit mostram as notas na grelha. Anular
  desfaz. **APPLY** aparece enquanto o Time Correct muda o clip.
- Prime **SHIFT** + **Pad 14** outra vez para o fechar.

### Tirar o groove de outro clip

![Time Correct com B2 premido](../../images/screens/timecorrectgroove.png)

1. Mantém **B2** (**GROOVE**) premido. Os pads e o ecrã mostram os clips da
   pista: o clip do groove aceso, o clip que estás a corrigir branco, os
   clips com notas esbatidos.
2. Prime um pad. O timing e os acentos do seu clip passam logo para as tuas
   notas. Prime o mesmo pad outra vez para ficar sem groove.
3. Prime **PAD BANK** para o banco de clips seguinte, **−** / **+** para os
   clips de outra pista.
4. Larga **B2**. Os pads voltam a tocar os sons da pista, e o ecrã mostra
   **GROOVE** com o nome do clip.

Um clip escrito na grelha (entrada de passos, ou gravado com o Rec Quantize
ligado) dá um groove só de acentos: as suas notas não têm timing para tirar.

## Metade e dobro

| Controlo | Ação |
| --- | --- |
| **SHIFT** + **Pad 2** (Half Seq) | Reduz a duração do clip a metade. O que está na segunda metade é removido. |
| **SHIFT** + **Pad 3** (Double Seq) | Duplica a duração do clip. A metade nova é uma cópia da primeira, ou vazia: **Double Seq** em [Settings](settings.md) (**SEQ**). |
| **SHIFT** + **Pad 6** (Half Speed) | Cada nota duas vezes mais longe do início e com o dobro da duração. A duração do clip mantém-se: as notas movidas para lá do fim são removidas. |
| **SHIFT** + **Pad 7** (Double Speed) | Cada nota a metade da distância do início e com metade da duração. A duração do clip mantém-se. |

O Motion e os punches de Pad FX guardados vão com as notas. Cada um é um
passo de anular.

## Cenas e follow actions

Uma cena guarda um clip, ou desligado, para cada pista (ver
[Cenas](#cenas)). Clips mostra a cena na mão no seu cabeçalho.

- Em Clips, carrega no codificador para lançar de novo a cena na mão: cada
  pista volta ao clip que ela guarda, ao tempo da cena.
- **SHIFT** + **B1** (**SCENE**): **K1** define o tempo da cena na mão
  (abaixo de 30 é None), **K2** a sua cor. Carrega no codificador para dar
  nome à cena. Prime **ERASE** para limpar a cena (um anular). O cabeçalho
  mostra **SCENE** e o número da cena, e o seu nome.

![SCENE](../../images/screens/patternsscene.png)

**SHIFT** + **B2** (**FOLLOW**) define a **follow action** do clip
selecionado: o que o clip faz depois de ter tocado durante algum tempo.

![FOLLOW](../../images/screens/patternsfollow.png)

- **K1** (**FOLLOW**): Next, Previous, Any, Again, Stop ou Return. **Return**
  volta ao clip que a pista tocava antes deste, onde quer que esteja:
  define-o num fill, lança o fill, e a pista volta sozinha. Um fill lançado a
  partir de outro clip definido como Return volta ao clip anterior a ambos.
  Se a pista estava desligada ou parada antes, volta a ficar em silêncio. Sem
  nada tocado antes, o clip continua a tocar.
  Next, Previous e Any percorrem os clips da pista com notas. Um clip vazio
  também conta quando tem uma follow action própria: a pista fica em silêncio
  durante o que **AFTER** diz. Com **Scenes** ligado, Next e Previous também param
  num clip vazio que uma cena mantém ao lado de clips com notas de outras pistas.
  Sem follow action própria, a pista fica ali em silêncio até lançares uma cena ou
  um clip.
- **K2** (**AFTER**): após 1–64 compassos, ou 1–64 reproduções.
- **K3** (**CHANCE**): a probabilidade da primeira ação. **SHIFT** + **K1**
  (**OR**) define a segunda ação.
- Carrega no codificador para pôr a follow action no clip em que cada outra
  pista está.

### Página Scenes

Com **Scenes** ligado, **SEQ** abre **Scenes**. Em Clips, prime **B1**.

- Os pads são as 16 cenas do banco, dispostas como os pads. Prime um pad para
  lançar a sua cena (ver [Quando um lançamento começa](#quando-um-lançamento-começa)).
  **PAD BANK** percorre o banco.
- Uma célula está com tonalidade quando a cena guarda clips, e lisa quando
  não guarda nada (é nova). Um traço marca uma cena que só guarda silêncio:
  todas as pistas desligadas ou num clip vazio.
- **ERASE** + pad limpa a cena: volta a não guardar nada e perde o nome, o
  tempo e a cor. Anular traz tudo de volta.
- **SHIFT** + **ERASE**, depois dois pads: copia a primeira cena para a
  segunda. A cópia recebe o nome, o tempo, a cor e os mutes. Cada clip que a
  cena guarda é copiado para o próximo clip livre da pista (vazio, não
  guardado por nenhuma outra cena e fora da song), para que as duas cenas
  possam ser editadas em separado. Uma pista sem clip livre guarda o mesmo
  clip nas duas: o aviso diz quantos (**2 CLIPS SHARED**). Um anular. Prime
  **ERASE** para parar.
- A cena lançada por último é a cena na mão. O codificador define o seu tempo
  (abaixo de 30 é None). **SHIFT** + codificador define a sua cor: a sua
  célula e o seu pad acendem-se nela. Carrega no codificador para lhe dar
  nome. **ERASE** limpa-a.
- **Para a song**: mantém o codificador premido para abrir o Menu e carrega
  em **INSERT INTO SONG**. A Song abre com a cena na mão, para colocar com um
  toque (ver [Inserir uma cena](song.md#inserir-uma-cena)).
- **Cor da cena**: mantém o codificador premido para abrir o Menu e carrega em
  **COLOUR** (em Clips: **SCENE COLOUR**). Os pads acendem-se nas 16 cores.
  Prime um pad, ou roda o codificador, para escolher uma cor para a cena na
  mão. **B3** (**DONE**) ou um toque guarda-a (um anular). **B1** (**BACK**)
  mantém a cor que tinha. **B2** (**NONE**) tira-lhe a cor.
- **K1**–**K3** definem a follow action do clip selecionado, como em
  **FOLLOW**. **SHIFT** + **K1** define a segunda ação. **SHIFT** + **B3**
  (**ALL**) põe a follow action no clip em que cada outra pista está. No
  Basic não há follow actions: **K1**–**K3** definem a duração, a grelha e o
  swing do clip da pista selecionada, como em Clips.
- **−** / **+** selecionam a pista. As marcas à direita são as pistas:
  brilhantes no clip que a cena na mão guarda, esbatidas noutro clip,
  vermelhas quando silenciadas, um quadrado quando desligadas, um anel
  vermelho quando paradas por uma follow action.
- **SHIFT** + **B2** (**CAPTURE**), depois um pad: essa cena guarda os clips
  que estão a tocar agora (uma pista parada é guardada desligada), num só
  anular. Nenhuma nota é copiada. **B1** (**CANCEL**) pára antes de um pad.

## Tempo

Toca em **TAP TEMPO** para definir o tempo tocando. Com **BPM per clip** ligado,
os toques definem o BPM do clip que toca, e o ecrã mostra qual:
**A2 · 128.5 BPM**. Mantém **TAP TEMPO**
premido e roda o codificador para o definir em BPM inteiros, como na
aplicação original: a página **Tempo** aparece enquanto manténs premido, e
volta atrás quando largas.

Mantém **TAP TEMPO** premido durante meio segundo sem rodar para abrir a
página Tempo e mantê-la aberta. Mantém **TAP TEMPO** premido outra vez aí
para a fechar.

![Tempo](../../images/screens/tempo.png)

- **K1** tempo, **K2** swing de todas as pistas, **K3** nível do click.
  Soma-se ao swing próprio de cada clip (**K3** de Clips).
- O cabeçalho mostra a tonalidade do projeto (fundamental e escala).
  Define-a em [Keys](instrument-and-midi-tracks.md#keys) (**K1**, **K2**) ou
  com [16 Levels](kits-and-sampling.md#16-levels) do tipo Scale (**K2**,
  **K3**).
- **B1** reduz o tempo a metade, **B3** duplica-o. **B2** (**CLICK**) define
  o metrónomo como Off, On ou Rec. O seu som está em Settings > **SEQ** >
  **Metronome**.
- O codificador muda o tempo em 0,1 BPM, **−** / **+** em 1 BPM.
- Carrega no codificador para alternar entre um tempo para o projeto e um
  tempo para cada clip.
- Com um tempo para cada clip, cada clip também pode ter a sua própria
  fórmula de compasso: **SHIFT** + **K2** em Clips define-a para o clip
  selecionado em todas as pistas (o cartão diz **A3 TIME SIG**). O clip
  lançado por último define os tempos e os compassos do metrónomo. Um clip
  que nunca definiste toca na fórmula de compasso do projeto, e a Song conta
  os seus compassos na do projeto.

![SHIFT em Clips: A2 STEPS e o TIME SIG próprio de A2](../../images/screens/patternssteps.png)

Cada mudança de tempo é um passo de anular: uma rotação de **K1** ou do
codificador, ou uma pressão em **B1**, **B3**, **−** / **+** ou **TAP TEMPO**.

---

Anterior: [Pistas de áudio](audio-tracks.md) · [Índice](../GUIDE.md) · Seguinte: [Song](song.md)
