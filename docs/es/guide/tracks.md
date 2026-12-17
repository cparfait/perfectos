# Pistas

Previous: [Lo básico](basics.md) · [Contents](../GUIDE.md) · Next: [Kits y sampleo](kits-and-sampling.md)

## Elegir una pista

Mantén **PAD BANK** y pulsa un pad. Funciona en cualquier página. El pad 1 es la
pista 1. Para ver las pistas una junto a otra, abre el
[mezclador](mixer-and-effects.md#el-mezclador): sus pads también eligen pistas.

Mientras mantienes **PAD BANK**, los pads son las pistas y la pantalla se queda
en la página en la que estás. Solo cambian las teclas: **TRACKS**, **MOVE** y
**COPY**. Mantener **PAD BANK** nunca cambia el banco; solo lo cambia un toque.
**K1**–**K3** ajustan el nivel de la pista elegida, su panorama y su envío al
bus A mientras se mantiene, en cualquier página.

- Pulsa **B1** (**TRACKS**) para abrir el mezclador en las pistas.
- Pulsa **B2** (**MOVE**), después una pista y después un pad para mover la pista
  ahí. Una pista que ya esté ahí intercambia su sitio con ella. La pista se
  lleva su sonido, sus clips y su canal del mezclador, y todo lo que se refiere
  a ella: sus clips del Song, las fuentes del Looper, las pistas de Knob FX, las
  claves de sidechain, los punches de Pad FX guardados en cualquier clip, y las
  lanes **MOD** y **MACRO**.
- Pulsa **B3** (**COPY**) o **SHIFT** + **ERASE**, después una pista y después un
  pad para copiar la pista ahí.
- Durante un movimiento o una copia, la pantalla muestra las pistas. **B1**
  (**BACK**) da un paso atrás.
- Pulsa **ERASE** + pad para vaciar esa pista (un deshacer).
- Gira la rueda o pulsa **−** / **+** para cambiar el banco del kit.

![Mover una pista](../../images/screens/movetrack.png)

## Color de la pista

Cada pista tiene un color: la pista 1 coral, la pista 2 ámbar y así
sucesivamente. Puedes dar a una pista otro color, por ejemplo un azul acuático
para un sonido de pad.

1. Elige la pista.
2. En el mezclador, mantén la rueda para abrir el Menu. Pulsa **TRACK COLOUR**.
3. Los pads se iluminan con los 16 colores. Pulsa un pad, o gira la rueda, para
   elegir un color. La pista lo muestra al instante: en la pantalla, en los pads
   y en la luz del fader.
4. Pulsa **B3** (**DONE**) o pulsa la rueda para conservarlo. **B1** (**BACK**)
   conserva el color que tenía la pista. **B2** (**DEFAULT**) devuelve a la
   pista el color de su sitio.

Una pista conserva su color cuando la mueves o la copias, y cuando la vacías.
Sus clips, los clips del Song y los pads del kit puestos al color de la pista
también lo toman. Deshacer devuelve el color anterior. El proyecto lo guarda;
las versiones antiguas de Melodee abren el proyecto con cada pista en el color
de su sitio.

## Velocidad de la pista

Una pista puede tocar sus clips más lenta o más rápida: ×1/64, ×1/32, ×1/16,
×1/8, ×¼, ×½, ×¾, ×1, ×1½, ×2 o ×4. Se ajusta en Clips con **SHIFT** + **K3**
(**SPEED**). A ×1/64, un compás del clip dura 64 compases. Las notas se quedan
como están escritas. La cabecera de Clips y la lista de pistas muestran la
velocidad cuando no es ×1.

## Dirección de la pista

Una pista puede tocar los pasos de sus clips hacia delante (**FWD**), hacia
atrás (**REV**) o en un orden nuevo en cada pasada (**RND**). Pulsa **SHIFT** +
**LOOP** en Clips para recorrerlos. Un paso es un paso de la Q del clip; cada
nota conserva su sitio en su paso y su longitud.

- **REV** toca primero el último paso.
- **RND** toca cada paso una vez por pasada, en un orden propio en cada pasada.
  Los órdenes son los mismos cada vez que el clip suena desde el principio.
- Motion y sus locks siguen los pasos. Una lane de kit con longitud propia da la
  vuelta con su propia longitud.
- El cursor de reproducción de los editores muestra el paso que suena.
- Una pista de audio suena hacia delante.

La cabecera de Clips muestra ◀ o un dado junto a la velocidad, y la celda del
clip que suena también.

## Crear una pista nueva

Un proyecto nuevo no tiene pistas: se abre en la pista 1 con los tipos de pista.

Elige una pista vacía con **PAD BANK** + pad (en el mezclador, y después pulsa la
rueda), o pulsa **SAMPLE** en una pista vacía. Stage muestra los tipos de pista
como en la MPC: **Drum**, **Keygroup**, **Plugin**, **MIDI** y **Audio**, y
después **Learn** para las lecciones. Gira la rueda para moverte por las
tarjetas y púlsala para elegir la tarjeta del centro. Crear una pista es un paso
de deshacer.

![Una pista vacía](../../images/screens/stageemptytypes.png)

| Tipo | Pulsar |
| --- | --- |
| **Drum** | Abre los orígenes de Drum (más abajo). |
| **Keygroup** | Crea una [pista keygroup](instrument-and-midi-tracks.md#pistas-de-keygroup): un instrumento o un sample tocado a lo largo de las teclas. Se abre para ella el explorador Samples. **B1** (**CANCEL**) al principio de Samples deja la pista vacía. |
| **Plugin** | Crea una pista de plug-in. Se abre el selector de plug-ins. La pista sigue vacía hasta que eliges un plug-in. |
| **MIDI** | Abre los puertos MIDI (más abajo). |
| **Audio** | Crea una [pista de audio](audio-tracks.md), que graba la entrada en sus clips. Stage se abre en su **INPUT**. |
| **Learn** | No crea ninguna pista: abre **LEARN**, las lecciones con voz (mira [Lecciones](basics.md#lecciones)). **B1** vuelve al **GO** del Menu. |

Drum y MIDI muestran a continuación sus orígenes. Al pulsar se crea la tarjeta
del centro. **B1** (**BACK**) vuelve a los tipos.

![Orígenes de Drum](../../images/screens/stageemptykit.png)

| Origen | Crea |
| --- | --- |
| **DRUM** Card | Un kit. Se abre el explorador Samples para su primer sample. **B1** (**CANCEL**) al principio de Samples deja la pista vacía. |
| **DRUM** Empty | Un kit sin samples. |
| **DRUM** Input | Un kit. Se abre Sample Record para grabar su primer sample. |
| **MIDI** Out jack | Una pista MIDI en la salida MIDI Out. |
| **MIDI** USB-C | Una pista MIDI en el puerto USB-C. |
| **MIDI** All USB | Una pista MIDI en todos los dispositivos MIDI USB. |

Hasta que se crea la pista, los demás botones esperan. **PLAY**, **STOP** y
**TAP TEMPO** siguen funcionando, y **PAD BANK** + pad elige otra pista.
**SHIFT** + **Pad 16** abre Project y **SHIFT** + **Pad 8** abre Settings, como
está impreso. El [Menu](basics.md#el-menu) también llega a ellos.

En los tipos, **B1** (**CANCEL**) elige la pista más cercana que no esté vacía.
Cuando todas las pistas están vacías, **B1** no tiene función.

Cuando eliges una pista vacía con un pad (en el mezclador, con **PAD BANK**
mantenido, o en una lane del Song), se abre Stage y, una vez creada la pista,
vuelves a la página en la que la elegiste.

## Congelar una pista

Congelar renderiza los clips de una pista a archivos de audio (prints) en la
tarjeta. La pista congelada toca los prints en lugar de su sonido y su cadena de
efectos. Esto ahorra CPU. Los pads siguen tocando el sonido en directo.

1. Elige la pista.
2. Pulsa **SAMPLE RECORD** para abrir la hoja **PRINT**. En un kit, pulsa
   **SAMPLE RECORD** para Record, y después **B3** (**PRINT**).
3. Los pads son los clips de la pista. Los pads iluminados se imprimen. Toca un
   pad para dejar fuera su clip o volver a incluirlo. **B2** (**ALL**) ilumina
   todos los clips con notas. **−** / **+** cambian el banco de clips.
4. **K1** (**TAP**): **Post FX** imprime el sonido con su cadena de efectos;
   **Pre FX** imprime el sonido solo, y la cadena funciona en directo.
5. **K2** (**TAIL**): **Loop** (el final da la vuelta al principio), **Ring**
   (una pasada y su cola) o **Cut** (una pasada).
6. Pulsa **B3** (**FREEZE**).

![La hoja PRINT](../../images/screens/print.png)

Junto a los pads, dos barras muestran la tarjeta y la CPU. **CARD**: el espacio
usado de la tarjeta, con la parte que ocupan los prints en azul hielo y su
tamaño en MB. **CPU**: la carga de la pista, con la parte que ahorra la
congelación en azul hielo y cuánto es (**−22 %**). Mientras se hacen los
prints, **B1** (**CANCEL**) los cancela. La pista suena en directo hasta que los
prints están listos, y entonces cambia en una barra de compás.

Para congelar clips sueltos, mantén **SEQ** y pulsa **SAMPLE RECORD**: cada pad
de clip congela o descongela ese clip. Los prints se hacen cuando sueltas
**SEQ**. Los demás clips suenan en directo.

**SHIFT** + **B3** (**DEEP FREEZE**) congela todos los clips con notas y además
descarga los plug-ins de la pista para ahorrar memoria; sus pads entonces no
tocan nada. Funciona en la hoja PRINT y en el Stage de una pista congelada.

Un plug-in en los [MIDI FX](instrument-and-midi-tracks.md#midi-fx) de la pista
puede tocar en un clip que no tiene notas. Mientras hay un plug-in así, **ALL** y
**DEEP FREEZE** también toman los clips sin notas que usa la pista: aquel en el
que está, y los de su cadena de clips, una escena o la canción (un clip del Song
silenciado no cuenta). Cuando una pista con deep freeze empieza a usar más
tarde otro clip así, Perfect'OS lo imprime entonces. El clip está en silencio
hasta que su print está listo.

Las pistas MIDI todavía no se pueden congelar: su hoja dice **MIDI TRACKS**
Later.

El nivel, el panorama, los envíos, el mute y el solo siguen en directo en una
pista congelada. Los envíos de los pads de un kit se imprimen con él y siguen
llegando a los buses. Stage y la cabecera del Menu muestran un copo de nieve en
una pista congelada; Stage muestra el print del clip que suena. Las tarjetas
cuyos valores contiene el print están atenuadas, con un copo de nieve.

Cambiar cualquier cosa de la que está hecho un print (el sonido, un pad, la
cadena, las notas de un clip congelado) pregunta primero **Unfreeze track N?**:
**B3** (**UNFREEZE**) o **B1** (**CANCEL**). Una pista con deep freeze no toca
nada en directo, así que un cambio en cualquiera de sus clips pregunta, también
en uno sin print. En otras pistas congeladas puedes cambiar un clip sin print:
suena en directo. **SEQ RECORD** pregunta en todas las pistas congeladas. Si lo
preparas en otra pista y después pulsas **PLAY** en una congelada, los clips
suenan, Perfect'OS pregunta y no se graba nada.

Otra pista copiada sobre una congelada se vuelve a imprimir. Una pista con deep
freeze toma todos los clips que han llegado. Una pista MIDI, o un kit con pads
enviados a submezclas, suena ahí en directo.

Para descongelar, abre la hoja **PRINT** y pulsa **SHIFT** + **B1**
(**UNFREEZE**), o pulsa **B3** (**UNFREEZE**) sin ningún clip iluminado. Una
pista con deep freeze muestra **THAWING** mientras se vuelven a cargar sus
plug-ins; entretanto suenan los prints. Los prints se quedan en la tarjeta. En
la siguiente congelación, solo se vuelven a imprimir los clips que cambiaste.

---

Previous: [Lo básico](basics.md) · [Contents](../GUIDE.md) · Next: [Kits y sampleo](kits-and-sampling.md)
