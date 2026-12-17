# Mezclador y efectos

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI y sincronización](midi-and-sync.md)

## Flujo de la señal

Cada pista suena a través de su cadena de efectos (seis ranuras) y después de su
**canal** (strip): trim, un EQ de nueve bandas, un compresor y anchura. Después
vienen su nivel y su panorama. Una pista va al master o a una de las ocho
**submezclas**, y envía a los cuatro buses (A–D).

Una submezcla tiene las mismas partes que una pista: una cadena, un canal,
nivel, panorama, mute, solo y cuatro envíos. Toca en el master. Cada bus tiene
su propia cadena, un canal y un nivel de retorno. El master tiene un canal, su
cadena (seis ranuras), el compresor master y **MAIN VOLUME**.

Un pad de kit puede tener su propia cadena de cuatro efectos antes de la cadena
de la pista, y sus propios envíos a los cuatro buses (mira
[Envíos de los pads](#envíos-de-los-pads)).

La entrada que monitorizas pasa por Knob FX (cuando **KNOB FX** de Record está
activado), su propia cadena (seis ranuras) y su propio canal. La entrada de una
pista de audio suena después a través de esa pista, igual que sus tomas: sus
efectos, su canal, su nivel, su panorama y sus envíos (mira
[Oír los efectos de la pista](audio-tracks.md#oír-los-efectos-de-la-pista)). Cualquier
otra entrada se une a la mezcla antes de la cadena del master. Mira
[Tocar una guitarra con efectos](#tocar-una-guitarra-con-efectos).

### Medidores de nivel

Las luces del medidor, a la derecha de la pantalla, muestran la mezcla,
izquierda y derecha, antes de **MAIN VOLUME**. En Record e Input Config, y
mientras una toma espera o está en marcha, muestran la entrada. Se iluminan como
en la MPC Sample original:

| Luz, desde abajo | Se ilumina por encima de |
| --- | --- |
| 1, verde | −24,1 dBFS |
| 2, verde | −12,1 dBFS |
| 3, verde | −6,1 dBFS |
| 4, amarilla | −3,1 dBFS |
| 5, roja | −0,1 dBFS |

Un nivel se muestra al instante y vuelve a bajar a 60 dB por segundo.

## El mezclador

Pulsa **PAD FX** y **KNOB FX** a la vez, desde cualquier página, para abrir el
mezclador. También es el pad 9 (**MIXER**) en el **GO** del Menu.

![El mezclador](../../images/screens/mixer.png)

El mezclador se abre en los canales: todos los canales de la fila uno junto a
otro, cada uno con su número, un medidor estéreo, su fader y **M** o **S** si
están activados. La franja del canal elegido está iluminada. Su nombre se muestra
con su color junto a **SELECT**.

Las marcas a la izquierda de un medidor están separadas 6 dB, desde 0 dB arriba
hasta −48 dB. La marca a la derecha del fader de una pista o de una submezcla
es 0 dB.

Mantén **+** para abrir la tarjeta del canal elegido. Mantén **−** para volver a
los canales. El mezclador se queda en la vista en que lo dejaste hasta que se
reinicia Perfect'OS.

![La tarjeta](../../images/screens/mixercard.png)

La tarjeta está en el centro. Sus vecinas son canales estrechos a izquierda y
derecha. La tarjeta muestra el nombre del canal, **M** y **S**, su medidor, su
fader, su panorama y un bloque: el que iluminan **B1**–**B3**. En los canales,
**K1**–**K3** siguen ajustando el bloque iluminado.

| Tecla | Bloque | **K1**–**K3** |
| --- | --- | --- |
| **B1** | **SENDS**: los cuatro envíos, con el primer efecto de cada bus. | Envío A, B, C. **SHIFT**: panorama, salida, envío D. |
| **B1** otra vez | **FX**: la cadena de efectos del canal. | Los valores del efecto iluminado. **SHIFT**: su segunda fila. |
| **B2** | **EQ**: las nueve bandas como una curva. **B2** otra vez: las tres bandas siguientes. | Las tres bandas actuales. **SHIFT**: trim, anchura. |
| **B3** | **COMP**: la curva del compresor y su reducción de ganancia. | Amount, ratio, velocidad. **SHIFT**: key, mix, ganancia. |

Los puntos bajo una tecla son sus páginas; el punto largo es la que se ve. El
bloque que eliges se queda cuando eliges otro canal.

### Controles

| Control | Hace |
| --- | --- |
| Pads | Eligen un canal. No suenan. Una pista vacía solo se elige: pulsa la rueda para ver sus [tarjetas de pista nueva](tracks.md#crear-una-pista-nueva). **B1** (**CANCEL**) ahí vuelve al mezclador. |
| Rueda | Girar: elige el canal siguiente. |
| Pulsar la rueda | EQ o COMP: activado o desactivado. FX: edita el efecto iluminado en su página FX; en el **+**, el selector de efectos. Una pista vacía: sus tarjetas de pista nueva. |
| **SHIFT** + pulsar la rueda | Pone nombre a la pista elegida (mira [Nombres](projects-and-files.md#poner-nombres)). |
| **−** / **+** | Recorren el bloque iluminado: SENDS y COMP su primera y su segunda fila, EQ sus tres grupos, FX sus efectos y el **+**. Actúan al soltar. |
| Mantener **+** | La tarjeta. |
| Mantener **−** | Los canales. |
| **SHIFT** + **−** / **+** | Deshacer / rehacer, como en todas las páginas. |
| Fader | El nivel del canal elegido. |
| **PAD BANK** | Las pistas, o las submezclas, los buses, la entrada y el master (mira [Submezclas, buses, entrada y master](#submezclas-buses-entrada-y-master)). |
| **MUTE** | Como está impreso. Mantenido o fijado: un pad silencia su canal, **SHIFT** + pad lo pone en solo. **SHIFT** + **MUTE**: quita todos los mutes. En FX, un toque apaga o enciende el efecto iluminado. |
| **ERASE** + pad | Vacía esa pista (un deshacer). |
| **ERASE** | En FX: quita el efecto iluminado. **SHIFT** + **ERASE** lo copia. |
| **SHIFT** + **KNOB FX** | La página de efectos completa del canal elegido. **B1** (**MIXER**) vuelve. |

Un pad se ilumina con el color de su canal, tan brillante como su nivel. El pad
del canal elegido está iluminado al máximo; uno silenciado está en rojo.

En Basic, el mezclador muestra **SENDS** solo con el envío A, y **SHIFT** +
**K1** el panorama. No hay EQ, COMP, FX ni submezclas (mira
[Basic y Full](settings.md#basic-y-full)).

### SENDS

Cada columna es un bus: la cantidad del envío, una barra, la letra del bus y el
primer efecto del bus. **K1**–**K3** ajustan los envíos A, B y C. Pulsa **+**
para la segunda fila: **K1** panorama, **K2** salida, **K3** envío D. **−**
vuelve. Mantener **SHIFT** muestra la otra fila mientras se mantiene.

**OUTPUT** envía una pista al master o a la submezcla 1–8. Una pista que va a
una submezcla muestra en su tarjeta el número de la submezcla con su color.

![Una pista que toca en la submezcla 2](../../images/screens/mixerrouted.png)

### FX

Pulsa **B1** otra vez para ver la cadena de efectos del canal en la tarjeta. El
efecto iluminado es el que ajustan **K1**–**K3**; **−** / **+** pasan al efecto
siguiente y al **+**.

![FX en el mezclador](../../images/screens/mixerfx.png)

- Pulsa la rueda en un efecto para editarlo en su página FX (todas las filas, y
  la pantalla propia de un plug-in). **B1** (**MIXER**) vuelve.
- Pulsa la rueda en el **+** para abrir el selector de efectos. Cuando añades un
  efecto o un plug-in, o pulsas **B1** (**BACK**), vuelves al mezclador.
- Toca **MUTE** para apagar o encender el efecto iluminado. Un efecto apagado
  está atenuado.
- Toca **ERASE** para quitar el efecto iluminado. **SHIFT** + **ERASE** lo copia.

### EQ

Nueve bandas fijas, separadas una octava: 63, 125, 250 y 500 Hz, y 1, 2, 4, 8 y
16 kHz, cada una de ±12 dB. **K1**–**K3** ajustan tres bandas cada vez:

| Pulsar | **K1**–**K3** |
| --- | --- |
| **B2** | 63, 125, 250 Hz (**EQ LOW**) |
| **B2** otra vez, o **+** | 500 Hz, 1 kHz, 2 kHz (**EQ MID**) |
| **B2** otra vez, o **+** | 4, 8, 16 kHz (**EQ HIGH**) |

![EQ](../../images/screens/mixereq.png)

**SHIFT** + **K1** ajusta el trim del canal (antes del EQ) y **SHIFT** + **K2**
su anchura. En la entrada y en el master, **SHIFT** + **K1** no hace nada: el
trim de la entrada es **K1** de **INPUT**, el del master es su fader.

La curva muestra las nueve bandas; las tres actuales están sombreadas y dibujadas
con los colores de los mandos. Detrás de la curva, en gris, está lo que suena
ahora en el canal. Pulsa la rueda para apagar o encender el EQ; sus valores se
conservan. Una banda a 0 dB no usa procesamiento.

### COMP

**K1** amount: dónde empieza el compresor, en dB por debajo del fondo de escala
(OFF en 0). **K2** ratio, de 1,5:1 a 20:1. **K3** velocidad: **FAST**, **MED**,
**SLOW** o **AUTO**. La segunda fila: **K1** key (el propio canal, una pista, un
bus o una submezcla), **K2** mix (seco frente a comprimido), **K3** la ganancia
posterior.

![COMP](../../images/screens/mixercomp.png)

La imagen muestra la curva con el punto del sonido sobre ella, y la reducción de
ganancia de los últimos segundos. Pulsa la rueda para apagar o encender el
compresor.

### Submezclas, buses, entrada y master

Pulsa **PAD BANK** para la segunda fila: las ocho submezclas en los pads 1–8, los
buses A–D en los pads 9–12, la entrada en el pad 15 y el master en el pad 16.
Pulsa **PAD BANK** otra vez para las pistas. Mantén **PAD BANK** y pulsa un pad
para elegir una pista y volver a ver las pistas.

![Una submezcla](../../images/screens/mixersub.png)

| Canal | Fader | **B1** | **B3** |
| --- | --- | --- | --- |
| Submezcla | Su nivel | **SENDS**, otra vez **FX** | **COMP** |
| Bus | Su retorno | **FX** | **COMP** |
| Entrada | La ganancia de Input Config | **INPUT**, otra vez **FX** | **COMP** |
| Master | Su trim | **FX** | El compresor master |

Todos los canales tienen **EQ** en **B2**. Las submezclas tienen colores propios;
los buses tienen los del Looper.

![Un bus](../../images/screens/mixerfxbus.png)

En la entrada, **INPUT** muestra lo que suena después de su canal, con el pico en
dB. **K1** trim, **K2** monitor (**OFF**, **AUTO**, **ON**, como en Input
Config), **K3** record: **DRY** (las tomas graban la entrada antes de sus
efectos y su canal) o **WET** (después). En **FX**, la cabecera muestra
**REC DRY** o **REC WET**. Mira
[Tocar una guitarra con efectos](#tocar-una-guitarra-con-efectos).

![La entrada](../../images/screens/mixerinput.png)

![La cadena de efectos de la entrada](../../images/screens/mixerinputfx.png)

En el master, **B3** es el compresor master (**SHIFT** + **Pad 5**, mira
[Compresor](#compresor)), con los mismos valores: **K1** attack, **K2**
release, **K3** amount, **SHIFT** + **K3** In Boost. Pulsa la rueda para
encenderlo o apagarlo.

![El master](../../images/screens/mixermaster.png)

En el modo mute en esta fila, un pad silencia su submezcla o su bus, y **SHIFT**
+ pad pone en solo una submezcla. El solo de una submezcla pone en solo las
pistas que van a ella.

### Grabar los movimientos del mezclador

Con **SEQ RECORD** activado, el nivel, el panorama, los envíos y el canal de la
pista elegida (trim, anchura, las nueve bandas y los valores del compresor) se
graban como lanes de Motion en el clip. Edítalos o bórralos en la página Motion.
Los movimientos de submezclas, buses, entrada y master no se graban.

## Envíos de los pads

En un kit, cada pad tiene su propio envío a cada uno de los cuatro buses. Varios
pads pueden compartir un efecto en un bus. El efecto funciona una sola vez,
envíen a él los pads que envíen. La cadena de efectos propia de cada pad sigue
funcionando como antes.

El envío de un pad se toma después de su propia cadena, su volumen y su
panorama, antes de la cadena de la pista del kit. Después sigue el nivel, el
panorama, el mute y el solo de la pista del kit: baja el kit y su reverb baja
con él.

Se ajustan en el Stage del kit: pulsa **SAMPLE**, y después **B3** hasta que se
ilumine **SENDS**.

![SENDS en un kit](../../images/screens/stagekitsends.png)

| Control | Hace |
|---|---|
| Golpear un pad | Elige el pad. |
| **K1** | El envío del pad elegido al bus mostrado. |
| **K2** | Elige el bus, A–D. |
| **K3** | El retorno del bus. |

Un pad se ilumina tan brillante como su envío al bus mostrado. Un pad que no
envía nada se queda oscuro. El pad elegido es blanco.

Los envíos propios de la pista del kit están en **SENDS** del mezclador. Envían
el kit entero después de su cadena. El envío de un pad envía un pad antes de esa
cadena. Los dos llegan al mismo bus y se suman.

### Ejemplo: una reverb para la caja y el charles, bombo en seco

1. Pon la reverb en el bus A. Pulsa **PAD FX** y **KNOB FX** a la vez, pulsa
   **PAD BANK** y después el pad 9 (bus A). Pulsa la rueda en **+** y elige una
   reverb.
2. Pulsa **SAMPLE** en la pista del kit para ir a Stage. Pulsa **B3** hasta que
   se ilumine **SENDS**.
3. Golpea el pad de la caja. Gira **K1** hasta el 30 %.
4. Golpea el pad del charles. Gira **K1** hasta el 15 %.
5. Deja el bombo en 0 %. En el mezclador, comprueba que el envío A del kit está
   al 0 %, o todo el kit, bombo incluido, irá al bus.

### Grabar los movimientos de los envíos

Con **SEQ RECORD** activado, girar el envío de un pad escribe una lane de ese pad
en el clip, igual que hacen el volumen y el panorama del pad. Edítala o bórrala
en la página Motion.

### Congelar

Un kit congelado conserva los envíos de sus pads. Los prints los contienen, y el
kit congelado los toca en los buses con su nivel, su panorama y su mute. Mira
[Congelar una pista](tracks.md#congelar-una-pista).

### Programas de MPC

Cargar un programa de batería de MPC (`.xpm` o `.xty`) como kit trae los Send
1–4 de sus pads como sus envíos a los buses A–D, y los Send 1–4 del propio
programa como los envíos de la pista del kit. Los proyectos originales de MPC
Sample (`.xpj`) no traen envíos.

## Salidas de los pads

En un kit, cada pad puede tocar en una submezcla en lugar de en el kit, como en
la MPC 3. En la página **SENDS** del Stage del kit, golpea el pad, mantén
**SHIFT** y gira **K2** (**OUTPUT**): **KIT** (el predeterminado) o **SUB 1** a
**SUB 8**. La página muestra la submezcla bajo el nombre del pad, con el color
de la submezcla.

![Un pad enviado a la submezcla 3](../../images/screens/stagekitsends.png)

- El pad va a la submezcla después de sus propios efectos, volumen y panorama,
  con el nivel, el panorama y el mute de la pista del kit, donde se toman los
  envíos de sus pads. Los efectos y el canal de la pista del kit no están en él.
- Poner en solo la submezcla mantiene el kit audible.
- **STEMS** escribe el pad en el WAV de la submezcla, no en el del kit. Una
  exportación **MPC 3** lo envía a la misma submezcla en MPC 3. Un **LIVE SET**
  lo toca en el kit y dice **MIXER LEFT OUT**.
- Un kit con pads enviados a submezclas no se puede congelar: ponlos antes en
  **KIT**.

## Cadenas de efectos

Cada pista, submezcla y bus, la entrada y el master tienen una cadena de efectos.
En el mezclador, pulsa **B1** otra vez para ver la cadena del canal elegido en la
tarjeta (mira [FX](#fx)), o **SHIFT** + **KNOB FX** para su página FX completa.
**SHIFT** + **KNOB FX** abre la cadena de la pista elegida desde cualquier otra
página. Para la cadena de la entrada, pulsa **B2** (**FX**) en Record.

En la página FX, **B1** (**MIXER**) vuelve al mezclador en ese canal. La cadena
de la entrada tiene sus propias teclas (mira
[Una cadena en la entrada](#una-cadena-en-la-entrada)). **B3** (**FX**) pasa a la
cadena siguiente: la de la pista, la de un bus (el último que se vio), la del
master y, en un kit, la cadena propia del último pad (cuatro ranuras). La
cabecera nombra la cadena que se ve, y también lo hace el punto largo bajo
**FX**. La cadena de un pad de kit también está en el Stage del kit: pulsa
**SAMPLE** y después **B3** hasta **FX** (mira
[Kits y sampleo](kits-and-sampling.md)). El **FX** de Stage de una pista de
sintetizador o de keygroup muestra la cadena de la pista.

![La cadena de efectos de una pista](../../images/screens/rack.png)

![La cadena de efectos de una submezcla](../../images/screens/fxsub.png)

![La cadena de efectos de un pad](../../images/screens/padfx.png)

- **−** / **+** eligen el efecto anterior o siguiente y el **+**, como en el FX
  del mezclador y en el **FX** de Stage: un solo mapa en todas las puertas a una
  cadena.
- Gira la rueda para ver las filas del efecto elegido: su segunda fila y, en un
  Compressor o un Gate, **KEY**. En un efecto plug-in recorre las filas del
  plug-in.
- Pulsa la rueda en el **+** para abrir el selector de efectos. Elige una
  familia y después un efecto.
- Pulsa la rueda en un efecto para abrir su hoja: cambiar, presets, bypass,
  mover y quitar, como tarjetas, con bypass elegido. La luz tras **BYPASS** (y
  **TRANSPORT**) está encendida mientras está activado. Gira la rueda para elegir
  una y púlsala. **B1** la cierra. La hoja de un efecto plug-in también tiene
  **TRANSPORT**: si el plug-in oye **PLAY** y **STOP** (mira
  [Efectos plug-in](plug-ins.md#plug-ins-de-efecto)).
- **SHIFT** + **B3** (**OPTIONS**) también abre la hoja del efecto elegido. No en
  la cadena propia de un pad: ahí pulsa la rueda.
- Toca **MUTE** para apagar o encender el efecto elegido (mantenido, silencia
  como en todas partes).
- **ERASE** pulsado solo quita el efecto elegido. **SHIFT** + **ERASE** lo copia,
  colocado justo después de sí mismo.
- **K1**–**K3** ajustan los valores del efecto; **SHIFT** + **K1**–**K3** su
  segunda fila. En un Compressor, los mandos van como en el COMP del mezclador:
  **K1** **THRESH**, **K2** **RATIO** (como **4:1**), **K3** **ATTACK**; la
  segunda fila **K1** **RELEASE**, **K2** **MIX**, **K3** **MAKEUP**. El
  **TYPE** del Filter es LPF2, BPF2 o HPF2, como el filtro de un pad.

![El selector de efectos](../../images/screens/fxpick.png)

Perfect'OS tiene 41 efectos en seis familias:

| Familia | Efectos |
| --- | --- |
| Space | Room, Reverb, Plate, Shimmer, Spring |
| Time | Echo, Tape echo, Ping pong, Looper, Diff delay, Sample delay |
| Motion | Chorus, Flanger, Phaser, Pedal chorus, Pedal phaser, Auto-pan, Tremolo, Ensemble, Multi-chorus |
| Dirt | Drive, Tape, Crush, Spit, Fuzz, Amp sim, Tube drive, Soft clipper, Vintage, Vinyl, Tape emulator |
| Tone | EQ, Filter, Formant, Width, Auto-wah |
| Dynamics | Compressor, Gate, Transient, Limiter, Pumper |

La séptima familia, **Plug-ins**, carga un efecto plug-in (VST3, LV2, CLAP o
VST2). La cadena propia de un pad no admite plug-ins. Para capturas de amplis
junto al **Amp sim**, carga el plug-in Neural Amp Modeler (mira
[Neural Amp Modeler](plug-ins.md#neural-amp-modeler)).

- **Sidechain**: la última fila de un Compressor o de un Gate tiene **KEY**.
  Ponla en una pista o en un bus, y ese sonido controla el efecto. Por ejemplo,
  baja un bajo bajo el bombo.
- **Sincronización con el tempo**: los delays tienen un ajuste **SYNC**. Fija un
  valor de nota (de 1/32 a 1/1, con tresillos y con puntillo) y el tiempo del
  delay sigue el tempo.

![Un compresor con key en una pista](../../images/screens/rackkey.png)

### Aplanar un pad

En un kit, la página de la cadena propia del pad tiene **SHIFT** + **B1**
(**FLATTEN**). Toca una vez el último pad golpeado con velocity máxima y guarda
el sonido como un sample nuevo en `Samples/Flattened`: sus capas, afinación,
warp, envolventes, filtro, Cloud y sus propios efectos. El sample nuevo va en el
mismo pad, esos ajustes vuelven a sus valores predeterminados y la cadena se
vacía, lo que libera sus cuatro ranuras y la CPU que tomaban. El volumen, el
panorama, los envíos, la salida, la velocity, el offset, el grupo de mute, Mono
/ Poly, Pad Link y el color se quedan como estaban. Un pad en bucle sigue en
bucle. El Motion grabado para los ajustes que se han horneado se borra.

**SHIFT** + **B1** otra vez mientras trabaja lo cancela. Deshacer (**SHIFT** +
**−**) devuelve el pad, sus efectos y su Motion.

## Knob FX

Pulsa **KNOB FX** para activar el modo Knob FX. **K1**–**K3** controlan un efecto
de directo en cualquier página hasta que vuelves a pulsar **KNOB FX**. Un marco
naranja alrededor de las tarjetas indica que los mandos son los del efecto.

![Knob FX](../../images/screens/knobfx.png)

- Gira la rueda o pulsa **−** / **+** para elegir el efecto: los 28 de la MPC, y
  después los 15 de Perfect'OS. Pulsa la rueda para cargarlo. Los efectos tienen
  los nombres que les da el selector de efectos (**Room**, no Reverb Small); un
  filtro añade su tipo (**Filter LPF2**). Con los controles de la app original
  activados, Knob FX conserva los nombres de la MPC.
- **B1** (**A**) y **B2** (**B**) guardan dos ajustes de los mandos. El fader
  mueve el efecto de A a B.
- Pulsa pads para enviar pads de kit (en un kit) o pistas a través del efecto.
  **SHIFT** + **B2** (**ALL**) elige todas las pistas, o los 16 pads del banco
  del kit; otra vez, ninguno. **B3** pone el efecto en bypass.

## Tocar una guitarra con efectos

Esto sirve para cualquier instrumento o micrófono en las entradas. Los pasos usan
una guitarra en las entradas traseras.

### Una cadena en la entrada

1. Pulsa **SHIFT** + **SAMPLE** para abrir Record. Gira **K1** (**SOURCE**) hasta
   la entrada trasera en la que está la guitarra.
2. Pulsa **B1** (**MONITOR**) hasta que esté en On.
3. Pulsa **B2** (**FX**) para abrir los efectos de la entrada. Pulsa la rueda en
   el **+** y elige un efecto o un [plug-in](plug-ins.md#plug-ins-de-efecto). Añade
   hasta seis.
4. Para grabar la guitarra con los efectos, pulsa **B3** (**REC WET**). Su luz
   está encendida mientras las tomas llevan los efectos. Con ella apagada, oyes
   los efectos pero las tomas no los llevan.
5. Pulsa **B1** (**RECORD**) para volver y grabar.

![Los efectos de la entrada, abiertos desde Record](../../images/screens/fxinputrecord.png)

En los efectos de la entrada, **B2** (**MONITOR**) recorre Off, Auto y On, como
en Record. Con Auto oyes la entrada en Record y en esta página.

Los mismos efectos están en el canal Input del mezclador: **B1** hasta que
aparece **FX**. **REC WET** es **K3** (**RECORD**) en su página **INPUT**.

Un plug-in con latencia retrasa la guitarra que oyes en ese tiempo, y una toma
**WET** llega igual de tarde. Las pistas no se retrasan por ello. Con **WET** los
efectos funcionan todo el tiempo; con **DRY**, solo mientras monitorizas.

En una pista de audio, puedes poner los efectos en la pista. Los oyes mientras
tocas, y sus tomas se quedan sin ellos (mira
[Oír los efectos de la pista](audio-tracks.md#oír-los-efectos-de-la-pista)).

La cadena no funciona con **Resample** como fuente, ni por USB-C mientras **USB-C
in** está en **Direct**.

### Un efecto: Knob FX

En Record, pulsa **SHIFT** + **B2** (**KNOB FX**). Con **SHIFT** mantenido, su
luz muestra que Knob FX se oye en la entrada. Si Knob FX está apagado, esto lo
enciende con el último efecto que tenía. **K1**–**K3** cambian entonces el
efecto, también en Record: pulsa **KNOB FX** para recuperar los mandos de
Record, lo que además quita el efecto de la entrada.

Knob FX en la entrada se graba con la toma, también con **DRY**. No admite
plug-ins.

## Pad FX

Pulsa **PAD FX**. Mantén pads para tocar punches de efectos: hasta cuatro a la
vez. La presión del pad fija la profundidad. Sobre los pads, la pantalla dibuja
el compás en el que está el clip: una fila por punch, donde suena.

![Pad FX](../../images/screens/punch.png)

- 47 punches en tres bancos: los 16 de la MPC en el orden original, y después
  Melodee 1 y Melodee 2. Pulsa **PAD BANK** o **−** / **+** para cambiar de
  banco. La cabecera nombra el banco.
- En los punches de Melodee, **K1** fija la profundidad, **K2** la rejilla
  **SNAP** y **K3** la cola. Un punch de MPC tiene sus propios **K1**–**K3**; con
  **SHIFT**, profundidad, snap y cola.
- **B1** (**LATCH**) mantiene activado el último punch.
- **B2** cambia entre el master y la pista elegida.
- **B3** (**KEEP**) graba en el clip los punches de la última pasada. Suenan con
  él y terminan donde termina el clip. **ERASE** + pad quita los punches
  guardados de un pad. **ERASE** + **B3** los quita todos (un deshacer). Los
  punches guardados en una pista se van con ella cuando mueves la pista (mira
  [Elegir una pista](tracks.md#elegir-una-pista)).
- **SHIFT** + **B3** (**QUANTIZE**) activa o desactiva el quantize. Activado (el
  predeterminado), un punch pulsado mientras suena la escena empieza en la
  siguiente línea de la rejilla **SNAP**. Desactivado, empieza al instante, y la
  cabecera muestra un imán con **OFF**. Los punches siempre se detienen al
  instante.

![Pad FX con el quantize desactivado](../../images/screens/punchfree.png)

**SHIFT** + **PAD FX** abre **Flex Beat**: el pad 1 es Empty, los pads 2–16 son
15 efectos de tiempo en el master. **K1** One Shot o Loop, **K3** mix, **B3**
quantize.

Con **SEQ RECORD** activado y la escena sonando, los pads que pulsas y la mezcla
se graban como Motion en el clip de la pista elegida, en las lanes **FLEX BEAT**
y **FLEX MIX**. One Shot, Loop y quantize no se graban. Mira
[Motion](sequencing.md).

![Flex Beat](../../images/screens/flexbeat.png)

## Compresor

Pulsa **SHIFT** + **Pad 5** para el compresor master. También es el **B3** del
master en el mezclador.

![Compresor](../../images/screens/compressor.png)

- **K1** attack, **K2** release, **K3** amount. **SHIFT** + **K3** In Boost.
- **B1** Sidechain, **B2** Color, **B3** On (iluminado mientras trabaja el
  compresor).
- Con Sidechain activado, los pads eligen la pista que dispara el compresor. En
  un kit, pulsa la rueda para elegir un solo pad (por ejemplo el bombo).

La imagen muestra un compás: la reducción de ganancia a lo largo de él y los
golpes que disparan, abajo.

## Fader

El fader controla el último mando que giraste en la pista elegida: un parámetro
del motor, un efecto, un valor de pad, el nivel, el panorama o un envío. Algunas
páginas le dan su propia función: el nivel del canal elegido en el mezclador, de
A a B en Knob FX, el amount en el Compressor, el mix en Flex Beat y el nivel de
preview en el explorador de samples.

Pulsa **SHIFT** + **Pad 9** para abrir la página **Fader**. Muestra el valor que
sigue el fader, su nombre y el fader. Pulsa **SHIFT** + **Pad 9** otra vez para
cerrarla.

![La página Fader](../../images/screens/fader.png)

- **K1**–**K3** son los valores favoritos de la pista. Gira uno y el fader lo
  toma. Cualquier mando en cualquier página hace lo mismo mientras el fader no
  está fijado.
- **B1** (**LOCK**) bloquea el fader en el nivel del último pad que tocaste, en
  todas las páginas salvo el mezclador, donde sigue controlando el nivel del
  canal elegido. Los mandos y los destinos del fader no lo cambian. En una pista
  sin pads controla el nivel de la pista. El bloqueo se aplica a todas las pistas
  y también está en Settings, **KNOBS**, Fader lock.
- **B2** (**PIN**) mantiene el fader en su destino actual.
- **B3** (**FADER**) activa o desactiva el fader.
- Gira la rueda para elegir un destino del fader. El destino que eliges queda
  fijado: **B2** lo suelta. En una pista de kit: Pad Level, Pad Pan, Pad Tune,
  Pad Attack, Pad Decay, Pad Cutoff, Kit Level. En todas las pistas: Mod Wheel,
  Track Level, Track Pan, Send A, Send B, Send C, Send D. En una pista de
  plug-in, de keygroup o MIDI: Pitch Bend, después de Mod Wheel.

En Pitch Bend, la parte ancha central del fader es sin bend. Cuando sueltas tus
notas y dejas el fader quieto un segundo, el bend vuelve al centro; pasa el
fader por el centro para volver a doblar. El plug-in debe responder al pitch
bend (Melodee Poly, PD y Chip lo hacen).

La luz del fader muestra el valor. Con **SEQ RECORD** activado, el fader graba
Motion.

---

Previous: [Looper](looper.md) · [Contents](../GUIDE.md) · Next: [MIDI y sincronización](midi-and-sync.md)
