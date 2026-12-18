# Beat-Train

Anterior: [Projetos e ficheiros](projects-and-files.md) · [Índice](../GUIDE.md) · Seguinte: [Settings](settings.md)

O Beat-Train é um jogo de ritmo na página web do Perfect'OS. A música toca
no computador, as notas da bateria descem pelo ecrã e tu tocas-lhes nos pads
da MPC a tempo. O Perfect'OS traz uma música de demonstração, e o separador
**Música → Kit** cria uma música do Beat-Train a partir de qualquer música.

## Play

1. Liga a MPC ao computador por USB-C com o Perfect'OS a funcionar e abre
   **perfectos.local**, separador **Beat-Train**.
2. Toca em alguns pads: o mapa de pads acende-se e a luz indica **Pads: ligados**.
3. Escolhe uma música na lista (com a sua capa, quando tem uma) e depois
   **Tocar**. A página pergunta em que pads vais tocar (ver
   [Os pads](#os-pads)): escolhe, três segundos de contagem decrescente e
   começa.
4. **STOP** na MPC (ou **Pause** na página) põe o jogo em pausa: a música e
   as notas param. **STOP** ou **PLAY** retoma.
5. **Parar** termina o jogo. No fim, **Tocar de novo** recomeça a mesma música e
   **Outra música** volta à lista.

Sem a MPC, o teclado também serve: Espaço para o bombo, D F J K para as
cores.

## Os pads

Há duas disposições à escolha. A página pergunta em cada **Tocar**, e a
definição **Disposição dos pads** guarda a escolha para a vez seguinte:

| Pad | **Bombo no pad 1** (por omissão) | **Como no Beat-Train** |
|---|---|---|
| 1 | Bombo | Tarola |
| 2 | Tarola | Prato de choque |
| 3 | Prato de choque | Tom |
| 4 | Prato | Prato |
| 5 | Tom | Bombo |
| 8 | Tom de chão | Tom de chão |

O ecrã segue a disposição que escolheste: as colunas estão pela ordem dos
pads, com o número do pad por baixo de cada alvo. Com **Bombo no pad 1**, o
ecrã tem quatro colunas, como os pads 1 a 4: o bombo (vermelho), a tarola
(amarelo), o prato de choque (azul), depois o prato e os tons (verde, pads
4, 5 e 8). Com **Como no Beat-Train**, o bombo é uma barra laranja ao
longo do ecrã. Os outros pads não tocam nenhuma nota.

A MPC também toca os sons dos seus pads durante o jogo. Quando a música
começa, a MPC carrega o kit da música na pista 1 e coloca os pads no banco
que corresponde à tua disposição: o **banco A** tem o bombo no pad 1, o
**banco G** está disposto como no Beat-Train. O projeto aberto é guardado
primeiro; um projeto que nunca foi guardado pergunta antes. Se o kit já
estiver aberto, só muda o banco. Ou baixa o volume da MPC para ouvires só o
computador.

## Definições

- **Dificuldade**: Fácil (por omissão), Médio, Difícil ou Perito, quando a
  música os tem.
- **Principiante: só bombo e tarola** (ligado por omissão): só descem as notas
  do bombo e da tarola.
- **Velocidade de deslocamento**: mais rápido afasta mais as notas umas das outras.
- **Desvio do áudio**: se os teus toques saem sempre um pouco cedo ou tarde,
  corrige-os aqui, em passos de 5 ms.
- **Silenciar a bateria da música**: a pista de bateria (`drums.ogg`) fica em
  silêncio e és tu que tocas a bateria.
- **Sons dos pads**: quando a música tem uma pasta `sounds`, o computador toca
  o som certo a cada toque (ver [Músicas](#músicas)).

## Pontuação

Cada toque é avaliado como **Perfeito** (a menos de 45 ms), **Muito bom** (90 ms)
ou **Bom** (150 ms). Uma nota que passa sem ser tocada é um **Falhado** e
repõe a sequência a zero. De 10 em 10 notas seguidas, o multiplicador sobe,
até x4. No fim, a página mostra a precisão e o número de cada avaliação. A
melhor pontuação de cada música fica no navegador e aparece na lista.

Com 80 % de precisão ou mais no fim de uma música, a página propõe o passo
seguinte: primeiro **Todos os pads** (o Beginner desliga-se), depois **Nível seguinte**. Um toque recomeça a música nesse nível.

## A música de demonstração

O Perfect'OS traz "Le Cercle", de Cris Tof, pronta a tocar:

- a sua música do Beat-Train, com a capa e os sons dos pads;
- os seus quatro stems em `PerfectOS/Samples/Stems`;
- o seu kit, o banco **Le Cercle 91 BPM** em `PerfectOS/Samples/Banks`, para
  abrir com **LOAD KIT** (banco A bombo no pad 1, banco B os stems, banco C
  o kit tal como está ordenado, bancos D a F chops, banco G disposto como no
  Beat-Train). A capa também aparece na MPC.

São copiados para o cartão uma única vez, no primeiro arranque: se os
apagares, ficam apagados. A música é obra de Cris Tof, todos os direitos
reservados, partilhada com o Perfect'OS com a autorização do autor.

## Criar uma música

O separador **Música → Kit** da página web (ver
[De uma música a um kit](projects-and-files.md#de-uma-música-a-um-kit-na-página-web))
cria uma música do Beat-Train para cada kit: a partitura da bateria (4
níveis) tirada dos toques da pista de bateria, os quatro stems como áudio e
uma pasta `sounds` com os principais sons do kit. **Tocar no Beat-Train**
abre o jogo nessa música. Para um kit criado antes, **Criar para o Beat-Train**
na lista de kits cria-a.

## Músicas

As músicas vêm da pasta `BeatTrain/Songs` do cartão, uma pasta por música,
no formato aberto do Clone Hero:

- `song.ini`: o título, o artista e o offset;
- `notes.mid`: a partitura, da qual o jogo lê a parte **PART DRUMS**;
- os ficheiros de áudio (`.ogg`, `.opus`, `.mp3` ou `.wav`), `drums` para a
  bateria;
- `album.jpg` ou `album.png`: a capa mostrada na lista. O botão **Cover** de
  uma música define uma a partir do computador: a imagem é cortada em
  quadrado e guardada como `album.jpg`. **Song to Kit** usa por si só a capa
  guardada no ficheiro da música (MP3, FLAC, Ogg, WAV);
- `sounds/`: um som por cor, `kick`, `red`, `yellow`, `blue`, `orange`,
  `green`, como o Beat-Train e o Trackyard os guardam.

As mesmas músicas funcionam no sistema BeatTrain do menu de arranque. Para
adicionar músicas, copia a pasta delas para `BeatTrain/Songs` (por acesso ao
cartão SD ou pela página web) e depois **Atualizar**.

**Eliminar**, junto a **Tocar**, remove a pasta da música do cartão depois de
confirmares. Não se pode anular.

Anterior: [Projetos e ficheiros](projects-and-files.md) · [Índice](../GUIDE.md) · Seguinte: [Settings](settings.md)
