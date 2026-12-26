# Plug-ins

Previous: [Kits y sampleo](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Pistas de instrumento y MIDI](instrument-and-midi-tracks.md)

Perfect'OS aloja plug-ins VST3, LV2, CLAP y VST2, tanto instrumentos como
efectos. Los plug-ins CLAP y los VST2 de 64 bits también pueden ser
[MIDI FX](#plug-ins-midi-fx).
Perfect'OS también toca [módulos de Schwung](#módulos-de-schwung), sintetizadores y
efectos hechos para Ableton Move.

## Qué funciona

Pon los plug-ins en `PerfectOS/Plugins` en la tarjeta (la carpeta `Plugins`
dentro de la carpeta `PerfectOS` del nivel superior), en las subcarpetas que
quieras. Las versiones anteriores leían una carpeta `Plugins` en el nivel
superior de la tarjeta: mueve su contenido a `PerfectOS/Plugins`. Los
proyectos guardados con una versión anterior encuentran allí sus plug-ins.

El selector de plug-ins se abre en `PerfectOS/Plugins` (la cabecera dice
**PLUGINS**), y después en la carpeta y la fila en las que lo dejaste. Los
instrumentos y los efectos recuerdan cada uno su propia carpeta, y los MIDI FX tienen
su propia lista. Después de un reinicio, el selector empieza otra vez arriba. Pulsa
**B1** (**BACK**) para subir una carpeta, hasta lo más alto de la tarjeta, y
cargar un plug-in guardado en cualquier otro sitio de la tarjeta. En lo más
alto de la tarjeta la cabecera dice **CARD** y **B1** dice **CANCEL**.

Perfect'OS carga plug-ins compilados para el procesador ARM de la MPC:

- Bundles VST3 con una versión en `Contents/aarch64-linux/`.
- Bundles LV2 (carpetas `.lv2`) compilados para Linux ARM de 64 bits
  (aarch64).
- Plug-ins CLAP (archivos `.clap`) compilados para Linux ARM de 64 bits
  (aarch64). Surge XT necesita su carpeta de datos: pon `SurgeXTData` (la
  carpeta `resources/data` del código fuente de Surge XT, de la misma
  versión) junto a `Surge XT.clap`. Sin ella, Surge XT no tiene presets ni
  wavetables.
- Carpetas de plug-ins de MPC, con el nombre `Maker - VST - Name`: la carpeta
  de un `-mpc-sdk.zip` (el formato de plug-ins de Akai, con un
  `plugin.json`), o una carpeta de [Open MPC](https://open-mpc.github.io)
  (un `.so` VST2 con un `plugin-meta.xml`). Perfect'OS abre la versión de 64
  bits cuando la carpeta la tiene, y si no, la de 32 bits. Los datos del
  plug-in (samples, skins, presets) se leen de la tarjeta. También cargan los
  plug-ins guardados en `VST2 Plugins`, en lo más alto de la tarjeta, donde
  los lee MPC Sample 1.4: sube con **B1** (**BACK**) hasta lo más alto de la
  tarjeta y abre `VST2 Plugins`.
- Archivos `.so` VST2 para ARM de 64 bits (aarch64) o de 32 bits (armv7). Los
  plug-ins de 32 bits se ejecutan en un proceso puente aparte. Si uno se
  cuelga, solo se detiene el puente.

La mayoría de los plug-ins comerciales no tienen versión para Linux ARM. El
selector muestra atenuados los plug-ins que no pueden funcionar, con el
motivo.

Perfect'OS incluye las bibliotecas que los plug-ins suelen necesitar, junto a
sus propios archivos: libsndfile, libsamplerate y FFTW. Un plug-in que
necesita otra biblioteca muestra **MISSING LIBRARY** al abrirse.

Los sintetizadores de Melodee son plug-ins de Open MPC:

| Plug-in | Sonido |
| --- | --- |
| **Melodee Poly** | Dos osciladores con sync y ruido, filtro ladder de cuatro polos, dos envolventes, LFO, poly mod, glide, unison, drift. Ocho voces. |
| **Melodee PD** | Phase distortion con ocho formas de onda, dos líneas, envolventes DCW y DCA. Ocho voces. |
| **Melodee Chip** | Voz chip con ring y sync, LFO de ancho de pulso, crush y un filtro multimodo. Seis voces. |

Cada uno tiene presets de fábrica, presión de pad y su propia matriz de
modulación. Son descargas gratuitas: [Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest), [Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) y
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest). De cada release, descarga el
`-mpc-sample.zip` y cópialo en `PerfectOS/Plugins`. La próxima vez que se abra
el selector de plug-ins, Perfect'OS lo descomprime, borra el zip y muestra la
carpeta del plug-in (por ejemplo `Ellic Studio - VST - Melodee Poly`). Un zip
que no se puede descomprimir se queda, atenuado, con **Won't unzip** (o
**Card full** cuando la tarjeta no tiene sitio). Los zips en otras carpetas
de la tarjeta se dejan como están. Otras versiones de plug-ins de MPC se
instalan igual: copia su `-mpc-sdk.zip` en `PerfectOS/Plugins`.

Para instalar un plug-in sin mover la tarjeta, conecta la MPC a un ordenador
con USB-C y abre **http://perfectos.local** (o **http://192.168.155.1**)
mientras Perfect'OS está en marcha. En **Dispositivo**, suelta el
`-mpc-sample.zip` sobre **Plug-ins** y pulsa **Instalar**. Perfect'OS lo
descomprime en `PerfectOS/Plugins` y la cabecera muestra
**Instalado**. Un selector de plug-ins abierto lo lista al instante. Para
quitar uno, pulsa el botón de borrar de su fila en **Instalados**. La misma
página actualiza Perfect'OS: suelta el zip de la versión sobre **Actualización**,
pulsa **Enviar** y luego pulsa **INSTALL** en la MPC. Sus pestañas
**Primeros pasos** y **Manual** contienen esta guía.

Una versión nueva de un plug-in que usa una pista se aplica sola. Cópiala
sobre el archivo antiguo de la tarjeta (desde esta página, por acceso a la
tarjeta o de cualquier otra forma) y un momento después de que termine la
copia Perfect'OS lo abre de nuevo, con el sonido que tenía. La cabecera
muestra el nombre del plug-in y **RELOADED**. Esa pista queda en silencio
mientras el plug-in se abre. Perfect'OS mira solo el archivo propio del
plug-in (la biblioteca de un bundle), no las carpetas que tiene al lado:
después de cambiarlas, elige el plug-in otra vez con **SAMPLE SELECT**.

### Conseguir más plug-ins

Perfect'OS descarga plug-ins de la lista de Ellic Studio: los sintetizadores de
Melodee, MPC Plaits, Neural Amp Modeler y los efectos de GreasyCratez con sus paneles.
La lista está firmada, y Perfect'OS comprueba la firma y cada descarga antes de
instalar nada.

Necesita una tarjeta en la MPC e internet, a través del ordenador (mira
[Compartir internet del ordenador](#compartir-internet-del-ordenador)), a través de
[un adaptador Ethernet USB](projects-and-files.md#un-adaptador-ethernet-usb) o a través
de [un iPhone](projects-and-files.md#internet-de-un-iphone).

**En la MPC**, abre el selector de plug-ins para un instrumento o una ranura de efecto.
La lista principal termina con **Get more**. Pulsa la rueda sobre él: la MPC lista los
plug-ins para esa ranura. Los efectos de GreasyCratez están en la carpeta
**GreasyCratez**.

![Get more, con una descarga en marcha](../../images/screens/getmore.png)

- Gira la rueda para moverte por la lista. Púlsala para leer la descripción del
  plug-in; púlsala otra vez para volver.
- **B3** (**INSTALL**) instala el plug-in mientras suena la canción. Su fila muestra
  por dónde va.
- Cuando el plug-in está instalado, **B3** dice **LOAD**: carga el plug-in en la ranura
  para la que abriste el selector.
- **B3** dice **UPDATE** cuando hay otra versión. Los archivos que añadiste a la
  carpeta del plug-in se quedan.
- **B2** (**REMOVE**) quita el plug-in de la tarjeta, cuando lo confirmas. La pregunta
  dice si los archivos que añadiste se quedan o se van también. Se van con un plug-in
  que copiaste tú mismo a la tarjeta. Si la pregunta dice que se quedan y la tarjeta
  cambia antes de que confirmes, de modo que se irían, no se quita nada: la MPC dice
  **Card changed** o **Not removed**. Pulsa **B2** otra vez.
- **B1** (**BACK**) vuelve atrás.

**En el navegador**, abre **http://perfectos.local** y haz clic en **Más plug-ins** (Get more), y luego
en **Ellic Studio**. Busca, o haz clic en **Instruments**, **Effects**,
**GreasyCratez**, **Installed** o **Updates** para acortar la lista. **Install**,
**Update** y **Remove** hacen lo mismo que en la MPC, y **Update all** instala las
actualizaciones, menos las de los plug-ins que copiaste tú mismo a la tarjeta: haz clic
en **Update** en cada uno de esos. Carga el plug-in en la MPC, desde el selector de
plug-ins.

Si una fila dice **Its panel is missing**, el efecto funciona sin su pantalla propia.
Haz clic en **Install again** para descargar el panel; en la MPC, pulsa la rueda sobre
el plug-in y luego **B3** (**INSTALL AGAIN**).

**Actualizar un plug-in en uso.** Un momento después de la actualización, Perfect'OS
abre el plug-in otra vez, con sus ajustes, y la cabecera muestra su nombre y
**RELOADED**. Mientras se abre, una pista que lo toca está en silencio, y un efecto
deja pasar el sonido sin cambios.

**Quitar un plug-in en uso.** El proyecto abierto sigue tocando el plug-in hasta que
tiene que abrirlo otra vez, por ejemplo cuando vuelves a cargar el proyecto. Entonces su
ranura se queda y muestra **NOT INSTALLED**: un instrumento está en silencio, un efecto
deja pasar el sonido sin cambios. El proyecto conserva los ajustes del plug-in. Instala
el plug-in otra vez y vuelve a cargar el proyecto para recuperarlo.

Sin internet, la lista es la última que leyó la MPC, y dice cuánto tiempo tiene.

## Plug-ins de instrumento

1. Selecciona una pista vacía con **PAD BANK** + pad. Stage muestra los tipos
   de pista. Un proyecto nuevo se abre en la pista 1 con los tipos de pista.
2. Gira la rueda hasta **Plugin** y púlsala. Se abre el selector de plug-ins.
3. Gira la rueda hasta un plug-in y púlsala para cargarlo.

![El selector de plug-ins](../../images/screens/plugins.png)

El selector etiqueta cada plug-in con su formato (VST3, LV2, CLAP, VST2,
ARMV7, SCHWUNG) y muestra un teclado para los instrumentos o faders para los efectos.
Una marca indica el plug-in cargado. Un bundle con muchos plug-ins aparece
como una sola fila con un número; púlsala para abrirlo. **K1** salta por la
lista.

**ERASE** borra de la tarjeta el plug-in o la carpeta que está bajo el
cursor. Perfect'OS pregunta antes (**B3 DELETE**, **B1 CANCEL**) y deshacer
no lo recupera. Un plug-in que usa el proyecto abierto no se borra. Para
quitar un plug-in con sus datos (Surge XT con sus patches), borra su carpeta.
En la lista de MIDI FX, **ERASE** sobre una fila con chincheta solo quita el
plug-in de la lista (mira [Plug-ins MIDI FX](#plug-ins-midi-fx)).

**Stopped Perfect'OS** en una fila: Perfect'OS se detuvo mientras el selector
miraba ese plug-in. El selector no lo vuelve a abrir solo. Pulsar la rueda
sigue cargándolo. Si se abre, la fila se muestra como antes.

![Un bundle de plug-ins, abierto](../../images/screens/pluginsbundle.png)

Para cambiar el plug-in de una pista, pulsa **SAMPLE SELECT** en la pista.

En la página **PRESETS** de Stage, **K1**–**K3** son **FILTER**, **ECHO** y
**SPACE** en todos los plug-ins (mira
[Stage en una pista de plug-in](instrument-and-midi-tracks.md#stage-en-una-pista-de-plug-in)).

**EDIT**: cuando eliges un plug-in, Stage se abre en **EDIT**, la última
página de **B1**. Un plug-in que dibuja su propia pantalla la muestra en
**PANEL**, la primera página de **B1**, y Stage pasa allí en cuanto el
plug-in está abierto (mira [La pantalla propia de un plug-in](#la-pantalla-propia-de-un-plug-in)).

![EDIT: los parámetros de un plug-in](../../images/screens/pluginedit.png)

- La página muestra los parámetros del plug-in en filas de tres, cada uno
  sobre su potenciómetro: **K1**, **K2**, **K3**. La fila que giran los
  potenciómetros aparece elevada, con sus colores. Un potenciómetro que aún no
  ha llegado al valor de su parámetro se ve tenue, con un punto blanco donde
  está el potenciómetro.
- Los parámetros del plug-in se reparten en páginas, con el nombre arriba a la
  izquierda; los puntos de la derecha indican qué página está abierta. Las
  páginas son las del propio plug-in (las pestañas del skin de un plug-in de
  Open MPC, las páginas de un plug-in CLAP), y luego sus grupos de
  parámetros.
- Gira la rueda para pasar a la siguiente fila de tres. Pulsa **−** / **+**
  para ir a la página anterior o a la siguiente.
- Una página con una envolvente (attack, decay, sustain, release) o un filtro
  (cutoff y resonance) la dibuja sobre la fila.
- Un archivo de páginas define las páginas a mano: qué parámetros, su orden,
  nombres más cortos y una imagen. Ponlo en `PerfectOS/Plugin Pages/` en la
  tarjeta; algunos plug-ins traen el suyo, y Perfect'OS tiene uno para Neural
  Amp Modeler. El formato está en
  [Archivos de páginas de plug-ins](../../PLUGIN_PAGES.md).
- Un archivo de páginas puede traer un skin: el arte propio del fabricante
  para la página, con sus mandos y sliders girando con los valores. En los
  controles que giran **K1**–**K3**, un punto blanco muestra dónde está un
  potenciómetro hasta que llega al valor. Settings > SCREEN > **Plug-in
  screens** desactiva los skins y las pantallas propias de los plug-ins para
  todos los plug-ins.
- **SHIFT** + rueda avanza el parámetro que giraste en último lugar uno de
  sus propios valores.
- **ERASE** + un potenciómetro devuelve su parámetro al valor por defecto del
  plug-in.
- Mantén **SHIFT** en **PRESETS**, **PANEL** o **EDIT** para ver las teclas
  propias del plug-in. **SHIFT** + **B1** (**PLUG-INS**) abre el selector,
  igual que **SAMPLE SELECT**. **SHIFT** + **B2** (**PRESETS**) abre los
  presets del plug-in, cuando los tiene. Elegir otro plug-in en el selector
  reemplaza al instante el que se usa, en una pista o en una ranura de
  efecto. **SHIFT** + **−** (deshacer) recupera el anterior con sus ajustes.
- Todos los plug-ins oyen el Play y el Stop de Perfect'OS, el tempo y el punto
  de la canción, así que su propio secuenciador suena solo mientras suena
  Perfect'OS. **SHIFT** + **B3** (**TRANSPORT**) define si el plug-in oye
  Play y Stop. Su luz está encendida por defecto. Apágala para un plug-in con
  secuenciador o arpegiador propio, para que solo lo toquen las notas de la
  pista. Sigue el tempo igualmente.

**Presets**: gira la rueda hasta un preset y púlsala para cargarlo. La página
sigue abierta, así que puedes tocar cada preset por turnos. **K1**–**K3**
siguen ajustando los tres parámetros que se muestran en **EDIT**. **B1**
vuelve atrás. Pulsa la rueda en la página **PRESETS** de Stage, o pulsa
**SHIFT** + **B2**, para abrir la misma lista. Cada carga de preset es un paso
de deshacer: **SHIFT** + **−** (deshacer) recupera el sonido anterior, con
las ediciones hechas a mano incluidas, después de que el plug-in se abra de
nuevo.

![Presets de un plug-in](../../images/screens/pluginpresets.png)

Un plug-in que guarda sus presets en carpetas (la mayoría de los plug-ins
CLAP) lista primero las carpetas, cada una con el número de presets que
contiene. Púlsala para abrir una carpeta; **B1** vuelve a salir. Una marca
indica el preset cargado y la carpeta en la que está. La lista se abre en la
carpeta del último preset elegido.

![Presets en carpetas](../../images/screens/pluginpresetfolders.png)

Los plug-ins LV2 también listan sus presets. Los archivos de presets propios
de la carpeta de un plug-in de MPC (los archivos `.xpl` de su carpeta
`Presets`) se listan después de los programas del plug-in, en una carpeta
**Presets**, o arriba cuando el plug-in no tiene programas propios. Un
archivo de presets con el mismo nombre que uno de los programas del plug-in
no se lista dos veces. Los presets de un plug-in CLAP, y los archivos de
presets de un plug-in de MPC, aparecen un momento después de que se cargue;
hasta entonces la página dice **LOOKING**. La primera vez, Perfect'OS lee
todos los archivos de presets, y eso tarda un poco con un plug-in que tiene
miles. Guarda lo que leyó en `PerfectOS/Plugin Data/.cache`, así que después
solo lee los archivos nuevos o cambiados.

El proyecto guarda el estado de cada plug-in, así que los presets y las
ediciones vuelven cuando cargas el proyecto.

## Plug-ins de caja de ritmos

Un plug-in de caja de ritmos que da nombre a sus voces (por ejemplo, las cajas
de ritmos de Open MPC) pone los pads de su pista en **Drums**: el pad 1 del
banco A toca la nota 36, la disposición de drum rack de la MPC y de la mayoría
de los DAW. Cada pad muestra la voz que toca. Para cualquier otro plug-in de
batería, pon **K3** en Drums en **Keys**.

![Keys con la disposición Drums](../../images/screens/keysdrums.png)

## Plug-ins de efecto

En una cadena de efectos (mira
[Cadenas de efectos](mixer-and-effects.md#cadenas-de-efectos)), abre el selector de
efectos y elige la última familia, **Plug-ins**. Las cadenas de pista,
submezcla, bus, entrada, master y bucle admiten plug-ins.

![Un plug-in de efecto en la cadena de una pista](../../images/screens/rackplugin.png)

Pulsa la rueda sobre la ranura de un plug-in de efecto para abrir su ficha.
**PRESETS** abre sus presets, cuando los tiene. **TRANSPORT** funciona como
**SHIFT** + **B3** en el Stage de una pista de plug-in. La cadena propia de un
pad de kit y Knob FX no admiten plug-ins.

Un plug-in de efecto que dibuja su propia pantalla la dibuja bajo las ranuras
(mira [La pantalla propia de un plug-in](#la-pantalla-propia-de-un-plug-in)).

Un bucle, un eco o una reverb de un plug-in de efecto sigue sonando después de que la
canción se detiene. Pulsa **STOP** otra vez para terminarlo.

![La ficha de un plug-in de efecto](../../images/screens/rackpluginsheet.png)

### Sidechain

Un plug-in de efecto con entrada sidechain puede oír ahí otra pista o un bus, por
ejemplo un EQ dinámico en la pista 3 que sigue el bombo de la pista 1.

1. Abre los parámetros del plug-in de efecto.
2. Gira la rueda más allá de la última fila, hasta la página **SIDECHAIN**.
3. Gira **K1**, **KEY**: **Off**, una pista 1-16 o un bus A-D.

La fuente se oye como en un Compressor controlado por otra pista: una pista tal como
sale de su cadena y su nivel, un bus después de su cadena. Mientras **KEY** está en
**Off**, la entrada sidechain está en silencio.

| Formato | Entrada sidechain |
| --- | --- |
| CLAP | Su segunda entrada de audio |
| Efecto VST2 con cuatro entradas, también los de 32 bits | Entradas 3 y 4 |
| VST3, LV2 | Ninguna todavía |

## Plug-ins MIDI FX

Un plug-in puede ser uno de los [MIDI FX](instrument-and-midi-tracks.md#midi-fx)
de una pista. Recibe las notas de la pista y reenvía las notas que se tocan.
Puede cambiarlas, añadirles otras o tocar notas propias.

1. En Stage de un kit o de una pista de plug-in, de keygroup o MIDI, pulsa
   **B2** hasta que aparezca **MIDI FX**.
2. Pulsa la rueda sobre el **+**.
3. Gira la rueda hasta **Plug-ins** y púlsala. Se abre la lista de MIDI FX.
4. Gira la rueda hasta un plug-in y púlsala para cargarlo. **B1**
   (**CANCEL**) cierra la lista.

![La lista de MIDI FX](../../images/screens/pluginsmidifx.png)

La lista contiene los plug-ins de `PerfectOS/Plugins` que dicen ser MIDI FX.
La primera vez, Perfect'OS abre los plug-ins de la tarjeta para encontrarlos,
y tarda unos 5 segundos. Las filas van apareciendo a medida que se
encuentran. Después solo abre los nuevos y los que han cambiado.

**ALL PLUG-INS**, la última fila, abre la carpeta `Plugins`, para un MIDI FX
que no está en la lista. El que elijas allí se añade a la lista, con una
chincheta. **ERASE** sobre una fila con chincheta quita el plug-in de la
lista. El archivo se queda en la tarjeta. **ERASE** sobre una fila sin
chincheta borra el plug-in de la tarjeta, y pregunta antes. Un plug-in que
usa el proyecto no se borra, ni tampoco uno de varios dentro de un bundle.

Los plug-ins CLAP y los VST2 de 64 bits funcionan como MIDI FX. Los VST3, LV2
y VST2 de 32 bits todavía no. **ALL PLUG-INS** los muestra atenuados.

![La pantalla propia de un plug-in MIDI FX bajo las ranuras](../../images/screens/stagemidifxplugin.png)

Un plug-in que dibuja su propia pantalla la dibuja bajo las ranuras. Cualquier
otro muestra sus parámetros, de tres en tres. Gira la rueda para ver los
tres siguientes.

| Control | Acción |
| --- | --- |
| **K1**–**K3** | Los tres parámetros de la pantalla |
| **SHIFT** + **K1**–**K3** | Los segundos valores del plug-in, cuando su pantalla los tiene; si no, los mismos tres |
| Pulsar la rueda | La página completa del plug-in. Pulsa **B2** para cerrarla. |
| **SHIFT** + pulsar la rueda | La ficha: **CHANGE**, **PRESETS** (cuando el plug-in tiene alguno), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| **MUTE** toque | Plug-in apagado o encendido |
| **ERASE** toque | Quitar el plug-in de la cadena |

En su página completa, la rueda, su pulsación y **−** / **+** son del plug-in.
En la página completa de un módulo de Schwung, **SHIFT** + pulsar la rueda también es
del módulo: abre la ficha desde la página MIDI FX.
Una página también puede recibir toques de **MUTE** y **ERASE** e iluminar los
pads (los pads de un kit conservan sus propias luces). Los pads siguen
tocando la pista. Un plug-in sin pantalla propia muestra allí sus páginas de
parámetros, y pulsar la rueda cierra la página.

**TRANSPORT** define si el plug-in oye Play y Stop, igual que **SHIFT** +
**B3** en una pista de plug-in.

- Un plug-in puede tocar notas propias, también mientras Perfect'OS está
  parado. Stop termina las notas que suenan; un plug-in que no sigue Stop
  puede empezar otras nuevas después. **BYPASS**, **REMOVE** o silenciar la
  pista las apaga.
- En un kit, un plug-in toca los pads (mira
  [MIDI FX en los kits](instrument-and-midi-tracks.md#midi-fx-en-los-kits)).
- En una pista MIDI con un **DELAY** negativo (−), las notas propias de un
  plug-in pueden salir menos adelantadas que las del clip.
- Un plug-in que no envía notas silencia la pista. Un instrumento o un efecto
  de audio elegido en **ALL PLUG-INS** hace esto.
- Un plug-in que no está en la tarjeta, o que no se abre, deja pasar las notas
  sin cambios. El proyecto conserva sus ajustes.
- Un plug-in MIDI FX funciona a la frecuencia de muestreo de Perfect'OS. Un
  plug-in de MPC que cuenta su propio tiempo a 44,1 kHz va deprisa a 48 o
  96 kHz. Pon Settings > AUDIO > **Sample rate** en 44.1 kHz.

Para fabricantes de plug-ins: [MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md)
en el Sample Plugin SDK tiene tres ejemplos: Octaver, Pulse y Drum Euclid,
que toca un kit.

## Los plug-ins con los que viene Perfect'OS

La primera vez que arranca con una tarjeta, Perfect'OS pone estos plug-ins
gratuitos en `PerfectOS/Plugins`. No hay nada que descargar.

| Plug-in | Para qué sirve |
| --- | --- |
| **SLIP** (instrumento) | Hacer scratch con un sample usando el fader. |
| **Orbit** (instrumento) | Un pad toca un acorde entero: 100 estilos, arpegios, strums. No hacen falta samples. |
| **Melodee Poly** (instrumento) | Sintetizador de estilo analógico para bajos y pads, con presets. |
| **Melodee PD** (instrumento) | Sintetizador de phase distortion: bajos, piano eléctrico, cuerdas. |
| **Melodee Chip** (instrumento) | Sonidos de consola de videojuegos. |
| **hdslave MoonBass** (instrumento) | Sintetizador de bajo. |
| **hdslave TB-MPC-3-P-0** (instrumento) | Una línea de bajo acid que se escribe sola, en la carpeta `hdslave TB-303`. |
| **Rhythm Slicer** (efecto) | Corta un sonido mantenido o un bucle en un ritmo: **Speed**, **Cutoff**, **Space**. |
| **Loopsy** (efecto) | Looper con hasta ocho capas, deshacer y envejecimiento de cinta. |
| **Neural Amp Modeler** (efecto) | Capturas de amplificadores de guitarra (mira [Neural Amp Modeler](#neural-amp-modeler)). |
| **HS Effects** (efectos) | Saturador, channel strip, compresor de bus y más (mira [HS Effects](#hs-effects)). |

- Una carpeta de plug-in que borras no vuelve, y una que ya habías puesto allí
  no se reemplaza. Una actualización de Perfect'OS trae versiones más nuevas.
- La licencia y el manual de cada plug-in están en su carpeta. Son obra de sus
  fabricantes: Perfect'OS no está hecho ni respaldado por ellos.

Para hacer scratch con **SLIP**:

1. Carga **SLIP** en una pista de plug-in. Al principio está vacío.
2. Toca un pad, pulsa la rueda, elige un archivo WAV y pulsa otra vez para
   cargarlo en ese pad.
   En el navegador, cada WAV suena cuando te detienes en él.
3. Pulsa **SHIFT** + pad 9 y gira la rueda hasta **Mod Wheel**: el fader lo
   conserva (**B2** lo soltaría). Si el fader está apagado, **B3** lo enciende.
   **SHIFT** + pad 9 cierra la página.
4. Mantén el pad y mueve el fader.

Perfect'OS también pone **GeneralUser GS** en `PerfectOS/Samples/Instruments`,
un SoundFont de S. Christian Collins con los 128 instrumentos y los kits de
batería de General MIDI. Ábrelo en el explorador como una carpeta y carga un
preset en una pista de keygroup.

## HS Effects

**HS Effects** son los efectos de estudio de
HenrySkillz D.S.B (Drums. Sample. Bass.), de Henry Skillz, con licencia MIT.
Incluyen HS Saturator, HS Channel Strip, HS Bus Compressor, HS Pump, HS Heat,
HS Para EQ, HS Crush, HS Bass Focus y HS Tube Strip.

Al arrancar, Perfect'OS copia `HS Effects.clap` en `PerfectOS/Plugins` en la
tarjeta, si todavía no está allí o si la copia que hay no tiene el mismo
tamaño (una más antigua). Encontrarás los efectos con los demás plug-ins de
efecto: en una cadena de efectos, en la familia **Plug-ins** del selector de
efectos.

Perfect'OS no está hecho ni respaldado por Henry Skillz. Mira
`THIRD_PARTY.md` en el código fuente para saber de dónde viene HS Effects.

## La pantalla propia de un plug-in

Algunos plug-ins dibujan su propia página en la MPC Sample. Perfect'OS conserva
**B1**–**B3** y no dibuja nada sobre los mandos del plug-in: el plug-in
muestra dónde está un potenciómetro hasta que llega a su valor. **K1**–**K3**
giran los tres parámetros que el plug-in nombra. Con Knob FX activado,
**K1**–**K3** siguen siendo los del plug-in en su página completa y vuelven a
ser los de Knob FX cuando sales de ella.

- **En una pista de plug-in**: en Stage, **B1** va a **PANEL** (su página),
  **PRESETS**, **EDIT** (las páginas de Perfect'OS con sus parámetros).
  **PANEL** es la primera: la pista se abre en la página propia del plug-in,
  con sus presets y todo, cuando eliges el plug-in y cuando vuelves a la
  pista. En su página, la rueda, su pulsación y **−** / **+** son del
  plug-in. Una página con una lista propia (una cadena de efectos dentro del
  plug-in) también puede recibir toques de **MUTE** y **ERASE**: **MUTE**
  apaga o enciende el elemento iluminado, **ERASE** lo quita, y **ERASE** se
  ilumina mientras puede. Mantenido junto con los pads, **MUTE** sigue
  silenciando pistas. Un plug-in también puede iluminar los pads por sí
  mismo, por ejemplo para mostrar qué pads contienen un sample; las
  funciones de pad propias de Perfect'OS (**MUTE** mantenido, Pad FX, los pads
  de **SHIFT**) se iluminan como siempre.

![PANEL: la página propia de un plug-in](../../images/screens/stagepluginpanel.png)

- **Como efecto**: en una cadena, el plug-in lo dibuja todo bajo las
  ranuras, sin recuadros. Pulsar la rueda abre su página completa; **B3** o
  **SHIFT** + pulsar la rueda vuelve atrás (en la página de un módulo de
  Schwung, solo **B3**). **SHIFT** + **B3**
  (**OPTIONS**) abre la ficha de la ranura, como en todos los efectos de una
  pista, submezcla, bus, bucle o del master.

![La tira propia de un plug-in de efecto](../../images/screens/rackpluginscreen.png)

![Pulsar la rueda: su página completa](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** apagado: las páginas propias de
  Perfect'OS para todos los plug-ins.

La página de un módulo de Schwung (sus menús, sus listas y hasta ocho mandos) se usa
con los controles de la MPC, en **PANEL**, en la página completa de un efecto y en la de
un MIDI FX:

| Control | Acción |
| --- | --- |
| Rueda | La página siguiente; en un menú o una lista, la fila siguiente |
| Pulsar la rueda | Abre lo que hay debajo: un menú, una lista, las secciones de la página |
| **B1** | **BACK** mientras un menú, una lista o las secciones están abiertos: sube un nivel. En lo más alto, **B1** conserva su propia función. |
| **K1**–**K3** | Tres de los mandos de la página. Las tarjetas bajo la página los nombran; las etiquetas muestran qué tres: 1–3, 4–6, 7–8. Un potenciómetro alcanza un valor antes de cambiarlo. En una lista, un potenciómetro la recorre. Sobre un archivo, un potenciómetro abre los archivos de su carpeta, y el que queda elegido se carga un segundo después de que el potenciómetro se detenga. |
| **−** / **+** | Los tres de antes o de después, en una página o en una página dibujada abierta al pulsar la rueda; después de los últimos, la página siguiente (antes de los primeros, la página anterior). En un menú o una lista, una fila. |
| **SHIFT** + rueda, pulsar la rueda, **K1**–**K3** | Las funciones **SHIFT** propias del módulo |

Un texto que pide la página, una búsqueda o el nombre de un preset, abre la pantalla de
nombres de Perfect'OS: **OK** da el nombre a la página, **CANCEL** la deja como estaba.
Un texto que la pantalla de nombres no puede contener entero (una letra con tilde, o más
de 31 caracteres) abre en su lugar el teclado propio del módulo, así que nunca se corta.
Guardar en My Presets todavía usa el teclado propio del módulo: la rueda elige una letra,
pulsarla la escribe, **B1** cancela.

Para fabricantes de plug-ins: [Pantallas de plug-ins](../../PLUGIN_SCREENS.md).

### Una pantalla instalada aparte del plug-in

Una pantalla complementaria da a un plug-in VST2 una página propia sin
cambiar el plug-in. Instala el zip de la pantalla como el de un plug-in: en
**Plug-ins** en **http://perfectos.local**, o copiado en
`PerfectOS/Plugins/`. Perfect'OS pone la carpeta de la pantalla en
`PerfectOS/Plugin Screens/` en la tarjeta. Un zip con el plug-in y su
pantalla instala los dos. También puedes copiar tú mismo las carpetas allí.

- Se muestra en **PANEL** como la pantalla propia de un plug-in, cuando el
  plug-in no tiene una propia.
- Perfect'OS comprueba que la pantalla es para ese plug-in y que cada
  parámetro que usa está donde espera. Cuando alguno no está, Perfect'OS
  muestra sus propias páginas y explica el motivo en
  `PerfectOS/Plugin Screens/problems.txt`.
- Una pantalla que deja de funcionar se cierra: vuelven las páginas de
  Perfect'OS con un aviso, y el plug-in sigue sonando.
- Borra la carpeta de la pantalla para volver a las páginas de Perfect'OS.
  Los proyectos nunca necesitan la pantalla.

Para fabricantes de pantallas: [Pantallas complementarias](../../PLUGIN_COMPANIONS.md).

## Módulos de Schwung

[Schwung](https://github.com/charlesvestal/schwung) es un sistema de módulos para Ableton
Move. Sus sintetizadores, efectos de audio y efectos MIDI suenan en Perfect'OS. Instálalos
en la propia MPC, desde **Get more** en el selector de plug-ins, o desde la pestaña **Get
more** de la página web, y luego elígelos como eliges un plug-in.

### Instalar un módulo

1. Conecta la MPC al ordenador con USB-C, y comparte internet del ordenador con la MPC
   (mira [Compartir internet del ordenador](#compartir-internet-del-ordenador)).
2. Abre **http://perfectos.local** y haz clic en **Más plug-ins** (Get more), y luego en **Schwung**. La
   pestaña lista el catálogo de Schwung.
3. Busca, o haz clic en **Synths**, **Audio FX**, **MIDI FX**, **Installed** o **Updates**
   para acortar la lista.
4. Haz clic en **Install**. Los módulos que necesita se instalan primero.

La MPC instala un módulo cada vez, en la tarjeta, y la pestaña muestra por dónde va.
Mientras tanto puedes cerrar la página, y seguir tocando: instalar, actualizar y quitar
módulos no detiene la canción. Los módulos solo se instalan mientras la tarjeta está en la
MPC, no mientras SD card access se la presta al ordenador.

- **Update** instala la versión más nueva de un módulo, **Update all** todas. Los archivos
  que añadiste a la carpeta de un módulo se quedan.
- **Remove** borra de la tarjeta la carpeta de un módulo, con los archivos que añadiste,
  cuando lo confirmas. Un módulo que necesita otro módulo instalado se queda: quita antes
  el otro. Un proyecto abierto con el módulo sigue tocándolo hasta que cierras el proyecto.
  Al abrirlo otra vez, el proyecto conserva la ranura del módulo, en silencio, con **NOT
  INSTALLED**: instala el módulo otra vez y vuelve a abrir el proyecto para recuperarlo con
  sus ajustes.
- **Check again** lee el catálogo otra vez. Sin internet, la pestaña muestra el último
  catálogo que leyó la MPC, y cuánto tiempo tiene.

Los módulos necesitan internet para encontrarse e instalarse, no para sonar. Un módulo que
usa internet, como Radio Garden, necesita internet del ordenador mientras suena.

**Install from a file**, bajo la lista, acepta el archivo comprimido de un módulo
(`.tar.gz` o `.tgz`) que descargaste en el ordenador: suéltalo sobre la página o haz clic
para elegirlo. La MPC no necesita internet para esto. Los módulos que necesita no vienen
con él: instálalos también.

### Instalar desde la MPC

La carpeta **Schwung** del selector de plug-ins termina con **Get more**, incluso antes de
instalar ningún módulo. Pulsa la rueda sobre él: la MPC lista los módulos de Schwung para la
ranura para la que abriste el selector. El instrumento de una pista lista sintetizadores,
una ranura de efecto efectos de audio, una ranura MIDI FX efectos MIDI. Los módulos ya
instalados también están en la lista y, al final, los que no pueden funcionar en esa ranura,
como los que solo funcionan en el Move.

- Gira la rueda para moverte por la lista. Púlsala para leer la descripción del módulo: qué
  hace, quién lo hizo, su versión y qué necesita (archivos tuyos, un Python propio y su
  tamaño, otro módulo que instala antes). Gira la rueda para leer más; púlsala otra vez para
  volver.
- **B3** (**INSTALL**) instala el módulo. Su fila muestra por dónde va (**Downloading 1.3 of
  3.4 MB**, y luego **Installing**). La canción sigue sonando. Mientras tanto instala otros:
  esperan su turno (**Queued**). También puedes salir de la lista; la cabecera dice
  **Installing** hasta que termina.
- Cuando un módulo está instalado, la misma tecla dice **LOAD**: carga el módulo en la ranura
  para la que abriste el selector. Nada se carga solo.
- **B3** dice **UPDATE** en un módulo que tiene una versión más nueva.
- **B2** (**REMOVE**) quita de la tarjeta un módulo instalado, cuando lo confirmas. Un módulo
  que necesita otro módulo instalado se queda: la MPC dice cuál, y quitas ese antes. Un
  proyecto que toca el módulo sigue como después de quitarlo en la página web.
- **B1** (**BACK**) vuelve al selector.

Un módulo que solo funciona en el Move, o que no funciona en la MPC, aparece atenuado y dice
por qué cuando lo abres. No tiene tecla para instalarlo.

Sin internet, la lista es el último catálogo que leyó la MPC, y dice cuánto tiempo tiene.
**INSTALL** dice entonces cómo se conecta la MPC: con el cable USB enchufado, y el ordenador
compartiendo su internet (más abajo). **TRY AGAIN** pregunta otra vez. Si todavía no se ha
leído ningún catálogo, la lista muestra los mismos pasos.

Sin tarjeta, **Get more** dice **Needs a card**: los módulos se guardan en la tarjeta.

### Compartir internet del ordenador

La MPC no tiene Wi-Fi: se conecta a internet a través del ordenador al que está unida por
USB-C. Activa compartir una sola vez. La pestaña **Get more** muestra estos pasos cuando la
MPC no tiene internet.

Comparte solo con la red USB de la MPC: no también con el Wi-Fi, y no como puente (bridge).
Cualquier dispositivo de la red con la que compartes podría llegar a la MPC.

**macOS**

1. Abre **System Settings** (Ajustes del Sistema), luego **General**, luego **Sharing**
   (Compartir).
2. Haz clic en la **i** junto a **Internet Sharing** (Compartir Internet).
3. En **Share your connection from** (Compartir conexión desde), elige cómo está conectado tu
   Mac, por ejemplo Wi-Fi.
4. En **To devices using** (los dispositivos con los que compartes), activa solo la red USB
   que apareció cuando enchufaste la MPC.
5. Haz clic en **Done**, y luego activa **Internet Sharing**.

**Windows**

1. Pulsa Windows+R, escribe `ncpa.cpl` y pulsa Intro.
2. Haz clic derecho en la conexión con la que tu ordenador está en línea, por ejemplo Wi-Fi, y
   elige **Properties** (Propiedades).
3. En la pestaña **Sharing** (Uso compartido), marca **Allow other network users to connect
   through this computer's Internet connection**, la casilla que permite a otros usuarios de
   la red conectarse con la conexión a Internet de este equipo. No uses **Bridge
   Connections**.
4. Si pide una **Home networking connection** (conexión de red doméstica), elige la red USB
   que apareció cuando enchufaste la MPC. Haz clic en **OK**.

**Linux**

1. Abre los ajustes de red y busca la conexión por cable que apareció cuando enchufaste la MPC
   (`nm-connection-editor` la muestra en la mayoría de los escritorios).
2. En sus ajustes **IPv4**, pon el método en **Shared to other computers** (compartida con
   otros equipos) y guarda.
3. Apaga esa conexión y vuelve a encenderla, o desenchufa el cable y vuelve a enchufarlo.

La MPC encuentra internet en un minuto más o menos. **Try again** en la pestaña pregunta al
instante.

- La dirección de tu ordenador en el cable cambia cuando empiezas o dejas de compartir.
  **http://perfectos.local** se abre en los dos casos, hasta un minuto más o menos después del
  cambio. Mientras un Mac comparte, **http://192.168.155.1** no se abre.
- Un Mac puede quedarse sin dirección en el cable cuando dejas de compartir. Entonces
  Perfect'OS apaga y enciende una vez la red USB de la MPC, en medio minuto más o menos, como
  si desenchufaras el cable. Si perfectos.local sigue sin abrirse, mira
  [Solución de problemas](exit-and-troubleshooting.md#solución-de-problemas).
- Mientras tu ordenador comparte, la página web responde solo a ese ordenador. Compartir
  archivos, y Screen Mirror por la red mientras está activado, responden a cualquier
  dispositivo de la red con la que comparte tu ordenador. Un dispositivo preparado para copiar
  las direcciones de tu ordenador aún podría llegar a la página.

### Tocar un módulo

Los módulos instalados están en la carpeta **Schwung** del selector de plug-ins, en lo más
alto de **PLUGINS**: **Synths**, **Audio FX** y **MIDI FX**, cada una mientras haya instalado
uno de su tipo. Sus filas dicen **SCHWUNG**.

- Un sintetizador es el instrumento de una pista: elígelo como cualquier
  [plug-in de instrumento](#plug-ins-de-instrumento).
- Un efecto de audio va en una cadena de efectos: abre **Plug-ins** en el selector de
  efectos, y luego **Schwung** (mira [Plug-ins de efecto](#plug-ins-de-efecto)).
- Un efecto MIDI va en los MIDI FX de una pista: la lista de MIDI FX tiene todos los
  instalados (mira [Plug-ins MIDI FX](#plug-ins-midi-fx)). En el selector de plug-ins aparece
  atenuado, con **MIDI FX only**.

Los módulos dibujan sus propias páginas, que se usan con los controles de la MPC (mira
[La pantalla propia de un plug-in](#la-pantalla-propia-de-un-plug-in)). El proyecto conserva
los ajustes de cada módulo. Como en cualquier plug-in, deshacer y Motion no cubren los mandos
de un módulo. Los sintetizadores y los efectos de audio funcionan a 44,1 kHz: a 48 o 96 kHz
Perfect'OS los convierte, como hace con los plug-ins de Open MPC. Los efectos MIDI funcionan a
la frecuencia de Perfect'OS.

Un módulo que escucha la entrada, como Belt-In o Smack-In, oye la fuente que elegiste en Record
(**Mic**, **Rear** o **USB**, izquierda o derecha) con la ganancia fijada ahí (mira
[Kits y sampleo](kits-and-sampling.md)). Solo lo hace mientras Settings > AUDIO > **Sample
rate** está en 44.1 kHz: a 48 o 96 kHz oye silencio. Con **Resample** o una pista como fuente
también oye silencio, y los efectos de la entrada no están en lo que oye.

Los sintetizadores grandes hechos para el Move, como Helm, Vial y Surge XT, pueden usar casi
toda la potencia de la MPC: si el sonido se corta, toca menos notas o
[congela la pista](tracks.md#congelar-una-pista).

### Webstream

Webstream busca en YouTube, SoundCloud, archive.org y Freesound, rebusca discos en Discogs, y
toca lo que encuentra. Necesita Python para cada búsqueda y cada reproducción, y la MPC no lo
tiene, así que Webstream viene con un Python propio: al instalarlo se instala también ese
Python, en su carpeta de la tarjeta. Sus **Details** dicen qué viene con él: unos 26 MB más de
descarga, y unos 41 MB en la tarjeta. Actualizar Webstream vuelve a descargar ese Python;
quitar Webstream lo quita. Perfect'OS lo prepara una vez, mientras instala, así que la
instalación tarda un poco más que la descarga. Prepararlo usa durante un momento unos 160 MB de
la memoria de la MPC, además de los 300 MB que Perfect'OS mantiene libres; si no los hay, la
instalación se detiene con **Not enough memory to prepare its Python**: prueba otra vez con
menos módulos y plug-ins cargados.

Un Webstream instalado por un Perfect'OS anterior, o copiado a la tarjeta, no tiene Python: se
carga, pero no puede buscar ni tocar. Su fila lo dice: haz clic en **Install again**.

Webstream necesita internet del ordenador (mira
[Compartir internet del ordenador](#compartir-internet-del-ordenador)) mientras busca y toca:
se conecta a los sitios en los que busca y, mientras se instala, a GitHub, de donde viene su
Python. Aunque lo instales desde un archivo, descarga su Python, así que comparte internet
antes.

Dos de sus fuentes necesitan una clave tuya, gratuita, escrita en los ajustes del módulo: en la
pestaña **Get more**, en **Schwung**, haz clic en **Details** en la fila de Webstream y
escríbela en **Settings**, y luego haz clic en **Save**. Perfect'OS la guarda en la tarjeta, en
la carpeta `secrets` de Webstream, y no la vuelve a mostrar; **Clear** la borra. Actualizar
Webstream la conserva. Webstream la lee al arrancar, así que una clave que guardas se usa desde
la próxima vez que se carga Webstream.

- **Crate Dig** necesita un token de Discogs: sin él, Discogs rechaza sus búsquedas. La ayuda de
  Webstream dice que es opcional, pero en la MPC no lo es. Crea uno en discogs.com, con la
  sesión iniciada: **Settings**, **Developers**, **Generate new token**. Escríbelo en **Discogs
  Token**.
- **Freesound** necesita una clave de API. Pídela, con la sesión iniciada en freesound.org, en
  freesound.org/apiv2/apply, y luego escríbela en **FreeSound API Key**.

YouTube, SoundCloud y archive.org no necesitan clave.

Webstream es grande: al cargarse, sus programas (ffmpeg, su Python y los demás) se copian en la
memoria de la MPC, unos 390 MB. Si muestra **Not enough memory for it**, mira
[Cuando un módulo no se carga](#cuando-un-módulo-no-se-carga).

### Dónde guardan los módulos sus archivos

Los módulos, y todo lo que guardan, están en la tarjeta en `PerfectOS/Schwung`, nunca en el
almacenamiento interno de la MPC. Sin tarjeta, no se instala nada.

| Carpeta | Contenido |
| --- | --- |
| `PerfectOS/Schwung/modules/` | Los módulos, una carpeta cada uno, en `sound_generators`, `audio_fx` y `midi_fx` |
| `PerfectOS/Schwung/presets/` | Lo que guardas en **My Presets** de un módulo, una carpeta por módulo |
| `PerfectOS/Schwung/UserData/` | Lo que los módulos guardan junto a Schwung en el Move, como `UserLibrary` |
| `PerfectOS/Schwung/` | Ajustes y datos que guardan los módulos, en `config`, `cache` y otras carpetas |

Un módulo que necesita archivos tuyos (bancos de sonidos, copias de ROM, samples) lo dice en su
fila de la pestaña, con la carpeta en la que van: su propia carpeta,
`PerfectOS/Schwung/modules/<kind>/<module>/`. Cuando está instalado, **Open the folder in Files**
abre esa carpeta en la pestaña **Archivos**. Copia los archivos ahí, o con SD card access o
compartir archivos. Los módulos que leen la User Library del Move la encuentran en
`PerfectOS/Schwung/UserData/UserLibrary`.

### Lo que no va en la MPC

- **Move only**: los módulos de tipo tool y overtake toman el control de los pads, los pasos y la
  pantalla del Move. La pestaña los lista al final, en **Move only**, y no los instala.
- **Can't run here**: algunos módulos muestran esto en su fila, con el motivo, por ejemplo uno que
  cuelga Perfect'OS, que necesita una parte del Move que la MPC no tiene, o que necesita un
  Schwung más nuevo que el que lleva Perfect'OS. La pestaña no los instala. Structor, StreamRTSP
  y AirPlay están entre ellos. La MPC no tiene Avahi, que AirPlay necesita.

### Cuando un módulo no se carga

El selector muestra atenuado un módulo que no se puede cargar, con el motivo. Un módulo que no se
abre muestra **WON'T OPEN** en su página, con el motivo. Una ranura cuyo módulo ya no está en la
tarjeta muestra **NOT INSTALLED**, en la página FX, en la página MIDI FX y en la página propia del
módulo. **WON'T OPEN** es para un módulo que está pero no se abre.

- **NOT INSTALLED**: la carpeta del módulo no está en la tarjeta, por ejemplo porque se quitó, o
  porque la tarjeta es otra. Devuélvela a su sitio, o instálalo otra vez (mira
  [Instalar un módulo](#instalar-un-módulo)), y luego vuelve a cargar el proyecto. Mientras
  tanto, la ranura conserva sus ajustes.

- **Not enough memory for it**: un módulo se copia en la memoria de la MPC al cargarse, y
  Perfect'OS mantiene 300 MB libres. La mayoría de los módulos son pequeños; Radio Garden ocupa
  unos 133 MB, Webstream unos 390 MB. Quita los módulos o plug-ins que el proyecto no necesita (un
  módulo cargado en dos pistas se copia una sola vez), y luego elígelo otra vez.
- **Needs Schwung's v2 API**: el módulo está hecho para un Schwung más antiguo. Busca una versión
  más nueva del módulo.
- **No dsp library**: a la carpeta del módulo le falta el código que hace su sonido. Instálalo
  otra vez.

## Neural Amp Modeler

El simulador de amplificador propio de Perfect'OS es el efecto **Amp sim** de
la familia Dirt. Para capturas de amplificadores y pedales, el plug-in
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler)
viene con Perfect'OS. Toca archivos `.nam` con una IR de pantalla, y viene
sin capturas. Pon los archivos que toca en
`PerfectOS/Plugin Data/Neural Amp Modeler`:

- `Models`: capturas `.nam`, en carpetas si quieres.
- `IRs`: respuestas de impulso de pantallas (`.wav`).

Perfect'OS crea las dos carpetas la primera vez que se abre el plug-in. Los
archivos que añadas después aparecen la próxima vez que se abra.

Cárgalo como plug-in de efecto en la cadena de una pista. Su primera fila es
**Model**, **Cab** y **Output**; gira **K1** o **K2** para elegir un archivo.
La segunda fila es **Bass**, **Middle** y **Treble**. **Slim** fija el
tamaño al que toca una captura A2: 0 (lite) funciona con aproximadamente una
sexta parte de un bloque en la MPC, y el completo cuesta unas cuatro veces
eso. Perfect'OS lo deja como lo ajustaste. Una IR de pantalla de más de 8192
muestras se corta ahí.

El plug-in TONE3000 toca sus capturas de amplificador al tamaño que indica su
preset o el proyecto guardado, lite o completo. El completo gasta unas tres
veces el procesador del lite y puede crepitar. TONE3000 lee sus presets de
`.config/TONE3000/Presets` en `PerfectOS/Plugin Data`.

## Plugin Data

Los plug-ins guardan sus ajustes y presets en `PerfectOS/Plugin Data` en la
tarjeta, organizada como una carpeta personal de Linux. La mayoría usa allí
una carpeta oculta `.config`. En un Mac, pulsa Cmd-Shift-. en el Finder para
mostrarla.

## Latencia y frecuencia de muestreo

Perfect'OS compensa la latencia de los plug-ins: las pistas, los buses y la
salida MIDI secuenciada se retrasan para alinearse con el camino más lento. El
MIDI que tocas sale al instante. La página **AUDIO** de Settings muestra la
compensación (**PDC**). Los plug-ins de Open MPC funcionan a 44,1 kHz. A 48 o
96 kHz, Perfect'OS convierte su audio, así que suenan afinados con cualquier
frecuencia. Como MIDI FX funcionan a la frecuencia propia de Perfect'OS (mira
[Plug-ins MIDI FX](#plug-ins-midi-fx)).

---

Previous: [Kits y sampleo](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Pistas de instrumento y MIDI](instrument-and-midi-tracks.md)
