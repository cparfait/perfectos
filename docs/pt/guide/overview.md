# Visão geral

[Índice](../GUIDE.md) · Seguinte: [Quem vem da MPC Sample original](coming-from-the-stock-mpc-sample.md)

O Perfect'OS é uma app de groovebox para a MPC Sample. Corre a partir do cartão
microSD, no lugar da app original. Não altera nada na própria MPC.

O Perfect'OS é um fork do Melodee 0.18.1, a app de groovebox de Kerem Kilic
(Ellic Studio), sob a mesma licença (AGPL-3.0). Tudo o que o Melodee faz, o
Perfect'OS também faz. Vê [O que o Perfect'OS acrescenta](#o-que-o-perfectos-acrescenta)
para o resto.

Um **projeto** do Perfect'OS tem:

- **16 pistas**, uma para cada pad. Um projeto novo não tem nenhuma: abre na
  pista 1 com os tipos de pista (vê [Criar uma pista nova](tracks.md#criar-uma-pista-nova)).
  Uma pista é de um destes tipos:
  - **Kit** (SAMPLER): 128 pads em 8 bancos (A–H), cada pad a tocar um sample
    ou um instrumento com samples.
  - **Keygroup** (KEYGROUP): um instrumento com samples, ou um sample, tocado
    ao longo dos pads e das teclas.
  - **Plug-in** (PLUGIN): um instrumento VST3, LV2, CLAP ou VST2 do cartão.
  - **MIDI**: notas, CCs e mudanças de programa enviados para um instrumento
    externo.
  - **Audio**: uma gravação da entrada em cada clip.
- **128 clips por pista**, em 8 bancos (A–H) de 16. Um clip guarda notas e
  movimentos dos botões rotativos (Motion), com até 128 compassos de
  comprimento. Cada pista toca um clip de cada vez e pode mudar de clip por si
  própria.
- **128 cenas**. Uma cena guarda um clip para cada pista, ou mantém a pista
  desligada. Lança uma cena para mudares todas as pistas de uma vez.
- **Uma música**: um arranjo de clips numa linha do tempo, uma lane por pista.
- **Um mixer**: um nível, um pan e quatro envios por pista, quatro buses (A–D) e
  o master. Num kit, cada pad tem também os seus quatro envios.
- **Efeitos**: uma cadeia de seis slots em cada pista, bus e no master. Um slot
  guarda um efeito integrado ou um plug-in de efeito.
- **O Looper**: quatro loops de áudio (L1–L4) que seguem o tempo.
- **Prints**: uma pista pode ser congelada. Os seus clips são renderizados para
  áudio no cartão e tocam a partir daí, o que poupa CPU (vê
  [Congelar uma pista](tracks.md#congelar-uma-pista)).

À volta do projeto:

- **O Menu**: mantém o codificador premido em qualquer página. Lista as funções
  da página e os 16 locais, abre as lições e reinicia noutro SO (vê
  [O Menu](basics.md#o-menu)).
- **Basic e Full**: o Perfect'OS arranca em Full, que mostra todas as páginas
  deste manual. O Basic mostra as páginas da app original mais as pistas, os
  plug-ins, o mixer e a Song (vê [Basic e Full](settings.md#basic-e-full)).
- Os **plug-ins** vão para `PerfectOS/Plugins` no cartão. O seletor de plug-ins
  também pode carregar um a partir de qualquer pasta do cartão (vê
  [Plug-ins](plug-ins.md)).
- **O cartão**: tudo o que o Perfect'OS cria está na pasta `PerfectOS`, como os
  projetos em `PerfectOS/Projects` e os samples em `PerfectOS/Samples`. A única
  outra pasta de que o Perfect'OS precisa no nível superior do cartão é
  `autorun` (vê [Ficheiros no cartão](projects-and-files.md#ficheiros-no-cartão)).
- **A página web**: liga a MPC a um computador com USB-C e abre
  **http://perfectos.local** enquanto o Perfect'OS está a funcionar. Os
  separadores são **Device** (o ecrã da MPC em direto, atualizações e zips de
  plug-ins), **Files** (os ficheiros do cartão, kits e expansões), **First
  steps** (o arranque rápido) e **Manual** (este manual). A página fala treze
  idiomas (vê [A página web](projects-and-files.md#a-página-web)).
- **Atualizações**: um zip da versão copiado para o cartão, ou enviado a partir
  da página web, atualiza o Perfect'OS (vê
  [Atualizar o Perfect'OS](projects-and-files.md#atualizar-o-perfectos)).

## O que o Perfect'OS acrescenta

Para além do Melodee 0.18.1, o Perfect'OS acrescenta:

- **Treze idiomas para as lições**: English (o predefinido), Français, Deutsch,
  Italiano, Español, Polski, chinês, japonês, coreano, neerlandês, russo,
  ucraniano e português. Escolhes um no primeiro arranque (vê [Idioma das
  lições](basics.md#idioma-das-lições) e [Idioma](settings.md#idioma)).
- **Lições com voz**: nove cursos em **LEARN**, falados no teu idioma, com os pads
  que a voz nomeia acesos (vê [Lições](basics.md#lições)).
- **MPC Quest**: oito jogos de treino no último cartão de **LEARN**, jogados nos
  pads (vê [MPC Quest](basics.md#mpc-quest)).
- **Outro SO**: reinicia a MPC no menu de arranque do cartão, como o SampleBoot,
  para iniciar outro sistema (vê [Outro SO](basics.md#outro-so) e
  [Sair](exit-and-troubleshooting.md#sair)).
- **SHIFT + Pad 16 em todo o lado**: abre o Project em todas as páginas, também
  no navegador de samples e numa pista vazia (vê
  [A página Project](projects-and-files.md#a-página-project)).
- **Auto sample para os pads**: faz samples de um plug-in ou de um instrumento,
  com cada nota no seu próprio pad de um kit novo (vê
  [Auto sample para os pads](instrument-and-midi-tracks.md#auto-sample-para-os-pads)).
- **Tempo do kit**: carregar um kit define o tempo do projeto para o do kit (vê
  [Tempo do kit](kits-and-sampling.md#tempo-do-kit)).
- **Acesso ao cartão SD que termina sozinho**: ejeta o cartão no computador, ou
  desliga o cabo, e a MPC volta a ficar com ele (vê
  [Acesso ao cartão SD](projects-and-files.md#acesso-ao-cartão-sd)).
- **Uma página web mais rica**: treze idiomas, a versão no cabeçalho, o ecrã da
  MPC em direto, pastas de kits inteiras, zips de kits e expansões da MPC
  enviados de uma só vez (vê [A página web](projects-and-files.md#a-página-web)).
- **Onze plug-ins e 128 instrumentos**, instalados no cartão por ti: scratch,
  acordes, sintetizadores, efeitos e o SoundFont GeneralUser GS (vê
  [Os plug-ins que vêm com o Perfect'OS](plug-ins.md#os-plug-ins-que-vêm-com-o-perfectos)).
- **Atualizações com um menu de arranque**: uma atualização instala-se onde o
  Perfect'OS corre, no nível superior do cartão ou sob um menu de arranque (vê
  [Atualizações e menus de arranque](projects-and-files.md#atualizações-e-menus-de-arranque)).

---

[Índice](../GUIDE.md) · Seguinte: [Quem vem da MPC Sample original](coming-from-the-stock-mpc-sample.md)
