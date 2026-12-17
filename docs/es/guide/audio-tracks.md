# Pistas de audio

Previous: [Pistas de instrumento y MIDI](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Secuenciación](sequencing.md)

Una pista de audio graba lo que entra en la MPC Sample, como una pista de audio
en la MPC 3. Cada toma va al clip en el que la grabas y suena donde suena ese
clip: desde las páginas de los pads, en **Clips** y en el **Song**. Los pads no
tocan nada en una pista de audio.

## Crear una pista de audio

1. Elige una pista vacía con **PAD BANK** + pad. Stage muestra los
   [tipos de pista](tracks.md#crear-una-pista-nueva). Un proyecto nuevo se abre en la
   pista 1 con los tipos de pista.
2. Gira la rueda hasta **Audio**, la última tarjeta, y púlsala. Stage se abre en
   **INPUT**.

![La tarjeta Audio](../../images/screens/stageemptyaudio.png)

El proyecto debe haberse guardado una vez antes de grabar: sus tomas se guardan
a su lado, en la carpeta `<project> Audio`.

## Entrada

Pulsa **SAMPLE RECORD** en una pista de audio, o **B2** en Stage, para abrir
**INPUT**. El marco muestra el clip actual, numerado por sus compases, y las
barras de debajo muestran el nivel de la entrada, izquierda sobre derecha.

![INPUT](../../images/screens/stageaudioinput.png)

| Control | Acción |
| --- | --- |
| **K1** (**SOURCE**) | Lo que graba la pista: Rear L+R, Rear L, Rear R, Mic, USB L+R, USB L o USB R. |
| **K2** (**MONITOR**) | **Auto**: oyes la entrada mientras la pista está preparada o grabando. **On**: la oyes siempre, también mientras tocas o paras, y mientras hay elegida una pista que no es de audio (la primera pista de audio en On). **Off**: no la oyes nunca. |
| **K3** (**GAIN**) | La ganancia de la entrada, de −12 a +24 dB (la misma ganancia que la de Input Config). |

Si la fuente es el micrófono integrado, el altavoz se calla mientras oyes el
micrófono, para que no haya acople. La cabecera muestra entonces **SPEAKER OFF**. Enchufa unos auriculares para oírte.

Mientras una pista MIDI usa la otra entrada (las entradas traseras para Mic, el
micrófono para Rear), o un loop del Looper graba o hace overdub desde ella, la
fuente muestra **IN USE**, está en silencio y no graba.

### Oír los efectos de la pista

La entrada que oyes suena a través de la pista, igual que sus tomas: los efectos
de la pista, su EQ y su compresor, su nivel, su panorama y sus envíos. **MUTE**
en la pista también la silencia.

- Las tomas se graban sin los efectos de la pista, así que puedes cambiar los
  efectos más tarde.
- Los efectos del canal Input del mezclador van antes que los de la pista. Con
  **RECORD** en **WET** ahí, las tomas llevan esos efectos, y los efectos de la
  pista se añaden cuando suena la toma.
- Un efecto con latencia en la pista retrasa la entrada que oyes. Uno con
  latencia en otra pista, no. Uno en una submezcla a la que toca la pista, en un
  bus o en el master, sí.
- Una fuente USB con **USB-C in** en **Direct** suena sin efectos, con el nivel
  y el panorama de la pista. Ponla en **Tracks** (Settings, **AUDIO**) para
  oírlos.

## Grabar

1. Elige el clip en el que grabar. Un clip vacío es **Free**: la toma fija su
   longitud (mira [Longitud libre](#longitud-libre)). Un clip con una longitud
   fijada en **Clips** (**K1**), o con una toma, graba una pasada de esa
   longitud. **INPUT** dice cuál: **RECORDS A1 BAR BY BAR** o
   **RECORDS A1 ONCE**.
2. Pulsa **SEQ RECORD**. La etiqueta del clip se pone roja: la pista está
   preparada. Muestra **FREE** en un clip vacío y **REPLACES** cuando el clip ya
   tiene una toma. En otras páginas, la cabecera muestra un **FREE**,
   **1 PASS** o **REPLACES TAKE** en rojo.
3. Pulsa **PLAY**. Tras la cuenta previa (cuando Count-In está activado),
   la toma empieza al principio del clip. En una sola pasada: al final de la
   pasada la grabación se detiene, **SEQ RECORD** se apaga y el clip sigue
   sonando con su toma nueva.

![Preparada](../../images/screens/stageaudioarmed.png)

![Grabando](../../images/screens/stageaudiorec.png)

- Pulsa **SEQ RECORD** mientras suena el clip: la toma empieza la próxima vez
  que el clip vuelva a empezar.
- En Song, **SEQ RECORD** graba en un clip nuevo en el cursor. Mira
  [Grabar en la canción](song.md#pistas-de-audio).
- Pulsa **STOP** para terminar una toma antes. Lo grabado se conserva.
- Grabar en un clip que ya tiene una toma la sustituye. Pulsa **SHIFT** + **−**
  (Undo) para recuperar la toma anterior.

### Longitud libre

Un clip de audio vacío crece mientras grabas, como un clip de notas (mira
[Longitud libre](sequencing.md#longitud-libre)).

1. Elige un clip vacío y pulsa **SEQ RECORD**, y después **PLAY**. La toma
   empieza al principio del clip, y el clip crece un compás cada vez. El marco
   muestra los compases hasta ahora y **BAR 3**.
2. Pulsa **SEQ RECORD** otra vez, o **STOP**. El clip termina al final del
   compás que está sonando, y la toma con él. Un aviso da la longitud:
   **A1 · 3 BARS**.

![Una toma Free](../../images/screens/stageaudiofree.png)

- Si pulsas en la primera corchea de un compás, el clip termina en la barra de
  compás que acaba de pasar. La toma suena hasta esa barra; lo grabado después
  se queda en el archivo, y **END** en **CLIP** lo recupera.
- Cuando otras pistas tocan clips con notas, el clip toma la longitud del más
  largo de ellos y graba una pasada de esa longitud.
- Una toma sin nada grabado deja el clip en Free. Un deshacer quita la toma y
  vuelve a dejar el clip en Free.

### Grabar un loop del Looper

**COMMIT** en la hoja del Looper pone el loop en el clip actual de la pista de
audio elegida, como su toma; la hoja lo nombra: **TO 13 · A1**. El clip toma la
longitud del loop en compases enteros, y el loop sigue sonando. Un loop no se
puede confirmar mientras graba o hace overdub. **SHIFT** + **−** (Undo) deja el
clip como estaba. Mira [Looper](looper.md).

## Editar la toma

**B1** (**CLIP**) edita la toma del clip actual. La toma siempre suena desde el
principio de su clip; **START** y **END** fijan qué parte de la grabación toca.
Gira la rueda para pasos finos.

![CLIP](../../images/screens/stageaudioclip.png)

| Página | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **CLIP** | **START** | **END** | **LEVEL** (de −60 a +12 dB) |
| **FADES** (**B1** otra vez) | **FADE IN** | **FADE OUT** | **REVERSE** |
| **WARP** (**B1** una tercera vez) | **WARP**: Off, Stretch o Repitch | **BPM** | **SEMI** (**SHIFT**: **FINE**) |

**B3** abre **FX**, como en otras pistas: **−** / **+** recorren los efectos,
pulsar la rueda edita uno, **MUTE** lo apaga o lo enciende y **ERASE** lo quita
(mira [Pistas de instrumento y MIDI](instrument-and-midi-tracks.md)). El nivel,
el panorama y los envíos de la pista están en el
[mezclador](mixer-and-effects.md#el-mezclador).

## Clips y el Song

Una toma pertenece a su clip. Copia el clip, o la pista entera, y la toma va con
él. En el Song, coloca el clip en la lane de la pista como cualquier otro clip:
cada clip muestra la onda de la toma y la toca cada vez que empieza el clip.

![Tomas en el Song](../../images/screens/songaudio.png)

## Warp

Una toma suena a la velocidad a la que se grabó. Para que siga el tempo,
activa **WARP** (**B1** tres veces, **K1**), como con Warp en la MPC:

- **Stretch** la toca más rápida o más lenta y conserva su altura. **SEMI** y
  **FINE** mueven su altura sin cambiar su longitud.
- **Repitch** la toca más rápida o más lenta, y su altura se mueve con ella.

**BPM** es el tempo al que se grabó la toma. Perfect'OS lo fija cuando grabas;
cámbialo si la toma se tocó a otro tempo.

![WARP](../../images/screens/stageaudiowarp.png)

## Archivos

Cada toma es un archivo WAV de 24 bits a la frecuencia de muestreo a la que
funciona Perfect'OS, llamado `Take 001.wav`, `Take 002.wav` y así
sucesivamente, en `<project> Audio` junto al proyecto. Un archivo `.peaks` junto
a cada toma contiene su vista general para la pantalla. **Save As** copia la
carpeta con el proyecto.

Cuando se abre un proyecto, se borran los archivos de toma que ya no toca ningún
clip (tomas que deshiciste o sobre las que grabaste).

Cuando [exportas a MPC 3](song.md#exportar), cada pista de audio se convierte en
una pista Audio de la MPC 3, y la toma de cada clip en una región de audio de su
escena.

Cuando abres un proyecto de MPC 3, cada una de sus pistas Audio se convierte en
una pista de audio: la región al principio de cada escena pasa a ser la toma de
ese clip, con su nivel, sus fades, su warp y su afinación. Un clip toca una toma
desde el principio, así que las demás regiones se dejan fuera (la nota tras
abrir lo dice). Hasta que guardas el proyecto, sus tomas esperan en una carpeta
oculta junto a los proyectos; el primer guardado las copia en la propia carpeta
Audio del proyecto.

---

Previous: [Pistas de instrumento y MIDI](instrument-and-midi-tracks.md) · [Contents](../GUIDE.md) · Next: [Secuenciación](sequencing.md)
