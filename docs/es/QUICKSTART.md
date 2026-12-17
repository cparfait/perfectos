# Inicio rápido de Perfect'OS

Esta guía te lleva desde el zip de la versión hasta un ritmo guardado con un
kit y un instrumento plug-in. Perfect'OS es un fork de Melodee 0.18.1 de Kerem
Kilic (Ellic Studio), bajo la licencia AGPL-3.0. Para ver cada página y cada
control, lee la [guía de usuario](GUIDE.md).

**¿Eres nuevo en la MPC?** Instala con el paso 1, sigue este inicio rápido y
ten a mano la [hoja de referencia](cheat-sheet.md) de una página junto al
sampleador.

1. [Instalar](#1-instalar)
2. [Conocer los controles](#2-conocer-los-controles)
3. [Elegir una pista](#3-elegir-una-pista)
4. [Cargar samples en un kit](#4-cargar-samples-en-un-kit)
5. [Editar un pad](#5-editar-un-pad)
6. [Grabar un ritmo](#6-grabar-un-ritmo)
7. [Añadir un instrumento plug-in](#7-añadir-un-instrumento-plug-in)
8. [Guardar el proyecto](#8-guardar-el-proyecto)
9. [Salir de Perfect'OS](#9-salir-de-perfectos)

## 1. Instalar

Necesitas:

- Una Akai MPC Sample con el firmware **1.3.0.12**, **1.4.0.7** o
  **1.4.0.8**. Con cualquier otro firmware, Perfect'OS no arranca y sigue
  funcionando la app original.
- Con el firmware 1.4: el **Developer Mode** activado, en los Settings de la
  app original, en la página **DEV ENHANCEMENTS (BETA)**.
- Una tarjeta microSD.
- El zip de la versión, `PerfectOS-MPC-Sample-<version>.zip`.

El zip contiene la carpeta `autorun` y un archivo `autorun.sh`. El
`README.txt` y las licencias están en `autorun/perfectos/`.

Para instalar Perfect'OS:

1. Haz una copia de seguridad de la tarjeta. Si tiene una carpeta `autorun` en
   el nivel superior, ponla en un lugar seguro. La carpeta `autorun` de
   Perfect'OS la sustituye.
2. Descomprime la versión y copia la carpeta `autorun` y `autorun.sh` en el
   nivel superior de la tarjeta. Ahora la tarjeta tiene `autorun.sh`,
   `autorun/autorun.sh` y `autorun/perfectos/`. No edites ni renombres nada
   de lo que hay dentro: la MPC no arranca un autorun cuyos archivos han
   cambiado.
3. Opcional: para usar plug-ins, crea una carpeta llamada `Plugins` dentro de
   la carpeta `PerfectOS` de la tarjeta (`PerfectOS/Plugins`) y copia ahí tus
   plug-ins. El zip de un plug-in se puede poner tal cual: Perfect'OS lo
   descomprime la próxima vez que se abra el selector de plug-ins. En
   [Plug-ins](guide/plug-ins.md) verás cuáles funcionan.
4. Pon la tarjeta en la MPC y enciéndela. Primero arranca la app original. Con
   el firmware 1.4 te pregunta si quieres ejecutar el script autorun de la
   tarjeta: pulsa Yes. Unos segundos después arranca Perfect'OS, con un
   proyecto nuevo abierto en la pista 1.
5. La primera vez, Perfect'OS te pregunta el idioma de las lecciones:
   **English** (el predeterminado), **Français**, **Deutsch**, **Italiano**,
   **Español**, **Polski**, **简体中文** (chino), **日本語** (japonés) o
   **한국어** (coreano). Gira la rueda hasta uno y púlsala (**B1** deja el
   inglés). Después se abre **LEARN**, la lista de lecciones: pulsa para
   empezar la primera, o pulsa **B1** dos veces para ir a tu proyecto. Puedes
   cambiar el idioma más tarde (mira
   [Idioma de las lecciones](guide/basics.md#idioma-de-las-lecciones)).

Perfect'OS no cambia nada en la propia MPC. Para que deje de arrancar, borra
la carpeta `autorun` y `autorun.sh` de la tarjeta.

Mientras Perfect'OS funciona, conecta la MPC a un ordenador con USB-C y abre
**http://perfectos.local** en un navegador. La página instala plug-ins y
actualizaciones, mueve archivos de la tarjeta y al revés, y contiene este
inicio rápido y la guía de usuario. Para actualizar Perfect'OS más adelante,
mira [Actualizar Perfect'OS](guide/projects-and-files.md#actualizar-perfectos).

> **¿Y ahora?** Perfect'OS ya está instalado. Sigue con el paso 2 de abajo y
> después lee [Lo básico](guide/basics.md) en la guía de usuario. En la MPC,
> las lecciones con voz (mantén la rueda, **B3** **GO**, pad 16 **LEARN**) te
> guían por cada gesto. Si lees francés, el curso para principiantes
> [Premiers pas](../fr/premiers-pas/README.md) te lleva paso a paso desde tus
> primeros sonidos hasta una canción terminada.

## 2. Conocer los controles

Los botones impresos conservan su significado en la MPC. Las funciones
impresas bajo los pads son **SHIFT** + pad, como en la app original. El mapa de
abajo muestra lo que hace cada botón en Perfect'OS.

![Los controles de la MPC Sample en Perfect'OS](../images/guide/panel.png)

Todas las páginas usan la misma disposición:

![Las partes de una página de Perfect'OS](../images/guide/screen.png)

Estos controles funcionan igual en todas las páginas:

| Control | Acción |
| --- | --- |
| **B1**, **B2**, **B3** | Eligen la página o la acción que indica el nombre sobre cada tecla. |
| **K1**, **K2**, **K3** | Ajustan el valor de la tarjeta que hay sobre cada mando. |
| Rueda (girar) | Recorre una lista, o afina la tarjeta resaltada. |
| Rueda (pulsar) | Abre el elemento bajo el cursor, o pasa a la tarjeta siguiente. |
| Rueda (mantener) | Abre el **Menu**: las funciones de la página (**HERE**) y los 16 lugares (**GO**). |
| **SHIFT** + pulsar la rueda | Vuelve una página atrás. |
| **SHIFT** + **−** / **+** | Deshacer / rehacer. |

Perfect'OS arranca en **Full**, que muestra todas las páginas. **Basic**
muestra las páginas de la app original, más las pistas, los plug-ins, el
mezclador y Song. Para cambiar, pulsa **SHIFT** + **Pad 8** (Settings) y gira
**K1** (**FEATURES**). Mira [Basic y Full](guide/settings.md#basic-y-full).

Perfect'OS tiene nueve lecciones con voz en **LEARN**: una voz explica cada
paso en tu idioma y se iluminan los pads que nombra. Gira la rueda a la
izquierda para oír un paso otra vez. Para abrir LEARN, mantén la rueda, pulsa
**B3** (**GO**) y después el pad 16, o elige la tarjeta **Learn** en una pista
vacía. Mira [Lecciones](guide/basics.md#lecciones).

## 3. Elegir una pista

Perfect'OS tiene 16 pistas, una por cada pad. El pad 1 (abajo a la izquierda)
es la pista 1.

Para elegir una pista, mantén **PAD BANK** y pulsa un pad. Esto funciona en
cualquier página.

Un proyecto nuevo no tiene pistas. Se abre en la pista 1 con los tipos de
pista, así que primero eliges lo que es (el [paso 4](#4-cargar-samples-en-un-kit)
la convierte en un kit). Las demás pistas siguen vacías hasta que eliges lo
que son (mira el [paso 7](#7-añadir-un-instrumento-plug-in)).

Para mezclar las pistas, pulsa **PAD FX** y **KNOB FX** a la vez para abrir el
mezclador. Cada pista es un canal; el elegido está iluminado. Mantén **+** para
ver su tarjeta (sus envíos, su EQ o su compresor) y mantén **−** para volver a
los canales. Pulsa un pad o gira la rueda para elegir una pista. El fader
ajusta su nivel, y **K1**–**K3** sus envíos A–C. Pulsa **B2** para su EQ y
**B3** para su compresor (mira
[El mezclador](guide/mixer-and-effects.md#el-mezclador)).

![El mezclador](../images/screens/mixer.png)

## 4. Cargar samples en un kit

Perfect'OS lee archivos WAV (16, 24 o 32 bits), MP3, FLAC, Ogg Vorbis y AIFF
(con cualquier frecuencia de muestreo; un WAV de hasta 6 horas) desde
`PerfectOS/Samples` en la tarjeta, o desde cualquier otro sitio de ella.
También puede leer los samples de fábrica internos de la MPC.

1. Elige la pista 1 (mantén **PAD BANK**, pulsa el pad 1). En un proyecto
   nuevo muestra los tipos de pista.
2. Gira la rueda hasta **Drum** y púlsala; después púlsala en **Card**. La
   pista 1 ya es un kit y se abre el explorador de samples. En una pista que
   ya es un kit, pulsa **SAMPLE SELECT** para abrir el explorador.
3. Gira la rueda para recorrer la lista. Pulsa la rueda para abrir una
   carpeta. Pulsa **B1** para salir de una carpeta.
4. Pulsa **B2** para cambiar entre la tarjeta (**CARD**) y los samples de
   fábrica de la MPC (**INTERNAL**).
5. Pulsa **B3** para activar **PREVIEW**. Cada archivo suena al llegar a él.
   **PREVIEW** sigue activado hasta que lo desactives.
6. Toca el pad en el que quieres cargar y pulsa la rueda sobre un archivo. El
   archivo se carga en el último pad que has tocado.

Para cargar un archivo en el siguiente pad vacío, mantén **SHIFT** y pulsa
cualquier pad.

![El explorador de samples](../images/screens/samples.png)

El explorador también carga instrumentos SFZ, programas y expansiones de MPC,
EXS24, SoundFont y DecentSampler en un pad. Mira
[Instrumentos con samples](guide/kits-and-sampling.md#instrumentos-muestreados).
Si pulsas sobre un kit de MPC, se abre **LOAD KIT**: carga el kit entero, o
solo los bancos que elijas. Mira
[Cargar samples](guide/kits-and-sampling.md#cargar-samples).

## 5. Editar un pad

Pulsa **SAMPLE** para abrir **Stage**. Stage contiene las páginas rápidas de la
pista elegida. En un kit, son las páginas del modo Sample original para el
último pad que has tocado.

![Stage en un kit: TRIM](../images/screens/trim.png)

- **B1** recorre **TRIM**, **LAYERS**, **TUNE** y **AMP ENV** (en un
  instrumento con samples: **ZONES**, **TUNE** y **AMP ENV**).
- **B2** recorre **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD** y **MIDI FX** (los
  del kit entero).
- **B3** recorre **MIX**, **SENDS**, **FX** (los efectos propios del pad),
  **FILTER** y **FILT ENV**. En **FILTER**, mantén **SHIFT** para el filtro
  del kit.

Pulsa otra vez la tecla con la barra para ir a su página siguiente. Los puntos
bajo una tecla son sus páginas; el punto largo es la que está abierta. Mira
[La pantalla](guide/basics.md#la-pantalla) para ver las demás marcas de las
teclas.

En Basic, un kit tiene las siete páginas de la app original, **FX** y
**MIDI FX**: **TRIM**, **TUNE** y **AMP ENV** en **B1**, **PLAY** y **MIDI FX**
en **B2**, y **MIX**, **FX**, **FILTER** y **FILT ENV** en **B3**. Full añade
las demás páginas.

En **TRIM**, usa **K1** para ajustar el punto de inicio, **K2** el punto final
y **K3** el punto del bucle. Mantén **SHIFT** y gira un mando para acercarte
a ese punto.

Para cortar un sample en slices, pulsa **CHOP**. Mira
[Chop](guide/kits-and-sampling.md#chop).

## 6. Grabar un ritmo

1. Pulsa **SEQ** para abrir **Clips**. Si se abre Roll o Motion, pulsa **B1**
   (**CLIPS**). Los clips del banco A de la pista elegida se disponen como los
   pads: el pad 1, abajo a la izquierda, es **A1** (banco A, pad 1). Una pista
   nueva está en **A1**. En Clips, un pad lanza su clip en la pista elegida. No
   toca el kit.
2. Usa **K1** para ajustar la longitud del clip en compases, **K2** la
   rejilla (Q) y **K3** el swing del clip de la pista elegida (50 % es recto).
   El swing de todas las pistas es **K2** en la página Tempo (mantén **TAP
   TEMPO**). Un clip nuevo es **Free**: deja **K1** en **Free** y la primera
   toma fija la longitud (mira
   [Longitud libre](guide/sequencing.md#longitud-libre)). Para ajustar estas
   tarjetas en cualquier página, mantén **SEQ** y gira **K1**–**K3**.
3. Pulsa **SAMPLE** para abrir **Stage**. Los pads vuelven a tocar el kit.
4. Pulsa **SEQ RECORD**. El botón parpadea y la pantalla indica que la
   grabación está preparada.
5. Pulsa **PLAY**. Empieza la grabación. Toca los pads.

   ![SEQ RECORD preparado](../images/screens/recarmed.png)

6. Pulsa **SEQ RECORD** otra vez para detener la grabación. La reproducción
   continúa.
7. Pulsa **STOP** para parar.

Cada toma es un paso de deshacer. Pulsa **SHIFT** + **−** para deshacerla.

Opciones de grabación:

- **SHIFT** + **Pad 4**: activa o desactiva la cuenta previa de un compás.
- **SHIFT** + **Pad 10**: activa o desactiva **Rec Quantize**. Al principio
  está activado: las notas grabadas caen en la Q del clip.
- **SHIFT** + **TAP TEMPO**: ajusta el metrónomo en Off, On o Rec.

Para grabar en otro clip, mantén **SEQ** y pulsa su pad, en cualquier página.
Si está sonando algo, empieza cuando termina el clip que suena.

Las escenas están desactivadas por defecto. Una escena guarda un clip por cada
pista, así que un solo pad cambia todas las pistas. Para usarlas, mira
[Escenas](guide/sequencing.md#escenas).

Para editar las notas, pulsa **SEQ** y después **B2** (**ROLL**) para el piano
roll, o pulsa **SHIFT** + **SEQ** para **Step Edit**. En Step Edit, pulsa
**SHIFT** + **B1** (**PADS**) para el modo **STEPS**: cada pad pone o quita un
paso del compás. En un kit, STEPS edita el último pad que has tocado.

![Step Edit en modo STEPS](../images/screens/stepeditsteps.png)

## 7. Añadir un instrumento plug-in

Perfect'OS carga instrumentos VST3, LV2, CLAP y VST2 hechos para el procesador
ARM de la MPC, entre ellos los sintetizadores Melodee Poly, Melodee PD y
Melodee Chip. Antes, ponlos en la carpeta `PerfectOS/Plugins` de la tarjeta
(mira el [paso 1](#1-instalar)). Los sintetizadores Melodee se descargan gratis;
mira [Plug-ins](guide/plug-ins.md).

1. Mantén **PAD BANK** y pulsa el pad 2 para elegir la pista 2.
2. La pista está vacía, así que Stage se abre con los tipos de pista, como en
   la MPC: **Drum** (un kit vacío, samples de la tarjeta, o una grabación),
   **Keygroup** (un instrumento que se toca a lo largo del teclado),
   **Plugin** (un instrumento plug-in), **MIDI** (un instrumento externo en la
   salida MIDI Out o por USB) y **Audio** (una grabación de la entrada).

   ![Stage en una pista vacía](../images/screens/stageemptysynth.png)

3. Gira la rueda hasta **Plugin** y púlsala. El selector de plug-ins se abre
   en la carpeta `PerfectOS/Plugins`.
4. Gira la rueda hasta un plug-in y púlsala para cargarlo. Los plug-ins que
   no pueden funcionar en la MPC aparecen atenuados. Cuando se carga,
   Perfect'OS vuelve a la página en la que estabas.

   ![El selector de plug-ins](../images/screens/plugins.png)

5. Pulsa **SAMPLE** para abrir Stage y toca los pads. Para ajustar la
   tonalidad y la escala con las que tocan los pads, mantén **SAMPLE** para ver
   **Keys** y gira **K1** para la nota raíz, **K2** para la escala y **K3**
   para la disposición de los pads. Pulsa **−** / **+** para cambiar la
   octava.

   ![Keys](../images/screens/keys.png)

6. Pulsa **SAMPLE** otra vez para **PRESETS**, la primera página de **B1**.
   Gira la rueda para recorrer los presets del plug-in, o púlsala para ver la
   lista entera. **K1**–**K3** son **FILTER**, **ECHO** y **SPACE** en todos
   los plug-ins.

   ![Stage PRESETS en una pista de plug-in](../images/screens/stagepluginpresets.png)

7. Pulsa **B1** para **EDIT**, su página siguiente: los parámetros propios del
   plug-in aparecen en **K1**–**K3**, en filas de tres. Gira la rueda para
   recorrer las filas y pulsa **−** / **+** para ir a la página anterior o
   siguiente del plug-in.

   ![Stage EDIT: los parámetros de un plug-in](../images/screens/stagepluginedit.png)

Graba la pista de plug-in igual que el kit del
[paso 6](#6-grabar-un-ritmo).

## 8. Guardar el proyecto

Perfect'OS guarda el proyecto solo, tres segundos después de la última vez que
usaste un control, si no suena nada. Un proyecto nuevo se guarda como
**Project 1**, **Project 2** y así sucesivamente. Para darle un nombre propio:

1. Pulsa **SHIFT** + **Pad 16** para abrir **Project**.
2. Pulsa **B1** (**SAVE AS**).

![Project: SAVE AS, OPEN, NEW](../images/screens/project.png)

Perfect'OS te pide un nombre. Los pads escriben como las teclas de un
teléfono: pulsa cada tecla una vez por letra y Perfect'OS encuentra la
palabra. Los pads 1 y 3 recorren las otras opciones, el pad 2 escribe un
espacio, el pad 12 cambia a cifras y el pad 16 borra. Gira la rueda para mover
el cursor. Pulsa **B3** (**SAVE**) o pulsa la rueda para guardar. Pulsa **B1**
para cancelar.

![Poner nombre a un proyecto](../images/screens/nameproject.png)

Los proyectos se guardan en `PerfectOS/Projects` en la tarjeta. Para abrir otro
proyecto, pulsa **B2** (**OPEN**) en la página Project.

## 9. Salir de Perfect'OS

Pulsa **POWER** brevemente. Se abre la pantalla Exit:

- **B1** (**STAY**): vuelve a Perfect'OS.
- **B2** (**POWER OFF**): guarda el proyecto y apaga la MPC.
- **B3** (**MPC APP**): guarda el proyecto y vuelve a la app original hasta la
  próxima vez que se encienda la MPC.
- **OTHER OS**: gira la rueda hasta la fila bajo las teclas y púlsala. La MPC
  se reinicia en el menú de arranque de la tarjeta, como SampleBoot, para
  arrancar otro sistema (mira [Other OS](guide/basics.md#other-os)).

![La pantalla Exit](../images/screens/exitcard.png)

Cuando Perfect'OS vuelve a arrancar, abre el proyecto que tenías abierto.

## Siguientes pasos

- [Lo básico](guide/basics.md): la pantalla, cómo moverse, los botones
  mantenidos, el Menu, las lecciones y deshacer.
- [Hoja de referencia](cheat-sheet.md): los botones y los gestos básicos en una
  página imprimible.
- [Si vienes de la MPC Sample original](guide/coming-from-the-stock-mpc-sample.md):
  qué es igual y qué es distinto.
- [Secuenciación](guide/sequencing.md): clips, escenas, Roll, Step Edit y
  bloqueos de parámetros.
- [Song](guide/song.md): ordena clips y exporta una mezcla o un proyecto de
  MPC 3.
- [Pistas Keygroup](guide/instrument-and-midi-tracks.md#pistas-de-keygroup) y el
  auto sampler, que hace samples de un plug-in o de un instrumento externo.
- [Pistas de audio](guide/audio-tracks.md): graba la entrada en un clip.
- [Progresiones de acordes](guide/instrument-and-midi-tracks.md#progresiones-de-acordes):
  mantén **16 LEVELS** y pulsa **B2** (**CHORDS**).
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx): rasguea, repite o
  aleatoriza las notas de una pista, o tócalas en otra escala.
- [Looper](guide/looper.md): pulsa **LOOP** y **16 LEVELS** a la vez (en
  Full).
- [Efectos](guide/mixer-and-effects.md): cadenas de efectos, Knob FX y Pad FX.
- [Lo que añade Perfect'OS](guide/overview.md#lo-que-añade-perfectos): lo que
  Perfect'OS aporta sobre Melodee.
