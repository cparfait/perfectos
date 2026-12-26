# Salir y solución de problemas

Previous: [Settings](settings.md) · [Contents](../GUIDE.md) · Next: [Tablas de atajos](shortcut-tables.md)

## Salir

Pulsa **POWER** brevemente. Se abre la pantalla Exit.

![Exit](../../images/screens/exitcard.png)

- **B1** (**STAY**), o **POWER** otra vez: vuelve a Perfect'OS.
- **B2** (**POWER OFF**): guarda el proyecto y apaga la MPC.
- **B3** (**MPC APP**): guarda el proyecto y ejecuta la app original hasta la
  próxima vez que se encienda la MPC.
- **OTHER OS**, la fila de debajo: reinicia la MPC en el menú de arranque de la
  tarjeta, como SampleBoot, para arrancar otro sistema. Gira la rueda más allá
  de **MPC APP** hasta que la fila diga **OTHER OS - PUSH TO RESTART** y
  púlsala. Con **Autosave** activado, primero se guarda el proyecto. Si la
  tarjeta no tiene menú de arranque, Perfect'OS arranca de nuevo (mira
  [Other OS](basics.md#other-os)).

O gira la rueda para elegir una opción y púlsala. **STAY** está elegida cuando
se abre la pantalla. La cabecera muestra **UNSAVED** mientras el proyecto tiene
cambios, y **SAVED** cuando ya están guardados. Con **Autosave** desactivado
(página Project, **SHIFT** + **B2**), **POWER OFF** y **MPC APP** no guardan:
dicen **DISCARDS** mientras el proyecto tiene cambios.

La próxima vez que arranque Perfect'OS, abre el proyecto configurado para
abrirse al inicio, o si no el último proyecto que abriste o guardaste.

## Solución de problemas

**Perfect'OS no arranca.** Comprueba que la MPC tiene el firmware 1.3.0.12,
1.4.0.7 o 1.4.0.8, y que la carpeta `autorun` y `autorun.sh` están en el nivel
superior de la tarjeta, con sus archivos sin cambios. Con el firmware 1.4, el
Developer Mode debe estar activado (Settings de la app original,
**DEV ENHANCEMENTS (BETA)**), y la app original pregunta antes de ejecutar el
script autorun de la tarjeta: pulsa Yes.

**Ha vuelto la app original.** Si Perfect'OS se cuelga o no consigue arrancar,
arranca en su lugar la app original. Apaga y enciende la MPC para arrancar
Perfect'OS otra vez. Con el firmware 1.4, la app original pregunta cada vez que
arranca si ejecuta el script autorun de la tarjeta: pulsa Yes para arrancar
Perfect'OS otra vez. Un fallo escribe un informe en `PerfectOS/Crashes` en la
tarjeta, un archivo por fallo, con los últimos botones pulsados y las páginas en
las que estaban. Adjúntalo cuando informes del problema.

**Una página o una tecla de esta guía no está.** Perfect'OS está en Basic. Pulsa
**SHIFT** + **Pad 8** y gira **K1** (**FEATURES**) hasta **Full** (mira
[Basic y Full](settings.md#basic-y-full)).

**Crujidos o cortes de sonido.** Abre Settings, **SYSTEM**. Muestra la carga del
procesador por núcleo, los cortes de audio y los problemas de lectura de la
tarjeta, cada uno en ámbar con un recuento en cuanto ocurre. Usa un búfer de
audio mayor en **AUDIO**, o quita efectos o plug-ins de la pista más cargada (la
cabecera del Menu muestra la CPU y la carga de la pista elegida).

![System con cortes de audio y problemas de lectura de la tarjeta](../../images/screens/abouttrouble.png)

**Un plug-in no se carga.** El selector muestra el motivo, por ejemplo "Windows
and Mac builds only". Perfect'OS solo ejecuta versiones para Linux ARM. Un
plug-in que se carga pero no puede abrirse muestra **WON'T OPEN** o **MISSING
LIBRARY** en la página **EDIT** de Stage. Una ranura cuyo plug-in o módulo ya no
está en la tarjeta muestra **NOT INSTALLED**: devuélvelo a su sitio, o instálalo
otra vez, y luego carga el proyecto de nuevo. Si un plug-in de 32 bits se cuelga, su
página dice **STOPPED**: elígelo otra vez para volver a abrirlo. Un plug-in con
**Stopped Perfect'OS** en su fila detuvo Perfect'OS mientras la lista lo
examinaba (mira [Instrumentos plug-in](plug-ins.md#plug-ins-de-instrumento)).
Para un módulo de Schwung, mira
[Cuando un módulo no se carga](plug-ins.md#cuando-un-módulo-no-se-carga).

**perfectos.local no se abre después de que un Mac deje de compartir internet.**
El Mac puede quedarse sin dirección en el cable. Cuando nada en el cable responde a
la MPC después de dejar de compartir, Perfect'OS apaga la red USB de la MPC durante
cinco segundos y la vuelve a encender, una sola vez, como si desenchufaras el cable.
Esto ocurre en medio minuto más o menos desde que dejas de compartir, sin pulsar
nada. Si después perfectos.local sigue sin abrirse, desenchufa el cable USB-C, espera
unos segundos y vuelve a enchufarlo.

**Un instrumento o un sample largo se carga despacio.** Los samples FLAC, Ogg,
AIFF y SoundFont de un instrumento, y los samples largos MP3, FLAC, Ogg y AIFF,
se decodifican en `PerfectOS/Cache` la primera vez. Las cargas siguientes son
rápidas. Los samples WAV no necesitan decodificarse.

**El acceso a la tarjeta SD no encuentra ninguna tarjeta.** Abre
**perfectos.local/storage** en el navegador del ordenador. Muestra, como texto
sin formato, cómo ve la MPC su almacenamiento y la última palabra del acceso a
la tarjeta SD. Adjúntalo cuando informes del problema.

**La página web dice que la tarjeta está prestada al ordenador.** El acceso a la
tarjeta SD está activado. Expulsa la tarjeta en el ordenador, o desenchufa el
cable: la MPC la recupera sola (mira
[Acceso a la tarjeta SD](projects-and-files.md#sd-card-access)).

**Una lección no empieza.** Las lecciones necesitan la tarjeta y los kits de
fábrica de la MPC en su almacenamiento interno, y no empiezan durante una toma.
Un proyecto de MPC Sample que acabas de abrir debe guardarse antes (mira
[Lecciones](basics.md#lecciones)).

Cuando informes de un problema, di qué pulsaste, qué viste y la versión (pulsa
**B3** en la página **SYSTEM**).

---

Previous: [Settings](settings.md) · [Contents](../GUIDE.md) · Next: [Tablas de atajos](shortcut-tables.md)
