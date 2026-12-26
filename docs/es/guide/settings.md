# Settings

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Salir y solución de problemas](exit-and-troubleshooting.md)

Pulsa **SHIFT** + **Pad 8**. Gira la rueda hasta una página y púlsala (o pulsa
**B3**, **OPEN**) para abrirla. **B1** vuelve.

En una página, gira la rueda hasta una fila. **K1** la ajusta: su tarjeta
(**VALUE**) muestra el valor de la fila. **−** / **+** lo cambian de valor en
valor. En una fila con dos valores (On / Off), pulsa la rueda para cambiar; en
**Language**, pulsar pasa al idioma siguiente. **Sample rate**, **Audio
buffer** y las tres filas de Screen Mirror cambian cuando **K1** deja de girar;
hasta entonces el valor nuevo se muestra en ámbar. Una página con más filas de
las que caben en la pantalla se desplaza: una barra en el borde derecho muestra
dónde estás, con una flecha arriba o abajo mientras hay más filas en esa
dirección. En la primera página y en **AUDIO**, la cabecera muestra la
frecuencia de muestreo y el búfer (en ms) con los que funciona el audio, y en
ámbar los cortes de audio desde que arrancó Perfect'OS.

![Settings](../../images/screens/settings.png)

| Página | Ajustes |
| --- | --- |
| **PADS** | Respuesta de los pads (light, soft, medium, hard, full level; con light es con la que más fuerte suenan los toques suaves), presión de los pads, Repeat velocity (Strike: cada repetición tan fuerte como se golpeó el pad; Pressure: tan fuerte como se mantiene el pad), luces de los pads (colores de las pistas, blanco, apagadas), **Pad colours** (Normal, o Vivid: los mismos dieciséis colores sin sus blancos, más fáciles de distinguir), **Pad fade** (con qué rapidez se apaga la luz de un pad cuando termina su sonido: 60, 100, 150 o 250 ms), **Slice fade** (cuánto tarda en entrar y salir en fade un slice o un sample recortado donde se corta: 2, 5, 10 o 20 ms; súbelo si los cortes siguen haciendo clic), **Tap Tempo light** (destella al ritmo mientras suena, activado o desactivado) |
| **SEQ** | **Metronome** (su sonido: Beep, Woodblock, Claves, Sticks, Side stick, Cowbell, Shaker o Pendulum, un metrónomo de cuerda con una campana en el compás; cada uno se oye una vez al elegirlo), **Scenes** (**Off**, el predeterminado: solo clips, sin página Scenes; **On**: escenas, mira [Secuenciación](sequencing.md#escenas)), **Rec quantize** (activado o desactivado, como **SHIFT** + **Pad 10**: las notas grabadas caen en la **Q** del clip), **Follow** (Step Edit y Roll mientras suena el clip: Off, Page o Step; mira [Secuenciación](sequencing.md)), **Note preview** (activado o desactivado: una nota que escribes o mueves en Step Edit o Roll sin tocarla se oye una vez; mira [Secuenciación](sequencing.md)), **Mute** (**Audio**: una pista o un pad silenciado se queda en silencio al instante; **Notes**: no toca notas nuevas y lo que está sonando se apaga solo; mira [Lo básico](basics.md)), **Mute quantize** (activado o desactivado: mientras suena un clip, los mutes y los solos esperan al siguiente paso de su **Q**; mira [Lo básico](basics.md#silenciar-y-solo)), **Launch** (**Clip end**: un clip o una escena que lanzas mientras suena empieza cuando termina el que suena, como en la app original; **Next bar**: en el siguiente compás; mira [Secuenciación](sequencing.md#cuándo-empieza-un-lanzamiento)), **Seq + pad** (**Clips**: **SEQ** + pad lanza un clip, **SEQ** + **SHIFT** + pad una escena; **Scenes**: al revés; mira [Secuenciación](sequencing.md)), lo que copia Double Seq, la longitud de Capture y la rejilla. **Autosave** está en la página Project (**SHIFT** + **B2**; mira [Proyectos y archivos](projects-and-files.md#guardar)) |
| **KNOBS** | Takeover de los mandos, de Knob FX y del fader: Pickup, Scaled o Instant. **Fader lock** (activado o desactivado: el fader controla el nivel del último pad en todas las páginas salvo el mezclador; mira [Mezclador y efectos](mixer-and-effects.md#fader)) |
| **SCREEN** | **Language** (el idioma de las lecciones: English, Français, Deutsch, Italiano, Español, Polski, chino, japonés, coreano, neerlandés, ruso, ucraniano o portugués; mira [Idioma](#idioma)), **Language at start** (las tarjetas de idioma en cada arranque, activado o desactivado), **Last project** (**Ask at start** o **Open at start**; mira [El último proyecto al arrancar](basics.md#el-último-proyecto-al-arrancar)), **Palette** y **Font** (mira más abajo), **Brightness** (del 20 al 100 %), **Screensaver** (Off, 1, 2, 5, 10 o 30 min; mira más abajo), **Screensaver art** (Logo o Cover), **Expansions** (el orden de las expansiones en el explorador: Track type, Name o Maker), la barra de posición arriba o abajo, **Plug-in screens** (la pantalla propia de un plug-in y el arte de los archivos de página, activado o desactivado), Screen mirror (activado o desactivado), su resolución y su frecuencia de imagen: la pantalla como cámara USB para un ordenador |
| **AUDIO** | Frecuencia de muestreo (44,1, 48 o 96 kHz; solo 44,1 kHz con el firmware 1.4 de la MPC) y búfer de audio (de 256 a 1024 frames). Un búfer más largo da menos crujidos en un proyecto cargado. Uno más corto responde antes. **USB volume**: lo que graba un ordenador de la MPC por USB-C (entradas 1 y 2). **Full** (el predeterminado) envía la mezcla a nivel máximo sea cual sea el valor de **MAIN VOLUME**; **Knob** sigue a **MAIN VOLUME**, como hacen los jacks. **USB out**: lo que graba un ordenador en las entradas 3 a 18 después de la mezcla. **Tracks** (el predeterminado): las pistas 1 a 16, una entrada mono cada una. **Submixes**: las submezclas 1 a 8 en estéreo (3 y 4 la submezcla 1, hasta 17 y 18 la submezcla 8), cada una tal como entra en el master. Cambiarlo mantiene conectado el ordenador. **USB-C in**: **Direct** (el predeterminado) toca lo que envía un ordenador directamente a los jacks, unos 3 ms después de que llegue, donde Perfect'OS lo tocaría (la entrada **AUDIO** de una pista MIDI por USB con **MONITOR** activado, el monitor de Input Config, la entrada de una pista de audio, un bucle), con el nivel y el panorama que tendría ahí pero sin efectos; **Tracks** lo toca a través de ellos, con sus efectos, unos 8 ms más tarde. **Direct level**: de −24 a +6 dB añadidos (0 dB: tan fuerte como **Tracks**), y después **MAIN VOLUME**. Activarlo o desactivarlo, silenciarlo y el mando de volumen lo atenúan en unos milisegundos. Bajo las filas: **DSP**, la carga del procesador del audio, con los cortes en ámbar, y **PDC**, cuánto retiene el sonido la compensación de retardo de plug-ins mientras un plug-in la necesita. |
| **SAMPLING** | **Recall length** (25 s, 1, 2 o 4 min: hasta dónde llega hacia atrás Audio Recall; mira [Kits y sampleo](kits-and-sampling.md#audio-recall-y-resample)), los demás ajustes de Audio Recall, cuándo termina por sí sola una toma Free, y el nivel que cuenta como silencio (**Silence below**) |
| **MIDI** | MIDI Config (mira [MIDI y sincronización](midi-and-sync.md)) |
| **SYSTEM** | Cómo va la MPC: carga del procesador, cortes de audio, espacio de la tarjeta, carga de plug-ins. **USB HOST**: Minus/Plus convierten el puerto USB-C en un host USB para controladores MIDI y otros dispositivos USB (el puerto no da corriente: usa un hub con alimentación o un dispositivo con alimentación propia). El puerto cambia un segundo después de tu última pulsación, y al menos dos segundos después del cambio anterior. Mientras está On, el audio USB, el MIDI y el acceso a archivos desde un ordenador están desactivados. Está Off en cada arranque. Un dispositivo que es audio y MIDI a la vez (un M-VAVE FM-1, por ejemplo) funciona en los dos sentidos: su MIDI es un puerto **USB** en MIDI Config, y la fuente **USB** de Input Config graba su audio, con el nombre del dispositivo. **DEVICES**: el nombre del primer dispositivo, y cuántos más hay; **Push** abre **USB DEVICE**: los medidores de entrada y salida del dispositivo de audio, **K1 OUT TO** (la mezcla principal en los **Jacks**, el dispositivo, o **Both**), **K2 OUT LEVEL** (de −24 a +6 dB, después de **MAIN VOLUME**) y **K3 IN GAIN** (de −24 a +24 dB sobre lo que envía). **Minus**/**Plus** cambian de valor la tarjeta que se giró por última vez; la rueda elige otro dispositivo cuando hay dos o más. Las tarjetas se guardan por nombre de dispositivo. **NETWORK**: la dirección que dio un adaptador Ethernet USB o un iPhone, o lo que está esperando (**No adapter**, **No cable**, **Tap Trust on the iPhone**, **Turn on Personal Hotspot** o **Connecting**); **Push** abre **NETWORK** con la dirección de la página web y su **PIN**, y **B3 NEW PIN** crea otro y cierra la sesión de todos los navegadores (mira [Un adaptador Ethernet USB](projects-and-files.md#un-adaptador-ethernet-usb) e [Internet de un iPhone](projects-and-files.md#internet-de-un-iphone)). **FILE SHARING**: **Minus**/**Plus** activan o desactivan la tarjeta como unidad de red para un ordenador por USB-C (mira [Proyectos y archivos](projects-and-files.md#compartir-archivos)). **RESET**: **Push**, y después **B3** devuelve todos los ajustes a los de fábrica, **B1** los conserva. Se conservan los proyectos, tus sonidos con estrella y Basic o Full. **B3** muestra la versión, el sitio **perfectos.cparfait.ovh**, en qué se basa Perfect'OS (Melodee de Kerem Kilic, Ellic Studio) y con qué está construido, y su licencia (AGPL-3.0). |

![SLICE FADE en PADS](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM: USB HOST y DEVICES](../../images/screens/about.png)

![USB DEVICE: los medidores y las tarjetas de un FM-1](../../images/screens/usbdevice.png)

Los ajustes son iguales para todos los proyectos. Un cambio de frecuencia de
muestreo detiene la reproducción durante un segundo aproximadamente mientras el
audio se reinicia.

Perfect'OS guarda los ajustes en la tarjeta, en `PerfectOS/settings`. Estas
elecciones hechas fuera de Settings también se guardan ahí:

- **Full Level** (**SHIFT** + **Pad 1**), **Count-In** (**SHIFT** + **Pad 4**) y
  **Rec Quantize** (**SHIFT** + **Pad 10**)
- El metrónomo, activado o desactivado, y su nivel
- Input Config
- Tus sonidos con estrella
- **PREVIEW** en el explorador de samples, activado o desactivado, y su nivel
  (el fader)
- **BEST** (**B2**) en los stems de un sample
- Cómo toca los slices **TO PADS** de Chop: **POLY**, **MONO**, **THRU** o
  **KIT**
- El último tipo de Chop elegido (**K3** en Chop)
- Los cursos que terminaste en LEARN

## Basic y Full

En la primera página de Settings, **K1** (**FEATURES**) cambia entre **Basic** y
**Full**. Una instalación nueva de Perfect'OS arranca en **Basic**, más sencillo
para empezar; cambia a Full cuando quieras ver todas las páginas. Una
instalación anterior conserva su ajuste.

**Full** muestra todas las páginas. **Basic** muestra las páginas de la app
original, más las pistas, los plug-ins, el mezclador y Song. El cambio no borra
ni modifica nada: lo que contiene un proyecto sigue sonando, y Full lo vuelve a
mostrar.

| Zona | Basic deja fuera |
| --- | --- |
| El **GO** del MENU | **MOTION** y **LOOPER**. Los demás lugares conservan sus pads. |
| El **HERE** del MENU | **LOOPER**, **FREEZE** y **FOLLOW TO ALL** |
| **SEQ** | **B3** (**MOTION**, **MOD**, **MACRO**), salvo que el clip contenga Motion. Las acciones de seguimiento y **VARY**. |
| El mezclador | **EQ**, **COMP**, **FX** y las submezclas. **SENDS** conserva el envío A, **SHIFT** + **K1** el panorama y el fader el nivel. |
| Las páginas **SAMPLE** de un pad de kit | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS** y el filtro del kit (**SHIFT** en **FILTER**). Se quedan las siete páginas de la app original: Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env, el **FX** del pad y el **MIDI FX** del kit. |
| **LOOP** | El Looper: **LOOP** mantenido y **LOOP** + **16 LEVELS**. Un toque de **LOOP** sigue haciendo un bucle del último pad. |

Esto sigue funcionando en Basic con sus propias teclas: todos los tipos de
pista, las tarjetas **TRIG** y **EUCLID** de Step Edit, congelar (**SAMPLE RECORD**, y después **B3**, en una pista de plug-in), el auto sampler, los
stems de un sample (**SHIFT** + **B3** en **TRIM**), los stems y la exportación a MPC en Song, las
cadenas de efectos de los buses.

## Idioma

En **SCREEN**, **Language** fija el idioma de las lecciones: **English** (el
predeterminado), **Français**, **Deutsch**, **Italiano**, **Español**,
**Polski**, **Chinese**, **Japanese**, **Korean**, **Nederlands**,
**Russian**, **Ukrainian** o **Portugues**. La voz de las lecciones, los
títulos de los cursos en LEARN y la ayuda de las páginas (**HELP**) lo siguen.
El resto de la pantalla sigue en inglés. Pulsa la rueda en la fila, o gira
**K1**, para cambiarlo.

Perfect'OS lo pregunta en el primer arranque, y **B2** en LEARN también lo
cambia (mira [Idioma de las lecciones](basics.md#idioma-de-las-lecciones)).

**Language at start** (**On** al principio) muestra las tarjetas de idioma,
con sus banderas, en cada arranque. **B2** (**AT START**) en esas tarjetas lo
pone en **Off**; vuelve a ponerlo en **On** aquí para verlas de nuevo.

## Registro de uso

En la primera página de Settings, **K2** (**USAGE LOG**) activa o desactiva el
registro de uso. Está desactivado hasta que lo actives.

Con él activado, Perfect'OS escribe lo que hacen tus manos en un archivo de
`PerfectOS/Usage` en la tarjeta: las páginas que abres, pulsaciones y giros que
no hicieron nada en una página, deshacer, elecciones del MENU y pasos de
lecciones. No escribe nombres de proyectos, samples, plug-ins ni archivos. Cada
vez que arranca Perfect'OS empieza un archivo nuevo. Envía los archivos al
desarrollador para mostrar dónde es difícil de usar Perfect'OS.
`tools/usage_report.py` en el código fuente lista lo que contienen.

## Screensaver

Con **Screensaver** activado, el logo de Perfect'OS rebota por la pantalla
cuando los controles han estado quietos todo ese tiempo. Cambia de color en cada
borde, y la pantalla se atenúa hasta el segundo paso más bajo de brillo. No
arranca mientras suena el secuenciador, una toma de sample está preparada o
grabando, o se está haciendo un render. Cualquier botón, mando, pad o nota MIDI
devuelve la página, y además hace su función. Desactivado de forma
predeterminada.

**Screensaver art** fija lo que rebota: **Logo**, o **Cover**, la portada del
kit o del keygroup de la pista elegida (mira
[Expansiones y portadas](kits-and-sampling.md#expansiones-y-portadas)). Una pista
sin portada muestra el logo.

## Palette y Font

En **SCREEN**, pulsa **Push** en **Palette** o **Font** para mostrar las
opciones como tarjetas. Gira la rueda **Data** (o pulsa **−**/**+**) para
moverte entre ellas. Toda la pantalla cambia mientras tanto, así que ves cada
una en la página. Pulsa **Push** o **B3 KEEP** para conservarla, o **B1 BACK**
para volver a la que tenías.

Palettes: NIGHT (la predeterminada), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY,
LO-FI y LCD. LCD parece la pantalla LCD retroiluminada de un sampleador
antiguo: letras oscuras sobre una pantalla gris verdosa, sin color, siempre con
la fuente Melodee Pixel. Cada pista conserva su familia de color en todas las
palettes, así que la pista 1 es siempre coral; en DAY y CANDY los colores son
más oscuros para que se lean en la pantalla clara. Los pads conservan sus
propios colores.

Fonts: Rubik (la predeterminada), Inter Tight, Atkinson, Space Grotesk, IBM Plex
y Manrope, y dos fuentes de píxeles: Melodee Pixel y VT323. Melodee Pixel solo
se dibuja en tamaños enteros de su rejilla, así que sus bordes se mantienen
nítidos.

![Tarjetas de Palette](../../images/screens/settingspalette.png)

## Screen Mirror

La forma más sencilla, con cualquier firmware: abre **http://perfectos.local**
en el navegador del ordenador. La pestaña **Device** muestra arriba la pantalla
de la MPC en directo. No hay que ajustar nada en la MPC.

En **SCREEN**, con **Screen mirror** activado, un ordenador conectado por USB-C
puede mostrar la pantalla de la MPC. Con el firmware 1.3.0.12, la MPC es una
cámara USB. Con el firmware 1.4, envía la pantalla por la red USB-C: mira
[Por la red](#por-la-red-firmware-14).

### Como cámara (firmware 1.3.0.12)

Un ordenador conectado por USB-C ve la MPC como una cámara llamada **MPC
Sample**. Elígela en cualquier app de cámara (QuickTime Player, OBS, una
videollamada) para mostrar la pantalla. La aceptan los Mac, los ordenadores con
Windows y Linux y los iPad con USB-C; los iPhone no aceptan cámaras USB.

**Resolution** fija el tamaño de imagen que recibe el ordenador, y **Frame
rate** cuántas imágenes por segundo (30 o 60). Cada tamaño es la pantalla
ampliada un número entero de veces, para que sus píxeles sigan siendo
cuadrados nítidos:

| Resolución | Escala | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | sin comprimir | sin comprimir |
| 640 x 480 | 2 | sin comprimir | JPEG |
| 1280 x 720 | 3, barras negras a los lados | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

Las imágenes sin comprimir son exactas al píxel; se usa JPEG donde el USB no
podría llevarlas sin comprimir. Las imágenes salen a intervalos regulares, unos
dos fotogramas por detrás de la pantalla de la MPC. Si la imagen se ve borrosa
en una app, elige un tamaño mayor: así la app la estira menos.

Bajo las filas mientras está activado: **READY** (el ordenador tiene la cámara),
**LIVE** (una app la muestra), **CARD MOUNTED** (la cámara se pausa mientras la
tarjeta está montada en un ordenador, y vuelve después). El audio USB, el MIDI y
la red se cortan durante un segundo aproximadamente cuando la activas, la
desactivas o cambias la resolución.

La MPC nunca desconecta la cámara mientras una app la muestra. Desactivarla o
cambiar la resolución o la frecuencia de imagen espera entonces, con **IN USE**
bajo las filas, hasta que cierres la cámara en esa app. El acceso a la tarjeta
SD dice **CAMERA IN USE** y no arranca, y una nueva frecuencia de muestreo llega
al ordenador cuando se cierra la cámara. Si Perfect'OS se reinicia mientras una
app muestra la cámara, la imagen se detiene un momento y después continúa.

![Screen Mirror en SCREEN](../../images/screens/settingsmirror.png)

### Por la red (firmware 1.4)

El firmware 1.4 no permite que las apps carguen el driver de kernel de la
cámara, así que la MPC envía la pantalla como una emisión de vídeo por la red
USB-C:

- En un navegador del ordenador, abre **perfectos.local/mirror**. La pantalla
  llena la ventana, con los píxeles nítidos. En la esquina están los pasos para
  OBS y la dirección de la emisión: haz clic en ella para copiarla. La esquina
  se oculta cuando el ratón se queda quieto; mueve el ratón para que vuelva.
- En OBS, añade una **Media Source**, desactiva **Local File** y pega
  `http://perfectos.local:8090/stream.mjpg` como entrada. Para píxeles nítidos,
  haz clic derecho en la fuente y elige **Scale Filtering** > **Point**. VLC
  abre la misma dirección (**File** > **Open Network**).

Con un [adaptador Ethernet USB](projects-and-files.md#un-adaptador-ethernet-usb) o
[internet de un iPhone](projects-and-files.md#internet-de-un-iphone), abre
**perfectos.local/mirror** en un navegador en el que ya hayas escrito el PIN. OBS y VLC
no pueden darlo, así que necesitan el cable USB-C.

Las apps que solo aceptan cámaras, como QuickTime Player o una videollamada, no
la ven. La **Virtual Camera** de OBS puede pasársela.

**Resolution** y **Frame rate** funcionan como arriba; todos los tamaños son
JPEG. La MPC hace las imágenes ella misma, solo mientras un navegador o una app
las muestra y solo cuando la pantalla ha cambiado. Bajo las filas: **READY**
(nadie mira) o **LIVE** (un navegador o una app la muestra), y la dirección a la
derecha. Nada se reconecta cuando la activas, la desactivas o cambias la
resolución: el audio USB y el MIDI siguen.

---

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [Salir y solución de problemas](exit-and-troubleshooting.md)
