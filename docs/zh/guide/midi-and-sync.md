# MIDI 和同步

Previous: [混音台和效果](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [工程和文件](projects-and-files.md)

按 **SHIFT** + **Pad 8**，再打开 **MIDI**。转动转轮到一行。**K1** 设定它：它的卡片（**VALUE**）显示这一行的值。**−** / **+** 一次一个值地步进。**MIDI panic** 用 **Push** 来做。在 Remote CC 的一行上按 **Push**，就是学习它：在控制器上动一个控件，这一行就取它的 CC，**Remote channel** 取它的通道。**B1** 返回。MIDI 经过时，页头会点亮 **IN** 和 **OUT**。

![MIDI Config](../../images/screens/midiconfig.png)

| 行 | 设置 |
| --- | --- |
| MIDI port | External（MIDI 插孔）或 USB |
| MIDI in channel | All 或 1–16。这个通道上的音符演奏所选的音轨。 |
| MIDI out channel | 打击垫和片段用的通道 |
| Track channel | Off 或 1–16：所选音轨自己的通道。不管选中哪条音轨，它都演奏这条音轨，这条音轨的音符也从它发出去。 |
| Track MIDI in | 在哪里听这条音轨自己的通道：Any、External 或 USB |
| Pad MIDI in | On 或 off：输入的音符和压力是否演奏各条音轨 |
| Scale on white keys | On 或 off。在 Scale 或 Chords 音轨上，白键演奏音阶，根音在 C4，黑键不发声。见[用白键演奏音阶](#用白键演奏音阶)。 |
| Pad MIDI out | Never、Always 或 Empty（只有没有自己声音的打击垫和音轨才发送音符） |
| MIDI sync in / out | Off、MIDI Clock 或 MTC |
| MIDI thru | On 或 off |
| Receive program change | Off、Scene 或 Plug-in。Scene：一个 program change 启动那个场景，和在 Scenes 上按打击垫一样。Plug-in：它把那个预设加载到它所演奏的音轨的插件里。见[示例 5](#示例-5用控制器切换插件预设)。 |
| Send program change | On 或 off。On：当你在插件音轨上选一个预设，它会作为 program change 发出去。见[发送 program change](#发送-program-change)。 |
| Remote channel | Off 或 1–16：Remote CC 的通道 |
| Remote track CC | 选一条音轨。值 0 是 1 号音轨。默认 CC 102。 |
| Remote clip CC | 在所选音轨上启动一个片段。值 0 是 A1。默认 CC 103。 |
| Remote scene CC | 启动一个场景。值 0 是第一个场景。默认 CC 104。 |
| Remote play CC | Off 或一个 CC：按一下播放，播放时按一下就停止。见[示例 7](#示例-7用脚踏开关开始和停止)。 |
| Remote record CC | Off 或一个 CC：按一下，和 **SEQ RECORD** 做的事一样 |
| Remote loop record CC | Off 或一个 CC：按一下，对当前的循环录音、闭合、叠录或播放，和它在 **LOOPER** 上最上面的打击垫一样。Looper 关闭时，第一次按下会把它打开。见[示例 8](#示例-8用脚踏开关操作-looper)。 |
| Remote loop play CC | Off 或一个 CC：按一下，在下一个边界播放或停止当前的循环 |
| Remote loop undo CC | Off 或一个 CC：按一下，撤销最后一次叠录，再按一下，把它找回来 |
| Remote next loop CC | Off 或一个 CC：按一下，取下一段循环，L1 到 L4，然后再绕回来 |
| Remote preset CC | Off 或一个 CC：一个旋钮，用来逐个切换所选音轨的预设。见[示例 6](#示例-6用旋钮逐个切换预设)。 |
| Remote preset knob | 这个旋钮怎么发送：Absolute、Binary offset、2's complement、Signed bit 或 Signed bit 2 |
| CV/sync out | On 或 off：同步输出上的时钟脉冲。**CV/sync base**（1–8）和 **CV/sync division**（1–24）设定每个四分音符有多少个。 |
| MIDI panic | Push：结束每个通道和每个端口上的每个音符 |

接管的几行在 Settings 的 **KNOBS** 里，**Reset factory settings** 在 Settings 的 **SYSTEM** 里。

- **MIDI in**：音符、压力、CC 1（调制轮）、弯音轮、延音踏板和其他 CC，以及 All Notes Off，在每个页面和每种音轨上都有效。鼓组把音符 36 当作 A01 打击垫来演奏。音符用 **SEQ RECORD** 录下。
  - 弯音轮会弯曲插件音轨和鼓组（鼓组上是每个方向 2 个半音）。调制轮和弯音轮会录成所选音轨上的 Motion 通道，插件或 MIDI 音轨上的压力也一样。
  - 延音踏板（CC 64）会按住鼓组的音符。插件音轨会收到每个 CC，来一个就收一个。MIDI 音轨把 CC 和 program change 从它们自己的端口和通道发送出去。当 **Receive program change** 设为 **Scene** 时，用来启动场景的 program change 不会再发送出去。
  - 每条音轨都可以有自己的控制器。选中这条音轨（**PAD BANK** + 打击垫），设 **Track channel**，再设 **Track MIDI in**。所选音轨、同步、Thru 和场景的 program change，在 **MIDI port** 上监听；音轨自己的通道，用它的 Track MIDI in。Seq Record 会一次录下每个有通道在演奏的音轨。
  - Remote CC 在任何端口上都能听到，并且不会传给各条音轨。超过最后一条音轨、片段或场景的值，不起作用。
  - 在 **Step Edit** 和 **Roll** 上，琴键像打击垫一样写入音符（在 Roll 上，需要 **SEQ RECORD** 待命）。Step Edit 在光标处写入，并在所有琴键都松开之后向前移。在 Step Edit 的打击垫上按住一步时，弹的琴键会进入那一步。
- **MIDI clock in**：Start、Continue、Stop、Song Position 和速度。页头显示 **EXT CLOCK**。Continue 从 Song Position 接着播放，按所选音轨的速度来数（见[音轨速度](tracks.md#音轨速度)），和 **SHIFT** + **PLAY** 的数法一样。时钟输入期间，它决定速度：转动速度或敲击 **TAP TEMPO**，会显示一把锁和 **MIDI SYNC**。把 **MIDI sync in** 设为 **Off**，才能在 MPC 上设定速度。
- **MTC in**（24、25、29.97 drop-frame 和 30 fps）：Perfect'OS 跟随时间码：在 Song 上是歌曲，否则是片段。页头显示 **EXT MTC**。停止状态下的一个 cue，会把播放头移到那里，数法相同。
- **MIDI out**：打击垫、片段、琶音器、MIDI clock（带 Start、Continue、Stop 和 Song Position）、MTC 和 CV 时钟。你弹的东西（打击垫、琴键、MIDI in、推杆、旋钮）立刻发出去。片段、琶音器和时钟，在它们的声音被听到的时候发出去，这样外部设备能和 Perfect'OS 自己的音轨合拍地演奏。
  - 带 [MIDI FX](instrument-and-midi-tracks.md#midi-fx) 的音轨，发送的是它的效果链的结果。你在它上面弹的音符，最多晚 3 ms 发出去。

## 使用 MIDI 控制器

这些示例用的是 Arturia MiniLab 3：25 个琴键、分两个库的 8 个打击垫、一条弯音条、一条调制条、8 个编码器、4 个推杆和一个延音踏板输入。任何会发送音符和 CC 的控制器，用法都一样。

MiniLab 3 出厂时发送什么。这一节里的 Shift 和打击垫编号，是 MiniLab 3 自己的按键，不是 MPC 的。

| 控件 | 发送 |
| --- | --- |
| 琴键 | 通道 1 上的音符。想改通道，按住 MiniLab 3 的 Shift，再按一个键：第一个 F 是通道 1，往上每个键加一，直到通道 16。 |
| 打击垫，A 库 | 通道 10 上的音符 36–43 |
| 打击垫，B 库（MiniLab 3 Shift + 打击垫 2） | 通道 10 上的音符 44–51 |
| 弯音条 | 弯音 |
| 调制条 | CC 1 |
| 踏板输入 | 踏板的 CC（延音踏板是 CC 64） |

### 连接它

MPC 的 USB-C 端口是给电脑用的；控制器不能插在上面。

- **MIDI In 插孔**：用 5 针转 3.5 mm 的 MIDI 转接头，把 MiniLab 3 的 5 针 MIDI Out 接到 MPC 的 MIDI In 插孔。给 MiniLab 3 用 USB 电源适配器供电。把 **MIDI port** 设为 **External**。
- **通过电脑**：把 MiniLab 3 和 MPC 都插到电脑上。在你的 DAW 或 MIDI 应用里，把 MiniLab 3 路由到 MPC 的 MIDI 端口。把 **MIDI port** 设为 **USB**。

### 示例 1：演奏所选的音轨

1. 把 **MIDI in channel** 设为 **All**。
2. 选一条音轨，弹琴键。用弯音条弯音，用调制条调制，用延音踏板按住音符。
3. 按 **SEQ RECORD** 和 **PLAY** 录音。弯音条和调制条会录成 Motion 通道。

在 **Step Edit** 上，每个琴键都在光标处写入一个音符。在 **Roll** 上，先停止，再按 **SEQ RECORD**：这时琴键会在光标处写入。**SEQ RECORD** 关闭时，琴键只是演奏。

#### 用白键演奏音阶

1. 在乐器音轨上按住 **SAMPLE**，看 **Keys**。用 **K1** 设根音，**K2** 设音阶，**K3** 把布局设为 **Scale** 或 **Chords**。
2. 在 **MIDI Config** 里，把 **Scale on white keys** 设为 **On**。
3. 弹白键。C4 演奏根音，D4 演奏音阶的第二个音，依此类推。黑键不发声。

在七个音的音阶里，每个 C 都演奏根音。音数更少或更多的音阶，比如 Minor pent，会沿着白键往上走，每个键一个音。用 Chromatic 音阶时，每个键都照原样演奏。鼓组，以及布局为 Chromatic、Drums 或 Prog 的音轨，不受影响。

### 示例 2：琴键弹合成器音轨，打击垫弹鼓组

打击垫在通道 10 上发送音符 36–51，鼓组把音符 36 当作 A01 打击垫来演奏。A 库演奏 A01–A08，B 库演奏 A09–A16。

1. 选鼓组音轨。把 **Track channel** 设为 **10**。
2. 选合成器或插件音轨。把 **Track channel** 设为 **1**。
3. 弹打击垫和琴键。不管选中哪条音轨，两条音轨都会演奏。
4. 按 **SEQ RECORD** 和 **PLAY**。Perfect'OS 一遍就把两条音轨都录下来。

### 示例 3：一个 MIDI In 插孔上接两个控制器

MPC 只有一个 MIDI In 插孔。想演奏两个控制器，用一个 MIDI 合并盒把它们连起来，再把它的输出接到 MIDI In 插孔。Perfect'OS 靠通道区分控制器，所以每个控制器都需要自己的通道。

这建立在示例 2 的基础上：MiniLab 3 演奏一个合成器（琴键，通道 1）和一个鼓组（打击垫，通道 10）。第二个键盘演奏一条贝斯音轨。

1. 把第二个键盘设为通道 2。
2. 选贝斯音轨。把 **Track channel** 设为 **2**。
3. 弹两个控制器。琴键、打击垫和第二个键盘，不管选中哪条音轨，各自演奏自己的音轨，而 **SEQ RECORD** 会录下这三条音轨。

**Track MIDI in** 区分 MIDI In 插孔和 USB-C 上的电脑：设为 **External** 的音轨，听不到电脑在它的通道上发来的音符；设为 **USB** 的音轨，听不到插孔。所选音轨、同步、Thru 和场景的 program change，只在 **MIDI port** 上监听。

### 示例 4：用 MiniLab 3 切换音轨、片段和场景

在 Arturia 的 MIDI Control Center 里做一个 User 程序，并把它发送到 MiniLab 3。想选它，按住 MiniLab 3 的 Shift，再按它的打击垫 3：每按一次，就在 MiniLab 3 的屏幕上依次切换 Arturia、DAW 和各个 User 程序。不同版本的 MIDI Control Center，选项名字可能不同。

| MiniLab 3 控件 | 设为发送 | 在 Perfect'OS 里 |
| --- | --- | --- |
| 推杆 1 | CC 102，通道 16，范围 0–15 | 选 1–16 号音轨 |
| 打击垫 1–8，A 库 | CC 103，通道 16，值 0–7 | 在所选音轨上启动片段 A1–A8 |
| 打击垫 1–8，B 库 | CC 104，通道 16，值 0–7 | 启动场景 1–8 |

1. 在 Perfect'OS 里，把 **Remote channel** 设为 **16**。**Remote track CC**、**Remote clip CC** 和 **Remote scene CC** 已经是 102、103 和 104。
2. 移动推杆 1 选一条音轨。按 A 库的一个打击垫，启动这条音轨的片段，或按 B 库的一个打击垫，启动一个场景。两者的开始时间都按 Settings > **SEQ** > **Launch** 的设置来（停止时立刻开始）。

给 Remote 用一个没有音轨在演奏的通道。Remote CC 不会传给各条音轨。打开 **Receive program change** 时，设为发送 Program Change 的打击垫，会启动那个场景。

### 示例 5：用控制器切换插件预设

把 **Receive program change** 设为 **Plug-in**。这样，一个 program change 会把预设加载到它所演奏的那条音轨的插件里，就像同一通道上的一个音符一样：有那个 **Track channel** 的音轨，否则是所选的音轨。这对 VST3、VST2、CLAP、LV2 和 MPC 插件都有效，对忽略 MIDI program change 的插件也有效。

| 消息 | 加载 |
| --- | --- |
| Program 1（作为 0 发送） | 第一个预设 |
| Program 2–128 | 它之后的预设，顺序和转轮在 **PRESETS** 上步进的顺序一样 |
| Bank Select CC 32 = 1，然后 program 1 | 预设 129 |
| Bank Select CC 0 = 1，CC 32 = 0，然后 program 1 | 预设 16385 |

1. 选中插件音轨。
2. 在控制器上，发送 program 5。屏幕显示 **Program 5** 和第五个预设的名字。
3. 按 **SHIFT** + **B2**（**PRESETS**），在列表里看这个预设。

这个库会在那个通道上一直保持，直到下一个 Bank Select。超过最后一个预设的 program 会显示 **No preset**，什么也不改变。冻结音轨的插件保留它的预设。

快速到来的 program change，比如按住 **PROG +** 按钮，或者一个每步发送一个的旋钮，不会排队。正在加载的预设加载完成，然后加载最后发来的那个。单个 program change 会立刻加载。

### 示例 6：用旋钮逐个切换预设

把控制器上的一个旋钮学习为 **Remote preset CC**。向右转，在任何页面上都会加载所选音轨的下一个预设，向左转加载上一个。

1. 打开 **MIDI**（**SHIFT** + **Pad 8**）。转动转轮到 **Remote preset CC**。
2. 按 **Push**。这一行显示 **Learning**。
3. 慢慢向右转动旋钮，然后松手。屏幕显示 CC、通道和旋钮的发送方式。**Remote channel** 被设为旋钮的通道。在那之后继续的转动不起作用，直到旋钮静止片刻。
4. 选一条插件音轨，转动旋钮。屏幕显示每个预设的名字。旋钮停下时，预设才加载。

| 音轨 | 旋钮逐个切换 |
| --- | --- |
| 插件 | 它的预设，和转轮在 **PRESETS** 上的一样 |
| MIDI | **PROGRAM** 1–128，立刻发送 |

如果旋钮切换的方向不对，或者会跳过，把 **Remote preset knob** 设成控制器的发送方式：

| Remote preset knob | 控制器发送 | 例如 |
| --- | --- | --- |
| Absolute | 它的位置，0–127 | 有尽头的旋钮。到了尽头就不再切换。 |
| Binary offset | 向右一步 65，向左一步 63 | Relative1 里的 MiniLab 3 编码器，DAW 模式 REL 里的 SMK-37 旋钮 |
| 2's complement | 向右一步 1，向左一步 127 | Relative2 里的 MiniLab 3 编码器 |
| Signed bit | 向右一步 1，向左一步 65 | |
| Signed bit 2 | 向右一步 65，向左一步 1 | |

请用相对模式下的无限旋转编码器：它两个方向都能一直切换。在这一行上再按一次 **Push**，就停止学习。学习也会在 10 秒后停止，或者在你离开 **MIDI** 时停止。

### 示例 7：用脚踏开关开始和停止

把一个脚踏开关（键盘或 MIDI 控制器上，会发送 CC 的脚踏开关）学习为 **Remote play CC**。这样，每按一次开始播放，再按一次就停止，你的手可以一直放在琴键上。

1. 打开 **MIDI**（**SHIFT** + **Pad 8**）。转动转轮到 **Remote play CC**。
2. 按 **Push**。这一行显示 **Learning**。
3. 踩一下踏板。屏幕显示 CC 和通道。**Remote channel** 被设为踏板的通道。
4. 踩踏板播放。再踩一次，停止。

用同样的方式，把第二个踏板或按钮学习为 **Remote record CC**。按一下，会待命录音、录音，或停止录音，和 **SEQ RECORD** 做的一样。

按下的值是 64 或更大。踏板的松开（小于 64 的值）不起作用。设为锁定的踏板，按一次发送 127，下一次发送 0，所以只有每隔一次按下才有效：请把它设为瞬时。Remote CC 不会传给各条音轨，所以请用延音踏板以外的踏板，或者用另一个通道。

### 示例 8：用脚踏开关操作 Looper

1. 打开 **MIDI**（**SHIFT** + **Pad 8**）。转动转轮到 **Remote loop record CC**。
2. 按 **Push**，再踩踏板。这一行显示它的 CC。
3. 如果你有更多踏板，对 **Remote loop play CC**、**Remote loop undo CC** 和 **Remote next loop CC** 做同样的事。它们都必须在同一个通道上发送。
4. 踩录音踏板。如果 Looper 是关的，这会把它打开；再踩一次开始录音。接下来的几次，会闭合循环、叠录和播放。

停止播放时，循环会等 **PLAY**，和从打击垫操作时一样，所以先开始播放，或者也学习 **Remote play CC**。

踏板在每个页面上都有效，作用于最后用过的循环（一开始是 L1）。没有踏板能清除循环：请在 **LOOPER** 上按住它最下面的打击垫。一个 CC 只做一件事：学习它的这一行，会把它从原来有它的那一行拿走。

### 发送 program change

把 **Send program change** 设为 **On**。当你在插件音轨上选一个预设时，Perfect'OS 会从 **MIDI port** 上，在这条音轨的通道上把它发出去：它的 **Track channel**，否则是 **MIDI out channel**。那个通道上带屏幕的控制器，或第二台乐器，就能跟着它走。

| 发送 | 值 |
| --- | --- |
| Bank Select MSB（CC 0） | 库 ÷ 128 |
| Bank Select LSB（CC 32） | 库的余数 ÷ 128 |
| Program change | 预设在库里的位置，1–128 |

数字和 **Receive program change** 的一样：预设 1 是库 0，program 1，预设 129 是库 1（CC 32 = 1），program 1。在 **PRESETS** 上转动转轮，或旋钮切换预设，只会发送你停下来的那个预设。通过 MIDI 进来的 program change，不会再发回去。

---

Previous: [混音台和效果](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [工程和文件](projects-and-files.md)
