# 退出和故障排除

Previous: [设置](settings.md) · [Contents](../GUIDE.md) · Next: [快捷键表](shortcut-tables.md)

## 退出

短按一下 **POWER**。Exit 屏幕会打开。

![Exit](../../images/screens/exitcard.png)

- **B1**（**STAY**），或再按一次 **POWER**：回到 Perfect'OS。
- **B2**（**POWER OFF**）：保存工程，并关掉 MPC。
- **B3**（**MPC APP**）：保存工程，并运行原厂应用，直到下次 MPC 开机。
- **OTHER OS**，在它们下面的那一行：让 MPC 重启到卡上的启动菜单，比如 SampleBoot，去启动另一个系统。转动转轮，越过 **MPC APP**，直到这一行显示 **OTHER OS - PUSH TO RESTART**，再按下。如果 **Autosave** 是开的，会先保存工程。如果卡上没有启动菜单，Perfect'OS 会再次启动（见 [Other OS](basics.md#other-os)）。

或者转动转轮挑一个，再按下。屏幕打开时，选中的是 **STAY**。工程有改动时，页头显示 **UNSAVED**，保存之后显示 **SAVED**。**Autosave** 关闭时（Project 页面，**SHIFT** + **B2**），**POWER OFF** 和 **MPC APP** 不会保存：工程有改动时，它们会显示 **DISCARDS**。

Perfect'OS 下次启动时，会打开设为开机打开的那个工程，否则打开你最后打开或保存的工程。

## 故障排除

**Perfect'OS 不启动。** 检查 MPC 的固件是 1.3.0.12、1.4.0.7 或 1.4.0.8，并且 `autorun` 文件夹和 `autorun.sh` 在卡的顶层，里面的文件没有改动。在 1.4 固件上，Developer Mode 必须是开着的（原厂应用的 Settings，**DEV ENHANCEMENTS (BETA)**），而且原厂应用在运行卡上的 autorun 脚本之前会先问：按 Yes。

**原厂应用回来了。** 如果 Perfect'OS 崩溃或没能启动，原厂应用会代替它启动。把 MPC 关机再开机，就能再次启动 Perfect'OS。在 1.4 固件上，原厂应用每次启动时都会问要不要运行卡上的 autorun 脚本：按 Yes，就会再次启动 Perfect'OS。崩溃时会往卡上的 `PerfectOS/Crashes` 写一份报告，每次崩溃一个文件，里面有最后按下的按键和它们所在的页面。报告问题时请附上它。

**这份指南里的某个页面或按键找不到。** Perfect'OS 在 Basic 上。按 **SHIFT** + **Pad 8**，转动 **K1**（**FEATURES**）到 **Full**（见 [Basic 和 Full](settings.md#basic-和-full)）。

**噼啪声或声音中断。** 打开 Settings，**SYSTEM**。它显示每个内核的处理器负载、音频中断和卡读取问题，一旦发生，每项都会用琥珀色并带一个计数显示。在 **AUDIO** 里用更大的音频缓冲区，或者从最忙的音轨上去掉效果或插件（Menu 的页头显示 CPU 和所选音轨的负载）。

![带有音频中断和卡读取问题的 System](../../images/screens/abouttrouble.png)

**插件加载不了。** 选择器会显示原因，比如 "Windows and Mac builds only"。Perfect'OS 只运行 Linux ARM 版本。一个能加载但打不开的插件，会在 Stage 的 **EDIT** 页面上显示 **WON'T OPEN** 或 **MISSING LIBRARY**。插件或模块已经不在卡上的槽，会显示 **NOT INSTALLED**：把它放回去，或者重新安装，然后重新加载工程。如果 32 位插件崩溃，它的页面会显示 **STOPPED**：再选一次它，就能重新打开。一个行上带着 **Stopped Perfect'OS** 的插件，说明在列表查看它的时候，Perfect'OS 停了（见[插件乐器](plug-ins.md#插件乐器)）。Schwung 模块的问题，见[模块加载不了时](plug-ins.md#模块加载不了时)。

**Mac 停止共享网络后，perfectos.local 打不开。** Mac 在这条线上可能会没有地址。如果停止共享后，线上没有任何东西回应 MPC，Perfect'OS 会把 MPC 的 USB 网络关掉五秒再打开，只做一次，效果和拔线一样。这在关闭共享后大约半分钟内发生，你什么都不用按。如果之后 perfectos.local 还是打不开，拔掉 USB-C 线，等几秒，再插回去。

**乐器或很长的采样加载得慢。** 乐器的 FLAC、Ogg、AIFF 和 SoundFont 采样，以及很长的 MP3、FLAC、Ogg 和 AIFF 采样，第一次会被解码到 `PerfectOS/Cache` 里。以后的加载就快了。WAV 采样不需要解码。

**SD 卡访问找不到卡。** 在电脑的浏览器里打开 **perfectos.local/storage**。它以纯文本显示 MPC 怎么看它的存储，以及 SD 卡访问最后的状态。报告问题时请附上它。

**网页说卡借给了电脑。** SD 卡访问是开着的。在电脑上弹出卡，或者拔掉线：MPC 会自己把卡收回来（见 [SD 卡访问](projects-and-files.md#sd-card-access)）。

**课程不启动。** 课程需要卡，也需要 MPC 内部存储里的原厂鼓组，录音期间不会启动。刚打开的 MPC Sample 工程必须先保存（见[课程](basics.md#课程)）。

报告问题时，请说明你按了什么、看到了什么，以及版本（在 **SYSTEM** 页面按 **B3**）。

---

Previous: [设置](settings.md) · [Contents](../GUIDE.md) · Next: [快捷键表](shortcut-tables.md)
