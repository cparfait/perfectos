# Proyectos y archivos

Previous: [MIDI y sincronización](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)

## La página Project

Pulsa **SHIFT** + **Pad 16**. Funciona en todas las páginas, también en el
explorador de samples (donde **SHIFT** + pad 1–15 carga un archivo en el
siguiente pad vacío) y en los tipos de una pista vacía.

![Project](../../images/screens/project.png)

- **B1** (**SAVE**): guarda ahora el proyecto en su archivo. Un proyecto que
  todavía no tiene archivo dice **SAVE AS**. **SHIFT** + **B1** (**SAVE AS**)
  lo guarda con un nombre nuevo; el archivo anterior se queda como estaba.
  **K3** (**FOLDER**) elige la carpeta en la que se guarda (mira
  [Elegir la carpeta](#elegir-la-carpeta)).
- **B2** (**OPEN**): la lista de proyectos.
- **B3** (**NEW**): empieza un proyecto nuevo (pregunta antes). La pregunta
  indica si el proyecto abierto se guarda primero o si se pierden sus
  cambios. **B3** (**NEW**) lo empieza sin pistas y abre los tipos de pista
  en la pista 1. **B2** (**KIT**) lo empieza con uno de los kits de fábrica
  de la MPC en la pista 1, así que los pads suenan enseguida. **B1** cancela.

O gira la rueda para elegir uno y púlsala.

### Elegir la carpeta

Cuando pones nombre a un proyecto para guardarlo, **K3** (**FOLDER**) elige
dónde va: **Projects** (lo más alto de `PerfectOS/Projects`), cualquier
carpeta que haya dentro, o **New folder**. Empieza en la carpeta que muestra
la lista de proyectos. Antes de abrir la lista, empieza en la carpeta del
proyecto abierto.

![SAVE AS con la carpeta en K3](../../images/screens/saveas.png)

Con **New folder**, **B3** (**SAVE**) pide después el nombre de la carpeta y
guarda el proyecto dentro. **B1** (**CANCEL**) ahí no guarda nada.

### Un nombre que ya existe

Cuando un proyecto de esa carpeta ya tiene ese nombre, Perfect'OS pregunta:

![SAVE AS pregunta antes de reemplazar un proyecto](../../images/screens/askreplace.png)

- **B1** (**CANCEL**): vuelve al nombre, para cambiarlo. No se guarda nada.
- **B2** (**KEEP BOTH**): guarda con un número después del nombre
  (**Song 2**).
- **B3** (**REPLACE**): guarda sobre el otro proyecto. Sus propios samples y
  bucles se van con él, y deshacer no puede recuperarlos. Con el nombre del
  propio proyecto abierto, la tecla dice **SAVE**.

### Guardar

Perfect'OS guarda el proyecto en segundo plano, como la app original. Tres
segundos después de la última vez que usaste un control, escribe el proyecto
en su archivo, siempre que no esté sonando, grabando ni imprimiendo nada. Un
proyecto nuevo recibe un archivo propio la primera vez: **Project 1**,
**Project 2** y así sucesivamente.

- La página Project muestra **SAVED**, o **UNSAVED** hasta el siguiente
  guardado.
- Mientras el secuenciador suena, no se guarda nada. Detén la reproducción y
  el guardado llega después.
- Un proyecto de MPC que abres no se guarda en segundo plano. Pulsa **B1**
  (**SAVE AS**) para darle un archivo propio.
- **B1** (**SAVE**) guarda al instante, sin esperar al guardado en segundo
  plano.
- Con MENU abierto (**GO**), el recuadro **PROJECT** tiene un borde y un punto
  ámbar mientras el proyecto tiene cambios sin guardar.
- La pantalla Exit guarda antes de apagar o salir.
- **NEW** y **LOAD** de otro proyecto guardan primero el proyecto abierto
  (**SAVES FIRST**). Un proyecto que aún no está guardado dice **CHANGES
  LOST**, y **LOAD** pregunta antes.
- Deshacer y rehacer no se guardan con el proyecto.
- Para conservar un estado anterior, pulsa **SHIFT** + **B1** (**SAVE AS**)
  antes de seguir.

Si la tarjeta no puede recibir el guardado (está llena, bloqueada o fuera), no se
pierde nada:

- El proyecto sigue abierto con sus cambios y la cabecera sigue en **UNSAVED**. Un
  proyecto sin cambios sigue guardado como estaba. Un aviso dice por qué, por ejemplo
  **Unsaved · card full**, y la página Project lo explica completo.
- El guardado en segundo plano lo intenta otra vez cada diez segundos.
- **NEW**, **LOAD** y la pantalla Exit solo siguen cuando el proyecto está guardado.
  También se espera a un **SAVE** que aún está en marcha, incluso con Autosave
  apagado, antes de preguntar nada. Si la tarjeta lo rechaza, **NEW** y **LOAD**
  preguntan: **B3** sale sin los cambios, **B1** se queda. En la pantalla Exit,
  **POWER OFF** y **MPC APP** dicen entonces **DISCARDS**: pulsa uno otra vez para
  salir sin guardar.
- Haz sitio en la tarjeta, y luego pulsa **B1** (**SAVE**).

Para guardar solo cuando tú quieras, apaga **Autosave**: en la página Project,
pulsa **SHIFT** + **B2** (**AUTOSAVE**). Con **SHIFT** mantenido, la luz de la
tecla está encendida mientras Autosave está activado. El ajuste es el mismo
para todos los proyectos. Un proyecto se abre en la pista y la escena que
estaban seleccionadas la última vez que se guardó. También se abre en el modo en el
que lo guardaste: **SAMPLE**, o **SEQ** (en Scenes, o en Clips con **Scenes**
apagado). Seleccionar otra pista u otro modo no es un cambio que Autosave guarde.

Con Autosave apagado:

- **B1** (**SAVE**) es la única forma de que el proyecto llegue a su archivo.
- Para volver a lo último que se guardó, abre la lista, pulsa la rueda sobre
  el proyecto abierto y elige **REVERT** (**TO SAVED**). Pregunta antes:
  **B3** (**REVERT**) vuelve atrás, **B1** cancela.
- **NEW**, **LOAD** de otro proyecto y la pantalla Exit no guardan. Mientras el
  proyecto tiene cambios, dicen **DISCARDS** (**LOAD**: **CHANGES LOST**), y
  **LOAD** pregunta antes.

La cabecera muestra **UNSAVED** en ámbar mientras el proyecto tiene cambios.

El chop de un sample se guarda en el archivo WAV del sample, como guarda la
MPC los slices: los slices, el tipo de chop y los cortes hechos a mano. El
chop vuelve con el sample en cualquier proyecto.

![La lista de proyectos](../../images/screens/projectlist.png)

En la lista:

- Gira la rueda para moverte. **K1** salta, **K2** ordena.
- Pulsa la rueda o **B3** para abrir una carpeta. **B1** vuelve atrás. En lo
  más alto de `PerfectOS/Projects`, **B1** sube a las carpetas propias de la
  tarjeta, así que se puede cargar un proyecto o un kit de cualquier sitio de
  la tarjeta. En lo más alto de la tarjeta, **B1** cierra la lista.
- **B2** cambia entre la tarjeta y la unidad interna de la MPC
  (**INTERNAL**). La unidad interna contiene los proyectos de la app
  original, su **Autosave**, y los **Demos** y **Kits** de fábrica. Es de solo
  lectura: sus proyectos tienen Load y Load kit.
- La lista se abre en el proyecto abierto la primera vez y después de cargar
  un proyecto; si no, donde la dejaste. Un proyecto que todavía no está
  guardado en la tarjeta la abre en lo más alto de la tarjeta. Cada unidad
  conserva su propia carpeta y su propia fila.
- **SHIFT** + **B2** (**FIND**) busca un proyecto por nombre (mira
  [Buscar un proyecto](#buscar-un-proyecto)).
- Pulsa la rueda o **B3** sobre un proyecto para abrir su ficha. Sus acciones
  son recuadros. El proyecto abierto tiene Save, Save as new, Rename,
  Duplicate, Move to folder, New folder here, Open at start (una luz después
  de la palabra está encendida mientras se abre al arrancar) y Delete. Otro
  proyecto tiene primero Load y **Load kit** (sin clips), que carga su primer
  kit en la pista seleccionada, con los
  [efectos de envío](kits-and-sampling.md#los-efectos-de-envío-de-un-kit) que usan sus
  pads.
- Save (o Load) viene elegido cuando se abre la ficha. Gira la rueda para
  elegir otro recuadro y púlsala. **B1** cierra la ficha. Delete pregunta
  antes: **B3** (**DELETE**) borra el archivo, **B1** cancela. Deshacer no
  puede recuperarlo.
- **ERASE** sobre un proyecto pide borrarlo, igual que Delete. **SHIFT** +
  **ERASE** lo duplica. En **STARRED** o **RECENT**, **ERASE** quita el
  proyecto de la lista y conserva su archivo.

![La ficha de un proyecto](../../images/screens/filesheetscroll.png)

![Delete pregunta antes](../../images/screens/askdelete.png)

Mientras se carga un proyecto, una ficha Loading muestra su progreso. El audio
se desvanece y vuelve.

### Proyectos con estrella y recientes

Las dos primeras filas de `PerfectOS/Projects`, y de la carpeta superior de la
tarjeta, después de **SD card access**, son **STARRED** y **RECENT**. Cada una
muestra cuántos proyectos contiene. Pulsar la rueda abre una como una
carpeta; **B1** vuelve atrás.

![STARRED y RECENT en lo más alto de la lista](../../images/screens/projectlisttop.png)

- **STARRED**: los proyectos a los que has puesto una estrella. **SHIFT** +
  **B3** (**STAR**) pone una estrella al proyecto que está bajo el cursor, o
  se la quita. La luz de la tecla está encendida en un proyecto con estrella,
  y un proyecto con estrella muestra una estrella en todas las carpetas.
- **RECENT**: los últimos 16 proyectos que abriste o guardaste, el más nuevo
  primero.

Un proyecto de otra carpeta muestra el nombre de esa carpeta. Un proyecto al
que cambias el nombre o que mueves sigue en las listas. Perfect'OS las guarda
en `PerfectOS/StarredProjects.txt` y `PerfectOS/RecentProjects.txt`.

### Buscar un proyecto

1. En la lista, pulsa **SHIFT** + **B2** (**FIND**).
2. Toca una tecla por cada letra de una parte del nombre, como en la ficha
   Name: **3** **7** encuentra Drive home y Night Drive. Las letras
   encontradas aparecen subrayadas en la lista, y la lista se acorta a medida
   que escribes. Las teclas buscan el principio de una palabra. Si ninguna
   palabra empieza así, con tres teclas o más se busca una parte dentro de una
   palabra. Los nombres que empiezan por las letras van primero. Sin nada
   escrito, el proyecto más nuevo va primero.
3. Gira la rueda, o pulsa el pad 1 o el 3, para elegir uno. **FOLDER** muestra
   dónde está. **−** y **+** se mueven de cinco en cinco.
4. Pulsa la rueda o **B3** (**OPEN**). La ficha del proyecto se abre con Load
   primero: púlsala otra vez para cargarlo.

![FIND con DR escrito](../../images/screens/projectfind.png)

En la tarjeta, FIND busca en `PerfectOS/Projects` y en `MPC-Sample/Projects`
de la app original, también en sus carpetas. En la unidad interna busca allí.
**ERASE** borra una letra, **SHIFT** + **ERASE** todas, y **B1**
(**CANCEL**) vuelve a la lista.

### Borrar un proyecto

1. Abre la lista de proyectos: **SHIFT** + **Pad 16**, y luego **B2**
   (**OPEN**).
2. Gira la rueda hasta el proyecto.
3. Pulsa **ERASE**: su ficha se abre en Delete.
4. Pulsa **ERASE** otra vez para borrarlo.

Borrar es definitivo: deshacer no recupera un proyecto. Desde el ordenador,
la página web también lo hace: la pestaña **Archivos**, la carpeta
`PerfectOS/Projects`, y luego borra el archivo `.mldp` del proyecto.

## Poner nombres

La ficha Name se abre cuando guardas o cambias el nombre de un proyecto, un
sample, un sonido, un banco, un marcador, una escena o una pista.

![La ficha Name](../../images/screens/nameproject.png)

- Los pads son el teclado de un teléfono: **1** **2** **3** en los pads
  13–15, **4** **5** **6** en los pads 9–11, **7** **8** **9** en los pads 5–7
  y **0** en el pad 2. Toca cada tecla una vez por cada letra: **3** **7**
  **8** **6** escribe Drum. No hace falta esperar entre toques.
- La palabra que escribes aparece subrayada. `1/4` a la derecha del nombre
  significa la primera de cuatro opciones: las palabras que forman las mismas
  teclas, y luego las demás letras de la última tecla. El pad 3 (**›**)
  muestra la siguiente, el pad 1 (**‹**) la anterior.
- Si ninguna palabra encaja, solo se subraya la última letra. El pad 3 cambia
  esa letra por la siguiente de su tecla, con el dígito al final. Cualquier
  nombre se puede escribir así.
- **0** escribe un espacio y termina la palabra. **1** tiene los signos `-`
  `_` `.` `&` `'` `(` `)`: tócala, y luego el pad 3 para el siguiente signo.
- Mantén una tecla para escribir su dígito. El pad 12 (**123**) pasa a los
  dígitos, uno por cada toque. Púlsalo otra vez (**ABC**) para volver a las
  letras.
- El pad 8 (**T9**) apaga y enciende T9. Brilla mientras T9 está activado. Con T9
  apagado, toca otra vez una tecla para cambiar su letra: **2** es A, **2** **2** es
  B, **2** **2** **2** es C, y luego 2. Para dos letras de la misma tecla, espera un
  momento o pulsa el pad 3 entre ellas. En otros momentos, los pads 1 y 3 mueven el
  cursor. Las letras escritas así nunca se cambian por una palabra. FIND no tiene pad
  **T9**.
- El pad 16 borra una letra. Mantenlo para borrar más, y luego palabras
  enteras. Borra hasta llegar a una palabra para cambiarla con los pads 1 y 3.
- Mientras una palabra está subrayada, **K1** (**WORD**) elige entre las
  mismas palabras, y luego entre palabras más largas que empiezan así. En otros
  momentos, **K1** (**SUGGEST**) elige un nombre ya hecho, como el mismo
  nombre con el siguiente número.
- Perfect'OS conserva las palabras de los nombres que guardas y las muestra
  primero la próxima vez. También encuentra las palabras de los nombres de tu
  proyecto, pistas, escenas, marcadores y sonidos.
- Gira la rueda para mover el cursor.
- **K2**, o **SHIFT** + rueda, cambia el carácter que está bajo el cursor.
- **ERASE** borra. **SHIFT** + **ERASE** borra todo el nombre.
- **B2** cambia las mayúsculas: **Abc** (una mayúscula al principio de cada
  palabra), **ABC** o **abc**. La palabra subrayada cambia con ellas.
- **B3** (**SAVE**) o pulsar la rueda guarda. **B1** cancela.

## Proyectos de MPC Sample

Perfect'OS abre proyectos originales de MPC Sample (`.xpj`), estén donde estén
en la tarjeta. Cuando la tarjeta tiene la carpeta `MPC-Sample/Projects` de la
app original, la lista de proyectos la muestra como la carpeta **MPC Sample**.
Pulsa **B2** (**INTERNAL**) para ver los proyectos de la unidad interna de la
MPC, con los demos y los kits de fábrica.

Su ficha tiene Load y Load kit. Load abre una copia. El proyecto original no
cambia. **SAVE AS** en la página Project crea un proyecto de Perfect'OS
(`.mldp`) con sus propias copias de los samples (mira [Los samples de un
proyecto](#los-samples-de-un-proyecto)).

- Cada pista Drum pasa a ser una pista de kit. Cada secuencia pasa a ser el
  clip con ese número, con su tempo. El nombre de una secuencia pasa a ser el
  nombre de la escena en **Scenes** (un nombre por defecto, como *Sequence
  01*, se queda en blanco).
- Cada clip conserva el compás de su secuencia. Cuando las secuencias tienen
  compases distintos, **BPM per clip** está activado, y con un solo tempo
  global cada clip tiene ese tempo.
- La canción pasa a ser **Song** (mira [Song](song.md)):
  - Cada paso pasa a ser un clip en cada pista que tiene notas en su
    secuencia. Una pista sin notas en esa secuencia no recibe ningún clip
    allí.
  - Un clip dura lo que la secuencia multiplicado por sus repeticiones. Los
    pasos se siguen unos a otros desde el compás 1.
  - Cada paso tiene un marcador con el nombre de su secuencia, o **SCENE** y
    su número.
  - Cuando las secuencias tienen tempos propios, el carril de tempo cambia el
    tempo donde el tempo de un paso difiere del paso anterior. Con un solo
    tempo global, o con **Ignore Tempo** activado, la canción no tiene carril
    de tempo.
  - Perfect'OS tiene una sola canción. Cuando el proyecto tiene más de una
    canción con pasos, se abre la primera. El mensaje de después de cargar
    avisa cuando se ha dejado algo fuera.
- Los proyectos de MPC 3 se abren igual. Sus pistas Keygroup pasan a ser
  pistas de keygroup, y sus pistas Audio pasan a ser pistas de audio (mira
  [Pistas de audio](audio-tracks.md)).
- Se traspasan: regiones de los pads, afinación, volumen, panorámica, tipo de
  reproducción, mono, grupo de mute, envolvente, bucle, Warp, filtro y pads
  con varias capas.
- No se traspasan: Pad FX, efectos de inserción y envíos.

## Los samples de un proyecto

Cada guardado copia los samples que toca el proyecto en una carpeta a su
lado, `<name> Samples`, como hace la app original. El proyecto toca entonces
esas copias. Mover, renombrar o borrar los paquetes de samples de la tarjeta
no cambia el proyecto.

- Un sample con el nombre de otro que ya está en la carpeta se copia como
  `<name> 2`.
- Un archivo ya copiado solo se copia de nuevo cuando el archivo del que
  vino ha cambiado desde entonces.
- Un sample que ningún pad usa ya se quita de la carpeta en el siguiente
  guardado. Después de **Trim Sample**, la carpeta solo tiene el archivo
  recortado. Cuando el más largo ya estaba en la carpeta, se queda hasta el
  primer guardado después de volver a abrir el proyecto, para que **UNDO**
  pueda recuperarlo.
- Los instrumentos (`.sfz`, `.xpm`, `.sf2` y los demás) no se copian.
  Nombran otros archivos propios, así que el proyecto los toca desde donde
  están.
- Un sample que aún se está escribiendo (una grabación o un resample) se copia
  en el siguiente guardado.
- Cuando no se puede copiar un sample (la tarjeta está llena), el mensaje dice
  cuántos. El proyecto se guarda entonces nombrando los samples donde están.

La carpeta va con el proyecto: **Rename**, **Move** y **Duplicate** se la
llevan, y borrar el proyecto la borra. Una carpeta con ese nombre creada en un
ordenador nunca se vacía ni se borra.

### Samples movidos antes

Un proyecto guardado antes de que conservara copias nombra sus samples donde
estaban. Cuando un proyecto así se abre y un sample no está allí, Perfect'OS
busca en la tarjeta un archivo con el mismo nombre:

- La búsqueda se hace mientras trabajas. El mensaje dice cuántos samples se
  encontraron y cuántos no.
- Entre varios archivos con ese nombre, gana el que está en una carpeta con el
  mismo nombre que antes (`Packs/Drums/Kick.wav` movido a
  `User/Drums/Kick.wav`).
- Cada archivo encontrado suena al instante en su pad. El siguiente guardado
  lo copia en la carpeta del proyecto.
- Un sample que no se encuentra queda en silencio. Vuelve a ponerlo en su pad
  a mano.

## Una tarjeta nueva

Para pasar a una tarjeta nueva, copia las carpetas de la tarjeta antigua a la
nueva con los mismos nombres, por ejemplo `PerfectOS/Projects`,
`PerfectOS/Samples` y `PerfectOS/Plugins`. Los proyectos y los archivos de
banco encuentran entonces sus samples y plug-ins en el mismo sitio de la
tarjeta nueva.

## SD card access

Conecta la MPC a un ordenador para copiar archivos a la tarjeta y desde ella,
sin sacarla.

1. Conecta la MPC al ordenador con un cable USB-C.
2. Abre la lista de proyectos (**SHIFT** + **Pad 16**, **B2**) y pulsa la
   rueda sobre **SD card access**, arriba del todo.
3. La tarjeta aparece en el ordenador como una unidad. Copia tus archivos.
4. Expulsa la unidad en el ordenador. La MPC recupera la tarjeta sola
   (**Ejected on the computer**) y la vuelve a leer.

Perfect'OS cierra antes sus propios archivos en la tarjeta, así que las pistas
de audio y las pistas congeladas quedan en silencio hasta que la tarjeta
vuelve. Si algo más sigue teniendo un archivo abierto pasados 5 segundos, la
página dice **IN USE**. Pulsa **B1** e inténtalo de nuevo.

![SD card access](../../images/screens/cardaccess.png)

Desenchufar el cable USB-C también devuelve la tarjeta a la MPC. Aun así
puedes pulsar **B1** (**EJECT**) para recuperarla al instante.

Mientras la tarjeta está prestada al ordenador, la página web no puede
acceder a ella: su pestaña **Archivos** y sus subidas dicen que la tarjeta
está prestada al ordenador (SD card access) en lugar de «no SD card».

## Compartir archivos

Mientras Perfect'OS funciona, un ordenador conectado por USB-C también puede
abrir la tarjeta como una unidad de red. Perfect'OS sigue funcionando y
conserva la tarjeta.

1. Actívalo en **SETTINGS** > **SYSTEM** > **FILE SHARING**. Está apagado cuando
   Perfect'OS es nuevo.
2. Conecta la MPC al ordenador con un cable USB-C.
3. En un Mac, elige **PERFECTOS** en **Network** en la barra lateral del
   Finder, o elige **Go** > **Connect to Server** y escribe
   **smb://perfectos.local**. En Windows, abre `\\192.168.155.1` en el
   Explorador de archivos.
4. Conéctate como **Guest**, o escribe cualquier nombre con la contraseña
   vacía.
5. Abre **SD Card**. Copia tus archivos.
6. Expulsa **SD Card** en el ordenador cuando termines.

Cualquiera que use el ordenador puede leer y cambiar todos los archivos de la tarjeta
mientras compartir archivos está activado. Apágalo cuando termines. Mientras el ordenador tiene **SD Card**
abierta, SD card access no se inicia; expúlsala antes en el ordenador.
Compartir archivos necesita el firmware 1.3.0.12 de la MPC; con el firmware
1.4 no se inicia.

Mientras la tarjeta está montada en el ordenador, los pads siguen tocando la
pista seleccionada, y **PLAY**, **STOP** y **MAIN VOLUME** siguen
funcionando. Los demás controles esperan. El audio USB y el MIDI USB siguen
funcionando. Si pulsas **B1** antes de expulsar la unidad, la página muestra
**STILL MOUNTED**. Pulsa **B1** otra vez y Perfect'OS pregunta si quieres
expulsarla de todos modos.

## Archivos en la tarjeta

| Carpeta | Contenido |
| --- | --- |
| `autorun/` | El propio Perfect'OS. No lo cambies. |
| `PerfectOS/Samples/` | Tus samples. Perfect'OS escribe aquí `Recorded/`, `Edits/`, `Banks/`, `Looper/`, `Expansions/`, `Keygroups/` (programas muestreados automáticamente) y `Stems/` (los stems de un sample). |
| `PerfectOS/Projects/` | Proyectos (`.mldp`), y las carpetas `Loops`, `Prints` y `Audio` de cada proyecto |
| `PerfectOS/Mixdowns/` | Mezclas finales de canciones |
| `PerfectOS/Stems/` | Los stems de una canción |
| `PerfectOS/MIDI/` | Archivos MIDI exportados |
| `PerfectOS/MPC 3/` | Proyectos de MPC 3 exportados desde Song |
| `PerfectOS/Ableton/` | Live Sets de Ableton exportados desde Song, una carpeta cada uno |
| `PerfectOS/Progressions/` | Progresiones de acordes que creas |
| `PerfectOS/Sounds/` | Sonidos que guardas |
| `PerfectOS/Cache/` | Samples de instrumentos decodificados, y samples largos MP3, FLAC, Ogg y AIFF como WAV. Se puede borrar sin problema: Perfect'OS los vuelve a crear. |
| `PerfectOS/Plugins/` | Plug-ins VST3, LV2, CLAP y VST2 |
| `PerfectOS/Plugin Data/` | Ajustes y presets de plug-ins |
| `PerfectOS/iPhone/` | Lo que empareja la MPC con un iPhone para usar su internet. Bórrala para olvidar todos los teléfonos. |
| `PerfectOS/Schwung/` | Los módulos de Schwung, sus presets y lo que guardan (mira [Dónde guardan los módulos sus archivos](plug-ins.md#dónde-guardan-los-módulos-sus-archivos)) |
| `PerfectOS/Crashes/` | Informes de fallos, un archivo por fallo (mira [Solución de problemas](exit-and-troubleshooting.md#solución-de-problemas)) |
| `PerfectOS/SysEx/` | Archivos `.syx` para pistas MIDI |
| `PerfectOS/settings` | Los ajustes de Perfect'OS |

Perfect'OS no crea otras carpetas en lo más alto de la tarjeta. `Samples/` y
`SysEx/` ahí, donde las guardaban las versiones anteriores, se siguen
leyendo. Mueve lo que haya en `Samples/` a `PerfectOS/Samples`, y los
proyectos encontrarán sus samples en el sitio nuevo.

## La página web

Mientras Perfect'OS funciona, conecta la MPC a un ordenador con USB-C y abre
**http://perfectos.local** (o **http://192.168.155.1**) en un navegador. Su
cabecera muestra **Perfect'OS** y la versión que funciona mientras la MPC
responde. Mientras un Mac comparte internet con la MPC, solo se abre
**http://perfectos.local** (mira
[Compartir internet del ordenador](plug-ins.md#compartir-internet-del-ordenador)).

**Start**, arriba en la página de inicio, lleva a lo esencial: tres
recuadros (Beat-Train, Song → Kit, aprendizaje) y el **proyecto abierto en la
MPC**, con su nombre y si tiene cambios sin guardar. **New project** abre uno
nuevo (con el kit de fábrica en la pista 1), **Guardar** guarda el abierto,
**Open…** lista los proyectos de la tarjeta. Antes de dejar un proyecto con
cambios, la página pregunta: **Save first**, **Go on without saving** o
**Cancel**. El enlace **One-page sheet** abre la hoja imprimible. Tiene estas
pestañas:

- **Dispositivo**: la pantalla de la MPC, en directo (unas seis imágenes por
  segundo), la versión que funciona, el espacio libre de la tarjeta y los
  plug-ins de `PerfectOS/Plugins`. Suelta un zip de versión de Perfect'OS
  sobre **Actualización** y pulsa **Enviar** (mira
  [Actualizar Perfect'OS](#actualizar-perfectos)), o el `-mpc-sample.zip` de un
  plug-in sobre **Plug-ins** y pulsa **Instalar** (mira
  [Qué funciona](plug-ins.md#qué-funciona)).
- **Archivos**: las carpetas de la tarjeta. Reproduce archivos de audio en el
  navegador, descarga archivos, sube archivos (con **Subir** o soltándolos
  sobre la lista), crea carpetas (**Carpeta**) y borra archivos o carpetas. El
  navegador pregunta antes de borrar. Una subida nunca reemplaza un archivo
  con el mismo nombre. La carpeta `autorun` no se muestra. Las carpetas de
  kit enteras, los zips de kits y las expansiones de MPC se suben de una vez
  (mira [Enviar un kit desde la página web](#enviar-un-kit-desde-la-página-web)).
- **Get more**: la lista de plug-ins de Ellic Studio y el catálogo de módulos de
  Schwung. Instálalos, actualízalos y quítalos en la tarjeta (mira
  [Conseguir más plug-ins](plug-ins.md#conseguir-más-plug-ins) y
  [Módulos de Schwung](plug-ins.md#módulos-de-schwung)).
- **Primeros pasos** y **Manual**: páginas paso a paso (en francés; en los
  demás idiomas esta pestaña abre el inicio rápido) y esta guía, con
  búsqueda. Funcionan sin conexión a internet.

La página habla trece idiomas. Elige uno en la lista de arriba a la derecha,
bajo su bandera; el navegador lo recuerda. El manual y el inicio rápido lo
siguen.

Para Screen Mirror en un navegador o en OBS, abre **perfectos.local/mirror**
(mira [Screen Mirror](settings.md#screen-mirror)). **perfectos.local/storage**
muestra, como texto sin formato, cómo ve la MPC su almacenamiento y la
tarjeta; ayuda cuando SD card access no encuentra ninguna tarjeta.

Las subidas esperan mientras la tarjeta está en un ordenador con SD card
access. Cuando Perfect'OS se detiene, vuelve la página web propia de la MPC.

### Enviar un kit desde la página web

En **Archivos**, abre la carpeta donde va el kit (por ejemplo
**PerfectOS › Samples**), y luego:

- **Carpeta de kit**: elige la carpeta del kit en el ordenador. Se recrea tal
  cual, con sus subcarpetas (programas `.xpm`, samples, una expansión de MPC
  descomprimida).
- O arrastra la carpeta a la lista de archivos.
- O envía el **.zip** del kit. La página pregunta si descomprimirlo aquí;
  **Cancel** envía el zip tal cual.
- O envía **expansiones de MPC** (`.xpn`), una o varias a la vez. La página
  pregunta una vez, y luego instala cada una aquí, en una carpeta con su
  nombre. **Cancel** envía el `.xpn` tal cual. Una expansión protegida
  (cifrada) se envía tal cual: en la MPC, selecciónala en el explorador de
  samples y pulsa la rueda para instalarla (mira
  [Expansiones y portadas](kits-and-sampling.md#expansiones-y-portadas)).

Los archivos ocultos de macOS (`._…`, `__MACOSX`) se dejan fuera. En la MPC,
el kit aparece entonces en el explorador de samples.

### Un adaptador Ethernet USB

Un adaptador Ethernet USB pone la MPC en tu red y en línea: **Get more**, en la MPC y
en la página web, descarga sin un ordenador, y cualquier ordenador, teléfono o tableta
de la red puede abrir la página web.

1. Conecta el adaptador a un hub USB con alimentación y el hub al puerto USB-C de la
   MPC. El puerto no da corriente.
2. Conecta el adaptador a tu router con un cable de red.
3. En **Settings** > **SYSTEM**, pon **USB HOST** en **On**.
4. Espera a que **NETWORK** muestre una dirección. Pulsa la rueda sobre ella: la
   página muestra la dirección y un **PIN**.
5. Abre **http://perfectos.local**, o **http://** y esa dirección, en un dispositivo
   de la misma red, y escribe el PIN.

![NETWORK: la dirección y el PIN](../../images/screens/network.png)

El navegador mantiene la sesión hasta que la MPC se reinicia o pulsas **B3 NEW PIN**.
El PIN es otro en cada arranque. Después de cinco PIN equivocados, nadie puede entrar
durante un minuto.

La página usa HTTP simple, sin cifrar: quien pueda leer el tráfico de tu red también
puede leer el PIN. Usa el adaptador en una red de confianza.

Mientras USB HOST está en On, el audio USB, el MIDI y compartir archivos con un
ordenador están apagados. Probado con un adaptador Realtek (el driver `r8152`) con el
firmware 1.3.

### Internet de un iPhone

Un iPhone que comparte su internet por USB (**Personal Hotspot**, Compartir Internet)
pone la MPC en línea sin router ni ordenador. Las descargas usan los datos móviles del
teléfono.

1. Conecta un hub USB con alimentación al puerto USB-C de la MPC y el iPhone al hub,
   con su propio cable. Un iPhone conectado directamente a la MPC no funciona: el
   puerto no da corriente.
2. En **Settings** > **SYSTEM**, pon **USB HOST** en **On**.
3. En el iPhone, abre **Settings** (Ajustes) > **Personal Hotspot** (Compartir
   Internet) y activa **Allow Others to Join** (Permitir a otros conectarse).
4. Cuando **NETWORK** muestre **Tap Trust on the iPhone**, desbloquea el teléfono,
   toca **Trust** (Confiar) y escribe su código. La MPC lo recuerda: la próxima vez el
   teléfono se conecta solo.
5. Espera a que **NETWORK** muestre una dirección.

**Turn on Personal Hotspot** significa que falta el paso 3. Si tocaste **Don't Trust**
(No confiar), desenchufa el teléfono y vuelve a enchufarlo.

La página web pide el **PIN** también aquí, como con un adaptador Ethernet USB. Con
los dos en el hub, Perfect'OS muestra la dirección del adaptador.

La tarjeta recuerda el teléfono, en `PerfectOS/iPhone`, así que tocas **Trust** una
sola vez. Los archivos de ahí son llaves del teléfono: borra la carpeta antes de darle
la tarjeta a otra persona.

## De una canción a un kit en la página web

La pestaña **Song → Kit** de la página web convierte una canción (MP3, WAV,
FLAC, Ogg, AIFF o M4A, de 10 minutos como máximo) en sus cuatro stems y un
kit de batería de 16 pads, guardado como un banco en la tarjeta.

1. Abre **perfectos.local**, pestaña **Song → Kit**.
2. Elige la canción y ponle nombre al kit (si no, toma el nombre del
   archivo).
3. **Separate on**: **this PC** (por defecto) o **the MPC**.
4. **Send and make the kit**. La barra muestra cuánto falta.

**En este PC**, el navegador separa la canción con el procesador del
ordenador: el mismo motor que el de la MPC (Spleeter), pero unos segundos por
minuto de canción. La primera vez, la página carga de la tarjeta el modelo de
separación (78 MB) y lo conserva. Los cuatro stems se envían a la MPC, que
corta el kit. Deja la página abierta hasta el final.

**En la MPC**, la canción va a `PerfectOS/Samples/Imports` y la máquina la
separa ella misma: aproximadamente un minuto por minuto de canción, tres
veces más con **Best quality**. Puedes cerrar la página y seguir tocando
mientras tanto.

**Lo que obtienes:**

- Los cuatro stems en `Samples/Stems`: `<name> DRUMS`, `BASS`, `MUSIC` y
  `VOCALS`.
- Los sonidos del kit en `Samples/Song Kits/<name>`: los golpes del stem de
  batería, ordenados por su sonido: para cada tipo, primero el sonido que más
  usa la canción.
- Un banco en `Samples/Banks`, con el nombre `<name> <tempo> BPM`: el banco A
  es el kit con el bombo en el pad 1 (1 bombo, 2 caja, 3 charles, 4 plato, 5
  tom, 6 una segunda caja, 7 charles abierto, 8 tom de suelo, 9-16 más
  variantes), el banco B los cuatro stems en los pads 1-4, el banco C el mismo
  kit ordenado (1-2 bombos, 3-4 y 8 cajas, 5-6 charles cerrados, 7 charles
  abierto), el banco G el kit dispuesto como en Beat-Train (1 caja, 2 charles,
  3 tom, 4 plato, 5 bombo, 8 tom de suelo), los bancos D, E y F 16 chops del
  bajo, de la música y de las voces, compás a compás al tempo (un stem casi
  silencioso no recibe banco). Ábrelo desde la carpeta **Banks** del
  explorador de samples como un banco que hubieras guardado: la ficha LOAD KIT
  pone cada banco en su sitio (de A a G). El tempo de su nombre fija el del
  proyecto.

La página muestra los 16 pads: haz clic en ellos para oír cada sonido.
**Download the kit (.zip)** lleva los sonidos del kit al ordenador, y cada
stem tiene su propio enlace de descarga. Los kits hechos antes aparecen en una
lista al final de la página.

**Load on the MPC.** Este botón, bajo los pads o en la lista de kits, abre un
proyecto nuevo en la MPC con el kit en la pista 1: todos sus bancos en su
sitio (A el kit, B los stems, C el kit en el orden de la MPC, de D a F los
chops), sin explorador ni LOAD KIT. El proyecto toma el nombre del kit y el
tempo de su banco. Cuando el proyecto abierto en la MPC tiene cambios sin
guardar, la página pregunta antes: **Save, then load**, **Load without
saving** o **Cancel**.

**Recortar un sonido del kit.** Haz clic en un pad: su onda se abre en el
stem de batería, alrededor del golpe. Arrastra la línea verde (inicio) y la
roja (final), escúchalo con **Play the cut**, y luego **Save**: la MPC vuelve
a cortar el sonido del stem de batería y reemplaza el archivo. En la MPC,
carga el banco otra vez para oír el sonido nuevo.

**Beat-Train.** Cada kit también crea una canción en
`BeatTrain/Songs/<name>`: su partitura de batería (4 niveles) a partir de los
golpes del stem de batería, los cuatro stems como su audio, y una carpeta
`sounds` con los sonidos del kit para cada pad. **Play in Beat-Train** abre la
página del juego (mira [Beat-Train](beat-train.md)). Para un kit hecho antes,
**Make for Beat-Train** en la lista lo crea.

**Borrar un kit.** **Delete**, en la lista, muestra primero todo lo que saldrá
de la tarjeta (los sonidos del kit, su banco, sus cuatro stems y su canción de
Beat-Train), y lo borra cuando confirmas. No se puede deshacer.

La MPC separa una sola cosa a la vez: mientras STEMS funciona en la máquina,
la página espera.

## Actualizar Perfect'OS

1. Descarga el zip de la versión nueva (`PerfectOS-MPC-Sample-<version>.zip`).
   No lo descomprimas.
2. Copia el zip en el nivel superior de la tarjeta, con **SD card access** o
   un lector de tarjetas. O envíalo desde un navegador: con la MPC conectada
   al ordenador por USB-C, abre **http://perfectos.local** (o
   **http://192.168.155.1**), elige el zip en **Actualización** y pulsa
   **Enviar**.
3. Cuando la reproducción está detenida, Perfect'OS pregunta **Update to
   <version>?**. Pulsa **B3** (**INSTALL**). Para conservar esta versión por
   ahora, pulsa **B1** (**LATER**). Perfect'OS vuelve a preguntar después de
   SD card access o la próxima vez que arranque.
4. Perfect'OS guarda el proyecto, comprueba el zip, lo escribe en la tarjeta y
   se reinicia. La cabecera muestra entonces **Updated to <version>**.
   Perfect'OS borra el zip de la tarjeta.

![La pregunta de actualización](../../images/screens/updateask.png)

Perfect'OS solo ofrece versiones oficiales más nuevas que la que funciona. Un
zip que se ha modificado, o que no viene de la página de versiones de
Perfect'OS, se ignora. Si la actualización falla (por ejemplo, la tarjeta
está llena), la pantalla muestra el motivo y no se cambia nada. Pulsa **B1**
para cerrarla. La versión anterior se queda en la tarjeta en
`autorun/perfectos.prev`.

Melodee 0.1.0 no puede actualizarse así. Para pasar desde la 0.1.0, instala
la versión nueva a mano, como en [Instalación](../../../README.md#install).

### Actualizaciones y menús de arranque

Una actualización se instala donde funciona Perfect'OS: en lo más alto de la
tarjeta (`autorun/perfectos`), o en la carpeta de un menú de arranque como el
de SampleBoot (`autorun/mods/<name>/perfectos`). Bajo un menú de arranque, los
archivos `autorun.sh` del propio menú no se tocan. Los pasos son los mismos
en los dos casos.

---

Previous: [MIDI y sincronización](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)
