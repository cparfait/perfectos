# Beat-Train

Previous: [Proyectos y archivos](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)

Beat-Train es un juego de ritmo en la página web de Perfect'OS. La canción suena
en el ordenador, las notas de batería bajan por la pantalla y tú las golpeas a
tiempo en los pads de la MPC. Perfect'OS trae una canción de demostración, y la
pestaña **Canción → Kit** crea una canción de Beat-Train a partir de cualquier
canción.

## Jugar

1. Conecta la MPC al ordenador por USB-C con Perfect'OS en marcha y abre
   **perfectos.local**, pestaña **Beat-Train**.
2. Golpea unos cuantos pads: el mapa de pads se ilumina y la luz dice **Pads:
   conectados**.
3. Elige una canción de la lista (con su portada, si la tiene) y pulsa
   **Jugar**. La página pregunta en qué pads tocas (mira
   [Los pads](#los-pads)): eliges, tres segundos de cuenta atrás y a tocar.
4. **STOP** en la MPC (o **Pausa** en la página) pone el juego en pausa: la
   música y las notas se paran. **STOP** o **PLAY** continúan.
5. **Parar** termina el juego. Al final, **Otra vez** empieza la misma
   canción y **Otra canción** vuelve a la lista.

Sin la MPC, también se puede jugar con el teclado: la barra espaciadora para el
bombo, D F J K para los colores.

## Los pads

Hay dos disposiciones para elegir. La página pregunta en cada **Jugar**, y el
ajuste **Disposición de los pads** la guarda para la próxima vez:

| Pad | **Bombo en el pad 1** (al principio) | **Como en Beat-Train** |
|---|---|---|
| 1 | Bombo | Caja |
| 2 | Caja | Charles |
| 3 | Charles | Tom |
| 4 | Platillo | Platillo |
| 5 | Tom | Bombo |
| 8 | Tom de suelo | Tom de suelo |

La pantalla sigue la disposición que has elegido: sus columnas están en el
orden de los pads, y cada objetivo lleva debajo el número de su pad. Con
**Bombo en el pad 1**, la pantalla tiene cuatro columnas, como los pads 1 a 4:
el bombo (rojo), la caja (amarillo), el charles (azul), y después el platillo y
los toms (verde, pads 4, 5 y 8). Con **Como en Beat-Train**, el bombo es una
barra naranja que cruza la pantalla. Los demás pads no tocan ninguna nota.

La MPC también toca los sonidos de sus pads durante el juego. Cuando empieza la
canción, la MPC carga el kit de la canción en la pista 1 y pone sus pads en el
banco que corresponde a tu disposición: el **banco A** tiene el bombo en el
pad 1, el **banco G** está dispuesto como Beat-Train. El proyecto abierto se
guarda antes; uno que nunca se ha guardado pregunta antes. Si el kit ya está
abierto, solo cambia el banco. O baja el volumen de la MPC para oír solo el
ordenador.

## Ajustes

- **Dificultad**: Fácil (al principio), Medio, Difícil o Experto, cuando la
  canción los tiene.
- **Principiante: solo bombo y caja** (activado al principio): solo bajan las
  notas del bombo y de la caja.
- **Velocidad**: más rápido separa más las notas.
- **Desfase de audio**: si tus golpes caen siempre un poco pronto o tarde,
  muévelos aquí, en pasos de 5 ms.
- **Silenciar la batería de la canción**: la pista de batería (`drums.ogg`) se
  calla y tocas tú la batería.
- **Sonidos de los pads**: cuando la canción tiene una carpeta `sounds`, el
  ordenador toca el sonido correcto en cada golpe (mira
  [Canciones](#canciones)).

## Puntuación

Cada golpe se juzga **Perfecto** (dentro de 45 ms), **Genial** (90 ms) o **Bien**
(150 ms). Una nota que pasa sin golpear es un **Fallo** y reinicia la racha.
Cada 10 notas seguidas el multiplicador sube, hasta x4. Al final la página
muestra la precisión y el recuento de cada juicio. La mejor puntuación de cada
canción se queda en el navegador y aparece en la lista.

Con una precisión del 80 % o más al final de una canción, la página ofrece el
paso siguiente: primero **Todos los pads** (Principiante se desactiva), después
**Nivel siguiente**. Al pulsar, la canción vuelve a empezar en ese nivel.

## La canción de demostración

Perfect'OS trae "Le Cercle" de Cris Tof, lista para tocar:

- su canción de Beat-Train, con su portada y los sonidos de sus pads;
- sus cuatro stems en `PerfectOS/Samples/Stems`;
- su kit, el banco **Le Cercle 91 BPM** en `PerfectOS/Samples/Banks`, que se
  abre con **LOAD KIT** (banco A con el bombo en el pad 1, banco B los stems,
  banco C el kit tal como está ordenado, bancos D a F chops, banco G dispuesto
  como Beat-Train). Su portada también se ve en la MPC.

Se copian en la tarjeta una sola vez, en el primer arranque: si los borras, se
quedan borrados. La canción es obra de Cris Tof, todos los derechos reservados,
compartida con Perfect'OS con permiso del autor.

## Crear una canción

La pestaña **Canción → Kit** de la página web (mira
[De una canción a un kit](projects-and-files.md#de-una-canción-a-un-kit-en-la-página-web))
crea una canción de Beat-Train para cada kit: la partitura de batería (4
niveles) sacada de los golpes de la pista de batería, los cuatro stems como su
audio y una carpeta `sounds` con los sonidos principales del kit. **Play in
Beat-Train** abre el juego con esa canción. Para un kit hecho antes, **Make for
Beat-Train** en la lista de kits lo crea.

## Canciones

Las canciones vienen de la carpeta `BeatTrain/Songs` de la tarjeta, una carpeta
por canción, en el formato abierto de Clone Hero:

- `song.ini`: el título, el artista y el desfase;
- `notes.mid`: la partitura, de la que el juego lee la parte **PART DRUMS**;
- los archivos de audio (`.ogg`, `.opus`, `.mp3` o `.wav`), `drums` para la
  batería;
- `album.jpg` o `album.png`: la portada que se muestra en la lista. El botón
  **Portada** de una canción pone una desde el ordenador: la imagen se recorta
  a cuadrado y se guarda como `album.jpg`. **Song to Kit** toma por sí solo la
  portada guardada en el archivo de la canción (MP3, FLAC, Ogg, WAV);
- `sounds/`: un sonido por color, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, como los guardan Beat-Train y Trackyard.

Las mismas canciones funcionan en el sistema BeatTrain del menú de arranque.
Para añadir canciones, copia su carpeta en `BeatTrain/Songs` (con el acceso a la
tarjeta SD o con la página web) y pulsa **Actualizar**.

**Eliminar**, junto a **Jugar**, quita la carpeta de la canción de la tarjeta
cuando lo confirmas. No se puede deshacer.

Previous: [Proyectos y archivos](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [Settings](settings.md)
