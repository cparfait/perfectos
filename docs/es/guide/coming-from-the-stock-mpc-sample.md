# Si vienes de la MPC Sample original

Previous: [Visión general](overview.md) · [Contents](../GUIDE.md) · Next: [Lo básico](basics.md)

Perfect'OS conserva los controles impresos de la MPC Sample. Si conoces la app
original, casi todo lo que haces sigue funcionando. Este capítulo lista lo que
es igual, lo que es distinto y cómo cambiar tus costumbres.

Perfect'OS arranca en **Full**, que muestra todas las páginas. **Basic** muestra
las páginas de la app original, más las pistas, los plug-ins, el mezclador y
Song (mira [Basic y Full](settings.md#basic-y-full)).

## Lo que sigue igual

- Los nombres de los botones impresos conservan su significado: **CHOP** corta,
  **SAMPLE RECORD** graba un sample, **SAMPLE SELECT** abre el explorador,
  **NOTE REPEAT** repite, **16 LEVELS** reparte un pad entre los 16 pads,
  **MUTE** silencia, **LOOP** hace un bucle del pad actual.
- Las funciones impresas de **SHIFT** funcionan como en la app original:
  **SHIFT** + **SAMPLE** abre Input Config, **SHIFT** + **SEQ** abre Step Edit,
  **SHIFT** + **ERASE** copia, **SHIFT** + **PAD FX** abre Flex Beat, **SHIFT** +
  **CHOP** fija Note On, **SHIFT** + **LOOP** invierte el pad, **SHIFT** +
  **16 LEVELS** fija el tipo, **SHIFT** + **TAP TEMPO** fija el metrónomo,
  **SHIFT** + **PLAY** continúa, **SHIFT** + **−** / **+** deshacen y rehacen.
- Las funciones **SHIFT** + pad impresas bajo los pads funcionan como en la app
  original. El único cambio es el **Pad 8**: abre Settings, y MIDI Config es una
  de sus páginas.
- Un kit tiene 128 pads en 8 bancos (A–H). Pulsa **PAD BANK** para el banco
  siguiente y **SHIFT** + **PAD BANK** para el anterior.
- Las páginas de pad de un kit son las páginas del modo Sample original: Trim,
  Tune, Amp Env, Play, Mix, Filter y Filt Env. Los mandos hacen lo mismo. En
  Stage están agrupadas por lo que hacen: Trim, Tune y Amp Env en **B1**; Play
  en **B2**; Mix, Filter y Filt Env en **B3**.
- Los kits de MPC conservan los colores de sus pads.
- Mantén **SAMPLE** y pulsa un pad para elegir ese pad sin tocarlo.
- **SEQ RECORD** y **PLAY** graban un clip. **ERASE** + pad borra un pad o sus
  notas, como en la app original. **ERASE** + **SEQ RECORD** borra al instante
  las notas del pad elegido; la app original pregunta antes. **SHIFT** + **−**
  las recupera.
- **SHIFT** + **Pad 12** abre Song. **SHIFT** + **Pad 16** abre Project, en
  todas las páginas, también en el explorador de samples.
- Pulsa **STOP** dos veces para detener todas las notas: la segunda pulsación,
  con todo parado, envía all notes off.
- Mantén **TAP TEMPO** y gira la rueda para ajustar el tempo. Mantenido sin
  girar, abre la página Tempo.
- Pulsa la rueda para pasar a la siguiente tarjeta de mandos. Perfect'OS añade
  una cosa a la rueda: mantenerla abre el Menu (mira
  [El Menu](basics.md#el-menu)).
- El proyecto se guarda en segundo plano. **SHIFT** + **Pad 16**, **B1**
  (**SAVE AS**) lo guarda con un nombre nuevo.
- Knob FX, Pad FX, Flex Beat y el compresor master funcionan como en la app
  original, con los efectos originales en el orden original.
- Los medidores de nivel se iluminan con los niveles de la app original.

## Lo que es distinto

| En la app original | En Perfect'OS |
| --- | --- |
| Un proyecto es un kit. | Un proyecto tiene 16 pistas. Cada pista puede ser un kit, un keygroup, un instrumento plug-in, una pista MIDI o una pista de audio. Un proyecto nuevo no tiene ninguna: se abre en la pista 1 con los tipos de pista. Para empezar con el kit de fábrica de la MPC en la pista 1, pulsa **B3** (**NEW**) en la página Project y después **B2** (**KIT**). |
| **PAD BANK** mantenido + Pads 1–8 salta al banco A–H. | **PAD BANK** mantenido + pad elige la pista 1–16. Para saltar de banco, mantén **PAD BANK** y gira la rueda o pulsa **−** / **+**. |
| **SAMPLE** abre el modo Sample. | **SAMPLE** abre **Stage**, las páginas de sonido de la pista elegida, desde cualquier página. En un kit, Stage tiene las páginas del modo Sample. En Stage, **SAMPLE** vuelve a la primera página de **B1**. Mantén **SAMPLE** para ver los pads de la pista: **Pads** en un kit, **Keys** en un instrumento. |
| En el modo Sequence, los pads eligen secuencias. | Con Settings > **SEQ** > **Scenes** activado (está desactivado de forma predeterminada: solo clips), lo mismo con escenas, la palabra de Perfect'OS para las secuencias: **SEQ** abre **Scenes**, y los pads lanzan una escena en todas las pistas. **B2** y **B3** abren **Roll** y **Motion**. Mantén **SEQ** en cualquier página para ver los clips de la pista elegida; **SHIFT** + pad entonces lanza una escena. |
| Una secuencia toca todos los pads del kit. | Una escena guarda un clip para cada pista. Cada pista tiene sus propios 128 clips, en bancos A–H. Para poner una pista en un clip distinto de la escena, pulsa **B1** otra vez para **Clips**, o mantén **SEQ** y pulsa un pad. |
| El modo Song es una lista de secuencias. | **Song** es una línea de tiempo con una lane por pista. Colocas clips en ella, añades marcadores y cambios de tempo. La canción de un proyecto original se abre como clips, un marcador por paso. |
| Los proyectos están en la unidad interna. | Los proyectos de Perfect'OS están en la tarjeta, en `PerfectOS/Projects`. En la lista de proyectos, **B2** (**INTERNAL**) muestra la unidad interna. Los proyectos originales se abren como copias (mira [Proyectos de la MPC Sample](projects-and-files.md#proyectos-de-mpc-sample)). |
| **SHIFT** + **KNOB FX** (FX Select) elige los efectos de pad. | **SHIFT** + **KNOB FX** abre las cadenas de efectos: Track, Bus, Master y, en un kit, Pad. |
| **SHIFT** + **SEQ RECORD** trae el último bucle a la secuencia. | **SHIFT** + **SEQ RECORD** (Recall) pone la última frase que tocaste en cada pista en el siguiente clip vacío de cada pista. |
| **SAMPLE RECORD** graba un sample. | En un kit, igual. En una pista keygroup, de plug-in o MIDI graba lo que tocas o cantas como notas (mira [Grabar un instrumento o una voz como notas](instrument-and-midi-tracks.md#grabar-un-instrumento-o-una-voz-como-notas)). En una pista de audio abre el **INPUT** de la pista. |
| No hay looper. | Pulsa **LOOP** y **16 LEVELS** a la vez para abrir el **Looper** (en Full). |
| No hay mezclador. | Pulsa **PAD FX** y **KNOB FX** a la vez para abrir el [mezclador](mixer-and-effects.md#el-mezclador): todas las pistas, submezclas, buses, la entrada y el master, con envíos, efectos, EQ y un compresor. |
| Se apaga con **POWER**. | Una pulsación corta de **POWER** abre la pantalla Exit: quedarte, apagar, o volver a la app original. |

![Stage en un kit: AMP ENV, como en el modo Sample](../../images/screens/stagekitampenv.png)

## Cambia tus costumbres

Estas son las acciones que los usuarios de la app original buscan primero.

1. **Elige una pista antes de tocar.** Los pads tocan la pista elegida. Mantén
   **PAD BANK** y pulsa un pad para elegir una. La cabecera muestra la pista
   elegida a la derecha.
2. **Haz un kit y úsalo como antes.** En un proyecto nuevo, la pista 1 muestra
   los tipos de pista: pulsa la rueda en **Drum** y después en un origen.
   **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE RECORD** y **16 LEVELS**
   funcionan en el kit como en la app original.
3. **Toca SEQ para las escenas, mantenlo para los clips.** Las escenas están
   desactivadas de forma predeterminada: pon primero Settings > **SEQ** >
   **Scenes** en **On** (desactivadas, **SEQ** abre Clips). Un toque de **SEQ**
   abre **Scenes** (o Clips, Roll o Motion, si uno de ellos fue el último
   abierto en la pista). Mantener **SEQ** convierte los pads en los clips de la
   pista elegida, desde cualquier página; **SHIFT** + pad lanza una escena en
   todas las pistas. El cambio llega cuando termina el clip o la escena que
   suena, como en la app original, o al instante si está parado. Para cambiar
   en el siguiente compás, pon Settings > **SEQ** > **Launch** en **Next bar**.

   ![SEQ mantenido: la hoja](../../images/screens/seqsheet.png)

4. **Usa SHIFT + pulsar la rueda para volver atrás.** Las páginas de Perfect'OS
   se abren unas desde otras. **SHIFT** + pulsar vuelve una página atrás. **B1**
   es BACK o CANCEL en todas las hojas. Una página que abriste con una función
   **SHIFT** + pad se cierra cuando pulsas otra vez esa función.
5. **Abre tus proyectos originales.** En la página Project, pulsa **B2**
   (**OPEN**). Pulsa **B2** (**INTERNAL**) para los proyectos de la unidad
   interna, o abre la carpeta **MPC Sample** para los proyectos originales de la
   tarjeta.

---

Previous: [Visión general](overview.md) · [Contents](../GUIDE.md) · Next: [Lo básico](basics.md)
