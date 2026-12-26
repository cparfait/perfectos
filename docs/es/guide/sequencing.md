# Secuenciación

Previous: [Pistas de audio](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Song](song.md)

## Escenas

Un clip son las notas y el Motion de una pista. Una escena es un conjunto de
clips, uno por cada pista. Hasta la versión 0.4.5, Perfect'OS llamaba patrón
a un clip y secuencia a una escena.

Las escenas vienen desactivadas por defecto: cada pista toca el clip en el
que la pones, y nada más lo cambia. Para usar escenas, pon [Settings](settings.md) >
**SEQ** > **Scenes** en **On**. Con **Scenes** apagado:

- **SEQ** abre Clips. No hay página Scenes, y **B1** se queda en Clips.
- Un clip que lanzas y un mute que pones no se guardan en ninguna escena. La
  cabecera de Clips no muestra ninguna escena, las celdas no muestran **S1**
  y la lista de pistas no muestra ≠.
- **SHIFT** + pad con **SEQ** mantenido lanza un clip, igual que un pad.
- Apagar **Scenes** deja cada pista donde está. Lo que guardan las escenas
  del proyecto se queda en el archivo y vuelve cuando enciendes **Scenes**.

Durante una lección, Perfect'OS pone **Scenes** en **On** y **Launch** en
**Next bar** (mira [Cuándo empieza un lanzamiento](#cuándo-empieza-un-lanzamiento)),
así que todo responde en el compás siguiente. Cuando termina la lección, los
dos ajustes vuelven a como los tenías (mira [Lecciones](basics.md#lecciones)).

El resto de esta sección es para **Scenes** activado.

Una escena guarda un clip para cada pista, o guarda la pista apagada. Lanzar
una escena pone cada pista en su clip cuando termina la escena que suena,
como en la app original (mira
[Cuándo empieza un lanzamiento](#cuándo-empieza-un-lanzamiento)).

- La escena que lanzaste en último lugar es la escena activa. Cuando lanzas
  un clip en una pista (en Clips, o con **SEQ** mantenido), la escena activa
  lo guarda.
- Una escena nueva no guarda nada: lanzarla no cambia ningún clip, y todas
  las pistas siguen sonando. El primer clip que lanzas en ella guarda los
  clips de todas las pistas tal como suenan ahora.
- **SEQ** + **STOP** apaga la pista seleccionada en la escena activa. Se
  detiene donde empezaría un lanzamiento. Pulsa **SEQ** + **STOP** otra vez, o
  lanza uno de sus clips, para volver a encenderla.
- Una escena guarda los mutes de las pistas. Silencia una pista (**MUTE** +
  pad) y la escena activa la guarda silenciada. Lanzar una escena silencia y
  reactiva sus pistas según los guarda, cuando empiezan sus clips. Una pista
  para la que la escena no guarda nada conserva su mute.
- Los clips se comparten. Cuando dos escenas guardan el mismo clip, una
  edición cambia las dos. Para cambiar solo una, copia el clip (mantén un pad
  y pulsa otro) y lanza la copia. Una copia de escena (**SHIFT** + **ERASE**
  en Scenes) recibe copias de los clips.
- Las acciones de seguimiento, las cadenas y la canción no cambian lo que
  guarda una escena.

### Cuándo empieza un lanzamiento

Mientras suena, [Settings](settings.md) > **SEQ** > **Launch** decide cuándo
empieza un lanzamiento:

- **Clip end** (el valor por defecto, como en la app original): un clip que
  lanzas empieza cuando termina el clip que suena en su pista. Una escena
  empieza cuando termina el clip más largo que suena en cualquier pista. Todas
  sus pistas empiezan juntas, con el tempo y los mutes de la escena. Una pista
  apagada con **SEQ** + **STOP** también se detiene ahí.
- **Next bar**: el lanzamiento empieza en el compás siguiente.

Un lanzamiento siempre empieza en una línea de compás. Cuando la longitud de
un clip no son compases enteros, el lanzamiento empieza en la primera línea de
compás después de que el clip termine. Mientras un lanzamiento espera, su
celda o su pad parpadea, la barra de posición es ámbar y el aviso lleva un
reloj. Pulsa otro pad para cambiar lo que viene a continuación. Con la
reproducción detenida, un lanzamiento empieza al instante.

Las cadenas, el resultado de VARY, una toma nueva, una captura, un deshacer y
un clip abierto en Song empiezan en el compás siguiente. Mientras suena la
canción, Seq Record escribe un lanzamiento donde empieza (mira [Song](song.md)).

Pulsa **SEQ** para abrir las páginas de escenas. **B1**–**B3** son **SCENES**
(**CLIPS** con Settings > SEQ > **Scenes** apagado), **ROLL** y **MOTION**.
**SEQ** abre la última página abierta en la pista seleccionada (Scenes, o
Clips con **Scenes** apagado, hasta que abras otra). En una de estas páginas,
**SEQ** va a Scenes (a Clips con **Scenes** apagado). **SHIFT** + **SEQ** abre
Step Edit (mira [Los editores de clip](#los-editores-de-clip)).

**Scenes** muestra las 16 escenas del banco, dispuestas como los pads: el pad
1 abajo a la izquierda, el pad 13 arriba a la izquierda. Pulsa un pad para
lanzar su escena en el compás siguiente (al instante si está detenido). Mira
[La página Scenes](#la-página-scenes) para el resto de la página.

![Scenes](../../images/screens/scenes.png)

## Clips

Pulsa **B1** otra vez en Scenes para abrir **Clips**. El punto largo bajo
**B1** indica cuál de las dos páginas está abierta. Clips es la página para
una pista: úsala para elegir el clip que toca la pista en la escena activa.

**Clips** muestra los 16 clips de la pista seleccionada en el banco a la
vista, dispuestos como los pads. Pulsa un pad para lanzar el clip de esa
celda solo en la pista seleccionada. La escena activa lo guarda. La cabecera
muestra la escena activa (**SCENE 2**), con su nombre si lo tiene. Cuando hay
sitio, la cabecera muestra también el banco (**BANK A**) y Rec Quantize: un
imán con **ON** u **OFF**. Una pista a otra velocidad muestra su velocidad
(**×2**) a la derecha.

![Clips](../../images/screens/patterns.png)

Cada celda muestra:

- El nombre del clip: su banco y su pad, de **A1** a **H16**. Todas las
  páginas y avisos nombran un clip así. ▶ cuando suena. Un reloj y un anillo
  parpadeante cuando está en cola (mira
  [Cuándo empieza un lanzamiento](#cuándo-empieza-un-lanzamiento)).
- Un tinte cuando el clip tiene notas.
- Una flecha cuando el clip tiene una acción de seguimiento.
- Las escenas que guardan el clip: **S1 S2**, o **S1 +2** si son más. Una
  edición del clip las cambia todas.

El lado derecho lista las ocho pistas a la vista: la dirección de la pista (▶
adelante, ◀ **REV**, un dado **RND**), el clip que toca cada una, la
velocidad de la pista cuando no es ×1, y una barra de progreso (– cuando no
suena nada). **OFF** marca una pista que está apagada en su escena. Una marca
≠ muestra una pista que no está en el clip que la escena activa guarda para
ella (una acción de seguimiento, una cadena o Song la movió). Pulsa la rueda
para devolverlas todas a su sitio. Los pads se iluminan como las celdas.

| Control | Acción |
| --- | --- |
| Pad | Lanza el clip de la pista seleccionada (mira [Cuándo empieza un lanzamiento](#cuándo-empieza-un-lanzamiento); al instante si está detenido). |
| Mantener un pad + pad | Copia el clip. Pulsa **PAD BANK** entre los dos para copiar a otro banco. |
| **ERASE** + pad | Borra el clip: sus notas y su Motion (un deshacer). |
| **ERASE** solo | Borra del mismo modo el clip de la pista seleccionada. |
| **SHIFT** + **ERASE** | Copia un clip: pulsa el clip, y luego el sitio al que va (en esta pista o en otra). |
| **SHIFT** + pad | Las funciones **SHIFT** impresas. |
| Rueda | Selecciona la pista anterior / siguiente. |
| **SHIFT** + rueda | Mueve el cabezal un paso de la rejilla. Con la reproducción detenida, esto fija desde dónde continúa **SHIFT** + **PLAY**. |
| Pulsar la rueda | Lanza otra vez la escena activa: cada pista vuelve al clip que guarda. |
| **PAD BANK** | Banco de clips A–H. Los LED de banco lo muestran. |
| **−** / **+** | Selecciona la pista anterior / siguiente. |
| **K1** | Longitud del clip: Free, de 1 a 16 compases de uno en uno, y luego 24, 32, 48, 64, 96 y 128 compases. **Free** está para un clip vacío: la primera toma fija la longitud (mira [Longitud libre](#longitud-libre)). **SHIFT**: la longitud en semicorcheas, de 1 a 64 (hasta cuatro compases de 4/4). La tarjeta muestra una longitud que no son compases enteros en semicorcheas: **7/16**. Las notas más allá de una longitud más corta se conservan y vuelven a sonar cuando el clip es más largo. |
| **K2** | Rejilla (Q): de 1/4 a 1/64, con tresillos. **SHIFT**: compás: el del proyecto, o con un tempo para cada clip el propio del clip seleccionado (mira [Tempo](#tempo)). |
| **K3** | Swing del clip de la pista seleccionada (50–75 %, 50 % es recto): cada nota más cercana a un paso de cada dos de la rejilla suena así de tarde. **K3** de Time Correct fija el mismo swing. El swing de todas las pistas está en [Tempo](#tempo). **SHIFT**: la velocidad de la pista, de ×1/64 a ×4 (mira [Velocidad de la pista](tracks.md#velocidad-de-la-pista)). El nivel del metrónomo está en [Tempo](#tempo). |
| **SHIFT** + **LOOP** | La dirección de la pista: **FWD**, **REV** o **RND** por turnos (mira [Dirección de la pista](tracks.md#dirección-de-la-pista)). |
| **SHIFT** + **B1** | **SCENE**: el tempo y el nombre de la escena activa. No con **Scenes** apagado. |
| **SHIFT** + **B2** | **FOLLOW**: la acción de seguimiento del clip seleccionado. |
| **SHIFT** + **B3** | **VARY**: la ficha de variaciones. |

**SHIFT** + **B1** o **B2** otra vez vuelve a las tarjetas del clip. **B1**
va a Scenes (con **Scenes** apagado, **B1** se queda en Clips).

**SHIFT** + **PLAY** continúa desde donde se detuvo la reproducción: el punto
de la pista seleccionada en su clip, también en una pista a otra velocidad.

**VARY**

![VARY](../../images/screens/patternsvary.png)

- Gira la rueda para elegir Thinner, Busier, Humanised, Reversed, Octave up u
  Octave down. Octave up y Octave down no están disponibles en un kit. El
  título de la ficha nombra el clip al que va el resultado (**Into A3**).
- **K1** fija la cantidad de Thinner, Busier y Humanised. Su tarjeta sigue a
  la vista bajo la ficha.
- Pulsa la rueda o **B3** (**DO IT**) para escribir el resultado en el
  siguiente clip vacío. Suena desde el compás siguiente. **B1** (**BACK**)
  cierra la ficha.

## Mantener SEQ

Mantén **SEQ** en cualquier página. Los pads pasan a ser los clips de la pista
seleccionada, como en Clips:

- El clip que suena está brillante, un clip en cola parpadea, los clips con
  notas están tenues.
- Pulsa un pad para lanzar ese clip en la pista seleccionada (mira
  [Cuándo empieza un lanzamiento](#cuándo-empieza-un-lanzamiento); al instante si está
  detenido). Las demás pistas siguen sonando. Un clip vacío empieza con la
  misma longitud que el que suena. La escena activa lo guarda.
- Cada pad que pulsas lanza su clip: suena el último pulsado.
- Para hacer una **cadena** de clips (hasta ocho), mantén el primer pad y
  pulsa los demás por orden. Cada uno suena una vez, y luego el siguiente.
  Un pad que pulses después lanza su clip y termina la cadena.
- **SHIFT** + pad lanza esa **escena** en todas las pistas, como en Scenes.
  Mientras **SHIFT** está mantenido, los pads y la ficha muestran las
  escenas. Mantén el pad de la primera escena y pulsa otros para hacer una
  cadena de escenas. Cada escena suena lo que dura el clip de la pista
  seleccionada en ella, y luego empieza la siguiente.
- Para copiar un clip, usa **SHIFT** + **ERASE** (abajo), o mantén un pad y
  pulsa otro en Clips sin mantener **SEQ**.
- **ERASE** + pad borra las notas y el Motion del clip (un deshacer).
  **SHIFT** + **ERASE** copia un clip: pulsa el clip, y luego el sitio al que
  va.
- **−** / **+** lanzan el clip anterior / siguiente.
- Para lanzar escenas con **SEQ** + pad y clips con **SEQ** + **SHIFT** + pad,
  pon **Seq + pad** en **Scenes** en [Settings](settings.md) > **SEQ**. Una
  cadena de clips es entonces **SEQ** + **SHIFT** + pad mantenido + pad.
- **STOP** apaga la pista seleccionada donde empezaría un lanzamiento (con
  **Scenes** activado, en la escena activa). Púlsalo otra vez para volver a
  encender la pista.
- **K1**–**K3** fijan la longitud, la rejilla y el swing del clip de la pista
  seleccionada. La rueda fija el tempo. Púlsala para cambiar entre BPM
  enteros y décimas.
- **B1**–**B3** abren Scenes (Clips con **Scenes** apagado), Roll y Motion.
- **PAD BANK** recorre los bancos A–H (**SHIFT**: hacia atrás).
- **SEQ RECORD** empieza una toma nueva en el siguiente clip vacío de la
  pista. Mientras suena, la grabación empieza al instante y la toma empieza
  en el compás siguiente. Las notas que toques antes de ese compás van al
  último compás de la toma.
- **SAMPLE RECORD** congela o descongela clips. Mira
  [Congelar una pista](tracks.md#congelar-una-pista).

Pasados 0,3 segundos, la ficha muestra los clips de la pista seleccionada y el
tempo. El clip que suena está iluminado, el que suena a continuación parpadea,
y con una cadena un número pequeño en un pad indica su posición en la cadena.
Con **SHIFT** mantenido, la ficha muestra las escenas, y **OWN** muestra una
pista que no está en el clip que la escena activa guarda para ella. **NOW**
**OFF** muestra una pista que está apagada en la escena activa.

![SEQ mantenido: la ficha](../../images/screens/seqchain.png)

## Grabar

1. Selecciona una pista y un clip.
2. Pulsa **SEQ RECORD**. Con la reproducción detenida, esto arma la grabación.
3. Pulsa **PLAY**. Empieza la grabación. Mientras suena, **SEQ RECORD**
   graba al instante.
4. Pulsa **SEQ RECORD** otra vez para detener la grabación. La reproducción
   continúa.

![Grabación armada](../../images/screens/recarmed.png)

La grabación se suma a las notas que ya hay en el clip. Cada toma es un paso
de deshacer. Gira un mando mientras grabas para grabarlo como Motion. En Chop,
los pads de slices también graban (mira
[Grabar slices](kits-and-sampling.md#grabar-slices)).

- **SHIFT** + **Pad 4**: cuenta previa activada o desactivada. Un pad
  golpeado en la última semicorchea de la cuenta previa se graba al principio
  de la toma, siempre que lo mantuvieras.
- **SHIFT** + **TAP TEMPO**: metrónomo Off, On o Rec (solo mientras se
  graba).
- **SHIFT** + **Pad 10**: **Rec Quantize** activado o desactivado, como en la
  MPC original. Las notas caen en la Q del clip (**K2** en Clips). Mientras la
  grabación está armada, la cabecera lo muestra en rojo: un imán y **Q 1/16**
  (la Q del clip), o **Q OFF**. La cabecera de Clips también muestra un imán
  con **ON** u **OFF** cuando hay sitio. Los mutes y los solos tienen su
  propio ajuste, **Mute quantize** (mira [Mute y solo](basics.md#silenciar-y-solo)).
- Mantén **PLAY** mientras suena: Fill. Suenan las notas con una condición
  FILL.
- **ERASE** + **SEQ RECORD** en un kit: borra todas las notas del pad
  seleccionado (un deshacer).

### Longitud libre

Un clip nuevo es **Free**: no fijas su longitud antes de grabar. La tarjeta
**K1** muestra **Free**.

1. Selecciona un clip vacío. **K1** muestra **Free**.
2. Pulsa **SEQ RECORD** y toca. El clip crece un compás cada vez. La tarjeta
   muestra **A1 FREE** y los compases hasta ahora.
3. Pulsa **SEQ RECORD** otra vez, o **STOP**. El clip termina al final del
   compás que está sonando, y hace bucle desde ahí.

- Si se pulsa en la primera corchea de un compás, el clip termina en la línea
  de compás que acaba de pasar. Lo que tocaste después de la línea pasa al
  principio.
- Cuando otras pistas tocan clips con notas, un clip nuevo toma la longitud del
  más largo de ellos, y **K1** muestra esa longitud. Para grabarlo en Free, gira
  **K1** por debajo de 1 compás: la tarjeta muestra **Free**, y la toma crece desde
  el compás que está sonando. El clip sigue en Free cuando lo lanzas otra vez.
- Un clip que lanzas en Clips o con **SEQ** mantenido toma la longitud del
  clip que suena, como antes.
- Gira **K1** hasta un número de compases, o usa Half o Double Seq, para fijar
  la longitud tú mismo. En un clip vacío, gira **K1** por debajo de 1 compás
  para volver a Free.
- Una toma sin nada grabado deja el clip en Free. Un deshacer quita la toma y
  vuelve a dejar el clip en Free.
- Un clip crece hasta 128 compases como máximo. Mientras suena la canción, las
  tomas no crecen.

**Recall** (**SHIFT** + **SEQ RECORD**): Perfect'OS conserva siempre las notas
que tocas, grabes o no. Recall mete la última frase en clips: cada pista que
tocó pasa al clip que toca cuando ese está vacío, y si no, a su siguiente
clip vacío, y esos clips empiezan a sonar. En un proyecto nuevo, una improvisación
cae en A1. Es un paso de deshacer. En [Settings](settings.md) (**SEQ**),
**Capture bars** fija cuántos compases toma Recall y **Capture quantize**
cómo coloca las notas.

Mientras suena la canción, **SEQ RECORD** también escribe en la canción los
clips que lanzas. Mira [Grabar en la canción](song.md#grabar-en-la-canción).

## Los editores de clip

**B2** (**ROLL**) y **B3** (**MOTION**) abren los editores de clip. Pulsa
**SHIFT** + **SEQ** para **Step Edit**, en cualquier página.

La cabecera de Roll, Motion y Step Edit nombra el clip que editan (**B4**).
Mientras la pista toca otro clip (un lanzamiento espera al final del clip),
está en ámbar, y a su lado ▶ y el clip que oyes: **B4** **▶A1**. En una pista
que está apagada, el chip no tiene la parte ▶ y se dibuja como un contorno.
Las tarjetas que pertenecen a un clip también lo nombran: **B4 LENGTH**,
**B4 Q**.

Un teclado MIDI que toca la pista escribe notas en Roll y Step Edit como los
pads: en Roll con **SEQ RECORD** armado, en Step Edit siempre.

**Roll**

Roll es un piano roll. En un kit, cada fila es un pad.

![Roll](../../images/screens/roll.png)

- Gira la rueda para recorrer las notas de un paso, de grave a agudo, y luego
  pasar al paso siguiente. **−** / **+** recorren el acorde del paso, y luego
  mueven la altura del cursor un semitono.
- La nota bajo el cursor es blanca y su nombre aparece en la cabecera. La regla
  muestra el lugar del cursor con el color de la pista: compás, tiempo y paso
  (**3.4.2**).
- Para escribir notas con los pads, detén la reproducción y pulsa **SEQ
  RECORD** (su luz parpadea). Un pad escribe entonces una nota en el cursor,
  de un paso de duración. Pulsa **SEQ RECORD** otra vez cuando termines.
  **PLAY** mientras parpadea empieza una grabación.
- Con **SEQ RECORD** apagado, con la reproducción detenida o no, un pad solo
  toca su sonido y mueve el cursor a su fila. Sobre una nota que empieza en el
  cursor, elige esa nota.
- **PAD BANK** sube los pads una octava (**SHIFT**: baja).
- **K1** longitud, **K2** velocity, **K3** probabilidad de la nota bajo el
  cursor. **SHIFT** + **K1**: adelanta o atrasa la nota.
- Mantén un pad sobre la nota bajo el cursor y gira **K1**–**K3** para fijar
  carriles de Motion en ella. Mantén también **ERASE** y gira un mando para
  borrar la fijación de ese mando. La nota se queda.
- **ERASE** pulsado solo borra la nota bajo el cursor. **ERASE** + pad borra
  todas las notas de la tecla de ese pad (un deshacer).
- Pulsa la rueda para ver la ficha de la nota: acento, slide, ligadura y
  borrar como tarjetas. Una luz después de la palabra de una tarjeta está
  encendida mientras la nota la tiene. Gira la rueda para elegir una y
  púlsala. **B1** la cierra.
- Pulsa **B2** (**ROLL**) otra vez para ver las tarjetas **TRIG** de la nota:
  **K1** ratchet, **K2** ramp, **K3** condición de trig, como en Step Edit.
  La tecla pasa entonces a decir **TRIG**. Púlsala otra vez para volver. El
  **HERE** del menú tiene el mismo cambio: **TRIG CARDS** y **NOTE CARDS**.
  Roll conserva las tarjetas en las que lo dejaste: mientras sean las
  tarjetas **TRIG**, **B2** dice **TRIG** también en Scenes, Clips, Motion,
  MOD y MACRO.
- En un kit con 16 Levels activado, Roll muestra el pad de 16 Levels, con una
  fila por cada altura. Las filas se nombran a partir de la nota propia del
  sample cuando la tiene.

**Notas marcadas**: mantén **SHIFT** y gira la rueda para marcar notas una a
una. La cabecera muestra cuántas (**4 SEL**). Para marcar todas las notas de
un pad, mantén el pad, y luego pulsa **SHIFT**: se marcan todas sus notas en
el clip, sumadas a las notas ya marcadas. Mantén más pads para marcar también
las suyas. Repetirlo las quita. Con **SEQ RECORD** armado, un pad pulsado en
un sitio vacío no escribe ninguna nota si **SHIFT** llega mientras está
mantenido. En un pad con chop cuya nota bajo el cursor toca un slice, el primer **SHIFT**
marca las notas de ese slice, el segundo todas las notas del pad, el tercero
ninguna. Suelta **SHIFT**, y los controles actúan sobre todas las notas
marcadas:

![Notas marcadas en Roll](../../images/screens/rollmarks.png)

- La rueda las mueve un paso. **SHIFT** + rueda las mueve una fila.
- **−** / **+** las mueven una octava.
- **K1** y **K3** fijan su longitud y su probabilidad.
- **SHIFT** + **K1** (**NUDGE**) las adelanta o atrasa todas el mismo número
  de ticks, fuera de la rejilla. La tarjeta muestra a qué distancia está de su
  línea de rejilla la nota bajo el cursor (o la primera nota marcada).
  Cuando una nota saldría del clip o caería sobre otra nota de su fila, no se
  mueve nada.
- **K2** mueve sus velocities juntas: 60, 85 y 100 subidas 10 pasan a ser 70,
  95 y 110. La tarjeta muestra la más baja y la más alta (**60-100**). Se
  detiene cuando la más alta llega a 127 o la más baja a 1.
- **SHIFT** + **K2** (**VEL RAMP**) hace una rampa de su velocity de la
  primera a la última. En 0 todas toman la velocity de la primera nota, así
  que **K2** las fija entonces todas en un mismo valor.
- **ERASE** + rueda las acerca a la rejilla, un cuarto del camino con cada
  clic.
- **ERASE** las borra. **MUTE** las silencia (se dibujan huecas); púlsalo otra
  vez para que suenen.
- **NOTE REPEAT** recorre su ratchet: 2, 3, 4, 6, 8, off.
- **SHIFT** + **ERASE** las copia. Mueve el cursor y pulsa la rueda para
  pegarlas ahí.
- Toca **SHIFT** para borrar las marcas.

**SELECT**: para marcar notas que no están juntas, toca **SHIFT** dos veces
rápido. La cabecera muestra **SELECT**, y las marcas que tenías se quedan. La
rueda y **−** / **+** mueven el cursor y dejan las notas marcadas donde están;
pulsa la rueda para marcar la nota bajo el cursor, o para desmarcarla. Toca
**SHIFT** una vez para salir de **SELECT**: las notas marcadas toman entonces
los controles como arriba.

Los botones impresos actúan sobre las notas marcadas, o si no, sobre la nota
bajo el cursor. También funcionan en Step Edit:

- **CHOP** parte cada nota en dos.
- **SHIFT** + **CHOP** pone las notas en legato: cada una dura hasta la
  siguiente.
- **SHIFT** + **LOOP** las invierte (sin ninguna marcada, las notas a la
  vista).
- **SHIFT** + **NOTE REPEAT** escribe como notas el arpegio de la pista sobre
  cada acorde. No en pads de kit.
- **LOOP** toca una y otra vez solo los compases a la vista (en Roll con
  notas marcadas, sus compases), también en una pista a otra velocidad. Se
  detiene cuando pulsas **LOOP** otra vez, sales del editor, o seleccionas
  otra pista u otro clip.

**Follow**: con **Follow** fijado en [Settings](settings.md) (**SEQ**), Step
Edit y Roll siguen al cabezal mientras suena el clip:

- **Off**: la vista se queda donde la dejaste.
- **Page**: cuando el cabezal sale del compás a la vista, entra a la vista el
  compás siguiente. El cursor conserva su sitio en el compás.
- **Step**: el cursor va a cada paso a medida que suena.

Mientras sigue, la rueda no mueve el cursor. Detén la reproducción para
moverlo. Mientras mantienes un paso o una nota, o hay una ficha abierta, la
vista se queda quieta.

**Note preview**: con **Note preview** activado en [Settings](settings.md)
(**SEQ**, activado al principio), una nota que escribes o mueves sin tocarla
se oye una vez:

- Step Edit en modo STEPS: un paso que fijas con un pad, y un paso mantenido
  después de girar la rueda (su nueva altura, o en un kit el pad al que se
  movió).
- Roll: las notas marcadas después de moverlas arriba o abajo (**SHIFT** +
  rueda, **−** / **+** una octava) o de pegarlas (pulsar la rueda).

Un movimiento con la rueda se oye cuando la rueda se detiene. Los pads y las
teclas MIDI se oyen mientras los tocas, con el ajuste activado o no.

**Step Edit**

Pulsa **SHIFT** + **SEQ** para abrir **Step Edit**, el editor de pasos.
Muestra el compás del cursor: las notas de cada paso se apilan por altura y
crecen más con la velocity. Los golpes de un ratchet van uno al lado de otro.
Un paso puede mostrar un punto de acento, un arco de ligadura, un signo de
slide, un cuadrado de fijación, un anillo de condición y la marca del cabezal.
El paso del cursor es ámbar. Los compases del clip son bloques al pie. El panel
de abajo muestra los pads mantenidos, o las notas del paso y el paso
siguiente. La cabecera muestra **STEP** y **BAR**.

![Step Edit](../../images/screens/stepedit.png)

Los pads tienen dos modos. **SHIFT** + **B1** (**PADS**) cambia entre ellos.
El LED de **PADS** está encendido en modo **STEPS**. Cada pista conserva su
modo: Step Edit se abre en el modo en que lo dejaste en la pista
seleccionada. Cargar un proyecto empieza todas las pistas en modo PLAY.

Modo PLAY (entrada paso a paso):

- Toca un pad o un acorde. Se escribe en el cursor. El cursor avanza cuando
  sueltas los pads.
- **B2** (**REST**) avanza sin escribir. **B3** (**BACKSPACE**) retrocede y
  quita ese paso.
- La rueda mueve el cursor por todos los compases.
- **K1** longitud, **K2** velocity (Played usa tu velocity), **K3**
  probabilidad de lo que escribe un pad.
- Después de que un pad escribe, **K1**–**K3** fijan la nota de ese pad en su
  paso, con su propia longitud, velocity y probabilidad: un piano al 100 % y
  una voz al 50 % pueden compartir un paso. El pad siguiente vuelve a empezar
  con los valores de arriba. Mover el cursor con la rueda, **REST** o
  **BACKSPACE** devuelve esos valores.
- **ERASE** + pad borra todos los eventos de ese pad (un deshacer). **ERASE**
  pulsado solo borra la nota del cursor.

Modo STEPS:

![Modo STEPS](../../images/screens/stepeditsteps.png)

- Los pads son los 16 pasos del compás del cursor para un sonido. En un kit o
  una pista Drums es el último pad que golpeaste; mantén **SAMPLE** y pulsa un
  pad para elegir otro. En un sintetizador es la última nota. La cabecera
  muestra **STEPS** y el nombre del sonido.
- Pulsa un pad para fijar o borrar un paso. Los pads iluminan los pasos del
  compás.
- **Mantén un paso** y gira **K1**–**K3** para fijar carriles de Motion en él
  (una fijación de parámetro). Gira la rueda para cambiar su altura; en un kit
  esto mueve la nota al pad siguiente.
- **Borrar una fijación**: mantén el paso, mantén luego **ERASE** y gira el
  mando de la fijación. Las notas del paso y sus otras fijaciones se quedan.
  **SHIFT** + **−** recupera la fijación.
- **K1** longitud, **K2** velocity, **K3** probabilidad del paso. En un kit,
  **SHIFT** + **K1** (**LANE**) fija la longitud del carril del pad. Mira
  [Carriles con longitud propia](#carriles-con-longitud-propia).
- **ERASE** + pad borra el paso. **ERASE** pulsado solo borra el paso del
  cursor.

![Una fijación de paso](../../images/screens/stepslock.png)

En los dos modos:

- **B1** recorre los conjuntos de tarjetas: **NOTE**, **LOCK** (los carriles
  de Motion fijados en el paso del cursor; **ERASE** + mando borra uno),
  **TRIG**, en un kit o keygroup **SOUND** (mira
  [El sonido propio de un paso](#el-sonido-propio-de-un-paso)) y, en un kit o en un
  carril de Drums, **EUCLID**.
- **TRIG**: **K1** ratchet (1–8 golpes), **K2** ramp, **K3** condición de trig
  (Always, n:m, Fill, First, Pre, Nei y sus opuestas). En un kit, **SHIFT** +
  **K2** fija la rampa de afinación de un pad.
- **EUCLID**: **K1** golpes, **K2** pasos, **K3** rotación. **SHIFT** + **K1**
  fija la longitud del carril.
- **SHIFT** + **B2** (**TIE**) liga las notas del cursor con el paso
  siguiente. Púlsalo otra vez para desligar.
- **SHIFT** + **B3** (**INSERT**) pone un paso vacío en el cursor y mueve el
  resto más tarde. Las notas del último paso se salen por el final.
- Por lo demás, **SHIFT** + **K1**–**K3** fijan la longitud del clip en
  semicorcheas (la tarjeta **STEPS**, hasta 64), la Q y el compás.
- **−** / **+** cambian la octava (en un kit, el banco).
- Pulsar la rueda, **SEQ** o **SHIFT** + **SEQ** vuelven a Scenes, Clips, Roll
  o Motion, la que se abriera en último lugar en la pista.

![SHIFT mantenido en Step Edit](../../images/screens/stepeditshift.png)

### El sonido propio de un paso

En una pista de kit o de keygroup, **B1** en Step Edit tiene un cuarto
conjunto de tarjetas, **SOUND**. Fija lo que toca el paso del cursor, o el
paso mantenido en modo STEPS. En un kit actúa sobre la nota del carril (la
del último pad).

| Tarjeta | Valores |
| --- | --- |
| **K1** **SOUND** | **PAD** (el sample propio del pad), o cualquier sample de un pad de kit o de keygroup del proyecto. El paso lo toca a través de su propio pad: la afinación, la envolvente, el filtro, los Pad FX y los envíos del pad. |
| **K2** **SLICE** | **PAD** (toda la región), un slice del chop del sample, o **RND** (un slice al azar en cada golpe). |
| **K3** **PLAY** | **PAD** (como lo toca el pad), **FWD**, **REV**, o **RND** (hacia delante o invertido al azar en cada golpe). |

- **ERASE** + mando devuelve esa tarjeta a **PAD**.
- Un paso con un sample propio tiene un anillo alrededor de su nota. Los
  extremos de una nota muestran **PLAY**: apuntando hacia atrás para **REV**,
  hacia delante para **FWD**, a los dos lados para **RND**.
- El panel muestra de dónde viene el sonido (su pista y su pad), su nombre, y
  el sample entero con el slice del paso iluminado.
- **RND** elige igual cada vez que el clip suena desde el principio, así que
  una impresión o un render suena como lo oíste.

**SAMPLE SELECT** en Step Edit con un paso mantenido (o en las tarjetas
**SOUND**) pone los sonidos en los pads:

| Control | Acción |
| --- | --- |
| Pad | El paso toca el sample de ese pad. Se oye una vez. |
| **−** / **+** | La pista cuyos pads se muestran (kits y keygroups). |
| **PAD BANK** | El banco A–H (**SHIFT**: hacia atrás). |
| Rueda | El sonido siguiente o anterior de todas las pistas. |
| **B1** (**CLEAR**) | El paso vuelve a tocar su propio pad: **SOUND**, **SLICE** y **PLAY** vuelven a **PAD**. |
| **B2** (**SLICES**) | Los pads pasan a ser los slices del sample del paso. Pulsa un pad para fijar **SLICE**. |
| **SAMPLE SELECT** o pulsar la rueda | Vuelve a los pasos. |

Un paso conserva el sample, no el pad: un pad al que se cargue después otro
sample deja el paso como está.

**Alargar el clip**: cuando el cursor está en el último compás, aparecen un
**+** y una flecha en el borde derecho. El clip puede crecer.

1. Gira la rueda más allá del último paso, o pulsa **REST**, o sigue
   escribiendo. El cursor pasa a un compás nuevo. Sus pasos son contornos y la
   cabecera muestra **NEW BAR**.
2. Escribe un paso ahí: un pad en modo PLAY, un pad en modo STEPS, o una tecla
   de un teclado MIDI. El clip crece hasta el final de ese compás. El paso y
   la nueva longitud son un deshacer.

- Deja vacío el compás nuevo y el clip se queda como estaba. Sigue girando más
  allá y el cursor vuelve al paso 1.
- En modo STEPS, los pads más allá del final del clip se iluminan tenues,
  como los pasos vacíos. Pulsa uno para hacer crecer el clip.
- Un clip crece hasta 128 compases como máximo.

![Un compás nuevo en Step Edit](../../images/screens/stepeditspare.png)

![Las tarjetas TRIG](../../images/screens/stepsratchet.png)

![Las tarjetas EUCLID](../../images/screens/stepseuclid.png)

**Motion**

Motion lista todos los carriles del clip que contienen movimientos de mandos
grabados, uno por fila: el nombre del carril a la izquierda, su línea a lo
largo del clip a la derecha. La cabecera muestra cuántos carriles contiene el
clip. Un carril cuya ranura de efecto se ha vaciado después también aparece,
con su ranura y su parámetro (**FX 2 PARAM 1**), para poder borrar sus puntos.
Para grabar Motion, gira un mando mientras **SEQ RECORD** está activado, en
cualquier página. Un movimiento grabado sobre otro más antiguo lo reemplaza:
los puntos antiguos desaparecen mientras el mando se mueve, y se quedan donde
lo dejas quieto. En una pista de plug-in o MIDI, la presión del pad también
se graba, un carril **PRESSURE** por cada nota (**PRESSURE C4**). Un clip sin
ninguno muestra **No motion**.

El carril activo tiene la fila alta. **K1**–**K3** son su grupo de tres
carriles (carriles 1–3, 4–6 y así sucesivamente), cada uno marcado con el
color de su mando; las demás filas son grises. Se ven siete filas a la vez.
Con más, la lista sigue al carril activo, y una flecha con un número indica
cuántos carriles hay debajo.

| Control | Qué hace |
|---|---|
| **−** / **+** | El carril anterior o el siguiente. Pasado **K3**, los tres carriles siguientes pasan a los mandos. |
| **K1**–**K3** | Gira: ese carril pasa a ser el activo. Con **SEQ RECORD** activado, el movimiento se graba en él. El carril de un pad de kit selecciona ese pad. |
| Pad (kit) | Toca el pad y pone su primer carril como activo. Los pads con Motion están iluminados, el pad del carril activo en blanco. |
| Rueda | Recorre los puntos del carril activo. La cabecera muestra dónde está el punto bajo el cursor y su valor. |
| **ERASE** (detenido) | Borra el punto bajo el cursor. |
| **ERASE** mantenido (sonando) | Borra los puntos del carril activo a medida que el cabezal pasa por ellos, mostrados en rojo. Suelta para parar. Un deshacer. |
| **ERASE** + **K1**–**K3** | Borra de una vez el carril de ese mando. **SHIFT** + **−** lo recupera. |

Para borrar un punto:

1. Elige el carril con **−** / **+**, su mando o su pad.
2. Gira la rueda para recorrer los puntos del carril. El punto bajo el cursor
   es blanco.
3. Pulsa **ERASE**. El punto desaparece, y el cursor pasa al siguiente.

En un kit, los mutes de los pads también se graban. Con **SEQ RECORD**
activado, mantén **MUTE** y pulsa un pad: el mute pasa al clip en el carril
**MUTE** del pad, activado o desactivado, sin pasos intermedios. Cada vuelta
del clip empieza con los mutes tal como los pusiste, y **STOP** los devuelve a
su sitio. El carril aparece en Motion como **A05 MUTE**; gira su mando para
silenciar o reactivar ahí el pad.

El mute de una pista entera se graba del mismo modo, en cualquier tipo de
pista. Con **SEQ RECORD** activado, abre el mezclador, mantén **MUTE** y pulsa
el pad de la pista. El mute pasa al clip que toca esa pista, sea cual sea la
pista seleccionada, y aparece en el Motion de esa pista como **TRACK MUTE**.
Un deshacer retira toda la grabación, con los mutes de todas las pistas. El
mezclador y los pads muestran el mute que oyes, y **MUTE** + pad lo cambia.
Las pistas congeladas y los clips vacíos no admiten mutes, y los solos no se
graban.

Flex Beat también se graba. Con **SEQ RECORD** activado, pulsa un pad en Flex
Beat (**SHIFT** + **PAD FX**): el efecto pasa al carril **FLEX BEAT** de la
pista seleccionada, y **K3** a su carril **FLEX MIX**. Cada vuelta del clip
empieza con Flex Beat en Empty y la mezcla tal como la pusiste, y **STOP**
devuelve las dos cosas a su sitio. Con Loop activado, un efecto que sigue
sonando cuando el clip da la vuelta recibe un punto al principio, para que
siga sonando. Un One Shot suena hasta el final de su compás. Los dos carriles
cambian el master, así que úsalos en una pista cada vez: cuando dos pistas los
tienen, cuenta el último punto. Un pad que pulsas a mano suena hasta el
siguiente punto del carril.

![Motion](../../images/screens/motion.png)

También puedes dibujar Motion a mano, como puntos unidos por líneas rectas,
sin **SEQ RECORD**. Mantén **SHIFT** y pulsa **B3** (**DRAW**) para activar o
desactivar el modo de dibujo. Mientras está activado, la cabecera muestra
**DRAW** y dónde está el cursor, y la luz de la tecla está encendida mientras
mantienes **SHIFT**.

Los puntos van en el carril activo. Para empezar un carril nuevo, gira antes
su parámetro, en cualquier página: con el modo de dibujo activado, Motion lo
lista como una fila vacía, y **SHIFT** + **B3** lo pone como activo. En un
clip sin Motion todavía, el primer carril que se ofrece es la afinación del
último pad del kit, y si no, el primer favorito de la pista.

| Control | Qué hace en el modo de dibujo |
|---|---|
| Rueda | Mueve el cursor un paso de Q cada vez. Se detiene en cada punto del carril por el camino, y llega hasta el final del clip: un punto ahí es el valor al que llega el carril cuando el clip da la vuelta. |
| **PUSH** | Añade un punto en el cursor, con el valor que tiene el carril ahí. El carril va en línea recta desde él hasta el punto siguiente. Antes del primer punto el carril mantiene el valor del primer punto, y después del último, el del último. |
| **PUSH** sobre un punto | Lo cambia entre una línea hasta el punto siguiente y un escalón que se mantiene (los puntos grabados se mantienen). Los puntos de un carril **MUTE** o **FLEX BEAT** siempre se mantienen. |
| **K1**–**K3** | Con **SEQ RECORD** apagado: fija el valor del punto bajo el cursor. La tarjeta muestra el valor del punto. El fader hace lo mismo cuando sigue a ese mando. |
| **SHIFT** + rueda | Mueve el punto bajo el cursor a lo largo del clip. |
| **ERASE** | Borra el punto bajo el cursor. |

Los puntos rellenos son puntos con línea, los puntos con anillo son puntos
que se mantienen. Cada edición es un paso de deshacer.

![Puntos de Motion](../../images/screens/motionpoints.png)

**B3** tiene tres páginas: **MOTION**, **MOD** y **MACRO**. Pulsa **B3** otra
vez para recorrerlas. El punto largo bajo la tecla indica cuál está abierta.
**B1** y **B2** siguen siendo **SCENES** (**CLIPS** con Scenes apagado) y
**ROLL** (o **TRIG**) en las tres.

- **MOD**: ocho moduladores. Cada uno es un LFO (sincronizado o libre) o un
  envelope follower de una pista o de un bus. Mueve hasta cuatro parámetros
  en cualquier parte del proyecto.
- **MACRO**: ocho macros. Cada una gira hasta ocho parámetros a la vez, cada
  uno entre su propio valor bajo y su valor alto.
- **SHIFT** + **B3** (**ADD**) asigna el último mando que giraste al
  modulador o a la macro a la vista.
- **−** / **+** seleccionan el modulador o la macro. Gira la rueda para elegir
  un destino. Pulsa la rueda o **ERASE** para quitarlo.

| Página | **K1** | **K2** | **K3** |
| --- | --- | --- | --- |
| **MOD** | Modulador 1–8 | Rate (un follower: rise) | La profundidad del destino |
| **MOD**, **SHIFT** | Off, LFO o Follow | Forma del LFO, o la fuente del follower | Free o Sync (un follower: fall) |
| **MACRO** | Macro 1–8 | Su valor | El extremo alto del destino |
| **MACRO**, **SHIFT** | | | El extremo bajo del destino |

![Un modulador LFO](../../images/screens/modlfo.png)

## Carriles con longitud propia

En un kit, el carril de cada pad puede hacer bucle con una longitud propia,
más corta que el clip. Un carril de charles de 6 pasos en un clip de 16 pasos
da vueltas por su cuenta frente a los demás pads.

![Un carril de 6 pasos](../../images/screens/stepslane.png)

1. Pulsa **SHIFT** + **SEQ** para abrir Step Edit.
2. Pulsa **SHIFT** + **B1** (**PADS**) para el modo STEPS.
3. Mantén **SAMPLE** y pulsa el pad cuyo carril quieres ajustar.
4. Mantén **SHIFT** y gira **K1** (**LANE**) para fijar la longitud del carril
   en pasos. **All** es la longitud del clip.

La cabecera muestra la longitud del carril (**LANE 6**). Los pasos más allá de
su final están oscuros, y el cabezal da la vuelta con el carril.

| Control | Acción |
| --- | --- |
| **SHIFT** + **K1** en modo STEPS | Fija la longitud del carril: de 1 paso a **All**. |
| **SHIFT** + **K1** en las tarjetas **EUCLID** | Lo mismo. |

- El carril empieza con el clip, y luego hace bucle por su cuenta. Las
  condiciones de trig cuentan las vueltas propias del carril.
- **SEQ RECORD** y Note Repeat escriben las notas del carril donde el carril
  las toca.
- Time Correct y el feel del clip mantienen las notas del carril dentro del
  carril.
- Las notas más allá del final del carril se conservan pero no suenan.

## Clips de longitudes raras

El clip de cada pista hace bucle con su propia longitud. Un clip de 7
semicorcheas en una pista frente a uno de 16 en otra da vueltas frente a él:
una polimetría entre pistas.

1. En Clips, selecciona la pista.
2. Mantén **SHIFT** y gira **K1** para fijar la longitud en semicorcheas, de 1
   a 64. La tarjeta muestra **7/16**.

- El clip empieza en el compás en el que se lanza, y luego hace bucle por su
  cuenta.
- Para compases enteros, gira **K1** sin **SHIFT**.

## Time Correct

Pulsa **SHIFT** + **Pad 14**. Time Correct cambia cómo suena el clip sin
mover las notas, hasta que lo aplicas.

![Time Correct](../../images/screens/timecorrect.png)

- **K1** intensidad, **K2** rejilla (**Q**, en **K2** como en Clips), **K3**
  el swing del clip, el mismo swing que **K3** en Clips. La intensidad acerca
  las notas a la rejilla; el swing suena con cualquier intensidad.
- **SHIFT** + **K1** humanizar, **SHIFT** + **K2** humanizar la velocity,
  **SHIFT** + **K3** cantidad de groove.
- **ERASE** + un mando devuelve ese valor a su valor por defecto.
- Los pads tocan los sonidos de la pista, así que oyes el ritmo mientras
  giras.
- **−** / **+** van al clip anterior o siguiente de la pista.
- **B3** (**QUANTIZE**) lo apaga y lo enciende, para comparar.
- **SHIFT** + **B2** (**ALL**) aplica los mismos ajustes a los demás clips de
  la pista.
- **B1** (**APPLY**) mueve las notas adonde Time Correct las toca, con las
  velocities que oyes, y devuelve Time Correct a off. El clip suena igual, y
  Roll y Step Edit muestran las notas en la rejilla. Deshacer lo revierte.
  **APPLY** aparece mientras Time Correct cambia el clip.
- Pulsa **SHIFT** + **Pad 14** otra vez para cerrarlo.

### Tomar el groove de otro clip

![Time Correct con B2 mantenido](../../images/screens/timecorrectgroove.png)

1. Mantén **B2** (**GROOVE**). Los pads y la pantalla muestran los clips de la
   pista: el clip del groove iluminado, el clip que estás corrigiendo en
   blanco, los clips con notas tenues.
2. Pulsa un pad. El ritmo y los acentos de su clip suenan sobre tus notas al
   instante. Pulsa el mismo pad otra vez para quitar el groove.
3. Pulsa **PAD BANK** para el siguiente banco de clips, **−** / **+** para los
   clips de otra pista.
4. Suelta **B2**. Los pads vuelven a tocar los sonidos de la pista, y la
   pantalla muestra **GROOVE** con el nombre del clip.

Un clip escrito en la rejilla (entrada paso a paso, o grabado con Rec Quantize
activado) da un groove solo de acentos: sus notas no tienen ritmo que tomar.

## Mitad y doble

| Control | Acción |
| --- | --- |
| **SHIFT** + **Pad 2** (Half Seq) | Reduce a la mitad la longitud del clip. Lo que hay en la segunda mitad se quita. |
| **SHIFT** + **Pad 3** (Double Seq) | Duplica la longitud del clip. La mitad nueva es una copia de la primera, o está vacía: **Double Seq** en [Settings](settings.md) (**SEQ**). |
| **SHIFT** + **Pad 6** (Half Speed) | Cada nota al doble de distancia del principio y el doble de larga. La longitud se mantiene: las notas que quedan más allá del final se quitan. |
| **SHIFT** + **Pad 7** (Double Speed) | Cada nota a la mitad de distancia del principio y la mitad de larga. La longitud se mantiene. |

El Motion y los punches de Pad FX conservados van con las notas. Cada uno es
un paso de deshacer.

## Escenas y acciones de seguimiento

Una escena guarda un clip, o apagado, para cada pista (mira
[Escenas](#escenas)). Clips muestra la escena activa en su cabecera.

- En Clips, pulsa la rueda para lanzar otra vez la escena activa: cada pista
  vuelve al clip que guarda, con el tempo de la escena.
- **SHIFT** + **B1** (**SCENE**): **K1** fija el tempo de la escena activa
  (por debajo de 30 es None), **K2** su color. Pulsa la rueda para ponerle
  nombre a la escena. Pulsa **ERASE** para borrar la escena (un deshacer). La
  cabecera muestra **SCENE** y el número de la escena, y su nombre.

![SCENE](../../images/screens/patternsscene.png)

**SHIFT** + **B2** (**FOLLOW**) fija la **acción de seguimiento** del clip
seleccionado: lo que hace el clip después de haber sonado un tiempo.

![FOLLOW](../../images/screens/patternsfollow.png)

- **K1** (**FOLLOW**): Next, Previous, Any, Again, Stop o Return. **Return**
  vuelve al clip que tocaba la pista antes de este, esté donde esté: ponlo en
  un fill, lanza el fill, y la pista vuelve sola. Un fill lanzado desde otro
  clip puesto en Return vuelve al clip anterior a los dos. Si la pista estaba
  apagada o detenida antes, vuelve a quedar en silencio. Si no había tocado
  nada antes, el clip sigue sonando.
  Next, Previous y Any recorren los clips de la pista que tienen notas. Un clip
  vacío también cuenta cuando tiene su propia acción de seguimiento: la pista está
  en silencio tanto como diga **AFTER**. Con **Scenes** activado, Next y Previous
  también se detienen en un clip vacío que una escena guarda junto a clips con notas
  de otras pistas. Sin una acción de seguimiento propia, la pista se queda ahí en
  silencio hasta que lanzas una escena o un clip.
- **K2** (**AFTER**): después de 1–64 compases, o de 1–64 reproducciones.
- **K3** (**CHANCE**): la probabilidad de la primera acción. **SHIFT** + **K1**
  (**OR**) fija la segunda acción.
- Pulsa la rueda para poner la acción de seguimiento en el clip en el que está
  cada una de las demás pistas.

### La página Scenes

Con **Scenes** activado, **SEQ** abre **Scenes**. En Clips, pulsa **B1**.

- Los pads son las 16 escenas del banco, dispuestas como los pads. Pulsa un
  pad para lanzar su escena (mira
  [Cuándo empieza un lanzamiento](#cuándo-empieza-un-lanzamiento)). **PAD BANK**
  recorre los bancos.
- Una celda está teñida cuando la escena guarda clips, y lisa cuando no guarda
  nada (es nueva). Un guion marca una escena que solo guarda silencio: todas
  las pistas apagadas o en un clip vacío.
- **ERASE** + pad borra la escena: vuelve a no guardar nada y pierde su
  nombre, su tempo y su color. Deshacer la recupera.
- **SHIFT** + **ERASE**, y luego dos pads: copia la primera escena sobre la
  segunda. La copia recibe el nombre, el tempo, el color y los mutes. Cada
  clip que guarda la escena se copia en el siguiente clip libre de la pista
  (vacío, no guardado por ninguna otra escena y que no esté en la canción),
  para que las dos escenas se puedan editar por separado. Una pista sin clip
  libre guarda el mismo clip en las dos: el aviso dice cuántos
  (**2 CLIPS SHARED**). Un deshacer. Pulsa **ERASE** para parar.
- La escena lanzada en último lugar es la escena activa. La rueda fija su
  tempo (por debajo de 30 es None). **SHIFT** + rueda fija su color: su celda
  y su pad se iluminan con él. Pulsa la rueda para ponerle nombre. **ERASE** la
  borra.
- **Into the song**: mantén la rueda para abrir el menú y pulsa **INSERT INTO
  SONG**. Song se abre con la escena activa, para colocarla con una pulsación
  (mira [Insertar una escena](song.md#insertar-una-escena)).
- **Scene colour**: mantén la rueda para abrir el menú y pulsa **COLOUR** (en
  Clips: **SCENE COLOUR**). Los pads se iluminan con los 16 colores. Pulsa un
  pad, o gira la rueda, para elegir un color para la escena activa. **B3**
  (**DONE**) o una pulsación lo conserva (un deshacer). **B1** (**BACK**)
  conserva el color que tenía. **B2** (**NONE**) le quita el color.
- **K1**–**K3** fijan la acción de seguimiento del clip seleccionado, como en
  **FOLLOW**. **SHIFT** + **K1** fija la segunda acción. **SHIFT** + **B3**
  (**ALL**) pone la acción de seguimiento en el clip en el que está cada una
  de las demás pistas. En Basic no hay acciones de seguimiento: **K1**–**K3**
  fijan la longitud, la rejilla y el swing del clip de la pista seleccionada,
  como en Clips.
- **−** / **+** seleccionan la pista. Las marcas de la derecha son las pistas:
  brillante en el clip que guarda la escena activa, tenue en otro clip, rojo
  cuando está silenciada, un cuadrado cuando está apagada, un anillo rojo
  cuando una acción de seguimiento la ha detenido.
- **SHIFT** + **B2** (**CAPTURE**), y luego un pad: esa escena guarda los
  clips que suenan ahora (una pista detenida se guarda apagada), como un
  deshacer. No se copia ninguna nota. **B1** (**CANCEL**) para antes de elegir
  un pad.

## Tempo

Toca **TAP TEMPO** para fijar el tempo tocando. Con **BPM per clip** activado, los
toques fijan los BPM del clip que suena, y la pantalla muestra cuál:
**A2 · 128.5 BPM**. Mantén **TAP TEMPO** y gira la
rueda para fijarlo en BPM enteros, como en la app original: la página
**Tempo** se muestra mientras mantienes, y vuelve cuando sueltas.

Mantén **TAP TEMPO** medio segundo sin girar para abrir la página Tempo y
mantenerla abierta. Mantén **TAP TEMPO** otra vez ahí para cerrarla.

![Tempo](../../images/screens/tempo.png)

- **K1** tempo, **K2** swing de todas las pistas, **K3** nivel del click. Se
  suma al swing propio de cada clip (**K3** de Clips).
- La cabecera muestra la tonalidad del proyecto (fundamental y escala).
  Fíjala en [Keys](instrument-and-midi-tracks.md#keys) (**K1**, **K2**) o con
  [16 Levels](kits-and-sampling.md#16-levels) de tipo Scale (**K2**, **K3**).
- **B1** reduce a la mitad el tempo, **B3** lo duplica. **B2** (**CLICK**)
  pone el metrónomo en Off, On o Rec. Su sonido está en Settings > **SEQ** >
  **Metronome**.
- La rueda cambia el tempo de 0,1 en 0,1 BPM, **−** / **+** de 1 en 1 BPM.
- Pulsa la rueda para cambiar entre un tempo para el proyecto y un tempo para
  cada clip.
- Con un tempo para cada clip, cada clip también puede tener su propio
  compás: **SHIFT** + **K2** en Clips lo fija para el clip seleccionado en
  todas las pistas (la tarjeta dice **A3 TIME SIG**). El clip lanzado en
  último lugar fija los tiempos y compases del metrónomo. Un clip que nunca
  fijaste suena en el compás del proyecto, y Song cuenta sus compases en el
  del proyecto.

![SHIFT en Clips: A2 STEPS y el TIME SIG propio de A2](../../images/screens/patternssteps.png)

Cada cambio de tempo es un paso de deshacer: un giro de **K1** o de la rueda,
o una pulsación de **B1**, **B3**, **−** / **+** o **TAP TEMPO**.

---

Previous: [Pistas de audio](audio-tracks.md) · [Contents](../GUIDE.md) · Next: [Song](song.md)
