# Song

Previous: [Secuenciación](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)

Pulsa **SHIFT** + **Pad 12** para abrir **Song**. Púlsalo otra vez en Song para
cerrarlo. Las teclas propias de Song siguen siendo sus acciones: **B1**
(**EXPORT**), **B2** (**MUTE**) y **B3** (**PLACE**, o **DUPLICATE** en un
clip). Cada pista tiene una lane. Cada lane contiene copias de los clips de esa
pista, colocadas en la línea de tiempo. En esta página, una copia colocada es un
clip, y el clip propio de la pista que toca (de A1 a H16, los que hay en Clips)
es su clip de origen. La cabecera muestra el compás y el tiempo del cursor, y el
bucle.

![Song](../../images/screens/song.png)

| Control | Acción |
| --- | --- |
| Rueda | Mueve el cursor un compás. |
| Pads | Eligen una lane. Una pista vacía abre sus [tarjetas de pista nueva](tracks.md#crear-una-pista-nueva) y después vuelve a Song. |
| **K1** | Zoom (4–64 compases). |
| **K2** / **K3** | El clip de origen y la longitud del clip siguiente (1–128 compases), o los del clip bajo el cursor. **K2** recorre los clips de origen de la pista que tienen notas y el siguiente vacío (A1, A2 … H16). |
| **PAD BANK** | Muestra las 16 pistas a la vez, o vuelve a las lanes de la pista elegida. Con todas las pistas a la vista, copiar, colocar y borrar un rango de bucle funciona en todas las pistas. |
| **B3** | Coloca en el cursor un clip con el clip de origen de **K2** y la longitud de **K3**. El cursor pasa al final del clip, donde irá el siguiente. En un clip: lo duplica justo después de sí mismo, con el cursor en la copia. |
| **B2** (**MUTE**) | Silencia o activa el clip. La luz de la tecla está encendida mientras el clip está silenciado. |
| **SHIFT** + **B2** (**MOTION**) | Abre el clip de origen en la página Motion. |
| **SHIFT** + **B3** (**OWN CLIP**) | Da al clip su propia copia de su clip de origen. |
| **SHIFT** + **B1** (**JAMS**) | Los jams que tocaste fuera de Song, para colocarlos tras el final de la canción (mira [Jam capture](#jam-capture)). |
| Pulsar la rueda | Abre las notas del clip: Roll, o Step Edit en un kit. En tiempo vacío, coloca un clip, como hace **B3**. Con una parte en la mano: la coloca en el cursor. |
| Rueda mantenida | El Menu, con **COPY PART** (mira [Secciones](#secciones)) y, en un clip, **MOVE CLIP** (mira [Mover un clip](#mover-un-clip)). |
| **CHOP** | Divide el clip en el cursor. |
| **ERASE** | Borra el clip. Con un rango de bucle: quita sus compases (mira [Secciones](#secciones)). |
| **SHIFT** + **ERASE** | Copia el clip, colocado justo después de sí mismo. Con un rango de bucle: copia sus compases. |
| **NOTE REPEAT** | Repite el clip hasta el siguiente marcador. |
| **LOOP** | Púlsalo en el primer compás, mueve el cursor, púlsalo en el último compás: ese es el bucle. En un clip, púlsalo dos veces sin mover el cursor para hacer un bucle de los compases del clip. Con un bucle activado, una pulsación lo desactiva. |
| **SHIFT** + pulsar la rueda | Añade un marcador. En un marcador: le pone nombre. |
| **−** / **+** | Saltan entre marcadores (sin marcadores, entre bordes de clips). |
| **PLAY** | Reproduce la canción desde el cursor. |
| **SHIFT** + **PLAY** | Con la canción parada: la continúa desde el compás en que se paró. Si la canción ha sonado hasta el final: la reproduce desde el compás 1. |

Cada edición de un clip es un paso de deshacer. Mientras suena el bucle, cada
vez que da la vuelta el clip de cada pista toca su clip de origen desde donde
va la canción, de modo que un bucle dentro de un clip más largo se mantiene a
tiempo. Un clip que cambias mientras suena se oye desde el siguiente compás.

Un clip que termina a mitad de su clip de origen detiene sus sonidos en su
final: los samples one-shot y las notas mantenidas no siguen sonando en el
compás siguiente. Un clip que termina al final de su clip de origen los deja
apagarse solos. Un clip silenciado justo después los detiene.

**Lane de tempo**: **SHIFT** + **K1** (**BAR TEMPO**) fija el tempo desde el
compás del cursor. Gíralo por debajo de 30 (**Off**) para quitar ese punto.
**SHIFT** + **K2** (**SHAPE**) hace que el cambio sea un **Step** en su compás o
una **Ramp** desde el punto anterior. Antes del primer punto suena el tempo del
proyecto: al pulsar una escena que tiene su propio tempo, lo cambia. Con
puntos, la lane se muestra sobre las pistas con el tempo en el cursor.

![La lane de tempo](../../images/screens/songtempo.png)

## Mover un clip

1. Pon el cursor en el clip.
2. Mantén la rueda para abrir el Menu y elige **MOVE CLIP**. El cursor pasa al
   primer compás del clip y la cabecera muestra **MOVE** y sus compases.
3. Gira la rueda hasta el nuevo primer compás. **−** y **+** saltan entre
   marcadores. El clip muestra dónde caería.
4. Pulsa la rueda o pulsa **B3** (**PLACE**).

![Un clip en la mano en Song](../../images/screens/songmove.png)

Un clip se mueve en su propia pista y nada más se desplaza. Solo cae en
compases libres: sobre otro clip tiene un contorno rojo, y al colocarlo dice
**Bars not free**. **B1** (**CANCEL**) o **ERASE** dejan el clip donde estaba, y
también lo hace el pad de otra pista. El movimiento es un paso de deshacer.

## Insertar una escena

Pon una escena entera en la canción, en todas las pistas a la vez. Esto necesita
Settings > **SEQ** > **Scenes** en **On**.

1. En [Scenes](sequencing.md#la-página-scenes), pulsa el pad de la escena.
2. Mantén la rueda para abrir el Menu y pulsa **INSERT INTO SONG**. Song se abre
   con el cursor al final de la canción. La cabecera muestra lo que tienes en la
   mano: **VERSE · 4 BARS**.
3. Gira la rueda hasta el compás que quieras, o pulsa **−** / **+** para saltar
   entre marcadores. Para añadirla al final, deja el cursor donde está.
4. Pulsa la rueda, o pulsa **B3** (**PLACE**). Lo que hay en el cursor y después
   se desplaza para hacer sitio, en todas las pistas. El cursor pasa al final de
   la parte: pulsa otra vez para colocarla una vez más.
5. Pulsa **B1** (**CANCEL**) o **ERASE** para soltarla. Salir de Song también lo
   hace.

![Una escena en la mano en Song](../../images/screens/songinsert.png)

- La parte dura lo que el clip con notas más largo de la escena, en compases
  enteros. Los clips más cortos se repiten.
- Cada pista recibe un clip que toca el clip que la escena guarda para ella. Una
  pista que está apagada, o en un clip vacío, no recibe ninguno. Una pista
  silenciada en la escena recibe un clip silenciado.
- Los clips propios de la escena son los clips de origen: edita uno y cambian
  los dos. **SHIFT** + **B3** (**OWN CLIP**) da a un clip su propia copia de su
  clip de origen.
- El nombre de la escena, o **SCENE** y su número, se convierte en un marcador.
  Si se coloca dos veces seguidas, recibe un solo marcador.
- El tempo propio de la escena pasa a la lane de tempo. Lo que viene después
  conserva el tempo que tenía.
- Una escena sin tempo sigue al tempo de la canción. Colocada donde la canción
  aún no tiene ningún punto de tempo, conserva el tempo que oyes al pulsar su
  pad, si otra escena tiene un tempo propio.
- El rango de bucle se desplaza con los compases en que está.
- Cada colocación es un paso de deshacer. Si no queda sitio (256 clips o 999
  compases), no cambia nada y la pantalla dice **Song full**.

## Secciones

**COPY PART** copia la parte que hay en el cursor, desde su marcador hasta el
siguiente (o el final de la canción), en todas las pistas:

1. Pon el cursor en la parte.
2. Mantén la rueda para abrir el Menu y pulsa **COPY PART**. La cabecera muestra
   el nombre y los compases de la parte.
3. Mueve el cursor y pulsa la rueda, o pulsa **B3** (**PLACE**), como con una
   escena.

Los marcadores y los cambios de tempo de la parte vienen con ella. En una
canción sin marcadores, la canción entera es una sola parte.

El rango de bucle marca cualquier otra sección para copiar o quitar.

1. Mueve el cursor al primer compás de la sección y pulsa **LOOP**. Mueve el
   cursor a su último compás y pulsa **LOOP** otra vez. La cabecera muestra
   **LOOP** con los compases.
2. Pulsa **PAD BANK** para trabajar en todas las pistas (la cabecera muestra
   **ALL**), o déjalo para trabajar en la pista elegida.
3. Pulsa **SHIFT** + **ERASE** para copiar la sección. La cabecera muestra
   **COPY** y sus compases.
4. Mueve el cursor y pulsa la rueda, o pulsa **B3** (**PLACE**). Lo que hay en el
   cursor y después se desplaza para hacer sitio. Pulsa otra vez para colocar
   otra copia a continuación, por ejemplo para alargar una parte. Pulsa **B1**
   (**CANCEL**) o **ERASE** para parar.

Para quitar una sección, fija el rango de bucle y pulsa **ERASE**. Lo que viene
después retrocede para cerrar el hueco. Con todas las pistas a la vista, los
marcadores y los puntos de tempo también se mueven, y una copia trae los suyos.
Cada colocación y cada borrado es un paso de deshacer.

Si reproduces desde un compás posterior al rango de bucle, la canción sigue
hasta el final y se para.

## Grabar en la canción

Con **SEQ RECORD** activado mientras suena la canción, cada clip que lanzas se
coloca en la canción.

1. Pulsa **PLAY** en Song. La canción suena desde el cursor.
2. Pulsa **SEQ RECORD**.
3. Lanza clips o escenas: en Clips, en Scenes, o con **SEQ** mantenido. Cada
   lanzamiento coloca un clip en la lane de esa pista donde empieza: en el
   siguiente compás, o con Settings > **SEQ** > **Launch** en **Clip end**
   cuando termina el clip que suena en la pista (en una escena, el clip más
   largo que suena). Hasta entonces sigue el clip que suena. El clip colocado
   crece un compás cada vez mientras suena su clip de origen. Pasados 128
   compases, continúa un clip nuevo.
4. Pulsa **SEQ RECORD** otra vez, o **STOP**. Cada clip termina con el compás
   que estaba sonando.

Los punches de Pad FX que tocas mientras grabas también se escriben en la
canción. Terminan donde termina la canción.

### Pistas de audio

En la lane de una pista de audio, **SEQ RECORD** graba la entrada de la pista en
la lane. La entrada es la que se fija en el **INPUT** de Stage (**B2**).

1. Pulsa el pad de la pista para elegir su lane. Mueve el cursor al compás en el
   que empezar.
2. Pulsa **SEQ RECORD** y después **PLAY**. Tras la cuenta previa, la toma empieza
   en el cursor, en un clip nuevo cuyo origen es el primer clip vacío de la
   pista. El clip tiene un marco rojo y crece un compás cada vez.
3. Pulsa **SEQ RECORD** otra vez, o **STOP**. El clip termina con el compás que
   estaba sonando. Su clip de origen mide lo mismo.

- Pulsa **SEQ RECORD** mientras suena la canción: la toma empieza en el compás
  siguiente.
- Los clips bajo la toma le ceden el sitio.
- Con un bucle activado, la toma se detiene cuando el bucle da la vuelta. Una
  toma dura 128 compases como máximo.
- **SHIFT** + **−** (Undo) deshace el clip y su toma juntos.

## Jam capture

Perfect'OS guarda cada jam. Desde **PLAY** hasta **STOP** fuera de Song, anota
para cada compás el clip que toca cada pista, las pistas que están silenciadas,
el tempo y las escenas que lanzas. No tienes que preparar nada. Cada tramo desde
**PLAY** hasta **STOP** es un jam propio. Song muestra cuántos hay abajo a la
derecha (**3 JAMS**), con un punto rojo mientras se escribe uno.

1. Toca tus clips: lanza clips y escenas, silencia y activa pistas, cambia el
   tempo.
2. Pulsa **STOP**.
3. Abre Song (**SHIFT** + **Pad 12**) y pulsa **SHIFT** + **B1** (**JAMS**).
4. Gira la rueda para elegir un jam y pulsa **B3** (**TAKE**).

**JAMS** muestra el jam elegido en grande: las escenas que lanzaste, los
compases y los clips de cada pista. Debajo, cada jam tiene una fila con una
imagen pequeña y su longitud, el más reciente primero.

| Control | Acción |
| --- | --- |
| Rueda, **−** / **+** | Eligen un jam. |
| **K1** (**FROM**) / **K2** (**TO**) | El primer y el último compás que tomar. Lo demás se atenúa. |
| **B2** (**PLAY**), **PLAY** | Reproduce el jam de **FROM** a **TO**, como lo hará Song. Púlsalo otra vez, o **STOP**, para parar. |
| **B3** (**TAKE**), pulsar la rueda | Pone los compases tras el final de la canción. |
| **ERASE** | Borra el jam. |
| **B1** (**BACK**) | Vuelve a Song. |

**TAKE** pone los compases tras el final de la canción, o en el compás 1 cuando
la canción está vacía, y vuelve a Song:

- Cada tramo del mismo clip de origen en una pista se convierte en un clip. Una
  pista que no tocó nada, o un clip de origen vacío, no recibe ningún clip ahí.
- Los compases en que una pista estaba silenciada (o en que otra pista estaba en
  solo) se convierten en clips silenciados. **B2** (**MUTE**) recupera uno.
- Cada escena lanzada recibe un marcador con su nombre, o **SCENE** y su número.
- Los cambios de tempo se convierten en pasos de la lane de tempo.

**TAKE** y **ERASE** son un paso de deshacer cada uno. Un jam se queda en la
lista después de tomarlo. Perfect'OS guarda los 8 jams más recientes y los
guarda con el proyecto. Un tramo de menos de 2 compases no se guarda. Un jam
llena Song hasta 999 compases y 256 clips; el mensaje dice cuándo se ha dejado
algo fuera.

## Exportar

Pulsa **B1** (**EXPORT**):

- **B2** exporta. Antes, gira la rueda para elegir qué: una mezcla (**MIXDOWN**,
  WAV de 32 bits float, 24 bits o 16 bits), **STEMS** (un WAV por pista y por
  bus, uno por cada submezcla en la que tocan las pistas, cada pad de kit que
  toca la canción, y la mezcla), un archivo MIDI (**MIDI FILE**), un proyecto
  **MPC 3** o un **LIVE SET** de Ableton. La tecla muestra la elección. Después
  pon nombre a la exportación (mira [Nombres](projects-and-files.md#poner-nombres)). Un
  **MIDI FILE**, un proyecto **MPC 3** y un **LIVE SET** también funcionan con
  una canción vacía: toman los clips.
- **B3** (**CLIP**) escribe la canción en un clip nuevo de cada pista, de punta
  a punta.
- **B1** (**CANCEL**) vuelve a la canción.

![Exportar](../../images/screens/songexport.png)

Las exportaciones van a `PerfectOS/Mixdowns`, `PerfectOS/Stems/<name>/` y
`PerfectOS/MIDI` en la tarjeta. Un archivo `.mid` en el explorador carga sus
notas en el clip de la pista elegida.

### Stems de pads de kit

**STEMS** también escribe cada pad de kit que toca la canción como un WAV propio,
en una carpeta para cada kit junto al WAV propio del kit:
`03 Drums pads/A01 Kick.wav` es el pad A01 de la pista 3, con el nombre de su
sample.

- El WAV de un pad es el pad después de sus propios efectos, volumen y panorama,
  con el nivel, el panorama y el mute de la pista del kit, tal como se toman los
  envíos de sus pads. Los efectos, el filtro y el canal del mezclador de la
  pista del kit no están en él: si el kit no tiene ninguno, sus pads suman el WAV
  del kit.
- El WAV propio del kit contiene todos sus pads, como antes. Usa uno u otro, no
  los dos.
- Con un plug-in activado en los
  [MIDI FX](instrument-and-midi-tracks.md#midi-fx-en-los-kits) del kit, los pads que
  solo toca el plug-in también reciben un WAV. Perfect'OS mira entonces todos
  los pads de A01 a F12 que tienen sonido, así que los stems pueden tardar más
  en escribirse.
- Un pad que se queda en silencio en la canción no recibe ningún WAV. Los pads de
  un kit congelado no se separan.
- Cuando hay más stems de los que una reproducción de la canción puede escribir
  en la tarjeta, **STEMS** vuelve a reproducir la canción para el resto de los
  pads. La píldora de trabajo de la cabecera dice qué pasada está en marcha
  (**STEMS 2/3**). Cada reproducción tiene los mismos golpes.

### Proyecto MPC 3

**MPC 3** escribe `PerfectOS/MPC 3/<name>.xpj` y su carpeta
`<name>_[ProjectData]` con los samples. La MPC One, Live, Key, X y el software
MPC 3 lo abren.

- Cada pista de kit se convierte en una pista drum. Sus pads conservan sus
  samples, capas, trim, loop, afinación, nivel, panorama, grupo de mute,
  envolvente, filtro y warp.
- Un pad que toca un instrumento (SFZ, programa keygroup de MPC, EXS,
  DecentSampler), y un pad de sample que sus clips tocan a otras alturas, se
  convierte en una pista keygroup propia. Sus notas se van con él.
- Una pista keygroup se convierte en una pista keygroup de MPC.
- Una pista de audio se convierte en una pista de audio de MPC. La toma de cada
  clip se convierte en una región de audio en cada secuencia que la toca.
- Una pista de plug-in se convierte en una pista de audio con sus prints. La
  exportación imprime antes cada clip con notas, saltándose los prints que están
  al día. El proyecto necesita un archivo para sus prints: guárdalo antes.
- Cada escena se convierte en una secuencia de MPC. Cada pista toca el clip que
  la escena guarda para ella, nada donde guarda la pista apagada, y el clip 3 en
  la secuencia 3 donde no guarda nada. La canción se convierte en una sola
  secuencia, **Song**, en el primer número libre, y MPC 3 se abre en ella.
- Una pista MIDI se convierte en una pista MIDI de MPC en su canal, con su banco
  y su programa. Elige su puerto de salida en la MPC.
- Una pista enviada a una submezcla toca en la misma submezcla en MPC 3. Cada
  submezcla en la que toca una pista conserva su nivel, panorama, mute y solo.
- Los efectos, los envíos, los canales del mezclador (trim, EQ, compresor,
  anchura), el nombre de una submezcla, los buses silenciados, los cambios de
  tempo de la canción y los samples que no son archivos WAV se dejan fuera. El
  mensaje tras la exportación dice cuáles (**MIXER LEFT OUT** para el
  mezclador).

### Live Set de Ableton

**LIVE SET** escribe `PerfectOS/Ableton/<name> Project/` con `<name>.als` dentro
y una copia de cada sample en `Samples/Imported/`. Copia la carpeta entera en un
ordenador y abre el `.als` en Ableton Live 12.1 o posterior.

- Cada escena se convierte en una escena de la Session View, con su nombre y su
  tempo. El clip de una pista en ella es el clip que la escena guarda para
  ella, ninguno donde guarda la pista apagada, y el clip 3 en la escena 3 donde
  no guarda nada.
- La canción se dispone en la Arrangement View. Sus marcadores se convierten en
  locators, su bucle en el bucle de Live y sus cambios de tempo en automatización
  de tempo.
- Las notas suenan como en Perfect'OS: se escriben el swing, los ratchets, la
  velocidad del clip y la longitud propia de cada lane.
- Cada pista de kit se convierte en un Drum Rack con un Simpler en cada pad. Los
  pads conservan su sample, trim, nivel, panorama, afinación, envolvente, one
  shot o gate, loop, reverse, warp y capas de velocity. Un grupo de mute se
  convierte en un grupo de choke.
- Un pad que sus clips tocan a otras alturas se convierte en una pista propia
  con un Simpler. Una pista keygroup se convierte en un Simpler, o en un Sampler
  para un instrumento con varias zonas (Sampler necesita Live Standard o Suite).
- Una pista de plug-in se convierte en una pista MIDI con sus notas y sin
  instrumento, más una pista de audio con sus prints al lado. La exportación
  imprime antes cada clip con notas, como para MPC 3: guarda antes el proyecto.
- Una pista MIDI se convierte en una pista MIDI. Cada clip envía su programa.
- Las tomas de una pista de audio se convierten en clips de audio.
- Cada pista conserva su nivel, panorama, mute, solo y envíos. Los buses a los
  que envían las pistas se convierten en pistas de retorno.
- Los efectos, Motion, los filtros de pad, los envíos de pad, los canales del
  mezclador, las submezclas y los buses silenciados se dejan fuera: una pista
  enviada a una submezcla toca en el master. El mensaje tras la exportación dice
  **MIXER LEFT OUT** cuando el mezclador tenía alguno de ellos.

---

Previous: [Secuenciación](sequencing.md) · [Contents](../GUIDE.md) · Next: [Looper](looper.md)
