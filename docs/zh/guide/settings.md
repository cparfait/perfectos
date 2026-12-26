# 设置

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [退出和故障排除](exit-and-troubleshooting.md)

按 **SHIFT** + **Pad 8**。转动转轮到一个页面，再按下（或按 **B3**，**OPEN**）打开它。**B1** 返回。

在页面上，转动转轮到一行。**K1** 设定它：它的卡片（**VALUE**）显示这一行的值。**−** / **+** 一次一个值地步进。在有两个值（On / Off）的行上，按下转轮来切换；在 **Language** 上，按下会移到下一种语言。**Sample rate**、**Audio buffer** 和 Screen Mirror 的三行，要等 **K1** 停止转动之后才会改变；在那之前，新值用琥珀色显示。行数比屏幕能放下的多的页面会滚动：右边缘的一根竖条显示你在哪里，还有更多行的方向，上端或下端会有一个箭头。在第一页和 **AUDIO** 上，页头显示音频运行的采样率和缓冲区（以 ms 计），并用琥珀色显示 Perfect'OS 启动以来的音频中断次数。

![Settings](../../images/screens/settings.png)

| 页面 | 设置 |
| --- | --- |
| **PADS** | 打击垫响应（light、soft、medium、hard、full level；light 让轻敲最响）、打击垫压力、Repeat velocity（Strike：每次重复都和打击垫被敲击时一样重；Pressure：和打击垫被按住的力度一样重）、打击垫灯光（音轨颜色、白色、关闭）、**Pad colours**（Normal，或 Vivid：同样的十六种颜色，去掉它们的白色，更容易区分）、**Pad fade**（打击垫的声音停止后，它的灯光褪去的快慢：60、100、150 或 250 ms）、**Slice fade**（切片或裁剪过的采样在切点处淡入淡出的时长：2、5、10 或 20 ms；如果切点还有咔嗒声，就调大）、**Tap Tempo light**（播放时在拍子上闪烁，开或关） |
| **SEQ** | **Metronome**（它的声音：Beep、Woodblock、Claves、Sticks、Side stick、Cowbell、Shaker 或 Pendulum，一个带小节铃声的发条节拍器；挑选时每个都会听一次）、**Scenes**（**Off**，默认：只有片段，没有 Scenes 页面；**On**：场景，见[音序](sequencing.md#场景)）、**Rec quantize**（开或关，和 **SHIFT** + **Pad 10** 一样：录下的音符会落在片段的 **Q** 上）、**Follow**（片段播放时的 Step Edit 和 Roll：Off、Page 或 Step；见[音序](sequencing.md)）、**Note preview**（开或关：在 Step Edit 或 Roll 上，不播放时写入或移动的音符，会听到一次；见[音序](sequencing.md)）、**Mute**（**Audio**：静音的音轨或打击垫立刻没声音；**Notes**：它不再播放新的音符，正在响的会自然收尾；见[基础](basics.md)）、**Mute quantize**（开或关：片段播放时，静音和独奏会等到它的 **Q** 的下一步；见[基础](basics.md#静音和独奏)）、**Launch**（**Clip end**：你在播放时启动的片段或场景，会在正在播放的那个结束时开始，和原厂应用一样；**Next bar**：在下一小节；见[音序](sequencing.md#启动何时开始)）、**Seq + pad**（**Clips**：**SEQ** + 打击垫启动一个片段，**SEQ** + **SHIFT** + 打击垫启动一个场景；**Scenes**：正好相反；见[音序](sequencing.md)）、Double Seq 复制什么、Capture length 和网格。**Autosave** 在 Project 页面上（**SHIFT** + **B2**；见[工程和文件](projects-and-files.md#保存)） |
| **KNOBS** | 旋钮、Knob FX 和推杆的接管：Pickup、Scaled 或 Instant。**Fader lock**（开或关：除了混音台，在每个页面上推杆都控制最后一个打击垫的音量；见[混音台和效果](mixer-and-effects.md#推杆)） |
| **SCREEN** | **Language**（课程的语言：English、Français、Deutsch、Italiano、Español、Polski、Chinese、Japanese、Korean、Nederlands、Russian、Ukrainian 或 Portugues；见[语言](#语言)）、**Language at start**（每次启动时的语言卡片，开或关）、**Last project**（**Ask at start** 或 **Open at start**；见[启动时的上次工程](basics.md#启动时的上次工程)）、**Palette** 和 **Font**（见下文）、**Brightness**（20 到 100 %）、**Screensaver**（Off、1、2、5、10 或 30 分钟；见下文）、**Screensaver art**（Logo 或 Cover）、**Expansions**（浏览器里扩展包的顺序：Track type、Name 或 Maker）、位置条在顶部还是底部、**Plug-in screens**（插件自己的屏幕和页面文件的图片，开或关）、Screen mirror（开或关）、它的分辨率和帧率：让屏幕成为电脑的 USB 摄像头 |
| **AUDIO** | 采样率（44.1、48 或 96 kHz；MPC 固件 1.4 上只有 44.1 kHz）和音频缓冲区（256 到 1024 帧）。更长的缓冲区，在繁忙的工程里噼啪声更少。更短的缓冲区，响应更快。**USB volume**：电脑通过 USB-C 从 MPC 录到的内容（输入 1 和 2）。**Full**（默认）无论 **MAIN VOLUME** 设在哪里，都以满电平发送混音；**Knob** 跟着 **MAIN VOLUME**，和插孔一样。**USB out**：电脑在混音之后，在输入 3 到 18 上录到的内容。**Tracks**（默认）：音轨 1 到 16，每条一个单声道输入。**Submixes**：子混音 1 到 8，立体声（3 和 4 是子混音 1，直到 17 和 18 是子混音 8），每个都是它进入总输出时的样子。更改它时，电脑保持连接。**USB-C in**：**Direct**（默认）把电脑发来的声音，在它到达之后大约 3 ms，直接送到插孔，不管 Perfect'OS 本来会在哪里播放它（MIDI 音轨在 USB 上、**MONITOR** 开着时的 **AUDIO** 输入、Input Config 的监听、音频音轨的输入、一段循环），用它在那里会有的音量和声像，但不带效果；**Tracks** 让它经过这些地方，带着它们的效果，晚大约 8 ms。**Direct level**：在此基础上 −24 到 +6 dB（0 dB：和 **Tracks** 一样响），然后是 **MAIN VOLUME**。打开或关闭它、静音和音量旋钮，会在几毫秒内淡入淡出。在这些行下面：**DSP**，音频的处理器负载，音频中断用琥珀色显示；还有 **PDC**，当插件需要时，插件延迟补偿让声音推迟了多久。 |
| **SAMPLING** | **Recall length**（25 秒、1、2 或 4 分钟：Audio Recall 能往回找多远；见[鼓组和采样](kits-and-sampling.md#audio-recall-和-resample)）、Audio Recall 的其他设置、Free 录音什么时候自己结束，以及算作静音的电平（**Silence below**） |
| **MIDI** | MIDI Config（见 [MIDI 和同步](midi-and-sync.md)） |
| **SYSTEM** | MPC 的状况：处理器负载、音频中断、卡空间、插件负载。**USB HOST**：Minus/Plus 让 USB-C 端口成为 USB 主机，用于 MIDI 控制器和其他 USB 设备（端口不供电：请用有源集线器，或自带电源的设备）。端口在你最后一次按键一秒后切换，并且至少在上一次切换两秒之后。它开着时，USB 音频、MIDI 和到电脑的文件访问都是关闭的。每次启动时它都是 Off。一个既是音频又是 MIDI 的设备（比如 M-VAVE FM-1）两边都能用：它的 MIDI 是 MIDI Config 里的一个 **USB** 端口，Input Config 的 **USB** 来源按设备的名字录它的音频。**DEVICES**：第一个设备的名字，以及还有多少个；**Push** 打开 **USB DEVICE**：音频设备的输入和输出电平表、**K1 OUT TO**（主混音送到 **Jacks**、设备，或 **Both**）、**K2 OUT LEVEL**（−24 到 +6 dB，在 **MAIN VOLUME** 之后）和 **K3 IN GAIN**（它发来的声音上的 −24 到 +24 dB）。**Minus**/**Plus** 步进最后转动的那张卡片；有两个或更多设备时，转轮选另一个设备。卡片按设备名字分别保存。**NETWORK**：USB 以太网适配器或 iPhone 给的地址，或者它在等什么（**No adapter**、**No cable**、**Tap Trust on the iPhone**、**Turn on Personal Hotspot** 或 **Connecting**）；**Push** 打开 **NETWORK**，显示网页的地址和它的 **PIN**，**B3 NEW PIN** 换一个新的并让所有浏览器退出登录（见 [USB 以太网适配器](projects-and-files.md#usb-以太网适配器)和 [iPhone 的网络](projects-and-files.md#iphone-的网络)）。**FILE SHARING**：**Minus**/**Plus** 打开或关闭，把卡作为网络驱动器提供给 USB-C 上的电脑（见[工程和文件](projects-and-files.md#文件共享)）。**RESET**：**Push**，然后 **B3** 把每个设置重置为出厂值，**B1** 保留它们。工程、你加星标的声音，以及 Basic 或 Full 会保留。**B3** 显示版本、网站 **perfectos.cparfait.ovh**、Perfect'OS 基于什么（Kerem Kilic、Ellic Studio 的 Melodee）和构建于什么，以及它的许可（AGPL-3.0）。 |

![PADS 上的 SLICE FADE](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM：USB HOST 和 DEVICES](../../images/screens/about.png)

![USB DEVICE：FM-1 的电平表和卡片](../../images/screens/usbdevice.png)

设置对每个工程都一样。改变采样率时，在音频重新启动的大约一秒里，播放会停下来。

Perfect'OS 把设置保存在卡上的 `PerfectOS/settings` 里。在 Settings 之外做的这些选择，也保存在那里：

- **Full Level**（**SHIFT** + **Pad 1**）、**Count-In**（**SHIFT** + **Pad 4**）和 **Rec Quantize**（**SHIFT** + **Pad 10**）
- 节拍器的开关和它的音量
- Input Config
- 你加星标的声音
- 采样浏览器里的 **PREVIEW**，开或关，以及它的音量（推杆）
- 一个采样的分轨上的 **BEST**（**B2**）
- Chop 的 **TO PADS** 怎么播放切片：**POLY**、**MONO**、**THRU** 或 **KIT**
- 最后选的 Chop 类型（Chop 上的 **K3**）
- 你在 LEARN 上学完的课程

## Basic 和 Full

在第一个 Settings 页面上，**K1**（**FEATURES**）在 **Basic** 和 **Full** 之间切换。全新安装的 Perfect'OS 从 **Basic** 开始，更简单，便于上手；想要每个页面时，再切到 Full。更早的安装会保留它的设置。

**Full** 显示每个页面。**Basic** 显示原厂应用的页面，再加上音轨、插件、混音台和 Song。切换不会删除或改变任何东西：工程里有的东西会继续播放，Full 会再次显示它。

| 区域 | Basic 省去的 |
| --- | --- |
| MENU 的 **GO** | **MOTION** 和 **LOOPER**。其他去处保留它们的打击垫。 |
| MENU 的 **HERE** | **LOOPER**、**FREEZE** 和 **FOLLOW TO ALL** |
| **SEQ** | **B3**（**MOTION**、**MOD**、**MACRO**），除非片段里有 Motion。后续动作和 **VARY**。 |
| 混音台 | **EQ**、**COMP**、**FX** 和子混音。**SENDS** 保留发送 A，**SHIFT** + **K1** 保留声像，推杆保留音量。 |
| 鼓组打击垫的 **SAMPLE** 页面 | **LAYERS**、**COLOUR**、**FOLLOW**、**CLOUD**、**SENDS** 和鼓组滤波器（在 **FILTER** 上按 **SHIFT**）。原厂应用的七个页面保留：Trim、Tune、Amp Env、Play、Mix、Filter、Filt Env、打击垫的 **FX** 和鼓组的 **MIDI FX**。 |
| **LOOP** | Looper：按住 **LOOP** 和 **LOOP** + **16 LEVELS**。轻点 **LOOP** 仍然循环最后一个打击垫。 |

这些在 Basic 里仍然能用它们自己的按键：每种音轨类型、Step Edit 的 **TRIG** 和 **EUCLID** 卡片、冻结（插件音轨上按 **SAMPLE RECORD**，再按 **B3**）、自动采样器、采样的分轨（**TRIM** 上的 **SHIFT** + **B3**）、Song 上的分轨和 MPC 导出、总线的效果链。

## 语言

在 **SCREEN** 里，**Language** 设定课程的语言：**English**（默认）、**Français**、**Deutsch**、**Italiano**、**Español**、**Polski**、**Chinese**、**Japanese**、**Korean**、**Nederlands**、**Russian**、**Ukrainian** 或 **Portugues**。课程的声音、LEARN 上的课程标题和页面的帮助（**HELP**）都跟着它走。屏幕的其余部分保持英语。在这一行上按下转轮，或转动 **K1**，来改变它。

Perfect'OS 第一次启动时会问它，LEARN 上的 **B2** 也能改它（见[课程语言](basics.md#课程语言)）。

**Language at start**（默认 **On**）在每次启动时显示语言卡片和它们的国旗。在这些卡片上按 **B2**（**AT START**）会把它设为 **Off**；想再看到它们，在这里把它设回 **On**。

## 使用日志

在第一个 Settings 页面上，**K2**（**USAGE LOG**）打开或关闭使用日志。在你打开之前，它是关的。

打开后，Perfect'OS 会把你的操作写进卡上 `PerfectOS/Usage` 里的一个文件：你打开的页面、在某个页面上没起作用的按键和转动、撤销、MENU 的选择和课程步骤。它不会写入工程、采样、插件或文件的名字。每次 Perfect'OS 启动，就开始一个新文件。把这些文件发给开发者，就能说明 Perfect'OS 哪里难用。源码里的 `tools/usage_report.py` 会列出它们里面有什么。

## 屏保

设置了 **Screensaver** 之后，控件静置了那么久，Perfect'OS 的标志就会在屏幕上弹来弹去。它每碰到一条边就换一种颜色，屏幕会调暗到倒数第二低的亮度档。音序器在播放、采样录音待命或正在录音，或者正在渲染时，它不会启动。任何按键、旋钮、打击垫或 MIDI 音符都会把页面带回来，并且同时做它自己的事。默认是关的。

**Screensaver art** 设定弹来弹去的是什么：**Logo**，或者 **Cover**，也就是所选音轨的鼓组或 keygroup 的封面（见[扩展包和封面](kits-and-sampling.md#扩展包和封面)）。没有封面的音轨显示标志。

## 配色和字体

在 **SCREEN** 里，在 **Palette** 或 **Font** 上按 **Push**，把选项显示成卡片。转动 **Data** 转轮（或按 **−**/**+**）在它们之间移动。整个屏幕会随之改变，所以你能在页面上看到每一个。按 **Push** 或 **B3 KEEP** 保留它，或按 **B1 BACK** 回到你原来的那个。

配色：NIGHT（默认）、DAY、CONTRAST、SUNSET、OCEAN、NEON、CANDY、LO-FI 和 LCD。LCD 看起来像老式采样器的背光 LCD：灰绿色屏幕上的深色字，没有颜色，始终使用 Melodee Pixel 字体。每条音轨在每种配色里都保持自己的颜色系列，所以 1 号音轨始终是珊瑚色；在 DAY 和 CANDY 上，颜色更深，这样在浅色屏幕上看得清。打击垫保留它们自己的颜色。

字体：Rubik（默认）、Inter Tight、Atkinson、Space Grotesk、IBM Plex 和 Manrope，还有两种像素字体：Melodee Pixel 和 VT323。Melodee Pixel 只按它的网格的整数倍大小绘制，所以边缘保持清晰。

![配色卡片](../../images/screens/settingspalette.png)

## Screen Mirror

最简单的方法，在每种固件上都行：在电脑的浏览器里打开 **http://perfectos.local**。**设备** 标签页的顶部，会实时显示 MPC 的屏幕。MPC 上什么都不用设。

在 **SCREEN** 里，打开 **Screen mirror** 后，通过 USB-C 连接的电脑可以显示 MPC 的屏幕。在固件 1.3.0.12 上，MPC 是一个 USB 摄像头。在固件 1.4 上，它改为通过 USB-C 网络发送屏幕：见[通过网络](#通过网络固件-14)。

### 作为摄像头（固件 1.3.0.12）

通过 USB-C 连接的电脑，会把 MPC 看作一个名为 **MPC Sample** 的摄像头。在任何摄像头应用（QuickTime Player、OBS、视频通话）里选它，就能显示屏幕。Mac、Windows 和 Linux 电脑，以及带 USB-C 的 iPad 都支持；iPhone 不支持 USB 摄像头。

**Resolution** 设定电脑得到的画面大小，**Frame rate** 设定每秒多少帧（30 或 60）。每种大小都是把屏幕放大整数倍，所以它的像素保持清晰的方块：

| 分辨率 | 倍数 | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | 未压缩 | 未压缩 |
| 640 x 480 | 2 | 未压缩 | JPEG |
| 1280 x 720 | 3，两侧有黑边 | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

未压缩的画面精确到每个像素；在 USB 无法承载未压缩画面的地方，会用 JPEG。画面均匀地发出，比 MPC 的屏幕晚大约两帧。如果画面在某个应用里显得发软，选一个更大的尺寸：这样应用拉伸得更少。

打开时，在这些行下面：**READY**（电脑拿到了摄像头）、**LIVE**（有应用正在显示它）、**CARD MOUNTED**（卡挂载在电脑上时，摄像头会暂停，之后再回来）。你打开或关闭它，或改变分辨率时，USB 音频、MIDI 和网络会断开大约一秒。

当有应用正在显示画面时，MPC 绝不会拔掉摄像头。这时关闭它，或改变分辨率或帧率，都会等着，行下面显示 **IN USE**，直到你在那个应用里关掉摄像头。SD 卡访问会显示 **CAMERA IN USE**，并且不会启动；新的采样率要等摄像头关闭之后才会传到电脑。如果 Perfect'OS 在有应用显示摄像头时重启，画面会停一会儿，然后继续。

![SCREEN 里的 Screen Mirror](../../images/screens/settingsmirror.png)

### 通过网络（固件 1.4）

固件 1.4 不允许应用加载摄像头的内核驱动，所以 MPC 改为通过 USB-C 网络，把屏幕作为视频流发送：

- 在电脑的浏览器里，打开 **perfectos.local/mirror**。屏幕充满窗口，像素保持清晰。角落里有 OBS 的步骤和流的地址：点一下它就能复制。鼠标静止一会儿后，角落会隐藏；移动鼠标，它又回来。
- 在 OBS 里，添加一个 **Media Source**，关闭 **Local File**，把 `http://perfectos.local:8090/stream.mjpg` 粘贴为输入。想要清晰的像素，右键点击这个来源，选择 **Scale Filtering** > **Point**。VLC 用同样的地址打开（**File** > **Open Network**）。

用 [USB 以太网适配器](projects-and-files.md#usb-以太网适配器)或 [iPhone 的网络](projects-and-files.md#iphone-的网络)时，在已经输过 PIN 的浏览器里打开 **perfectos.local/mirror**。OBS 和 VLC 没法输入 PIN，所以它们需要 USB-C 线。

只接受摄像头的应用，比如 QuickTime Player 或视频通话，看不到它。OBS 的 **Virtual Camera** 可以把它转给它们。

**Resolution** 和 **Frame rate** 的用法同上；每种大小都是 JPEG。画面由 MPC 自己制作，只在有浏览器或应用在显示它、并且屏幕有变化时才制作。在这些行下面：**READY**（没人在看）或 **LIVE**（有浏览器或应用在显示它），右边是地址。你打开或关闭它，或改变分辨率时，什么都不会重新连接：USB 音频和 MIDI 继续工作。

---

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [退出和故障排除](exit-and-troubleshooting.md)
