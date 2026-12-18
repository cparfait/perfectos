# Plug-ins

Previous: [Kits y sampleo](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [Pistas de instrumento y MIDI](instrument-and-midi-tracks.md)

Perfect'OS aloja plug-ins VST3, LV2, CLAP y VST2, tanto instrumentos como
efectos. Los plug-ins CLAP y los VST2 de 64 bits también pueden ser
[MIDI FX](#plug-ins-midi-fx).

## Qué funciona

Pon los plug-ins en `PerfectOS/Plugins` en la tarjeta (la carpeta `Plugins`
dentro de la carpeta `PerfectOS` del nivel superior), en las subcarpetas que
quieras. Las versiones anteriores leían una carpeta `Plugins` en el nivel
superior de la tarjeta: mueve su contenido a `PerfectOS/Plugins`. Los
proyectos guardados con una versión anterior encuentran allí sus plug-ins.

El selector de plug-ins se abre en `PerfectOS/Plugins` (la cabecera dice
**PLUGINS**), y después en la carpeta y la fila en las que lo dejaste. Pulsa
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

## Plug-ins de instrumento

1. Selecciona una pista vacía con **PAD BANK** + pad. Stage muestra los tipos
   de pista. Un proyecto nuevo se abre en la pista 1 con los tipos de pista.
2. Gira la rueda hasta **Plugin** y púlsala. Se abre el selector de plug-ins.
3. Gira la rueda hasta un plug-in y púlsala para cargarlo.

![El selector de plug-ins](../../images/screens/plugins.png)

El selector etiqueta cada plug-in con su formato (VST3, LV2, CLAP, VST2,
ARMV7) y muestra un teclado para los instrumentos o faders para los efectos.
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

![La ficha de un plug-in de efecto](../../images/screens/rackpluginsheet.png)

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
  **SHIFT** + pulsar la rueda vuelve atrás. **SHIFT** + **B3**
  (**OPTIONS**) abre la ficha de la ranura, como en todos los efectos de una
  pista, submezcla, bus, bucle o del master.

![La tira propia de un plug-in de efecto](../../images/screens/rackpluginscreen.png)

![Pulsar la rueda: su página completa](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** apagado: las páginas propias de
  Perfect'OS para todos los plug-ins.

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
