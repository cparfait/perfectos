# 从原厂 MPC Sample 转过来

Previous: [概览](overview.md) · [Contents](../GUIDE.md) · Next: [基础](basics.md)

Perfect'OS 保留了 MPC Sample 上印着的控件。如果你熟悉原厂应用，你平时做的大部分事情仍然有效。这一章列出哪些一样，哪些不同，以及怎么改变你的习惯。

Perfect'OS 启动时是 **Full**，会显示所有页面。**Basic** 显示原厂应用的页面，再加上音轨、插件、混音台和 Song（见 [Basic 和 Full](settings.md#basic-和-full)）。

## 哪些保持不变

- 印着的按键名字保持原来的意思：**CHOP** 切片，**SAMPLE RECORD** 录采样，**SAMPLE SELECT** 打开浏览器，**NOTE REPEAT** 重复，**16 LEVELS** 把一个打击垫铺开到全部 16 个打击垫上，**MUTE** 静音，**LOOP** 循环当前打击垫。
- 印着的 **SHIFT** 功能和原厂应用一样：**SHIFT** + **SAMPLE** 打开 Input Config，**SHIFT** + **SEQ** 打开 Step Edit，**SHIFT** + **ERASE** 复制，**SHIFT** + **PAD FX** 打开 Flex Beat，**SHIFT** + **CHOP** 设置 Note On，**SHIFT** + **LOOP** 反转打击垫，**SHIFT** + **16 LEVELS** 设置类型，**SHIFT** + **TAP TEMPO** 设置节拍器，**SHIFT** + **PLAY** 继续，**SHIFT** + **−** / **+** 撤销和重做。
- 打击垫下面印着的 **SHIFT** + 打击垫功能，和原厂应用一样。唯一的变化是 **Pad 8**：它打开 Settings，MIDI Config 是其中的一个页面。
- 一个鼓组有 8 个库（A–H）里的 128 个打击垫。按 **PAD BANK** 到下一个库，按 **SHIFT** + **PAD BANK** 到上一个库。
- 鼓组的打击垫页面就是原厂 Sample 模式的页面：Trim、Tune、Amp Env、Play、Mix、Filter 和 Filt Env。旋钮做的事也一样。在 Stage 上，它们按功能分组：Trim、Tune 和 Amp Env 在 **B1**；Play 在 **B2**；Mix、Filter 和 Filt Env 在 **B3**。
- MPC 鼓组保留它们的打击垫颜色。
- 按住 **SAMPLE**，再按一个打击垫，可以选中那个打击垫而不演奏它。
- **SEQ RECORD** 和 **PLAY** 录一个片段。**ERASE** + 打击垫擦除一个打击垫或它的音符，和原厂应用一样。**ERASE** + **SEQ RECORD** 会立刻擦除所选打击垫的音符；原厂应用会先问。**SHIFT** + **−** 能把它们找回来。
- **SHIFT** + **Pad 12** 打开 Song。**SHIFT** + **Pad 16** 打开 Project，在每个页面上都行，在采样浏览器里也行。
- 按两次 **STOP** 停止所有音符：停止状态下的第二次按键，会发送 all notes off。
- 按住 **TAP TEMPO** 并转动转轮，设置速度。按住但不转动，会打开 Tempo 页面。
- 按下转轮，移到下一张旋钮卡片。Perfect'OS 给转轮加了一样东西：按住它，打开 Menu（见 [Menu](basics.md#menu)）。
- 工程在后台保存。**SHIFT** + **Pad 16**，**B1**（**SAVE AS**），用新名字保存它。
- Knob FX、Pad FX、Flex Beat 和总输出压缩器和原厂应用一样，用的是原厂的效果，顺序也是原厂的顺序。
- 电平表按原厂应用的电平亮起。

## 哪些不同

| 在原厂应用上 | 在 Perfect'OS 里 |
| --- | --- |
| 一个工程就是一个鼓组。 | 一个工程有 16 条音轨。每条音轨可以是鼓组、keygroup、插件乐器、MIDI 音轨或音频音轨。新工程里一条都没有：它打开时停在 1 号音轨，显示各种音轨类型。想从 1 号音轨上的 MPC 原厂鼓组开始，在 Project 页面按 **B3**（**NEW**），再按 **B2**（**KIT**）。 |
| 按住 **PAD BANK** + 1–8 号打击垫，跳到 A–H 库。 | 按住 **PAD BANK** + 打击垫，选 1–16 号音轨。想跳到别的库，按住 **PAD BANK**，转动转轮或按 **−** / **+**。 |
| **SAMPLE** 打开 Sample 模式。 | 在任何页面上，**SAMPLE** 打开 **Stage**，也就是所选音轨的声音页面。在鼓组上，Stage 里有 Sample 模式的页面。在 Stage 上，**SAMPLE** 回到 **B1** 的第一页。按住 **SAMPLE**，看这条音轨的打击垫：鼓组上是 **Pads**，乐器上是 **Keys**。 |
| 在 Sequence 模式下，打击垫选序列。 | 打开 Settings > **SEQ** > **Scenes** 时（默认是关的：只有片段），用场景来做同样的事，场景是 Perfect'OS 对序列的叫法：**SEQ** 打开 **Scenes**，打击垫在每条音轨上启动一个场景。**B2** 和 **B3** 打开 **Roll** 和 **Motion**。在任何页面上按住 **SEQ**，可以看所选音轨的片段；这时 **SHIFT** + 打击垫启动一个场景。 |
| 一个序列会播放鼓组的每个打击垫。 | 一个场景为每条音轨记着一个片段。每条音轨有自己的 128 个片段，分在 A–H 库里。想让场景里的某一条音轨换一个片段，再按一次 **B1** 进入 **Clips**，或者按住 **SEQ**，再按一个打击垫。 |
| Song 模式是一个序列列表。 | **Song** 是一条时间线，每条音轨一条通道。你把片段放在上面，添加标记和速度变化。原厂工程的歌曲会打开成片段，每一步一个标记。 |
| 工程在内部存储器上。 | Perfect'OS 的工程在卡上的 `PerfectOS/Projects` 里。在工程列表上，**B2**（**INTERNAL**）显示内部存储器。原厂工程会以副本的形式打开（见 [MPC Sample 工程](projects-and-files.md#mpc-sample-工程)）。 |
| **SHIFT** + **KNOB FX**（FX Select）选择打击垫效果。 | **SHIFT** + **KNOB FX** 打开效果链：Track、Bus、Master，在鼓组上还有 Pad。 |
| **SHIFT** + **SEQ RECORD** 把最后一段循环带进序列。 | **SHIFT** + **SEQ RECORD**（Recall）把你在每条音轨上最后弹的乐句，放进每条音轨的下一个空片段。 |
| **SAMPLE RECORD** 录采样。 | 在鼓组上，一样。在 keygroup、插件或 MIDI 音轨上，它把你弹的或唱的录成音符（见[把乐器或人声录成音符](instrument-and-midi-tracks.md#把乐器或人声录成音符)）。在音频音轨上，它打开这条音轨的 **INPUT**。 |
| 没有 Looper。 | 同时按 **LOOP** 和 **16 LEVELS**，打开 **Looper**（在 Full 里）。 |
| 没有混音台。 | 同时按 **PAD FX** 和 **KNOB FX**，打开[混音台](mixer-and-effects.md#混音台)：每条音轨、子混音、总线、输入和总输出，都有发送、效果、EQ 和压缩器。 |
| 用 **POWER** 关机。 | 短按 **POWER** 打开 Exit 屏幕：留下、关机，或者回到原厂应用。 |

![鼓组上的 Stage：AMP ENV，和 Sample 模式一样](../../images/screens/stagekitampenv.png)

## 改变你的习惯

这些是原厂用户最先会找的操作。

1. **演奏之前先选一条音轨。** 打击垫演奏的是所选音轨。按住 **PAD BANK**，再按一个打击垫来选。页头在右边显示所选音轨。
2. **做一个鼓组，像以前一样使用。** 在新工程里，1 号音轨显示各种音轨类型：在 **Drum** 上按下转轮，再在一个来源上按下。**SAMPLE SELECT**、**SAMPLE**、**CHOP**、**SAMPLE RECORD** 和 **16 LEVELS** 在鼓组上的用法，和原厂应用一样。
3. **轻点 SEQ 用场景，按住它用片段。** 场景默认是关的：先把 Settings > **SEQ** > **Scenes** 设为 **On**（关着的时候，**SEQ** 打开 Clips）。轻点 **SEQ** 会打开 **Scenes**（如果这条音轨上最后打开的是 Clips、Roll 或 Motion，就打开那个）。在任何页面上按住 **SEQ**，打击垫就变成所选音轨的片段；**SHIFT** + 打击垫在每条音轨上启动一个场景。切换会在正在播放的片段或场景结束时生效，和原厂应用一样；停止时则立刻生效。想在下一小节切换，把 Settings > **SEQ** > **Launch** 设为 **Next bar**。

   ![按住 SEQ：表单](../../images/screens/seqsheet.png)

4. **用 SHIFT + 转轮按下来返回。** Perfect'OS 的页面是相互打开的。**SHIFT** + 按下，返回上一页。在每个表单上，**B1** 都是 BACK 或 CANCEL。用 **SHIFT** + 打击垫功能打开的页面，再按一次那个功能就会关闭。
5. **打开你的原厂工程。** 在 Project 页面，按 **B2**（**OPEN**）。按 **B2**（**INTERNAL**）看内部存储器上的工程，或者打开卡上的 **MPC Sample** 文件夹，看原厂工程。

---

Previous: [概览](overview.md) · [Contents](../GUIDE.md) · Next: [基础](basics.md)
