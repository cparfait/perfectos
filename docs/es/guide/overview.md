# Visión general

[Contents](../GUIDE.md) · Next: [Si vienes de la MPC Sample original](coming-from-the-stock-mpc-sample.md)

Perfect'OS es una app de groovebox para la MPC Sample. Funciona desde la
tarjeta microSD en lugar de la app original. No cambia nada en la propia MPC.

Perfect'OS es un fork de Melodee 0.18.1, la app de groovebox de Kerem Kilic
(Ellic Studio), con la misma licencia (AGPL-3.0). Todo lo que hace Melodee, lo
hace también Perfect'OS. Mira [Lo que añade Perfect'OS](#lo-que-añade-perfectos)
para lo demás.

Un **proyecto** de Perfect'OS tiene:

- **16 pistas**, una por cada pad. Un proyecto nuevo no tiene ninguna: se abre
  en la pista 1 con los tipos de pista (mira
  [Crear una pista nueva](tracks.md#crear-una-pista-nueva)). Una pista es de uno de
  estos tipos:
  - **Kit** (SAMPLER): 128 pads en 8 bancos (A–H); cada pad toca un sample o
    un instrumento con samples.
  - **Keygroup** (KEYGROUP): un instrumento con samples, o un sample, tocado a
    lo largo de los pads y las teclas.
  - **Plug-in** (PLUGIN): un instrumento VST3, LV2, CLAP o VST2 de la tarjeta.
  - **MIDI**: notas, CC y cambios de programa enviados a un instrumento
    externo.
  - **Audio**: una grabación de la entrada en cada clip.
- **128 clips por pista**, en 8 bancos (A–H) de 16. Un clip contiene notas y
  movimientos de mandos (Motion), de hasta 128 compases. Cada pista toca un
  clip a la vez y puede cambiar de clip por sí sola.
- **128 escenas**. Una escena guarda un clip para cada pista, o deja la pista
  apagada. Lanza una escena para cambiar todas las pistas a la vez.
- **Una canción**: un arreglo de clips en una línea de tiempo, una lane por
  pista.
- **Un mezclador**: un nivel, un panorama y cuatro envíos por pista, cuatro
  buses (A–D) y el master. En un kit, cada pad tiene además sus propios cuatro
  envíos.
- **Efectos**: una cadena de seis ranuras en cada pista, en cada bus y en el
  master. Una ranura contiene un efecto integrado o un efecto plug-in.
- **El Looper**: cuatro bucles de audio (L1–L4) que siguen el tempo.
- **Prints**: una pista se puede congelar. Sus clips se renderizan a audio en
  la tarjeta y suenan desde ahí, lo que ahorra CPU (mira
  [Congelar una pista](tracks.md#congelar-una-pista)).

Alrededor del proyecto:

- **El Menu**: mantén la rueda en cualquier página. Lista las funciones de la
  página y los 16 lugares, abre las lecciones y reinicia en otro sistema (mira
  [El Menu](basics.md#el-menu)).
- **Basic y Full**: Perfect'OS arranca en Full, que muestra todas las páginas
  de esta guía. Basic muestra las páginas de la app original, más las pistas,
  los plug-ins, el mezclador y Song (mira
  [Basic y Full](settings.md#basic-y-full)).
- **Los plug-ins** van en `PerfectOS/Plugins` en la tarjeta. El selector de
  plug-ins también puede cargar uno desde cualquier carpeta de la tarjeta (mira
  [Plug-ins](plug-ins.md)).
- **La tarjeta**: todo lo que hace Perfect'OS está en la carpeta `PerfectOS`,
  como los proyectos en `PerfectOS/Projects` y los samples en
  `PerfectOS/Samples`. La única otra carpeta que Perfect'OS necesita en el
  nivel superior de la tarjeta es `autorun` (mira
  [Archivos en la tarjeta](projects-and-files.md#archivos-en-la-tarjeta)).
- **La página web**: conecta la MPC a un ordenador con USB-C y abre
  **http://perfectos.local** mientras Perfect'OS funciona. Sus pestañas son
  **Device** (la pantalla de la MPC en directo, las actualizaciones y los zips
  de plug-ins), **Files** (los archivos de la tarjeta, los kits y las
  expansiones), **First steps** (el inicio rápido) y **Manual** (esta guía). La
  página habla trece idiomas (mira
  [La página web](projects-and-files.md#la-página-web)).
- **Actualizaciones**: un zip de versión copiado en la tarjeta, o enviado desde
  la página web, actualiza Perfect'OS (mira
  [Actualizar Perfect'OS](projects-and-files.md#actualizar-perfectos)).

## Lo que añade Perfect'OS

Sobre Melodee 0.18.1, Perfect'OS añade:

- **Trece idiomas para las lecciones**: English (el predeterminado), Français,
  Deutsch, Italiano, Español, Polski, chino, japonés, coreano, neerlandés,
  ruso, ucraniano y portugués. Eliges uno en el primer arranque (mira [Idioma
  de las lecciones](basics.md#idioma-de-las-lecciones) e
  [Idioma](settings.md#idioma)).
- **Lecciones con voz**: nueve cursos en **LEARN**, hablados en tu idioma, con
  los pads que nombra la voz iluminados (mira [Lecciones](basics.md#lecciones)).
- **Other OS**: reinicia la MPC en el menú de arranque de la tarjeta, como
  SampleBoot, para arrancar otro sistema (mira [Other OS](basics.md#other-os) y
  [Exit](exit-and-troubleshooting.md#salir)).
- **SHIFT + Pad 16 en todas partes**: abre Project en todas las páginas, también
  en el explorador de samples y en una pista vacía (mira
  [La página Project](projects-and-files.md#la-página-project)).
- **Auto sample sobre los pads**: hace samples de un plug-in o de un
  instrumento con cada nota en su propio pad de un kit nuevo (mira
  [Auto sample sobre los pads](instrument-and-midi-tracks.md#auto-sample-sobre-pads)).
- **Tempo del kit**: al cargar un kit, el tempo del proyecto pasa al del kit
  (mira [Tempo del kit](kits-and-sampling.md#tempo-del-kit)).
- **Acceso a la tarjeta SD que termina solo**: expulsa la tarjeta en el
  ordenador, o desenchufa el cable, y la MPC la recupera (mira
  [Acceso a la tarjeta SD](projects-and-files.md#sd-card-access)).
- **Una página web más rica**: trece idiomas, la versión en la cabecera, la
  pantalla de la MPC en directo, carpetas de kits enteras, zips de kits y
  expansiones de MPC enviados de una vez (mira
  [La página web](projects-and-files.md#la-página-web)).
- **Once plug-ins y 128 instrumentos**, instalados en la tarjeta por ti:
  scratch, acordes, sintetizadores, efectos y el SoundFont GeneralUser GS (mira
  [Los plug-ins que trae Perfect'OS](plug-ins.md#los-plug-ins-con-los-que-viene-perfectos)).
- **Actualizaciones bajo un menú de arranque**: una actualización se instala
  donde funciona Perfect'OS, en el nivel superior de la tarjeta o bajo un menú
  de arranque (mira
  [Actualizaciones y menús de arranque](projects-and-files.md#actualizaciones-y-menús-de-arranque)).

---

[Contents](../GUIDE.md) · Next: [Si vienes de la MPC Sample original](coming-from-the-stock-mpc-sample.md)
