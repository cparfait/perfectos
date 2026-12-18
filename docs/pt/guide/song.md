# Song

Anterior: [Sequenciação](sequencing.md) · [Índice](../GUIDE.md) · Seguinte: [Looper](looper.md)

Prime **SHIFT** + **Pad 12** para abrir **Song**. Prime outra vez na Song
para a fechar. As teclas próprias da Song continuam a ser as suas ações:
**B1** (**EXPORT**), **B2** (**MUTE**) e **B3** (**PLACE**, ou **DUPLICATE**
num clip). Cada pista tem uma faixa. Cada faixa contém cópias dos clips
dessa pista, colocadas na linha do tempo. Nesta página, uma cópia colocada é
um clip, e o clip da própria pista que ela toca (A1 a H16, os que estão em
Clips) é o seu clip de origem. O cabeçalho mostra o compasso e a hora do
cursor, e o loop.

![Song](../../images/screens/song.png)

| Controlo | Ação |
| --- | --- |
| Codificador | Move o cursor um compasso. |
| Pads | Selecionam uma faixa. Uma pista vazia abre os seus [cartões de pista nova](tracks.md#criar-uma-pista-nova) e depois volta à Song. |
| **K1** | Zoom (4–64 compassos). |
| **K2** / **K3** | O clip de origem e a duração (1–128 compassos) do próximo clip, ou os do clip sob o cursor. **K2** percorre os clips de origem da pista que têm notas e o próximo vazio (A1, A2 … H16). |
| **PAD BANK** | Mostra as 16 pistas de uma vez, ou outra vez as faixas da pista selecionada. Com todas as pistas à vista, copiar, colocar e apagar um intervalo de loop atuam em todas as pistas. |
| **B3** | Coloca no cursor um clip com o clip de origem de **K2** e a duração de **K3**. O cursor vai para o fim do clip, onde vai o seguinte. Num clip: duplica-o a seguir a ele, com o cursor na cópia. |
| **B2** (**MUTE**) | Silencia ou volta a ativar o clip. A luz da tecla está acesa enquanto o clip está silenciado. |
| **SHIFT** + **B2** (**MOTION**) | Abre o clip de origem na página Motion. |
| **SHIFT** + **B3** (**OWN CLIP**) | Dá ao clip a sua própria cópia do seu clip de origem. |
| **SHIFT** + **B1** (**JAMS**) | Os jams que tocaste fora da Song, para pôr depois do fim da song (ver [Captura de jams](#captura-de-jams)). |
| Carregar no codificador | Abre as notas do clip: Roll, ou Step Edit num kit. Em tempo vazio, coloca um clip, como **B3**. Com uma parte na mão: coloca-a no cursor. |
| Manter o codificador premido | O Menu, com **COPY PART** (ver [Secções](#secções)) e, num clip, **MOVE CLIP** (ver [Mover um clip](#mover-um-clip)). |
| **CHOP** | Divide o clip no cursor. |
| **ERASE** | Apaga o clip. Com um intervalo de loop: retira os seus compassos (ver [Secções](#secções)). |
| **SHIFT** + **ERASE** | Copia o clip, colocado a seguir a ele. Com um intervalo de loop: copia os seus compassos. |
| **NOTE REPEAT** | Repete o clip até ao marcador seguinte. |
| **LOOP** | Prime-o no primeiro compasso, move o cursor, prime-o no último compasso: esse é o loop. Num clip, prime-o duas vezes sem mover o cursor para repetir em loop os compassos do clip. Com um loop ligado, uma pressão desliga-o. |
| **SHIFT** + carregar no codificador | Acrescenta um marcador. Num marcador: dá-lhe nome. |
| **−** / **+** | Saltam entre marcadores (sem marcadores, entre limites de clips). |
| **PLAY** | Toca a song a partir do cursor. |
| **SHIFT** + **PLAY** | Depois de a song parar: continua-a a partir do compasso onde parou. Depois de a song tocar até ao fim: toca-a a partir do compasso 1. |

Cada edição de clip é um passo de anular. Enquanto o loop toca, de cada vez
que ele dá a volta, o clip de cada pista toca o seu clip de origem a partir
do ponto onde a song está, por isso um loop dentro de um clip mais longo
mantém-se a tempo. Um clip que alteras enquanto toca ouve-se a partir do
compasso seguinte.

Um clip que termina a meio do seu clip de origem corta os seus sons no fim:
os samples one-shot e as notas mantidas não continuam a tocar no compasso
seguinte. Um clip que termina no fim do seu clip de origem deixa-os
extinguir-se. Um clip silenciado a seguir corta-os.

**Faixa de tempo**: **SHIFT** + **K1** (**BAR TEMPO**) define o tempo a
partir do compasso do cursor. Roda-o abaixo de 30 (**Off**) para remover
esse ponto. **SHIFT** + **K2** (**SHAPE**) faz da mudança um **Step** no seu
compasso ou uma **Ramp** a partir do ponto anterior. Antes do primeiro
ponto, toca o tempo do projeto: premir uma cena que tem tempo próprio muda-o.
Com pontos, a faixa aparece por cima das pistas com o tempo no cursor.

![A faixa de tempo](../../images/screens/songtempo.png)

## Mover um clip

1. Põe o cursor no clip.
2. Mantém o codificador premido para abrir o Menu e escolhe **MOVE CLIP**. O
   cursor vai para o primeiro compasso do clip e o cabeçalho mostra **MOVE**
   e os seus compassos.
3. Roda o codificador até ao novo primeiro compasso. **−** e **+** saltam
   entre marcadores. O clip mostra onde ficaria.
4. Carrega no codificador ou prime **B3** (**PLACE**).

![Um clip na mão na Song](../../images/screens/songmove.png)

Um clip move-se na sua própria pista e mais nada se desloca. Só fica em
compassos livres: sobre outro clip tem um contorno vermelho, e colocá-lo diz
**Bars not free**. **B1** (**CANCEL**) ou **ERASE** deixam o clip onde
estava, e o pad de outra pista também. A mudança é um passo de anular.

## Inserir uma cena

Põe uma cena inteira na song, em todas as pistas de uma vez. Para isto,
Settings > **SEQ** > **Scenes** tem de estar em **On**.

1. Em [Scenes](sequencing.md#página-scenes), prime o pad da cena.
2. Mantém o codificador premido para abrir o Menu e carrega em **INSERT INTO
   SONG**. A Song abre com o cursor no fim da song. O cabeçalho mostra o que
   tens na mão: **VERSE · 4 BARS**.
3. Roda o codificador até ao compasso que queres, ou prime **−** / **+** para
   saltar entre marcadores. Para acrescentar no fim, deixa o cursor onde
   está.
4. Carrega no codificador, ou prime **B3** (**PLACE**). O que está no cursor
   e depois dele desloca-se para dar espaço, em todas as pistas. O cursor vai
   para o fim da parte: carrega outra vez para a colocar mais uma vez.
5. Prime **B1** (**CANCEL**) ou **ERASE** para a pousar. Sair da Song também
   o faz.

![Uma cena na mão na Song](../../images/screens/songinsert.png)

- A parte tem a duração do clip mais longo da cena com notas, em compassos
  inteiros. Os clips mais curtos repetem-se.
- Cada pista recebe um clip que toca o clip que a cena guarda para ela. Uma
  pista desligada, ou num clip vazio, não recebe nenhum. Uma pista
  silenciada na cena recebe um clip silenciado.
- Os clips da própria cena são os clips de origem: edita um e mudam os dois.
  **SHIFT** + **B3** (**OWN CLIP**) dá a um clip a sua própria cópia do seu
  clip de origem.
- O nome da cena, ou **SCENE** e o seu número, passa a ser um marcador.
  Colocada duas vezes seguidas, recebe um só marcador.
- O tempo próprio da cena vai para a faixa de tempo. O que vem depois mantém
  o tempo que tinha.
- Uma cena sem tempo continua ao tempo da song. Colocada onde a song ainda
  não tem nenhum ponto de tempo, mantém o tempo que ouves quando premes o seu
  pad, se outra cena tiver um tempo próprio.
- O intervalo de loop desloca-se com os compassos em que está.
- Cada colocação é um passo de anular. Sem espaço (256 clips ou 999
  compassos), nada muda e o ecrã diz **Song full**.

## Secções

**COPY PART** copia a parte no cursor, do seu marcador até ao seguinte (ou
ao fim da song), em todas as pistas:

1. Põe o cursor na parte.
2. Mantém o codificador premido para abrir o Menu e carrega em **COPY PART**.
   O cabeçalho mostra o nome da parte e os seus compassos.
3. Move o cursor e carrega no codificador, ou prime **B3** (**PLACE**), como
   para uma cena.

Os marcadores e as mudanças de tempo da parte vão com ela. Numa song sem
marcadores, a song inteira é uma só parte.

O intervalo de loop marca qualquer outra secção a copiar ou a retirar.

1. Move o cursor para o primeiro compasso da secção e prime **LOOP**. Move o
   cursor para o seu último compasso e prime **LOOP** outra vez. O
   cabeçalho mostra **LOOP** com os compassos.
2. Prime **PAD BANK** para trabalhar em todas as pistas (o cabeçalho mostra
   **ALL**), ou deixa-o para trabalhar na pista selecionada.
3. Prime **SHIFT** + **ERASE** para copiar a secção. O cabeçalho mostra
   **COPY** e os seus compassos.
4. Move o cursor e carrega no codificador, ou prime **B3** (**PLACE**). O que
   está no cursor e depois dele desloca-se para dar espaço. Carrega outra
   vez para colocar outra cópia a seguir, por exemplo para alongar uma
   parte. Prime **B1** (**CANCEL**) ou **ERASE** para parar.

Para retirar uma secção, define o intervalo de loop e prime **ERASE**. O que
vem depois recua para fechar o intervalo. Com todas as pistas à vista, os
marcadores e os pontos de tempo também se deslocam, e uma cópia traz os
seus. Cada colocação e cada apagamento é um passo de anular.

Se tocares a partir de um compasso depois do intervalo de loop, a song toca
até ao fim e para.

## Gravar na song

Com **SEQ RECORD** ligado enquanto a song toca, cada clip que lanças é
colocado na song.

1. Prime **PLAY** na Song. A song toca a partir do cursor.
2. Prime **SEQ RECORD**.
3. Lança clips ou cenas: em Clips, em Scenes, ou com **SEQ** premido. Cada
   lançamento coloca um clip na faixa dessa pista onde ele começa: no
   compasso seguinte, ou, com Settings > **SEQ** > **Launch** em **Clip
   end**, quando o clip em reprodução na pista (para uma cena, o clip mais
   longo em reprodução) termina. Até lá, o clip em reprodução continua.
   O clip colocado cresce um compasso de cada vez enquanto o seu clip de
   origem toca. Passados 128 compassos, um clip novo continua.
4. Prime **SEQ RECORD** outra vez, ou **STOP**. Cada clip termina com o
   compasso que estava a tocar.

Os punches de Pad FX que tocas enquanto gravas também ficam escritos na
song. Terminam onde a song termina.

### Pistas de áudio

Na faixa de uma pista de áudio, **SEQ RECORD** grava a entrada da pista na
faixa. A entrada é a definida em **INPUT** do Stage (**B2**).

1. Prime o pad da pista para selecionar a sua faixa. Move o cursor para o
   compasso onde começar.
2. Prime **SEQ RECORD** e depois **PLAY**. Depois da contagem de entrada, a
   gravação começa no cursor, num clip novo cujo clip de origem é o primeiro
   clip vazio da pista. O clip tem uma moldura vermelha e cresce um compasso
   de cada vez.
3. Prime **SEQ RECORD** outra vez, ou **STOP**. O clip termina com o
   compasso que estava a tocar. O seu clip de origem tem a mesma duração.

- Prime **SEQ RECORD** enquanto a song toca: a gravação começa no compasso
  seguinte.
- Os clips sob a gravação cedem-lhe o lugar.
- Com um loop ligado, a gravação para quando o loop dá a volta. Uma gravação
  tem 128 compassos no máximo.
- **SHIFT** + **−** (Undo) retira o clip e a gravação em conjunto.

## Captura de jams

O Perfect'OS guarda cada jam. De **PLAY** a **STOP**, fora da Song, anota
para cada compasso o clip que cada pista toca, as pistas que estão
silenciadas, o tempo e as cenas que lanças. Não tens de armar nada. Cada
passagem de **PLAY** a **STOP** é um jam próprio. A Song mostra quantos há
em baixo à direita (**3 JAMS**), com um ponto vermelho enquanto um está a
ser escrito.

1. Toca os teus clips: lança clips e cenas, silencia e ativa pistas, muda o
   tempo.
2. Prime **STOP**.
3. Abre a Song (**SHIFT** + **Pad 12**) e prime **SHIFT** + **B1**
   (**JAMS**).
4. Roda o codificador para escolher um jam e prime **B3** (**TAKE**).

**JAMS** mostra o jam escolhido em grande: as cenas que lançaste, os
compassos e os clips de cada pista. Por baixo, cada jam tem uma fila com uma
imagem pequena e a sua duração, o mais recente primeiro.

| Controlo | Ação |
| --- | --- |
| Codificador, **−** / **+** | Escolhem um jam. |
| **K1** (**FROM**) / **K2** (**TO**) | O primeiro e o último compasso a tirar. O resto fica esbatido. |
| **B2** (**PLAY**), **PLAY** | Toca o jam de **FROM** a **TO**, como a Song o fará. Prime outra vez, ou **STOP**, para parar. |
| **B3** (**TAKE**), carregar no codificador | Coloca os compassos depois do fim da song. |
| **ERASE** | Apaga o jam. |
| **B1** (**BACK**) | Volta à Song. |

**TAKE** coloca os compassos depois do fim da song, ou no compasso 1 quando
a song está vazia, e volta à Song:

- Cada sequência do mesmo clip de origem numa pista passa a ser um clip. Uma
  pista que não tocou nada, ou um clip de origem vazio, não recebe clip aí.
- Os compassos em que uma pista estava silenciada (ou outra pista estava em
  solo) passam a ser clips silenciados. **B2** (**MUTE**) repõe um.
- Cada cena lançada recebe um marcador com o seu nome, ou **SCENE** e o seu
  número.
- As mudanças de tempo passam a steps na faixa de tempo.

**TAKE** e **ERASE** são um passo de anular cada. Um jam fica na lista depois
de o tirares. O Perfect'OS guarda os 8 jams mais recentes e grava-os com o
projeto. Uma passagem com menos de 2 compassos não é guardada. Um jam
preenche a Song até 999 compassos e 256 clips; a mensagem diz quando ficou
alguma coisa de fora.

## Export

Prime **B1** (**EXPORT**):

- **B2** exporta. Roda primeiro o codificador para escolher o quê: um
  **MIXDOWN** (WAV de vírgula flutuante de 32 bits, de 24 bits ou de 16
  bits), **STEMS** (um WAV por pista e bus, um por submistura para onde as
  pistas tocam, cada pad de kit que a song toca, e a mistura), um **MIDI
  FILE**, um projeto **MPC 3** ou um **LIVE SET** do Ableton. A tecla mostra
  a escolha. Depois dá nome à exportação (ver
  [Dar nomes](projects-and-files.md#nomes)). Um **MIDI FILE**, um projeto
  **MPC 3** e um **LIVE SET** também funcionam com uma song vazia: levam os
  clips.
- **B3** (**CLIP**) escreve a song num clip novo em cada pista, de ponta a
  ponta.
- **B1** (**CANCEL**) volta à song.

![Export](../../images/screens/songexport.png)

As exportações vão para `PerfectOS/Mixdowns`, `PerfectOS/Stems/<name>/` e
`PerfectOS/MIDI` no cartão. Um ficheiro `.mid` no navegador carrega as suas
notas no clip da pista selecionada.

### Stems de pads de kit

**STEMS** também escreve cada pad de kit que a song toca como um WAV próprio,
numa pasta por kit junto ao WAV do próprio kit: `03 Drums pads/A01 Kick.wav`
é o pad A01 da pista 3, com o nome do seu sample.

- O WAV de um pad é o pad depois dos seus próprios efeitos, volume e pan, ao
  nível, pan e mute da pista do kit, tal como os seus sends de pad são
  tirados. Os efeitos, o filtro e a faixa de mixer da pista do kit não estão
  nele: sem nenhum no kit, os seus pads somam o WAV do kit.
- O WAV do próprio kit contém todos os seus pads, como antes. Usa um ou
  outro, não ambos.
- Com um plug-in ligado nos [MIDI FX](instrument-and-midi-tracks.md#midi-fx-em-kits)
  do kit, os pads que só o plug-in toca também recebem um WAV. O Perfect'OS
  olha então para todos os pads de A01 a F12 que têm um som, por isso os
  stems podem demorar mais a escrever.
- Um pad que fica em silêncio na song não recebe WAV. Os pads de um kit
  congelado não são separados.
- Quando há mais stems do que uma reprodução da song consegue escrever no
  cartão, **STEMS** toca a song outra vez para os restantes pads. A etiqueta
  de tarefa do cabeçalho diz que passagem está a correr (**STEMS 2/3**). Cada
  reprodução tem os mesmos toques.

### Projeto MPC 3

**MPC 3** escreve `PerfectOS/MPC 3/<name>.xpj` e a sua pasta
`<name>_[ProjectData]` com os samples. A MPC One, a Live, a Key, a X e o
software MPC 3 abrem-no.

- Cada pista de kit passa a ser uma pista de bateria. Os seus pads mantêm os
  samples, camadas, trim, loop, afinação, nível, pan, grupo de mute,
  envelope, filtro e warp.
- Um pad que toca um instrumento (SFZ, programa keygroup da MPC, EXS,
  DecentSampler), e um pad de sample que os seus clips tocam a outras
  alturas, passa a ser uma pista keygroup própria. As suas notas vão com
  ele.
- Uma pista keygroup passa a ser uma pista keygroup da MPC.
- Uma pista de áudio passa a ser uma pista de áudio da MPC. A gravação de
  cada clip passa a ser uma região de áudio em cada sequência que a toca.
- Uma pista de plug-in passa a ser uma pista de áudio dos seus prints. A
  exportação imprime primeiro cada clip com notas, saltando os prints que
  estão atualizados. O projeto precisa de um ficheiro para os seus prints:
  guarda-o primeiro.
- Cada cena passa a ser uma sequência da MPC. Cada pista toca o clip que a
  cena guarda para ela, nada onde a cena guarda a pista desligada, e o clip 3
  na sequência 3 onde não guarda nada. A song passa a ser uma sequência,
  **Song**, no primeiro número livre, e a MPC 3 abre nela.
- Uma pista MIDI passa a ser uma pista MIDI da MPC no seu canal, com o seu
  banco e programa. Escolhe a sua porta de saída na MPC.
- Uma pista enviada para uma submistura toca para a mesma submistura na MPC
  3. Cada submistura para onde uma pista toca mantém o seu nível, pan, mute e
  solo.
- Os efeitos, os sends, as faixas do mixer (trim, EQ, compressor, largura), o
  nome de uma submistura, os buses silenciados, as mudanças de tempo da song
  e os samples que não são ficheiros WAV ficam de fora. A mensagem depois da
  exportação diz o que ficou (**MIXER LEFT OUT** para o mixer).

### Live Set do Ableton

**LIVE SET** escreve `PerfectOS/Ableton/<name> Project/` com `<name>.als`
lá dentro e uma cópia de cada sample em `Samples/Imported/`. Copia a pasta
inteira para um computador e abre o `.als` no Ableton Live 12.1 ou posterior.

- Cada cena passa a ser uma cena na Session View, com o seu nome e tempo. O
  clip de uma pista nela é o clip que a cena guarda para essa pista, nenhum
  onde a cena guarda a pista desligada, e o clip 3 na cena 3 onde não guarda
  nada.
- A song é disposta na Arrangement View. Os seus marcadores passam a
  locators, o seu loop passa a ser o loop do Live e as suas mudanças de
  tempo passam a automação de tempo.
- As notas tocam como no Perfect'OS: swing, ratchets, a velocidade do clip e
  a duração própria de cada faixa são escritos.
- Cada pista de kit passa a ser um Drum Rack com um Simpler em cada pad. Os
  pads mantêm o sample, trim, nível, pan, afinação, envelope, one shot ou
  gate, loop, reverse, warp e camadas de velocidade. Um grupo de mute passa
  a grupo de choke.
- Um pad que os seus clips tocam a outras alturas passa a ser uma pista
  própria com um Simpler. Uma pista keygroup passa a ser um Simpler, ou um
  Sampler para um instrumento com várias zonas (o Sampler precisa do Live
  Standard ou Suite).
- Uma pista de plug-in passa a ser uma pista MIDI das suas notas sem
  instrumento, mais uma pista de áudio dos seus prints a seu lado. A
  exportação imprime primeiro cada clip com notas, como para a MPC 3: guarda
  primeiro o projeto.
- Uma pista MIDI passa a ser uma pista MIDI. Cada clip envia o seu programa.
- As gravações de uma pista de áudio passam a clips de áudio.
- Cada pista mantém o seu nível, pan, mute, solo e sends. Os buses para onde
  as pistas enviam passam a pistas de retorno.
- Os efeitos, o Motion, os filtros de pad, os sends de pad, as faixas do
  mixer, as submisturas e os buses silenciados ficam de fora: uma pista
  enviada para uma submistura toca para o master. A mensagem depois da
  exportação diz **MIXER LEFT OUT** quando o mixer tinha algum deles.

---

Anterior: [Sequenciação](sequencing.md) · [Índice](../GUIDE.md) · Seguinte: [Looper](looper.md)
