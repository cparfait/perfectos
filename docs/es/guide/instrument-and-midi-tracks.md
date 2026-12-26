# Pistas de instrumento y MIDI

Previous: [Plug-ins](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Pistas de audio](audio-tracks.md)

## Stage en una pista de plug-in

| Tecla | Páginas |
| --- | --- |
| **B1** | **PANEL** (un plug-in que dibuja su propia pantalla), **PRESETS** (o **PLUG-IN**), **EDIT** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

Mantén **SHIFT** en una página de **B1** para ver las teclas propias del
plug-in:

| Tecla | Con **SHIFT** |
| --- | --- |
| **B1** | **PLUG-INS**: el selector de plug-ins |
| **B2** | **PRESETS**: la lista completa de presets |
| **B3** | **TRANSPORT**: si el plug-in oye Play y Stop |

**PRESETS**: los presets del plug-in. El nombre del que suena se ve grande,
con el anterior y el siguiente en las esquinas. Gira la rueda para cargar el
siguiente; se carga cuando dejas de girar. Pulsa la rueda para ver la lista
completa. Un plug-in sin presets muestra **PLUG-IN** en su lugar: su nombre,
su formato y cuánto usa de cada bloque de audio.

**K1**–**K3** son los mismos tres mandos en todos los plug-ins, y actúan
sobre lo que el plug-in toca:

- **K1** (**FILTER**): a la izquierda del centro, un filtro paso bajo; a la
  derecha, un paso alto; en el centro, apagado.
- **K2** (**ECHO**): cuánto va a un eco de corchea con puntillo al tempo.
- **K3** (**SPACE**): cuánto va a una reverb.

Las repeticiones del eco y la cola de la reverb siguen sonando cuando
devuelves su mando a cero. Los mandos se guardan con la pista y se graban
como Motion. **ERASE** + mando vuelve a apagar uno.

![PRESETS](../../images/screens/stagepluginpresets.png)

**PANEL**: la página propia del plug-in, cuando dibuja una (mira
[La pantalla propia de un plug-in](plug-ins.md#la-pantalla-propia-de-un-plug-in)). Es la
primera página de **B1**; un plug-in sin ella empieza en **PRESETS**.

**EDIT**: todos los parámetros del plug-in. Gira la rueda o pulsa
**−** / **+** para moverte entre ellos. Al elegir un plug-in se abre esta
página, o **PANEL** cuando el plug-in ya está abierto y dibuja su propia
pantalla.

El nivel, la panorámica y los envíos de la pista están en el
[mezclador](mixer-and-effects.md#el-mezclador).

**ARP**: **K1** modo (Up, Down, Up-down, Random, Order), **K2** velocidad
(de 1/4 a 1/64T), **K3** octavas (1–4). **SHIFT** + **K1** gate, **SHIFT** +
**K2** enciende o apaga el arpegiador, **SHIFT** + **K3** hold. El
arpegiador es independiente de **NOTE REPEAT**: Note Repeat toca todos los
pads que mantienes pulsados juntos en cada paso. La luz de la tecla de la
página está encendida mientras el arpegiador está activo.

![ARP](../../images/screens/stagearp.png)

**CHORD**: un pad toca un acorde de la escala. **K1** tipo (Triad, Dia 7,
Sus2, Sus4, Power, Dia 9), **K2** disposición (Close, Open, Drop 2, Spread),
**K3** inversión. **SHIFT** + **K1** enciende o apaga los acordes. **SHIFT**
+ **K3** hold. La luz de la tecla de la página está encendida mientras los
acordes están activos.

![CHORD](../../images/screens/stagechord.png)

### MIDI FX

**MIDI FX** es la última página de **B2** en una pista de plug-in, de
keygroup o MIDI. Contiene una cadena de hasta cuatro efectos que cambian las
notas de la pista antes de que lleguen a su sonido o a su salida MIDI. Las
notas pasan por los efectos de izquierda a derecha, después de **CHORD**,
**ARP** y **NOTE REPEAT**. Los clips, los pads y la entrada MIDI suenan
todos a través de la cadena. Un kit también tiene la página, con algunas
diferencias (mira [MIDI FX en los kits](#midi-fx-en-los-kits)).

Un efecto es uno de los cuatro integrados de abajo o un plug-in (mira
[Plug-ins MIDI FX](plug-ins.md#plug-ins-midi-fx)).

La luz de la tecla de la página está encendida mientras un efecto de la
cadena está activo.

1. Pulsa **B2** hasta que aparezca **MIDI FX**.
2. Pulsa la rueda sobre el **+**.
3. Gira la rueda hasta un efecto y pulsa **B3** (**ADD**) o pulsa la rueda.
   **Plug-ins** abre la lista de plug-ins MIDI FX. **B1** (**BACK**) cierra
   la lista.
4. Ajusta el efecto con **K1**–**K3**.

| Control | Acción |
| --- | --- |
| **K1**–**K3** | Los valores del efecto. **SHIFT**: su segunda fila. |
| **ERASE** + mando | El valor vuelve a su valor por defecto |
| **−** / **+** | El efecto anterior o el siguiente, y el **+** |
| Pulsar la rueda | La página completa del efecto. Púlsala otra vez o pulsa **B2** para cerrarla. |
| **SHIFT** + pulsar la rueda | La ficha del efecto: **CHANGE**, **BYPASS**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE**. Un plug-in tiene además **TRANSPORT**, y **PRESETS** si tiene alguno. |
| **MUTE** toque | Efecto apagado o encendido |
| **ERASE** toque | Quitar el efecto |
| **SHIFT** + **ERASE** | Copiar el efecto, colocado después de sí mismo |

| Efecto | K1 | K2 | K3 | Con **SHIFT** |
| --- | --- | --- | --- | --- |
| **STRUM** | **TIME**: 0–120 ms entre notas | **DIR**: Up, Down o Alternate | **TILT**: cambio de velocity de la primera nota a la última, de −100 a 100 % | Ninguno |
| **ECHO** | **TIME**: de 1/32 a 1/1, con tresillos y puntillos | **REPEATS**: 1–8 | **DECAY**: velocity que se pierde en cada repetición, 0–100 % | **K1** **PITCH**: de −12 a +12 semitonos en cada repetición. **K2** **GATE**: la repetición más larga, 10–100 % de **TIME** |
| **SCALE** | **MODE**: Steps, Convert, Nearest, Up, Down o Drop | **KEY**: Project o de C a B | **SCALE**: Project o una escala | **K1** **MOVE**: de −14 a +14 grados a lo largo de la escala, después de **MODE**. **K2** **HOME**: la tecla que toca la fundamental en **Steps** |
| **RANDOM** | **VELOCITY**: el mayor cambio hacia arriba o abajo, 0–100 % | **CHANCE**: cuántas veces suena una nota, 0–100 % | **OCTAVE**: cuántas veces una nota cambia de octava, 0–100 % | **K1** **RANGE**: lo máximo que se mueve, de 1 a 3 octavas hacia arriba o abajo |

**STRUM** toca las notas de un acorde una tras otra, por orden de altura. La
primera nota no se retrasa. Una nota que llega hasta 30 ms después de la
primera se une al acorde. Con **DIR** en **Alternate**, la dirección cambia
con cada acorde. Una sola nota cuenta como un acorde, así que también
cambia la dirección.

![STRUM](../../images/screens/stagemidifxstrum.png)

**ECHO** repite cada nota al tempo. Cada repetición dura lo mismo que la
nota, hasta **GATE**. La imagen es su página completa.

![La página completa de ECHO](../../images/screens/stagemidifxechopage.png)

**SCALE** toca la pista en otra tonalidad y otra escala. **KEY** y **SCALE**
fijan la que oyes. **Project** es la tonalidad y la escala fijadas en
[Keys](#keys). La imagen muestra qué tecla toca qué nota.

- **Steps**: cada tecla toca la siguiente nota de la escala, también las
  teclas negras. Úsalo cuando los pads o el teclado tocan las doce notas.
  Doce teclas cubren más de una octava: con una escala de siete notas, una
  octava en las teclas son una octava y cinco notas de la escala. **HOME**
  es la tecla que toca la fundamental. Las teclas lejos de **HOME** quedan
  mudas, porque sus notas se saldrían del rango de MIDI. En un **SCALE**
  nuevo, el pad 1 toca la fundamental. Después de cambiar la octava de la
  pista con **−** / **+** o su transposición, ajusta **HOME** o **MOVE** de
  nuevo.
- **Convert**: para pads y clips que ya están en la tonalidad y la escala del
  proyecto. Cada nota pasa al mismo grado de la nueva tonalidad y escala: una
  melodía en Do mayor suena en Do menor. Lee las notas en la tonalidad del
  proyecto, así que deja la transposición de la pista en 0. Dos teclas
  pueden tocar la misma nota cuando una no está en la escala del proyecto, o
  cuando las dos escalas no tienen el mismo número de notas.
- **Nearest**, **Up** y **Down** mueven solo las notas que no están en la
  escala, hasta una que sí lo está. Entonces dos teclas pueden tocar la misma
  nota. **Nearest** baja cuando dos están igual de cerca. **Drop** deja la
  nota fuera.

**MOVE** desplaza el resultado a lo largo de la escala: +2 es una tercera
hacia arriba en una escala de siete notas. Un **SCALE** nuevo empieza en
**Steps** si la escala del proyecto es Chromatic, y en **Convert** si no. En
la disposición Drums, **SCALE** no hace nada, y por sí solo no enciende la
luz de la tecla de la página.

![SCALE en Steps](../../images/screens/stagemidifxscale.png)

![SCALE en Convert](../../images/screens/stagemidifxconvert.png)

**RANDOM** cambia cada nota de un acorde por separado.

![RANDOM](../../images/screens/stagemidifxrandom.png)

- Los MIDI FX nunca cambian un clip. Con los efectos apagados o quitados, la
  pista toca las notas del clip tal cual.
- **SEQ RECORD** escribe las notas antes de los MIDI FX, junto con las de
  **ARP** y **NOTE REPEAT**.
- Las exportaciones de archivo MIDI, Live Set y MPC escriben las notas sin
  MIDI FX. Las impresiones de una pista de plug-in en una exportación Live
  Set o MPC llevan el sonido con los MIDI FX.
- Una pista congelada lleva el sonido con los MIDI FX. Cambiar la cadena
  pregunta antes **Unfreeze track N?** (mira
  [Congelar una pista](tracks.md#congelar-una-pista)).
- En una pista con MIDI FX, una nota que tocas a mano sale por MIDI hasta
  3 ms más tarde.
- Mientras un efecto está activo, **STOP** también termina una nota que
  mantienes a mano; en un kit, un pad en modo Note On.

### MIDI FX en los kits

La página **MIDI FX** de un kit es la quinta de **B2**, después de **CLOUD**.
En Basic va justo después de **PLAY**. Sus efectos son los de todo el kit, no
los de un pad. En esta página **−** / **+** te mueven entre los efectos y no
cambian el banco.

![STRUM en un kit, con un plug-in después](../../images/screens/stagekitmidifx.png)

- Los pads de A01 a F12 pasan por los efectos. Los pads de F13 a H16 suenan
  sin pasar por ellos, sin cambios.
- **STRUM** toca los pads golpeados a la vez uno tras otro, en el orden de los
  pads: **DIR** en **Up** empieza por el pad más bajo, **Down** por el más
  alto, y **Alternate** cambia de dirección cada vez.
- **ECHO** no tiene **PITCH**, **RANDOM** no tiene **OCTAVE** ni **RANGE**, y
  **SCALE** no está en la lista. En un kit, otra nota es otro pad.
- Un golpe conserva su afinación, su filtro y su slice, y el sonido que tenga
  su paso. Las repeticiones de **ECHO** también los tienen.
- Un pad One Shot que hace bucle se detiene en su siguiente golpe, así que
  cada repetición de **ECHO** lo apaga o lo enciende.
- Un plug-in toca los pads de A01 a F12 con las notas 36 a 127: 36 es A01, 52
  es B01. Sus propias notas tocan los pads tal como están configurados. Un
  golpe que reenvía con la misma nota y al mismo tiempo conserva su
  afinación, su filtro, su slice y el sonido de su paso; uno que retrasa toca
  el pad tal como está configurado.
- Las notas propias de un plug-in están en la mezcla final de la canción y en
  los stems. No están en las exportaciones de archivo MIDI, Live Set y MPC.
- Una pista que pasa a ser un kit pierde sus MIDI FX, por ejemplo una pista de
  keygroup en la que cargas un kit de MPC.

![RANDOM en un kit](../../images/screens/stagekitmidifxrandom.png)

Límites mientras los MIDI FX de un kit están activos:

- Cuando dos pads del mismo grupo de mute suenan en el mismo paso y uno de
  ellos pasa de F12, oyes el que llega hasta F12.
- Mientras un plug-in de la cadena está activo y envía notas, un pad en modo
  Note On mantiene una sola altura a la vez. En **16 LEVELS**, una segunda
  altura termina la primera.
- Un plug-in que no termina una nota deja sonando un pad en modo Note On.
  Pulsa **STOP**, silencia la pista o pon el plug-in en bypass para
  terminarla.
- Mientras un plug-in con latencia está activo, los pads de F13 a H16 suenan
  antes que el resto.

### FX

**FX**: la cadena de efectos de la pista. **K1**–**K3** ajustan el efecto a la
vista; mantén **SHIFT** para ver su segunda fila. **−** / **+** pasan al efecto
anterior o al siguiente y al **+**. Pulsa la rueda sobre un efecto para
editarlo en la página de cadena de la pista (todas las filas, y la pantalla
propia de un plug-in); **SAMPLE** vuelve a Stage. Púlsala sobre el **+** para
abrir el selector de efectos: cuando añades un efecto, o pulsas **B1**
(**BACK**), vuelves a Stage. Toca **MUTE** para apagar o encender el efecto y
**ERASE** para quitarlo; **SHIFT** + **ERASE** lo copia. Son las teclas FX
del mezclador (mira [FX](mixer-and-effects.md#fx)).

## Pistas de keygroup

Una pista de keygroup toca un instrumento a lo largo de sus pads y teclas: un
SFZ, un programa keygroup de MPC, un EXS, un preset de DecentSampler, un
preset de SoundFont o un solo sample. Sus pads tocan notas, como en una pista
de plug-in.

Para crear una: selecciona una pista vacía, gira hasta **Keygroup** y pulsa la
rueda. Elige el instrumento o el sample en el explorador. **SAMPLE SELECT** en
la pista abre el explorador otra vez para cambiarlo. **B2** (**PREVIEW**) toca
cada sample, programa o instrumento al llegar a él, como en un kit. El fader
ajusta el volumen de la escucha previa. Perfect'OS conserva ambos al
reiniciar.

| Tecla | Páginas |
| --- | --- |
| **B1** | **TRIM** (**ZONES** en un instrumento), **TUNE**, **AMP ENV**, **FILTER**, **FILT ENV** |
| **B2** | **PLAY**, **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **FX** |

![ZONES en una pista de keygroup](../../images/screens/keygroupzones.png)

**TUNE** mueve todas las notas. **AMP ENV** y **FILT ENV** tienen la fila
**SHIFT** de un pad de kit: **SHIFT** + **K1** sustain, **SHIFT** + **K2**
decay desde el principio o desde el final, **SHIFT** + **K3** el release (el
decay en modo Note On).

El fader empieza en el volumen del sonido y puede recibir pitch bend. La
rueda de pitch y el pedal de sustain de un teclado MIDI también lo tocan.

En una exportación a MPC 3, una pista de keygroup es una pista de keygroup de
MPC, y las pistas de keygroup de un proyecto de MPC 3 se abren como pistas de
keygroup.

### La nota de un solo sample

Cuando se carga o se graba un sample, Perfect'OS busca la nota que contiene:
una nota de bajo, una nota cantada, una nota de sintetizador o la fundamental
de un acorde corto. Una pista de keygroup con ese único sample lo toca con su
propia afinación en la tecla de esa nota, entre G3 y F#4. Los pads y un
teclado MIDI tocan entonces las notas que indican sus nombres.

1. Crea una pista de keygroup y carga una nota de bajo tocada en E.
2. Toca E4 en los pads o en un teclado MIDI. El sample suena tal como se
   grabó.
3. Toca D4. El sample suena un tono más grave.

- Una percusión, una frase, un ruido o una afinación que se desliza no tienen
  nota. Suenan con su propia afinación en C4 (nota 60).
- Un instrumento (SFZ, programa, EXS, DecentSampler, SoundFont) conserva las
  notas fijadas en su archivo.
- Los samples de proyectos guardados con versiones anteriores suenan en C4,
  como antes.
- **TUNE** mueve el sample a partir de ahí.
- Una exportación a MPC 3 toca el sample desde la misma nota.

### Auto sample de un plug-in

Auto sample toca una pista de plug-in tecla a tecla y graba cada nota. El
resultado es un programa keygroup de MPC en una pista de keygroup nueva, que
casi no gasta CPU y se abre en MPC One, Live, Key, X, Force y MPC Beats.

1. Selecciona la pista de plug-in y ajusta el sonido que quieres.
2. Pulsa **SHIFT** + **Pad 11** (Resample). **SHIFT** + **Pad 11** otra vez
   cierra la ficha.
3. Espera a la comprobación (**CHECKING**, unos segundos). Toca unas cuantas
   notas y averigua qué es el plug-in. Mientras el plug-in aún se está
   abriendo, la ficha muestra **OPENING** y empieza la comprobación cuando
   está listo; **WAITING** significa que hay una impresión en curso.
4. Ajusta los recuadros. **B2** (o la rueda) muestra la fila siguiente.
5. Pulsa **B3 SAMPLE** (o pulsa la rueda). Para poner cada nota en un pad de
   un kit en su lugar, mantén **SHIFT**: **B3** dice **TO PADS** (mira
   [Auto sample sobre pads](#auto-sample-sobre-pads)).

| Fila | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **KEYS** | **LOW**: la nota más grave | **HIGH**: la nota más aguda | **STEP**: semitonos entre notas, 1–24 |
| **NOTE** | **LAYERS**: capas de velocity, Auto o 1–8 | **HOLD**: cuánto se mantiene cada tecla (hasta 20 s), o Auto | **TAIL**: el release más largo medido |
| **SOUND** | **TAP**: Pre FX o Post FX | **LOOP**: Auto, On u Off | **LEVEL**: como se tocó, o el más fuerte a −1 dB |

![La ficha AUTO SAMPLE](../../images/screens/autosample.png)

Bajo las teclas, la ficha muestra cuántos samples hace, las teclas, cuánto
tarda más o menos el muestreo (**TIME**, una vez que la comprobación ha
tocado el plug-in) y lo máximo que ocupa en la tarjeta (**CARD**).

Los pads tocan el plug-in para que pruebes antes el sonido; **−** / **+**
mueven su octava. Mientras se hace el muestreo, las marcas sobre las teclas
se encienden a medida que cada nota termina, y la nota que se está grabando
se dibuja mientras suena: la parte mantenida y luego el release.
**B1 CANCEL** lo detiene y borra lo que se hizo.

Cuando termina, el programa está en **PerfectOS/Samples/Keygroups/<name>/**:

- **<name>.xty**: el archivo de pista para MPC 3. El explorador de Perfect'OS
  muestra este.
- **<name>_[TrackData]**: los samples, y **<name>.xpm**, el programa para una
  MPC con la versión 2 y para MPC Beats. Para usarlo allí, copia la carpeta
  **<name>** entera y carga el .xpm desde dentro de **<name>_[TrackData]**.
  Un .xpm admite 4 capas de velocity por keygroup. Con más, cada una de sus 4
  toca las velocities de dos (8 capas: las capas 2, 4, 6 y 8). El .xty y la
  pista de keygroup de Perfect'OS las tienen todas.

La primera pista vacía pasa a ser una pista de keygroup con los clips, los
clips de Song, la mezcla y el pitch bend de la pista de plug-in. Con **TAP** en
Pre FX, también recibe los efectos de la pista de plug-in (no los efectos que
son plug-ins); en Post FX los efectos están en los samples. La pista de
plug-in queda como estaba. **SHIFT** + **−** deshace la pista nueva; los
archivos se quedan en la tarjeta.

La comprobación ajusta estas cosas por ti; el chip de la ficha muestra el
tipo:

| Detectado | Qué hace Auto sample |
| --- | --- |
| **KEYS** | Muestrea cada **STEP** teclas, como lo ajustaste. |
| **MONO** | El programa toca una nota a la vez y hace glide como el plug-in (**GLIDE** muestra el tiempo). **Mono, legato**: una tecla pulsada mientras otra está mantenida continúa la nota. **Mono, retrigger**: vuelve a empezar la nota. |
| **SPLIT** | El plug-in tiene dos sonidos lado a lado en el teclado (un bajo bajo un lead). Una línea sobre las teclas muestra dónde empieza el de arriba. Cada lado se comprueba por separado y tiene su propio modo mono o poli, su hold, sus bucles, su release y su respuesta de velocity. |
| **DRUMS** | Muestrea cada tecla que produce un sonido, un sample por tecla. **STEP** no se usa. Cada percusión suena entera por corto que sea el toque. |
| **VELOCITY** | Cuántas capas de velocity necesita el sonido: **Tone, 5 layers** cuando su timbre cambia con la velocity, **Accent at 101** cuando da un salto (ahí empieza una capa), **Level only** cuando solo cambia su nivel (una capa: el Velocity del keygroup lo sigue). **LAYERS** en Auto toma tantas como hagan falta, hasta 8. |
| **TAKES ×3** | Cada tecla se graba tres veces y el programa las toca por turnos. |
| **LOOPS** | El sonido sigue sonando mientras se mantiene una tecla, así que cada nota hace bucle y suena todo el tiempo que mantengas el pad. Con **LOOP** en Auto esto sigue la comprobación; ponlo en On u Off para decidir tú. |
| **HOLD Auto** | Un sonido estable se mantiene 2 s. Un sonido que se mueve mientras se mantiene (un LFO lento, osciladores desafinados) se mantiene 8 s y recibe un bucle largo, para que su movimiento continúe. Un sonido que se apaga se mantiene hasta que se ha extinguido. |

En una pista de keygroup de un programa **MONO**, una tecla pulsada mientras
otra está mantenida hace lo que hacía el plug-in: continúa la nota en la
nueva tecla (legato) o vuelve a empezar la nota (retrigger). Suelta esa tecla
mientras la primera sigue mantenida y la nota vuelve a la primera. Un paso
**Slide** siempre continúa la nota, en cualquier pista de keygroup. El glide
se guarda en el programa, así que también funciona en una MPC. Las
exportaciones a MPC 3 ajustan **Mono Retrig** para que coincida. Una MPC con
la versión 2 no tiene ese ajuste y siempre vuelve a empezar la nota.

- Cada tecla cubre las notas hasta la mitad del camino hasta la siguiente
  tecla muestreada.
- **LOOP** busca un bucle en la parte mantenida de cada nota y le hace un
  crossfade, para que los pads y los órganos sostengan. Los sonidos que se
  mueven mientras se mantienen reciben un bucle de varios segundos. Los
  sonidos que se apagan mientras se mantienen (plucks, un 303) no se
  convierten en bucle en Auto; pon **LOOP** en On para mantenerlos.
- Cuando sueltas una tecla, la nota se apaga como lo hacía el plug-in: Auto
  sample mide a qué velocidad cae el plug-in y cuánto sigue sonando (ecos,
  reverb), y ajusta el release del programa en consecuencia. Un sonido que
  sigue sonando se toca como dos keygroups sobre las mismas teclas, uno con el
  release corto y otro con el largo.
- **VEL**, en la fila sobre los recuadros, muestra los 16 golpes de la
  comprobación en una tecla, de suave a fuerte, cada barra tan alta como su
  timbre. Las capas alternan lleno y tenue; las de un acento son ámbar. Cada
  capa se graba a su velocity máxima.
- **LEVEL** empieza como se tocó: la pista de keygroup suena tan fuerte como
  la pista de plug-in con los mismos ajustes. A −1 dB, todos los samples se
  suben la misma cantidad (el más fuerte hasta −1 dB), así que las capas de
  velocity conservan su equilibrio.
- El programa sigue la velocity hasta donde lo hacía el plug-in. Un plug-in
  que toca todas las notas al mismo nivel da un programa que hace lo mismo.
- Una tecla en la que el plug-in no produce sonido se omite.
- Un sample que es igual en ambos lados (un sintetizador mono) se guarda como
  WAV mono. Ocupa la mitad de espacio en la tarjeta y en la memoria y suena
  igual.

Algunas cosas no caben en los samples, así que el programa no las tiene:

- Lo que hacen la rueda de modulación, el aftertouch y otros controladores en
  el plug-in.
- El movimiento que sigue el tempo (un arpegio, un LFO o un delay
  sincronizados). Se graba al tempo al que se muestreó.
- Más de un split. Se encuentra uno; un plug-in con tres sonidos lado a lado
  recibe dos.
- En una MPC, el lado mono de un split corta su última nota pero no hace
  glide, y un programa suena como mono o como poli en conjunto. En Perfect'OS
  cada lado suena como el plug-in, salvo que el programa tenga más de 4 capas
  de velocity: entonces la pista toca el .xty, donde el lado mono tampoco
  hace glide.

### Auto sample de un instrumento externo

Auto sample también funciona en una pista MIDI. Perfect'OS toca el
instrumento por MIDI y graba su sonido desde una entrada. Esto funciona en
tiempo real: cada nota suena durante su hold y su release.

1. Conecta el instrumento: MIDI desde la MPC (el jack MIDI Out o USB) y su
   audio a las entradas traseras.
2. Selecciona la pista MIDI y toca los pads para comprobar que el
   instrumento responde.
3. Pulsa **SHIFT** + **Pad 11** (Resample).
4. En la fila **SOUND**, pon **SOURCE** (**K1**) en la entrada a la que está
   conectado el instrumento: Rear, Rear L, Rear R, Mic o USB. Empieza en
   Rear.
5. Toca un pad y mira el medidor **IN**. El ámbar es cerca de saturar: baja
   el volumen del instrumento.
6. Ajusta los demás recuadros como para un plug-in y pulsa **B3 SAMPLE**.

![La ficha AUTO SAMPLE en una pista MIDI](../../images/screens/autosamplemidi.png)

Perfect'OS escucha primero la entrada una vez sin que suene nada, y luego
toca una nota corta para medir cuánto tarda el instrumento en responder.
Sigue la comprobación (**CHECKING**), y el muestreo empieza justo después sin
volver a escuchar la entrada. Cada sample empieza donde empieza su sonido.

- No toques el instrumento mientras se muestrea. Pulsar **PLAY** lo detiene.
- **SOURCE** es la propia entrada de audio de la pista (la página **AUDIO** en
  Edit; mira
  [Oír el instrumento a través de la pista](#oír-el-instrumento-a-través-de-la-pista)),
  así que oyes el instrumento a través de la pista. La fuente de Input Config
  no se usa y no cambia; su ganancia sí se aplica.
- **No sound at the input** (**NO SOURCE** cuando no hay ninguna): revisa los
  cables, el canal MIDI y **SOURCE**.
- **The input is not quiet**: algo suena o zumba en la entrada antes de la
  primera nota.
- **G#3 clips** (la tecla indicada): el instrumento llegó a la escala máxima
  en esa tecla, tres samples seguidos o más. Baja el volumen del instrumento
  y vuelve a muestrear. Un pico que toca la escala máxima durante uno o dos
  samples se conserva.
- Cuando el muestreo se detiene, el motivo queda arriba en la ficha en ámbar,
  con la tecla en la que se detuvo en ámbar sobre las teclas, hasta que
  vuelves a pulsar **SAMPLE**.
- El programa va a la primera pista vacía como una pista de keygroup, con los
  clips, los clips de Song y la mezcla de la pista MIDI. La pista MIDI queda
  como estaba.

### Auto sample sobre pads

Como hace el auto sampler de DFOS, Perfect'OS puede poner cada nota
muestreada en su propio pad de un kit nuevo, en lugar de crear un keygroup.
Funciona en una pista de plug-in y en una pista MIDI.

1. Abre la ficha AUTO SAMPLE y ajústala como arriba.
2. Mantén **SHIFT**. **B3** dice ahora **TO PADS**.
3. Pulsa **SHIFT** + **B3** (o **SHIFT** + pulsar la rueda).

El muestreo es el mismo. Después, la primera pista vacía pasa a ser un kit,
con el nombre del programa. Cada nota va a su propio pad, la más grave en el
pad A01, y luego hacia arriba. Cuando una nota tiene varias capas de
velocity, se usa la más fuerte. La cabecera dice cuántos pads se llenaron.

Esto va bien para una caja de ritmos muestreada sonido a sonido (una nota
MIDI por sonido, **STEP** en 1), o para one-shots de sintetizador. Los
samples se quedan en **PerfectOS/Samples/Keygroups/<name>/** junto con el
programa. Sin pista vacía, los archivos se guardan y no se crea ningún kit.

## Keys

Mantén **SAMPLE** en una pista de instrumento para ver **Keys**. Los 16 pads
llenan la pantalla. Cada pad muestra su nota y su grado en la escala. Las
notas fundamentales están en el color de la pista. Mientras mantienes
**SAMPLE**, **K1** fija la fundamental, **K2** la escala y **K3** la
disposición de los pads.

![Keys](../../images/screens/keys.png)

- **K1**: fundamental. **K2**: escala. **K3**: disposición (Scale, Chromatic,
  Chords, 16 Levels, Drums o Prog). Chromatic toca cada semitono desde la
  fundamental, así que no tiene **K2**. Drums coloca los pads como los de un
  kit, solo con **K3**; mira
  [Plug-ins de caja de ritmos](plug-ins.md#plug-ins-de-caja-de-ritmos). Prog toca
  progresiones de acordes; mira [Progresiones de acordes](#progresiones-de-acordes).
- **−** / **+**: octava.
- **SHIFT** + **K3**: transpone los pads de −12 a +12 semitonos.
- Pulsar la rueda: abre Edit.

La tonalidad y la escala pertenecen al proyecto. La disposición pertenece a
cada pista. Para tocar la escala en las teclas blancas de un teclado MIDI,
mira
[Tocar la escala en las teclas blancas](midi-and-sync.md#tocar-la-escala-en-las-teclas-blancas).

## Progresiones de acordes

La forma más rápida de llegar a los acordes, en cualquier pista salvo una
pista de audio o una con la disposición Drums: mantén **16 LEVELS** y pulsa
**B2** (**CHORDS**). Los pads tocan entonces la progresión de acordes de la
pista. Mantén **16 LEVELS** otra vez para **B2** (**FILE**), los archivos de
progresión de la tarjeta, y **B3** (**SET**), para crear acordes propios.
Mira [16 Levels](kits-and-sampling.md#16-levels). El **HERE** del menú de la
rueda en Stage también tiene **CHORDS** y **CHORD FILE**.

La disposición **Prog** toca una progresión de acordes: cada pad toca un
acorde. Perfect'OS lee los archivos de progresión de MPC 3 (`.progression`).
Una progresión tiene hasta 48 acordes, 16 en cada uno de los bancos de pads A
a C.

![Disposición Prog](../../images/screens/keysprog.png)

1. Mantén **SAMPLE** en una pista de instrumento para ver **Keys**.
2. Gira **K3** hasta **Prog**.
3. Gira la rueda para elegir una progresión. Su nombre aparece en la pantalla.
4. Toca los pads. Pulsa **PAD BANK** para los bancos B y C.

El acorde marcado como fundamental en el archivo está en el color de la
pista. Un pad sin acorde está oscuro.

| Control | Acción |
| --- | --- |
| Rueda | Elegir la progresión |
| **K1** | Tonalidad. Todos los acordes pasan a la nueva tonalidad. |
| **K2** | Disposición de las notas: File (como en el archivo), Close, Open o Spread |
| **K3** | Disposición de los pads |
| **−** / **+** | Octava |
| **PAD BANK** | Bancos A–C |

Perfect'OS busca progresiones en estas carpetas de la tarjeta SD, y en sus
subcarpetas hasta cuatro niveles (por ejemplo, una carpeta por género):

- `PerfectOS/Progressions` (tus propias progresiones)
- `Progressions`
- `PerfectOS/Samples/Expansions` (en las carpetas de cada expansión)

### Crea tus propios acordes

1. En **Keys**, pon **K3** en Scale, Chromatic o Chords.
2. Mantén los pads del acorde. **B2** muestra **STORE**.
3. Pulsa **B2**. La disposición pasa a **Prog**. Los pads vacíos aparecen
   con borde.
4. Pulsa el pad para el acorde. Para cancelar, pulsa **B1** (**BACK**).

![Guardar un acorde](../../images/screens/keysprogstore.png)

Perfect'OS guarda la progresión en `PerfectOS/Progressions` en la tarjeta SD.
Una progresión nueva se llama Mine 1, Mine 2 y así sucesivamente. Cuando
añades un acorde a una progresión de otra carpeta, Perfect'OS guarda la copia
cambiada en `PerfectOS/Progressions` y no modifica el archivo original.

El proyecto conserva la progresión de cada pista, su tonalidad y su
disposición de las notas.

## Pistas MIDI

Una pista MIDI envía sus pads, sus clips y su arpegiador a un instrumento
externo, por su propio puerto y canal.

Para crear una: selecciona una pista vacía, gira hasta **MIDI** y pulsa la
rueda. Gira hasta **Out jack**, **USB-C** o **All USB** y pulsa otra vez.

| Tecla | Páginas |
| --- | --- |
| **B1** | **DEVICE**, **PROGRAM**, **CC** |
| **B2** | **ARP**, **CHORD**, [**MIDI FX**](#midi-fx) |
| **B3** | **EDIT**: abre las páginas de Edit. |

**DEVICE**: **K1** puerto (el jack MIDI Out, USB-C, todos los dispositivos
USB, o un dispositivo USB por su nombre), **K2** canal. La imagen muestra las
notas que salen.

![DEVICE](../../images/screens/stagemidi.png)

**PROGRAM**: bank MSB, bank LSB y número de programa. Perfect'OS los envía
cuando cambian y cuando se carga la pista. **Off** no envía ninguno. La imagen
muestra los 128 programas, dieciséis por fila, con el enviado encendido; los
recuadros dicen los números.

**EDIT** (**B3**): todas las páginas de la pista MIDI (mira
[Páginas de Edit en una pista MIDI](#páginas-de-edit-en-una-pista-midi)). Pulsa
**SAMPLE** para volver a Stage.

**CC**: tres CC de MIDI en **K1**–**K3**. **SHIFT** + mando fija lo que envía
el mando: un número de CC, un CC de 14 bits, pitch bend, channel pressure o un
NRPN. Los movimientos de los mandos se graban como Motion. Cada controlador
muestra su nombre General MIDI sobre una barra con su nivel; los recuadros dicen
los números.

![CC](../../images/screens/stagemidicc.png)

**SHIFT** + **Pad 11** muestrea el instrumento en un programa keygroup; mira
[Auto sample de un instrumento externo](#auto-sample-de-un-instrumento-externo).
Para saber cómo se diseñaron las pistas MIDI, mira las
[notas de diseño de las pistas MIDI](../../MIDI_TRACKS.md).

### Páginas de Edit en una pista MIDI

Pulsa **B3** (**EDIT**) en Stage. **B1** y **B3** van a la página anterior y a
la siguiente. **B2** (**MAP**) lista todas las páginas: gira la rueda hasta
una y púlsala para abrirla. En una página con dos filas de recuadros, gira la
rueda para cambiar de fila.

| Página | K1 | K2 | K3 |
| --- | --- | --- | --- |
| **DEVICE** | **PORT** | **CHANNEL** | **DELAY**: de −50 a +50 ms. − envía las notas del clip así de pronto, para un instrumento que se oye tarde (uno en un ordenador: unos −12 ms); + más tarde. Lo que tocas sale al instante (hasta 3 ms más tarde con MIDI FX), más tarde solo con un delay + |
| **PROGRAM** | **BANK MSB** | **BANK LSB** | **PROGRAM**. Segunda fila: el programa propio de este clip, que se envía cuando el clip empieza |
| **SLOTS 1**–**8** | Tres mandos por página, 24 en total. Segunda fila: lo que envía cada uno (CC, CC de 14 bits, pitch bend, channel pressure o NRPN). | | |
| **PADS** | **LAYOUT**, como en Keys | **NOTE**: en Drums, la nota del último pad tocado, con su nombre de percusión General MIDI | |
| **EXPRESS** | **BEND** | **PRESSURE**: cómo sale la presión del pad (Poly, Channel u Off) | |
| **AUDIO** | **SOURCE** | **MONITOR** | **LEVEL** |
| **SYSEX** | **FILE**: un archivo `.syx` en `PerfectOS/SysEx` en la tarjeta | **ON LOAD**: enviarlo cuando se carga el proyecto | Pulsa la rueda para enviarlo ahora |

Los tres primeros slots son los mandos de la página **CC** en Stage.

### Oír el instrumento a través de la pista

La página **AUDIO** devuelve el sonido del instrumento a Perfect'OS en la
pista MIDI. Entonces suena a través del nivel, la panorámica, los efectos y
los envíos de la pista, como el sonido de cualquier otra pista.

1. Conecta el audio del instrumento a las entradas traseras (o a la entrada
   de micro, o a USB).
2. Selecciona la pista MIDI y pulsa **B3** (**EDIT**) en Stage.
3. Pulsa **B2** (**MAP**), gira hasta **Audio** y pulsa la rueda.
4. Gira **K1** (**SOURCE**) hasta la entrada a la que está conectado el
   instrumento, igual que el **SOURCE** de Record y el de una pista de audio.
5. Toca los pads. El instrumento suena a través de la pista.

| Control | Acción |
| --- | --- |
| **K1** (**SOURCE**) | None, Rear L, Rear R, Rear, Mic o USB. |
| **K2** (**MONITOR**) | On: la entrada suena a través de la pista. Off: la pista queda en silencio. |
| **K3** (**LEVEL**) | El nivel de la entrada en la pista. |

El USB de un ordenador suena directo a los jacks mientras **USB-C in** de
Settings está en **Direct** (el valor por defecto), al **LEVEL** de la pista,
con su nivel y su panorámica pero sin sus efectos, así que un instrumento en
el ordenador responde antes a los pads. **MONITOR** sigue encendiéndolo y
apagándolo, y silenciar la pista lo apaga con un fundido. Pon **USB-C in** en
**Tracks** para oírlo a través de los efectos de la pista.

La MPC toma el sonido del micro o de las entradas traseras, no de los dos a la
vez, y las entradas traseras tienen prioridad. Mientras otra pista MIDI o un
bucle del Looper usa las entradas traseras, una pista puesta en **Mic**
muestra **IN USE** y queda en silencio. Dos pistas MIDI pueden tomar Rear L y
Rear R. Input Config y las pistas de audio siguen la misma regla.

## Grabar un instrumento o una voz como notas

En una pista de plug-in, keygroup o MIDI, Record escucha lo que tocas o cantas y lo
escribe como notas en un clip de la pista.

1. Selecciona la pista y pulsa **SAMPLE RECORD**.
2. Elige la entrada con **K1** (**SOURCE**), la duración con **K2**
   (**REC LENGTH**) y el nivel que inicia la toma con **K3** (**THRESHOLD**), igual
   que [en un kit](kits-and-sampling.md#grabar-un-sample).
3. Pulsa **SHIFT** + **B1** (**NOTES**) y ajusta lo que tocas (más abajo).
   **SHIFT** + **B1** otra vez vuelve a mostrar **SOURCE**.
4. Pulsa la rueda y toca. La toma empieza al llegar al umbral; pulsa otra vez para
   empezar al instante.
5. Pulsa la rueda o **STOP** para terminarla. Con una **REC LENGTH** termina sola.

![Una toma en una pista de plug-in](../../images/screens/record_notes_take.png)

Las notas van al clip seleccionado si está vacío, y si no, al siguiente vacío. No se
cuantizan. Un solo **UNDO** las quita. Una toma puede durar 60 segundos, y su sonido
no se conserva.

| **NOTES** | Valores |
| --- | --- |
| **K1** (**SOUND**) | **Voice** (voz), **Guitar** (guitarra), **Bass** (bajo), **Piano**, u **Other** para una flauta, una trompeta y lo demás. |
| **K2** (**PLAY**) | **Mono**: una nota cada vez. **Poly**: acordes. Voice es siempre Mono. |
| **K3** (**BENDS**) | **Off**: una cuerda estirada es una sola nota, con la altura en la que empieza. **Steps**: cada semitono que mantiene un bend es una nota propia. **Bend**: una sola nota, con el bend en el carril de pitch bend del clip. Piano está siempre en Off. |
| **SHIFT** + **K3** (**RANGE**) | Hasta dónde llega **Bend**: 2, 3, 4 o 12 semitonos. Ponlo igual que el rango de pitch bend del sintetizador. El de un keygroup es siempre 2. |

Los acordes son un borrador. Cuenta con que falten notas o haya alguna equivocada, y
corrígelas en [Roll](sequencing.md#los-editores-de-clip). **Piano** y **Guitar** son
los que más notas aciertan en los acordes, y las melodías de una sola nota salen más
fieles que los acordes. En **Poly**, **Bend** escribe un bend solo mientras una nota
suena sola.

### Guitar y Piano tardan más

Con **SOUND** en **Guitar** o **Piano**, una red neuronal entrenada con ese
instrumento encuentra las notas. Funciona en la propia MPC y no envía nada a ningún
sitio.

- Leer una toma tarda más o menos lo que dura, y hasta el doble en un proyecto
  cargado. La línea de arriba muestra el porcentaje. Los demás sonidos tardan unos
  segundos.
- Puedes salir de Record y seguir trabajando. Las notas van al clip cuando están
  listas.
- Pulsa la rueda para cancelarlo. Entonces la toma se pierde.
- Si el mensaje dice **basic**, como en **A1 · 12 basic**, la red no se ejecutó, y
  las notas se encontraron como las de los demás sonidos. El proyecto deja muy poca
  memoria libre (hacen falta unos 600 MB), o falta la carpeta `notes` en
  `autorun/perfectos` en la tarjeta.

### Después de la toma

La imagen muestra las notas sobre el sonido. Las notas débiles que se dejaron fuera
son solo contornos. Los mandos cambian el clip que hizo la toma:

- **K1** (**SENSITIVITY**): súbelo para que entren las notas débiles, bájalo para
  dejar más fuera. Si el mensaje dice **Only faint notes**, todavía no hay nada en el
  clip: súbelo.
- **K2** (**PLAY**) y **K3** (**BENDS**), como arriba.
- **SHIFT** + **B1** pasa a **SOUND**, y luego a **SOURCE**. Un **SOUND** o un
  **PLAY** nuevo vuelve a leer la toma.

Esto dura hasta la siguiente toma, o hasta que sales de Record o seleccionas otra
pista. Si editas tú el clip, los mandos dejan de cambiarlo.

### Una frase que ya tocaste

**SHIFT** + **SAMPLE RECORD** (Audio Recall) convierte en notas la última frase de la
entrada, con los mismos ajustes. Llega hacia atrás tanto como **Recall length** en
Settings, 60 segundos como máximo.

### Tocar la pista en directo con una guitarra o un bajo

Con **LIVE** activado, la guitarra o el bajo de la entrada toca la pista mientras lo
tocas.

1. En Record, pulsa **SHIFT** + **B1** (**NOTES**) y pon **SOUND** en **Guitar** o
   **Bass**. **LIVE** funciona con estos dos.
2. Pulsa **SHIFT** + **B3** (**LIVE**) y toca una nota cada vez, sin acordes.
3. Si las notas suaves no suenan, baja **THRESHOLD**. Si el ruido toca notas, súbelo.

La pantalla muestra la nota, cuánto está desafinada y las últimas ocho notas.

- Con **SEQ RECORD** activado, las notas van al clip, como hacen los pads.
- **SENSITIVITY**: más alta es más rápida, con más notas equivocadas. Pulsa
  **SHIFT** + **B1** con **LIVE** activado hasta que aparezca.
- Las notas graves tardan más en encontrarse que las agudas, así que un bajo responde
  más tarde que una guitarra.
- Una cuerda estirada toca las notas más cercanas. **PLAY** y **BENDS** no hacen nada
  aquí.
- **SHIFT** + **B3** otra vez lo termina. También lo termina salir de Record, empezar
  una toma o seleccionar otra pista.

---

Previous: [Plug-ins](plug-ins.md) · [Contents](../GUIDE.md) · Next: [Pistas de audio](audio-tracks.md)
