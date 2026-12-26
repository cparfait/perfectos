# 설정

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [끝내기와 문제 해결](exit-and-troubleshooting.md)

**SHIFT** + **Pad 8**을 누르세요. 엔코더를 페이지로 돌려 눌러서(또는 **B3**, **OPEN**을 눌러서) 여세요. **B1**은 뒤로 가요.

페이지에서는 엔코더를 줄로 돌리세요. **K1**이 그 값을 정해요. 카드(**VALUE**)에 줄의 값이 나와요. **−** / **+**는 값을 하나씩 움직여요. 값이 두 개인 줄(On / Off)에서는 엔코더를 눌러 바꾸고, **Language**에서는 누르면 다음 언어로 가요. **Sample rate**, **Audio buffer**, Screen Mirror의 세 줄은 **K1**이 멈춘 뒤에 바뀌어요. 그때까지 새 값은 호박색으로 보여요. 줄이 화면에 다 들어가지 않는 페이지는 스크롤돼요. 오른쪽 끝의 막대가 지금 위치를 보여 주고, 그쪽에 줄이 더 있으면 위나 아래에 화살표가 나와요. 첫 페이지와 **AUDIO**에서는 헤더에 오디오가 돌아가는 샘플레이트와 버퍼(ms), 그리고 Perfect'OS를 시작한 뒤의 오디오 끊김이 호박색으로 나와요.

![Settings](../../images/screens/settings.png)

| 페이지 | 설정 |
| --- | --- |
| **PADS** | 패드 반응(light, soft, medium, hard, full level. light는 살살 친 소리를 가장 크게 해요), 패드 압력, Repeat velocity(Strike: 반복마다 패드를 친 세기 그대로. Pressure: 패드를 누르고 있는 세기 그대로), 패드 불빛(트랙 색, 흰색, 꺼짐), **Pad colours**(Normal, 또는 Vivid: 같은 열여섯 가지 색에서 흰 기운을 빼서 구별하기 쉬워요), **Pad fade**(소리가 멈춘 뒤 패드 불빛이 사라지는 속도: 60, 100, 150, 250 ms), **Slice fade**(슬라이스나 다듬은 샘플이 잘린 곳에서 페이드 인과 아웃을 하는 길이: 2, 5, 10, 20 ms. 자른 곳에서 여전히 딱 소리가 나면 올리세요), **Tap Tempo light**(재생 중 박마다 깜박여요, 켜기 또는 끄기) |
| **SEQ** | **Metronome**(소리: Beep, Woodblock, Claves, Sticks, Side stick, Cowbell, Shaker, Pendulum은 마디마다 종이 울리는 태엽 메트로놈이에요. 고를 때마다 한 번씩 들려요), **Scenes**(**Off**, 기본값: 클립만 쓰고 Scenes 페이지가 없어요. **On**: 씬을 써요. [시퀀싱](sequencing.md#씬) 참고), **Rec quantize**(켜기 또는 끄기, **SHIFT** + **Pad 10**과 같아요: 녹음한 노트가 클립의 **Q**에 맞춰져요), **Follow**(클립이 재생되는 동안의 Step Edit와 Roll: Off, Page, Step. [시퀀싱](sequencing.md) 참고), **Note preview**(켜기 또는 끄기: Step Edit나 Roll에서 연주하지 않고 쓰거나 옮긴 노트를 한 번 들려 줘요. [시퀀싱](sequencing.md) 참고), **Mute**(**Audio**: 뮤트한 트랙이나 패드가 바로 조용해져요. **Notes**: 새 노트를 연주하지 않고 이미 울리는 소리는 끝까지 울려요. [기본기](basics.md) 참고), **Mute quantize**(켜기 또는 끄기: 클립이 재생되는 동안 뮤트와 솔로가 **Q**의 다음 스텝을 기다려요. [뮤트와 솔로](basics.md#뮤트와-솔로) 참고), **Launch**(**Clip end**: 재생 중에 실행한 클립이나 씬이 지금 재생 중인 것이 끝날 때 시작해요, 기본 앱처럼. **Next bar**: 다음 마디에서. [시퀀싱](sequencing.md#런치가-시작되는-때) 참고), **Seq + pad**(**Clips**: **SEQ** + 패드는 클립을, **SEQ** + **SHIFT** + 패드는 씬을 실행해요. **Scenes**: 반대로. [시퀀싱](sequencing.md) 참고), Double Seq가 복사하는 것, Capture length와 그리드. **Autosave**는 Project 페이지에 있어요(**SHIFT** + **B2**. [프로젝트와 파일](projects-and-files.md#저장하기) 참고) |
| **KNOBS** | 노브, Knob FX, 페이더의 테이크오버: Pickup, Scaled, Instant. **Fader lock**(켜기 또는 끄기: 믹서를 뺀 모든 페이지에서 페이더가 마지막 패드의 레벨을 조절해요. [믹서와 이펙트](mixer-and-effects.md#페이더) 참고) |
| **SCREEN** | **Language**(레슨 언어: English, Français, Deutsch, Italiano, Español, Polski, 중국어, 일본어, 한국어, 네덜란드어, 러시아어, 우크라이나어, 포르투갈어. [언어](#언어) 참고), **Language at start**(시작할 때마다 나오는 언어 카드, 켜기 또는 끄기), **Last project**(**Ask at start** 또는 **Open at start**. [시작할 때 마지막 프로젝트](basics.md#시작할-때-마지막-프로젝트) 참고), **Palette**와 **Font**(아래 참고), **Brightness**(20에서 100 %), **Screensaver**(Off, 1, 2, 5, 10, 30분. 아래 참고), **Screensaver art**(Logo 또는 Cover), **Expansions**(브라우저에서 익스팬션의 순서: Track type, Name, Maker), place bar를 위나 아래에, **Plug-in screens**(플러그인 자체 화면과 페이지 파일의 그림, 켜기 또는 끄기), Screen mirror(켜기 또는 끄기), 그 해상도와 프레임 속도: 화면을 컴퓨터용 USB 카메라로 만들어요 |
| **AUDIO** | 샘플레이트(44.1, 48, 96 kHz. MPC 펌웨어 1.4에서는 44.1 kHz만)와 오디오 버퍼(256에서 1024 프레임). 버퍼가 길수록 바쁜 프로젝트에서 지직거림이 줄어요. 짧을수록 반응이 빨라요. **USB volume**: 컴퓨터가 USB-C로 MPC에서 녹음하는 것(입력 1과 2). **Full**(기본값)은 **MAIN VOLUME**과 상관없이 믹스를 최대 레벨로 보내고, **Knob**은 잭처럼 **MAIN VOLUME**을 따라가요. **USB out**: 믹스 뒤에서 컴퓨터가 입력 3에서 18로 녹음하는 것. **Tracks**(기본값): 트랙 1부터 16, 입력마다 모노 하나. **Submixes**: 서브믹스 1부터 8을 스테레오로(3과 4가 서브믹스 1, 17과 18까지 서브믹스 8), 각각 마스터로 들어가는 그대로. 바꿔도 컴퓨터 연결은 유지돼요. **USB-C in**: **Direct**(기본값)는 컴퓨터가 보낸 소리를 도착하고 약 3 ms 뒤에 바로 잭으로 내보내요. Perfect'OS가 연주할 곳(USB 입력의 **MONITOR**가 켜진 MIDI 트랙의 **AUDIO**, Input Config의 모니터, 오디오 트랙의 입력, 루프)이 어디든, 거기서 갖게 될 레벨과 팬으로, 이펙트 없이요. **Tracks**는 그것들을 거쳐서 이펙트와 함께, 약 8 ms 늦게 재생해요. **Direct level**: −24에서 +6 dB를 더해요(0 dB: **Tracks**만큼 커요). 그다음에 **MAIN VOLUME**을 지나요. 켜거나 끌 때, 뮤트할 때, 볼륨 노브를 돌릴 때는 몇 밀리초 동안 페이드돼요. 줄 아래에는 **DSP**, 오디오의 프로세서 부하(끊김은 호박색)와 **PDC**, 플러그인이 필요로 할 때 플러그인 딜레이 보정이 소리를 얼마나 붙잡아 두는지가 나와요. |
| **SAMPLING** | **Recall length**(25초, 1분, 2분, 4분: Audio Recall이 얼마나 거슬러 올라가는지. [킷과 샘플링](kits-and-sampling.md#audio-recall과-resample) 참고), Audio Recall의 다른 설정, Free 테이크가 저절로 끝나는 때, 무음으로 치는 레벨(**Silence below**) |
| **MIDI** | MIDI Config([MIDI와 싱크](midi-and-sync.md) 참고) |
| **SYSTEM** | MPC의 상태: 프로세서 부하, 오디오 끊김, 카드 공간, 플러그인 부하. **USB HOST**: Minus/Plus로 USB-C 포트를 MIDI 컨트롤러와 다른 USB 기기를 위한 USB 호스트로 만들어요(포트는 전원을 주지 않아요. 전원이 있는 허브나 자체 전원이 있는 기기를 쓰세요). 포트는 마지막으로 누르고 1초 뒤에 바뀌고, 앞서 바뀐 뒤 최소 2초가 지나야 바뀌어요. On인 동안에는 컴퓨터와의 USB 오디오, MIDI, 파일 접근이 꺼져요. 시작할 때마다 Off예요. 오디오와 MIDI를 하나로 합친 기기(예를 들면 M-VAVE FM-1)는 양쪽으로 동작해요. 그 기기의 MIDI는 MIDI Config의 **USB** 포트이고, Input Config의 **USB** 소스는 기기의 이름으로 그 오디오를 녹음해요. **DEVICES**: 첫 번째 기기의 이름과 나머지 개수. **Push**는 **USB DEVICE**를 열어요. 오디오 기기의 입력과 출력 미터, **K1 OUT TO**(메인 믹스를 **Jacks**, 기기, **Both** 중 어디로), **K2 OUT LEVEL**(**MAIN VOLUME** 뒤에서 −24에서 +6 dB), **K3 IN GAIN**(기기가 보내는 소리에 −24에서 +24 dB)이에요. **Minus**/**Plus**는 마지막으로 돌린 카드를 움직이고, 기기가 둘 이상이면 휠이 다른 기기를 골라요. 카드는 기기 이름별로 기억돼요. **NETWORK**: USB 이더넷 어댑터나 iPhone이 준 주소, 또는 무엇을 기다리는지(**No adapter**, **No cable**, **Tap Trust on the iPhone**, **Turn on Personal Hotspot**, **Connecting**). **Push**하면 **NETWORK**가 열리고 웹 페이지의 주소와 **PIN**이 나와요. **B3 NEW PIN**은 새 PIN을 만들고 모든 브라우저를 로그아웃시켜요([USB 이더넷 어댑터](projects-and-files.md#usb-이더넷-어댑터)와 [iPhone의 인터넷](projects-and-files.md#iphone의-인터넷) 참고). **FILE SHARING**: **Minus**/**Plus**로 USB-C의 컴퓨터에 카드를 네트워크 드라이브로 보여 주는 것을 켜거나 꺼요([프로젝트와 파일](projects-and-files.md#파일-공유) 참고). **RESET**: **Push**를 누른 다음 **B3**를 누르면 모든 설정을 공장 값으로 되돌리고, **B1**은 그대로 둬요. 프로젝트, 별표한 사운드, Basic 또는 Full은 그대로 남아요. **B3**는 버전, 사이트 **perfectos.cparfait.ovh**, Perfect'OS의 바탕이 된 것(Kerem Kilic의 Melodee, Ellic Studio)과 그 위에 만들어진 것, 라이선스(AGPL-3.0)를 보여 줘요. |

![PADS의 SLICE FADE](../../images/screens/settingsslicefade.png)

![SEQ](../../images/screens/settingsseq.png)

![AUDIO](../../images/screens/settingsaudio.png)

![SYSTEM: USB HOST와 DEVICES](../../images/screens/about.png)

![USB DEVICE: FM-1의 미터와 카드](../../images/screens/usbdevice.png)

설정은 모든 프로젝트에서 같아요. 샘플레이트를 바꾸면 오디오가 다시 시작되는 동안 재생이 1초쯤 멈춰요.

Perfect'OS는 설정을 카드의 `PerfectOS/settings`에 보관해요. Settings 밖에서 정한 다음 것들도 거기에 보관돼요.

- **Full Level**(**SHIFT** + **Pad 1**), **Count-In**(**SHIFT** + **Pad 4**), **Rec Quantize**(**SHIFT** + **Pad 10**)
- 메트로놈의 켜기 또는 끄기와 레벨
- Input Config
- 별표한 사운드
- 샘플 브라우저의 **PREVIEW** 켜기 또는 끄기와 레벨(페이더)
- 샘플의 스템에서 **BEST**(**B2**)
- Chop의 **TO PADS**가 슬라이스를 연주하는 방식: **POLY**, **MONO**, **THRU**, **KIT**
- 마지막으로 고른 Chop 종류(Chop의 **K3**)
- LEARN에서 끝낸 코스

## Basic과 Full

첫 Settings 페이지에서 **K1**(**FEATURES**)은 **Basic**과 **Full** 사이를 바꿔요. 새로 설치한 Perfect'OS는 시작하기 더 쉬운 **Basic**으로 시작해요. 모든 페이지가 필요하면 Full로 바꾸세요. 이전에 설치한 것은 설정이 그대로예요.

**Full**은 모든 페이지를 보여 줘요. **Basic**은 기본 앱의 페이지에 트랙, 플러그인, 믹서, Song을 더해서 보여 줘요. 바꿔도 아무것도 지워지거나 바뀌지 않아요. 프로젝트에 들어 있는 것은 계속 재생되고, Full에서 다시 보여요.

| 영역 | Basic에서 빠지는 것 |
| --- | --- |
| MENU의 **GO** | **MOTION**과 **LOOPER**. 다른 장소는 패드가 그대로예요. |
| MENU의 **HERE** | **LOOPER**, **FREEZE**, **FOLLOW TO ALL** |
| **SEQ** | **B3**(**MOTION**, **MOD**, **MACRO**). 클립에 Motion이 있으면 빠지지 않아요. 팔로 액션과 **VARY**. |
| 믹서 | **EQ**, **COMP**, **FX**, 서브믹스. **SENDS**는 센드 A, **SHIFT** + **K1**은 팬, 페이더는 레벨을 그대로 가져요. |
| 킷 패드의 **SAMPLE** 페이지 | **LAYERS**, **COLOUR**, **FOLLOW**, **CLOUD**, **SENDS**, 킷 필터(**FILTER**에서 **SHIFT**). 기본 앱의 일곱 페이지는 남아요. Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env, 패드의 **FX**, 킷의 **MIDI FX**예요. |
| **LOOP** | Looper: **LOOP**를 누르고 있기, **LOOP** + **16 LEVELS**. **LOOP**를 짧게 누르면 여전히 마지막 패드를 루프해요. |

Basic에서도 자기 키로 여전히 동작하는 것이 있어요. 모든 트랙 종류, Step Edit의 **TRIG**와 **EUCLID** 카드, 굳히기(플러그인 트랙에서 **SAMPLE RECORD**, 그다음 **B3**), 오토 샘플러, 샘플의 스템(**TRIM**에서 **SHIFT** + **B3**), Song의 스템과 MPC 내보내기, 버스의 이펙트 체인이에요.

## 언어

**SCREEN**의 **Language**는 레슨 언어를 정해요. **English**(기본), **Français**,
**Deutsch**, **Italiano**, **Español**, **Polski**, **Chinese**, **Japanese**,
**Korean**, **Nederlands**, **Russian**, **Ukrainian**, **Portugues**이에요. 레슨
음성, LEARN의 코스 제목, 페이지의 도움말(**HELP**)이 이 언어를 따라요. 나머지 화면은 English로 남아요. 바꾸려면 그
줄에서 엔코더를 누르거나 **K1**을 돌리세요.

Perfect'OS는 처음 시작할 때 언어를 물어봐요. LEARN의 **B2**로도 바꿀 수 있어요([레슨 언어](basics.md#레슨-언어) 참고).

**Language at start**(처음에는 **On**)는 시작할 때마다 언어 카드를 국기와 함께 보여 줘요. 이 카드에서 **B2**(**AT START**)를 누르면 **Off**가 돼요. 다시 보려면 여기서 **On**으로 되돌리세요.

## 사용 기록

첫 Settings 페이지에서 **K2**(**USAGE LOG**)는 사용 기록을 켜거나 꺼요. 켜기 전까지는 꺼져 있어요.

켜면 Perfect'OS는 손이 한 일을 카드의 `PerfectOS/Usage`에 있는 파일에 써요. 연 페이지, 페이지에서 아무 일도 하지 않은 누르기와 돌리기, 실행 취소, MENU에서 고른 것, 레슨 단계예요. 프로젝트, 샘플, 플러그인, 파일의 이름은 쓰지 않아요. Perfect'OS를 시작할 때마다 새 파일이 시작돼요. Perfect'OS가 어디서 쓰기 어려운지 알려 주려면 개발자에게 이 파일을 보내 주세요. 소스의 `tools/usage_report.py`가 파일에 든 것을 보여 줘요.

## 화면 보호기

**Screensaver**를 정하면, 컨트롤을 쓰지 않은 채 그 시간이 지났을 때 Perfect'OS 로고가 화면에서 튕겨 다녀요. 모서리에 닿을 때마다 색이 바뀌고, 화면은 밝기 단계에서 둘째로 낮은 단계로 어두워져요. 시퀀서가 재생 중이거나, 샘플 테이크가 준비되었거나 녹음 중이거나, 렌더가 돌아가는 동안에는 시작되지 않아요. 아무 버튼, 노브, 패드, MIDI 노트든 누르면 페이지가 돌아오고, 그 동작도 함께 해요. 기본은 꺼짐이에요.

**Screensaver art**는 튕기는 것을 정해요. **Logo**, 또는 **Cover**(고른 트랙의 킷이나 키그룹의 커버. [익스팬션과 커버](kits-and-sampling.md#익스팬션과-커버) 참고)예요. 커버가 없는 트랙은 로고를 보여 줘요.

## Palette와 Font

**SCREEN**에서 **Palette**나 **Font**를 **Push**로 누르면 선택지가 카드로 나와요. **Data** 휠을 돌리거나(또는 **−**/**+**를 눌러) 카드 사이를 움직이세요. 움직일 때마다 화면 전체가 바뀌어서 각각을 페이지에서 볼 수 있어요. **Push**나 **B3 KEEP**을 눌러 정하거나, **B1 BACK**을 눌러 쓰던 것으로 돌아가세요.

Palette: NIGHT(기본), DAY, CONTRAST, SUNSET, OCEAN, NEON, CANDY, LO-FI, LCD. LCD는 옛 샘플러의 백라이트 LCD 같아요. 회색빛 초록 화면에 어두운 글자, 색은 없고 항상 Melodee Pixel 글꼴이에요. 트랙은 모든 팔레트에서 자기 색 계열을 지켜서 1번 트랙은 늘 코랄이에요. DAY와 CANDY에서는 밝은 화면에서 읽히도록 색이 더 어두워요. 패드는 자기 색을 그대로 지켜요.

Font: Rubik(기본), Inter Tight, Atkinson, Space Grotesk, IBM Plex, Manrope, 그리고 픽셀 글꼴 둘, Melodee Pixel과 VT323. Melodee Pixel은 격자의 정수 배 크기로만 그려져서 가장자리가 선명해요.

![Palette 카드](../../images/screens/settingspalette.png)

## Screen Mirror

어느 펌웨어에서나 가장 쉬운 방법은 컴퓨터 브라우저에서 **http://perfectos.local**을 여는 거예요. **Device** 탭 맨 위에 MPC 화면이 실시간으로 나와요. MPC에서는 정할 것이 없어요.

**SCREEN**에서 **Screen mirror**를 켜면 USB-C로 연결한 컴퓨터에 MPC 화면을 보여 줄 수 있어요. 펌웨어 1.3.0.12에서 MPC는 USB 카메라가 돼요. 펌웨어 1.4에서는 대신 USB-C 네트워크로 화면을 보내요. [네트워크로](#네트워크로펌웨어-14)를 보세요.

### 카메라로(펌웨어 1.3.0.12)

USB-C로 연결한 컴퓨터는 MPC를 **MPC Sample**이라는 카메라로 인식해요. 어느 카메라 앱(QuickTime Player, OBS, 화상 통화)에서든 이 카메라를 고르면 화면이 나와요. Mac, Windows, Linux 컴퓨터와 USB-C가 있는 iPad는 받을 수 있고, iPhone은 USB 카메라를 받지 않아요.

**Resolution**은 컴퓨터가 받는 화면 크기를, **Frame rate**는 1초에 몇 장인지(30 또는 60)를 정해요. 각 크기는 화면을 정수 배로 키운 것이라서 픽셀이 선명한 정사각형으로 남아요.

| 해상도 | 배율 | 30 fps | 60 fps |
| --- | --- | --- | --- |
| 320 x 240 | 1 | 비압축 | 비압축 |
| 640 x 480 | 2 | 비압축 | JPEG |
| 1280 x 720 | 3, 양옆에 검은 띠 | JPEG | JPEG |
| 1280 x 960 | 4 | JPEG | JPEG |

비압축 화면은 픽셀까지 정확해요. JPEG는 USB가 비압축으로 나를 수 없는 곳에서 써요. 화면은 같은 간격으로 나가고, MPC 화면보다 두 프레임쯤 늦어요. 앱에서 화면이 흐리게 보이면 더 큰 크기를 고르세요. 그러면 앱이 덜 늘려요.

켜져 있는 동안 줄 아래에 나와요. **READY**(컴퓨터가 카메라를 잡았어요), **LIVE**(앱이 보여 주고 있어요), **CARD MOUNTED**(카드가 컴퓨터에 마운트된 동안 카메라가 멈췄다가 그 뒤에 돌아와요). 켜거나 끄거나 해상도를 바꿀 때 USB 오디오, MIDI, 네트워크가 1초쯤 끊겨요.

앱이 카메라를 보여 주는 동안 MPC는 카메라를 절대 뽑지 않아요. 그때 끄거나 해상도나 프레임 속도를 바꾸면, 줄 아래에 **IN USE**가 나오고 그 앱에서 카메라를 닫을 때까지 기다려요. SD 카드 접근은 **CAMERA IN USE**라고 하고 시작되지 않으며, 새 샘플레이트는 카메라를 닫은 뒤에 컴퓨터에 닿아요. 앱이 카메라를 보여 주는 동안 Perfect'OS가 다시 시작하면 화면이 잠깐 멈췄다가 이어져요.

![SCREEN의 Screen Mirror](../../images/screens/settingsmirror.png)

### 네트워크로(펌웨어 1.4)

펌웨어 1.4는 앱이 카메라의 커널 드라이버를 불러오지 못하게 해요. 그래서 MPC는 대신 USB-C 네트워크로 화면을 비디오 스트림으로 보내요.

- 컴퓨터의 브라우저에서 **perfectos.local/mirror**를 여세요. 화면이 창을 채우고 픽셀은 선명하게 유지돼요. 구석에 OBS 설정 순서와 스트림 주소가 있어요. 주소를 누르면 복사돼요. 마우스를 가만히 두면 구석이 숨고, 마우스를 움직이면 다시 나와요.
- OBS에서는 **Media Source**를 추가하고 **Local File**을 끈 다음 입력으로 `http://perfectos.local:8090/stream.mjpg`를 붙여 넣으세요. 픽셀을 선명하게 하려면 소스를 우클릭해서 **Scale Filtering** > **Point**를 고르세요. VLC도 같은 주소로 열어요(**File** > **Open Network**).

[USB 이더넷 어댑터](projects-and-files.md#usb-이더넷-어댑터)나 [iPhone의
인터넷](projects-and-files.md#iphone의-인터넷)을 쓸 때는 PIN을 입력한
브라우저에서 **perfectos.local/mirror**를 여세요. OBS와 VLC는 PIN을 입력할 수
없어서 USB-C 케이블이 필요해요.

QuickTime Player나 화상 통화처럼 카메라만 받는 앱은 이 화면을 보지 못해요. OBS의 **Virtual Camera**가 그런 앱에 넘겨 줄 수 있어요.

**Resolution**과 **Frame rate**는 위와 같이 동작해요. 모든 크기가 JPEG예요. MPC는 브라우저나 앱이 보고 있을 때만, 그리고 화면이 바뀌었을 때만 직접 화면을 만들어요. 줄 아래에 **READY**(보는 사람이 없어요) 또는 **LIVE**(브라우저나 앱이 보여 주고 있어요)와, 오른쪽에 주소가 나와요. 켜거나 끄거나 해상도를 바꿀 때 다시 연결되는 것은 없어요. USB 오디오와 MIDI는 계속돼요.

---

Previous: [Beat-Train](beat-train.md) · [Contents](../GUIDE.md) · Next: [끝내기와 문제 해결](exit-and-troubleshooting.md)
