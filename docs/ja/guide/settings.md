# 設定

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [終了とトラブルシューティング](exit-and-troubleshooting.md)

**SHIFT** + **Pad 8** を押します。エンコーダーを回してページに合わせ、押す（または **B3**、**OPEN** を押す）と、開きます。**B1** で戻ります。

ページの中では、エンコーダーを回して行に合わせます。**K1** で設定します。カード（**VALUE**）に、その行の値が表示されます。**−** / **+** で、値を1つずつ動かせます。2つの値（On / Off）の行では、エンコーダーを押すと切りかわります。**Language** では、押すと次の言語に移ります。**Sample rate**、**Audio buffer**、そして3つのScreen Mirrorの行は、**K1** を回し終えてから変わります。それまで、新しい値は琥珀色で表示されます。画面に入りきらない行があるページは、スクロールします。右端のバーが今の位置を示し、その方向に行が続いているあいだは、上か下に矢印が出ます。最初のページと **AUDIO** のヘッダーには、オーディオが動いているサンプルレートとバッファー（ms）が表示され、Perfect'OSが起動してからのオーディオの音切れが、琥珀色で表示されます。

![Settings](../../images/screens/settings.png)

| ページ | 設定 |
| --- | --- |
| **PADS** | パッドのレスポンス（light、soft、medium、hard、full level。lightは弱いタップをいちばん大きくします）、パッドの圧力、Repeat velocity（Strike：リピートがすべて、パッドをたたいた強さのまま。Pressure：パッドを押さえている強さのまま）、パッドのライト（トラックの色、白、オフ）、**Pad colours**（Normal、またはVivid：16色を、白みを抜いて見分けやすくしたもの）、**Pad fade**（音が止まってから、パッドのライトが消える速さ：60、100、150、250 ms）、**Slice fade**（スライスやトリムしたサンプルが、切れ目でフェードイン、フェードアウトする長さ：2、5、10、20 ms。切れ目でまだクリックが聞こえるなら、上げてください）、**Tap Tempo light**（再生中に拍に合わせて点滅します。オンまたはオフ） |
| **SEQ** | **Metronome**（その音：Beep、Woodblock、Claves、Sticks、Side stick、Cowbell、Shaker、Pendulum（小節の頭にベルが鳴る、ぜんまい式のメトロノーム）。選ぶと、それぞれ1回鳴ります）、**Scenes**（**Off**が初期設定：クリップだけで、Scenesページがありません。**On**：シーンを使います。[シーケンス](sequencing.md#シーン)を見てください）、**Rec quantize**（オンまたはオフ。**SHIFT** + **Pad 10** と同じ：録音したノートがクリップの **Q** に合います）、**Follow**（クリップの再生中のStep EditとRoll：Off、Page、Step。[シーケンス](sequencing.md)を見てください）、**Note preview**（オンまたはオフ：Step EditやRollで、再生せずに書いたり動かしたりしたノートが、1回鳴ります。[シーケンス](sequencing.md)を見てください）、**Mute**（**Audio**：ミュートしたトラックやパッドは、すぐに無音になります。**Notes**：新しいノートを鳴らさず、鳴っている音は響きます。[基本](basics.md)を見てください）、**Mute quantize**（オンまたはオフ：クリップの再生中、ミュートとソロは、**Q** の次のステップまで待ちます。[基本](basics.md#ミュートとソロ)を見てください）、**Launch**（**Clip end**：再生中に起動したクリップやシーンは、標準アプリと同じく、再生中のものが終わったときに始まります。**Next bar**：次の小節で。[シーケンス](sequencing.md#起動が始まるとき)を見てください）、**Seq + pad**（**Clips**：**SEQ** + パッドでクリップ、**SEQ** + **SHIFT** + パッドでシーンを起動。**Scenes**：その逆。[シーケンス](sequencing.md)を見てください）、Double Seqがコピーするもの、Capture lengthとグリッド。**Autosave** はProjectページにあります（**SHIFT** + **B2**。[プロジェクトとファイル](projects-and-files.md#保存)を見てください） |
| **KNOBS** | ノブ、Knob FX、フェーダーのテイクオーバー：Pickup、Scaled、Instant。**Fader lock**（オンまたはオフ：ミキサー以外のどのページでも、フェーダーが最後のパッドのレベルを操作します。[ミキサーとエフェクト](mixer-and-effects.md#フェーダー)を見てください） |
| **SCREEN** | **Language**（レッスンの言語：English、Français、Deutsch、Italiano、Español、Polski、中国語、日本語、韓国語、オランダ語、ロシア語、ウクライナ語、ポルトガル語。[言語](#言語)を見てください）、**Language at start**（起動するたびの言語のカード。オンまたはオフ）、**Last project**（**Ask at start** または **Open at start**。[起動時の最後のプロジェクト](basics.md#起動時の最後のプロジェクト)を見てください）、**Palette** と **Font**（下を見てください）、**Brightness**（20～100 %）、**Screensaver**（Off、1、2、5、10、30分。下を見てください）、**Screensaver art**（LogoまたはCover）、**Expansions**（ブラウザーでのエクスパンションの順番：Track type、Name、Maker）、位置バーを上か下に、**Plug-in screens**（プラグイン自身の画面と、ページファイルのアートワーク。オンまたはオフ）、Screen mirror（オンまたはオフ）、その解像度とフレームレート：画面を、コンピューター向けのUSBカメラにします |
| **AUDIO** | サンプルレート（44.1、48、96 kHz。MPCファームウェア1.4では44.1 kHzのみ）とオーディオバッファー（256～1024フレーム）。バッファーを長くすると、重いプロジェクトでノイズが減ります。短くすると、反応が速くなります。**USB volume**：コンピューターがMPCからUSB-C経由で録音する音（入力1と2）。**Full**（初期設定）は、**MAIN VOLUME** に関係なく、ミックスをフルレベルで送ります。**Knob** は、ジャックと同じように **MAIN VOLUME** に従います。**USB out**：ミックスのあと、コンピューターが入力3～18に録音する音。**Tracks**（初期設定）：トラック1～16を、モノラルの入力1つずつで。**Submixes**：サブミックス1～8をステレオで（3と4がサブミックス1、17と18がサブミックス8まで）、マスターに入るときの音です。変えても、コンピューターとの接続は保たれます。**USB-C in**：**Direct**（初期設定）は、コンピューターが送る音を、Perfect'OSが鳴らす場所（USBのMIDIトラックの **AUDIO** 入力で **MONITOR** がオン、Input Configのモニター、オーディオトラックの入力、ループ）がどこであっても、そこでのレベルとパンで、エフェクトなしに、届いてから約3 msで、そのままジャックに送ります。**Tracks** は、それらを通して、エフェクトつきで、約8 ms遅れて鳴らします。**Direct level**：−24～+6 dBを加えます（0 dB：**Tracks** と同じ大きさ）。そのあとに **MAIN VOLUME** です。オンとオフの切りかえ、ミュート、ボリュームノブは、数ミリ秒でフェードします。行の下には、**DSP**（オーディオのプロセッサー負荷。音切れは琥珀色）と、**PDC**（プラグインが必要とするあいだ、プラグインの遅延補正が音を遅らせる長さ）が表示されます。 |
| **SAMPLING** | **Recall length**（25秒、1、2、4分：Audio Recallがさかのぼる長さ。[キットとサンプリング](kits-and-sampling.md#audio-recallとresample)を見てください）、Audio Recallのそのほかの設定、Freeのテイクが自動で終わる条件、無音とみなすレベル（**Silence below**） |
| **MIDI** | MIDI Config（[MIDIとシンク](midi-and-sync.md)を見てください） |
| **SYSTEM** | MPCの調子：プロセッサー負荷、オーディオの音切れ、カードの空き、プラグインの負荷。**USB HOST**：Minus/Plusで、USB-CポートをUSBホストにして、MIDIコントローラーなどのUSB機器につなぎます（ポートは給電しないので、セルフパワーのハブか、電源を持つ機器を使ってください）。ポートは、最後に押してから1秒後に切りかわり、その前の切りかえから少なくとも2秒あけます。Onのあいだは、コンピューターとのUSBオーディオ、MIDI、ファイルアクセスがオフになります。起動のたびに、Offです。オーディオとMIDIがひとつになった機器（たとえばM-VAVE FM-1）は、両方で使えます。そのMIDIは、MIDI Configの **USB** ポートで、Input Configの **USB** ソースは、機器の名前で、そのオーディオを録音します。**DEVICES**：最初の機器の名前と、あと何台あるか。**Push** で **USB DEVICE** が開きます：オーディオ機器の入出力のメーター、**K1 OUT TO**（メインミックスを、**Jacks**、機器、**Both** のどれに送るか）、**K2 OUT LEVEL**（**MAIN VOLUME** のあと、−24～+6 dB）、**K3 IN GAIN**（機器が送る音に、−24～+24 dB）。**Minus**/**Plus** は、最後に回したカードを動かします。2台以上あるときは、ホイールで別の機器を選びます。カードは、機器の名前ごとに保存されます。**NETWORK**：USB EthernetアダプターかiPhoneがくれたアドレス、または待っているもの（**No adapter**、**No cable**、**Tap Trust on the iPhone**、**Turn on Personal Hotspot**、**Connecting**）。**Push** で **NETWORK** が開き、Webページのアドレスと **PIN** が出ます。**B3 NEW PIN** は新しいPINを作り、すべてのブラウザーをサインアウトさせます（[USB Ethernetアダプター](projects-and-files.md#usb-ethernetアダプター)と[iPhoneのインターネット](projects-and-files.md#iphoneのインターネット)を見てください）。**FILE SHARING**：**Minus**/**Plus** で、USB-Cでつないだコンピューター向けに、カードをネットワークドライブとして使う設定をオンやオフにします（[プロジェクトとファイル](projects-and-files.md#ファイル共有)を見てください）。**RESET**：**Push** のあと、**B3** で、すべての設定を工場出荷時に戻し、**B1** で、そのままにします。プロジェクト、お気に入りに入れた音、BasicかFullの設定は、そのまま残ります。**B3** で、バージョン、サイト **perfectos.cparfait.ovh**、Perfect'OSが基にしているもの（Kerem Kilic、Ellic StudioのMelodee）、作られた環境、ライセンス（AGPL-3.0）が表示されます。 |

![PADSのSLICE FADE](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM：USB HOSTとDEVICES](../../images/screens/about.png)

![USB DEVICE：FM-1のメーターとカード](../../images/screens/usbdevice.png)

設定は、すべてのプロジェクトで共通です。サンプルレートを変えると、オーディオが再起動するあいだ、再生が約1秒止まります。

Perfect'OSは、設定をカードの `PerfectOS/settings` に保存します。Settings以外で行った、次の選択も、そこに保存されます。

- **Full Level**（**SHIFT** + **Pad 1**）、**Count-In**（**SHIFT** + **Pad 4**）、**Rec Quantize**（**SHIFT** + **Pad 10**）
- メトロノームのオンとオフ、そのレベル
- Input Config
- お気に入りに入れた音
- サンプルブラウザーの **PREVIEW** のオンとオフ、そのレベル（フェーダー）
- サンプルのステムの **BEST**（**B2**）
- ChopのTO PADSがスライスを鳴らす方法：**POLY**、**MONO**、**THRU**、**KIT**
- 最後に選んだChopのタイプ（Chopの **K3**）
- LEARNで終えたコース

## BasicとFull

最初のSettingsのページで、**K1**（**FEATURES**）が **Basic** と **Full** を切りかえます。Perfect'OSを新しくインストールしたときは、始めやすい **Basic** で始まります。すべてのページが見たくなったら、Fullに切りかえてください。以前からインストールしている場合は、その設定のままです。

**Full** では、すべてのページが見えます。**Basic** では、標準アプリのページに加えて、トラック、プラグイン、ミキサー、Songが見えます。切りかえで、何も削除されず、何も変わりません。プロジェクトにあるものは、そのまま再生され、Fullにすると、また見えるようになります。

| 場所 | Basicで省かれるもの |
| --- | --- |
| MENUの **GO** | **MOTION** と **LOOPER**。ほかの場所は、パッドがそのままです。 |
| MENUの **HERE** | **LOOPER**、**FREEZE**、**FOLLOW TO ALL** |
| **SEQ** | **B3**（**MOTION**、**MOD**、**MACRO**）。ただし、クリップにMotionがあるときは除きます。フォローアクションと **VARY**。 |
| ミキサー | **EQ**、**COMP**、**FX**、サブミックス。**SENDS** は、センドAを残します。**SHIFT** + **K1** はパン、フェーダーはレベルです。 |
| キットのパッドの **SAMPLE** ページ | **LAYERS**、**COLOUR**、**FOLLOW**、**CLOUD**、**SENDS**、キットのフィルター（**FILTER** で **SHIFT**）。標準アプリの7ページは残ります。Trim、Tune、Amp Env、Play、Mix、Filter、Filt Env、パッドの **FX**、キットの **MIDI FX** です。 |
| **LOOP** | ルーパー：**LOOP** を長押しと、**LOOP** + **16 LEVELS**。**LOOP** をタップすると、いまも最後のパッドをループします。 |

次のものは、Basicでも、それぞれのキーで使えます。すべてのトラックの種類、Step Editの **TRIG** と **EUCLID** のカード、フリーズ（プラグイントラックで **SAMPLE RECORD**、次に **B3**）、オートサンプラー、サンプルのステム（**TRIM** で **SHIFT** + **B3**）、Songのステムの書き出しとMPCへの書き出し、バスのエフェクトチェーンです。

## 言語

**SCREEN** の **Language** が、レッスンの言語を設定します。**English**（初期設定）、**Français**、**Deutsch**、**Italiano**、**Español**、**Polski**、**Chinese**、**Japanese**、**Korean**、**Nederlands**、**Russian**、**Ukrainian**、**Portugues** です。レッスンの音声、LEARNのコースのタイトル、ページのヘルプ（**HELP**）が、これに従います。画面のそのほかの部分は、英語のままです。行でエンコーダーを押すか、**K1** を回すと、変わります。

Perfect'OSは、最初の起動のときにこれをたずね、LEARNの **B2** でも変えられます（[レッスンの言語](basics.md#レッスンの言語)を見てください）。

**Language at start**（初期設定は **On**）は、起動するたびに、言語のカードを国旗といっしょに表示します。そのカードで **B2**（**AT START**）を押すと、**Off** になります。また見るには、ここで **On** に戻します。

## 利用ログ

最初のSettingsのページで、**K2**（**USAGE LOG**）が、利用ログのオンとオフを切りかえます。オンにするまで、オフです。

オンにすると、Perfect'OSは、あなたの手の動きを、カードの `PerfectOS/Usage` のファイルに書きます。開いたページ、そのページで何も起きなかった押す操作と回す操作、取り消し、MENUの選択、レッスンのステップです。プロジェクト、サンプル、プラグイン、ファイルの名前は、書きません。Perfect'OSが起動するたびに、新しいファイルが始まります。Perfect'OSの使いにくいところを知らせるために、ファイルを開発者に送ってください。ソースの `tools/usage_report.py` で、ファイルの中身を一覧にできます。

## スクリーンセーバー

**Screensaver** を設定すると、コントロールがその時間だけ使われなかったとき、Perfect'OSのロゴが、画面の中を跳ね回ります。ふちに当たるたびに色が変わり、画面は、下から2番目の明るさまで暗くなります。シーケンサーが再生中のとき、サンプルのテイクが待機中や録音中のとき、レンダリングが動いているときは、始まりません。ボタン、ノブ、パッド、MIDIノートのどれかを使うと、ページが戻り、その操作も実行されます。初期設定はオフです。

**Screensaver art** は、跳ねるものを決めます。**Logo**、または、選んでいるトラックのキットやKeygroupのカバーである **Cover** です（[エクスパンションとカバー](kits-and-sampling.md#エクスパンションとカバー)を見てください）。カバーのないトラックでは、ロゴが表示されます。

## PaletteとFont

**SCREEN** で、**Palette** や **Font** の **Push** を押すと、選択肢がカードで表示されます。**Data** ホイールを回す（または **−**/**+** を押す）と、カードの中を動きます。動かすたびに画面全体が変わるので、ページの上で、それぞれの見た目を確かめられます。**Push** か **B3 KEEP** で決定、**B1 BACK** で、元の設定に戻ります。

パレット：NIGHT（初期設定）、DAY、CONTRAST、SUNSET、OCEAN、NEON、CANDY、LO-FI、LCD。LCDは、昔のサンプラーのバックライトつきLCDのように、灰緑色の画面に暗い文字で、色はなく、フォントは必ずMelodee Pixelです。トラックは、どのパレットでも自分の色の系統を保つので、トラック1は、いつもコーラルです。DAYとCANDYでは、明るい画面で読めるように、色が濃くなります。パッドは、自分の色のままです。

フォント：Rubik（初期設定）、Inter Tight、Atkinson、Space Grotesk、IBM Plex、Manrope、そして2つのピクセルフォント、Melodee PixelとVT323。Melodee Pixelは、グリッドの整数倍のサイズでしか描かれないので、ふちがくっきりしています。

![Paletteのカード](../../images/screens/settingspalette.png)

## Screen Mirror

どのファームウェアでも使える、いちばん簡単な方法は、コンピューターのブラウザーで **http://perfectos.local** を開くことです。**Device** タブの上に、MPCの画面がライブで表示されます。MPCでの設定は不要です。

**SCREEN** で **Screen mirror** をオンにすると、USB-Cでつないだコンピューターに、MPCの画面を表示できます。ファームウェア1.3.0.12では、MPCはUSBカメラになります。ファームウェア1.4では、かわりに画面をUSB-Cネットワークで送ります。[ネットワークで（ファームウェア1.4）](#ネットワークでファームウェア14)を見てください。

### カメラとして（ファームウェア1.3.0.12）

USB-Cでつないだコンピューターは、MPCを、**MPC Sample** という名前のカメラとして認識します。画面を表示するには、カメラアプリ（QuickTime Player、OBS、ビデオ通話）で選びます。Mac、Windows、Linuxのコンピューターと、USB-CのiPadで使えます。iPhoneは、USBカメラに対応していません。

**Resolution** は、コンピューターに届く画像のサイズを、**Frame rate** は、1秒あたりの画像の数（30か60）を決めます。どのサイズも、画面を整数倍に拡大したもので、ピクセルはくっきりした正方形のままです。

| 解像度 | 倍率 | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | 非圧縮 | 非圧縮 |
| 640 x 480 | 2 | 非圧縮 | JPEG |
| 1280 x 720 | 3、左右に黒帯 | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

非圧縮の画像は、ピクセル単位で正確です。JPEGは、USBが非圧縮では運べない場合に使われます。画像は、均等な間隔で送られ、MPCの画面より、約2フレーム遅れます。アプリで画像がぼやけて見えるときは、大きいサイズを選んでください。アプリによる引き伸ばしが小さくなります。

オンのあいだ、行の下に表示されます。**READY**（コンピューターがカメラを持っている）、**LIVE**（アプリが表示している）、**CARD MOUNTED**（カードがコンピューターにマウントされているあいだ、カメラは一時停止し、そのあと戻ります）。オンやオフにしたとき、解像度を変えたときは、USBオーディオ、MIDI、ネットワークが約1秒途切れます。

アプリがカメラを表示しているあいだ、MPCがカメラを切りはなすことはありません。そのときオフにしたり、解像度やフレームレートを変えたりしようとすると、行の下に **IN USE** と表示されて、そのアプリでカメラを閉じるまで待ちます。SDカードアクセスは **CAMERA IN USE** と表示して、始まりません。新しいサンプルレートは、カメラが閉じられてから、コンピューターに届きます。アプリがカメラを表示しているあいだにPerfect'OSが再起動すると、画像が少し止まってから、続きます。

![SCREENのScreen Mirror](../../images/screens/settingsmirror.png)

### ネットワークで（ファームウェア1.4）

ファームウェア1.4では、アプリがカメラのカーネルドライバーを読み込めないので、かわりに、MPCが画面を、USB-Cネットワーク上の動画ストリームとして送ります。

- コンピューターのブラウザーで、**perfectos.local/mirror** を開きます。画面がウィンドウいっぱいに広がり、ピクセルはくっきりしています。隅に、OBSの手順とストリームのアドレスが表示されます。クリックするとコピーできます。マウスを動かさずにいると、隅は隠れます。マウスを動かすと、また出ます。
- OBSでは、**Media Source** を追加して、**Local File** をオフにし、入力に `http://perfectos.local:8090/stream.mjpg` を貼りつけます。ピクセルをくっきり見せるには、ソースを右クリックして、**Scale Filtering** > **Point** を選びます。VLCでは、同じアドレスを開けます（**File** > **Open Network**）。

[USB Ethernetアダプター](projects-and-files.md#usb-ethernetアダプター)か[iPhoneのインターネット](projects-and-files.md#iphoneのインターネット)を使うときは、PINを入力したブラウザーで **perfectos.local/mirror** を開きます。OBSとVLCはPINを入力できないので、USB-Cケーブルが必要です。

QuickTime Playerやビデオ通話のように、カメラしか受けつけないアプリには、見えません。OBSの **Virtual Camera** で、それらに渡せます。

**Resolution** と **Frame rate** は、上と同じように働きます。どのサイズもJPEGです。画像は、MPC自身が作り、ブラウザーやアプリが表示しているあいだ、画面が変わったときだけ作られます。行の下には、**READY**（だれも見ていない）か **LIVE**（ブラウザーかアプリが表示している）と、右にアドレスが表示されます。オンやオフにしたり、解像度を変えたりしても、再接続は起きません。USBオーディオとMIDIは、そのまま続きます。

---

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [終了とトラブルシューティング](exit-and-troubleshooting.md)
