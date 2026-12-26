# 插件

Previous: [鼓组和采样](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [乐器音轨和 MIDI 音轨](instrument-and-midi-tracks.md)

Perfect'OS 可以运行 VST3、LV2、CLAP 和 VST2 的插件，包括乐器和效果器。CLAP 和 64 位 VST2 插件还可以当作 [MIDI FX](#midi-fx-插件)。Perfect'OS 也能运行 [Schwung 模块](#schwung-模块)，也就是为 Ableton Move 做的合成器和效果。

## 能运行什么

把插件放在卡上的 `PerfectOS/Plugins` 里（最上层的 `PerfectOS` 文件夹里的 `Plugins` 文件夹），放在任何子文件夹里都可以。早期的版本读的是卡最上层的 `Plugins` 文件夹：请把里面的东西移到 `PerfectOS/Plugins`。用早期版本保存的工程，会在那里找到它们的插件。

插件选择器在 `PerfectOS/Plugins` 上打开（顶部显示 **PLUGINS**），之后会停在你离开时的文件夹和行上。乐器和效果各自记住自己的文件夹，MIDI FX 列表有自己的列表。重启之后，选择器又从最上面开始。按 **B1**（**BACK**）可以回到上一层文件夹，一直到卡的最上层，这样就能加载放在卡上其他任何位置的插件。在卡的最上层，顶部显示 **CARD**，**B1** 显示 **CANCEL**。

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

### 获取更多插件

Perfect'OS 从 Ellic Studio 的列表下载插件：Melodee 合成器、MPC Plaits、Neural Amp Modeler，以及带面板的 GreasyCratez 效果。这个列表带有签名，安装任何东西之前，Perfect'OS 都会检查签名和每个下载的文件。

它需要 MPC 里插着卡，并且能上网：通过电脑（见[共享电脑的网络](#共享电脑的网络)）、通过 [USB 以太网适配器](projects-and-files.md#usb-以太网适配器)，或者通过 [iPhone](projects-and-files.md#iphone-的网络)。

**在 MPC 上**，为乐器槽或效果槽打开插件选择器。主列表的最后是 **Get more**。在它上面按下转轮：MPC 列出适合这个槽的插件。GreasyCratez 的效果在 **GreasyCratez** 文件夹里。

![Get more，正在下载](../../images/screens/getmore.png)

- 转动转轮在列表里移动。按下它阅读插件的介绍；再按一次返回。
- **B3**（**INSTALL**）安装插件，歌曲照常播放。它那一行显示进度。
- 插件装好后，**B3** 显示 **LOAD**：它把插件加载到你打开选择器时的那个槽。
- 有另一个版本时，**B3** 显示 **UPDATE**。你加进插件文件夹的文件会保留。
- **B2**（**REMOVE**）在你确认后把插件从卡上删除。提问会说明你加的文件是保留还是一起删除。你自己复制到卡上的插件，这些文件会一起删除。如果提问说它们会保留，而你确认之前卡有了变化、使它们会被删掉，那就什么都不删除：MPC 显示 **Card changed** 或 **Not removed**。再按一次 **B2**。
- **B1**（**BACK**）返回。

**在浏览器里**，打开 **http://perfectos.local**，点 **更多插件** (Get more)，再点 **Ellic Studio**。可以搜索，或者点 **Instruments**、**Effects**、**GreasyCratez**、**Installed** 或 **Updates** 来缩小列表。**Install**、**Update** 和 **Remove** 和在 MPC 上一样，**Update all** 安装所有更新，但你自己复制到卡上的插件除外：对它们要一个个点 **Update**。在 MPC 上从插件选择器加载插件。

如果某一行显示 **Its panel is missing**，这个效果能用，但没有自己的屏幕。点 **Install again** 下载面板；在 MPC 上，在这个插件上按下转轮，按 **B3**（**INSTALL AGAIN**）。

**更新正在使用的插件。** 更新后片刻，Perfect'OS 会带着它的设置重新打开插件，顶部显示它的名字和 **RELOADED**。打开期间，用它演奏的音轨没有声音，效果则让声音原样通过。

**删除正在使用的插件。** 打开的工程会继续运行这个插件，直到它需要重新打开，比如你重新加载工程时。那时它的槽还在，显示 **NOT INSTALLED**：乐器无声，效果让声音原样通过。工程保留插件的设置。重新安装插件并重新加载工程，它就回来了。

没有网络时，列表是 MPC 上次读到的那一份，并显示它有多旧。

## 插件乐器

1. 用 **PAD BANK** + 打击垫选中一条空音轨。Stage 会显示音轨类型。新工程会在 1 号音轨上打开，并显示音轨类型。
2. 转动转轮到 **Plugin**，按下它。插件选择器打开。
3. 转动转轮选一个插件，按下加载它。

![插件选择器](../../images/screens/plugins.png)

选择器给每个插件标上它的格式（VST3、LV2、CLAP、VST2、ARMV7、SCHWUNG），乐器显示一个键盘，效果器显示一排滑块。已加载的插件上有一个勾。包含许多插件的包显示成一行，带一个数字；按下就能打开。**K1** 在列表里跳着移动。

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

插件效果里的循环、回声或混响，在歌曲停止后还会继续响。再按一次 **STOP** 让它结束。

![插件效果的菜单](../../images/screens/rackpluginsheet.png)

### 侧链

带侧链输入的插件效果，可以在那里听另一条音轨或一条总线，例如音轨 3 上的动态均衡跟着音轨 1 上的底鼓动作。

1. 打开插件效果的参数。
2. 把转轮转过最后一行，到 **SIDECHAIN** 页面。
3. 转动 **K1**，**KEY**：**Off**、音轨 1-16，或总线 A-D。

键信号的取法和带键控的 Compressor 一样：音轨取经过它的链和电平之后的声音，总线取经过它的链之后的声音。**KEY** 为 **Off** 时，侧链输入没有声音。

| 格式 | 侧链输入 |
| --- | --- |
| CLAP | 它的第二个音频输入 |
| 有四个输入的 VST2 效果，32 位的也一样 | 输入 3 和 4 |
| VST3、LV2 | 暂时没有 |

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

在它的完整页面上，转轮、按下转轮和 **−** / **+** 都归插件所有。在 Schwung 模块的完整页面上，**SHIFT** + 按下转轮也归模块：请从 MIDI FX 页面打开菜单。页面还可以接收 **MUTE** 和 **ERASE** 的轻按，并点亮打击垫（鼓组的打击垫保留它们自己的灯）。打击垫仍然弹奏这条音轨。没有自己屏幕的插件，会在那里显示它的参数页，按下转轮就关闭这一页。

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

- **作为效果器**：在链上，插件在槽的下方绘制一切，没有卡片。按下打开它的完整页面；**B3** 或 **SHIFT** + 按下返回（在 Schwung 模块的页面上只有 **B3**）。**SHIFT** + **B3**（**OPTIONS**）打开这个槽的菜单，和音轨、子混音、总线、循环或总输出上的每一个效果一样。

![插件效果自己的通道条](../../images/screens/rackpluginscreen.png)

![按下：它的完整页面](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens** 关闭：每个插件都用 Perfect'OS 自己的页面。

Schwung 模块的页面（它的菜单、列表和最多八个旋钮）用 MPC 自己的控制来操作，在 **PANEL** 上、效果的完整页面上和 MIDI FX 的页面上都一样：

| 控制 | 作用 |
| --- | --- |
| 转轮 | 下一页；在菜单或列表里是下一行 |
| 按下转轮 | 打开下面的内容：菜单、列表、页面的分区 |
| **B1** | 菜单、列表或分区打开时是 **BACK**：回上一层。在最上层，**B1** 保持它自己的作用。 |
| **K1**–**K3** | 页面上的三个旋钮。页面下方的卡片写着它们的名字；小圆标显示是哪三个：1–3、4–6、7–8。电位器要先到达当前值才能改动它。在列表里，电位器用来滚动。在文件项上，电位器打开它文件夹里的文件，停住一秒后加载当前指着的那个。 |
| **−** / **+** | 前三个或后三个，在页面上或按下打开的绘制页面上都一样；过了最后一组到下一页（第一组之前到上一页）。在菜单或列表里移动一行。 |
| **SHIFT** + 转轮、按下、**K1**–**K3** | 模块自己的 **SHIFT** 功能 |

页面要你输入名字时（搜索或预设名），会打开 Perfect'OS 的命名屏幕：**OK** 把名字交给页面，**CANCEL** 保持原样。命名屏幕装不下全部内容的文字（带重音的字母，或超过 31 个字符），会改为打开模块自己的键盘，这样文字不会被截断。保存到 My Presets 仍然用模块自己的键盘：转轮选字母，按下输入，**B1** 取消。

给插件制作者：[插件屏幕](../../PLUGIN_SCREENS.md)。

### 与插件分开安装的屏幕

配套屏幕可以在不改动插件的情况下，给 VST2 插件一个自己的页面。把屏幕的 zip 当作插件来安装：在 **http://perfectos.local** 的 **Plug-ins** 上，或者复制到 `PerfectOS/Plugins/` 里。Perfect'OS 把屏幕的文件夹放进卡上的 `PerfectOS/Plugin Screens/`。同时含有插件和它的屏幕的 zip，两个都会装上。你也可以自己把文件夹复制到那里。

- 当插件自己没有屏幕时，它像插件自己的屏幕一样显示在 **PANEL** 上。
- Perfect'OS 会检查这个屏幕是不是给这个插件的，以及它用到的每个参数是否都在预期的位置。如果有一个不对，Perfect'OS 会显示它自己的页面，并在 `PerfectOS/Plugin Screens/problems.txt` 里说明原因。
- 停止工作的屏幕会被关闭：Perfect'OS 的页面带着提示回来，插件继续演奏。
- 删除屏幕的文件夹，就回到 Perfect'OS 的页面。工程从来不需要这个屏幕。

给屏幕制作者：[配套屏幕](../../PLUGIN_COMPANIONS.md)。

## Schwung 模块

[Schwung](https://github.com/charlesvestal/schwung) 是 Ableton Move 的模块系统。它的合成器、音频效果和 MIDI 效果都能在 Perfect'OS 里运行。在 MPC 上从插件选择器里的 **Get more** 安装，或者从网页的 **Get more** 标签页安装，然后像选插件一样选它们。

### 安装模块

1. 用 USB-C 把 MPC 连到电脑，把电脑的网络共享给 MPC（见[共享电脑的网络](#共享电脑的网络)）。
2. 打开 **http://perfectos.local**，点 **更多插件** (Get more)，再点 **Schwung**。这个标签页列出 Schwung 的目录。
3. 可以搜索，或者点 **Synths**、**Audio FX**、**MIDI FX**、**Installed** 或 **Updates** 来缩小列表。
4. 点 **Install**。它需要的模块会先安装。

MPC 一次安装一个模块到卡上，标签页显示进度。期间你可以关闭页面，继续演奏：安装、更新和删除模块不会让歌曲停下。只有卡在 MPC 里时才能安装，SD card access 把卡借给电脑时不行。

- **Update** 安装模块的新版本，**Update all** 更新全部。你加进模块文件夹的文件会保留。
- **Remove** 在你确认后从卡上删除模块的文件夹，包括你加进去的文件。另一个已安装模块需要的模块会保留：先删除那一个。开着这个模块的工程会继续运行它，直到你关闭工程。再次打开时，工程保留模块的槽，没有声音，显示 **NOT INSTALLED**：重新安装模块并重新打开工程，它和它的设置就回来了。
- **Check again** 重新读取目录。没有网络时，标签页显示 MPC 上次读到的目录，并显示它有多旧。

模块需要网络来查找和安装，演奏时不需要。自己要用网络的模块，比如 Radio Garden，演奏时需要电脑的网络。

列表下方的 **Install from a file** 接收你在电脑上下载好的模块压缩包（`.tar.gz` 或 `.tgz`）：把它拖到页面上，或者点击选择。MPC 不需要联网。它需要的其他模块不会跟着来：也要安装它们。

### 在 MPC 上安装

插件选择器的 **Schwung** 文件夹最后是 **Get more**，即使还没有安装任何模块。在它上面按下转轮：MPC 列出适合你打开选择器时那个槽的 Schwung 模块。音轨的乐器位置列出合成器，效果槽列出音频效果，MIDI FX 槽列出 MIDI 效果。已安装的模块也在列表里，列表末尾是在这个槽里不能运行的，例如只能在 Move 上运行的。

- 转动转轮在列表里移动。按下它阅读模块的介绍：它做什么、谁做的、版本，以及它需要什么（你自己的文件、它自带的 Python 及其大小、要先安装的另一个模块）。转动转轮往下读；再按一次返回。
- **B3**（**INSTALL**）安装模块。它那一行显示进度（**Downloading 1.3 of 3.4 MB**，然后 **Installing**）。歌曲照常播放。期间可以安装别的：它们排队等待（**Queued**）。你也可以离开列表；顶部会一直显示 **Installing**，直到完成。
- 模块装好后，同一个键显示 **LOAD**：它把模块加载到你打开选择器时的那个槽。没有任何东西会自己加载。
- 有新版本的模块，**B3** 显示 **UPDATE**。
- **B2**（**REMOVE**）在你确认后把已安装的模块从卡上删除。另一个已安装模块需要的模块会保留：MPC 会说明是哪一个，你先删除那一个。正在使用它的工程，情况和在网页上删除后一样。
- **B1**（**BACK**）回到选择器。

只能在 Move 上运行、或在 MPC 上不能运行的模块显示成灰色，打开它时说明原因。它没有安装键。

没有网络时，列表是 MPC 上次读到的目录，并显示它有多旧。这时 **INSTALL** 会说明 MPC 怎样上网：插好 USB 线，并让电脑共享它的网络（见下面）。**TRY AGAIN** 再试一次。如果还从没读到过目录，列表显示同样的步骤。

没有卡时，**Get more** 显示 **Needs a card**：模块保存在卡上。

### 共享电脑的网络

MPC 没有 Wi-Fi：它通过用 USB-C 连着的电脑上网。共享只需打开一次。MPC 没有网络时，**Get more** 标签页会显示这些步骤。

只把网络共享给 MPC 的 USB 网络：不要同时共享给 Wi-Fi，也不要做成网桥。你共享到的网络上的每台设备都能访问 MPC。

**macOS**

1. 打开 **System Settings**，然后 **General**，然后 **Sharing**。
2. 点 **Internet Sharing** 旁边的 **i**。
3. 在 **Share your connection from** 下选你的 Mac 上网的方式，比如 Wi-Fi。
4. 在 **To devices using** 下，只打开你插上 MPC 时出现的那个 USB 网络。
5. 点 **Done**，然后打开 **Internet Sharing**。

**Windows**

1. 按 Windows+R，输入 `ncpa.cpl`，按 Enter。
2. 右键点击电脑正在用来上网的连接，比如 Wi-Fi，选 **Properties**。
3. 在 **Sharing** 标签页上，勾选 **Allow other network users to connect through this computer's Internet connection**。不要用 **Bridge Connections**。
4. 如果它要求选 **Home networking connection**，选你插上 MPC 时出现的那个 USB 网络。点 **OK**。

**Linux**

1. 打开网络设置，找到你插上 MPC 时出现的有线连接（在大多数桌面上 `nm-connection-editor` 能显示它）。
2. 在它的 **IPv4** 设置里，把方式设为 **Shared to other computers**，保存。
3. 把这个连接关掉再打开，或者拔掉线再插回去。

MPC 大约一分钟内就能连上网络。标签页上的 **Try again** 马上再试。

- 共享开始或停止时，你的电脑在这条线上的地址会改变。无论哪种情况 **http://perfectos.local** 都能打开，改变后最多等一分钟左右。Mac 共享期间，**http://192.168.155.1** 打不开。
- 你关闭共享时，Mac 在这条线上可能会没有地址。这时 Perfect'OS 会在大约半分钟内把 MPC 的 USB 网络关掉再打开一次，效果和拔线一样。如果 perfectos.local 还是打不开，见[故障排除](exit-and-troubleshooting.md#故障排除)。
- 电脑共享期间，网页只回应这台电脑。文件共享，以及打开时通过网络的 Screen Mirror，会回应你的电脑共享到的网络上的任何设备。专门伪造你电脑地址的设备，仍然可能访问到网页。

### 演奏模块

已安装的模块在插件选择器里 **PLUGINS** 最上方的 **Schwung** 文件夹中：**Synths**、**Audio FX** 和 **MIDI FX**，每一类只在装了该类模块时出现。它们的行上写着 **SCHWUNG**。

- 合成器是音轨的乐器：像任何[插件乐器](#插件乐器)一样选它。
- 音频效果放在效果链上：打开效果选择器的 **Plug-ins**，再打开 **Schwung**（见[插件效果](#插件效果)）。
- MIDI 效果放在音轨的 MIDI FX 里：MIDI FX 列表里有每一个已安装的（见 [MIDI FX 插件](#midi-fx-插件)）。在插件选择器里它是暗色的，写着 **MIDI FX only**。

模块绘制自己的页面，用 MPC 的控制来操作（见[插件自己的屏幕](#插件自己的屏幕)）。工程保存每个模块的设置。和所有插件一样，撤销和 motion 不管模块的旋钮。合成器和音频效果以 44.1 kHz 运行：在 48 或 96 kHz 时，Perfect'OS 会做转换，和处理 Open MPC 插件一样。MIDI 效果按 Perfect'OS 自己的采样率运行。

听输入的模块，比如 Belt-In 或 Smack-In，听到的是你在 Record 上选的来源（**Mic**、**Rear** 或 **USB**，左或右），带着那里设的增益（见[鼓组和采样](kits-and-sampling.md)）。只有 Settings > AUDIO > **Sample rate** 是 44.1 kHz 时才行：48 或 96 kHz 时它听到的是静音。来源是 **Resample** 或某条音轨时它也听不到声音，输入上的效果也不在它听到的声音里。

为 Move 做的大型合成器，比如 Helm、Vial 和 Surge XT，可能用掉 MPC 的大部分算力：如果声音断断续续，少弹几个音，或者[冻结音轨](tracks.md#冻结音轨)。

### Webstream

Webstream 搜索 YouTube、SoundCloud、archive.org 和 Freesound，在 Discogs 上淘唱片，并播放找到的内容。每次搜索和播放都需要 Python，而 MPC 没有，所以 Webstream 自带一份 Python：安装它时也会把这个 Python 装进它在卡上的文件夹。它的 **Details** 写着附带的东西：大约要多下载 26 MB，在卡上占大约 41 MB。更新 Webstream 会重新获取这个 Python；删除 Webstream 会一起删掉。Perfect'OS 在安装时把它准备好一次，所以安装比下载要多花一点时间。准备时会短暂占用大约 160 MB 的 MPC 内存，此外 Perfect'OS 还要保持 300 MB 空闲；如果没有这么多，安装会停下并显示 **Not enough memory to prepare its Python**：少加载一些模块和插件后再试。

由更早版本的 Perfect'OS 安装的、或复制到卡上的 Webstream 没有 Python：它能加载，但不能搜索和播放。它那一行会说明：点 **Install again**。

Webstream 在搜索和播放时需要电脑的网络（见[共享电脑的网络](#共享电脑的网络)）：它要访问它搜索的网站，安装时还要访问 GitHub，它的 Python 从那里来。从文件安装时它也要去取 Python，所以请先共享网络。

它的两个来源需要你自己的免费密钥，在模块的设置里输入：在 **Get more** 标签页的 **Schwung** 下，点 Webstream 那一行的 **Details**，在 **Settings** 下输入，然后点 **Save**。Perfect'OS 把它保存在卡上 Webstream 的 `secrets` 文件夹里，之后不再显示；**Clear** 删除它。更新 Webstream 会保留它。Webstream 启动时读取密钥，所以你保存的密钥从下一次加载 Webstream 起生效。

- **Crate Dig** 需要 Discogs token：没有它，Discogs 会拒绝它的搜索。Webstream 自己的帮助说它是可选的，但在 MPC 上不是。登录 discogs.com 创建一个：**Settings**、**Developers**、**Generate new token**。输入在 **Discogs Token** 下。
- **Freesound** 需要 API 密钥。登录 freesound.org，在 freesound.org/apiv2/apply 申请，然后输入在 **FreeSound API Key** 下。

YouTube、SoundCloud 和 archive.org 不需要密钥。

Webstream 很大：加载时，它的程序（ffmpeg、它的 Python 和其他）会复制进 MPC 的内存，大约 390 MB。如果显示 **Not enough memory for it**，见[模块加载不了时](#模块加载不了时)。

### 模块的文件放在哪里

模块和它们保存的一切都在卡上的 `PerfectOS/Schwung` 里，从不放在 MPC 的内部存储上。没有卡就什么都装不了。

| 文件夹 | 内容 |
| --- | --- |
| `PerfectOS/Schwung/modules/` | 模块，每个一个文件夹，分在 `sound_generators`、`audio_fx` 和 `midi_fx` 里 |
| `PerfectOS/Schwung/presets/` | 你在模块的 **My Presets** 里保存的内容，每个模块一个文件夹 |
| `PerfectOS/Schwung/UserData/` | 模块在 Move 上放在 Schwung 旁边的东西，例如 `UserLibrary` |
| `PerfectOS/Schwung/` | 模块保存的设置和数据，在 `config`、`cache` 和其他文件夹里 |

需要自备文件（音色库、ROM 转储、采样）的模块，会在标签页它那一行说明，并写出该放进哪个文件夹：它自己的文件夹 `PerfectOS/Schwung/modules/<kind>/<module>/`。装好后，**Open the folder in Files** 在 **文件** 标签页上打开这个文件夹。把文件复制进去，也可以用 SD card access 或文件共享。读取 Move 的 User Library 的模块，会在 `PerfectOS/Schwung/UserData/UserLibrary` 里找到它。

### MPC 上没有的

- **Move only**：工具和接管类模块会占用 Move 的打击垫、步键和屏幕。标签页把它们列在末尾的 **Move only** 下，不安装它们。
- **Can't run here**：少数模块在自己的行上显示这个并说明原因，例如会让 Perfect'OS 崩溃、需要 Move 上有而 MPC 没有的部件，或者需要比 Perfect'OS 自带版本更新的 Schwung。标签页不安装它们。Structor、StreamRTSP 和 AirPlay 就在其中。MPC 没有 AirPlay 所需的 Avahi。

### 模块加载不了时

选择器把不能加载的模块显示成暗色并说明原因。打不开的模块在它的页面上显示 **WON'T OPEN** 和原因。模块已经不在卡上的槽，在 FX 页面、MIDI FX 页面和模块自己的页面上显示 **NOT INSTALLED**。**WON'T OPEN** 是指模块在，但打不开。

- **NOT INSTALLED**：模块的文件夹不在卡上，例如它被删除了，或者换了一张卡。把它放回去，或者重新安装（见[安装模块](#安装模块)），然后重新加载工程。在此期间槽保留它的设置。

- **Not enough memory for it**：模块加载时会复制进 MPC 的内存，而 Perfect'OS 要保持 300 MB 空闲。大多数模块很小；Radio Garden 约占 133 MB，Webstream 约 390 MB。删除工程不需要的模块或插件（两条音轨上加载的同一个模块只复制一次），然后再选它。
- **Needs Schwung's v2 API**：这个模块是为更早的 Schwung 做的。找它的新版本。
- **No dsp library**：模块的文件夹里缺少它的声音代码。重新安装它。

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
