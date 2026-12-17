# MIDI y sincronización

Previous: [Mezclador y efectos](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Proyectos y archivos](projects-and-files.md)

Pulsa **SHIFT** + **Pad 8** y abre **MIDI**. Gira la rueda hasta una fila. **K1**
la ajusta: su tarjeta (**VALUE**) muestra el valor de la fila. **−** / **+** lo
cambian de valor en valor. **MIDI panic** se hace con **Push**. **Push** en una
fila Remote CC la aprende: mueve un control del controlador, y la fila toma su CC
y **Remote channel** su canal. **B1** vuelve. La cabecera enciende **IN** y
**OUT** cuando pasa MIDI.

![MIDI Config](../../images/screens/midiconfig.png)

| Fila | Ajuste |
| --- | --- |
| MIDI port | External (los jacks MIDI) o USB |
| MIDI in channel | All o 1–16. Las notas de este canal tocan la pista elegida. |
| MIDI out channel | El canal de los pads y los clips |
| Track channel | Off o 1–16: el canal propio de la pista elegida. Toca esa pista sea cual sea la pista elegida, y las notas de la pista salen por él. |
| Track MIDI in | Dónde se oye el canal propio de la pista: Any, External o USB |
| Pad MIDI in | On u off: si las notas y la presión que entran tocan las pistas |
| Scale on white keys | On u off. En una pista Scale o Chords, las teclas blancas tocan la escala con la raíz en C4, y las teclas negras no tocan nada. Mira [Tocar la escala en las teclas blancas](#tocar-la-escala-en-las-teclas-blancas). |
| Pad MIDI out | Never, Always o Empty (solo envían notas los pads y las pistas sin sonido propio) |
| MIDI sync in / out | Off, MIDI Clock o MTC |
| MIDI thru | On u off |
| Receive program change | Off, Scene o Plug-in. Scene: un program change lanza esa escena, como un pad en Scenes. Plug-in: carga ese preset en el plug-in de la pista que toca. Mira el [ejemplo 5](#ejemplo-5-cambiar-presets-de-plug-ins-desde-un-controlador). |
| Send program change | On u off. On: cuando eliges un preset en una pista de plug-in, sale como un program change. Mira [Enviar program changes](#enviar-program-changes). |
| Remote channel | Off o 1–16: el canal de los Remote CC |
| Remote track CC | Elige una pista. El valor 0 es la pista 1. CC 102 de forma predeterminada. |
| Remote clip CC | Lanza un clip en la pista elegida. El valor 0 es A1. CC 103 de forma predeterminada. |
| Remote scene CC | Lanza una escena. El valor 0 es la primera escena. CC 104 de forma predeterminada. |
| Remote play CC | Off o un CC: una pulsación reproduce, y para mientras suena. Mira el [ejemplo 7](#ejemplo-7-empezar-y-parar-con-un-pedal). |
| Remote record CC | Off o un CC: una pulsación hace lo que hace **SEQ RECORD** |
| Remote loop record CC | Off o un CC: una pulsación graba, cierra, hace overdub o toca el bucle actual, como su pad superior en **LOOPER**. Con el Looper apagado, la primera pulsación lo enciende. Mira el [ejemplo 8](#ejemplo-8-manejar-el-looper-con-pedales). |
| Remote loop play CC | Off o un CC: una pulsación toca o para el bucle actual en el siguiente límite |
| Remote loop undo CC | Off o un CC: una pulsación deshace el último overdub, y la siguiente lo recupera |
| Remote next loop CC | Off o un CC: una pulsación pasa al siguiente bucle, de L1 a L4 y vuelta a empezar |
| Remote preset CC | Off o un CC: un mando que recorre los presets de la pista elegida. Mira el [ejemplo 6](#ejemplo-6-recorrer-presets-con-un-mando). |
| Remote preset knob | Cómo envía ese mando: Absolute, Binary offset, 2's complement, Signed bit o Signed bit 2 |
| CV/sync out | On u off: pulsos de reloj en la salida de sincronización. **CV/sync base** (1–8) y **CV/sync division** (1–24) fijan cuántos salen por negra. |
| MIDI panic | Push: termina todas las notas en todos los canales y puertos |

Las filas de takeover están en Settings, **KNOBS**, y **Reset factory
settings** en Settings, **SYSTEM**.

- **MIDI in**: notas, presión, CC 1 (rueda de modulación), la rueda de pitch, el
  pedal de sustain y otros CC, y All Notes Off, en todas las páginas y en todos
  los tipos de pista. Un kit toca la nota 36 como el pad A01. Las notas se
  graban con **SEQ RECORD**.
  - La rueda de pitch dobla las pistas de plug-in y los kits (2 semitonos en
    cada sentido en un kit). La rueda de modulación y la de pitch se graban como
    lanes de Motion en la pista elegida, y también la presión en una pista de
    plug-in o MIDI.
  - El pedal de sustain (CC 64) mantiene las notas de un kit. Las pistas de
    plug-in reciben todos los CC tal como llegan. Las pistas MIDI envían los CC
    y los program changes por su propio puerto y canal. Con **Receive program
    change** en **Scene**, los program changes que lanzan escenas no se
    reenvían.
  - Cada pista puede tomar su propio controlador. Elige la pista (**PAD BANK** +
    pad), fija **Track channel** y después **Track MIDI in**. La pista elegida,
    la sincronización, Thru y los program changes de escenas escuchan en
    **MIDI port**; el canal propio de una pista usa su Track MIDI in. Seq Record
    graba a la vez todas las pistas que toca un canal.
  - Los Remote CC se oyen desde cualquier puerto y no se pasan a las pistas. Un
    valor más allá de la última pista, clip o escena no hace nada.
  - En **Step Edit** y **Roll**, las teclas escriben notas como los pads (en Roll
    con **SEQ RECORD** preparado). Step Edit escribe en el cursor y avanza
    cuando se sueltan todas las teclas. Con un paso mantenido en los pads de
    Step Edit, las teclas que tocas van a ese paso.
- **MIDI clock in**: Start, Continue, Stop, Song Position y tempo. La cabecera
  muestra **EXT CLOCK**. Continue sigue desde la Song Position, contada a la
  velocidad de la pista elegida (mira [Velocidad de la pista](tracks.md#velocidad-de-la-pista)),
  como la cuenta **SHIFT** + **PLAY**. Mientras entra el reloj, él fija el
  tempo: girar el tempo o marcar con **TAP TEMPO** muestra un candado y
  **MIDI SYNC**. Pon **MIDI sync in** en **Off** para fijar el tempo en la MPC.
- **MTC in** (24, 25, 29,97 drop-frame y 30 fps): Perfect'OS sigue el timecode:
  la canción en Song, si no los clips. La cabecera muestra **EXT MTC**. Un cue
  con todo parado mueve el cursor de reproducción ahí, contado de la misma
  manera.
- **MIDI out**: pads, clips, el arpegiador, el MIDI clock (con Start, Continue,
  Stop y Song Position), MTC y el reloj CV. Lo que tocas (pads, teclas, MIDI in,
  el fader, los mandos) sale al instante. Los clips, el arpegiador y los relojes
  salen cuando se oye su sonido, de modo que el equipo externo suena a tiempo
  con las pistas propias de Perfect'OS.
  - Una pista con [MIDI FX](instrument-and-midi-tracks.md#midi-fx) envía el
    resultado de su cadena. Las notas que tocas en ella salen hasta 3 ms más
    tarde.

## Usar un controlador MIDI

Los ejemplos usan un Arturia MiniLab 3: 25 teclas, 8 pads en dos bancos, una
tira de pitch, una tira de modulación, 8 encoders, 4 faders y una entrada para
pedal de sustain. Cualquier controlador que envíe notas y CC funciona de la
misma manera.

Lo que envía el MiniLab 3 de fábrica. Los números de Shift y de pad de esta
sección son los botones propios del MiniLab 3, no los de la MPC.

| Control | Envía |
| --- | --- |
| Teclas | Notas en el canal 1. Para cambiar el canal, mantén el Shift del MiniLab 3 y pulsa una tecla: el primer F es el canal 1, cada tecla hacia arriba es uno más, hasta el canal 16. |
| Pads, banco A | Notas 36–43 en el canal 10 |
| Pads, banco B (Shift del MiniLab 3 + pad 2) | Notas 44–51 en el canal 10 |
| Tira de pitch | Pitch bend |
| Tira de modulación | CC 1 |
| Entrada de pedal | El CC del pedal (CC 64 para un pedal de sustain) |

### Conectarlo

El puerto USB-C de la MPC es para un ordenador; un controlador no se puede
enchufar en él.

- **Jack MIDI In**: conecta la salida MIDI Out de 5 pines del MiniLab 3 al jack
  MIDI In de la MPC con un adaptador MIDI de 5 pines a 3,5 mm. Alimenta el
  MiniLab 3 con un adaptador de corriente USB. Pon **MIDI port** en **External**.
- **A través de un ordenador**: enchufa el MiniLab 3 y la MPC al ordenador.
  Enruta el MiniLab 3 al puerto MIDI de la MPC en tu DAW o en tu app MIDI. Pon
  **MIDI port** en **USB**.

### Ejemplo 1: tocar la pista elegida

1. Pon **MIDI in channel** en **All**.
2. Elige una pista y toca las teclas. Dobla con la tira de pitch, usa la tira de
   modulación, mantén notas con el pedal de sustain.
3. Pulsa **SEQ RECORD** y **PLAY** para grabar. La tira de pitch y la tira de
   modulación se graban como lanes de Motion.

En **Step Edit**, cada tecla escribe una nota en el cursor. En **Roll**, para y
pulsa **SEQ RECORD**: entonces una tecla escribe en el cursor. Con **SEQ
RECORD** apagado, las teclas solo tocan.

#### Tocar la escala en las teclas blancas

1. Mantén **SAMPLE** en una pista de instrumento para ver **Keys**. Fija la raíz
   con **K1**, la escala con **K2** y la disposición en **Scale** o **Chords**
   con **K3**.
2. En **MIDI Config**, pon **Scale on white keys** en **On**.
3. Toca las teclas blancas. C4 toca la raíz, D4 la segunda nota de la escala, y
   así sucesivamente. Las teclas negras no tocan nada.

En una escala de siete notas, cada C toca la raíz. Una escala con menos o más
notas, como Minor pent, sigue por las teclas blancas a una nota por tecla. Con
la escala Chromatic, cada tecla toca lo que es. Los kits, y las pistas con la
disposición Chromatic, Drums o Prog, no cambian.

### Ejemplo 2: teclas en una pista de sintetizador, pads en un kit

Los pads envían las notas 36–51 en el canal 10, y un kit toca la nota 36 como el
pad A01. El banco A toca A01–A08 y el banco B toca A09–A16.

1. Elige la pista del kit. Pon **Track channel** en **10**.
2. Elige la pista del sintetizador o del plug-in. Pon **Track channel** en **1**.
3. Toca los pads y las teclas. Las dos pistas suenan, sea cual sea la pista
   elegida.
4. Pulsa **SEQ RECORD** y **PLAY**. Perfect'OS graba las dos pistas de una pasada.

### Ejemplo 3: dos controladores en un jack MIDI In

La MPC tiene un jack MIDI In. Para tocar dos controladores, únelos con una caja
merge MIDI y conecta su salida al jack MIDI In. Perfect'OS distingue los
controladores por el canal, así que cada uno necesita el suyo.

Esto parte del ejemplo 2: el MiniLab 3 toca un sintetizador (teclas, canal 1) y
un kit (pads, canal 10). Un segundo teclado toca una pista de bajo.

1. Pon el segundo teclado en el canal 2.
2. Elige la pista de bajo. Pon **Track channel** en **2**.
3. Toca los dos controladores. Las teclas, los pads y el segundo teclado tocan
   cada uno su propia pista, sea cual sea la pista elegida, y **SEQ RECORD**
   graba las tres pistas.

**Track MIDI in** distingue el jack MIDI In de un ordenador por USB-C: una pista
en **External** no oye las notas de su canal que vienen del ordenador, y una
pista en **USB** no oye el jack. La pista elegida, la sincronización, Thru y los
program changes de escenas escuchan solo en **MIDI port**.

### Ejemplo 4: cambiar pistas, clips y escenas desde el MiniLab 3

Crea un programa User en el MIDI Control Center de Arturia y envíalo al
MiniLab 3. Para elegirlo, mantén el Shift del MiniLab 3 y pulsa su pad 3: cada
pulsación recorre Arturia, DAW y los programas User en la pantalla del
MiniLab 3. Los nombres de las opciones pueden variar entre versiones del MIDI
Control Center.

| Control del MiniLab 3 | Ponlo a enviar | En Perfect'OS |
| --- | --- | --- |
| Fader 1 | CC 102, canal 16, rango 0–15 | Elige las pistas 1–16 |
| Pads 1–8, banco A | CC 103, canal 16, valores 0–7 | Lanza los clips A1–A8 en la pista elegida |
| Pads 1–8, banco B | CC 104, canal 16, valores 0–7 | Lanza las escenas 1–8 |

1. En Perfect'OS, pon **Remote channel** en **16**. **Remote track CC**,
   **Remote clip CC** y **Remote scene CC** ya son 102, 103 y 104.
2. Mueve el fader 1 para elegir una pista. Pulsa un pad del banco A para lanzar
   el clip de esa pista, o un pad del banco B para lanzar una escena. Los dos
   empiezan como dice Settings > **SEQ** > **Launch** (al instante si está
   parado).

Usa para Remote un canal en el que no toque ninguna pista. Los Remote CC no
llegan a las pistas. Con **Receive program change** activado, un pad que envía
Program Change lanza esa escena.

### Ejemplo 5: cambiar presets de plug-ins desde un controlador

Pon **Receive program change** en **Plug-in**. Un program change carga entonces
un preset en el plug-in de la pista que toca, como lo haría una nota en el mismo
canal: la pista con ese **Track channel**, si no la pista elegida. Funciona con
plug-ins VST3, VST2, CLAP, LV2 y de MPC, también con plug-ins que ignoran los
program changes MIDI.

| Mensaje | Carga |
| --- | --- |
| Program 1 (enviado como 0) | El primer preset |
| Program 2–128 | Los presets siguientes, en el orden en que los recorre la rueda en **PRESETS** |
| Bank Select CC 32 = 1, y después program 1 | El preset 129 |
| Bank Select CC 0 = 1, CC 32 = 0, y después program 1 | El preset 16385 |

1. Elige la pista del plug-in.
2. En el controlador, envía el program 5. La pantalla muestra **Program 5** y el
   nombre del quinto preset.
3. Pulsa **SHIFT** + **B2** (**PRESETS**) para ver el preset en la lista.

El banco se mantiene en ese canal hasta el siguiente Bank Select. Un program más
allá del último preset muestra **No preset** y no cambia nada. El plug-in de una
pista congelada conserva su preset.

Los program changes que llegan deprisa, de un botón **PROG +** mantenido o de un
mando que envía uno por paso, no se ponen en cola. Termina de cargarse el preset
en curso y después se carga el último enviado. Un program change suelto se carga
al instante.

### Ejemplo 6: recorrer presets con un mando

Aprende un mando del controlador como **Remote preset CC**. Girarlo a la derecha
carga el siguiente preset de la pista elegida, a la izquierda el anterior, en
cualquier página.

1. Abre **MIDI** (**SHIFT** + **Pad 8**). Gira la rueda hasta **Remote preset
   CC**.
2. Pulsa **Push**. La fila muestra **Learning**.
3. Gira el mando despacio a la derecha y suéltalo. La pantalla muestra el CC, el
   canal y cómo envía el mando. **Remote channel** se fija en el canal del mando.
   Los giros que siguen después no hacen nada hasta que el mando ha descansado un
   momento.
4. Elige una pista de plug-in y gira el mando. La pantalla muestra el nombre de
   cada preset. El preset se carga cuando el mando se detiene.

| Pista | El mando recorre |
| --- | --- |
| Plug-in | Sus presets, como hace la rueda en **PRESETS** |
| MIDI | **PROGRAM** 1–128, enviado al instante |

Si el mando recorre en sentido contrario o se salta pasos, pon **Remote preset
knob** como envía el controlador:

| Remote preset knob | El controlador envía | Por ejemplo |
| --- | --- | --- |
| Absolute | Su posición, 0–127 | Un mando con topes. Deja de recorrer en los extremos. |
| Binary offset | 65 un paso a la derecha, 63 un paso a la izquierda | Los encoders del MiniLab 3 en Relative1, los mandos del SMK-37 en el modo DAW REL |
| 2's complement | 1 un paso a la derecha, 127 un paso a la izquierda | Los encoders del MiniLab 3 en Relative2 |
| Signed bit | 1 un paso a la derecha, 65 un paso a la izquierda | |
| Signed bit 2 | 65 un paso a la derecha, 1 un paso a la izquierda | |

Usa un encoder sin fin en un modo relativo: sigue recorriendo en las dos
direcciones. **Push** otra vez en la fila detiene el aprendizaje. El aprendizaje
también se detiene a los 10 segundos, o cuando sales de **MIDI**.

### Ejemplo 7: empezar y parar con un pedal

Aprende un pedal (un footswitch en un teclado o en un controlador MIDI que envía
un CC) como **Remote play CC**. Cada pulsación empieza entonces la reproducción,
y la siguiente la para, mientras tus manos siguen en las teclas.

1. Abre **MIDI** (**SHIFT** + **Pad 8**). Gira la rueda hasta **Remote play CC**.
2. Pulsa **Push**. La fila muestra **Learning**.
3. Pulsa el pedal. La pantalla muestra el CC y el canal. **Remote channel** se
   fija en el canal del pedal.
4. Pulsa el pedal para reproducir. Púlsalo otra vez para parar.

Aprende un segundo pedal o botón como **Remote record CC** de la misma manera.
Una pulsación prepara la grabación, graba o detiene la grabación, como hace
**SEQ RECORD**.

Una pulsación es un valor de 64 o más. Soltar el pedal (un valor por debajo de
64) no hace nada. Un pedal puesto en modo latch envía 127 en una pulsación y 0
en la siguiente, así que actúa una de cada dos pulsaciones: ponlo en momentáneo.
Los Remote CC no llegan a las pistas, así que usa un pedal distinto del pedal de
sustain, u otro canal.

### Ejemplo 8: manejar el Looper con pedales

1. Abre **MIDI** (**SHIFT** + **Pad 8**). Gira la rueda hasta **Remote loop
   record CC**.
2. Pulsa **Push** y después pulsa el pedal. La fila muestra su CC.
3. Haz lo mismo con **Remote loop play CC**, **Remote loop undo CC** y **Remote
   next loop CC**, si tienes más pedales. Todos deben enviar en el mismo canal.
4. Pulsa el pedal de grabar. Si el Looper está apagado, lo enciende; pulsa otra
   vez para grabar. Las pulsaciones siguientes cierran el bucle, hacen overdub y
   lo tocan.

Un bucle espera a **PLAY** mientras la reproducción está parada, como desde los
pads, así que empieza antes la reproducción, o aprende también **Remote play
CC**.

Los pedales funcionan en todas las páginas, sobre el último bucle usado (L1 al
principio). Ningún pedal vacía un bucle: para eso, mantén su pad inferior en
**LOOPER**. Un CC hace una sola función: una fila que lo aprende se lo quita a
la fila que lo tenía.

### Enviar program changes

Pon **Send program change** en **On**. Cuando eliges un preset en una pista de
plug-in, Perfect'OS lo envía desde **MIDI port** en el canal de la pista: su
**Track channel**, si no **MIDI out channel**. Un controlador con pantalla o un
segundo instrumento en ese canal puede entonces seguirlo.

| Enviado | Valor |
| --- | --- |
| Bank Select MSB (CC 0) | El banco ÷ 128 |
| Bank Select LSB (CC 32) | El resto del banco ÷ 128 |
| Program change | El lugar del preset en el banco, 1–128 |

Los números son los mismos que en **Receive program change**: el preset 1 es el
banco 0, program 1, y el preset 129 es el banco 1 (CC 32 = 1), program 1. Girar
la rueda en **PRESETS** o el mando de presets solo envía el preset en el que te
detienes. Un program change que entró por MIDI no se reenvía.

---

Previous: [Mezclador y efectos](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [Proyectos y archivos](projects-and-files.md)
