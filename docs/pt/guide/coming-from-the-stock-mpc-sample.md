# Quem vem da MPC Sample original

Anterior: [Visão geral](overview.md) · [Índice](../GUIDE.md) · Seguinte: [Princípios básicos](basics.md)

O Perfect'OS mantém os controlos impressos da MPC Sample. Se conheces a
aplicação original, quase tudo o que fazes continua a funcionar. Este
capítulo indica o que é igual, o que é diferente e como mudar os teus
hábitos.

O Perfect'OS arranca em **Full**, que mostra todas as páginas. O **Basic**
mostra as páginas da aplicação original, mais as pistas, os plug-ins, o
mixer e a Song (ver [Basic e Full](settings.md#basic-e-full)).

## O que fica igual

- Os nomes dos botões impressos mantêm o seu significado: **CHOP** faz chops,
  **SAMPLE RECORD** grava um sample, **SAMPLE SELECT** abre o navegador,
  **NOTE REPEAT** repete, **16 LEVELS** espalha um pad pelos 16 pads,
  **MUTE** silencia, **LOOP** repete o pad atual em loop.
- As funções de **SHIFT** impressas funcionam como na aplicação original:
  **SHIFT** + **SAMPLE** abre Input Config, **SHIFT** + **SEQ** abre Step
  Edit, **SHIFT** + **ERASE** copia, **SHIFT** + **PAD FX** abre Flex Beat,
  **SHIFT** + **CHOP** define Note On, **SHIFT** + **LOOP** inverte o pad,
  **SHIFT** + **16 LEVELS** define o tipo, **SHIFT** + **TAP TEMPO** define
  o metrónomo, **SHIFT** + **PLAY** continua, **SHIFT** + **−** / **+**
  anulam e refazem.
- As funções de **SHIFT** + pad impressas por baixo dos pads funcionam como
  na aplicação original. A única mudança é o **Pad 8**: abre Settings, e
  MIDI Config é uma das suas páginas.
- Um kit tem 128 pads em 8 bancos (A–H). Prime **PAD BANK** para o banco
  seguinte e **SHIFT** + **PAD BANK** para o anterior.
- As páginas de pad de um kit são as páginas do modo Sample original: Trim,
  Tune, Amp Env, Play, Mix, Filter e Filt Env. Os botões rotativos fazem o
  mesmo. No Stage estão agrupadas pelo que fazem: Trim, Tune e Amp Env em
  **B1**; Play em **B2**; Mix, Filter e Filt Env em **B3**.
- Os kits da MPC mantêm as cores dos seus pads.
- Mantém **SAMPLE** premido e prime um pad para selecionar esse pad sem o
  tocar.
- **SEQ RECORD** e **PLAY** gravam um clip. **ERASE** + pad apaga um pad ou
  as suas notas, como na aplicação original. **ERASE** + **SEQ RECORD**
  apaga de imediato as notas do pad selecionado; a aplicação original
  pergunta primeiro. **SHIFT** + **−** traz as notas de volta.
- **SHIFT** + **Pad 12** abre Song. **SHIFT** + **Pad 16** abre Project, em
  todas as páginas, também no navegador de samples.
- Prime **STOP** duas vezes para parar todas as notas: a segunda pressão,
  com a reprodução parada, envia all notes off.
- Mantém **TAP TEMPO** premido e roda o codificador para definir o tempo.
  Premido sem rodar, abre a página Tempo.
- Carrega no codificador para passar ao cartão de botões seguinte. O
  Perfect'OS acrescenta uma coisa ao codificador: mantém-no premido para
  abrir o Menu (ver [O Menu](basics.md#o-menu)).
- O projeto guarda-se em segundo plano. **SHIFT** + **Pad 16**, **B1**
  (**SAVE AS**) guarda-o com um nome novo.
- Knob FX, Pad FX, Flex Beat e o compressor master funcionam como na
  aplicação original, com os efeitos originais pela ordem original.
- Os indicadores de nível acendem-se nos níveis da aplicação original.

## O que é diferente

| Na aplicação original | No Perfect'OS |
| --- | --- |
| Um projeto é um kit. | Um projeto tem 16 pistas. Cada pista pode ser um kit, um keygroup, um instrumento plug-in, uma pista MIDI ou uma pista de áudio. Um projeto novo não tem nenhuma: abre na pista 1 com os tipos de pista. Para começar com o kit de fábrica da MPC na pista 1, prime **B3** (**NEW**) na página Project e depois **B2** (**KIT**). |
| **PAD BANK** premido + Pads 1–8 salta para o banco A–H. | **PAD BANK** premido + pad seleciona a pista 1–16. Para saltar de banco, mantém **PAD BANK** premido e roda o codificador ou prime **−** / **+**. |
| **SAMPLE** abre o modo Sample. | **SAMPLE** abre o **Stage**, as páginas de som da pista selecionada, a partir de qualquer página. Num kit, o Stage tem as páginas do modo Sample. No Stage, **SAMPLE** volta à primeira página de **B1**. Mantém **SAMPLE** premido para ver os pads da pista: **Pads** num kit, **Keys** num instrumento. |
| No modo Sequence, os pads selecionam sequências. | Com Settings > **SEQ** > **Scenes** ligado (vem desligado por omissão: só clips), o mesmo com cenas, a palavra do Perfect'OS para sequências: **SEQ** abre **Scenes** e os pads lançam uma cena em todas as pistas. **B2** e **B3** abrem **Roll** e **Motion**. Mantém **SEQ** premido em qualquer página para ver os clips da pista selecionada; **SHIFT** + pad lança então uma cena. |
| Uma sequência toca todos os pads do kit. | Uma cena guarda um clip por pista. Cada pista tem os seus próprios 128 clips, em bancos A–H. Para pôr uma pista noutro clip da cena, prime **B1** outra vez para **Clips**, ou mantém **SEQ** premido e prime um pad. |
| O modo Song é uma lista de sequências. | **Song** é uma linha do tempo com uma faixa por pista. Colocas clips nela e acrescentas marcadores e mudanças de tempo. A song de um projeto original abre como clips, com um marcador por passo. |
| Os projetos estão na unidade interna. | Os projetos do Perfect'OS estão no cartão, em `PerfectOS/Projects`. Na lista de projetos, **B2** (**INTERNAL**) mostra a unidade interna. Os projetos originais abrem como cópias (ver [Projetos da MPC Sample](projects-and-files.md#projetos-da-mpc-sample)). |
| **SHIFT** + **KNOB FX** (FX Select) escolhe os efeitos de pad. | **SHIFT** + **KNOB FX** abre as cadeias de efeitos: Track, Bus, Master e, num kit, Pad. |
| **SHIFT** + **SEQ RECORD** traz o último loop para a sequência. | **SHIFT** + **SEQ RECORD** (Recall) coloca a última frase que tocaste em cada pista no próximo clip vazio dessa pista. |
| **SAMPLE RECORD** grava um sample. | Num kit, o mesmo. Numa pista keygroup, plug-in ou MIDI grava como notas o que tocas ou cantas (ver [Gravar um instrumento ou uma voz como notas](instrument-and-midi-tracks.md#gravar-um-instrumento-ou-uma-voz-como-notas)). Numa pista de áudio abre o **INPUT** da pista. |
| Não tem looper. | Prime **LOOP** e **16 LEVELS** em simultâneo para abrir o **Looper** (em Full). |
| Não tem mixer. | Prime **PAD FX** e **KNOB FX** em simultâneo para abrir o [mixer](mixer-and-effects.md#o-mixer): todas as pistas, submisturas, buses, a entrada e o master, com sends, efeitos, EQ e um compressor. |
| Desliga-se com **POWER**. | Uma pressão curta em **POWER** abre o ecrã Exit: ficar, desligar ou voltar à aplicação original. |

![Stage num kit: AMP ENV, como no modo Sample](../../images/screens/stagekitampenv.png)

## Muda os teus hábitos

Estas são as ações que quem vem da aplicação original procura primeiro.

1. **Escolhe uma pista antes de tocar.** Os pads tocam a pista selecionada.
   Mantém **PAD BANK** premido e prime um pad para escolher uma. O
   cabeçalho mostra a pista selecionada à direita.
2. **Cria um kit e usa-o como antes.** Num projeto novo, a pista 1 mostra os
   tipos de pista: carrega no codificador em **Drum** e depois numa fonte.
   **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE RECORD** e **16
   LEVELS** funcionam no kit como na aplicação original.
3. **Toca em SEQ para cenas, mantém-no premido para clips.** As cenas vêm
   desligadas por omissão: define primeiro Settings > **SEQ** > **Scenes**
   como **On** (desligado, **SEQ** abre Clips). Um toque em **SEQ** abre
   **Scenes** (ou Clips, Roll ou Motion, se um deles foi o último aberto
   nessa pista). Manter **SEQ** premido transforma os pads nos clips da
   pista selecionada, a partir de qualquer página; **SHIFT** + pad lança
   uma cena em todas as pistas. A mudança acontece quando o clip ou a cena
   em reprodução termina, como na aplicação original, ou de imediato com a
   reprodução parada. Para mudar no compasso seguinte, define Settings >
   **SEQ** > **Launch** como **Next bar**.

   ![SEQ premido: a folha](../../images/screens/seqsheet.png)

4. **Usa SHIFT + carregar no codificador para recuar.** As páginas do
   Perfect'OS abrem-se umas a partir das outras. **SHIFT** + carregar recua
   uma página. **B1** é BACK ou CANCEL em todas as folhas. Uma página que
   abriste com uma função de **SHIFT** + pad fecha quando voltas a premir
   essa função.
5. **Abre os teus projetos originais.** Na página Project, prime **B2**
   (**OPEN**). Prime **B2** (**INTERNAL**) para os projetos da unidade
   interna, ou abre a pasta **MPC Sample** para os projetos originais no
   cartão.

---

Anterior: [Visão geral](overview.md) · [Índice](../GUIDE.md) · Seguinte: [Princípios básicos](basics.md)
