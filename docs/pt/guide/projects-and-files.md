# Projetos e ficheiros

Anterior: [MIDI e sincronização](midi-and-sync.md) · [Índice](../GUIDE.md) · Seguinte: [Beat-Train](beat-train.md)

## A página Project

Prime **SHIFT** + **Pad 16**. Funciona em todas as páginas, também no navegador de
samples (onde **SHIFT** + pad 1–15 carrega um ficheiro para o pad vazio seguinte) e
nos tipos de uma pista vazia.

![Project](../../images/screens/project.png)

- **B1** (**SAVE**): guarda já o projeto no seu ficheiro. Um projeto que ainda não
  tem ficheiro diz **SAVE AS**. **SHIFT** + **B1** (**SAVE AS**) guarda-o com um
  nome novo; o ficheiro antigo fica como estava. **K3** (**FOLDER**) define a
  pasta para onde vai (vê [Escolher a pasta](#escolher-a-pasta)).
- **B2** (**OPEN**): a lista de projetos.
- **B3** (**NEW**): começa um projeto novo (pergunta primeiro). A pergunta diz se o
  projeto aberto é guardado primeiro ou se as suas alterações se perdem. **B3**
  (**NEW**) começa-o sem pistas e abre os tipos de pista na pista 1. **B2** (**KIT**)
  começa-o com um dos kits de fábrica da MPC na pista 1, para que os pads toquem
  logo. **B1** cancela.

Ou roda o codificador para escolheres um e prime-o.

### Escolher a pasta

Quando dás nome a um projeto para o guardar, **K3** (**FOLDER**) define para onde vai:
**Projects** (o topo de `PerfectOS/Projects`), qualquer pasta dentro dela, ou
**New folder**. Começa na pasta que a lista de projetos mostra. Antes de abrires a
lista, começa na pasta do próprio projeto aberto.

![SAVE AS com a pasta em K3](../../images/screens/saveas.png)

Com **New folder**, **B3** (**SAVE**) pede a seguir o nome da pasta e guarda o
projeto nela. **B1** (**CANCEL**) aí não guarda nada.

### Um nome que já existe

Quando um projeto dessa pasta já tem o nome, o Perfect'OS pergunta:

![O SAVE AS pergunta antes de substituir um projeto](../../images/screens/askreplace.png)

- **B1** (**CANCEL**): volta ao nome, para o mudares. Não se guarda nada.
- **B2** (**KEEP BOTH**): guarda com um número depois do nome (**Song 2**).
- **B3** (**REPLACE**): guarda por cima do outro projeto. Os seus próprios samples e
  loops vão também, e a anulação não os traz de volta. Para o nome do próprio
  projeto aberto, a tecla diz **SAVE**.

### Guardar

O Perfect'OS guarda o projeto em segundo plano, como a app original. Três segundos
depois de teres usado um controlo pela última vez, escreve o projeto no seu
ficheiro, desde que nada toque, grave ou imprima. Um projeto novo recebe um ficheiro
próprio da primeira vez: **Project 1**, **Project 2** e assim por diante.

- A página Project mostra **SAVED**, ou **UNSAVED** até ao guardar seguinte.
- Enquanto o sequenciador toca, não se guarda nada. Pára, e o guardar segue-se.
- Um projeto MPC que abres não é guardado em segundo plano. Prime **B1**
  (**SAVE AS**) para lhe dares um ficheiro próprio.
- **B1** (**SAVE**) guarda de imediato, sem esperar pelo guardar em segundo plano.
- Com o MENU aberto (**GO**), o mosaico **PROJECT** tem um rebordo e um ponto âmbar
  enquanto o projeto tem alterações por guardar.
- O ecrã Exit guarda antes de desligar ou de sair.
- **NEW** e **LOAD** de outro projeto guardam primeiro o projeto aberto (**SAVES
  FIRST**). Um projeto ainda não guardado diz **CHANGES LOST**, e **LOAD** pergunta
  primeiro.
- Anular e refazer não são guardados com o projeto.
- Para guardar um estado anterior, prime **SHIFT** + **B1** (**SAVE AS**) antes de
  continuares.

Se o cartão não aceitar a gravação (está cheio, bloqueado ou foi retirado), nada
se perde:

- O projeto fica aberto com as alterações e o cabeçalho continua **UNSAVED**. Um
  projeto sem alterações continua guardado como estava. Um aviso diz porquê, como
  **Unsaved · card full**, e a página Project diz por extenso.
- A gravação em segundo plano tenta outra vez a cada dez segundos.
- **NEW**, **LOAD** e o ecrã Exit só avançam depois de o projeto estar guardado.
  Um **SAVE** ainda em curso também é esperado, mesmo com o Autosave desligado,
  antes de se perguntar o que quer que seja. Se o cartão recusar, **NEW** e
  **LOAD** perguntam: **B3** sai sem as alterações, **B1** fica. No ecrã Exit,
  **POWER OFF** e **MPC APP** dizem então **DISCARDS**: prime um outra vez para
  sair sem guardar.
- Liberta espaço no cartão e depois prime **B1** (**SAVE**).

Para guardar só quando escolheres, desliga o **Autosave**: na página Project, prime
**SHIFT** + **B2** (**AUTOSAVE**). Com **SHIFT** mantido premido, a luz da tecla está
acesa enquanto o Autosave está ligado. A definição é a mesma para todos os projetos.
Um projeto abre na pista e na cena que estavam escolhidas quando foi guardado pela
última vez. Também abre no modo em que o guardaste: **SAMPLE**, ou **SEQ** (em
Scenes, ou em Clips com **Scenes** desligado). Escolher outra pista ou modo não é
uma alteração que o Autosave guarde.

Com o Autosave desligado:

- **B1** (**SAVE**) é a única maneira de o projeto chegar ao seu ficheiro.
- Para voltar ao que foi guardado por último, abre a lista, prime o projeto aberto e
  escolhe **REVERT** (**TO SAVED**). Pergunta primeiro: **B3** (**REVERT**) volta
  atrás, **B1** cancela.
- **NEW**, **LOAD** de outro projeto e o ecrã Exit não guardam. Enquanto o projeto
  tem alterações, dizem **DISCARDS** (**LOAD**: **CHANGES LOST**), e **LOAD**
  pergunta primeiro.

O cabeçalho mostra **UNSAVED** a âmbar enquanto o projeto tem alterações.

O chop de um sample é guardado no ficheiro WAV do sample, como a MPC guarda as
fatias: as fatias, o tipo de chop e os cortes feitos à mão. O chop volta com o
sample em qualquer projeto.

![A lista de projetos](../../images/screens/projectlist.png)

Na lista:

- Roda o codificador para te moveres. **K1** salta, **K2** ordena.
- Prime o codificador ou prime **B3** para abrir uma pasta. **B1** volta atrás. No
  topo de `PerfectOS/Projects`, **B1** sobe até às pastas do próprio cartão, para
  que se possa carregar um projeto ou kit de qualquer sítio do cartão. No topo do
  cartão, **B1** fecha a lista.
- **B2** alterna entre o cartão e a unidade interna da MPC (**INTERNAL**). A unidade
  interna guarda os projetos da app original, o seu **Autosave**, e os **Demos** e
  **Kits** de fábrica. É só de leitura: os seus projetos têm Load e Load kit.
- A lista abre no projeto aberto da primeira vez e depois de carregares um projeto,
  senão onde a deixaste. Um projeto ainda não guardado no cartão abre-a no topo do
  cartão. Cada unidade guarda a sua própria pasta e linha.
- **SHIFT** + **B2** (**FIND**) encontra um projeto pelo nome (vê
  [Encontrar um projeto](#encontrar-um-projeto)).
- Prime o codificador ou prime **B3** num projeto para abrir a sua folha. As suas
  funções são cartões. O projeto aberto tem Save, Save as new, Rename, Duplicate,
  Move to folder, New folder here, Open at start (uma luz depois da palavra está
  acesa enquanto abre no arranque) e Delete. Outro projeto tem primeiro Load e **Load
  kit** (sem clips), que carrega o seu primeiro kit na pista escolhida, com os
  [efeitos de envio](kits-and-sampling.md#os-efeitos-de-send-de-um-kit) que os seus pads usam.
- Save (ou Load) é escolhido quando a folha abre. Roda o codificador para escolheres
  outro cartão e prime-o. **B1** fecha a folha. O Delete pergunta primeiro: **B3**
  (**DELETE**) apaga o ficheiro, **B1** cancela. A anulação não o traz de volta.
- **ERASE** num projeto pede para o apagar, como o Delete. **SHIFT** + **ERASE**
  duplica-o. Em **STARRED** ou **RECENT**, **ERASE** tira o projeto da lista e guarda o
  seu ficheiro.

![A folha de um projeto](../../images/screens/filesheetscroll.png)

![O Delete pergunta primeiro](../../images/screens/askdelete.png)

Enquanto um projeto carrega, uma folha Loading mostra o progresso. O áudio faz
fade out e volta.

### Projetos com estrela e recentes

As duas primeiras linhas de `PerfectOS/Projects`, e da pasta do topo do cartão,
depois de **SD card access**, são **STARRED** e **RECENT**. Cada uma mostra quantos
projetos tem. Premir abre uma como uma pasta; **B1** volta atrás.

![STARRED e RECENT no topo da lista](../../images/screens/projectlisttop.png)

- **STARRED**: os projetos a que deste estrela. **SHIFT** + **B3** (**STAR**) dá
  estrela ao projeto sob o cursor, ou tira-lha. A luz da tecla está acesa num
  projeto com estrela, e um projeto com estrela mostra uma estrela em todas as
  pastas.
- **RECENT**: os últimos 16 projetos que abriste ou guardaste, o mais recente
  primeiro.

Um projeto noutra pasta mostra o nome dessa pasta. Um projeto a que mudes o nome ou
que movas continua nas listas. O Perfect'OS guarda-as em
`PerfectOS/StarredProjects.txt` e `PerfectOS/RecentProjects.txt`.

### Encontrar um projeto

1. Na lista, prime **SHIFT** + **B2** (**FIND**).
2. Toca numa tecla por cada letra de uma parte do nome, como na folha Name: **3**
   **7** encontra Drive home e Night Drive. As letras encontradas aparecem
   sublinhadas na lista, e a lista fica mais curta à medida que escreves. As teclas
   encontram o início de uma palavra. Se nenhuma palavra começar com elas, três
   teclas ou mais encontram uma parte dentro de uma palavra. Os nomes que começam
   com as letras vêm primeiro. Sem nada escrito, o projeto mais recente vem
   primeiro.
3. Roda o codificador, ou prime o pad 1 ou 3, para escolheres um. **FOLDER** mostra
   onde está. **−** e **+** movem cinco de cada vez.
4. Prime o codificador ou prime **B3** (**OPEN**). A folha do projeto abre com Load
   primeiro: prime outra vez para o carregar.

![FIND com DR escrito](../../images/screens/projectfind.png)

No cartão, o FIND procura em `PerfectOS/Projects` e no `MPC-Sample/Projects` da app
original, também nas suas pastas. Na unidade interna procura aí. **ERASE** apaga uma
letra, **SHIFT** + **ERASE** todas, e **B1** (**CANCEL**) volta à lista.

### Apagar um projeto

1. Abre a lista de projetos: **SHIFT** + **Pad 16**, depois **B2** (**OPEN**).
2. Roda o codificador até ao projeto.
3. Prime **ERASE**: a sua folha abre em Delete.
4. Prime **ERASE** outra vez para o apagar.

Apagar é para sempre: a anulação não traz um projeto de volta. A partir do
computador, a página web também o faz: o separador **Files**, a pasta
`PerfectOS/Projects`, e depois apaga o ficheiro `.mldp` do projeto.

## Nomes

A folha Name abre quando guardas ou mudas o nome de um projeto, sample, som, banco,
marcador, cena ou pista.

![A folha Name](../../images/screens/nameproject.png)

- Os pads são o teclado de um telemóvel: **1** **2** **3** nos pads 13–15, **4** **5**
  **6** nos pads 9–11, **7** **8** **9** nos pads 5–7 e **0** no pad 2. Toca em cada
  tecla uma vez por cada letra: **3** **7** **8** **6** escreve Drum. Não esperas
  entre toques.
- A palavra que escreves aparece sublinhada. `1/4` à direita do nome quer dizer a
  primeira de quatro escolhas: as palavras que as mesmas teclas formam, depois as
  outras letras da última tecla. O pad 3 (**›**) mostra a seguinte, o pad 1 (**‹**)
  a anterior.
- Se nenhuma palavra servir, só a última letra aparece sublinhada. O pad 3 muda essa
  letra para a seguinte da sua tecla, com o dígito no fim. Qualquer nome pode ser
  escrito assim.
- **0** escreve um espaço e termina a palavra. **1** tem os sinais `-` `_` `.` `&`
  `'` `(` `)`: toca nele e depois no pad 3 para o sinal seguinte.
- Mantém uma tecla premida para o seu dígito. O pad 12 (**123**) muda para dígitos,
  um por toque. Prime-o outra vez (**ABC**) para letras.
- O pad 8 (**T9**) desliga e volta a ligar o T9. Fica brilhante enquanto o T9 está
  ligado. Com o T9 desligado, toca outra vez numa tecla para mudar a letra: **2** é
  A, **2** **2** é B, **2** **2** **2** é C, depois 2. Para duas letras na mesma
  tecla, espera um momento ou prime o pad 3 entre elas. Noutras alturas, os pads 1
  e 3 movem o cursor. As letras escritas assim nunca são trocadas por uma palavra.
  O FIND não tem pad **T9**.
- O pad 16 apaga uma letra. Mantém-no premido para apagar mais, depois palavras
  inteiras. Apaga até uma palavra para a mudares com os pads 1 e 3.
- Enquanto uma palavra está sublinhada, **K1** (**WORD**) escolhe entre as mesmas
  palavras, depois entre palavras mais longas que começam com ela. Noutros momentos
  **K1** (**SUGGEST**) escolhe um nome já feito, como o mesmo nome com o número
  seguinte.
- O Perfect'OS guarda as palavras dos nomes que guardas e mostra-as primeiro da vez
  seguinte. Também encontra as palavras nos nomes do teu projeto, pistas, cenas,
  marcadores e sons.
- Roda o codificador para mover o cursor.
- **K2**, ou **SHIFT** + codificador, muda o carácter sob o cursor.
- **ERASE** apaga. **SHIFT** + **ERASE** limpa o nome.
- **B2** muda as maiúsculas: **Abc** (uma maiúscula no início de cada palavra),
  **ABC** ou **abc**. A palavra sublinhada muda com isso.
- **B3** (**SAVE**) ou premir o codificador guarda. **B1** cancela.

## Projetos da MPC Sample

O Perfect'OS abre projetos da MPC Sample original (`.xpj`), estejam onde estiverem no
cartão. Quando o cartão tem a pasta `MPC-Sample/Projects` da app original, a lista
de projetos mostra-a como a pasta **MPC Sample**. Prime **B2** (**INTERNAL**) para os
projetos da unidade interna da MPC, com as demos e os kits de fábrica.

A sua folha tem Load e Load kit. O Load abre uma cópia. O projeto original não é
alterado. **SAVE AS** na página Project cria um projeto do Perfect'OS (`.mldp`) com
cópias próprias dos samples (vê [Os samples de um projeto](#os-samples-de-um-projeto)).

- Cada pista Drum torna-se uma pista de kit. Cada sequência torna-se o clip com esse
  número, com o seu tempo. O nome de uma sequência torna-se o nome da cena em
  **Scenes** (um nome predefinido, como *Sequence 01*, fica em branco).
- Cada clip mantém o compasso da sua sequência. Quando as sequências têm compassos
  diferentes, **BPM per clip** fica ligado, e com um só tempo global cada clip tem
  esse tempo.
- A música torna-se **Song** (vê [Song](song.md)):
  - Cada passo torna-se um clip em cada pista que tem notas na sua sequência. Uma
    pista sem notas nessa sequência não recebe clip aí.
  - Um clip é tão longo como a sequência vezes as suas repetições. Os passos seguem-se
    uns aos outros a partir do compasso 1.
  - Cada passo tem um marcador com o nome da sua sequência, ou **SCENE** e o seu
    número.
  - Quando as sequências têm tempos próprios, a lane de tempo muda o tempo onde o de
    um passo difere do do passo anterior. Com um só tempo global, ou **Ignore Tempo**
    ligado, a música não tem lane de tempo.
  - O Perfect'OS tem uma só música. Quando o projeto tem mais do que uma música com
    passos, abre a primeira. A mensagem depois de carregar diz quando algo ficou de
    fora.
- Os projetos MPC 3 abrem da mesma maneira. As suas pistas Keygroup tornam-se pistas
  keygroup, e as suas pistas Audio tornam-se pistas de áudio (vê
  [Pistas de áudio](audio-tracks.md)).
- Transportados: regiões de pads, afinação, volume, pan, tipo de reprodução, mono,
  grupo de mute, envolvente, loop, Warp, filtro e pads com várias camadas.
- Não transportados: Pad FX, efeitos de insert e envios.

## Os samples de um projeto

Cada vez que guardas, os samples que o projeto toca são copiados para uma pasta ao
lado dele, `<name> Samples`, como faz a app original. O projeto passa a tocar essas
cópias. Mover, mudar o nome ou apagar os pacotes de samples do cartão não altera o
projeto.

- Um sample com o nome de outro que já está na pasta é copiado como `<name> 2`.
- Um ficheiro já copiado só é copiado outra vez quando o ficheiro de onde veio mudou
  desde então.
- Um sample que nenhum pad usa já é retirado da pasta no guardar seguinte. Depois de
  **Trim Sample**, a pasta só tem o ficheiro cortado. Quando o mais longo já estava
  na pasta, fica até ao primeiro guardar depois de abrires o projeto de novo, para
  que **UNDO** o possa trazer de volta.
- Os instrumentos (`.sfz`, `.xpm`, `.sf2` e o resto) não são copiados. Nomeiam outros
  ficheiros seus, por isso o projeto toca-os de onde estão.
- Um sample que ainda está a ser escrito (uma gravação ou um resample) é copiado no
  guardar seguinte.
- Quando um sample não pode ser copiado (o cartão está cheio), a mensagem diz quantos.
  O projeto é então guardado nomeando os samples onde estão.

A pasta acompanha o projeto: **Rename**, **Move** e **Duplicate** levam-na, e apagar o
projeto apaga-a. Uma pasta com esse nome criada num computador nunca é esvaziada nem
apagada.

### Samples movidos antes

Um projeto guardado antes de passar a guardar cópias nomeia os seus samples onde
estavam. Quando um destes projetos abre e um sample não está lá, o Perfect'OS procura
no cartão um ficheiro com o mesmo nome:

- A procura corre enquanto trabalhas. A mensagem diz quantos samples foram
  encontrados e quantos não.
- De vários ficheiros com esse nome, ganha o que está numa pasta com o mesmo nome de
  antes (`Packs/Drums/Kick.wav` movido para `User/Drums/Kick.wav`).
- Cada ficheiro encontrado toca logo no seu pad. O guardar seguinte copia-o para a
  pasta do projeto.
- Um sample não encontrado fica em silêncio. Põe-no de volta no seu pad à mão.

## Um cartão novo

Para passares para um cartão novo, copia as pastas do cartão antigo para o novo com
os mesmos nomes, por exemplo `PerfectOS/Projects`, `PerfectOS/Samples` e
`PerfectOS/Plugins`. Os projetos e os ficheiros de bancos encontram então os seus
samples e plug-ins no mesmo sítio do cartão novo.

## Acesso ao cartão SD

Liga a MPC a um computador para copiar ficheiros de e para o cartão, sem o tirar.

1. Liga a MPC ao computador com um cabo USB-C.
2. Abre a lista de projetos (**SHIFT** + **Pad 16**, **B2**) e prime o codificador em
   **SD card access** no topo.
3. O cartão aparece no computador como uma unidade. Copia os teus ficheiros.
4. Ejeta a unidade no computador. A MPC volta a ficar com o cartão sozinha
   (**Ejected on the computer**) e lê-o outra vez.

O Perfect'OS fecha primeiro os seus ficheiros no cartão, por isso as pistas de áudio
e as pistas congeladas ficam em silêncio até o cartão voltar. Se algo mais ainda tiver
um ficheiro aberto passados 5 segundos, a página diz **IN USE**. Prime **B1** e tenta
outra vez.

![SD card access](../../images/screens/cardaccess.png)

Desligar o cabo USB-C também devolve o cartão à MPC. Podes continuar a premir **B1**
(**EJECT**) para o recuperares de imediato.

Enquanto o cartão está emprestado ao computador, a página web não lhe consegue
aceder: o seu separador **Files** e os seus envios dizem que o cartão está emprestado
ao computador (SD card access) em vez de "no SD card".

## Partilha de ficheiros

Enquanto o Perfect'OS está a funcionar, um computador ligado por USB-C também pode
abrir o cartão como unidade de rede. O Perfect'OS continua a trabalhar e fica com o
cartão.

1. Liga-a em **SETTINGS** > **SYSTEM** > **FILE SHARING**. Está desligada quando o
   Perfect'OS é novo.
2. Liga a MPC ao computador com um cabo USB-C.
3. Num Mac, escolhe **PERFECTOS** em **Network** na barra lateral do Finder, ou
   escolhe **Go** > **Connect to Server** e escreve **smb://perfectos.local**. No
   Windows, abre `\\192.168.155.1` no Explorador de Ficheiros.
4. Liga-te como **Guest**, ou escreve qualquer nome com uma palavra-passe vazia.
5. Abre **SD Card**. Copia os teus ficheiros.
6. Ejeta **SD Card** no computador quando acabares.

Qualquer pessoa no computador pode ler e alterar todos os ficheiros do cartão
enquanto a partilha de ficheiros está ligada. Desliga-a quando acabares. Enquanto o
computador tem **SD Card** aberto, o SD card access não arranca; ejeta-o primeiro
no computador. A partilha de ficheiros precisa do firmware 1.3.0.12 da MPC; no
firmware 1.4 não arranca.

Enquanto o cartão está montado no computador, os pads continuam a tocar a pista
escolhida, e **PLAY**, **STOP** e **MAIN VOLUME** continuam a funcionar. Os outros
controlos esperam. O áudio USB e o MIDI USB continuam a funcionar. Se premires **B1**
antes de ejetares a unidade, a página mostra **STILL MOUNTED**. Prime **B1** outra vez
e o Perfect'OS pergunta se deve ejetar mesmo assim.

## Ficheiros no cartão

| Pasta | Conteúdo |
| --- | --- |
| `autorun/` | O próprio Perfect'OS. Não lhe mexas. |
| `PerfectOS/Samples/` | Os teus samples. O Perfect'OS escreve aqui `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (programas com auto sample) e `Stems/` (os stems de um sample). |
| `PerfectOS/Projects/` | Projetos (`.mldp`), e as pastas `Loops`, `Prints` e `Audio` de cada projeto |
| `PerfectOS/Mixdowns/` | Misturas finais da Song |
| `PerfectOS/Stems/` | Os stems de uma música |
| `PerfectOS/MIDI/` | Ficheiros MIDI exportados |
| `PerfectOS/MPC 3/` | Projetos MPC 3 exportados da Song |
| `PerfectOS/Ableton/` | Live Sets do Ableton exportados da Song, uma pasta cada |
| `PerfectOS/Progressions/` | Progressões de acordes que crias |
| `PerfectOS/Sounds/` | Sons que guardas |
| `PerfectOS/Cache/` | Samples de instrumentos descodificados, e samples longos MP3, FLAC, Ogg e AIFF como WAV. Pode apagar-se: o Perfect'OS volta a criá-los. |
| `PerfectOS/Plugins/` | Plug-ins VST3, LV2, CLAP e VST2 |
| `PerfectOS/Plugin Data/` | Definições e presets de plug-ins |
| `PerfectOS/iPhone/` | O que emparelha a MPC com um iPhone para a sua internet. Apaga-a para esquecer todos os telefones. |
| `PerfectOS/Schwung/` | Módulos Schwung, os seus presets e o que guardam (vê [Onde os módulos guardam os ficheiros](plug-ins.md#onde-os-módulos-guardam-os-ficheiros)) |
| `PerfectOS/Crashes/` | Relatórios de falhas, um ficheiro por falha (vê [Resolução de problemas](exit-and-troubleshooting.md#resolução-de-problemas)) |
| `PerfectOS/SysEx/` | Ficheiros `.syx` para pistas MIDI |
| `PerfectOS/Quest/` | As tuas pontuações no [MPC Quest](basics.md#mpc-quest). As suas exportações vão para `PerfectOS/Samples/Quest/`. |
| `PerfectOS/settings` | As definições do Perfect'OS |

O Perfect'OS não cria outras pastas no topo do cartão. `Samples/` e `SysEx/` aí, onde
as versões mais antigas as guardavam, continuam a ser lidas. Move o que está em
`Samples/` para `PerfectOS/Samples`, e os projetos encontram os seus samples no sítio
novo.

## A página web

Enquanto o Perfect'OS está a funcionar, liga a MPC a um computador com USB-C e abre
**http://perfectos.local** (ou **http://192.168.155.1**) num navegador. O seu cabeçalho
mostra **Perfect'OS** e a versão em funcionamento enquanto a MPC responde.
Enquanto um Mac partilha a internet com a MPC, só **http://perfectos.local** abre
(vê [Partilhar a internet do computador](plug-ins.md#partilhar-a-internet-do-computador)).

**Começar**, no topo da página inicial, leva ao essencial: três cartões (Beat-Train,
Song → Kit, learning) e o **projeto aberto na MPC**, com o seu nome e se tem
alterações por guardar. **Novo projeto** abre um novo (com o kit de fábrica na pista
1), **Guardar** guarda o aberto, **Abrir…** lista os projetos do cartão. Antes de deixar um
projeto com alterações, a página pergunta: **Guardar primeiro**, **Continuar sem guardar** ou
**Cancelar**. A ligação **Folha de uma página** abre a folha imprimível. Tem estes
separadores:

- **Dispositivo**: o ecrã da MPC, em direto (cerca de seis imagens por segundo), a versão
  em funcionamento, o espaço livre do cartão e os plug-ins em `PerfectOS/Plugins`.
  Larga um zip de versão do Perfect'OS em **Atualização** e prime **Enviar** (vê
  [Atualizar o Perfect'OS](#atualizar-o-perfectos)), ou o `-mpc-sample.zip` de um plug-in
  em **Plug-ins** e prime **Instalar** (vê [O que funciona](plug-ins.md#o-que-funciona)).
- **Ficheiros**: as pastas do cartão. Toca ficheiros de áudio no navegador, transfere
  ficheiros, envia ficheiros (com **Carregar** ou largando-os na lista), cria pastas
  (**Pasta**) e apaga ficheiros ou pastas. O navegador pergunta antes de apagar. Um
  envio nunca substitui um ficheiro com o mesmo nome. A pasta `autorun` não é
  mostrada. Pastas de kits inteiras, zips de kits e expansões MPC sobem de uma só
  vez (vê [Enviar um kit a partir da página web](#enviar-um-kit-a-partir-da-página-web)).
- **Get more**: a lista de plug-ins da Ellic Studio e o catálogo de módulos da
  Schwung. Instala, atualiza e remove-os no cartão (vê
  [Obter mais plug-ins](plug-ins.md#obter-mais-plug-ins) e
  [Módulos Schwung](plug-ins.md#módulos-schwung)).
- **Primeiros passos** e **Manual**: páginas passo a passo (em francês; nos outros idiomas
  este separador abre o arranque rápido) e este manual, com uma pesquisa.
  Funcionam sem ligação à internet.

A página fala treze idiomas. Escolhe um na lista do canto superior direito, debaixo da bandeira; o navegador
lembra-se dele. O manual e o arranque rápido seguem-no.

Para o Screen Mirror num navegador ou no OBS, abre **perfectos.local/mirror** (vê
[Screen Mirror](settings.md#screen-mirror)). **perfectos.local/storage** mostra, em
texto simples, como a MPC vê o seu armazenamento e o cartão; ajuda quando o SD card
access não encontra nenhum cartão.

Os envios esperam enquanto o cartão está num computador com SD card access. Quando o
Perfect'OS pára, a página web própria da MPC volta.

### Enviar um kit a partir da página web

Em **Ficheiros**, abre a pasta para onde o kit vai (por exemplo **PerfectOS › Samples**),
depois:

- **Pasta do kit**: escolhe a pasta do kit no computador. É refeita tal como está,
  subpastas incluídas (programas `.xpm`, samples, uma expansão MPC descompactada).
- Ou arrasta a pasta para a lista de ficheiros.
- Ou envia o **.zip** do kit. A página pergunta se o descompacta aqui; **Cancelar**
  envia o zip tal como está.
- Ou envia **expansões MPC** (`.xpn`), uma ou várias de uma vez. A página pergunta
  uma vez, depois instala cada uma aqui, numa pasta com o seu nome. **Cancelar** envia
  o `.xpn` tal como está. Uma expansão protegida (encriptada) vai como está: na MPC,
  escolhe-a no navegador de samples e prime o codificador para a instalar (vê
  [Expansões e capas](kits-and-sampling.md#expansões-e-capas)).

Os ficheiros ocultos do macOS (`._…`, `__MACOSX`) ficam de fora. Na MPC, o kit
aparece então no navegador de samples.

### Um adaptador USB Ethernet

Um adaptador USB Ethernet põe a MPC na tua rede e online: **Get more**, na MPC e na
página web, transfere sem computador, e qualquer computador, telefone ou tablet na
rede pode abrir a página web.

1. Liga o adaptador a um hub USB alimentado e o hub à porta USB-C da MPC. A porta
   não dá alimentação.
2. Liga o adaptador ao teu router com um cabo de rede.
3. Em **Settings** > **SYSTEM**, define **USB HOST** como **On**.
4. Espera que **NETWORK** mostre um endereço. Carrega no codificador em cima dele:
   a página mostra o endereço e um **PIN**.
5. Abre **http://perfectos.local** ou **http://** e esse endereço num dispositivo na
   mesma rede e escreve o PIN.

![NETWORK: the address and the PIN](../../images/screens/network.png)

O navegador mantém a sessão até a MPC reiniciar ou premires **B3 NEW PIN**. O PIN é
outro a cada arranque. Depois de cinco PINs errados, ninguém consegue entrar durante
um minuto.

A página é HTTP simples: quem conseguir ler o tráfego da tua rede também consegue
ler o PIN. Usa o adaptador numa rede em que confies.

Enquanto USB HOST está On, o áudio USB, o MIDI e a partilha de ficheiros com um
computador estão desligados. Experimentado com um adaptador Realtek (o driver
`r8152`) no firmware 1.3.

### A internet de um iPhone

Um iPhone que partilha a internet por USB (**Personal Hotspot**) põe a MPC online
sem router nem computador. As transferências usam os dados móveis do telefone.

1. Liga um hub USB alimentado à porta USB-C da MPC e o iPhone ao hub, com o seu
   próprio cabo. Um iPhone ligado diretamente à MPC não funciona: a porta não dá
   alimentação.
2. Em **Settings** > **SYSTEM**, define **USB HOST** como **On**.
3. No iPhone, abre **Settings** > **Personal Hotspot** e liga **Allow Others to
   Join**.
4. Quando **NETWORK** mostrar **Tap Trust on the iPhone**, desbloqueia o telefone,
   toca em **Trust** e escreve o código. A MPC lembra-se: da próxima vez o telefone
   liga-se sozinho.
5. Espera que **NETWORK** mostre um endereço.

**Turn on Personal Hotspot** quer dizer que falta o passo 3. Se tocaste em **Don't
Trust**, desliga o telefone e volta a ligá-lo.

A página web também pede aqui o **PIN**, como com um adaptador USB Ethernet. Com os
dois no hub, o Perfect'OS mostra o endereço do adaptador.

O cartão lembra-se do telefone, em `PerfectOS/iPhone`, por isso tocas em **Trust**
uma vez. Os ficheiros que lá estão são chaves do telefone: apaga a pasta antes de
dares o cartão a outra pessoa.

## De uma música a um kit na página web

O separador **Música → Kit** da página web transforma uma música (MP3, WAV, FLAC, Ogg,
AIFF ou M4A, 10 minutos no máximo) nos seus quatro stems e num kit de bateria de 16
pads, guardado como um banco no cartão.

1. Abre **perfectos.local**, separador **Música → Kit**.
2. Escolhe a música e dá nome ao kit (senão fica com o nome do ficheiro).
3. **Separar em**: **este PC** (o predefinido) ou **na MPC**.
4. **Enviar e criar o kit**. A barra mostra até onde vai.

**Neste PC**, o navegador separa a música com o processador do computador: o mesmo
motor da MPC (Spleeter), mas alguns segundos por minuto de música. Da primeira vez, a
página carrega do cartão o modelo de separação (78 MB) e guarda-o. Os quatro stems
são enviados para a MPC, que corta o kit. Mantém a página aberta até ao fim.

**Na MPC**, a música vai para `PerfectOS/Samples/Imports` e a máquina separa-a ela
própria: cerca de um minuto por minuto de música, três vezes isso com **Melhor qualidade**. Podes fechar a página e continuar a tocar entretanto.

**O que obténs:**

- Os quatro stems em `Samples/Stems`: `<name> DRUMS`, `BASS`, `MUSIC` e `VOCALS`.
- Os sons do kit em `Samples/Song Kits/<name>`: as pancadas do stem de bateria,
  ordenadas pelo seu som: para cada tipo, primeiro o som que a música mais usa.
- Um banco em `Samples/Banks`, com o nome `<name> <tempo> BPM`: o banco A é o kit com
  o bombo no pad 1 (1 bombo, 2 tarola, 3 prato de choque, 4 prato, 5 tom, 6 uma
  segunda tarola, 7 prato de choque aberto, 8 tom de chão, 9-16 mais variantes), o
  banco B os quatro stems nos pads 1-4, o banco C o mesmo kit ordenado (1-2 bombos,
  3-4 e 8 tarolas, 5-6 pratos de choque fechados, 7 prato de choque aberto), o banco
  G o kit disposto como no Beat-Train (1 tarola, 2 prato de choque, 3 tom, 4 prato, 5
  bombo, 8 tom de chão), os bancos D, E e F 16 chops do baixo, da música e da voz,
  compasso a compasso ao tempo (um stem quase silencioso não recebe banco). Abre-o na
  pasta **Banks** do navegador de samples como um banco que guardaste: a folha LOAD
  KIT põe cada banco no seu lugar (A a G). O tempo no seu nome define o do projeto.

A página mostra os 16 pads: clica neles para ouvires cada som. **Transferir o kit (.zip)** leva os sons do kit para o computador, e cada stem tem a sua própria ligação
de transferência. Os kits feitos antes estão listados no fundo da página.

**Carregar na MPC.** Este botão, sob os pads ou na lista de kits, abre um projeto novo
na MPC com o kit na pista 1: todos os seus bancos no lugar (A o kit, B os stems, C o
kit pela ordem da MPC, D a F os chops), sem navegador nem LOAD KIT. O projeto fica com
o nome do kit e o tempo do seu banco. Quando o projeto aberto na MPC tem alterações por
guardar, a página pergunta primeiro: **Guardar e carregar**, **Carregar sem guardar** ou
**Cancelar**.

**Cortar um som do kit.** Clica num pad: a sua onda abre no stem de bateria, à volta da
pancada. Arrasta a linha verde (início) e a vermelha (fim), ouve-o com **Ouvir o corte**
e depois **Guardar**: a MPC corta o som outra vez a partir do stem de bateria e substitui
o ficheiro. Na MPC, carrega o banco de novo para ouvires o som novo.

**Beat-Train.** Cada kit também cria uma música em `BeatTrain/Songs/<name>`: a sua
partitura de bateria (4 níveis) a partir das pancadas do stem de bateria, os quatro
stems como o seu áudio, e uma pasta `sounds` com os sons do kit para cada pad. **Tocar no Beat-Train** abre a página do jogo (vê [Beat-Train](beat-train.md)). Para um kit
feito antes, **Criar para o Beat-Train** na lista cria-a.

**Apagar um kit.** **Eliminar**, na lista, mostra primeiro tudo o que vai sair do cartão
(os sons do kit, o seu banco, os seus quatro stems e a sua música do Beat-Train),
depois apaga-o quando confirmas. Não se pode anular.

A MPC separa uma coisa de cada vez: enquanto o STEMS corre na máquina, a página
espera por ele.

## Atualizar o Perfect'OS

1. Transfere o zip da versão nova (`PerfectOS-MPC-Sample-<version>.zip`). Não o
   descompactes.
2. Copia o zip para o nível superior do cartão, com o **SD card access** ou um leitor
   de cartões. Ou envia-o a partir de um navegador: com a MPC ligada ao computador por
   USB-C, abre **http://perfectos.local** (ou **http://192.168.155.1**), escolhe o zip
   em **Atualização** e prime **Enviar**.
3. Quando a reprodução está parada, o Perfect'OS pergunta **Update to <version>?**.
   Prime **B3** (**INSTALL**). Para manteres esta versão por agora, prime **B1**
   (**LATER**). O Perfect'OS pergunta outra vez depois do SD card access ou da
   próxima vez que arrancar.
4. O Perfect'OS guarda o projeto, verifica o zip, escreve-o no cartão e reinicia. O
   cabeçalho mostra então **Updated to <version>**. O Perfect'OS apaga o zip do
   cartão.

![A pergunta de atualização](../../images/screens/updateask.png)

O Perfect'OS só oferece versões oficiais mais novas do que a que está a correr. Um zip
que foi alterado, ou que não veio da página de versões do Perfect'OS, é ignorado. Se a
atualização falhar (por exemplo, o cartão está cheio), o ecrã mostra o motivo e nada é
alterado. Prime **B1** para o fechar. A versão anterior fica no cartão em
`autorun/perfectos.prev`.

O Melodee 0.1.0 não se pode atualizar desta maneira. Para sair da 0.1.0, instala a
versão nova à mão, como em [Instalar](../../../README.md#install).

### Atualizações e menus de arranque

Uma atualização instala-se onde o Perfect'OS corre: no topo do cartão
(`autorun/perfectos`), ou na pasta de um menu de arranque como a do SampleBoot
(`autorun/mods/<name>/perfectos`). Sob um menu de arranque, os ficheiros `autorun.sh`
do próprio menu não são tocados. Os passos são os mesmos nos dois casos.

---

Anterior: [MIDI e sincronização](midi-and-sync.md) · [Índice](../GUIDE.md) · Seguinte: [Beat-Train](beat-train.md)
