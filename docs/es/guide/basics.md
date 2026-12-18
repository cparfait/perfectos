# Lo básico

Previous: [Si vienes de la MPC Sample original](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Pistas](tracks.md)

## El panel

![Los controles de la MPC Sample en Perfect'OS](../../images/guide/panel.png)

Los medidores de nivel a la derecha de la pantalla muestran la mezcla,
izquierda y derecha, antes de **MAIN VOLUME**. En Record e Input Config, y
mientras una grabación espera o está en marcha, muestran la entrada. Se
iluminan como en la app original: las tres luces verdes y la luz amarilla al
pasar de −24, −12, −6 y −3 dBFS, y la luz roja al pasar de −0,1 dBFS.

## La pantalla

![Las partes de una página de Perfect'OS](../../images/guide/screen.png)

La cabecera muestra un estado con un símbolo y una palabra corta: un triángulo
de reproducción, un cuadrado de parada, un punto rojo mientras se graba, un
anillo rojo mientras la grabación está preparada. La **barra de posición**,
bajo las teclas, muestra dónde va la reproducción: verde mientras suena, roja
mientras se graba, ámbar mientras espera a que empiece un compás.

Después de pulsar algo, una etiqueta blanca en la cabecera dice un momento lo
que ha pasado: un símbolo y de una a tres palabras. Una marca de verificación
es un resultado (**B01 · 3 CUTS**), un anillo tachado es una pulsación que aquí
no hace nada (**SCENES OFF**). Un límite muestra el símbolo de aquello de lo
que trata (unas tijeras y **128 MAX**). Una papelera con **SHIFT** **−** a su
lado nombra lo que ha quitado un borrado; **SHIFT** + **−** lo recupera. Un
trabajo en marcha (una impresión, un render, Stems, un archivo que se está
escribiendo) tiene en la cabecera una píldora gris con un anillo hasta que
termina: **PRINTING T3**, **STEMS 2/4**. Por qué una pulsación no hace nada, y
dónde cambiarlo, se explica en esta guía.

Cuando los pads no tocan la pista elegida, la primera etiqueta de la cabecera
dice lo que hacen: **TRACKS**, **CLIPS**, **SCENES**, **STEPS**, **PAD FX**,
**LOOPS**, **LEVELS** o **CHORDS**. El botón de esa función está brillante; en
el mezclador, donde los pads eligen canales, es **PAD BANK**. Pulsa **SAMPLE**
para abrir la página del sonido, donde los pads vuelven a tocar.

Las listas funcionan igual en todas las páginas: el símbolo antes de un nombre
muestra lo que es la fila (carpeta, sample, instrumento, plug-in), y los datos
sobre ella están en el borde derecho. **K1** salta por cualquier lista.

Estas marcas en las teclas (**B1**–**B3**) y en las tarjetas (**K1**–**K3**)
son iguales en todas las páginas:

| Marca | Significado |
| --- | --- |
| Una barra sobre una tecla | La página, la vista o el modo en que estás, o el valor en uso (una frecuencia de Note Repeat). |
| Puntos bajo una tecla | Sus páginas, un punto por cada una. El punto largo es la página que se ve. Sin punto largo, ninguna se ve, y al pulsar se abre la página que nombra la tecla. |
| Una flecha hacia arriba tras un nombre | La tecla o la tarjeta tiene una segunda función con **SHIFT**. Mantén **SHIFT**: el nombre es la segunda función y la flecha está rellena. |
| Una flecha hacia la derecha antes de un nombre | La tecla va a otro lugar, o cambia a lo que nombra (**INTERNAL**). |
| Una luz tras un nombre | Activado (luz encendida) o desactivado (un anillo). |
| Una tecla o tarjeta más oscura que las demás | Ahora no hace nada. |
| Un marco naranja alrededor de las tarjetas | Knob FX tiene **K1**–**K3** (mira [Knob FX](mixer-and-effects.md#knob-fx)). |

## Navegación

| Control | Acción |
| --- | --- |
| **B1**, **B2**, **B3** | Eligen la página o la acción que indica el nombre sobre cada tecla. La tecla con la barra, si se pulsa otra vez, va a su página siguiente. Una tecla con varias páginas las lista por su nombre un momento después de cada pulsación. |
| **K1**, **K2**, **K3** | Ajustan el valor de la tarjeta que hay sobre cada mando. |
| **SHIFT** + **K1**–**K3** | Ajustan el segundo valor de una tarjeta con flecha. |
| Rueda (girar) | Recorre una lista, o afina la tarjeta resaltada. |
| Rueda (pulsar) | Abre el elemento bajo el cursor, o pasa a la tarjeta siguiente. Actúa al soltar. |
| Rueda (mantener) | Abre el **Menu** (mira más abajo). |
| **SHIFT** + pulsar la rueda | Vuelve una página atrás. |
| El botón que abrió una página | En Fader, Time Correct, Compressor, Settings, Song, Project, Input Config, Step Edit, el explorador de samples y la hoja PRINT, púlsalo otra vez para cerrar la página. |
| **−** / **+** | Cambian la octava en las páginas de tocar, el banco en las páginas de kit, o recorren una lista. |
| **SHIFT** + **−** / **+** | Deshacer / rehacer. |

![Las páginas de una tecla, listadas tras una pulsación](../../images/screens/keylist.png)

## Teclas mantenidas

Tres teclas funcionan igual cuando las mantienes, en cualquier página: los
pads eligen algo y **K1**–**K3** lo ajustan. Suéltalas y vuelven las tarjetas
propias de la página. Las tarjetas de una tecla mantenida también toman el
relevo de Knob FX.

| Mantén | Los pads eligen | K1–K3 ajustan |
| --- | --- | --- |
| **SAMPLE** | Un pad del kit, sin tocarlo | Su afinación, nivel y panorama |
| **SEQ** | Un clip de la pista elegida (**SHIFT** + pad, con **Scenes** activado: una escena, en todas las pistas) | La longitud, la Q y el swing del clip de la pista elegida |
| **PAD BANK** | Una pista | Su nivel, panorama y envío al bus A |

En una pista de instrumento, **SAMPLE** mantenido muestra en su lugar las
teclas y su nota raíz, escala y disposición.

## El Menu

Mantén la rueda un momento para abrir el **Menu** sobre cualquier página. Tiene
dos mitades. **B1** (**BACK**) lo cierra.

**B2** (**HERE**) lista, como tarjetas, lo que la página abierta puede hacer y
que ningún botón impreso indica. Cada tarjeta muestra su atajo bajo su nombre,
así que el Menu también enseña los atajos. Gira la rueda para elegir una
tarjeta y púlsala.

![El Menu: HERE](../../images/screens/menuhere.png)

**B3** (**GO**) muestra los 16 lugares, dispuestos como los pads. Pulsa un pad
para abrir su lugar, o gira la rueda y púlsala. Los pads se iluminan en cuatro
colores: sonido, escena, mezcla y proyecto. La línea del pie muestra cómo se
abre el lugar iluminado sin el Menu.

![El Menu: GO](../../images/screens/menugo.png)

| Pad | Lugar | Pad | Lugar |
| --- | --- | --- | --- |
| 1 | Stage | 9 | Mixer |
| 2 | Browser | 10 | Other OS |
| 3 | Record | 11 | Effects |
| 4 | Chop | 12 | Looper |
| 5 | Scene | 13 | Song |
| 6 | Roll | 14 | Project |
| 7 | Step Edit | 15 | Settings |
| 8 | Motion | 16 | Learn |

El Menu se abre siempre en **GO**. **B2** muestra **HERE** cuando la página tiene algo que listar (Stage, las
páginas del mezclador, Scenes, Clips, Roll, Motion, MOD y Step Edit), y **HELP**. Cualquier otro botón cierra el Menu y hace su propia
función. En Basic (mira [Settings](settings.md#basic-y-full)), los pads 8 y
12 están vacíos.

**La ayuda de la página.** En el Menu, pulsa **B2** hasta **HELP**: cuatro
tarjetas dan lo esencial de la página abierta (para qué sirve, los gestos
básicos). **B2** va de **HERE** a **HELP** y vuelve; pulsa la rueda para volver
a la página. La ayuda está en el idioma de las lecciones.

La cabecera del Menu muestra cuánto procesador usan las pistas (**CPU**), y la
parte de la pista elegida (copo de nieve: congelada).

## Other OS

El pad 10 en **GO**, **Other OS**, cambia a otro sistema de la tarjeta, a
través del menú de arranque de la tarjeta.

1. Mantén la rueda, pulsa **B3** (**GO**) y después el pad 10.
2. Perfect'OS pregunta **Switch to another OS?**. Pulsa **B3** (**RESTART**), o
   **B1** para quedarte.
3. Con **Autosave** activado, primero se guarda el proyecto. Después la MPC se
   reinicia.

La MPC arranca otra vez en el menú de arranque de la tarjeta, como SampleBoot,
donde eliges el sistema. Si la tarjeta no tiene menú de arranque, arranca de
nuevo Perfect'OS.

La pantalla Exit tiene la misma opción: pulsa **POWER**, gira la rueda más allá
de **STAY**, **POWER OFF** y **MPC APP** hasta la fila **OTHER OS** y púlsala
(mira [Exit](exit-and-troubleshooting.md#salir)).

## Lecciones

El pad 16 en **GO** abre **LEARN**, las lecciones con voz. También están en la
última tarjeta de una pista vacía, **Learn**, tras **Audio** (mira
[Crear una pista nueva](tracks.md#crear-una-pista-nueva)).

LEARN muestra los cursos como tarjetas, con lo que dura cada uno. Gira la rueda
para elegir uno y púlsala, o pulsa **B3** (**START**). **B1** vuelve a **GO**.
Un curso terminado conserva una marca de verificación y dice **DONE**.

| Curso | Qué cubre |
| --- | --- |
| Welcome | Cómo funcionan las lecciones, la MPC y Perfect'OS, tus primeros sonidos. |
| The Machine | Las páginas, **B1**–**B3**, **K1**–**K3**, **SHIFT**, deshacer, el Menu y salir. |
| Playing | Los pads, la velocity, los bancos, cambiar de kit, 16 Levels, la afinación y el volumen de un pad. |
| Record | Tempo y metrónomo, un ritmo en bucle, quantize y swing, Step Edit. |
| Build | Una pista por familia, una estrofa y un estribillo, mute y solo, dos charles que se cortan entre sí. |
| Sample | Cargar un bucle, quedarte con la parte buena, grabar tu sonido, cortarlo en slices, un ritmo nuevo. |
| Stems | Separar un bucle en batería, bajo, música y voces, mute y solo, congelar un pad, resample. |
| Mixer | Volumen y panorama, una reverb compartida, efectos de pista y el master, efectos en directo. |
| Make a song | Escenas en directo, la página Song, guardar y exportar, pasarlo al ordenador. |

Durante un curso:

- Una voz dice cada paso en el idioma de las lecciones. El primer curso empieza
  explicando cómo funcionan las lecciones.
- La cabecera muestra el número del paso y lo que hay que hacer. El botón o el
  pad del paso parpadea, y los pads que nombra la voz se iluminan. **B1**–**B3**
  y **K1**–**K3** no tienen luz: en su lugar, en la pantalla late la etiqueta de
  la tecla o la tarjeta del mando.
- La mayoría de los pasos piden un solo control, y cualquier otra pulsación no
  hace nada. En una explicación, pulsa la rueda para seguir. En un paso en el
  que tocas libremente, todos los controles funcionan; pulsa la rueda cuando
  hayas terminado. Algunos pasos esperan un resultado, como cuatro slices en
  Chop.
- Gira la rueda a la izquierda para oír el paso otra vez. Esto no funciona en
  un paso que usa la propia rueda.
- El curso funciona en su propio proyecto, con el kit de fábrica de la MPC. Tu
  proyecto se guarda primero y se vuelve a abrir cuando acaba el curso. El
  proyecto del curso no se guarda nunca.
- Perfect'OS pone Settings > **SEQ** > **Scenes** en **On** y **Launch** en
  **Next bar**, para que las escenas y los clips cambien en el siguiente
  compás. Tus dos ajustes vuelven cuando acaba el curso (mira
  [Escenas](sequencing.md#escenas)).
- El curso muestra las páginas de Basic, también cuando Perfect'OS está en Full.
- Para salir, mantén la rueda y pulsa el pad 16 (**LEAVE**).

Al final, **DONE** se muestra un momento y se vuelve a abrir tu proyecto, con
el Menu cerrado. Un curso que dejas a medias hace lo mismo.

Los cursos Sample y Stems usan dos bucles libres de derechos, **Lesson Drum
Loop** y **Lesson Stems Loop**. Perfect'OS los copia en `PerfectOS/Samples`
cuando arranca.

Las lecciones necesitan la tarjeta y los kits de fábrica de la MPC en su
almacenamiento interno. No empiezan durante una toma. Un proyecto de MPC Sample
que acabas de abrir debe guardarse antes (Project, **B1**).

### Idioma de las lecciones

Las lecciones hablan English, Français, Deutsch, Italiano, Español, Polski,
简体中文 (chino), 日本語 (japonés), 한국어 (coreano), Nederlands, Русский (ruso),
Українська (ucraniano) o Português. El predeterminado es el inglés. La voz,
los títulos de los cursos y la ayuda de las páginas lo siguen; el resto de la
pantalla sigue en inglés.

En el primer arranque, Perfect'OS pregunta el idioma: las tarjetas **LANGUAGE**
muestran cada idioma en sus propias palabras. Gira la rueda hasta uno y
púlsala, o pulsa **B3** (**PICK**). **B1** deja el inglés. Después, las tarjetas
**WELCOME** ofrecen tres maneras de empezar, en el idioma de las lecciones:
**Play the demo** (un proyecto nuevo con el kit de "Le Cercle" en los pads),
**First lesson** (la lección Welcome) o **A kit from a song** (un recordatorio
para abrir perfectos.local en el ordenador). Gira la rueda y después púlsala o
pulsa **B3** (**OK**). **B1** (**SKIP**) lo salta. En el primer arranque,
Perfect'OS también cambia a **Basic** (mira
[Basic y Full](settings.md#basic-y-full)).

Cada tarjeta de idioma muestra su bandera. Después del primer arranque, las
tarjetas vuelven en cada arranque, como **START** / **LANGUAGE**, en el idioma
en uso: pulsa la rueda o pulsa **B3** (**PICK**) para tomar la tarjeta en
mano, o **B1** (**BACK**) para mantener el idioma. **B2** (**AT START**) las
oculta en los próximos arranques: su luz se apaga y la cabecera muestra
**HIDDEN AT NEXT START** (otra pulsación las mantiene). Para recuperarlas, pon
Settings > **SCREEN** > **Language at start** en **On**.

Para cambiarlo más tarde:

- En LEARN, pulsa **B2**. Muestra el idioma en uso; cada pulsación pasa al
  siguiente.
- O abre Settings > **SCREEN** > **Language** (mira
  [Idioma](settings.md#idioma)).

### El último proyecto al arrancar

Perfect'OS no abre tu último proyecto por su cuenta: te lo pregunta, después
de las tarjetas de idioma. **Continuar** abre el proyecto cuyo nombre aparece
en la tarjeta, **Proyecto nuevo** empieza uno vacío y **Otro proyecto**
muestra la lista de proyectos. Gira la rueda y después púlsala o pulsa **B3**
(**OK**). **B1** (**SKIP**) se queda en un proyecto vacío. Para que el último
proyecto se abra sin la pregunta, pulsa **B2** (**AT START**) o pon Settings >
**SCREEN** > **Last project** en **Open at start**. Un proyecto puesto en
**OPEN AT START** en la lista de proyectos se abre siempre sin preguntar.

## MPC Quest

La última tarjeta de **LEARN**, **MPC Quest**, abre ocho juegos de práctica de
mattaereal: ejercicios cortos con puntuación, para entre dos cursos. El juego
está en el idioma de las lecciones. No tiene voz; los nombres de los juegos,
las teclas y los efectos siguen en inglés.

![MPC Quest: los juegos](../../images/screens/quest-es.png)

| Pad | Juego | Qué entrena |
| --- | --- | --- |
| 1 | Beat Highway | Golpea a tiempo las notas que caen. |
| 2 | Ear Detective | Escucha un beat y repítelo. |
| 3 | Beat Builder | Construye un bucle, capa a capa. |
| 4 | Posture Lab | Qué mano y qué dedo va en cada pad. |
| 5 | Shortcut Dojo | Qué hacen las teclas y los atajos de la app MPC de Akai. |
| 6 | Knob & FX Lab | Qué hacen a un sonido los filtros, el panorama y la puerta. |
| 7 | Chop Lab | Corta un sample en trozos limpios y tócalos. |
| 8 | 16-Levels Scale Lab | Toca un bajo o una melodía en su tonalidad. |

- **Empezar**: gira el codificador hasta un juego y púlsalo, o pulsa dos veces
  su pad. Abajo pone qué hacen **B1**, **B2** y **B3**.
- **Pads**: bombo en el pad 1, caja en el pad 2, charles cerrado en el pad 3.
  **PAD BANK** cambia a una disposición en espejo, para dos manos.
- **Salir**: **SHIFT** + **STOP**, o **POWER**. En Shortcut Dojo pulsa antes
  **B1**, o usa **POWER**.
- **Tu proyecto** se para, sigue cargado y queda como lo dejaste. El juego no
  se abre durante una grabación.
- **Paquetes**: **B2** en la primera pantalla cambia de paquete; hay tres.
- **Archivos**: puntuaciones en `PerfectOS/Quest/progress.json`, exportaciones
  en `PerfectOS/Samples/Quest`.

## Takeover de los mandos

**K1**–**K3** son mandos absolutos. Cuando un mando no está en el valor de su
tarjeta, la tarjeta muestra el valor atenuado con una marca donde está el
mando. De forma predeterminada, los mandos usan el takeover **Scaled**: el
valor se mueve hacia el mando hasta que se encuentran. Cámbialo en
[Settings](settings.md) (**KNOBS**).

## Deshacer

**SHIFT** + **−** deshace, **SHIFT** + **+** rehace. Perfect'OS guarda los
últimos 512 pasos.

Mantén **SHIFT** + **−** un momento para abrir la lista de deshacer. Muestra
los pasos, el más reciente arriba, cada uno con su pista y hace cuánto. **NOW**
marca dónde estás; los pasos que has deshecho están encima, atenuados.

- Gira la rueda, o pulsa **−** / **+**, para elegir un paso. Los pasos que hay
  encima se atenúan: se deshacen al ir ahí.
- Pulsa la rueda, o pulsa **B3** (**UNDO** o **REDO** y cuántos), para volver
  atrás o avanzar al estado posterior a ese paso. **START** es el estado
  anterior a todos los pasos de la lista.
- **B1** (**BACK**) cierra la lista sin cambios. Cualquier otro botón la cierra
  y hace su propia función. Una toma de grabación es un paso. Girar un mando
es un paso por
control. Mute, solo y el transporte no son pasos de deshacer, ni tampoco el
compás, la velocidad de una pista y el swing del proyecto. Cargar o crear un
proyecto borra el historial de deshacer.

## Borrar y copiar

- **ERASE** + pad en un kit, parado: vacía el pad.
- **ERASE** + un pad vacío en un kit, parado: cierra el hueco. Los pads
  siguientes bajan un puesto, con sus notas, por su banco y el siguiente: en el
  banco A, el pad 1 de B pasa a A16 y los pads de B bajan uno, y B16 queda
  vacío. El banco C se queda como está, y un hueco en el banco H nunca toma de
  A. Para sacar un pad y cerrar el hueco, pulsa **ERASE** + ese pad dos veces:
  la primera pulsación muestra una papelera y `A05`, la segunda una flecha y
  qué pads se han movido, como `A06-B01 down one`. Cada pulsación es un paso de
  deshacer.
- **ERASE** + pad en un kit, sonando: mantén los dos para borrar las notas de
  ese pad según las va pasando el cursor de reproducción. Las notas fuera de lo
  que mantienes se quedan. Un paso de deshacer.
- **ERASE** + pad en una pista keygroup, de plug-in o MIDI: borra las notas de
  esa tecla. Un paso de deshacer.
- **ERASE** + **CHOP** en Chop: quita todos los cortes, de modo que la región
  vuelve a ser un solo slice. Un paso de deshacer.
- **ERASE** + **SEQ RECORD** en un kit: borra del clip todas las notas del pad
  elegido. Un paso de deshacer. Con 16 Levels activado, este es el pad de 16
  Levels, así que se van todos los niveles.
- **ERASE** + mando: devuelve el valor a su valor predeterminado.
- **ERASE** + fader: borra la lane de Motion del fader. Un paso de deshacer.
- **ERASE** pulsado solo borra lo que tiene elegido la página:

| Página | ERASE solo |
| --- | --- |
| Roll | La nota elegida, o las notas marcadas |
| Step Edit | El evento elegido. En el modo STEPS: el paso del cursor |
| Scenes | El nombre y el tempo de la escena elegida |
| Clips | El clip. En las tarjetas **SCENE**: el nombre y el tempo de la escena |
| Tracks | La pista |
| Looper | El loop elegido (pregunta antes) |
| Effect chains | El efecto elegido |
| Chop | El slice elegido: se une al slice anterior (el slice 1 se une al siguiente) |
| Layers | La capa elegida |
| Mod | El destino elegido |
| Project | El proyecto elegido (pregunta antes) |
| Song | El clip bajo el cursor |
| Explorador de samples, selector de plug-ins | El archivo o la carpeta bajo el cursor, borrado de la tarjeta (pregunta antes) |

- **SHIFT** + **ERASE** copia. Donde elige, pulsa el origen y después el
  destino. Pulsa **ERASE** para parar.

| Dónde | SHIFT + ERASE |
| --- | --- |
| **PAD BANK** mantenido, o Tracks | Pistas |
| **SEQ** mantenido, o Clips | Los clips de la pista elegida |
| Scenes | Una escena, con copias de sus clips (mira [Página Scenes](sequencing.md#la-página-scenes)) |
| Step Edit en el modo STEPS | Un paso a otro paso |
| Roll con notas marcadas | Las notas marcadas: pulsa la rueda para pegarlas en el cursor |
| Roll, Step Edit en el modo PLAY, las páginas de tocar de una pista keygroup, de plug-in o MIDI | Las notas de una tecla a otra tecla |
| Las páginas de tocar de un kit | Pads del kit. Para copiar a otro kit, mantén **PAD BANK** y pulsa su pad entre el origen y el destino. |
| Song | El clip, colocado justo después de sí mismo |
| Project | El proyecto elegido |
| Effect chains | El efecto elegido, colocado justo después de sí mismo |
| Chop | El slice elegido, en el siguiente pad vacío |

Perfect'OS solo pregunta antes de una pérdida que deshacer no puede recuperar:
un archivo borrado de la tarjeta, los cambios sin guardar de un proyecto, el
audio del Looper, los ajustes. La pregunta dice lo que se pierde. **B1**
cancela, **B3** lo hace. O gira la rueda para elegir una opción y púlsala.

Todo lo demás ocurre al instante: un clip o una pista borrados, notas o una lane
de Motion borradas, un pad de kit vaciado, un efecto quitado, un plug-in
sustituido, un nuevo chop. La cabecera nombra lo que se ha ido, con las teclas
de deshacer a su lado durante 3 segundos. **SHIFT** + **−** lo recupera, y los
plug-ins con sus ajustes.

![Borrado al instante, con las teclas de deshacer](../../images/screens/seqclear.png)

## Silenciar y solo

Pulsa **MUTE** para activar el modo mute. Mantén **MUTE** para tener el modo
mute solo mientras lo mantienes.

- En una página de kit, los pads silencian pads del kit.
- En otras páginas, los pads silencian pistas.
- En la segunda fila del mezclador (**PAD BANK**), los pads silencian
  submezclas y buses.
- **SHIFT** + pad pone en solo.
- **SHIFT** + **MUTE** quita todos los mutes.

Los pads silenciados se iluminan en rojo. Los pads en solo se iluminan en
blanco.

Mientras suena un clip con **Mute quantize** activado (Settings > **SEQ**), un
mute o un solo espera al siguiente paso de la **Q** del clip, para que los
cortes caigan a tiempo. Su pad parpadea hasta entonces. Pulsa el pad otra vez
antes para cancelarlo. Con **Mute quantize** desactivado, un mute se oye al
instante. Al parar se aplica cualquier mute que siga esperando.

Con **Scenes** activado (Settings > **SEQ**), el mute de una pista se guarda en
la escena actual. Al lanzar una escena, el mute de cada pista se pone como lo
guarda la escena, cuando empiezan sus clips. Mira
[Escenas](sequencing.md#escenas). El solo y los mutes de pads de kit no se
guardan.

**Mute** en [Settings](settings.md) (**SEQ**) fija lo que hace un mute:

- **Audio**: la pista o el pad se queda en silencio al instante, como en la MPC.
- **Notes**: la pista o el pad no toca notas nuevas. Lo que está sonando se
  apaga solo. Una pista MIDI envía el Note Off de cada nota cuando toca.

Con **SEQ RECORD** activado, los mutes de pads de kit se graban en el clip.
Mira [Secuenciación](sequencing.md) (**Motion**).

## Luces de los pads

Los pads muestran lo que hace una pulsación en la página:

- El color de una pista: las notas o los pads de la pista. Un pad de kit con un
  color propio se ilumina de ese color (mira **COLOUR**).
- Blanco: el pad elegido, o una función del panel (por ejemplo, mientras se
  mantiene **SHIFT**).
- Rojo: silenciado, a punto de borrarse, o grabando.
- Más brillante significa más importante: el pad elegido, la velocity de una
  nota, un clip que suena.
- Un parpadeo significa que el pad espera a que empiece su lanzamiento.

Puedes poner las luces de los pads en blanco o apagarlas, hacer sus colores más
intensos (**Pad colours** en Vivid) y fijar con qué rapidez se apaga un pad
cuando termina su sonido, en [Settings](settings.md) (**PADS**).

## Juego de luces

Mantén **SAMPLE** y pulsa **MUTE** para activar o desactivar el juego de luces.
Todas las luces del panel siguen el tempo, y un pad que pulsas destella en
blanco. Los pads, los botones y las páginas funcionan como siempre. Mientras el
juego de luces está activado, mantén **SAMPLE** y pulsa **−** / **+** para
elegir su estilo: **Pulse**, **Sweep**, **Chase**, **Ripple** o **Levels** (los
pads muestran la mezcla como un medidor). El juego de luces está desactivado
cuando arranca Perfect'OS.

---

Previous: [Si vienes de la MPC Sample original](coming-from-the-stock-mpc-sample.md) · [Contents](../GUIDE.md) · Next: [Pistas](tracks.md)
