# 工程和文件

Previous: [MIDI 和同步](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)

## Project 页面

按 **SHIFT** + **Pad 16**。它在每一页上都能用，在采样浏览器里也可以（在那里 **SHIFT** + 1–15 号打击垫，会把文件加载到下一个空打击垫上），在空音轨的类型选择上也可以。

![Project](../../images/screens/project.png)

- **B1**（**SAVE**）：马上把工程保存到它的文件里。还没有文件的工程显示 **SAVE AS**。**SHIFT** + **B1**（**SAVE AS**）用新名字保存；旧文件保持原样。**K3**（**FOLDER**）设置它保存到哪个文件夹（见[选择文件夹](#选择文件夹)）。
- **B2**（**OPEN**）：工程列表。
- **B3**（**NEW**）：开始一个新工程（会先问）。问题里会说明，打开的工程是先保存，还是它的修改会丢失。**B3**（**NEW**）开始一个没有音轨的工程，并在 1 号音轨上打开音轨类型。**B2**（**KIT**）开始一个工程，在 1 号音轨上放一套 MPC 的原厂鼓组，所以打击垫马上就能弹。**B1** 取消。

也可以转动转轮选一个，然后按下。

### 选择文件夹

给工程命名并保存时，**K3**（**FOLDER**）设置它放在哪里：**Projects**（`PerfectOS/Projects` 的最上层）、里面的任何文件夹，或者 **New folder**。它从工程列表正在显示的文件夹开始。在你打开列表之前，它从打开的工程自己的文件夹开始。

![K3 设置文件夹的 SAVE AS](../../images/screens/saveas.png)

选 **New folder** 时，**B3**（**SAVE**）接着会问文件夹的名字，并把工程保存在里面。在那里按 **B1**（**CANCEL**）什么也不会保存。

### 名字已被占用

那个文件夹里已经有同名的工程时，Perfect'OS 会问：

![SAVE AS 在替换工程之前会先问](../../images/screens/askreplace.png)

- **B1**（**CANCEL**）：回到名字，让你修改。什么也不保存。
- **B2**（**KEEP BOTH**）：保存时在名字后面加一个数字（**Song 2**）。
- **B3**（**REPLACE**）：覆盖保存到另一个工程上。它自己的采样和循环也一起没了，撤销找不回来。对于打开的工程自己的名字，这个按键显示 **SAVE**。

### 保存

和原厂应用一样，Perfect'OS 在后台保存工程。你最后一次用控制之后三秒钟，只要没有东西在播放、录音或打印，它就把工程写入它的文件。新工程第一次会得到属于自己的文件：**Project 1**、**Project 2**，依此类推。

- Project 页面显示 **SAVED**，或者在下一次保存之前显示 **UNSAVED**。
- 音序器播放时，不会保存任何东西。停止之后，马上就保存。
- 你打开的 MPC 工程不会在后台保存。按 **B1**（**SAVE AS**）给它一个属于自己的文件。
- **B1**（**SAVE**）马上保存，不等后台保存。
- 打开 MENU（**GO**）时，工程有未保存的修改期间，**PROJECT** 方块带有琥珀色的边和圆点。
- Exit 屏幕在关机或离开之前会先保存。
- **NEW** 和加载另一个工程的 **LOAD**，会先保存打开的工程（**SAVES FIRST**）。还没有保存的工程会显示 **CHANGES LOST**，**LOAD** 会先问。
- 撤销和重做不会随工程保存。
- 想保留一个较早的状态，在继续之前按 **SHIFT** + **B1**（**SAVE AS**）。

如果卡存不了（满了、写保护或被拔出），什么都不会丢：

- 工程带着它的修改保持打开，顶部一直显示 **UNSAVED**。没有修改的工程保持原来的已保存状态。会有提示说明原因，比如 **Unsaved · card full**，Project 页面上写着完整内容。
- 后台保存每十秒再试一次。
- **NEW**、**LOAD** 和 Exit 屏幕只在工程保存好之后才继续。即使 Autosave 关着，还在进行中的 **SAVE** 也会先等它完成，然后才提问。如果卡拒绝写入，**NEW** 和 **LOAD** 会问：**B3** 不保存修改就离开，**B1** 留下。在 Exit 屏幕上，**POWER OFF** 和 **MPC APP** 会显示 **DISCARDS**：再按一次就不保存离开。
- 在卡上腾出空间，然后按 **B1**（**SAVE**）。

想只在你决定时才保存，就把 **Autosave** 关掉：在 Project 页面上，按 **SHIFT** + **B2**（**AUTOSAVE**）。按住 **SHIFT** 时，Autosave 开着，这个键的灯就是亮的。这个设置对每个工程都一样。工程打开时，在上次保存时选中的音轨和场景上。它打开时的模式也和你保存时一样：**SAMPLE**，或者 **SEQ**（在 Scenes 上，**Scenes** 关闭时在 Clips 上）。选择另一条音轨或模式不属于 Autosave 会保存的修改。

Autosave 关掉时：

- **B1**（**SAVE**）是工程写入它文件的唯一办法。
- 想回到上次保存的状态，打开列表，在打开的工程上按下，选 **REVERT**（**TO SAVED**）。它会先问：**B3**（**REVERT**）回退，**B1** 取消。
- **NEW**、加载另一个工程的 **LOAD** 和 Exit 屏幕都不保存。工程有修改时，它们会显示 **DISCARDS**（**LOAD**：**CHANGES LOST**），**LOAD** 会先问。

工程有修改期间，顶部用琥珀色显示 **UNSAVED**。

采样的切片保存在采样的 WAV 文件里，和 MPC 保存切片的方式一样：切片、切片类型和手动做的切点。这些切片会随采样回到任何工程里。

![工程列表](../../images/screens/projectlist.png)

在列表里：

- 转动转轮移动。**K1** 跳着移动，**K2** 排序。
- 按下转轮或按 **B3** 打开文件夹。**B1** 返回。在 `PerfectOS/Projects` 的最上层，**B1** 上到卡自己的文件夹，所以卡上任何位置的工程或鼓组都可以加载。在卡的最上层，**B1** 关闭列表。
- **B2** 在卡和 MPC 的内部存储（**INTERNAL**）之间切换。内部存储里有原厂应用的工程、它的 **Autosave**，以及原厂的 **Demos** 和 **Kits**。它是只读的：它的工程有 Load 和 Load kit。
- 列表第一次打开，以及你加载一个工程之后，会停在打开的工程上，其他时候停在你上次离开的地方。还没有保存到卡上的工程，会让列表停在卡的最上层。每个存储各自记住它的文件夹和行。
- **SHIFT** + **B2**（**FIND**）按名字查找工程（见[查找工程](#查找工程)）。
- 在工程上按下转轮或按 **B3**，打开它的菜单。它的操作是卡片。打开的工程有 Save、Save as new、Rename、Duplicate、Move to folder、New folder here、Open at start（它开机时打开，这个词后面的灯就亮）和 Delete。另一个工程首先是 Load 和 **Load kit**（没有片段），后者把它的第一套鼓组加载到选中的音轨上，连同它的打击垫用到的[发送效果](kits-and-sampling.md#鼓组的发送效果)。
- 菜单打开时选中的是 Save（或 Load）。转动转轮选另一张卡片，按下。**B1** 关闭菜单。Delete 会先问：**B3**（**DELETE**）删除文件，**B1** 取消。撤销找不回来。
- 在工程上按 **ERASE**，会像 Delete 一样问是否删除它。**SHIFT** + **ERASE** 复制它。在 **STARRED** 或 **RECENT** 里，**ERASE** 把工程从列表里拿掉，但保留它的文件。

![工程的菜单](../../images/screens/filesheetscroll.png)

![Delete 会先问](../../images/screens/askdelete.png)

工程加载时，一个 Loading 菜单显示进度。声音会淡出，再淡入。

### 加星标的和最近的工程

`PerfectOS/Projects` 的前两行，以及卡最上层文件夹里 **SD card access** 之后的前两行，是 **STARRED** 和 **RECENT**。每一个都显示它里面有多少个工程。按下像打开文件夹一样打开它；**B1** 返回。

![列表顶部的 STARRED 和 RECENT](../../images/screens/projectlisttop.png)

- **STARRED**：你加了星标的工程。**SHIFT** + **B3**（**STAR**）给光标所在的工程加星标，或者取消它的星标。加了星标的工程上，这个键的灯是亮的，而且加了星标的工程在每个文件夹里都显示一颗星。
- **RECENT**：你最近打开或保存的 16 个工程，最新的排在最前面。

在另一个文件夹里的工程，会显示那个文件夹的名字。你重命名或移动的工程仍然留在这些列表里。Perfect'OS 把它们保存在 `PerfectOS/StarredProjects.txt` 和 `PerfectOS/RecentProjects.txt` 里。

### 查找工程

1. 在列表里，按 **SHIFT** + **B2**（**FIND**）。
2. 对名字的一部分，每个字母轻按一个键，和 Name 菜单上一样：**3** **7** 能找到 Drive home 和 Night Drive。找到的字母在列表里加了下划线，你输入时列表会变短。这些键找的是单词的开头。如果没有单词以它们开头，三个键或更多就会找单词里面的一部分。以这些字母开头的名字排在最前面。什么都没输入时，最新的工程排在最前面。
3. 转动转轮，或者按 1 号或 3 号打击垫，选一个。**FOLDER** 显示它在哪里。**−** 和 **+** 一次移动五个。
4. 按下转轮或按 **B3**（**OPEN**）。工程的菜单打开，Load 在最前面：再按一次就加载它。

![输入了 DR 的 FIND](../../images/screens/projectfind.png)

在卡上，FIND 在 `PerfectOS/Projects` 和原厂应用的 `MPC-Sample/Projects` 里找，它们的文件夹里也找。在内部存储上，它在那里找。**ERASE** 删除一个字母，**SHIFT** + **ERASE** 删除全部，**B1**（**CANCEL**）回到列表。

### 删除工程

1. 打开工程列表：**SHIFT** + **Pad 16**，然后 **B2**（**OPEN**）。
2. 转动转轮到这个工程。
3. 按 **ERASE**：它的菜单在 Delete 上打开。
4. 再按一次 **ERASE** 删除它。

删除是永久的：撤销找不回工程。在电脑上，网页也能做到：**Files** 标签页，`PerfectOS/Projects` 文件夹，然后删除工程的 `.mldp` 文件。

## 命名

保存或重命名工程、采样、音色、库、标记、场景或音轨时，会打开 Name 菜单。

![Name 菜单](../../images/screens/nameproject.png)

- 打击垫就是手机的键盘：**1** **2** **3** 在 13–15 号打击垫，**4** **5** **6** 在 9–11 号打击垫，**7** **8** **9** 在 5–7 号打击垫，**0** 在 2 号打击垫。每个字母把对应的键轻按相应的次数：**3** **7** **8** **6** 输入 Drum。轻按之间不用等待。
- 你输入的单词带下划线。名字右边的 `1/4` 表示四个选择中的第一个：先是同样这些键能组成的单词，然后是最后一个键的其他字母。3 号打击垫（**›**）显示下一个，1 号打击垫（**‹**）显示上一个。
- 如果没有合适的单词，只有最后一个字母带下划线。3 号打击垫把这个字母换成同一个键上的下一个，数字排在最后。任何名字都可以这样输入。
- **0** 输入一个空格，并结束这个单词。**1** 有符号 `-` `_` `.` `&` `'` `(` `)`：轻按它，再按 3 号打击垫换下一个符号。
- 按住一个键，得到它的数字。12 号打击垫（**123**）切换到数字，每轻按一次一个。再按一次（**ABC**）回到字母。
- 8 号打击垫（**T9**）关闭或打开 T9。T9 开着时它很亮。T9 关掉时，再点同一个键换字母：**2** 是 A，**2** **2** 是 B，**2** **2** **2** 是 C，再下一个是 2。同一个键上连打两个字母时，稍等一下，或在中间按 3 号打击垫。其他时候 1 号和 3 号打击垫移动光标。这样输入的字母不会被改成单词。FIND 没有 **T9** 打击垫。
- 16 号打击垫删除一个字母。按住它可以删得更多，然后是整个单词。删回到一个单词，就可以用 1 号和 3 号打击垫修改它。
- 单词带下划线时，**K1**（**WORD**）从同样的单词里选，然后从以它开头的更长的单词里选。其他时候，**K1**（**SUGGEST**）选一个现成的名字，例如同样的名字加上下一个数字。
- Perfect'OS 会记住你保存的名字里的单词，下次先显示它们。它也会找你的工程、音轨、场景、标记和音色的名字里的单词。
- 转动转轮移动光标。
- **K2**，或 **SHIFT** + 转轮，改变光标所在的字符。
- **ERASE** 删除。**SHIFT** + **ERASE** 清除名字。
- **B2** 改变大小写：**Abc**（每个单词开头大写）、**ABC** 或 **abc**。带下划线的单词随之改变。
- **B3**（**SAVE**）或按下转轮保存。**B1** 取消。

## MPC Sample 工程

Perfect'OS 能打开原厂的 MPC Sample 工程（`.xpj`），它们在卡上的任何位置都行。卡上有原厂应用的 `MPC-Sample/Projects` 文件夹时，工程列表把它显示成 **MPC Sample** 文件夹。按 **B2**（**INTERNAL**）可以看到 MPC 内部存储上的工程，包括原厂的演示和鼓组。

它们的菜单有 Load 和 Load kit。Load 打开一个副本。原厂工程不会被改动。在 Project 页面上 **SAVE AS**，会做出一个 Perfect'OS 工程（`.mldp`），带有它自己的采样副本（见[工程的采样](#工程的采样)）。

- 每条 Drum 音轨变成一条鼓组音轨。每个序列变成相应编号的片段，带着它的速度。序列的名字变成 **Scenes** 上场景的名字（默认名字，例如 *Sequence 01*，保持空白）。
- 每个片段保留它序列的拍号。序列的拍号不一样时，**BPM per clip** 是开着的，而在只有一个全局速度时，每个片段都是这个速度。
- 歌曲变成 **Song**（见[Song](song.md)）：
  - 每一步，在序列里有音符的每条音轨上，变成一个片段。在那个序列里没有音符的音轨，在那里没有片段。
  - 片段的长度是序列的长度乘以它的重复次数。各步从第 1 小节起依次相接。
  - 每一步有一个标记，名字是它序列的名字，或者是 **SCENE** 加它的编号。
  - 序列有各自的速度时，速度轨在某一步的速度和前一步不同的地方改变速度。只有一个全局速度，或者 **Ignore Tempo** 开着时，歌曲没有速度轨。
  - Perfect'OS 只有一首歌曲。工程里有不止一首带步的歌曲时，打开第一首。加载之后的消息会说明有什么被略过了。
- MPC 3 工程用同样的方式打开。它们的 Keygroup 音轨变成键组音轨，Audio 音轨变成音频音轨（见[音频音轨](audio-tracks.md)）。
- 会带过来的：打击垫区域、音高、音量、声像、播放类型、单音、静音组、包络、循环、Warp、滤波器，以及有多个层的打击垫。
- 不会带过来的：Pad FX、插入效果和发送。

## 工程的采样

每次保存，都会把工程播放的采样复制到它旁边的一个文件夹 `<name> Samples` 里，和原厂应用一样。之后工程播放的就是这些副本。移动、重命名或删除卡上的采样包，不会改变这个工程。

- 与文件夹里已有的另一个采样同名的采样，会复制成 `<name> 2`。
- 已经复制过的文件，只有当它来源的文件在那之后有改变时，才会再复制。
- 没有任何打击垫再使用的采样，在下一次保存时会从文件夹里拿掉。**Trim Sample** 之后，文件夹里只有裁剪后的文件。较长的那个文件已经在文件夹里时，它会留到你再次打开工程之后的第一次保存，这样 **UNDO** 才能把它找回来。
- 乐器（`.sfz`、`.xpm`、`.sf2` 等等）不会复制。它们自己指向其他文件，所以工程直接从它们所在的位置播放。
- 还在写入的采样（录音或重采样）会在下一次保存时复制。
- 有采样复制不了（卡满了）时，消息会说有多少个。这时工程保存时，指向采样原来所在的位置。

这个文件夹跟着工程走：**Rename**、**Move** 和 **Duplicate** 会把它带上，删除工程就会删除它。在电脑上建的同名文件夹，从来不会被清空或删除。

### 之前移动过的采样

在保存副本之前保存的工程，指向采样原来所在的位置。这样的工程打开时，如果某个采样不在那里，Perfect'OS 会在卡上找同名的文件：

- 搜索在你工作时进行。消息会说找到了多少个采样，有多少没找到。
- 有几个同名的文件时，所在文件夹与之前同名的那个胜出（`Packs/Drums/Kick.wav` 移到了 `User/Drums/Kick.wav`）。
- 找到的每个文件马上在它的打击垫上播放。下一次保存会把它复制到工程的文件夹里。
- 没找到的采样保持无声。请手动把它放回它的打击垫。

## 新卡

换到新卡时，把旧卡上的文件夹按同样的名字复制到新卡上，例如 `PerfectOS/Projects`、`PerfectOS/Samples` 和 `PerfectOS/Plugins`。这样工程和库文件就会在新卡上的同一位置找到它们的采样和插件。

## SD card access

把 MPC 连到电脑，就可以在不取出卡的情况下，把文件复制到卡里或从卡里复制出来。

1. 用 USB-C 线把 MPC 连到电脑。
2. 打开工程列表（**SHIFT** + **Pad 16**、**B2**），在最上面的 **SD card access** 上按下转轮。
3. 卡在电脑上显示成一个磁盘。复制你的文件。
4. 在电脑上弹出这个磁盘。MPC 会自己把卡拿回来（**Ejected on the computer**），并重新读取它。

Perfect'OS 会先关闭它在卡上自己的文件，所以在卡回来之前，音频音轨和冻结的音轨都没有声音。如果 5 秒钟之后还有别的东西打开着某个文件，页面显示 **IN USE**。按 **B1**，再试一次。

![SD card access](../../images/screens/cardaccess.png)

拔掉 USB-C 线也会把卡还给 MPC。你仍然可以按 **B1**（**EJECT**）马上把它拿回来。

卡借给电脑期间，网页访问不到它：网页的 **Files** 标签页和上传会说卡借给了电脑（SD card access），而不是“没有 SD 卡”。

## 文件共享

Perfect'OS 运行时，用 USB-C 连接的电脑也可以把卡当作网络磁盘打开。Perfect'OS 继续工作，卡仍然归它。

1. 在 **SETTINGS** > **SYSTEM** > **FILE SHARING** 里打开它。刚装好的 Perfect'OS 里它是关着的。
2. 用 USB-C 线把 MPC 连到电脑。
3. 在 Mac 上，在 Finder 侧边栏的 **Network** 下选 **PERFECTOS**，或者选 **Go** > **Connect to Server**，输入 **smb://perfectos.local**。在 Windows 上，在文件资源管理器里打开 `\\192.168.155.1`。
4. 以 **Guest** 身份连接，或者输入任意名字，密码留空。
5. 打开 **SD Card**。复制你的文件。
6. 完成后，在电脑上弹出 **SD Card**。

文件共享开着时，电脑上的任何人都能读取和改动卡上的所有文件。用完就关掉。电脑打开着 **SD Card** 时，SD card access 不会启动；先在电脑上弹出它。文件共享需要 MPC 固件 1.3.0.12；在固件 1.4 上它不会启动。

卡挂载在电脑上期间，打击垫仍然弹选中的音轨，**PLAY**、**STOP** 和 **MAIN VOLUME** 仍然有效。其他控制要等一等。USB 音频和 USB MIDI 继续工作。如果你在弹出磁盘之前按 **B1**，页面显示 **STILL MOUNTED**。再按一次 **B1**，Perfect'OS 会问是否仍要弹出。

## 卡上的文件

| 文件夹 | 内容 |
| --- | --- |
| `autorun/` | Perfect'OS 本身。不要改动。 |
| `PerfectOS/Samples/` | 你的采样。Perfect'OS 在这里写入 `Recorded/`、`Edits/`、`Banks/`、`Looper/`、`Expansions/`、`Keygroups/`（自动采样的程序）和 `Stems/`（采样的分轨）。 |
| `PerfectOS/Projects/` | 工程（`.mldp`），以及每个工程的 `Loops`、`Prints` 和 `Audio` 文件夹 |
| `PerfectOS/Mixdowns/` | 歌曲的混音 |
| `PerfectOS/Stems/` | 歌曲的分轨 |
| `PerfectOS/MIDI/` | 导出的 MIDI 文件 |
| `PerfectOS/MPC 3/` | 从 Song 导出的 MPC 3 工程 |
| `PerfectOS/Ableton/` | 从 Song 导出的 Ableton Live Set，每个一个文件夹 |
| `PerfectOS/Progressions/` | 你做的和弦进行 |
| `PerfectOS/Sounds/` | 你保存的音色 |
| `PerfectOS/Cache/` | 解码后的乐器采样，以及转成 WAV 的长 MP3、FLAC、Ogg 和 AIFF 采样。可以放心删除：Perfect'OS 会重新做出来。 |
| `PerfectOS/Plugins/` | VST3、LV2、CLAP 和 VST2 插件 |
| `PerfectOS/Plugin Data/` | 插件的设置和预设 |
| `PerfectOS/iPhone/` | MPC 和 iPhone 配对上网用的数据。删除它就忘掉所有手机。 |
| `PerfectOS/Schwung/` | Schwung 模块、它们的预设和保存的内容（见[模块的文件放在哪里](plug-ins.md#模块的文件放在哪里)） |
| `PerfectOS/Crashes/` | 崩溃报告，每次崩溃一个文件（见[故障排除](exit-and-troubleshooting.md#故障排除)） |
| `PerfectOS/SysEx/` | MIDI 音轨用的 `.syx` 文件 |
| `PerfectOS/settings` | Perfect'OS 的设置 |

Perfect'OS 不会在卡的最上层建任何其他文件夹。老版本放在那里的 `Samples/` 和 `SysEx/` 仍然会被读取。把 `Samples/` 里的东西移到 `PerfectOS/Samples`，工程就会在新的位置找到它们的采样。

## 网页

Perfect'OS 运行时，用 USB-C 把 MPC 连到电脑，在浏览器里打开 **http://perfectos.local**（或 **http://192.168.155.1**）。MPC 有回应时，页面顶部显示 **Perfect'OS** 和正在运行的版本。Mac 把网络共享给 MPC 期间，只有 **http://perfectos.local** 打得开（见[共享电脑的网络](plug-ins.md#共享电脑的网络)）。

首页顶部的 **Start** 通向最重要的东西：三张卡片（Beat-Train、Song → Kit、学习），以及 **MPC 上打开的工程**，带着它的名字，以及它是否有未保存的修改。**New project** 打开一个新工程（1 号音轨上带原厂鼓组），**保存** 保存打开的工程，**Open…** 列出卡上的工程。离开有修改的工程之前，页面会问：**Save first**、**Go on without saving** 或 **Cancel**。**One-page sheet** 链接打开可以打印的一页纸。它有这些标签页：

- **设备**：MPC 的屏幕，实时的（每秒大约六张图），正在运行的版本，卡的剩余空间，以及 `PerfectOS/Plugins` 里的插件。把 Perfect'OS 的发布 zip 拖到 **更新** 上，按 **发送**（见[更新 Perfect'OS](#更新-perfectos)），或者把插件的 `-mpc-sample.zip` 拖到 **Plug-ins** 上，按 **安装**（见[能运行什么](plug-ins.md#能运行什么)）。
- **文件**：卡上的文件夹。可以在浏览器里播放音频文件、下载文件、上传文件（用 **上传**，或者把它们拖到列表上）、建文件夹（**文件夹**）以及删除文件或文件夹。浏览器在删除之前会先问。上传从来不会替换同名的文件。`autorun` 文件夹不显示。整个鼓组文件夹、鼓组 zip 和 MPC 扩展包可以一次传上去（见[从网页发送鼓组](#从网页发送鼓组)）。
- **Get more**：Ellic Studio 的插件列表和 Schwung 的模块目录。在卡上安装、更新和删除它们（见[获取更多插件](plug-ins.md#获取更多插件)和 [Schwung 模块](plug-ins.md#schwung-模块)）。
- **入门** 和 **手册**：一步一步的页面（法语的；在其他语言里，这个标签页打开快速入门）和这本指南，带搜索。它们不需要联网就能用。

页面有十三种语言。在右上角旗帜下的列表里选一种；浏览器会记住它。手册和快速入门跟着它走。

要在浏览器或 OBS 里使用 Screen Mirror，打开 **perfectos.local/mirror**（见 [Screen Mirror](settings.md#screen-mirror)）。**perfectos.local/storage** 用纯文本显示 MPC 怎么看它的存储和卡；SD card access 找不到卡时，它会有帮助。

卡在电脑上通过 SD card access 使用期间，上传要等待。Perfect'OS 停止时，MPC 自己的网页就回来了。

### 从网页发送鼓组

在 **文件** 里，打开放鼓组的文件夹（例如 **PerfectOS › Samples**），然后：

- **鼓组文件夹**：选择电脑上鼓组的文件夹。它会原样重建，子文件夹也一样（`.xpm` 程序、采样、解压后的 MPC 扩展包）。
- 或者把文件夹拖到文件列表上。
- 或者发送鼓组的 **.zip**。页面会问是否在这里解压；**Cancel** 原样发送 zip。
- 或者发送 **MPC 扩展包**（`.xpn`），一个或同时几个。页面只问一次，然后把每个都安装在这里，放在以它的名字命名的文件夹里。**Cancel** 原样发送 `.xpn`。受保护（加密）的扩展包原样发送：在 MPC 上，在采样浏览器里选中它，按下转轮来安装（见[扩展包和封面](kits-and-sampling.md#扩展包和封面)）。

macOS 的隐藏文件（`._…`、`__MACOSX`）会被略过。之后在 MPC 上，鼓组就显示在采样浏览器里。

### USB 以太网适配器

USB 以太网适配器让 MPC 接入你的网络并上网：MPC 上和网页上的 **Get more** 不用电脑就能下载，网络上的任何电脑、手机或平板都能打开网页。

1. 把适配器插到有源 USB 集线器上，再把集线器插到 MPC 的 USB-C 端口。这个端口不供电。
2. 用网线把适配器连到路由器。
3. 在 **Settings** > **SYSTEM** 里把 **USB HOST** 设为 **On**。
4. 等到 **NETWORK** 显示一个地址。在它上面按下转轮：页面显示地址和一个 **PIN**。
5. 在同一网络的设备上打开 **http://perfectos.local**，或 **http://** 加那个地址，然后输入 PIN。

![NETWORK：地址和 PIN](../../images/screens/network.png)

浏览器保持登录，直到 MPC 重启或你按 **B3 NEW PIN**。每次启动 PIN 都不一样。输错五次后，一分钟内谁都不能登录。

网页是普通的 HTTP：能读到你网络流量的人，也能读到 PIN。请在你信任的网络上使用适配器。

USB HOST 为 On 时，到电脑的 USB 音频、MIDI 和文件共享都是关闭的。已用 Realtek 适配器（`r8152` 驱动）在固件 1.3 上试过。

### iPhone 的网络

通过 USB 共享网络（**Personal Hotspot**）的 iPhone，不用路由器和电脑就能让 MPC 上网。下载用的是手机的移动数据。

1. 把有源 USB 集线器插到 MPC 的 USB-C 端口，再把 iPhone 用它自己的线插到集线器上。iPhone 直接插在 MPC 上不行：这个端口不供电。
2. 在 **Settings** > **SYSTEM** 里把 **USB HOST** 设为 **On**。
3. 在 iPhone 上打开 **Settings** > **Personal Hotspot**，打开 **Allow Others to Join**。
4. 当 **NETWORK** 显示 **Tap Trust on the iPhone** 时，解锁手机，点 **Trust**，输入手机密码。MPC 会记住它：下次手机自动连接。
5. 等到 **NETWORK** 显示一个地址。

**Turn on Personal Hotspot** 表示第 3 步没做。如果你点了 **Don't Trust**，把手机拔掉再插上。

网页在这里也要求 **PIN**，和 USB 以太网适配器一样。集线器上两者都接着时，Perfect'OS 显示适配器的地址。

卡会在 `PerfectOS/iPhone` 里记住手机，所以你只需点一次 **Trust**。那里的文件是访问手机的钥匙：把卡给别人之前，删除这个文件夹。

## 在网页上把歌曲做成鼓组

网页的 **Song → Kit** 标签页，把一首歌曲（MP3、WAV、FLAC、Ogg、AIFF 或 M4A，最长 10 分钟）做成它的四个分轨和一套 16 个打击垫的鼓组，作为一个库保存在卡上。

1. 打开 **perfectos.local**，标签页 **Song → Kit**。
2. 选择歌曲，并给鼓组命名（否则取文件的名字）。
3. **Separate on**：**this PC**（默认）或 **the MPC**。
4. **Send and make the kit**。进度条显示进行到哪里了。

**在这台电脑上**，浏览器用电脑的处理器来分离歌曲：和 MPC 同样的引擎 (Spleeter)，但每分钟歌曲只要几秒钟。第一次时，页面会从卡上加载分离模型（78 MB）并保留它。四个分轨发送到 MPC，由它切出鼓组。请一直开着这个页面，直到结束。

**在 MPC 上**，歌曲发送到 `PerfectOS/Samples/Imports`，机器自己来分离它：每分钟歌曲大约一分钟，用 **Best quality** 时是它的三倍。你可以关闭页面，同时继续演奏。

**你会得到：**

- `Samples/Stems` 里的四个分轨：`<name> DRUMS`、`BASS`、`MUSIC` 和 `VOCALS`。
- `Samples/Song Kits/<name>` 里的鼓组声音：鼓分轨里的敲击声，按它们的声音排序：每一种里，先是歌曲用得最多的那个声音。
- `Samples/Banks` 里的一个库，名字是 `<name> <tempo> BPM`：库 A 是鼓组，底鼓在 1 号打击垫（1 底鼓、2 军鼓、3 踩镲、4 镲片、5 通鼓、6 第二个军鼓、7 开踩镲、8 落地鼓、9-16 更多变化），库 B 是四个分轨，在 1-4 号打击垫上，库 C 是排好序的同一套鼓组（1-2 底鼓、3-4 和 8 军鼓、5-6 闭踩镲、7 开踩镲），库 G 是排成 Beat-Train 样子的鼓组（1 军鼓、2 踩镲、3 通鼓、4 镲片、5 底鼓、8 落地鼓），库 D、E 和 F 是贝斯、音乐和人声的 16 个切片，按速度一小节一小节地切（几乎无声的分轨不会得到库）。像打开你保存的库一样，从采样浏览器的 **Banks** 文件夹里打开它：LOAD KIT 菜单会把每个库放在它的位置上（A 到 G）。它名字里的速度会设成工程的速度。

页面显示 16 个打击垫：点击它们就能听每个声音。**Download the kit (.zip)** 把鼓组的声音下载到电脑上，每个分轨也有自己的下载链接。之前做的鼓组列在页面底部。

**Load on the MPC。** 这个按钮在打击垫下面，或者在鼓组列表里，它在 MPC 上打开一个新工程，1 号音轨上就是这套鼓组：它所有的库都在位置上（A 是鼓组，B 是分轨，C 是按 MPC 顺序排的鼓组，D 到 F 是切片），不需要浏览器，也不需要 LOAD KIT。工程取鼓组的名字和它库的速度。MPC 上打开的工程有未保存的修改时，页面会先问：**Save, then load**、**Load without saving** 或 **Cancel**。

**裁剪鼓组的声音。** 点击一个打击垫：它的波形在鼓分轨里打开，在这次敲击的周围。拖动绿线（开始）和红线（结束），用 **Play the cut** 试听，然后 **Save**：MPC 从鼓分轨里重新切出这个声音，并替换文件。在 MPC 上，重新加载这个库，就能听到新的声音。

**Beat-Train。** 每套鼓组还会在 `BeatTrain/Songs/<name>` 里做出一首歌曲：根据鼓分轨里的敲击声做出的鼓谱（4 个难度），四个分轨作为它的音频，还有一个 `sounds` 文件夹，里面是每个打击垫的鼓组声音。**Play in Beat-Train** 打开游戏的页面（见 [Beat-Train](beat-train.md)）。对于之前做的鼓组，列表里的 **Make for Beat-Train** 会把它做出来。

**删除鼓组。** 列表里的 **Delete** 先显示所有将离开卡的东西（鼓组的声音、它的库、它的四个分轨和它的 Beat-Train 歌曲），你确认之后才删除。它不能撤销。

MPC 一次只分离一件事：机器上正在运行 STEMS 时，页面会等它。

## 更新 Perfect'OS

1. 下载新的发布 zip（`PerfectOS-MPC-Sample-<version>.zip`）。不要解压它。
2. 用 **SD card access** 或读卡器，把 zip 复制到卡的最上层。或者从浏览器发送：MPC 用 USB-C 连着电脑时，打开 **http://perfectos.local**（或 **http://192.168.155.1**），在 **更新** 下选择 zip，按 **发送**。
3. 播放停止时，Perfect'OS 会问 **Update to <version>?**。按 **B3**（**INSTALL**）。想暂时保留这个版本，按 **B1**（**LATER**）。Perfect'OS 会在 SD card access 之后，或者下次启动时再问。
4. Perfect'OS 保存工程，检查 zip，把它写入卡并重启。这时顶部显示 **Updated to <version>**。Perfect'OS 会从卡上删除这个 zip。

![更新提问](../../images/screens/updateask.png)

Perfect'OS 只提供比正在运行的版本更新的正式发布版本。被改动过的 zip，或者不是来自 Perfect'OS 发布页面的 zip，会被忽略。如果更新失败（例如卡满了），屏幕会显示原因，什么也不会改变。按 **B1** 关闭它。之前的版本留在卡上的 `autorun/perfectos.prev` 里。

Melodee 0.1.0 不能用这种方式更新。要从 0.1.0 升级，请手动安装新版本，像[安装](../../../README.md#install)里那样。

### 更新和启动菜单

更新装在 Perfect'OS 运行的地方：在卡的最上层（`autorun/perfectos`），或者在启动菜单的文件夹里，例如 SampleBoot 的（`autorun/mods/<name>/perfectos`）。在启动菜单下，菜单自己的 `autorun.sh` 文件不会被动。两种情况下，步骤都一样。

---

Previous: [MIDI 和同步](midi-and-sync.md) · [Contents](../GUIDE.md) · Next: [Beat-Train](beat-train.md)
