# Looper

Anterior: [Song](song.md) · [Índice](../GUIDE.md) · Seguinte: [Mixer e efeitos](mixer-and-effects.md)

O Looper grava quatro loops de áudio, L1 a L4, que seguem o tempo. Cada
loop é uma pista com a sua própria faixa de mixer e a sua própria cadeia de
efeitos.

O Looper está no modo Full. No modo Basic não abre (ver
[Basic e Full](settings.md#basic-e-full)).

Para abrir o Looper, prime **LOOP** e **16 LEVELS** em simultâneo, por
qualquer ordem, em qualquer página. Também podes abrir o Menu, premir **B3**
(**GO**) e premir o pad 12. Na primeira vez, o Looper está desligado: prime
**B3** (**TURN ON**) ou carrega no codificador para o ligar. **SHIFT** +
**LOOP** premidos durante meio segundo ligam ou desligam o Looper (para
desligar, pergunta primeiro se algum loop tiver áudio, e apaga os loops).

![O Looper](../../images/screens/looper.png)

**B1** (**LOOPS**) mostra quatro anéis, um para cada loop: a sua forma de
onda, um ponteiro onde está a tocar, o seu estado e a sua duração. Vermelho:
a gravar. Âmbar: overdub. Cinzento: parado. O cabeçalho mostra a definição
de quantização (um íman com **BAR**, **BEAT** ou **OFF**), o loop
selecionado e as suas camadas.

- **K1** seleciona o loop, **K2** a sua duração (Free, 1, 2, 4, 8, 16, 32, 64 ou 128 compassos),
  **K3** o seu nível. O codificador e **−** / **+** também selecionam o loop.
- **SHIFT** + **K1** feedback, **SHIFT** + **K2** quantização (Bar, Beat,
  Off), **SHIFT** + **K3** o que acontece depois de uma gravação (Play, Overdub, Stop).

Para gravar um loop:

1. Prime **B3** (**MORE**) e roda **K1** (**SOURCE**) para escolher o que o
   loop grava: a entrada, uma pista, outro loop, a mistura, ou uma entrada
   só sua (Rear, Rear L, Rear R, USB, USB L, USB R ou Mic). Loops em
   entradas diferentes podem gravar ao mesmo tempo. Mic e Rear partilham uma
   entrada, por isso dois loops não podem ter uma cada um. Um loop só ocupa
   a sua entrada enquanto espera por uma gravação, grava ou faz overdub.
   Durante uma gravação com Mic, um loop em Rear não arranca (**Mic in
   use**), e vice-versa.
2. Prime **PLAY** e depois carrega no codificador. O loop começa a gravar no
   compasso seguinte, ou onde o loop mais longo em reprodução recomeça.
3. Carrega outra vez: o loop fecha em compassos inteiros e depois faz o que
   **SHIFT** + **K3** diz (Play, Overdub ou Stop).
4. Carrega enquanto toca para fazer overdub. Carrega de novo para parar o
   overdub.

Um loop gravado a outro tempo mostra esse tempo a âmbar. Ao carregar, ele
ajusta-se primeiro ao tempo atual (carrega outra vez para cancelar) e só
depois faz overdub.

**ERASE** premido sozinho apaga o loop selecionado (pergunta primeiro). No
modo mute, os pads silenciam os loops, uma coluna por loop; **SHIFT** faz
solo.

Os pads também controlam os loops, uma coluna por loop:

| Pads | Ação |
| --- | --- |
| 13–16 | Gravar, overdub, reproduzir |
| 9–12 | Reproduzir ou parar no compasso ou tempo seguinte, conforme a quantização (**SHIFT**: de imediato) |
| 5–8 | Anular e depois refazer o último overdub |
| 1–4 | Mantém premido para apagar o loop |

Mantém **LOOP** premido em qualquer outra página: os pads são esta grelha
até largares.

**B3** (**MORE**) abre a folha do loop. **B1** (**BACK**) fecha-a.
**B2** (**COMMIT**) coloca o loop no próximo pad vazio do kit selecionado
(**TO B01**). Numa pista de áudio, coloca o loop no clip que tens na mão,
como a sua gravação (**TO 13 · A1**): o clip assume a duração do loop em
compassos inteiros, e um anular repõe-no como estava. O projeto tem de ter
sido guardado uma vez (**SAVE FIRST**). **B3** reproduz ou para o loop no
compasso ou tempo seguinte, conforme a quantização; prime outra vez para
cancelar. Com **SHIFT** premido: **CLEAR**, **+ NOTE** (só em kits: faz
commit, adiciona uma nota no compasso 1 com a duração do loop e para o
loop) e **STOP** / **PLAY** de imediato.

![A folha do loop](../../images/screens/loopersheet.png)

![COMMIT numa pista de áudio](../../images/screens/loopersheetaudio.png)

**B2** (**MIX**) mostra L1–L4 como faixas de mixer: **K1** nível, **K2**
pan, **K3** send, **SHIFT** + **K3** o bus. **SHIFT** + **KNOB FX** abre a
cadeia de efeitos do loop selecionado; **B1** (**LOOPER**) volta atrás.

Os loops são guardados com o projeto, numa pasta junto ao ficheiro do
projeto. Para saber como o Looper foi concebido, vê as
[notas de conceção do Looper](../../LOOPER.md).

---

Anterior: [Song](song.md) · [Índice](../GUIDE.md) · Seguinte: [Mixer e efeitos](mixer-and-effects.md)
