Perfect'OS {version} for the Akai MPC Sample
============================================

Perfect'OS is a groovebox that runs on the MPC Sample in place of the
stock app. It is a fork of Melodee by Kerem Kilic (Ellic Studio): 16
tracks, one per pad, each a kit of samples, a sampled instrument
(keygroup), a VST3, LV2, CLAP or VST2 instrument, a MIDI track or an audio
track. Clips, scenes and a song, a looper, a mixer and effect chains
that take plug-in effects.

Perfect'OS changes nothing on the MPC itself, only files on the microSD
card. If it fails to start, or crashes, the stock MPC app comes back. Back
up the card before you install it.

Perfect'OS is Melodee 0.18.1 with its own name, boot art, boot sound, page,
lessons, Song to Kit and Beat-Train, and with the practice games of MPC
Quest by mattaereal. What each version changed is in
CHANGELOG-PERFECTOS.md, beside this file; what Melodee changed is
Melodee's, in CHANGELOG.md.


Requirements
------------
- MPC Sample on firmware 1.3.0.12, 1.4.0.7 or 1.4.0.8. On any other
  firmware Perfect'OS does not start and the stock app keeps running.
- On firmware 1.4: Developer Mode on, in the stock app's Settings on the
  DEV ENHANCEMENTS (BETA) page.
- A microSD card for the MPC (the one you already use is fine).


Install
-------
1. Back up the card. If it already has a folder named "autorun" at its top
   level, move it somewhere safe: Perfect'OS's replaces it.
2. Unzip the release. It holds the folder "autorun" and the file
   "autorun.sh". Copy both to the top level of the card. Do not edit or
   rename anything inside them: the MPC refuses an autorun whose files
   changed.
3. Put the card in the MPC and switch it on. The stock app starts first.
   On firmware 1.4 it asks whether to run the card's autorun script:
   press Yes. A few seconds later Perfect'OS takes over the screen.

With a boot menu such as SampleBoot: copy only the "autorun" folder into
SampleBoot's "autorun/mods/" and give it a name. The menu shows
Perfect'OS's image and name.

On firmware 1.4, Screen Mirror is a network stream rather than a USB camera:
open http://perfectos.local/mirror, or give OBS
http://perfectos.local:8090/stream.mjpg. Perfect'OS runs at 44.1 kHz only on
that firmware.

A new install starts on Basic, for beginners. On the first start Perfect'OS
asks for the lessons' language, then offers three ways in: play the demo,
the first lesson, or make a kit on the web page. Settings (SHIFT + Pad 8)
has K1 FEATURES: Full shows every page, Basic keeps the stock app's pages
plus tracks, plug-ins, the mixer and Song. LEARN, the nine short courses,
is on the Menu's GO page (B3), pad 16.

Projects are saved on the card in PerfectOS/Projects. Put samples in
PerfectOS/Samples. Perfect'OS keeps everything it writes in the "PerfectOS"
folder. Coming from Melodee? Rename the card's "Melodee" folder to
"PerfectOS" (with the MPC off, on a computer): your projects, samples and
plug-ins are then where Perfect'OS looks for them.

Plug-ins: put VST3, LV2 and CLAP plug-ins built for 64-bit ARM Linux, VST2
plug-ins built for 64-bit or 32-bit ARM Linux, and Open MPC plug-ins, in
the folder "PerfectOS/Plugins" on the card. Or, with the MPC connected to a
computer by USB-C, open http://perfectos.local (or http://192.168.155.1),
Device, drop the plug-in's zip on Plug-ins and press Install.

Schwung modules, synths and effects made for Ableton Move: on
http://perfectos.local, Get more. Share your computer's internet with the
MPC first; the page shows how. They are kept in PerfectOS/Schwung on the card.


Update
------
Perfect'OS releases are signed with Perfect'OS's own key: it does not take
Melodee's updates, and Melodee does not take Perfect'OS's. To update,
install the new version by hand, as described under Install, or send its
zip through http://perfectos.local, Update.

A version with four numbers, such as 0.4.1.1, is a small fix between two
releases. The MPC's updater reads only three numbers, so neither Update
nor the card offers it: install it by hand, with the MPC switched off.
Without a boot menu, copy the "autorun" folder and the "autorun.sh" file
over those on the card, replacing them. With SampleBoot, copy only what
is inside the "autorun" folder into Perfect'OS's folder in
"autorun/mods/", replacing it; leave the card's own "autorun.sh" and
SampleBoot's files alone. The next three-number release is offered as
usual.


The page on your computer
-------------------------
Perfect'OS's web page is at http://perfectos.local while the MPC is
plugged in over USB. Or double-click PerfectOS.html, in this zip's
autorun/perfectos folder: it opens the page, on Windows and on a Mac.
Copy it to your desktop to have it at hand.


Back to the stock app
---------------------
- Press Power briefly. On the Exit screen, press B3 (MPC APP): Perfect'OS
  saves the project and the stock app runs until the next time the MPC is
  switched on.
- To stop Perfect'OS starting at all, delete the "autorun" folder and the
  "autorun.sh" file from the card (and put back any autorun folder you
  moved away).


Reporting problems
------------------
Say what you pressed, what you saw and the version (Settings, SYSTEM,
press B3 for the credits, or the line below). After a crash, add the
report written to the card's "PerfectOS/Crashes" folder. If Perfect'OS did
not start at all, check that the firmware is 1.3.0.12, 1.4.0.7 or 1.4.0.8
(with Developer Mode on) and that the autorun folder and autorun.sh sit
at the top level of the card.


Version and source
------------------
Perfect'OS {version}, source commit {commit}
Based on Melodee by Kerem Kilic (Ellic Studio): {source}
Built on sample-base: https://github.com/keremimo/sample-base

Perfect'OS, like Melodee, is free software under the GNU Affero General
Public License, version 3 (licenses/LICENSE-AGPL-3.0.txt, in this
folder). It uses JUCE under the AGPLv3 and embeds the Rubik typeface and
the other screen fonts under the SIL Open Font License 1.1; see licenses/.
Stems runs a separate program, stems/melodee-stems, built on SpleeterRT
(GPL 3.0) and OpenBLAS (BSD), with Deezer's Spleeter model (MIT) beside
it; see licenses/stems/.
Record to notes on Guitar and Piano runs notes/melodee-notes on ONNX Runtime
(MIT), with the guitar and piano networks Xavier Riley publishes (MIT) beside
it; see licenses/notes/.
An iPhone's internet runs iphone/usbmuxd (GPL 3.0) and iphone/iphone-link,
with the libimobiledevice project's libraries and libusb (LGPL 2.1) in them;
see licenses/iphone/.
Schwung modules' pages run Schwung's screen code (MIT) on QuickJS (MIT),
with a font from oled-font-5x7 (MIT); see licenses/Schwung-LICENSE.txt,
licenses/QuickJS-LICENSE.txt and licenses/oled-font-5x7-LICENSE.txt.
Not affiliated with or endorsed by inMusic or Akai Professional.
