# Kits y sampleo

Previous: [Pistas](tracks.md) · [Contents](../GUIDE.md) · Next: [Plug-ins](plug-ins.md)

Un kit tiene 128 pads repartidos en 8 bancos (A–H). Cada pad toca una región
de un sample, o un instrumento muestreado. Un proyecto contiene tantos
samples como quepan en la memoria. Cuando la memoria se llena, un sample de
más de 2 segundos se toca desde la tarjeta. Uno más corto no se carga: su pad
queda en silencio y la pantalla muestra **Memory full**.

Para vaciar un pad, o para cerrar el hueco que deja un pad vacío, mira
[Borrar y copiar](basics.md#borrar-y-copiar).

## Stage en un kit

Pulsa **SAMPLE** para abrir Stage. En un kit, Stage muestra las páginas del
último pad que golpeaste. Golpea un pad para editarlo, o mantén **SAMPLE** y
pulsa un pad para seleccionarlo sin tocarlo.

| Tecla | Páginas |
| --- | --- |
| **B1** | **TRIM**, **LAYERS**, **TUNE**, **AMP ENV** |
| **B2** | **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, [**MIDI FX**](instrument-and-midi-tracks.md#midi-fx-en-los-kits) |
| **B3** | **MIX**, **SENDS**, **FX**, **FILTER**, **FILT ENV** |

Todas las pistas usan las teclas de la misma manera: **B1** para el origen
del sonido, **B2** para cómo suena, **B3** para adónde va. Pulsa otra vez la
tecla iluminada para pasar a su página siguiente. Cada pista recuerda su
última página. Pulsa **SAMPLE** en Stage para volver a **TRIM**. Pulsa
**−** / **+** para cambiar de banco.

En Basic, un pad de kit tiene las siete páginas de la app original y sus
efectos: **TRIM**, **TUNE** y **AMP ENV** en **B1**, **PLAY** en **B2**, y
**MIX**, **FX**, **FILTER** y **FILT ENV** en **B3**. Los **MIDI FX** del kit
están en **B2** después de **PLAY**. Las demás páginas, y el filtro del kit en
**FILTER**, están en Full (mira [Basic y Full](settings.md#basic-y-full)).

**TRIM**

![TRIM](../../images/screens/trim.png)

- **K1**: inicio. **K2**: final. **K3**: punto de bucle.
- Después de girar **K1**–**K3**, gira la rueda para mover ese punto en pasos
  finos. Con el zoom al máximo, un paso es un frame. Gírala deprisa para ir
  más lejos.
- **SHIFT** + **K1**–**K3**: zoom en ese punto.
- **SHIFT** + **B1**: Loop Lock. **SHIFT** + **B2**: Normalize (la forma de
  onda crece con él). **SHIFT** + **B3**: Stems (mira [Stems](#stems)).

La forma de onda de un sample estéreo muestra los dos lados, el izquierdo
sobre el derecho, en todas las páginas de Stage y en Chop.

**LAYERS**: hasta ocho samples en un pad. Un pad con un instrumento
muestreado no tiene página **LAYERS** (mira
[Instrumentos muestreados](#instrumentos-muestreados)).

![LAYERS](../../images/screens/stagekitlayers.png)

- **K1**: la capa. La página muestra cuatro a la vez y se desplaza. **K2** /
  **K3**: la velocity más baja y la más alta que la toca.
- **SHIFT** + **K1**: cómo elige capas un golpe: **Velocity** (suenan todas
  las capas dentro del rango), **Cycle** (la capa siguiente en cada golpe),
  **Random**, **Cycle hold** o **Random hold**, y luego de **CC 1** a
  **CC 127**. Las opciones hold eligen como Cycle y Random, pero mientras
  **NOTE REPEAT** repite el pad, cada repetición toca la capa que eligió la primera
  hasta que sueltas.
- Con un **CC**, un controlador MIDI elige la capa, por ejemplo un pedal de
  charles en el CC 4 (la primera opción **CC** después de las opciones hold
  es CC 1; sigue girando hasta **CC 4**). **K2** / **K3** (**CC LOW** /
  **CC HIGH**) fijan los valores del controlador con los que suena la capa,
  de 0 a 127. Cuando eliges por primera vez un **CC** y todas las capas
  siguen tocando todo el rango, el rango se reparte entre las capas por orden:
  con cuatro, 0-31, 32-63, 64-95 y 96-127 (charles cerrado, cuarto, medio y
  abierto). Hasta que el controlador se mueve, suena la primera capa. Con
  **SEQ RECORD** activado, el controlador se graba como un carril **CC** en
  Motion y suena con el clip.
- **SHIFT** + **K2** / **K3**: la afinación y el nivel de la capa.
- **SHIFT** + **B1** (**LOAD**): carga un sample en la capa. **SHIFT** +
  **B2** (**CLEAR**): quita la capa.

**MIX**: **K1** nivel (**LEVEL**), **K2** el nivel del kit (**KIT LEVEL**),
**K3** panorámica.

**AMP ENV**: **K1** attack, **K2** decay (release en modo Note On), **K3**
sensibilidad a la velocity. Al 100 %, un golpe con velocity 64 suena 6 dB por
debajo de un golpe fuerte, y los golpes más suaves aún más bajo. **SHIFT** +
**K2** fija si el decay empieza desde el principio o desde el final. Desde el
principio, un one shot se desvanece hasta el silencio a lo largo de su decay;
el sustain es para el modo Note On. **SHIFT** + **K1** fija el sustain,
**SHIFT** + **K3** el release (el decay en modo Note On).

**SENDS**: los envíos propios del último pad. **K1** fija el envío del pad al
bus mostrado, **K2** selecciona el bus A–D, **K3** el retorno del bus. Los
envíos de la propia pista de kit están en el
[mezclador](mixer-and-effects.md#sends). El envío de un pad se toma después
de sus Pad FX, su nivel y su panorámica, y sigue el nivel, la panorámica y el
mute del kit. Los pads se iluminan tanto como su envío al bus mostrado; los
pads que no envían nada se quedan oscuros. Con Seq Record activado, girar el
envío de un pad escribe un carril de ese pad. Mira
[Envíos de pad](mixer-and-effects.md#envíos-de-los-pads) para ver un ejemplo.

![SENDS en un kit](../../images/screens/stagekitsends.png)

**FX**: los efectos propios del último pad (cuatro ranuras), que suenan antes
de la cadena de la pista. **K1**–**K3** ajustan el efecto a la vista; mantén
**SHIFT** para ver su segunda fila. **−** / **+** pasan al efecto anterior o
al siguiente y al **+**. Pulsa la rueda sobre un efecto para editarlo en la
página de cadena del pad (todas las filas, y la pantalla propia de un
plug-in); **SAMPLE** vuelve a Stage. Púlsala sobre el **+** para abrir el
selector de efectos: cuando añades un efecto, o pulsas **B1** (**BACK**),
vuelves a Stage. Toca **MUTE** para apagar o encender el efecto y **ERASE**
para quitarlo; **SHIFT** + **ERASE** lo copia. Son las teclas FX del
mezclador (mira [FX](mixer-and-effects.md#fx)). La página de cadena del pad en
[Cadenas de efectos](mixer-and-effects.md#cadenas-de-efectos) muestra la misma
cadena.

![FX en un kit: la cadena propia del pad](../../images/screens/stagekitfx.png)

**TUNE**: **K1** semitonos, **K2** afinación fina en cents (de −90 a +90),
**K3** Warp (Off, 50–200 %, o Seq para ajustar el sample al tempo). **SHIFT**
+ **K3** fija el número de tiempos del sample.

El afinador bajo la forma de onda muestra la nota que toca un golpe del pad y
a cuántos cents está de esa nota (ámbar desafinado, verde dentro de 3 cents).
Pulsa **SHIFT** + **B1** (**TUNE**) para ajustar **K2** de modo que esa nota
quede afinada; Undo (**SHIFT** + **−**) lo revierte. Un sample sin una sola
nota (una percusión, una frase, un acorde) muestra **No note**, y **TUNE** no
hace nada. Una pista de keygroup de un solo sample también muestra el
afinador; un instrumento multisample no.

En un pad recortado a una parte de su sample, el afinador lee solo esa parte y
la vuelve a leer cuando mueves **START** o **END**. Dos pads que tocan partes
distintas de un mismo sample pueden mostrar notas distintas. 16 Levels, los
acordes y las pistas de keygroup tocan entonces desde esa nota. Un pad
recortado en una versión anterior conserva ahí su afinación antigua hasta que
mueves **START** o **END** o pulsas **TUNE**.

![TUNE: el afinador lee A, 18 cents bemol](../../images/screens/tunenote.png)

**PLAY**: **K1** Mono o Poly, **K2** grupo de mute, **K3** desfase de inicio.
**SHIFT** + **K2**: Pad Link. **SHIFT** + **K3**: crossfade del bucle. Los
pads nuevos son Mono: un golpe nuevo detiene el último del pad, también en 16
Levels. Pon Poly para tocar acordes. Un instrumento cargado en un pad vacío es
Poly. Bajo la forma de onda, tres paneles muestran los ajustes: **VOICES** una
cabeza para Mono, cuatro para Poly; **MUTE GROUP** los pads del banco, los
pads del grupo iluminados y este pad en blanco; **OFFSET** una regla de una
semicorchea con el desfase de inicio marcado.

**COLOUR**: los pads del banco, cada uno en su color; el último pad que
golpeaste tiene un anillo. **K1** o la rueda cambia el color de ese pad:
**Track** (el color de la pista), uno de 16 colores, o **Kit** (el color con
el que el pad vino de un kit de MPC; vuelve atrás hasta el final de la lista
para recuperarlo). Golpea otro pad para darle color. Los pads se iluminan con
sus colores en todas las páginas del kit.

![COLOUR](../../images/screens/stagekitcolour.png)

**FOLLOW**: el kit sigue el tempo del proyecto. **K1** activado o desactivado,
**K2** el modo (Beats, Tones o Tape), **K3** cómo sigue la afinación. Solo
siguen los bucles del kit, los samples con un pulso estable; los golpes de
batería, incluso los largos como un plato, conservan su velocidad. Para
ajustar un pad sin pulso estable, fija su Warp. La luz de **B2** está
encendida mientras el kit sigue.

![FOLLOW](../../images/screens/stagekitfollow.png)

**CLOUD**: el pad seleccionado suena como una nube de granos. Cada pad tiene
sus propios ajustes de Cloud. **K1** posición, **K2** tamaño del grano, **K3**
densidad. **SHIFT** + **K1** scan, **SHIFT** + **K2** spread, **SHIFT** +
**K3** Cloud activado o desactivado. La luz de **B2** está encendida mientras
el pad suena como una nube.

![CLOUD](../../images/screens/stagekitcloud.png)

**MIDI FX**: hasta cuatro efectos que cambian los golpes del kit mientras
suenan, o añaden otros nuevos. Son los de todo el kit, no los del último pad
(mira [MIDI FX en los kits](instrument-and-midi-tracks.md#midi-fx-en-los-kits)).

**FILTER**: el filtro del pad. **K1** cutoff, **K2** resonancia, **K3** tipo
(Off, Classic, LPF2, LPF4, HPF2, HPF4, BPF2, BPF4). Mantén **SHIFT** para el
filtro del kit, un filtro después de todos los pads del kit: **SHIFT** +
**K1** cutoff, **SHIFT** + **K2** resonancia, **SHIFT** + **K3** tipo (LPF2,
BPF2, HPF2). La cabecera muestra **KIT** mientras mantienes **SHIFT**. La
banda bajo la forma de onda dibuja los dos filtros: el que ajustan los
mandos con una línea continua, el otro discontinua. El filtro del kit está en
Full.

![FILTER: el filtro del pad, el filtro del kit discontinuo](../../images/screens/stagekitfilter.png)

**FILT ENV**: **K1** attack, **K2** decay (release en modo Note On), **K3**
profundidad. **SHIFT** + **K1** sustain, **SHIFT** + **K2** decay desde el
principio o desde el final, **SHIFT** + **K3** el release (el decay en modo
Note On).

## La página Pads

Mantén **SAMPLE** en un kit para ver **Pads**: el banco a la vista, cada pad
con su propia forma de onda. Mientras la mantienes, pulsa un pad para
seleccionarlo sin tocarlo, y gira **K1** afinación, **K2** nivel, **K3**
panorámica del último pad. Mantén **SHIFT** para ver la tonalidad del
proyecto en la cabecera. **B1**–**B3** abren las páginas de Stage. En **Step
Edit** y **Roll** el editor se queda a la vista y la cabecera nombra el pad
mantenido.

![Pads](../../images/screens/pads.png)

## Cargar samples

Pulsa **SAMPLE SELECT** en un kit para abrir el explorador de samples. Púlsalo
otra vez para cerrarlo. La cabecera muestra el pad en el que se carga un
archivo (→ A09), el último pad que golpeaste.

El explorador se abre en lo más alto de la tarjeta la primera vez. Después se
abre donde lo dejaste. Los kits, los keygroups, las pistas de audio y el resto
conservan cada uno su propia carpeta.

![El explorador de samples](../../images/screens/samples.png)

| Control | Acción |
| --- | --- |
| Rueda, **−** / **+** | Moverse por la lista. |
| **K1** (**JUMP**) | Saltar por la lista. |
| **K2** (**END**) | En un sample: abre la vista de recorte (mira abajo). |
| Pulsar la rueda | Abre una carpeta, o carga el archivo en el último pad que golpeaste. El pad conserva sus ajustes. |
| **B1** | Sale de una carpeta. En lo más alto, **CANCEL** cierra el explorador. |
| **B2** | **PREVIEW**: toca cada archivo al llegar a él, como **B2** en Chop. Perfect'OS conserva este ajuste al reiniciar. |
| **B3** | Cambia entre la tarjeta (**CARD**) y los samples de fábrica de la MPC (**INTERNAL**). La tecla nombra la otra unidad. Cada unidad conserva su carpeta y su fila. La unidad interna es de solo lectura. |
| Fader | El volumen de la escucha previa. También cambia el archivo que suena ahora. Perfect'OS conserva el nivel al reiniciar. |
| **SHIFT** + **B3** | **STAR**: pone una estrella al archivo bajo el cursor, o se la quita. La luz de la tecla indica si tiene estrella. |
| **SHIFT** + pad 1-15 | Carga el archivo en el siguiente pad vacío. Mientras **SHIFT** está mantenido, ese pad late (**SHIFT** + Pad 16 sigue abriendo Project). |
| **ERASE** | Borra de la tarjeta el archivo o la carpeta bajo el cursor. Perfect'OS pregunta antes: **B3 DELETE**, **B1 CANCEL**. En **STARRED** o **RECENT**: quita el archivo de esa lista. El archivo se queda en la tarjeta. |

### Recortar un sample antes de cargarlo

La vista de recorte fija el inicio y el final del sample bajo el cursor antes
de que vaya a un pad. Gira **K2** (**END**) en un sample para abrirla sobre la
lista. Ahí **K1** es **START** y **K2** **END**, como en Trim, y **K3** salta
a otro archivo. Muestra el sample entero y, debajo, una vista más cercana
alrededor del punto que giraste en último lugar. El archivo de la tarjeta no
cambia: el pad recibe el inicio y el final.

![Recortar en el explorador](../../images/screens/samples-trim.png)

1. Ve a un sample y gira **K2** (**END**). Entonces **K1** (**START**) mueve
   el inicio.
2. Gira la rueda para mover ese punto en pasos más finos.
3. Pulsa la rueda para cargar el sample en el último pad que golpeaste, con su
   inicio y su final fijados. **SHIFT** + pad 1-15 lo carga en el siguiente
   pad vacío.

Con **PREVIEW** activado, la parte que conservas suena una vez cada vez que
dejas de mover **START**. Cada vez que dejas de mover **END**, suena su último
segundo.

Mientras la vista de recorte está abierta, un pad toca la parte que
conservas, no su propio sonido, y pasa a ser el pad en el que carga la
pulsación de la rueda. Si se abre desde **LOAD** de Layers, el sample va a la
capa activa de ese pad. Con **SEQ RECORD**, 16 Levels, Note Repeat o el arp
activados, los pads suenan como siempre.

| Control | Acción |
| --- | --- |
| **K1** / **K2** | Inicio y final. En la lista, **K2** abre la vista de recorte. |
| **SHIFT** + **K1** / **K2** | Zoom en el inicio o en el final, como en Trim. Cualquiera abre la vista de recorte. |
| **K3** (**JUMP**) | Pasa a otro archivo. La vista de recorte se cierra. |
| Rueda | Mueve el punto que giraste en último lugar, en pasos más finos. |
| Pulsar la rueda | Carga el sample recortado en el último pad que golpeaste. |
| Pad | Toca la parte que conservas. El pad pasa a ser aquel en el que carga la pulsación de la rueda. |
| **SHIFT** + pad 1-15 | Carga el sample recortado en el siguiente pad vacío. |
| **−** / **+** | Pasa a otro archivo. La vista de recorte se cierra. |
| **B1** | Cierra la vista de recorte sin cargar. |
| **ERASE** | Devuelve el inicio y el final a todo el sample. **ERASE** + **K1** o **K2**: solo ese. |

En una carpeta, primero van los kits de MPC, luego los instrumentos, luego las
carpetas, y luego los samples.

Las dos primeras filas de `PerfectOS/Samples`, y de la carpeta superior de la
tarjeta, son **STARRED** y **RECENT**. Cada una muestra cuántos archivos
contiene. Pulsar la rueda abre una como una carpeta; **B1** vuelve atrás.

- **STARRED**: los archivos a los que has puesto una estrella, por nombre. Un
  archivo con estrella muestra una estrella en todas las carpetas.
- **RECENT**: los últimos 16 archivos que cargaste desde el explorador, el más
  nuevo primero.

Cada fila muestra la carpeta en la que está su archivo. Un archivo borrado o
movido en la tarjeta se deja fuera. Perfect'OS guarda las dos listas en
`PerfectOS/Starred.txt` y `PerfectOS/Recent.txt`. Pulsar la rueda sobre un
archivo MIDI (un icono de nota, **MIDI**) pone sus notas en el clip de la
pista, en lugar de las notas que haya.

**ERASE** borra para siempre; deshacer no recupera un archivo.

- Una carpeta se va con todo lo que contiene.
- Un archivo de pista de MPC 3 (`.xty`) o un programa se va con su propia
  carpeta de datos, así que un keygroup muestreado automáticamente se va
  entero. Para borrar uno, pulsa **ERASE** sobre su carpeta en
  `PerfectOS/Samples/Keygroups`, o sobre su `.xty` dentro.
- Un archivo que usa el proyecto abierto no se borra (**IN USE**). Quítalo
  antes de su pad o su pista, o abre otro proyecto.
- Solo se pueden borrar archivos de la tarjeta, y no las carpetas de lo más
  alto de la tarjeta ni nada de la carpeta `PerfectOS` fuera de
  `PerfectOS/Samples`. Los plug-ins se borran en el selector de plug-ins, los
  proyectos en la página Project.

Pon tus samples en `PerfectOS/Samples` en la tarjeta, o en cualquier otro
sitio de ella. Perfect'OS lee archivos WAV (de 16, 24 o 32 bits), MP3, FLAC,
Ogg Vorbis y AIFF, con cualquier frecuencia de muestreo. Un sample puede durar
hasta 6 horas. Uno de más de 10 segundos suena desde la tarjeta, no desde la
memoria: un WAV directamente desde su archivo, un MP3, FLAC, Ogg o AIFF desde
un WAV que Perfect'OS hace de él en `PerfectOS/Cache` en la tarjeta. Hacer ese
WAV lleva un momento la primera vez que se carga el sample; las cargas
siguientes lo reutilizan. Tu propio archivo no cambia. Sin tarjeta, o sin sitio
en ella, un MP3, FLAC, Ogg o AIFF largo se lee entero en la memoria. Las
filas de MP3, FLAC, Ogg y AIFF muestran su formato a la derecha. Una fila con
un chip de pad es un sample que este kit ya toca. Perfect'OS escribe también
las grabaciones y las ediciones en `PerfectOS/Samples`. Perfect'OS no crea
carpetas en lo más alto de la tarjeta: todo lo que escribe está en
`PerfectOS`.

Las versiones anteriores guardaban los samples en una carpeta `Samples` en lo
más alto de la tarjeta. Esos siguen cargando. Para ordenar la tarjeta, mueve
lo que hay en ella a `PerfectOS/Samples`: los proyectos encontrarán entonces
sus samples en el sitio nuevo.

Para mover samples sin sacar la tarjeta, conecta la MPC a un ordenador con
USB-C y abre **http://perfectos.local** mientras Perfect'OS funciona. En
**Archivos**, abre una carpeta, y luego suelta archivos sobre la lista o pulsa
**Subir**. Pulsa un sample para oírlo en el navegador, la flecha para
descargarlo, la papelera para borrarlo. **Carpeta** crea una carpeta nueva.
**Carpeta de kit** envía una carpeta entera, y el `.zip` de un kit o una
expansión de MPC (`.xpn`) se pueden descomprimir por el camino (mira
[Enviar un kit desde la página web](projects-and-files.md#enviar-un-kit-desde-la-página-web)).

## Instrumentos muestreados

Para tocar un instrumento a lo largo de las teclas, crea para él una
[pista de keygroup](instrument-and-midi-tracks.md#pistas-de-keygroup). En un kit,
el explorador carga un instrumento en un solo pad. Cada fila tiene un icono de
teclado y su tipo a la derecha.

| Tipo | Archivos |
| --- | --- |
| SFZ | `.sfz`, que aparece como **SFZ**. Las regiones elegidas por un controlador (`locc`, `hicc`, por ejemplo un charles en el CC 4) lo siguen mientras tocas. |
| Programa keygroup de MPC | `.xpm` (**XPM**), o `.xty` de MPC 3 (**XTY**) |
| Programa de batería de MPC | `.xpm`, `.xty` o el `.xtd` de un kit de batería de MPC 3 (**XTD**), con un icono de pads: pulsar la rueda abre **LOAD KIT** (mira [Cargar bancos de un kit de MPC](#cargar-bancos-de-un-kit-de-mpc)) |
| Expansión de MPC | `.xpn` con una flecha hacia abajo: se instala en `PerfectOS/Samples/Expansions` |
| Logic EXS24 / Sampler | `.exs` (**EXS**), con sus samples en la misma carpeta |
| SoundFont | `.sf2` (**SF2**): se abre como una carpeta de presets |
| DecentSampler | `.dspreset` (**DS**): se abre con sus controles tal como los fija su propia pantalla |

![Instrumentos en el explorador](../../images/screens/samplesinstruments.png)

Un instrumento se reproduce en streaming desde la tarjeta. Uno hecho de
archivos WAV se abre al instante: sus archivos suenan tal cual. Los samples
FLAC, Ogg, AIFF y SoundFont se decodifican en `PerfectOS/Cache` en la tarjeta
la primera vez, lo que puede tardar un poco con una biblioteca grande. Después
el instrumento se abre al instante.

Hasta 256 notas de instrumento, entre todas las pistas, se leen de la tarjeta
a la vez. Pasado eso, una nota nueva ocupa el lugar de la nota más antigua ya
soltada, que se desvanece.

En un pad de instrumento, la página **TRIM** de Stage muestra **ZONES**: las
zonas de teclas y de velocity del instrumento sobre un teclado. La tecla que
tocas selecciona la zona. **K1** selecciona una zona, **K2** la afina y **K3**
fija su nivel, solo para este pad. Si el instrumento pide algo que Perfect'OS
no reproduce, se nombra en esta página.

Un instrumento tiene sus capas de velocity en sus zonas, así que un pad de
instrumento no tiene página **LAYERS**: **B1** recorre **ZONES**, **TUNE** y
**AMP ENV**. Cargar un instrumento en un pad quita las capas del pad.

![ZONES en un instrumento](../../images/screens/triminstrument.png)

Para tocar un instrumento afinado en un kit, usa **16 LEVELS** con el tipo
Scale o Tune (mira [16 Levels](#16-levels)). Mientras 16 Levels está
activado, un teclado MIDI toca el instrumento con el **TUNE** del pad: C4
(tecla 60) lo toca como lo toca el pad. En Zones, el teclado lo toca con su
afinación real, como hacen los pads.

Un proyecto guardado antes de que existieran las pistas de keygroup abre el
pad de instrumento de cada kit como una pista de keygroup propia, con sus
notas. Un pad de un programa de batería de MPC se queda en su kit.

## Expansiones y portadas

El explorador muestra la portada de las expansiones de MPC, y de otras
bibliotecas de sonidos que tienen una imagen.

En `PerfectOS/Samples/Expansions` muestra una expansión cada vez: su portada,
su nombre, su autor, y cuántos kits (icono de pads) y keygroups (icono de
teclado) contiene. Los puntos muestran dónde estás en la carpeta. Gira la
rueda **Data** para recorrerlas, y pulsa **Push** para abrir una. Una
expansión sin imagen muestra sus iniciales. Un `.xpn` que todavía no está
instalado muestra su portada con una flecha hacia abajo: **Push** lo instala.

Cualquier otra carpeta muestra la misma vista cuando al menos la mitad de sus
filas son expansiones (carpetas con un `Expansion.xml`, o archivos `.xpn`), así
que los paquetes guardados en una carpeta tuya, como `Packs`, también muestran
sus portadas. Una carpeta de samples con una expansión entre ellos se queda
como lista.

![La carpeta Expansions](../../images/screens/samplesexpansions.png)

En una pista de keygroup, las expansiones con keygroups van primero, y dentro
de una carpeta los programas de keygroup van antes que los kits. En cualquier
otra pista, los kits van primero. Settings > SCREEN > **Expansions** fija el
orden de las expansiones: **Track type** (como arriba), **Name**, o **Maker**
(el autor que figura en el `Expansion.xml` de la expansión, y luego el
nombre). Track type y Maker necesitan que cada expansión se haya leído una
vez: la primera vez que se abre una carpeta, se lista por nombre. Perfect'OS
lee cada programa para distinguir un kit de un keygroup, así que no importa
cómo se llame a sí misma la expansión.

Dentro de una expansión, una banda de su portada recorre la lista. Las
carpetas que contiene muestran la misma banda.

![Dentro de una expansión](../../images/screens/samplesexpansion.png)

Con el cursor sobre un `.xpn` en cualquier otra carpeta, una ficha bajo su
fila muestra su portada, nombre, autor, programas y tamaño antes de instalarlo.

![Una expansión antes de instalarla](../../images/screens/samplesxpn.png)

La portada también aparece en **LOAD KIT**, junto a los datos de un keygroup
en **ZONES**, y en las filas de **STARRED** y **RECENT**, donde ocupa el lugar
del nombre de la carpeta. **Screensaver art** de Settings puede hacerla rebotar
por la pantalla (mira [Settings](settings.md#screensaver)).

De dónde viene una portada:

| Qué | Su portada |
| --- | --- |
| Una expansión | La imagen que nombra su `Expansion.xml`, o si no, cualquier JPEG, PNG o GIF de su carpeta superior |
| Cualquier otra carpeta | Una imagen llamada `cover`, `folder` o `artwork` (`.jpg`, `.png` o `.gif`) |
| Un preset de DecentSampler | Su imagen de fondo; una carpeta de presets toma la del primero |
| Un archivo | La portada de su carpeta, o la de una carpeta superior dentro de `PerfectOS/Samples` |

## Bancos

Un archivo de bancos guarda bancos de tu kit, con los ajustes y los efectos de
sus pads: un banco de 16 pads, varios bancos, o todos los bancos llenos. Los
archivos de bancos se guardan en `PerfectOS/Samples/Banks`.

### Guardar bancos

1. Abre el explorador de samples y pulsa **SHIFT** + **SAMPLE SELECT**.
   **SAVE BANK** se abre con el banco a la vista elegido.
2. Para añadir un banco, gira hasta su tarjeta y pulsa. Pulsa otra vez para
   dejarlo fuera.
3. Gira hasta **SAVE** y pulsa. Pon nombre al archivo y pulsa **B3**
   (**SAVE**).

| Tarjeta | Qué hace |
| --- | --- |
| **SAVE** | Guarda en un archivo los bancos elegidos más abajo. |
| **WHOLE KIT** | Guarda en un archivo todos los bancos llenos del kit. |
| **BANK A** a **BANK H** | Los bancos de tu kit. Pulsar elige un banco o lo deja fuera. Un banco vacío no se puede elegir. |

Un kit con un solo banco lleno pasa directamente al nombre. **B1** (**BACK**)
cierra la ficha sin guardar.

### Cargar bancos

- Un archivo de un banco: selecciona el banco con **PAD BANK**, y luego pulsa
  la rueda sobre el archivo de bancos (el icono de capas apiladas) en el
  explorador. Reemplaza el banco a la vista.
- Un archivo de varios bancos: pulsa la rueda sobre él. Se abre **LOAD KIT**,
  y cada banco del archivo va al banco del que se guardó (`from A`,
  `from B`). Cambia las tarjetas como para un kit de MPC (abajo), y luego gira
  hasta **LOAD** y pulsa. **WHOLE KIT** pone cada banco del archivo en su
  propio banco y vacía los demás bancos de tu kit.

Un banco de un archivo reemplaza los 16 pads del banco al que va.

Un archivo de bancos contiene los nombres de sus samples, no los samples. Cuando uno
no está donde estaba, Perfect'OS busca en la tarjeta un archivo con el mismo nombre,
como en un proyecto (mira
[Samples movidos antes](projects-and-files.md#samples-movidos-antes)). Un sample que
ya no está en la tarjeta se queda en silencio.

En un kit que todavía no tiene sonidos, **LOAD KIT** se abre en **WHOLE KIT**:
pulsa otra vez para cargarlo todo, o elige bancos. Un kit de MPC con un solo
banco lleno se carga al instante.

![Archivos de bancos en el explorador](../../images/screens/banks.png)

### Cargar bancos de un kit de MPC

**LOAD KIT** pone bancos de un programa de batería de MPC (`.xpm` o `.xty`, un
icono de pads en el explorador) en bancos de tu kit. Solo se cargan los pads
llenos del programa: los demás pads y bancos de tu kit se quedan como están.

![LOAD KIT](../../images/screens/samplesloadkit.png)

1. Selecciona el banco C con **PAD BANK**.
2. Pulsa **SAMPLE SELECT**, ve al kit de MPC y pulsa la rueda. Se abre **LOAD
   KIT**. **BANK C** dice `from A · 16 pads`: el primer banco lleno del kit va
   al banco a la vista.
3. Para añadir el banco B del kit como tu banco D, gira hasta **BANK D** y
   pulsa hasta que diga `from B`.
4. Gira hasta **LOAD** y pulsa (o pulsa **B3**, **LOAD**, desde cualquier
   tarjeta). **B1** (**BACK**) cierra la ficha y no carga nada.

La cabecera muestra los bancos llenos del kit y cuántos pads tiene cada uno.
Gira la rueda para moverte entre las tarjetas; púlsala para pulsar una.

| Tarjeta | Qué hace |
| --- | --- |
| **LOAD** | Pone en tu kit los bancos elegidos más abajo, como un deshacer. |
| **WHOLE KIT** | Carga todo el programa como el kit de la pista, con los colores y los envíos de sus pads, en lugar de todos los pads que tienes. |
| **BANK A** a **BANK H** | Los bancos de tu kit. Pulsar recorre los bancos llenos del programa, y luego ninguno. |

Una tarjeta en rojo reemplaza pads que ya tienes. **B1** (**BACK**) cierra la
ficha sin cargar.

Algunos kits de MPC reparten las capas de velocity de un sonido entre varios
pads enlazados. Un pad enlazado del mismo banco pasa a ser el **Pad Link** del
pad en la página **PLAY**. Los pads enlazados de otros bancos dan sus capas al
primer pad, con su propia afinación, volumen y panorámica, de modo que todas
las capas suenan desde ese pad. Un pad enlazado de otro banco con un filtro,
una envolvente o unos envíos distintos se deja fuera.

### Los efectos de envío de un kit

Un pad puede enviar a un bus (de **A** a **D**) o tocar en una submezcla.
Cuando cargas un kit así desde otro proyecto o desde un archivo de bancos, los
efectos de esos buses y submezclas vienen con él, con sus niveles, su EQ y su
compresor.

- Solo vienen los buses y las submezclas que usan los pads cargados.
- Si tu proyecto ya tiene el mismo, los pads lo usan. Si no, va a un bus o una
  submezcla libre, y los envíos de los pads lo siguen. Libre significa que no
  tiene efectos y que nada del proyecto lo usa.
- Si no hay ninguno libre, los efectos de tu proyecto se quedan como están.
  Los pads suenan sin ese efecto, y un mensaje te dice cuántos (`2 pads dry`).
- Los plug-ins de esos buses y submezclas no vienen (`Plug-ins left out`).

Un **UNDO** revierte el kit y sus efectos.

Para cargar un kit sin ellos, pulsa **B2** (**SEND FX**) en **LOAD KIT**: su
luz se apaga. Los pads envían entonces a los buses propios de tu proyecto. La
tecla solo está cuando el kit tiene esos efectos.

![LOAD KIT con SEND FX](../../images/screens/samplesloadkitfx.png)

Los archivos de bancos tienen los efectos si los guardaste con esta versión o
una posterior.

### Tempo del kit

Cuando cargas un kit, Perfect'OS pone el tempo del proyecto al del kit, para
que su demo suene a la velocidad para la que se hizo. La cabecera dice, por
ejemplo, **Tempo 92 BPM, as the kit**.

- El tempo sale primero del nombre del kit: un número de 60 a 200 que aparezca
  en él, como en "Funk 92 BPM" o "Boom Bap 90". Si hay varios, cuenta el
  último.
- Si no hay ninguno, Perfect'OS usa el tempo con el que se guardó el proyecto
  del kit.
- No cambia nada cuando el kit no tiene tempo, cuando el proyecto ya suena a
  ese tempo, o mientras el MIDI clock in dirige el tempo (mira
  [MIDI y sincronización](midi-and-sync.md)).

Para volver a tu tempo, fíjalo otra vez (mantén **TAP TEMPO** para la página
Tempo, o mantén **SEQ** y gira la rueda).

## Chop

Pulsa **CHOP** para cortar en slices el sample del último pad. Los pads tocan
los slices: toca un pad para tocar su slice y seleccionarlo. Con Seq Record
activado, los slices que tocas se graban (mira
[Grabar slices](#grabar-slices)). Pulsa **CHOP** otra vez para volver a
**TRIM**. Chop no funciona en un instrumento muestreado.

![Chop](../../images/screens/chop.png)

| Control | Acción |
| --- | --- |
| **K1** / **K2** | Inicio / final del slice seleccionado. |
| **K3** | Tipo de chop: Threshold, Regions, Beats, Manual o Auto. Un sample sin slices todavía se abre con el tipo que elegiste en último lugar. |
| **SHIFT** + **K3** | La cantidad para ese tipo: umbral, número de slices o división. En Auto: **SLICES**. |
| Rueda | Mueve el inicio del slice seleccionado en pasos finos (su final después de **K2**). |
| **SHIFT** + rueda | Mueve ese corte al golpe siguiente o anterior. |
| **−** / **+** | El slice anterior / siguiente. |
| **SHIFT** + **K1** / **K2** | Zoom en el inicio / final del slice. |
| **PAD BANK** | Los siguientes 16 slices en los pads (A: 1–16, B: 17–32, hasta H). **SHIFT** + **PAD BANK**: los 16 anteriores. En la ficha **TO PADS**: el banco en el que empiezan los slices. |
| **B1** (**CANCEL**) | Sale de Chop y deja los slices como estaban cuando lo abriste, también en el archivo WAV del sample. Los pads no cambian. **UNDO** recupera los cortes. Mientras **CLEAN** separa, **B1** lo cancela. Para conservar los cortes, sal con **CHOP** o con cualquier otra página. |
| **B2** (**PREVIEW**) | Activa o desactiva oír un corte después de moverlo. El LED indica activado. No en Auto, donde **B2** es **CLEAN**. |
| **B3** (**TO PADS**) | Pulsar: pone los slices en pads al instante, con tu última elección. Mantener: abre la ficha **TO PADS** para elegir Poly, Mono, Thru o Kit, el banco y el clip. |
| **SHIFT** + **B1** (**EXTRACT**) | Guarda el slice como un archivo nuevo en `PerfectOS/Samples/Edits` y lo pone en el siguiente pad vacío. **SHIFT** + **ERASE** hace lo mismo. |
| **SHIFT** + **B2** (**SPLIT**) | Parte el slice en dos. |
| **SHIFT** + **B3** (**MERGE**) | Une el slice con el anterior. |
| **ERASE** + pad | Quita un slice: se une al anterior (el del pad 1 se une al siguiente), y los pads siguientes bajan uno. **ERASE** solo quita el slice seleccionado. |
| **ERASE** + **CHOP** | Quita todos los cortes. |

Cada corte cae en un cruce por cero, y cada slice entra y sale con un fundido
de 2 ms, para que los slices no hagan clic. Si un corte en un bajo o en ruido
sigue haciendo clic, fija un fundido más largo en Settings > PADS > **Slice
fade**.

El pad de un slice lo toca con la afinación y el Warp del pad con chop, como
suena una vez que está en un pad. Una toma Manual toca el sample a su propia
velocidad.

Con más de 16 slices, los pads muestran el banco del slice seleccionado. Las
luces de banco y la cabecera (**BANK B**) indican cuál. Seleccionar un slice
con **−** / **+** lleva los pads a su banco.

### Corregir un corte

1. Toca el pad del slice. Suena una vez y se selecciona su inicio: la línea
   más ancha, con **START** abajo a la izquierda.
2. Gira la rueda para mover el inicio. La pantalla hace zoom en el corte.
   Cuando paras, oyes el corte una vez, desde justo antes de él hasta dentro
   del slice (con **B2** **PREVIEW** activado).
3. Para saltar el corte de golpe en golpe, mantén **SHIFT** y gira la rueda.
   Los golpes son las marcas pequeñas a lo largo de la parte baja de la forma
   de onda.

![Corregir un corte, con zoom](../../images/screens/chopfine.png)

- Para mover el final del slice, gira **K2**. La rueda mueve entonces el final
  (**END**) hasta que seleccionas otro slice. Oyes el último segundo del
  slice.
- Un salto se queda entre los cortes de uno y otro lado. Si no queda ningún
  golpe en ese sentido, el corte se queda donde está.
- El pad siguiente, **−** / **+** o **K1** / **K2** quitan el zoom. **SHIFT** +
  **K1** / **K2** fijan un zoom propio, que se mantiene.

### Tipos de chop

**Threshold chop**: corta en cada golpe que sea al menos tan fuerte como el
umbral (0–100 %: cuanto más alto, menos slices). Un golpe es un cambio en el
sonido: una percusión, un charles sobre una nota mantenida, o un cambio de
acorde con el mismo volumen. Cada corte cae justo antes del ataque del golpe.

**Regions chop**: corta la región en de 2 a 64 slices iguales.

**Beats chop**: Perfect'OS averigua el tempo propio del sample y dónde caen
sus tiempos cuando se carga. Beats corta un slice en cada división: 1/16, 1/8,
1/4 (un tiempo), 1/2, 1 compás, 2 compases o 4 compases (un compás sigue el
compás del proyecto). Cuenta desde el tiempo más cercano al inicio de la
región, así que una entrada antes del primer tiempo recibe un slice propio. Una
intro o un final libres sin pulso estable se quedan en un slice. El tempo
aparece arriba a la derecha. Cada corte cae en el golpe que haya en ese sitio,
si lo hay. Para cortar en el compás, fija el inicio de la región cerca del
primer tiempo del compás. Un sample sin pulso estable usa el tempo del
proyecto.

**Auto chop**: Perfect'OS averigua qué es el sample y lo corta en
consecuencia. Lo que encontró aparece arriba a la derecha:

- **DRUMS**: un pulso estable dirigido por la batería.
- **MUSIC**: un pulso estable dirigido por notas o acordes.

  Los dos se cortan en los tiempos que Perfect'OS encuentra en el sample,
  cada corte en el golpe que haya ahí: cada tiempo, cada 2, 4, 8 o 16
  tiempos, o corcheas (cada tiempo, y su golpe más fuerte a medio camino hasta
  el siguiente), lo que más se acerque a **SLICES**. El tempo también aparece.
- **SHOTS**: sonidos sueltos con silencio entre ellos. Un slice por cada
  sonido. Cada slice termina donde termina su sonido, y el silencio se deja
  fuera.
- **HITS**: cualquier otra cosa. Un corte en los golpes más fuertes, repartidos
  por la región, con al menos 150 ms entre ellos.

**SHIFT** + **K3** fija **SLICES**: 8, 16 (al principio), 32 o 64, el número
de slices al que apunta Auto. SHOTS siempre hace un slice por cada sonido.
Ningún slice es más corto que el 80 % de una corchea (150 ms donde no hay
pulso), y Auto mantiene sus cortes a esa distancia de tus cortes a mano.

**B2** (**CLEAN**) en Auto busca los cortes solo en la batería del sample. La
primera vez, Perfect'OS separa el sample como lo hace **STEMS** (con **BEST**
desactivado: unos 15 segundos para 13 segundos de sonido); la cabecera muestra
**SEPARATING** y el tiempo que queda, y **B1** (**CANCEL**) lo cancela.
Después la imagen muestra el stem de batería y los cortes se buscan en él, así
que también cuentan los golpes bajo acordes o una voz. Los pads siguen tocando
el sample, y **KIT** dispone el stem de batería. Pulsa **B2** otra vez para
cortar a partir del sample. Los cuatro stems se quedan en
`PerfectOS/Samples/Stems`.

Un chop contiene como máximo 128 slices: si un tipo necesita más, el último
slice llega hasta el final, y Perfect'OS lo avisa.

### Chop Manual

Manual corta donde tocas los pads mientras suena el sample.

![Una toma Manual](../../images/screens/chopmanual.png)

1. Pon **K3** en Manual. Los cortes que hicieron los otros tipos se quitan;
   tus cortes a mano se quedan (mira [Cortes a mano](#cortes-a-mano)). Sin cortes,
   el pad 1 parpadea en rojo. Para empezar de cero en un chop con cortes,
   pulsa **ERASE** + **CHOP**.
2. Toca el pad 1. El sample suena y el pad 2 parpadea en rojo.
3. Toca el pad rojo en cada golpe en el que quieras cortar. El rojo pasa al
   pad siguiente. Después del pad 16 los pads pasan al banco B y su pad 1
   parpadea en rojo, hasta el banco H (128 slices).
4. Deja que el sample suene hasta el final. La toma está hecha y los pads
   tocan los slices.

- Mientras suena la toma, solo corta el pad rojo. Cada corte se mueve al golpe
  más fuerte justo antes de tu toque.
- Toca un pad iluminado para volver atrás: el sample vuelve a sonar desde ese
  slice, y los cortes posteriores se quitan.
- Para detener una toma antes del final, pulsa otro botón, gira un mando o sal
  de Chop. El rojo se queda en el pad siguiente: tócalo para seguir desde el
  último corte.
- Undo (**SHIFT** + **−**) revierte una toma entera.

### Cortes a mano

Un corte que haces o mueves con **K1**, **K2**, la rueda, **SHIFT** + **B2**
(**SPLIT**) o una toma Manual es un corte a mano. Los cortes a mano se quedan
cuando cambias el tipo de chop, el umbral, la división o el número de slices.
Se muestran en el color de la pista con una pestaña encima. Un corte que
quitas con **ERASE** o **SHIFT** + **B3** (**MERGE**) se queda quitado.
Donde un corte automático caería justo al lado de un corte a mano, gana el
corte a mano y no queda ninguna astilla. **ERASE** + **CHOP** quita también
los cortes a mano.

### Slices en los pads

Pulsa **B3** (**TO PADS**) para poner los slices en pads al instante, con la
elección que hiciste la última vez, desde el primer pad vacío. Se abre Stage y
un mensaje dice adónde fueron, cuántos y cómo suenan, como **B01 · 12 POLY**;
con **CLIP** activado, el clip escrito en lugar de cómo suenan: **B01 · 12 →
A2**. **UNDO** lo revierte. Para elegir antes, mantén **B3**:

1. Mantén **B3** (**TO PADS**). La ficha muestra el número de slices y el
   primer pad vacío al que van, como **from A05**. Empieza con tu última
   elección.
2. Para empezar en otro banco, pulsa **PAD BANK** (**SHIFT** + **PAD BANK**
   para el banco anterior). La ficha muestra el primer pad vacío desde el pad
   1 de ese banco, como **from C01**.
3. Gira la rueda hasta **POLY**, **MONO**, **THRU** o **KIT**:
   - **POLY**: los slices suenan unos sobre otros.
   - **MONO**: un slice a la vez. Los slices comparten un grupo de mute.
   - **THRU**: un slice a la vez, y cada uno sigue sonando hasta el final de la
     región, así que el pad de un slice continúa el bucle desde ahí.
   - **KIT**: un pad por cada sonido. Los slices que suenan igual (los bombos
     de un break, por ejemplo) comparten un pad, que recibe el más largo de
     ellos. Primero van los bombos, luego las cajas, los charles y el resto.
     Los charles comparten un grupo de mute. La tarjeta muestra cuántos
     sonidos hay.
4. Pulsa la rueda. Los slices van a los pads vacíos a partir de ese pad, y se
   abre Stage.

Los pads llenos se saltan: los slices los rodean. Si no hay ningún pad vacío
desde el banco en adelante, la ficha muestra **FULL FROM C01** y se queda
abierta.

**B1** (**BACK**) cierra la ficha. MONO, THRU y los charles de KIT usan el
grupo de mute del pad con chop, o el primero libre. Los slices puestos en pads
conservan la afinación, el Warp, el grupo de mute y los demás ajustes del pad
con chop. Con Warp en Seq y un número de tiempos fijado, cada slice conserva
el tempo que esos tiempos dan al pad con chop, así que suena a la misma
velocidad.

La tarjeta **CLIP** activa o desactiva el clip (pulsa la rueda sobre ella).
Cuando está activada, TO PADS también escribe un clip con una nota por cada
slice donde cae, de modo que **PLAY** te devuelve el bucle, ahora en pads que
puedes cambiar. Con KIT, la nota de cada slice toca el pad de su sonido. El
clip va al clip de la pista si está vacío, y si no, al primero vacío, que
empieza entonces a sonar. Las notas siguen cómo suenan los pads: con Warp o
Follow al tempo propio del bucle, y si no, como se grabó. Undo revierte en un
solo paso los pads, el clip y qué clip suena. Si Seq Record está activado, TO
PADS lo desactiva primero, así que la grabación es un paso propio antes de él.

### Grabar slices

Puedes grabar slices en un clip directamente desde Chop, como en la MPC Sample
original. Los pads del kit se quedan como están: no se usa ningún pad para un
slice.

1. Selecciona el pad y pulsa **CHOP**.
2. Pulsa **SEQ RECORD**, y luego **PLAY**.
3. Toca los pads de slices. Cada slice suena con el sonido propio del pad
   (afinación, envolvente, filtro, efectos) y se graba como una nota de ese
   pad. Una nota dura lo que mantienes su pad. **PAD BANK** llega a los slices
   17–128.
4. Pulsa **SEQ RECORD** otra vez para detener la grabación.

Mientras Seq Record está desactivado o el transporte está detenido, los pads
solo tocan los slices, como antes. Durante una toma Manual los pads siguen
cortando y no se graba nada.

Una nota de slice grabada toca su slice tal como está ahora el chop. Cuando
mueves un corte con **K1**, **K2** o la rueda, las notas de ese slice lo
siguen. En Step Edit y Roll la nota muestra su pad y su slice, como **A05 ·
5**. Una nota de slice en un slice que el chop ya no tiene queda en silencio.

Cambiar el tipo o la cantidad del chop, **SPLIT**, **MERGE**, **ERASE** + pad
y **ERASE** + **CHOP** cambian qué parte del sample toca un número de slice.
Cuando las notas de slice grabadas usan los slices que cambiarían, Perfect'OS
dice cuántas han cambiado de sonido (`3 slice hits changed`), una vez por
visita a Chop. Undo (**SHIFT** + **−**) revierte el cambio.

Una exportación a MPC 3 pone cada slice que se toca en un pad libre del kit y
mueve sus notas allí, como haría TO PADS. Si el kit no tiene ningún pad libre,
las notas tocan el pad entero, y Perfect'OS dice cuántas.

### Slices en el archivo WAV

Como en la MPC, los slices pertenecen al sample y se guardan en su archivo
WAV. Perfect'OS guarda allí también el tipo de chop, su cantidad y tus cortes
a mano, así que se conservan después de reiniciar. Cuando cambias los slices,
Perfect'OS los vuelve a escribir en el archivo WAV, así que la MPC y otros
proyectos que usan el archivo ven los mismos slices. Los slices hechos en una
MPC se cargan con el archivo, desde un proyecto de MPC o desde el explorador
de samples. Se abren como un chop Manual, con todos los cortes como cortes a
mano. **CHOP** en cualquier pad de un sample con chop muestra sus slices, con
el slice del pad seleccionado. Un sample que no es un archivo WAV conserva sus
slices solo mientras el proyecto está abierto.

Cada slice tiene su propio inicio y final, así que los huecos entre slices se
quedan. **K1** o **K2** mueve un borde solo a través de un hueco, y mueve los
dos slices cuando se tocan.

## Grabar un sample

Pulsa **SAMPLE RECORD** en un kit para abrir **Record**.

![Record](../../images/screens/record.png)

1. Usa **K1** para elegir la fuente, **K2** la duración (Free, Seq, 1–16
   compases, o de 24 a 128 compases) y **K3** el umbral.
2. Toca un pad, o pulsa la rueda para grabar en el primer pad vacío. La
   grabación empieza al llegar al umbral, o cuando el clip da la vuelta si la
   duración es Seq. Para empezar al instante, pulsa la rueda otra vez.
3. Toca otros pads durante la toma para cortarla ahí.
4. Para detener, toca el pad otra vez, pulsa **STOP** o pulsa la rueda. Para
   detener y abrir **TRIM**, pulsa **SAMPLE RECORD**.

Las tomas se guardan en `PerfectOS/Samples/Recorded`. Con tarjeta, una toma
puede durar hasta 6 horas; sin ella, 60 segundos. Con la duración Free, una
toma también termina sola después de un rato de silencio.

En Record, **B1** (**MONITOR**) fija la monitorización, **B2** (**FX**) abre
los efectos de la entrada, y **B3** (**PRINT**) abre la ficha PRINT para
[congelar la pista](tracks.md#congelar-una-pista).

Record es también la página de entradas. **SHIFT** + **SAMPLE** (Input Config,
como está impreso) la abre; **SHIFT** + **SAMPLE** otra vez vuelve atrás.
Antes de una toma, y un momento mientras giras **K1**, la página muestra las
entradas como conectores: la fuente en uso brilla, con sus lados (MONO, L + R,
L, R) y una línea hasta el medidor. Después de una toma muestra la toma. **K1**
fuente: Mic, Rear (L, R o ambos), USB (L, R o ambos), Resample, o cualquier
pista con sonido. **K2** duración, **K3** umbral, **SHIFT** + **K3**
ganancia. Con una pista como fuente, **SHIFT** + **K1** la graba **Post FX**
(con su cadena de efectos) o **Pre FX**. En una pista que no es un kit, los
pads tocan la pista.

Mientras Record espera, el pad en el que graba la pulsación de la rueda
late. Con **SHIFT** mantenido, late el pad al que va Audio Recall. Una toma
sobre un pad que tenía un sonido le da los ajustes por defecto; el mensaje
dice **pad reset**, y **UNDO** los recupera.

- **B1** (**MONITOR**): Off, Auto u On. Oyes la entrada tan fuerte como sonará
  la toma. Elegir Mic mientras suena el altavoz pone Monitor en Off; elegir
  otra fuente lo devuelve a como estaba. Con auriculares o la salida de línea
  enchufados, Monitor se queda como está. Mientras se monitoriza el micro, el
  altavoz se calla.
- **B2** (**FX**): abre los efectos de la entrada, hasta seis efectos y
  plug-ins. El LED está encendido mientras haya alguno. Ahí, **B1**
  (**RECORD**) vuelve, **B2** es **MONITOR** y **B3** (**REC WET**) graba las
  tomas con los efectos. Mira
  [Tocar una guitarra con efectos](mixer-and-effects.md#tocar-una-guitarra-con-efectos).
- **SHIFT** + **B2** (**KNOB FX**): aplica Knob FX a la entrada. Activa Knob FX
  si está apagado. Con **SHIFT** mantenido, el LED está encendido mientras se
  oye Knob FX en la entrada. Lo oyes mientras la entrada se monitoriza, y se
  graba.

El micro y las entradas traseras no se pueden usar a la vez. Mientras una
pista MIDI usa las entradas traseras, o un bucle del Looper espera, graba o
hace overdub de una toma desde ellas, la fuente Mic muestra **IN USE**, está
en silencio y no graba. Mientras una usa el micro y ninguna usa las entradas
traseras, Rear muestra **IN USE** del mismo modo. Un bucle que está vacío,
suena o está detenido no retiene su entrada.

![Record antes de una toma: las entradas](../../images/screens/inputconfig.png)

Para samplear una pista de Perfect'OS, elige **Track** como fuente. Durante
la toma, los pads tocan esa pista.

En una pista de plug-in, keygroup o MIDI, **SAMPLE RECORD** graba en su lugar lo que
tocas como notas. Mira
[Grabar un instrumento o una voz como notas](instrument-and-midi-tracks.md#grabar-un-instrumento-o-una-voz-como-notas).

## Audio Recall y Resample

- **Audio Recall** (**SHIFT** + **SAMPLE RECORD**): la entrada se graba siempre
  en un búfer. Audio Recall pone la última frase en el siguiente pad vacío
  después del último pad que golpeaste (en Record, late mientras **SHIFT**
  está mantenido). El búfer dura 25 segundos; pon **Recall length** en
  Settings (**SAMPLING**) en 1, 2 o 4 minutos para tener más. Un búfer más
  largo usa más memoria (4 minutos a 48 kHz: unos 92 MB), y una longitud nueva
  empieza con el búfer vacío. En una pista de plug-in, keygroup o MIDI, la
  frase se convierte en notas en un clip.
- Con **Resample** como fuente de Input Config, el búfer graba la mezcla antes
  de **MAIN VOLUME**: los clips que suenan, los cambios de efectos y de
  samples a medida que los haces, y una entrada que monitorizas a través de
  una pista de audio, un bucle o la entrada **AUDIO** de una pista MIDI. El
  sonido de un ordenador por USB-C está en él solo con **USB-C in** en
  **Tracks** (Settings, **AUDIO**): **Direct** lo toca directo a los jacks.
- **Resample** (**SHIFT** + **Pad 11**, y luego un pad): graba el clip
  seleccionado con todas las pistas que suenan en el pad que pulses. Un pad
  que tenía un sonido recibe los ajustes por defecto (**pad reset**; **UNDO**
  los recupera). En la página Song, graba la canción. En una pista de plug-in
  o MIDI, **SHIFT** + **Pad 11** abre en su lugar **AUTO SAMPLE** (mira
  [Auto sample de un plug-in](instrument-and-midi-tracks.md#auto-sample-de-un-plug-in)).
- **Trim Sample** (**SHIFT** + **Pad 13**): guarda la región del pad como un
  archivo nuevo en `PerfectOS/Samples/Edits` y pone el pad en todo él.
- **Save Sample** (**SHIFT** + **SAMPLE SELECT**): guarda el pad como un
  sample nuevo para cualquier proyecto. Escribe un nombre y pulsa **B3**
  (**SAVE**). El archivo WAV va a `PerfectOS/Samples`, con un número cuando ese
  nombre está cogido. Las capas del pad, su afinación, su warp, sus envolventes, su
  filtro, Cloud y sus efectos propios están en el archivo, como si lo golpearas una
  vez a plena fuerza. El volumen, la panorámica y los envíos no. El pad no cambia.
  El archivo de un pad en bucle toca el bucle dos veces: vuelve a activar **LOOP**
  donde lo uses. Un pad de más de 2 minutos se guarda sin sus ajustes.

## Stems

Stems separa el sample de un pad en cuatro samples nuevos: su batería, su
bajo, su música (todos los demás instrumentos) y sus voces.

1. Selecciona el pad y abre **TRIM**.
2. Pulsa **SHIFT** + **B3** (**STEMS**). La ficha STEMS muestra los pads
   vacíos a los que van los stems, la duración del sample y cuánto tarda el
   trabajo. **STEMS** en el menú de Stage abre la misma ficha.
3. **B2** (**BEST**) está activado al principio: los stems se separan hasta
   16 kHz, en dos pasadas. Desactívalo para un trabajo unas tres veces más
   rápido que separa hasta 11 kHz en una pasada; los agudos por encima de eso
   se reparten como la banda que tienen debajo.
4. **K1** (**MAKE**) fija lo que obtienes. La ficha conserva tu elección:
   - **4 stems**: batería, bajo, música y voces, un pad cada uno.
   - **Vocals + instr.**: las voces en un pad, y la batería, el bajo y la
     música juntos en el siguiente (el instrumental).
   - **Vocals** o **Instrumental**: solo eso, en un pad.
   - **Drums + rest**: la batería en un pad, y todo lo demás junto en el
     siguiente.
5. Pulsa **B3** (**SEPARATE**) o **Push**.

![STEMS](../../images/screens/stems.png)

![STEMS haciendo voces e instrumental](../../images/screens/stemstwo.png)

Con **BEST** activado, un sample de 13 segundos tarda unos 40 segundos y uno de
60 segundos menos de 2 minutos; con él desactivado, unos 15 y 40 segundos.
Puedes salir de la ficha y seguir tocando mientras se hace el trabajo. Para
detenerlo, pulsa **B1** (**CANCEL**) en la ficha.

Cuando el trabajo termina, los stems están en los siguientes pads vacíos
después del pad del sample. Cada uno suena como el pad del sample: el mismo
inicio, final, bucle, afinación, warp, envolvente y filtro, y los mismos
slices en Chop. Tocadas juntas, todas las partes devuelven el sample. Un Undo
los quita todos. Los archivos están en `PerfectOS/Samples/Stems`.

Stems necesita un sample de un segundo o más y un pad vacío en la pista para
cada parte. No funciona en un instrumento muestreado. **BEST** necesita más
memoria: cuando un sample largo no cabe, el aviso dice **MEMORY FULL**, o
**BEST OFF FITS** cuando cabe con **BEST** desactivado.

## 16 Levels

Toca **16 LEVELS** para repartir el último pad (o la última nota de una pista
de plug-in) por los 16 pads. Tócalo otra vez para volver. 16 Levels no tiene
página propia: la página a la vista se queda.

Mantén **16 LEVELS** para ajustarlo desde cualquier página. Las tarjetas
muestran **LEVELS** (el tipo) y sus dos extremos, **LOW** y **HIGH**.

![Mantener 16 LEVELS: Velocity](../../images/screens/levels.png)

Gira **K1** mientras mantienes **16 LEVELS**, o pulsa
**SHIFT** + **16 LEVELS**, para elegir el tipo:

- **Velocity**: cada pad suena más fuerte, del pad 1 al pad 16.
- **Filter** (kits): cada pad abre más el filtro.
- **Tune**: cada pad suena un semitono más alto. La afinación original está en
  el pad 4.
- **Scale**: cada pad toca la nota siguiente de la escala del proyecto. **K2**
  (**ROOT**) fija la fundamental, **K3** (**SCALE**) la escala.
- **Zones** (un pad con un instrumento): cada pad toca una tecla que tiene un
  sonido en el instrumento, la más grave en el pad 1, así que un instrumento de
  batería o percusión tiene cada golpe en un pad. Las teclas sin sonido se
  saltan. Con más de 16 teclas, mantén **16 LEVELS** y pulsa **−** / **+** para
  las 16 siguientes. En un instrumento con un sonido por tecla, como un kit de
  batería, 16 Levels se abre en Zones cuando se había elegido Scale o Tune.
- **Chords**: cada pad toca un acorde de la progresión de acordes de la pista,
  con el único sample del pad en cada nota del acorde. Mantén **16 LEVELS** y
  gira la rueda para elegir una progresión de la tarjeta: las propias de
  Perfect'OS en `PerfectOS/Progressions`, y los archivos `.progression` de las
  expansiones de MPC. **K2** (**KEY**) pasa la progresión a otra tonalidad y
  **K3** (**VOICING**) fija cómo se reparten las notas. Un kit toca los
  primeros 16 acordes; los pads sin acorde se quedan oscuros. En una pista de
  instrumento, los acordes son los del banco a la vista, como en la
  disposición Prog de la página Keys.

Mientras mantienes **16 LEVELS**, **B1**–**B3** son sus teclas. Cambian con el
tipo:

| Tipo | B1 | B2 | B3 |
| --- | --- | --- | --- |
| Cualquier tipo salvo Chords | **SCALE** | **CHORDS** | |
| Chords | **SCALE** | **FILE** | **SET** |

- **SCALE** y **CHORDS** eligen ese tipo y activan 16 Levels, en una sola
  pulsación.
- **FILE** lista los archivos de progresiones de la tarjeta, una carpeta cada
  vez: primero sus carpetas, luego sus archivos. Se abre en la carpeta del
  archivo que toca la pista. Gira la rueda hasta una carpeta y púlsala, o
  pulsa **B3** (**OPEN**), para ver lo que contiene. **B1** (**BACK**) sube una
  carpeta; en lo más alto cierra la lista y deja la progresión como estaba.
  Gira la rueda hasta un archivo y púlsala, o pulsa **B3** (**PICK**). El
  archivo que toca la pista tiene una marca. Tus propias progresiones y sus
  carpetas están arriba, con **Progressions** (la carpeta `Progressions` de la
  tarjeta) y **Expansions**. Puedes soltar **16 LEVELS** mientras la lista
  está abierta.
- **SET** crea un acorde propio. Toca el pad al que va el acorde. Luego
  **K1** (**ROOT**), **K2** (**CHORD**: m7, maj9, 7sus4 y así sucesivamente) y
  **K3** (**INVERSION**) lo fijan; toca el pad para oírlo. **B3** (**DONE**)
  guarda la progresión y espera al siguiente pad. **B1** (**BACK**) deja el
  acorde como estaba; pulsado otra vez sale de SET. Una pista sin progresión
  empieza una nueva, con el nombre Mine 1, Mine 2 y así sucesivamente, en
  `PerfectOS/Progressions`. Una progresión de otra carpeta se guarda ahí como
  copia.

Con Chords activado, mantener **16 LEVELS** muestra el acorde de cada pad,
dispuesto como los pads. El primer chip de la cabecera dice **CHORDS** en
todas las páginas mientras los pads tocan acordes.

Para Velocity, Filter y Tune, **K2** (**LOW**) fija el valor del pad 1 y **K3**
(**HIGH**) el del pad 16. Mantén **16 LEVELS** y pulsa **−** / **+** para
cambiar la octava en Scale, Tune y Chords. Soltar después de mantener no
activa ni desactiva 16 Levels.

En Scale y Chords, un sample que contiene una sola nota, como una nota de
bajo, una nota cantada o una nota de sintetizador, suena desde esa nota, así
que el pad 1 toca la fundamental de la tonalidad. Un acorde corto suena desde
la fundamental de su acorde. Perfect'OS encuentra la nota cuando se carga o se
graba el sample. Una percusión o una frase suena como si fuera un C, igual que
los samples de proyectos guardados con versiones anteriores.

Mientras 16 Levels está activado en un pad de kit, un teclado MIDI toca ese
pad en cada tecla. En un sample que contiene una sola nota, cada tecla toca su
propia nota. En otros samples y en un instrumento, C4 (tecla 60) toca el
sample como lo toca el pad, con el **TUNE** del pad. En Zones, un instrumento
suena con su afinación real.

![Mantener 16 LEVELS: Scale](../../images/screens/levelsscale.png)

## Loop, invertir y Note On

Estos actúan sobre el último pad desde cualquier página:

- **LOOP**: el bucle del pad. Cada pulsación pasa al siguiente: **On**,
  **Ping-pong**, **Quantum**, **Off**.
- **SHIFT** + **LOOP**: invierte el pad.
- **SHIFT** + **CHOP**: cambia entre Note On (suena mientras se mantiene) y
  One Shot.
- **SHIFT** + **Pad 15** (Warp): Time stretch o Pitch para el kit.

**On** toca hasta **END** y vuelve a empezar desde el punto de bucle.

**Ping-pong** toca hasta **END**, vuelve hacia atrás hasta el punto de bucle y avanza
otra vez. Sus giros no necesitan fundido cruzado, así que **SHIFT** + **K3** en
**PLAY** está vacío.

**Quantum** mantiene el final del sonido. El ataque y la caída suenan como se
grabaron, y luego la cola sigue con el nivel que tenía, mientras suene el pad: hasta
que sueltas en modo Note On, hasta que golpeas el pad otra vez en One Shot. Úsalo para
convertir una nota de bajo, un acorde o un plato en un sonido sostenido.

- **END** en **TRIM** fija dónde se mantiene la cola. Muévelo antes para una cola más
  fuerte y brillante.
- Perfect'OS encuentra el bucle solo, y otra vez cuando mueves **START** o **END**.
  **TRIM** muestra la parte que se mantiene como una banda. El archivo del sample no
  cambia.
- Un sonido sin cola que mantener, como un golpe corto, muestra **No loop** y suena
  una vez. Lo mismo pasa con un pad invertido y con uno que tiene **CLOUD** activado.
- En un pad con capas, solo se mantiene la capa 1.

**TRIM** muestra el bucle del pad abajo a la izquierda: un anillo para **On**, dos
flechas para **Ping-pong**, **∞** para **Quantum**. Un proyecto de MPC 3 exportado
desde Song tiene estos dos últimos como bucles normales.

![TRIM: un bucle Quantum mantiene la cola](../../images/screens/trimquantum.png)

---

Previous: [Pistas](tracks.md) · [Contents](../GUIDE.md) · Next: [Plug-ins](plug-ins.md)
