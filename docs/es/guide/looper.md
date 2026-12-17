# Looper

Previous: [Song](song.md) · [Contents](../GUIDE.md) · Next: [Mezclador y efectos](mixer-and-effects.md)

El Looper graba cuatro bucles de audio, L1 a L4, que siguen el tempo. Cada
bucle es una pista con su propio canal del mezclador y su propia cadena de
efectos.

El Looper está en Full. En Basic no se abre (mira
[Basic y Full](settings.md#basic-y-full)).

Para abrir el Looper, pulsa **LOOP** y **16 LEVELS** a la vez, en cualquier
orden, desde cualquier página. También puedes abrir el Menu, pulsar **B3**
(**GO**) y pulsar el pad 12. La primera vez, el Looper está apagado: pulsa
**B3** (**TURN ON**) o pulsa la rueda para encenderlo. **SHIFT** + **LOOP**
mantenido medio segundo enciende o apaga el Looper (apagarlo pregunta antes
mientras un bucle tiene audio, y borra los bucles).

![El Looper](../../images/screens/looper.png)

**B1** (**LOOPS**) muestra cuatro anillos, uno por bucle: su forma de onda, una
aguja donde suena, su estado y su longitud. Rojo: grabando. Ámbar: overdub.
Gris: parado. La cabecera muestra el ajuste de quantize (un imán con **BAR**,
**BEAT** o **OFF**), el bucle elegido y sus capas.

- **K1** elige el bucle, **K2** su longitud (Free, 1, 2, 4, 8, 16, 32, 64 o 128
  compases), **K3** su nivel. La rueda y **−** / **+** también eligen el bucle.
- **SHIFT** + **K1** el feedback, **SHIFT** + **K2** el quantize (Bar, Beat,
  Off), **SHIFT** + **K3** lo que pasa tras una toma (Play, Overdub, Stop).

Para grabar un bucle:

1. Pulsa **B3** (**MORE**) y gira **K1** (**SOURCE**) para elegir lo que graba
   el bucle: la entrada, una pista, otro bucle, la mezcla, o una entrada propia
   (Rear, Rear L, Rear R, USB, USB L, USB R o Mic). Los bucles en entradas
   distintas pueden grabar a la vez. Mic y Rear comparten una entrada, así que
   dos bucles no pueden tomar una cada uno. Un bucle retiene su entrada solo
   mientras espera una toma, la graba o hace overdub. Durante una toma desde
   Mic, un bucle en Rear no empieza (**Mic in use**), y al revés.
2. Pulsa **PLAY** y después pulsa la rueda. El bucle empieza a grabar en el
   siguiente compás, o donde vuelve a empezar el bucle más largo que suena.
3. Pulsa otra vez: el bucle se cierra en compases enteros y después hace lo que
   dice **SHIFT** + **K3** (Play, Overdub o Stop).
4. Pulsa mientras suena para hacer overdub. Pulsa otra vez para dejar el
   overdub.

Un bucle grabado a otro tempo muestra ese tempo en ámbar. Al pulsar, primero se
ajusta al tempo actual (pulsa otra vez para cancelar), y después hace overdub.

**ERASE** pulsado solo vacía el bucle elegido (pregunta antes). En el modo mute,
los pads silencian los bucles, una columna por bucle; **SHIFT** pone en solo.

Los pads también controlan los bucles, una columna por bucle:

| Pads | Acción |
| --- | --- |
| 13–16 | Grabar, overdub, tocar |
| 9–12 | Tocar o parar en el siguiente compás o tiempo, según el quantize (**SHIFT**: al instante) |
| 5–8 | Deshacer, y después rehacer, el último overdub |
| 1–4 | Mantener para vaciar el bucle |

Mantén **LOOP** en cualquier otra página: los pads son esta rejilla hasta que
sueltas.

**B3** (**MORE**) abre la hoja del bucle. **B1** (**BACK**) la cierra. **B2**
(**COMMIT**) pone el bucle en el siguiente pad vacío del kit elegido
(**TO B01**). En una pista de audio, lo pone en el clip actual, como su toma
(**TO 13 · A1**): el clip toma la longitud del bucle en compases enteros, y un
deshacer lo deja como estaba. El proyecto debe haberse guardado una vez
(**SAVE FIRST**). **B3** toca o para el bucle en el siguiente compás o tiempo,
según el quantize; púlsalo otra vez para cancelar. Con **SHIFT** mantenido:
**CLEAR**, **+ NOTE** (solo en kits: confirma, añade una nota en el compás 1 tan
larga como el bucle y para el bucle) y **STOP** / **PLAY** al instante.

![La hoja del bucle](../../images/screens/loopersheet.png)

![COMMIT en una pista de audio](../../images/screens/loopersheetaudio.png)

**B2** (**MIX**) muestra L1–L4 como canales del mezclador: **K1** nivel, **K2**
panorama, **K3** envío, **SHIFT** + **K3** el bus. **SHIFT** + **KNOB FX** abre
la cadena de efectos del bucle elegido; **B1** (**LOOPER**) vuelve.

Los bucles se guardan con el proyecto, en una carpeta junto al archivo del
proyecto. Para saber cómo se diseñó el Looper, mira las
[notas de diseño del Looper](../../LOOPER.md).

---

Previous: [Song](song.md) · [Contents](../GUIDE.md) · Next: [Mezclador y efectos](mixer-and-effects.md)
