# 概览

[Contents](../GUIDE.md) · Next: [从原厂 MPC Sample 转过来](coming-from-the-stock-mpc-sample.md)

Perfect'OS 是 MPC Sample 上的一个 groovebox 应用。它从 microSD 卡运行，代替原厂应用。它不会改动 MPC 本身。

Perfect'OS 是 Kerem Kilic（Ellic Studio）的 groovebox 应用 Melodee 0.18.1 的分支，采用同样的许可（AGPL-3.0）。Melodee 能做的一切，Perfect'OS 也能做。其余的内容，见 [Perfect'OS 增加了什么](#perfectos-增加了什么)。

一个 Perfect'OS **工程**里有：

- **16 条音轨**，每个打击垫对应一条。新工程里一条都没有：它打开时停在 1 号音轨，显示各种音轨类型（见[新建音轨](tracks.md#新建音轨)）。音轨有这几种类型：
  - **Kit**（SAMPLER）：8 个库（A–H）里共 128 个打击垫，每个打击垫播放一个采样或一个采样乐器。
  - **Keygroup**（KEYGROUP）：一个采样乐器，或一个采样，在打击垫和琴键上演奏。
  - **Plug-in**（PLUGIN）：卡上的 VST3、LV2、CLAP 或 VST2 乐器。
  - **MIDI**：把音符、CC 和音色切换发送给外部乐器。
  - **Audio**：每个片段里是一段输入的录音。
- **每条音轨 128 个片段**，分在 8 个库（A–H），每库 16 个。一个片段里有音符和旋钮的动作（Motion），最长 128 小节。每条音轨一次播放一个片段，也可以自己换片段。
- **128 个场景**。一个场景为每条音轨记着一个片段，或者让这条音轨关闭。启动一个场景，就能一次换掉所有音轨。
- **一首歌曲**：把片段按时间线排好，每条音轨一条通道。
- **一个混音台**：每条音轨有音量、声像和四个发送，另有四条总线（A–D）和总输出。在鼓组上，每个打击垫还有自己的四个发送。
- **效果**：每条音轨、每条总线和总输出上都有一条六个插槽的效果链。一个插槽里可以放内置效果或插件效果。
- **Looper**：四段跟着速度走的音频循环（L1–L4）。
- **Prints**：音轨可以被冻结。它的片段会渲染成音频存在卡上，并从那里播放，这样能省 CPU（见[冻结音轨](tracks.md#冻结音轨)）。

工程之外：

- **Menu**：在任何页面上按住转轮。它列出这个页面的功能和 16 个去处，能打开课程，也能重启到另一个系统（见 [Menu](basics.md#menu)）。
- **Basic 和 Full**：Perfect'OS 启动时是 Full，会显示这份指南里的所有页面。Basic 显示原厂应用的页面，再加上音轨、插件、混音台和 Song（见 [Basic 和 Full](settings.md#basic-和-full)）。
- **插件**放在卡上的 `PerfectOS/Plugins` 里。插件选择器也能加载卡上任何文件夹里的插件（见[插件](plug-ins.md)）。
- **卡**：Perfect'OS 做出来的所有东西都在 `PerfectOS` 文件夹里，比如 `PerfectOS/Projects` 里的工程和 `PerfectOS/Samples` 里的采样。Perfect'OS 在卡的顶层需要的另一个文件夹只有 `autorun`（见[卡上的文件](projects-and-files.md#卡上的文件)）。
- **网页**：Perfect'OS 运行时，用 USB-C 把 MPC 连到电脑，打开 **http://perfectos.local**。它的标签页有**设备**（MPC 的实时屏幕、更新和插件 zip）、**文件**（卡上的文件、鼓组和扩展包）、**入门**（快速入门）和**手册**（这份指南）。网页支持十三种语言（见[网页](projects-and-files.md#网页)）。
- **更新**：把发布的 zip 复制到卡上，或者从网页发送，就能更新 Perfect'OS（见[更新 Perfect'OS](projects-and-files.md#更新-perfectos)）。

## Perfect'OS 增加了什么

在 Melodee 0.18.1 之上，Perfect'OS 增加了：

- **十三种课程语言**：English（默认）、Français、Deutsch、Italiano、Español、Polski、Chinese、Japanese、Korean、Nederlands、Russian、Ukrainian 和 Português。第一次启动时选一种（见[课程语言](basics.md#课程语言)和[语言](settings.md#语言)）。
- **配音课程**：**LEARN** 里有九门课，用你的语言讲解，声音提到的打击垫会亮起来（见[课程](basics.md#课程)）。
- **Other OS**：让 MPC 重启到卡上的启动菜单，比如 SampleBoot，去启动另一个系统（见 [Other OS](basics.md#other-os)和[退出](exit-and-troubleshooting.md#退出)）。
- **SHIFT + Pad 16 随处可用**：它在每个页面上都能打开 Project，在采样浏览器里和空音轨上也行（见 [Project 页面](projects-and-files.md#project-页面)）。
- **自动采样到打击垫**：给一个插件或乐器采样，每个音符放在新鼓组里它自己的打击垫上（见[自动采样到打击垫](instrument-and-midi-tracks.md#自动采样到打击垫)）。
- **鼓组速度**：加载鼓组时，工程的速度会变成鼓组的速度（见[鼓组速度](kits-and-sampling.md#鼓组的速度)）。
- **会自动结束的 SD 卡访问**：在电脑上弹出卡，或者拔掉线，MPC 就会把卡收回来（见 [SD 卡访问](projects-and-files.md#sd-card-access)）。
- **更丰富的网页**：十三种语言，页头显示版本，有 MPC 的实时屏幕，整个鼓组文件夹、鼓组 zip 和 MPC 扩展包一次就能发送（见[网页](projects-and-files.md#网页)）。
- **十一个插件和 128 个乐器**，已经替你装在卡上：scratch、和弦、合成器、效果，还有 GeneralUser GS SoundFont（见 [Perfect'OS 自带的插件](plug-ins.md#perfectos-自带的插件)）。
- **启动菜单下的更新**：更新会装到 Perfect'OS 运行的地方，不管它在卡的顶层，还是在某个启动菜单之下（见[更新和启动菜单](projects-and-files.md#更新和启动菜单)）。

---

[Contents](../GUIDE.md) · Next: [从原厂 MPC Sample 转过来](coming-from-the-stock-mpc-sample.md)
