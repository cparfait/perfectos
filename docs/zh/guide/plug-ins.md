# 插件

Previous: [鼓组和采样](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [乐器音轨和 MIDI 音轨](instrument-and-midi-tracks.md)

Perfect'OS 可以运行 VST3、LV2、CLAP 和 VST2 的插件，包括乐器和效果器。CLAP 和 64 位 VST2 插件还可以当作 [MIDI FX](#midi-fx-插件)。

## 能运行什么

把插件放在卡上的 `PerfectOS/Plugins` 里（最上层的 `PerfectOS` 文件夹里的 `Plugins` 文件夹），放在任何子文件夹里都可以。早期的版本读的是卡最上层的 `Plugins` 文件夹：请把里面的东西移到 `PerfectOS/Plugins`。用早期版本保存的工程，会在那里找到它们的插件。

插件选择器在 `PerfectOS/Plugins` 上打开（顶部显示 **PLUGINS**），之后会停在你离开时的文件夹和行上。按 **B1**（**BACK**）可以回到上一层文件夹，一直到卡的最上层，这样就能加载放在卡上其他任何位置的插件。在卡的最上层，顶部显示 **CARD**，**B1** 显示 **CANCEL**。

Perfect'OS 加载为 MPC 的 ARM 处理器编译的插件：

- 带有 `Contents/aarch64-linux/` 版本的 VST3 包。
- 为 64 位 ARM Linux (aarch64) 编译的 LV2 包（`.lv2` 文件夹）。
- 为 64 位 ARM Linux (aarch64) 编译的 CLAP 插件（`.clap` 文件）。Surge XT 需要它的数据文件夹：把 `SurgeXTData`（同一版本的 Surge XT 源码里的 `resources/data` 文件夹）放在 `Surge XT.clap` 旁边。没有它，Surge XT 就没有预设和波表。
- MPC 插件文件夹，名字是 `Maker - VST - Name`：可以是 `-mpc-sdk.zip` 的文件夹（Akai 的插件格式，带 `plugin.json`），也可以是 [Open MPC](https://open-mpc.github.io) 文件夹（一个 VST2 `.so`，带 `plugin-meta.xml`）。文件夹里有 64 位版本时，Perfect'OS 打开 64 位版本，否则打开 32 位版本。插件的数据（采样、皮肤、预设）从卡上读取。放在卡最上层 `VST2 Plugins` 里的插件，也就是 MPC Sample 1.4 读取它们的地方，同样能加载：按 **B1**（**BACK**）回到卡的最上层，打开 `VST2 Plugins`。
- 64 位 ARM (aarch64) 或 32 位 ARM (armv7) 的 VST2 `.so` 文件。32 位插件在单独的桥接进程里运行。如果其中一个崩溃了，只有桥接进程会停止。

大多数商业插件没有 Linux ARM 版本。选择器会把不能运行的插件显示成暗色，并说明原因。

Perfect'OS 自带插件常常需要的库，放在它们自己的文件旁边：libsndfile、libsamplerate 和 FFTW。需要其他库的插件，在打开时会显示 **MISSING LIBRARY**。

Melodee 合成器是 Open MPC 插件：

| 插件 | 声音 |
| --- | --- |
| **Melodee Poly** | 两个振荡器，带同步和噪音，四极梯形滤波器，两个包络，LFO，复音调制，滑音，齐奏，漂移。八个声部。 |
| **Melodee PD** | 相位失真，八种波形，两条线路，DCW 和 DCA 包络。八个声部。 |
| **Melodee Chip** | 芯片音色，带环形调制和同步，脉宽 LFO，压碎和一个多模式滤波器。六个声部。 |

每一个都有原厂预设、打击垫压力和自己的调制矩阵。它们都可以免费下载：[Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest)、[Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest) 和 [Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest)。从每个发布版本里下载 `-mpc-sample.zip`，复制到 `PerfectOS/Plugins`。下一次打开插件选择器时，Perfect'OS 会把它解压，删除 zip，并列出插件文件夹（例如 `Ellic Studio - VST - Melodee Poly`）。解压不了的 zip 会留在原处，显示成暗色，并带有 **Won't unzip**（卡上没有地方放它时是 **Card full**）。卡上其他文件夹里的 zip 保持原样。其他的 MPC 插件发布版本，安装方法也一样：把它们的 `-mpc-sdk.zip` 复制到 `PerfectOS/Plugins`。

不用拿出卡来安装插件：用 USB-C 把 MPC 连到电脑，在 Perfect'OS 运行时打开 **http://perfectos.local**（或 **http://192.168.155.1**）。在 **设备**里，把 `-mpc-sample.zip` 拖到 **Plug-ins** 上，按 **安装**。Perfect'OS 把它解压到 `PerfectOS/Plugins`，顶部显示 **Plug-in installed**。已经打开的插件选择器会马上列出它。要删除一个，按 **已安装**下它那一行的删除按钮。同一页也用来更新 Perfect'OS：把发布的 zip 拖到 **更新**上，按 **发送**，再在 MPC 上按 **INSTALL**。它的 **入门** 和 **手册**标签页里有这本指南。

音轨正在使用的插件有了新版本时，会自动接管。把它复制到卡上，覆盖旧文件（从这一页、通过卡访问，或者用其他任何办法都行），复制结束片刻之后，Perfect'OS 会重新打开它，声音保持原样。顶部显示插件的名字和 **RELOADED**。插件打开期间，这条音轨没有声音。Perfect'OS 只看插件自己的文件（包里的库），不看它旁边的文件夹：改了那些之后，要用 **SAMPLE SELECT** 重新选择这个插件。

## 插件乐器

1. 用 **PAD BANK** + 打击垫选中一条空音轨。Stage 会显示音轨类型。新工程会在 1 号音轨上打开，并显示音轨类型。
2. 转动转轮到 **Plugin**，按下它。插件选择器打开。
3. 转动转轮选一个插件，按下加载它。

![插件选择器](../../images/screens/plugins.png)

选择器给每个插件标上它的格式（VST3、LV2、CLAP、VST2、ARMV7），乐器显示一个键盘，效果器显示一排滑块。已加载的插件上有一个勾。包含许多插件的包显示成一行，带一个数字；按下就能打开。**K1** 在列表里跳着移动。

**ERASE** 从卡上删除光标所在的插件或文件夹。Perfect'OS 会先问（**B3 DELETE**、**B1 CANCEL**），撤销也找不回来。打开的工程正在使用的插件不会被删除。要连同数据一起删除一个插件（Surge XT 和它的音色），请删除它的文件夹。在 MIDI FX 列表里，带图钉的行上按 **ERASE**，只是把这个插件从列表里拿掉（见 [MIDI FX 插件](#midi-fx-插件)）。

行上的 **Stopped Perfect'OS**：选择器查看那个插件时，Perfect'OS 停止了。选择器不会自己再去打开它。按下仍然可以加载它。如果它能打开，这一行就恢复原样。

![打开后的一个插件包](../../images/screens/pluginsbundle.png)

要更换音轨的插件，在这条音轨上按 **SAMPLE SELECT**。

在 Stage 的 **PRESETS** 页上，每个插件的 **K1**–**K3** 都是 **FILTER**、**ECHO** 和 **SPACE**（见[插件音轨上的 Stage](instrument-and-midi-tracks.md#插件音轨上的-stage)）。

**EDIT**：选好插件后，Stage 在 **EDIT** 上打开，它是 **B1** 下的最后一页。自己绘制屏幕的插件，会把它显示在 **PANEL** 上，也就是 **B1** 下的第一页，插件一打开，Stage 就移到那里（见[插件自己的屏幕](#插件自己的屏幕)）。

![EDIT：插件的参数](../../images/screens/pluginedit.png)

- 这一页把插件的参数三个一行地显示出来，每个在它的电位器上方：**K1**、**K2**、**K3**。电位器正在控制的那一行会升起来，用它们的颜色显示。还没有到达参数值的电位器显示为淡色，并带一个白点，表示电位器在哪里。
- 插件的参数分成几页，页名在左上角；右边的小点显示打开的是哪一页。这些页是插件自己的（Open MPC 插件的皮肤标签页、CLAP 插件的页面），然后是它的参数分组。
- 转动转轮移到下一行三个参数。按 **−** / **+** 去前一页或后一页。
- 有包络（起音、衰减、延音、释放）或滤波器（截止和共振）的页面，会把它画在这一行上方。
- 页面文件用手动方式设置页面：哪些参数、它们的顺序、更短的名字和一张图。把它放在卡上的 `PerfectOS/Plugin Pages/` 里；有些插件自带，Perfect'OS 里有一个给 Neural Amp Modeler 用的。格式见[插件页面文件](../../PLUGIN_PAGES.md)。
- 页面文件可以带一个皮肤：制作者自己为这一页做的图，它的旋钮和滑块随数值转动。在 **K1**–**K3** 转动的控制上，白点显示电位器的位置，直到它到达这个值。Settings > SCREEN > **Plug-in screens** 会为每个插件关掉皮肤和插件自己的屏幕。
- **SHIFT** + 转轮，让最后转过的参数在它自己的数值里走一步。
- **ERASE** + 电位器，把它的参数设回插件的默认值。
- 在 **PRESETS**、**PANEL** 或 **EDIT** 上按住 **SHIFT**，就是插件自己的按键。**SHIFT** + **B1**（**PLUG-INS**）打开选择器，和 **SAMPLE SELECT** 一样。**SHIFT** + **B2**（**PRESETS**）在插件有预设时，打开它的预设。在选择器里选另一个插件，会马上替换正在用的那个，不论是在音轨上还是在效果槽里。**SHIFT** + **−**（撤销）把旧的连同它的设置一起带回来。
- 每个插件都听得到 Perfect'OS 的播放和停止、速度，以及在歌曲里的位置，所以它自己的音序器只在 Perfect'OS 播放时才播放。**SHIFT** + **B3**（**TRANSPORT**）设置插件是否听得到播放和停止。它的灯默认是亮的。对于有自己的音序器或琶音器的插件，把它关掉，这样只有音轨的音符才会弹它。它仍然跟着速度走。

**预设**：转动转轮选一个预设，按下加载它。这一页保持打开，所以你可以依次弹每一个预设。**K1**–**K3** 仍然设置 **EDIT** 上显示的那三个参数。**B1** 返回。在 Stage 的 **PRESETS** 页上按下转轮，或者按 **SHIFT** + **B2**，都会打开同一个列表。每次加载预设都是一步撤销：插件重新打开后，**SHIFT** + **−**（撤销）会带回它之前的声音，包括手动做的修改。

![插件预设](../../images/screens/pluginpresets.png)

把预设放在文件夹里的插件（大多数 CLAP 插件），会先列出文件夹，每个文件夹带着里面的预设数量。按下打开一个文件夹；**B1** 退出来。已加载的预设和它所在的文件夹上有一个勾。列表在最后选择的预设所在的文件夹里打开。

![文件夹里的预设](../../images/screens/pluginpresetfolders.png)

LV2 插件也会列出它们的预设。MPC 插件文件夹自己的预设文件（它的 `Presets` 文件夹里的 `.xpl` 文件），列在插件的程序之后，放在 **Presets** 文件夹里；插件自己没有程序时，就放在最上面。和插件的某个程序同名的预设文件不会列两次。CLAP 插件的预设和 MPC 插件的预设文件，在它加载后片刻才会显示；在那之前，页面显示 **LOOKING**。第一次时，Perfect'OS 会读取每一个预设文件，对有几千个预设的插件来说要花一阵子。它把读到的内容保存在 `PerfectOS/Plugin Data/.cache` 里，之后只读新的或改过的文件。

工程会保存每个插件的状态，所以加载工程时，预设和修改都会回来。

## 鼓机插件

给声部命名的鼓机插件（例如 Open MPC 的鼓机），会把它音轨的打击垫设为 **Drums**：库 A 的 1 号打击垫弹音符 36，这是 MPC 和大多数 DAW 的鼓架布局。每个打击垫显示它弹的声部。对于其他任何鼓插件，在 **Keys** 上把 **K3** 设为 Drums。

![Drums 布局的 Keys](../../images/screens/keysdrums.png)

## 插件效果

在效果链上（见[效果链](mixer-and-effects.md#效果链)），打开效果选择器，选最后一个类别 **Plug-ins**。音轨、子混音、总线、输入、总输出和循环的链都可以放插件。

![音轨链上的插件效果](../../images/screens/rackplugin.png)

在插件效果的槽上按下转轮，打开它的菜单。有预设时，**PRESETS** 打开它的预设。**TRANSPORT** 的作用和插件音轨 Stage 上的 **SHIFT** + **B3** 一样。鼓组打击垫自己的链和 Knob FX 不能放插件。

自己绘制屏幕的插件效果，会改在槽的下方绘制（见[插件自己的屏幕](#插件自己的屏幕)）。

![插件效果的菜单](../../images/screens/rackpluginsheet.png)

## MIDI FX 插件

插件可以成为音轨的 [MIDI FX](instrument-and-midi-tracks.md#midi-fx) 之一。它接收音轨的音符，并把要播放的音符发送出去。它可以改变这些音符，往里添加，或者弹它自己的音符。

1. 在鼓组、插件音轨、键组音轨或 MIDI 音轨的 Stage 上，按 **B2**，直到出现 **MIDI FX**。
2. 在 **+** 上按下转轮。
3. 转动转轮到 **Plug-ins**，按下。MIDI FX 列表打开。
4. 转动转轮选一个插件，按下加载它。**B1**（**CANCEL**）关闭列表。

![MIDI FX 列表](../../images/screens/pluginsmidifx.png)

列表里是 `PerfectOS/Plugins` 里声明自己是 MIDI FX 的插件。第一次时，Perfect'OS 会打开卡上的插件来找它们，大约要 5 秒钟。各行会在找到时陆续出现。之后它只打开新的和改过的插件。

最后一行 **ALL PLUG-INS** 打开 `Plugins` 文件夹，用来找不在列表里的 MIDI FX。你在那里选的插件会加到列表里，带一个图钉。在带图钉的行上按 **ERASE**，把插件从列表里拿掉。文件仍然留在卡上。在没有图钉的行上按 **ERASE**，会从卡上删除这个插件，并且先问一下。工程正在使用的插件不会被删除，包里好几个插件中的一个也不会。

CLAP 和 64 位 VST2 插件可以当作 MIDI FX。VST3、LV2 和 32 位 VST2 插件暂时不行。**ALL PLUG-INS** 把它们显示成暗色。

![槽下方的 MIDI FX 插件自己的屏幕](../../images/screens/stagemidifxplugin.png)

自己绘制屏幕的插件，把它画在槽的下方。其他的则一次三个地显示它们的参数。转动转轮看下面三个。

| 控制 | 作用 |
| --- | --- |
| **K1**–**K3** | 屏幕上的三个参数 |
| **SHIFT** + **K1**–**K3** | 插件的第二组数值，如果它的屏幕有的话；否则还是这三个 |
| 按下转轮 | 插件的完整页面。按 **B2** 关闭。 |
| **SHIFT** + 按下转轮 | 菜单：**CHANGE**、**PRESETS**（插件有预设时）、**BYPASS**、**TRANSPORT**、**MOVE LEFT**、**MOVE RIGHT**、**REMOVE** |
| 轻按 **MUTE** | 插件关或开 |
| 轻按 **ERASE** | 把插件从链里删除 |

在它的完整页面上，转轮、按下转轮和 **−** / **+** 都归插件所有。页面还可以接收 **MUTE** 和 **ERASE** 的轻按，并点亮打击垫（鼓组的打击垫保留它们自己的灯）。打击垫仍然弹奏这条音轨。没有自己屏幕的插件，会在那里显示它的参数页，按下转轮就关闭这一页。

**TRANSPORT** 设置插件是否听得到播放和停止，和插件音轨上的 **SHIFT** + **B3** 一样。

- 插件可以弹它自己的音符，Perfect'OS 停止时也一样。停止会结束正在响的音符；不跟随停止的插件，在停止之后还可以开始新的音符。**BYPASS**、**REMOVE** 或者把音轨静音，都能让它们安静下来。
- 在鼓组上，插件弹打击垫（见[鼓组上的 MIDI FX](instrument-and-midi-tracks.md#鼓组上的-midi-fx)）。
- 在设有 − **DELAY** 的 MIDI 音轨上，插件自己的音符发出去的时候，可能没有片段的音符那么早。
- 不发送任何音符的插件，会让音轨没有声音。从 **ALL PLUG-INS** 里选了乐器或音频效果器，就会这样。
- 不在卡上的插件，或者打不开的插件，会让音符原样通过。工程会保留它的设置。
- MIDI FX 插件按 Perfect'OS 的采样率运行。自己按 44.1 kHz 计时的 MPC 插件，在 48 或 96 kHz 下会跑得太快。把 Settings > AUDIO > **Sample rate** 设为 44.1 kHz。

给插件制作者：Sample Plugin SDK 里的 [MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md) 有三个例子：Octaver、Pulse 和 Drum Euclid，最后一个弹的是鼓组。

## Perfect'OS 自带的插件

第一次带着卡启动时，Perfect'OS 把这些免费插件放进 `PerfectOS/Plugins`。不用下载任何东西。

| 插件 | 用来做什么 |
| --- | --- |
| **SLIP**（乐器） | 用推杆搓碟一个采样。 |
| **Orbit**（乐器） | 一个打击垫弹一整个和弦：100 种风格、琶音、扫弦。不需要采样。 |
| **Melodee Poly**（乐器） | 模拟风格的合成器，用于贝斯和铺底，带预设。 |
| **Melodee PD**（乐器） | 相位失真合成器：贝斯、电钢琴、弦乐。 |
| **Melodee Chip**（乐器） | 游戏机的声音。 |
| **hdslave MoonBass**（乐器） | 贝斯合成器。 |
| **hdslave TB-MPC-3-P-0**（乐器） | 自己写出来的酸性贝斯线，在文件夹 `hdslave TB-303` 里。 |
| **Rhythm Slicer**（效果器） | 把持续的声音或循环切成节奏：**Speed**、**Cutoff**、**Space**。 |
| **Loopsy**（效果器） | 最多八层的循环器，带撤销和磁带老化。 |
| **Neural Amp Modeler**（效果器） | 吉他音箱采样（见 [Neural Amp Modeler](#neural-amp-modeler)）。 |
| **HS Effects**（效果器） | 饱和器、通道条、总线压缩器等等（见 [HS Effects](#hs-effects)）。 |

- 你删掉的插件文件夹不会回来，你事先放在那里的也不会被替换。Perfect'OS 的更新会带来较新的版本。
- 每个插件自己的许可和手册在它的文件夹里。它们是制作者的作品：Perfect'OS 不是他们做的，也没有得到他们的认可。

用 **SLIP** 搓碟：

1. 在插件音轨上加载 **SLIP**。它一开始是空的。
2. 弹一个打击垫，按下转轮，选一个 WAV 文件，再按一次，把它加载到这个打击垫上。
   在浏览器里，停在一个 WAV 上，它就会播放。
3. 按 **SHIFT** + 9 号打击垫，转动转轮到 **Mod Wheel**：推子会一直记住它（按 **B2** 会放开）。推子关着时，按 **B3** 打开。再按 **SHIFT** + 9 号打击垫关闭页面。
4. 按住打击垫，移动推杆。

Perfect'OS 还会把 **GeneralUser GS** 放进 `PerfectOS/Samples/Instruments`，这是 S. Christian Collins 做的 SoundFont，含有 128 种 General MIDI 乐器和鼓组。在浏览器里把它当作文件夹打开，在键组音轨上加载一个预设。

## HS Effects

**HS Effects** 是 Henry Skillz 的 HenrySkillz D.S.B (Drums. Sample. Bass.) 的录音室效果器，采用 MIT 许可。它们包括 HS Saturator、HS Channel Strip、HS Bus Compressor、HS Pump、HS Heat、HS Para EQ、HS Crush、HS Bass Focus 和 HS Tube Strip。

启动时，Perfect'OS 会把 `HS Effects.clap` 复制到卡上的 `PerfectOS/Plugins`，如果那里还没有，或者那里的副本大小不一样（是旧的）。你可以在其他插件效果旁边找到这些效果：在效果链上，效果选择器的 **Plug-ins** 类别里。

Perfect'OS 不是 Henry Skillz 做的，也没有得到他的认可。HS Effects 的来源见源码里的 `THIRD_PARTY.md`。

## 插件自己的屏幕

有些插件在 MPC Sample 上绘制自己的页面。Perfect'OS 保留 **B1**–**B3**，也不会在插件的旋钮上画任何东西：插件会显示电位器在哪里，直到它到达这个值。**K1**–**K3** 转动它所指定的三个参数。Knob FX 打开时，在它的完整页面上，**K1**–**K3** 仍然是插件的，离开之后又变回 Knob FX 的。

- **在插件音轨上**：在 Stage 上，**B1** 依次是 **PANEL**（它自己的页面）、**PRESETS**、**EDIT**（Perfect'OS 的参数页）。**PANEL** 排在最前面：你选择插件时，以及你回到这条音轨时，音轨都会在插件自己的页面上打开，预设等等都在里面。在它的页面上，转轮、按下转轮和 **−** / **+** 都归插件所有。有自己列表的页面（插件里的一条效果链），还可以接收 **MUTE** 和 **ERASE** 的轻按：**MUTE** 把亮着的项目关或开，**ERASE** 删除它，并且在可以这样做时，**ERASE** 亮着。和打击垫一起按住时，**MUTE** 仍然是把音轨静音。插件还可以自己点亮打击垫，例如显示哪些打击垫里有采样；Perfect'OS 自己用打击垫做的事（按住 **MUTE**、Pad FX、**SHIFT** 打击垫）仍然照常亮灯。

![PANEL：插件自己的页面](../../images/screens/stagepluginpanel.png)

- **作为效果器**：在链上，插件在槽的下方绘制一切，没有卡片。按下打开它的完整页面；**B3** 或 **SHIFT** + 按下返回。**SHIFT** + **B3**（**OPTIONS**）打开这个槽的菜单，和音轨、子混音、总线、循环或总输出上的每一个效果一样。

![插件效果自己的通道条](../../images/screens/rackpluginscreen.png)

![按下：它的完整页面](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** 关闭：每个插件都用 Perfect'OS 自己的页面。

给插件制作者：[插件屏幕](../../PLUGIN_SCREENS.md)。

### 与插件分开安装的屏幕

配套屏幕可以在不改动插件的情况下，给 VST2 插件一个自己的页面。把屏幕的 zip 当作插件来安装：在 **http://perfectos.local** 的 **Plug-ins** 上，或者复制到 `PerfectOS/Plugins/` 里。Perfect'OS 把屏幕的文件夹放进卡上的 `PerfectOS/Plugin Screens/`。同时含有插件和它的屏幕的 zip，两个都会装上。你也可以自己把文件夹复制到那里。

- 当插件自己没有屏幕时，它像插件自己的屏幕一样显示在 **PANEL** 上。
- Perfect'OS 会检查这个屏幕是不是给这个插件的，以及它用到的每个参数是否都在预期的位置。如果有一个不对，Perfect'OS 会显示它自己的页面，并在 `PerfectOS/Plugin Screens/problems.txt` 里说明原因。
- 停止工作的屏幕会被关闭：Perfect'OS 的页面带着提示回来，插件继续演奏。
- 删除屏幕的文件夹，就回到 Perfect'OS 的页面。工程从来不需要这个屏幕。

给屏幕制作者：[配套屏幕](../../PLUGIN_COMPANIONS.md)。

## Neural Amp Modeler

Perfect'OS 自己的音箱模拟，是 Dirt 类别里的 **Amp sim** 效果。对于音箱和踏板的采样，Perfect'OS 自带 [Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler) 插件。它播放 `.nam` 文件，带箱体 IR，并且不带采样文件。把它要播放的文件放在 `PerfectOS/Plugin Data/Neural Amp Modeler` 里：

- `Models`：`.nam` 采样，想放进文件夹也可以。
- `IRs`：箱体脉冲响应（`.wav`）。

插件第一次打开时，Perfect'OS 会建好这两个文件夹。之后加进去的文件，在它下次打开时显示。

把它作为插件效果加载到音轨链上。它的第一行是 **Model**、**Cab** 和 **Output**；转动 **K1** 或 **K2** 选一个文件。第二行是 **Bass**、**Middle** 和 **Treble**。**Slim** 设置 A2 采样的运行大小：0（lite）在 MPC 上大约用一个块的六分之一，full 大约是它的四倍。Perfect'OS 保持你设置的样子。比 8192 个采样更长的箱体 IR 会在那里被截断。

TONE3000 插件按它的预设或已保存的工程给出的大小来播放它的音箱采样，lite 或 full。Full 大约占用 lite 的三倍处理器，可能会有噼啪声。TONE3000 从 `PerfectOS/Plugin Data` 里的 `.config/TONE3000/Presets` 读取它的预设。

## 插件数据

插件把它们的设置和预设保存在卡上的 `PerfectOS/Plugin Data` 里，排布得像一个 Linux 的主文件夹。大多数插件在那里用一个隐藏的 `.config` 文件夹。在 Mac 上，在 Finder 里按 Cmd-Shift-. 就能显示它。

## 延迟和采样率

Perfect'OS 会补偿插件的延迟：音轨、总线和音序的 MIDI 输出都会被延后，以便和最慢的路径对齐。你弹的 MIDI 会马上发出去。Settings 的 **AUDIO** 页显示补偿（**PDC**）。Open MPC 插件按 44.1 kHz 运行。在 48 或 96 kHz 下，Perfect'OS 会转换它们的音频，所以在任何采样率下，它们的音高都是准的。作为 MIDI FX 时，它们按 Perfect'OS 自己的采样率运行（见 [MIDI FX 插件](#midi-fx-插件)）。

---

Previous: [鼓组和采样](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [乐器音轨和 MIDI 音轨](instrument-and-midi-tracks.md)
