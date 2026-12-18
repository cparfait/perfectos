# Perfect'OS 快速入门

这份指南带你从发布的 zip 文件，一路做到用鼓组和一个插件乐器保存下一段 beat。Perfect'OS 是 Kerem Kilic（Ellic Studio）的 Melodee 0.18.1 的分支，采用 AGPL-3.0 许可。每个页面和每个控件的详细说明，请看[用户指南](GUIDE.md)。

**刚接触 MPC？** 先做第 1 步安装，再跟着这份快速入门走，并把一页纸的[速查表](cheat-sheet.md)放在机器旁边。

1. [安装](#1-安装)
2. [认识控件](#2-认识控件)
3. [选择音轨](#3-选择音轨)
4. [把采样加载到鼓组](#4-把采样加载到鼓组)
5. [编辑打击垫](#5-编辑打击垫)
6. [录一段 beat](#6-录一段-beat)
7. [添加插件乐器](#7-添加插件乐器)
8. [保存工程](#8-保存工程)
9. [退出 Perfect'OS](#9-退出-perfectos)

## 1. 安装

你需要：

- 一台固件为 **1.3.0.12**、**1.4.0.7** 或 **1.4.0.8** 的 Akai MPC Sample。其他固件上，Perfect'OS 不会启动，原厂应用会继续运行。
- 在 1.4 固件上：在原厂应用的 Settings 里，**DEV ENHANCEMENTS (BETA)** 页面中打开 **Developer Mode**。
- 一张 microSD 卡。
- 发布的 zip 文件 `PerfectOS-MPC-Sample-<version>.zip`。

zip 里有 `autorun` 文件夹和一个 `autorun.sh` 文件。`README.txt` 和许可证在 `autorun/perfectos/` 里。

安装 Perfect'OS：

1. 先备份卡。如果卡的顶层已经有 `autorun` 文件夹，把它移到安全的地方。Perfect'OS 的 `autorun` 文件夹会取代它。
2. 解压发布包，把 `autorun` 文件夹和 `autorun.sh` 复制到卡的顶层。现在卡上有 `autorun.sh`、`autorun/autorun.sh` 和 `autorun/perfectos/`。不要修改里面的任何东西，也不要重命名：只要文件有变动，MPC 就不会启动这个 autorun。
3. 可选：想用插件的话，在卡上的 `PerfectOS` 文件夹里新建一个名为 `Plugins` 的文件夹（`PerfectOS/Plugins`），把你的插件复制进去。插件发布的 zip 可以原样放进去：下次打开插件选择器时，Perfect'OS 会自动解压。哪些插件能运行，请看[插件](guide/plug-ins.md)。
4. 把卡插进 MPC，开机。原厂应用先启动。在 1.4 固件上，它会问要不要运行卡上的 autorun 脚本：按 Yes。几秒钟后，Perfect'OS 启动，并打开一个新工程，停在 1 号音轨。
5. 第一次启动时，Perfect'OS 会问你课程用什么语言：**English**（默认）、**Français**、**Deutsch**、**Italiano**、**Español**、**Polski**、**简体中文**（Chinese）、**日本語**（Japanese）、**한국어**（Korean）、**Nederlands**、**Русский**（Russian）、**Українська**（Ukrainian）或 **Português**。转动转轮选一个，再按下转轮。（**B1** 保持英语。）接着打开 **LEARN**，也就是课程列表：按下转轮开始第一课，或者按两次 **B1** 进入你的工程。以后可以再改语言（见[课程语言](guide/basics.md#课程语言)）。

Perfect'OS 不会改动 MPC 本身。想让它不再启动，把卡上的 `autorun` 文件夹和 `autorun.sh` 删掉就行。

Perfect'OS 运行时，用 USB-C 把 MPC 连到电脑，在浏览器里打开 **http://perfectos.local**。这个网页可以安装插件和更新，在电脑和卡之间传文件，也收录了这份快速入门和用户指南。以后想更新 Perfect'OS，请看[更新 Perfect'OS](guide/projects-and-files.md#更新-perfectos)。

> **接下来？** Perfect'OS 装好了。先接着做下面的第 2 步，再读用户指南里的[基础](guide/basics.md)。在 MPC 上，配音课程（按住转轮，**B3** **GO**，16 号打击垫 **LEARN**）会带你一个动作一个动作地学。如果你会法语，初学者课程[Premiers pas](../fr/premiers-pas/README.md)会一步一步带你，从第一个声音走到完成一首歌。

## 2. 认识控件

机器上印着的按键，意思和在 MPC 上一样。打击垫下面印着的功能，是 **SHIFT** + 打击垫，和原厂应用一样。下面这张图显示每个按键在 Perfect'OS 里做什么。

![Perfect'OS 里 MPC Sample 的控件](../images/guide/panel.png)

每个页面的布局都一样：

![Perfect'OS 页面的各个部分](../images/guide/screen.png)

下面这些控件在每个页面上的用法都一样：

| 控件 | 作用 |
| --- | --- |
| **B1**、**B2**、**B3** | 选择它们上方标出的页面或动作。 |
| **K1**、**K2**、**K3** | 设定它们上方卡片里的值。 |
| 转轮（转动） | 在列表里移动，或微调带轮廓的卡片。 |
| 转轮（按下） | 打开光标所在的项目，或移到下一张卡片。 |
| 转轮（按住） | 打开 **Menu**：这个页面的功能（**HERE**）和 16 个去处（**GO**）。 |
| **SHIFT** + 转轮按下 | 返回上一页。 |
| **SHIFT** + **−** / **+** | 撤销 / 重做。 |

Perfect'OS 启动时是 **Full**，会显示所有页面。**Basic** 只显示原厂应用的页面，再加上音轨、插件、混音台和 Song。想切换，按 **SHIFT** + **Pad 8**（Settings），再转动 **K1**（**FEATURES**）。见 [Basic 和 Full](guide/settings.md#basic-和-full)。

Perfect'OS 在 **LEARN** 里有九节配音课程：有个声音用你的语言讲解每一步，它提到的打击垫会亮起来。把转轮向左转，可以再听一遍这一步。想打开 LEARN，按住转轮，按 **B3**（**GO**），再按 16 号打击垫，或者在空音轨上选 **Learn** 卡片。见[课程](guide/basics.md#课程)。

## 3. 选择音轨

Perfect'OS 有 16 条音轨，每个打击垫对应一条。1 号打击垫（左下角）是 1 号音轨。

想选一条音轨，按住 **PAD BANK**，再按一个打击垫。在任何页面上都可以这样做。

新工程里没有音轨。它打开时停在 1 号音轨，显示各种音轨类型，所以你要先选它是什么（[第 4 步](#4-把采样加载到鼓组)会把它做成鼓组）。其他音轨保持为空，直到你选好它们是什么（见[第 7 步](#7-添加插件乐器)）。

想给音轨混音，同时按 **PAD FX** 和 **KNOB FX** 打开混音台。每条音轨是一个通道条，选中的那条亮着。按住 **+** 可以看到它的卡片（它的发送、EQ 或压缩器），按住 **−** 回到通道条。按一个打击垫，或转动转轮，就能选音轨。推杆调它的音量，**K1**–**K3** 调它的发送 A–C。按 **B2** 看它的 EQ，按 **B3** 看它的压缩器（见[混音台](guide/mixer-and-effects.md#混音台)）。

![混音台](../images/screens/mixer.png)

## 4. 把采样加载到鼓组

Perfect'OS 能读取卡上 `PerfectOS/Samples` 里的 WAV（16、24 或 32 位）、MP3、FLAC、Ogg Vorbis 和 AIFF 文件（任何采样率；WAV 最长 6 小时），卡上其他位置的也行。它还能读取 MPC 内置的原厂采样。

1. 选 1 号音轨（按住 **PAD BANK**，按 1 号打击垫）。在新工程里，它显示各种音轨类型。
2. 转动转轮到 **Drum**，按下，再在 **Card** 上按下。1 号音轨现在是鼓组了，采样浏览器也打开了。如果音轨已经是鼓组，按 **SAMPLE SELECT** 打开浏览器。
3. 转动转轮，在列表里移动。按下转轮，打开文件夹。按 **B1** 退出文件夹。
4. 按 **B2**，在卡（**CARD**）和 MPC 的原厂采样（**INTERNAL**）之间切换。
5. 按 **B3** 打开 **PREVIEW**。你移动到哪个文件，就播放哪个文件。**PREVIEW** 会一直开着，直到你把它关掉。
6. 敲你想加载到的那个打击垫，然后在文件上按下转轮。文件会加载到你最后敲的那个打击垫上。

想把文件加载到下一个空打击垫，按住 **SHIFT**，再按任意一个打击垫。

![采样浏览器](../images/screens/samples.png)

浏览器还能把 SFZ、MPC 程序和扩展包、EXS24、SoundFont 和 DecentSampler 乐器加载到打击垫上。见[采样乐器](guide/kits-and-sampling.md#采样乐器)。在 MPC 鼓组上按下，会打开 **LOAD KIT**：它可以加载整套鼓组，或者只加载你选的库。见[加载采样](guide/kits-and-sampling.md#加载采样)。

## 5. 编辑打击垫

按 **SAMPLE** 打开 **Stage**。Stage 里是所选音轨的快捷页面。在鼓组上，这些是原厂 Sample 模式里你最后敲的那个打击垫的页面。

![鼓组上的 Stage：TRIM](../images/screens/trim.png)

- **B1** 依次切换 **TRIM**、**LAYERS**、**TUNE** 和 **AMP ENV**（在采样乐器上：**ZONES**、**TUNE** 和 **AMP ENV**）。
- **B2** 依次切换 **PLAY**、**COLOUR**、**FOLLOW**、**CLOUD** 和 **MIDI FX**（整套鼓组的）。
- **B3** 依次切换 **MIX**、**SENDS**、**FX**（这个打击垫自己的效果）、**FILTER** 和 **FILT ENV**。在 **FILTER** 上，按住 **SHIFT** 可以调整整套鼓组的滤波器。

再按一次带横条的那个按键，就到它的下一页。按键下面的点是它的页面，长的那个点是当前打开的页面。按键上的其他标记，见[屏幕](guide/basics.md#屏幕)。

在 Basic 里，鼓组有原厂应用的七个页面，加上 **FX** 和 **MIDI FX**：**B1** 上是 **TRIM**、**TUNE** 和 **AMP ENV**，**B2** 上是 **PLAY** 和 **MIDI FX**，**B3** 上是 **MIX**、**FX**、**FILTER** 和 **FILT ENV**。Full 再加上其他页面。

在 **TRIM** 上，用 **K1** 设起点，**K2** 设终点，**K3** 设循环点。按住 **SHIFT** 转动旋钮，可以在那个点放大。

想把一个采样切成切片，按 **CHOP**。见 [Chop](guide/kits-and-sampling.md#chop)。

## 6. 录一段 beat

1. 按 **SEQ** 打开 **Clips**。如果打开的是 Roll 或 Motion，按 **B1**（**CLIPS**）。所选音轨在 A 库里的片段，按打击垫的样子排开：左下角的 1 号打击垫是 **A1**（A 库，1 号打击垫）。新音轨停在 **A1**。在 Clips 上，打击垫启动的是所选音轨上的片段，不会演奏鼓组。
2. 用 **K1** 设片段的长度（小节数），**K2** 设网格（Q），**K3** 设所选音轨片段的摇摆（50 % 是不摇摆）。所有音轨共用的摇摆，在 Tempo 页面的 **K2** 上（按住 **TAP TEMPO**）。新片段是 **Free**：让 **K1** 停在 **Free**，第一次录音就会定下长度（见[自由长度](guide/sequencing.md#自由长度)）。想在任何页面上设这几张卡片，按住 **SEQ**，转动 **K1**–**K3**。
3. 按 **SAMPLE** 打开 **Stage**。打击垫又变回演奏鼓组。
4. 按 **SEQ RECORD**。按键闪烁，屏幕显示录音已待命。
5. 按 **PLAY**。录音开始。敲打击垫吧。

   ![SEQ RECORD 已待命](../images/screens/recarmed.png)

6. 再按一次 **SEQ RECORD** 停止录音。播放继续。
7. 按 **STOP** 停止。

每次录音是一步撤销。按 **SHIFT** + **−** 撤销它。

录音选项：

- **SHIFT** + **Pad 4**：打开或关闭一小节的预备拍。
- **SHIFT** + **Pad 10**：打开或关闭 **Rec Quantize**。一开始是开着的：录下的音符会落在片段的 Q 上。
- **SHIFT** + **TAP TEMPO**：把节拍器设为 Off、On 或 Rec。

想录进另一个片段，在任何页面上按住 **SEQ**，再按它的打击垫。正在播放时，它会在当前播放的片段结束时开始。

场景默认是关闭的。一个场景为每条音轨记着一个片段，所以按一个打击垫就能换掉所有音轨。想使用场景，见[场景](guide/sequencing.md#场景)。

想编辑音符，按 **SEQ**，再按 **B2**（**ROLL**）打开钢琴卷帘，或者按 **SHIFT** + **SEQ** 打开 **Step Edit**。在 Step Edit 里，按 **SHIFT** + **B1**（**PADS**）进入 **STEPS** 模式：每个打击垫设置或清除这一小节的一步。在鼓组上，STEPS 编辑的是你最后敲的那个打击垫。

![STEPS 模式下的 Step Edit](../images/screens/stepeditsteps.png)

## 7. 添加插件乐器

Perfect'OS 能加载为 MPC 的 ARM 处理器制作的 VST3、LV2、CLAP 和 VST2 乐器，包括 Melodee Poly、Melodee PD 和 Melodee Chip 合成器。先把它们放进卡上的 `PerfectOS/Plugins` 文件夹（见[第 1 步](#1-安装)）。Melodee 合成器可以免费下载，见[插件](guide/plug-ins.md)。

1. 按住 **PAD BANK**，按 2 号打击垫，选 2 号音轨。
2. 这条音轨是空的，所以 Stage 会像在 MPC 上一样，显示各种音轨类型：**Drum**（空鼓组、卡上的采样，或一段录音）、**Keygroup**（在琴键上演奏的乐器）、**Plugin**（插件乐器）、**MIDI**（接在 MIDI Out 接口或 USB 上的外部乐器）和 **Audio**（输入的录音）。

   ![空音轨上的 Stage](../images/screens/stageemptysynth.png)

3. 转动转轮到 **Plugin**，按下。插件选择器会在 `PerfectOS/Plugins` 文件夹上打开。
4. 转动转轮选一个插件，按下转轮加载它。MPC 上运行不了的插件会变暗。加载完成后，Perfect'OS 会回到你之前所在的页面。

   ![插件选择器](../images/screens/plugins.png)

5. 按 **SAMPLE** 打开 Stage，然后敲打击垫。想设置打击垫演奏的调和音阶，按住 **SAMPLE** 看 **Keys**，用 **K1** 设根音，**K2** 设音阶，**K3** 设打击垫的排列。按 **−** / **+** 换八度。

   ![Keys](../images/screens/keys.png)

6. 再按一次 **SAMPLE**，进入 **PRESETS**，它是 **B1** 的第一页。转动转轮，逐个浏览插件的预设，或者按下转轮看完整列表。在每个插件上，**K1**–**K3** 都是 **FILTER**、**ECHO** 和 **SPACE**。

   ![插件音轨上的 Stage PRESETS](../images/screens/stagepluginpresets.png)

7. 按 **B1** 进入 **EDIT**，它是下一页：插件自己的参数会出现在 **K1**–**K3** 上，每行三个。转动转轮在各行之间移动，按 **−** / **+** 去插件的前一页或后一页。

   ![Stage EDIT：插件的参数](../images/screens/stagepluginedit.png)

录插件音轨的方法，和[第 6 步](#6-录一段-beat)里录鼓组一样。

## 8. 保存工程

在你最后一次动控件、并且没有在播放之后三秒，Perfect'OS 会自动保存工程。新工程保存为 **Project 1**、**Project 2**，依此类推。想给它起自己的名字：

1. 按 **SHIFT** + **Pad 16** 打开 **Project**。
2. 按 **B1**（**SAVE AS**）。

![Project：SAVE AS、OPEN、NEW](../images/screens/project.png)

Perfect'OS 会请你输入名字。打击垫像手机按键一样输入：每个键，想要第几个字母就按几下，Perfect'OS 会找出那个词。1 号和 3 号打击垫在其他备选之间切换，2 号打击垫输入空格，12 号切换到数字，16 号删除。转动转轮移动光标。按 **B3**（**SAVE**）或按下转轮保存。按 **B1** 取消。

![给工程命名](../images/screens/nameproject.png)

工程保存在卡上的 `PerfectOS/Projects` 里。想打开另一个工程，在 Project 页面按 **B2**（**OPEN**）。

## 9. 退出 Perfect'OS

短按一下 **POWER**。Exit 屏幕会打开：

- **B1**（**STAY**）：回到 Perfect'OS。
- **B2**（**POWER OFF**）：保存工程，并关掉 MPC。
- **B3**（**MPC APP**）：保存工程，并回到原厂应用，直到下次 MPC 开机。
- **OTHER OS**：转动转轮到按键下面那一行，再按下。MPC 会重启到卡上的启动菜单，比如 SampleBoot，用来启动另一个系统（见 [Other OS](guide/basics.md#other-os)）。

![Exit 屏幕](../images/screens/exitcard.png)

Perfect'OS 再次启动时，会打开你上次打开的工程。

## 下一步

- [基础](guide/basics.md)：屏幕、导航、按住的按键、Menu、课程和撤销。
- [速查表](cheat-sheet.md)：按键和基本操作，在一张可以打印的纸上。
- [从原厂 MPC Sample 转过来](guide/coming-from-the-stock-mpc-sample.md)：哪些一样，哪些不同。
- [音序](guide/sequencing.md)：片段、场景、Roll、Step Edit 和参数锁定。
- [Song](guide/song.md)：编排片段，导出混音或 MPC 3 工程。
- [Keygroup 音轨](guide/instrument-and-midi-tracks.md#键组音轨)和自动采样器，它可以给一个插件或外部乐器采样。
- [音频音轨](guide/audio-tracks.md)：把输入录进一个片段。
- [和弦进行](guide/instrument-and-midi-tracks.md#和弦进行)：按住 **16 LEVELS**，再按 **B2**（**CHORDS**）。
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx)：给一条音轨的音符加扫弦、重复或随机化，或者换一个音阶来演奏。
- [Looper](guide/looper.md)：同时按 **LOOP** 和 **16 LEVELS**（在 Full 里）。
- [效果](guide/mixer-and-effects.md)：效果链、Knob FX 和 Pad FX。
- [Perfect'OS 增加了什么](guide/overview.md#perfectos-增加了什么)：Perfect'OS 在 Melodee 之上带来了什么。
