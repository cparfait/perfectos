# 플러그인

Previous: [킷과 샘플링](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [악기 트랙과 MIDI 트랙](instrument-and-midi-tracks.md)

Perfect'OS는 VST3, LV2, CLAP, VST2 플러그인과 악기, 이펙트를 호스팅해요. CLAP과
64비트 VST2 플러그인은 [MIDI FX](#midi-fx-플러그인)로도 쓸 수 있어요.
Perfect'OS는 Ableton Move용 신스와 이펙트인 [Schwung 모듈](#schwung-모듈)도
연주해요.

## 어떤 플러그인이 돌아갈까요

플러그인은 카드의 `PerfectOS/Plugins`에 넣어요(최상위의 `PerfectOS` 폴더
안에 있는 `Plugins` 폴더예요). 하위 폴더는 어디든 괜찮아요. 이전 버전은 카드
최상위의 `Plugins` 폴더를 읽었어요. 그 안의 내용을 `PerfectOS/Plugins`로
옮기세요. 이전 버전으로 저장한 프로젝트도 그 폴더에서 플러그인을 찾아요.

플러그인 선택 화면은 `PerfectOS/Plugins`에서 열리고(헤더에 **PLUGINS**라고
나와요), 그다음부터는 마지막에 있던 폴더와 행에서 열려요. 악기와 이펙트는 각자
자기 폴더를 기억하고, MIDI FX 목록은 따로 된 목록이에요. 다시 시작하면 선택
화면은 다시 맨 위에서 시작해요. **B1** (**BACK**)을 누르면 카드 맨 위까지 한
폴더씩 올라가서, 카드의 다른 곳에 있는 플러그인도 불러올 수 있어요. 카드 맨
위에서는 헤더에 **CARD**가 나오고 **B1**은 **CANCEL**로 바뀌어요.

Perfect'OS는 MPC의 ARM 프로세서용으로 만든 플러그인을 불러와요.

- `Contents/aarch64-linux/` 빌드가 있는 VST3 번들.
- 64비트 ARM Linux (aarch64)용으로 만든 LV2 번들(`.lv2` 폴더).
- 64비트 ARM Linux (aarch64)용으로 만든 CLAP 플러그인(`.clap` 파일).
  Surge XT는 데이터 폴더가 필요해요. `SurgeXTData` (같은 버전의 Surge XT
  소스에 있는 `resources/data` 폴더)를 `Surge XT.clap` 옆에 두세요. 없으면
  Surge XT에 프리셋과 웨이브테이블이 없어요.
- `Maker - VST - Name`이라는 이름의 MPC 플러그인 폴더: `-mpc-sdk.zip`의
  폴더(Akai의 플러그인 형식이고 `plugin.json`이 있어요), 또는
  [Open MPC](https://open-mpc.github.io) 폴더(`plugin-meta.xml`이 있는 VST2
  `.so`)예요. 폴더에 64비트 빌드가 있으면 Perfect'OS가 그것을 열고, 없으면
  32비트 빌드를 열어요. 플러그인의 데이터(샘플, 스킨, 프리셋)는 카드에서
  읽어요. MPC Sample 1.4가 읽는 카드 최상위의 `VST2 Plugins`에 둔
  플러그인도 불러와요. **B1** (**BACK**)으로 카드 맨 위까지 올라가서
  `VST2 Plugins`를 열어요.
- 64비트 ARM (aarch64) 또는 32비트 ARM (armv7)용 VST2 `.so` 파일. 32비트
  플러그인은 별도의 브리지 프로세스에서 돌아가요. 하나가 멈춰도 브리지만
  멈춰요.

상용 플러그인 대부분은 Linux ARM 빌드가 없어요. 선택 화면에는 돌아가지
않는 플러그인이 이유와 함께 흐리게 나와요.

Perfect'OS는 플러그인이 자주 필요로 하는 라이브러리를 플러그인 파일 옆에
함께 갖고 있어요. libsndfile, libsamplerate, FFTW예요. 다른 라이브러리가
필요한 플러그인은 열 때 **MISSING LIBRARY**가 나와요.

Melodee 신스는 Open MPC 플러그인이에요.

| 플러그인 | 소리 |
| --- | --- |
| **Melodee Poly** | 싱크와 노이즈가 있는 오실레이터 두 개, 4폴 래더 필터, 엔벨로프 두 개, LFO, 폴리 모드, 글라이드, 유니즌, 드리프트. 8보이스. |
| **Melodee PD** | 파형 8개의 페이즈 디스토션, 라인 두 개, DCW와 DCA 엔벨로프. 8보이스. |
| **Melodee Chip** | 링과 싱크가 있는 칩 보이스, 펄스 폭 LFO, 크러시, 멀티모드 필터. 6보이스. |

모두 기본 프리셋, 패드 압력, 자체 모드 매트릭스가 있어요. 무료로 내려받을 수
있어요. [Melodee Poly](https://github.com/keremimo/mpc-vst-melodee-poly/releases/latest), [Melodee PD](https://github.com/keremimo/mpc-vst-melodee-pd/releases/latest),
[Melodee Chip](https://github.com/keremimo/mpc-vst-melodee-chip/releases/latest)이에요. 각 릴리스에서
`-mpc-sample.zip`을 내려받아 `PerfectOS/Plugins`에 복사하세요. 다음에
플러그인 선택 화면이 열릴 때 Perfect'OS가 zip을 풀고, zip을 지우고,
플러그인 폴더(예를 들어 `Ellic Studio - VST - Melodee Poly`)를 목록에
올려요. 풀 수 없는 zip은 흐리게 남고 **Won't unzip**이 나와요(카드에 자리가
없으면 **Card full**). 카드의 다른 폴더에 있는 zip은 그대로 둬요. 다른 MPC
플러그인 릴리스도 같은 방법으로 설치해요. 그 `-mpc-sdk.zip`을
`PerfectOS/Plugins`에 복사하세요.

카드를 빼지 않고 플러그인을 설치하려면, MPC를 USB-C로 컴퓨터에 연결하고
Perfect'OS가 실행 중일 때 **http://perfectos.local** (또는
**http://192.168.155.1**)을 열어요. **기기**에서 `-mpc-sample.zip`을
**플러그인**에 놓고 **설치**를 눌러요. Perfect'OS가 `PerfectOS/Plugins`에
풀고 헤더에 **Plug-in installed**가 나와요. 열려 있는 플러그인 선택 화면에는
바로 나타나요. 플러그인을 지우려면 **설치됨** 아래에서 그 행의 삭제
버튼을 눌러요. 같은 페이지에서 Perfect'OS도 업데이트해요. 릴리스 zip을
**업데이트**에 놓고 **보내기**를 누른 다음 MPC에서 **INSTALL**을 눌러요. 페이지의
**첫걸음**과 **설명서** 탭에 이 안내서가 들어 있어요.

트랙이 쓰는 플러그인의 새 빌드는 저절로 이어받아요. 카드의 옛 파일 위에
복사하면(이 페이지에서, 카드 접근으로, 또는 다른 방법으로) 복사가 끝나고
잠시 뒤 Perfect'OS가 같은 소리 상태로 다시 열어요. 헤더에 플러그인 이름과
**RELOADED**가 나와요. 플러그인이 열리는 동안 그 트랙은 조용해요.
Perfect'OS는 플러그인 자신의 파일(번들의 라이브러리)만 보고 옆의 폴더들은
보지 않아요. 그 폴더들을 바꾼 뒤에는 **SAMPLE SELECT**로 플러그인을 다시
골라요.

### 플러그인 더 받기

Perfect'OS는 Ellic Studio의 목록에서 플러그인을 내려받아요. Melodee 신스, MPC
Plaits, Neural Amp Modeler, 그리고 패널이 있는 GreasyCratez의 이펙트예요.
목록에는 서명이 있고, Perfect'OS는 무엇이든 설치하기 전에 서명과 내려받은 파일을
하나하나 확인해요.

MPC에 카드가 있고 인터넷이 돼야 해요. 컴퓨터를 통하거나([컴퓨터의 인터넷
공유하기](#컴퓨터의-인터넷-공유하기) 참고), [USB 이더넷
어댑터](projects-and-files.md#usb-이더넷-어댑터)나
[iPhone](projects-and-files.md#iphone의-인터넷)을 통해서요.

**MPC에서**, 악기 슬롯이나 이펙트 슬롯의 플러그인 선택 화면을 여세요. 첫 목록의
끝에 **Get more**가 있어요. 거기서 엔코더를 누르면 MPC가 그 슬롯에 맞는
플러그인을 보여 줘요. GreasyCratez의 이펙트는 **GreasyCratez** 폴더에 있어요.

![Get more, 내려받는 중](../../images/screens/getmore.png)

- 엔코더를 돌려 목록을 움직여요. 누르면 플러그인 설명이 나오고, 다시 누르면
  돌아와요.
- **B3** (**INSTALL**)은 곡이 연주되는 동안 플러그인을 설치해요. 그 줄에 진행
  상황이 나와요.
- 설치되면 **B3**에 **LOAD**가 나와요. 선택 화면을 연 슬롯에 플러그인을
  불러와요.
- 다른 버전이 있으면 **B3**에 **UPDATE**가 나와요. 플러그인 폴더에 직접 넣은
  파일은 남아요.
- **B2** (**REMOVE**)는 확인한 다음 플러그인을 카드에서 지워요. 직접 넣은 파일이
  남는지 같이 지워지는지 질문에 나와요. 카드에 직접 복사한 플러그인은 그 파일도
  같이 지워져요. 남는다고 했는데 확인하기 전에 카드가 바뀌어서 지워지게 되면,
  아무것도 지우지 않아요. MPC에 **Card changed**나 **Not removed**가 나와요.
  **B2**를 다시 누르세요.
- **B1** (**BACK**)은 돌아가요.

**브라우저에서는** **http://perfectos.local**을 열고 **플러그인 추가** (Get more), 이어서
**Ellic Studio**를 클릭하세요. 검색하거나 **Instruments**, **Effects**,
**GreasyCratez**, **Installed**, **Updates**를 클릭해 목록을 좁혀요.
**Install**, **Update**, **Remove**는 MPC에서와 같고, **Update all**은
업데이트를 모두 설치해요. 카드에 직접 복사한 플러그인은 빼고요. 그런 것은 하나씩
**Update**를 클릭하세요. 플러그인은 MPC의 플러그인 선택 화면에서 불러오세요.

줄에 **Its panel is missing**이 나오면, 이펙트는 되지만 전용 화면이 없어요.
**Install again**을 클릭해 패널을 내려받으세요. MPC에서는 플러그인에서 엔코더를
누르고 **B3** (**INSTALL AGAIN**)을 누르세요.

**쓰고 있는 플러그인의 업데이트.** 업데이트하고 잠시 뒤 Perfect'OS가 설정을
그대로 두고 플러그인을 다시 열고, 헤더에 이름과 **RELOADED**가 나와요. 여는 동안
그 플러그인을 연주하는 트랙은 조용하고, 이펙트는 소리를 그대로 통과시켜요.

**쓰고 있는 플러그인의 삭제.** 열린 프로젝트는 플러그인을 다시 열어야 할
때까지(예를 들어 프로젝트를 다시 불러올 때) 계속 연주해요. 그다음 슬롯은 남고
**NOT INSTALLED**가 나와요. 악기는 조용하고, 이펙트는 소리를 그대로 통과시켜요.
프로젝트는 플러그인 설정을 간직해요. 다시 설치하고 프로젝트를 다시 불러오면
돌아와요.

인터넷이 없으면 MPC가 마지막으로 읽은 목록이 나오고, 얼마나 오래됐는지 알려
줘요.

## 플러그인 악기

1. **PAD BANK** + 패드로 빈 트랙을 골라요. Stage에 트랙 종류가 나와요.
   새 프로젝트는 트랙 1에서 열리고 트랙 종류가 나와요.
2. 엔코더를 **Plugin**까지 돌리고 눌러요. 플러그인 선택 화면이 열려요.
3. 엔코더를 플러그인까지 돌리고 눌러서 불러와요.

![플러그인 선택 화면](../../images/screens/plugins.png)

선택 화면은 플러그인마다 형식(VST3, LV2, CLAP, VST2, ARMV7, SCHWUNG)을 표시하고,
악기에는 건반을, 이펙트에는 슬라이더를 보여 줘요. 불러온 플러그인에는
체크 표시가 있어요. 플러그인이 여러 개 든 번들은 개수가 붙은 행 하나로
나와요. 눌러서 열어요. **K1**은 목록을 훌쩍 건너뛰어요.

**ERASE**는 커서 아래의 플러그인이나 폴더를 카드에서 지워요. Perfect'OS가
먼저 물어보고(**B3 DELETE**, **B1 CANCEL**) 실행 취소로는 되돌릴 수 없어요.
열려 있는 프로젝트가 쓰는 플러그인은 지워지지 않아요. 데이터가 함께 있는
플러그인(패치가 있는 Surge XT)을 지우려면 그 폴더를 지우세요. MIDI FX
목록에서 핀이 있는 행에 **ERASE**를 쓰면 플러그인을 목록에서만 빼요
([MIDI FX 플러그인](#midi-fx-플러그인) 참고).

**Stopped Perfect'OS**가 행에 나오면: 선택 화면이 그 플러그인을 보는 동안
Perfect'OS가 멈췄다는 뜻이에요. 선택 화면은 그 플러그인을 저절로 다시
열지 않아요. 눌러서 불러오는 건 여전히 돼요. 열리면 행이 전처럼 나와요.

![열려 있는 플러그인 번들](../../images/screens/pluginsbundle.png)

트랙의 플러그인을 바꾸려면 트랙에서 **SAMPLE SELECT**를 눌러요.

Stage의 **PRESETS** 페이지에서 **K1**–**K3**은 어떤 플러그인에서든
**FILTER**, **ECHO**, **SPACE**예요
([플러그인 트랙의 Stage](instrument-and-midi-tracks.md#플러그인-트랙의-stage)
참고).

**EDIT**: 플러그인을 고르면 Stage가 **EDIT**에서 열려요. **B1** 아래의 마지막
페이지예요. 자기 화면을 그리는 플러그인은 **B1** 아래 첫 번째 페이지인
**PANEL**에 그 화면을 보여 주고, 플러그인이 열리자마자 Stage가 거기로
옮겨 가요([플러그인의 전용 화면](#플러그인의-전용-화면) 참고).

![EDIT: 플러그인의 파라미터](../../images/screens/pluginedit.png)

- 이 페이지는 플러그인의 파라미터를 세 개씩 한 줄로 보여 주고, 각 파라미터가
  자기 포트 위에 있어요. **K1**, **K2**, **K3**이에요. 포트가 돌리는 줄은
  포트의 색으로 위로 올라와 있어요. 아직 파라미터 값에 닿지 않은 포트는
  흐리게 나오고, 포트가 있는 자리에 흰 점이 보여요.
- 플러그인의 파라미터는 페이지로 나뉘고, 이름이 왼쪽 위에 나와요. 오른쪽의
  점이 어느 페이지가 열려 있는지 보여 줘요. 페이지는 플러그인 자신의 것
  (Open MPC 플러그인의 스킨 탭, CLAP 플러그인의 페이지)이 먼저 나오고, 그다음
  파라미터 그룹이 나와요.
- 엔코더를 돌리면 다음 세 개 줄로 가요. **−** / **+**를 누르면 앞이나 뒤
  페이지로 가요.
- 엔벨로프(어택, 디케이, 서스테인, 릴리스)나 필터(컷오프와 레조넌스)가 있는
  페이지는 줄 위에 그림을 그려요.
- 페이지 파일로 페이지를 직접 정할 수 있어요. 어떤 파라미터를 어떤 순서로
  둘지, 더 짧은 이름, 그림까지요. 카드의 `PerfectOS/Plugin Pages/`에 넣어요.
  자체 페이지 파일을 가져오는 플러그인도 있고, Perfect'OS에는 Neural Amp
  Modeler용 파일이 있어요. 형식은
  [플러그인 페이지 파일](../../PLUGIN_PAGES.md)에 있어요.
- 페이지 파일은 스킨을 가져올 수 있어요. 제작자가 직접 그린 페이지 그림이고,
  노브와 슬라이더가 값에 따라 돌아가요. **K1**–**K3**이 돌리는 컨트롤에는
  포트가 값에 닿을 때까지 포트의 위치를 흰 점으로 보여 줘요. Settings >
  SCREEN > **Plug-in screens**를 끄면 모든 플러그인의 스킨과 플러그인
  자체 화면이 꺼져요.
- **SHIFT** + 엔코더는 마지막에 돌린 파라미터를 그 파라미터 자신의 값 하나씩
  옮겨요.
- **ERASE** + 포트는 그 파라미터를 플러그인의 기본값으로 되돌려요.
- **PRESETS**, **PANEL**, **EDIT**에서 **SHIFT**를 누르고 있으면 플러그인
  전용 키가 나와요. **SHIFT** + **B1** (**PLUG-INS**)은 **SAMPLE SELECT**처럼
  선택 화면을 열어요. **SHIFT** + **B2** (**PRESETS**)는 플러그인에 프리셋이
  있으면 그 목록을 열어요. 선택 화면에서 다른 플러그인을 고르면 트랙이나
  이펙트 슬롯에서 쓰던 플러그인이 곧바로 바뀌어요. **SHIFT** + **−**
  (실행 취소)로 예전 플러그인이 설정과 함께 돌아와요.
- 모든 플러그인은 Perfect'OS의 Play와 Stop, 템포, 곡 안의 위치를 들어요. 그래서
  플러그인 자체 시퀀서도 Perfect'OS가 연주하는 동안에만 연주돼요.
  **SHIFT** + **B3** (**TRANSPORT**)는 플러그인이 Play와 Stop을 들을지
  정해요. 기본적으로 불이 켜져 있어요. 자체 시퀀서나 아르페지에이터가 있는
  플러그인에서 트랙의 노트로만 연주하게 하려면 꺼요. 그래도 템포는
  따라가요.

**프리셋**: 엔코더를 프리셋까지 돌리고 눌러서 불러와요. 페이지가 열려 있어서
프리셋을 하나씩 차례로 연주해 볼 수 있어요. **K1**–**K3**은 여전히 **EDIT**에
나온 파라미터 세 개를 설정해요. **B1**은 뒤로 가요. Stage의 **PRESETS**
페이지에서 엔코더를 누르거나 **SHIFT** + **B2**를 누르면 같은 목록이
열려요. 프리셋을 불러올 때마다 실행 취소 한 단계예요. **SHIFT** + **−**
(실행 취소)는 플러그인이 다시 열린 뒤에 직접 고친 것까지 포함해서 그 전의
소리로 되돌려요.

![플러그인 프리셋](../../images/screens/pluginpresets.png)

프리셋을 폴더에 두는 플러그인(대부분의 CLAP 플러그인)은 폴더가 먼저 나오고,
폴더마다 안의 프리셋 개수가 붙어요. 눌러서 폴더를 열고, **B1**로 나와요.
불러온 프리셋과 그 프리셋이 든 폴더에 체크 표시가 있어요. 목록은 마지막에
고른 프리셋의 폴더에서 열려요.

![폴더에 든 프리셋](../../images/screens/pluginpresetfolders.png)

LV2 플러그인도 프리셋을 목록으로 보여 줘요. MPC 플러그인 폴더 자체의
프리셋 파일(`Presets` 폴더의 `.xpl` 파일)은 플러그인의 프로그램 뒤에
**Presets** 폴더로 나오고, 플러그인에 자체 프로그램이 없으면 맨 위에
나와요. 플러그인의 프로그램과 이름이 같은 프리셋 파일은 두 번 나오지
않아요. CLAP 플러그인의 프리셋과 MPC 플러그인의 프리셋 파일은 플러그인을
불러오고 잠시 뒤에 나와요. 그때까지 페이지에는 **LOOKING**이 나와요. 처음에는
Perfect'OS가 프리셋 파일을 모두 읽어서, 수천 개가 있는 플러그인은 시간이
걸려요. 읽은 내용을 `PerfectOS/Plugin Data/.cache`에 보관해서, 다음부터는
새 파일이나 바뀐 파일만 읽어요.

프로젝트가 플러그인마다 상태를 저장하니, 프로젝트를 불러오면 프리셋과 수정한
내용이 돌아와요.

## 드럼 머신 플러그인

소리에 이름을 붙이는 드럼 머신 플러그인(예를 들어 Open MPC 드럼 머신)은
트랙의 패드를 **Drums**로 맞춰요. 뱅크 A의 패드 1이 노트 36을 연주하고, MPC와
대부분의 DAW가 쓰는 드럼 랙 배치예요. 패드마다 연주하는 소리 이름이 나와요.
다른 드럼 플러그인은 **Keys**에서 **K3**을 Drums로 맞추세요.

![Drums 레이아웃의 Keys](../../images/screens/keysdrums.png)

## 플러그인 이펙트

이펙트 체인([이펙트 체인](mixer-and-effects.md#이펙트-체인) 참고)에서
이펙트 선택 화면을 열고 마지막 계열인 **Plug-ins**를 골라요. 트랙, 서브믹스,
버스, 입력, 마스터, 루프 체인에서 플러그인을 쓸 수 있어요.

![트랙 체인의 플러그인 이펙트](../../images/screens/rackplugin.png)

플러그인 이펙트의 슬롯에서 엔코더를 누르면 시트가 열려요. 프리셋이 있으면
**PRESETS**로 프리셋을 열어요. **TRANSPORT**는 플러그인 트랙 Stage의
**SHIFT** + **B3**과 같아요. 킷 패드의 자체 체인과 Knob FX에는 플러그인을
쓸 수 없어요.

자기 화면을 그리는 플러그인 이펙트는 슬롯 아래에 그려요
([플러그인의 전용 화면](#플러그인의-전용-화면) 참고).

플러그인 이펙트 안의 루프, 에코, 리버브는 곡이 멈춘 뒤에도 계속 울려요.
**STOP**을 다시 누르면 끝나요.

![플러그인 이펙트의 시트](../../images/screens/rackpluginsheet.png)

### 사이드체인

사이드체인 입력이 있는 플러그인 이펙트는 거기로 다른 트랙이나 버스를 들을 수
있어요. 예를 들어 3번 트랙의 다이내믹 EQ가 1번 트랙의 킥을 따라가게요.

1. 플러그인 이펙트의 파라미터를 여세요.
2. 엔코더를 마지막 줄 너머로 돌려 **SIDECHAIN** 페이지로 가세요.
3. **K1** (**KEY**)을 돌리세요: **Off**, 트랙 1-16, 또는 버스 A-D.

키 신호는 키를 쓰는 Compressor처럼 들어요. 트랙은 체인과 레벨을 지난 소리,
버스는 체인을 지난 소리예요. **KEY**가 **Off**면 사이드체인 입력은 조용해요.

| 형식 | 사이드체인 입력 |
| --- | --- |
| CLAP | 두 번째 오디오 입력 |
| 입력이 네 개인 VST2 이펙트(32비트 포함) | 입력 3과 4 |
| VST3, LV2 | 아직 없음 |

## MIDI FX 플러그인

플러그인은 트랙의
[MIDI FX](instrument-and-midi-tracks.md#midi-fx) 중 하나가 될 수 있어요.
트랙의 노트를 받아서 연주할 노트를 다시 보내요. 노트를 바꾸거나, 더하거나,
자기 노트를 연주할 수 있어요.

1. 킷, 또는 플러그인, 키그룹, MIDI 트랙의 Stage에서 **MIDI FX**가 나올
   때까지 **B2**를 눌러요.
2. **+** 위에서 엔코더를 눌러요.
3. 엔코더를 **Plug-ins**까지 돌리고 눌러요. MIDI FX 목록이 열려요.
4. 엔코더를 플러그인까지 돌리고 눌러서 불러와요. **B1** (**CANCEL**)로
   목록을 닫아요.

![MIDI FX 목록](../../images/screens/pluginsmidifx.png)

목록에는 `PerfectOS/Plugins`에 있는 플러그인 중 MIDI FX라고 밝힌 것이
있어요. 처음에는 Perfect'OS가 카드의 플러그인을 열어서 찾는데, 5초쯤
걸려요. 찾는 대로 행이 들어와요. 그다음부터는 새 플러그인과 바뀐
플러그인만 열어요.

**ALL PLUG-INS**는 마지막 행이에요. `Plugins` 폴더를 열어서, 목록에 없는 MIDI
FX를 고를 수 있어요. 거기서 고른 플러그인은 핀과 함께 목록에 추가돼요.
핀이 있는 행에서 **ERASE**를 쓰면 플러그인이 목록에서 빠져요. 파일은 카드에
남아요. 핀이 없는 행에서 **ERASE**를 쓰면 플러그인을 카드에서 지우고, 먼저
물어봐요. 프로젝트가 쓰는 플러그인은 지워지지 않고, 번들에 여러 개 든
플러그인 중 하나도 지워지지 않아요.

CLAP과 64비트 VST2 플러그인은 MIDI FX로 작동해요. VST3, LV2, 32비트 VST2
플러그인은 아직 안 돼요. **ALL PLUG-INS**에는 흐리게 나와요.

![슬롯 아래에 나온 MIDI FX 플러그인의 전용 화면](../../images/screens/stagemidifxplugin.png)

자기 화면을 그리는 플러그인은 슬롯 아래에 그려요. 그렇지 않은 플러그인은
파라미터를 세 개씩 보여 줘요. 엔코더를 돌리면 다음 세 개가 나와요.

| 컨트롤 | 동작 |
| --- | --- |
| **K1**–**K3** | 화면에 있는 파라미터 세 개 |
| **SHIFT** + **K1**–**K3** | 화면에 두 번째 값이 있으면 그 값들, 없으면 같은 세 개 |
| 엔코더 누르기 | 플러그인의 전체 페이지. **B2**를 누르면 닫혀요. |
| **SHIFT** + 엔코더 누르기 | 시트: **CHANGE**, **PRESETS** (플러그인에 프리셋이 있을 때), **BYPASS**, **TRANSPORT**, **MOVE LEFT**, **MOVE RIGHT**, **REMOVE** |
| **MUTE** 탭 | 플러그인 끄기 또는 켜기 |
| **ERASE** 탭 | 체인에서 플러그인 제거 |

전체 페이지에서는 엔코더, 엔코더 누르기, **−** / **+**가 플러그인의 것이에요.
Schwung 모듈의 전체 페이지에서는 **SHIFT** + 엔코더 누르기도 모듈의 것이에요.
시트는 MIDI FX 페이지에서 여세요. 페이지가 **MUTE**와 **ERASE** 탭을 받거나
패드에 불을 켤 수도 있어요(킷의 패드는 자기 불을 유지해요). 패드는 계속 트랙을
연주해요. 자기 화면이 없는 플러그인은 거기에 파라미터 페이지를 보여 주고, 누르면
페이지가 닫혀요.

**TRANSPORT**는 플러그인 트랙에서 **SHIFT** + **B3**이 하듯 플러그인이 Play와
Stop을 들을지 정해요.

- 플러그인은 Perfect'OS가 멈춰 있을 때도 자기 노트를 연주할 수 있어요. Stop은
  울리고 있는 노트를 끝내요. Stop을 따르지 않는 플러그인은 그 뒤에 새 노트를
  시작할 수 있어요. **BYPASS**, **REMOVE**, 트랙 뮤트로 조용하게 만들어요.
- 킷에서는 플러그인이 패드를 연주해요
  ([킷의 MIDI FX](instrument-and-midi-tracks.md#킷의-midi-fx) 참고).
- − **DELAY**가 있는 MIDI 트랙에서는 플러그인 자신의 노트가 클립의 노트만큼
  일찍 나가지 않을 수 있어요.
- 노트를 보내지 않는 플러그인은 트랙을 조용하게 만들어요. **ALL PLUG-INS**에서
  고른 악기나 오디오 이펙트가 그래요.
- 카드에 없거나 열리지 않는 플러그인은 노트를 그대로 통과시켜요. 프로젝트는
  그 플러그인의 설정을 기억해 둬요.
- MIDI FX 플러그인은 Perfect'OS의 샘플레이트로 돌아가요. 자기 시간을
  44.1 kHz로 세는 MPC 플러그인은 48이나 96 kHz에서 빠르게 돌아가요. Settings >
  AUDIO > **Sample rate**를 44.1 kHz로 맞추세요.

플러그인 제작자용: Sample Plugin SDK의
[MIDI FX](https://github.com/keremimo/sample-plugin-sdk/blob/main/docs/midi-fx.md)에
예제가 세 개 있어요. Octaver, Pulse, 킷을 연주하는 Drum Euclid예요.

## Perfect'OS와 함께 오는 플러그인

카드로 처음 시작할 때 Perfect'OS가 이 무료 플러그인들을 `PerfectOS/Plugins`에
넣어 줘요. 내려받을 게 없어요.

| 플러그인 | 용도 |
| --- | --- |
| **SLIP** (악기) | 페이더로 샘플을 스크래치해요. |
| **Orbit** (악기) | 패드 하나로 코드 전체를 연주해요. 스타일 100개, 아르페지오, 스트럼. 샘플이 필요 없어요. |
| **Melodee Poly** (악기) | 베이스와 패드를 위한 아날로그 스타일 신스예요. 프리셋이 있어요. |
| **Melodee PD** (악기) | 페이즈 디스토션 신스예요. 베이스, 일렉트릭 피아노, 스트링을 만들어요. |
| **Melodee Chip** (악기) | 게임기 소리예요. |
| **hdslave MoonBass** (악기) | 베이스 신스예요. |
| **hdslave TB-MPC-3-P-0** (악기) | 저절로 써지는 애시드 베이스 라인이에요. `hdslave TB-303` 폴더에 있어요. |
| **Rhythm Slicer** (이펙트) | 길게 누른 소리나 루프를 리듬으로 잘라요. **Speed**, **Cutoff**, **Space**가 있어요. |
| **Loopsy** (이펙트) | 최대 8레이어, 실행 취소, 테이프 노화가 있는 루퍼예요. |
| **Neural Amp Modeler** (이펙트) | 기타 앰프 캡처예요([Neural Amp Modeler](#neural-amp-modeler) 참고). |
| **HS Effects** (이펙트) | 새추레이터, 채널 스트립, 버스 컴프레서 등이 있어요([HS Effects](#hs-effects) 참고). |

- 지운 플러그인 폴더는 돌아오지 않고, 이미 넣어 둔 것은 바뀌지 않아요.
  Perfect'OS를 업데이트하면 더 새로운 버전이 들어와요.
- 각 플러그인의 라이선스와 매뉴얼은 그 폴더에 있어요. 모두 만든 사람들의
  작품이고, Perfect'OS는 그들이 만들거나 보증한 것이 아니에요.

**SLIP**으로 스크래치하려면:

1. 플러그인 트랙에 **SLIP**을 불러와요. 처음에는 비어 있어요.
2. 패드를 치고, 엔코더를 누르고, WAV 파일을 고르고, 다시 눌러서 그 패드에
   불러와요.
   브라우저에서 WAV 위에 멈추면 그 소리가 나요.
3. **SHIFT** + 패드 9를 누르고 엔코더를 **Mod Wheel**까지 돌려요. 페이더가 그대로
   기억해요(**B2**를 누르면 풀려요). 페이더가 꺼져 있으면 **B3**로 켜요.
   **SHIFT** + 패드 9로 페이지를 닫아요.
4. 패드를 누른 채 페이더를 움직여요.

Perfect'OS는 `PerfectOS/Samples/Instruments`에 **GeneralUser GS**도 넣어
줘요. S. Christian Collins가 만든 SoundFont이고, General MIDI 악기 128개와
드럼 킷이 들어 있어요. 브라우저에서 폴더처럼 열고 키그룹 트랙에 프리셋을
불러와요.

## HS Effects

**HS Effects**는 Henry Skillz가 만든 HenrySkillz D.S.B (Drums. Sample. Bass.)의
스튜디오 이펙트이고, MIT 라이선스예요. HS Saturator, HS Channel Strip,
HS Bus Compressor, HS Pump, HS Heat, HS Para EQ, HS Crush, HS Bass Focus,
HS Tube Strip이 들어 있어요.

시작할 때 Perfect'OS는 카드의 `PerfectOS/Plugins`에 `HS Effects.clap`을
복사해요. 아직 없거나 거기 있는 사본의 크기가 다르면(옛 버전이면) 복사해요.
이 이펙트들은 다른 플러그인 이펙트와 같은 곳에서 찾을 수 있어요. 이펙트
체인에서 이펙트 선택 화면의 **Plug-ins** 계열이에요.

Perfect'OS는 Henry Skillz가 만들거나 보증한 것이 아니에요. HS Effects의
출처는 소스의 `THIRD_PARTY.md`를 보세요.

## 플러그인의 전용 화면

일부 플러그인은 MPC Sample에 자기 페이지를 직접 그려요. Perfect'OS는
**B1**–**B3**을 그대로 두고 플러그인의 노브 위에는 아무것도 그리지 않아요.
포트가 값에 닿을 때까지는 플러그인이 포트의 위치를 보여 줘요.
**K1**–**K3**은 플러그인이 이름 붙인 파라미터 세 개를 돌려요. Knob FX가 켜져
있어도 전체 페이지에서는 **K1**–**K3**이 플러그인의 것이고, 페이지를 나가면
다시 Knob FX의 것이 돼요.

- **플러그인 트랙에서**: Stage의 **B1**은 **PANEL** (플러그인의 페이지),
  **PRESETS**, **EDIT** (Perfect'OS가 만든 파라미터 페이지)로 이어져요.
  **PANEL**이 먼저예요. 플러그인을 고를 때와 트랙으로 돌아올 때, 트랙은
  프리셋까지 포함해서 플러그인 자신의 페이지에서 열려요. 그 페이지에서는
  엔코더, 엔코더 누르기, **−** / **+**가 플러그인의 것이에요. 자체 목록이
  있는 페이지(플러그인 안의 이펙트 체인)는 **MUTE**와 **ERASE** 탭도 받을 수
  있어요. **MUTE**는 켜진 항목을 끄거나 켜고, **ERASE**는 그것을 지우고,
  **ERASE**는 가능한 동안 불이 켜져요. 패드와 함께 누르고 있는 **MUTE**는
  여전히 트랙을 뮤트해요. 플러그인이 직접 패드에 불을 켤 수도 있어요. 예를
  들어 어느 패드에 샘플이 있는지 보여 줄 때요. Perfect'OS 자신의 패드 기능
  (**MUTE** 누르고 있기, Pad FX, **SHIFT** 패드)은 평소처럼 불이 켜져요.

![PANEL: 플러그인의 전용 페이지](../../images/screens/stagepluginpanel.png)

- **이펙트로**: 체인에서 플러그인이 슬롯 아래 전체를 그리고, 카드는 없어요.
  누르면 전체 페이지가 열려요. **B3**이나 **SHIFT** + 누르기로 돌아가요(Schwung
  모듈의 페이지에서는 **B3**만 돼요). **SHIFT** + **B3** (**OPTIONS**)은 트랙,
  서브믹스, 버스, 루프, 마스터의 모든 이펙트에서처럼 슬롯의 시트를 열어요.

![플러그인 이펙트 자체의 스트립](../../images/screens/rackpluginscreen.png)

![누르면: 전체 페이지](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens**를 끄면: 모든 플러그인에
  Perfect'OS 자신의 페이지가 나와요.

Schwung 모듈의 페이지(메뉴, 목록, 최대 여덟 개의 노브)는 **PANEL**에서도,
이펙트의 전체 페이지에서도, MIDI FX의 페이지에서도 MPC 자체의 컨트롤로 다뤄요.

| 컨트롤 | 동작 |
| --- | --- |
| 엔코더 | 다음 페이지. 메뉴나 목록에서는 다음 줄 |
| 엔코더 누르기 | 아래에 있는 것을 열기: 메뉴, 목록, 페이지의 섹션 |
| **B1** | 메뉴, 목록, 섹션이 열려 있으면 **BACK**: 한 단계 위로. 맨 위에서는 **B1**이 원래 하던 일을 해요. |
| **K1**–**K3** | 페이지의 노브 세 개. 페이지 아래 카드에 이름이 나오고, 알약 표시가 어느 셋인지 알려 줘요: 1–3, 4–6, 7–8. 포트는 값에 닿아야 돌려요. 목록에서는 포트가 스크롤해요. 파일에서는 포트가 그 폴더의 파일을 열고, 포트를 1초 멈추면 가리키는 파일을 불러와요. |
| **−** / **+** | 앞이나 뒤의 세 개. 페이지에서도, 눌러서 연 그려진 페이지에서도 같아요. 마지막을 지나면 다음 페이지(첫 번째보다 앞은 이전 페이지). 메뉴나 목록에서는 한 줄. |
| **SHIFT** + 엔코더, 누르기, **K1**–**K3** | 모듈 자체의 **SHIFT** 기능 |

페이지가 이름을 물으면(검색이나 프리셋 이름) Perfect'OS의 이름 입력 화면이
열려요. **OK**는 이름을 페이지에 주고, **CANCEL**은 그대로 둬요. 이름 입력
화면에 다 담을 수 없는 글(악센트 글자나 31자 초과)은 대신 모듈 자체의 키보드가
열려서 잘리지 않아요. My Presets에 저장할 때는 여전히 모듈 자체의 키보드를 써요.
엔코더로 글자를 고르고, 눌러서 입력하고, **B1**로 취소해요.

플러그인 제작자용: [플러그인 화면](../../PLUGIN_SCREENS.md).

### 플러그인과 따로 설치한 화면

컴패니언 화면은 플러그인을 바꾸지 않고 VST2 플러그인에 전용 페이지를
줘요. 화면의 zip을 플러그인처럼 설치해요. **http://perfectos.local**의
**플러그인**에서, 또는 `PerfectOS/Plugins/`에 복사해요. Perfect'OS가 화면의
폴더를 카드의 `PerfectOS/Plugin Screens/`에 넣어요. 플러그인과 화면이 함께 든
zip은 둘 다 설치해요. 폴더를 직접 거기로 복사해도 돼요.

- 플러그인에 자체 화면이 없으면, 플러그인 자체 화면처럼 **PANEL**에
  나와요.
- Perfect'OS는 그 화면이 그 플러그인용인지, 화면이 쓰는 파라미터가 모두
  예상한 자리에 있는지 확인해요. 하나라도 아니면 Perfect'OS 자신의 페이지를
  보여 주고, 이유를 `PerfectOS/Plugin Screens/problems.txt`에 적어요.
- 멈춘 화면은 닫혀요. Perfect'OS의 페이지가 알림과 함께 돌아오고, 플러그인은
  계속 연주돼요.
- 화면의 폴더를 지우면 Perfect'OS의 페이지로 돌아가요. 프로젝트에는 화면이
  필요하지 않아요.

화면 제작자용: [컴패니언 화면](../../PLUGIN_COMPANIONS.md).

## Schwung 모듈

[Schwung](https://github.com/charlesvestal/schwung)은 Ableton Move의 모듈
시스템이에요. 그 신스, 오디오 이펙트, MIDI 이펙트를 Perfect'OS에서 연주해요.
MPC에서는 플러그인 선택 화면의 **Get more**에서, 또는 웹 페이지의 **Get more**
탭에서 설치하고, 플러그인처럼 고르면 돼요.

### 모듈 설치하기

1. MPC를 USB-C로 컴퓨터에 연결하고, 컴퓨터의 인터넷을 MPC와 공유하세요([컴퓨터의
   인터넷 공유하기](#컴퓨터의-인터넷-공유하기) 참고).
2. **http://perfectos.local**을 열고 **플러그인 추가** (Get more), 이어서 **Schwung**을
   클릭하세요. 탭에 Schwung의 카탈로그가 나와요.
3. 검색하거나 **Synths**, **Audio FX**, **MIDI FX**, **Installed**,
   **Updates**를 클릭해 목록을 좁혀요.
4. **Install**을 클릭하세요. 필요한 모듈이 먼저 설치돼요.

MPC는 모듈을 한 번에 하나씩 카드에 설치하고, 탭에 진행 상황이 나와요. 그동안
페이지를 닫아도 되고 계속 연주해도 돼요. 모듈을 설치, 업데이트, 삭제해도 곡은
멈추지 않아요. 카드가 MPC에 있을 때만 설치되고, SD card access가 카드를 컴퓨터에
빌려준 동안에는 안 돼요.

- **Update**는 모듈의 새 버전을, **Update all**은 전부를 설치해요. 모듈 폴더에
  직접 넣은 파일은 남아요.
- **Remove**는 확인한 다음 직접 넣은 파일까지 모듈 폴더를 카드에서 지워요.
  설치된 다른 모듈이 필요로 하는 모듈은 남으니, 그 모듈을 먼저 지우세요. 그
  모듈이 열려 있는 프로젝트는 닫을 때까지 계속 연주해요. 다시 열면 모듈의 슬롯은
  남고 조용하며 **NOT INSTALLED**가 나와요. 모듈을 다시 설치하고 프로젝트를 다시
  열면 설정과 함께 돌아와요.
- **Check again**은 카탈로그를 다시 읽어요. 인터넷이 없으면 MPC가 마지막으로
  읽은 카탈로그와 얼마나 오래됐는지가 나와요.

모듈은 찾고 설치할 때는 인터넷이 필요하지만 연주할 때는 필요 없어요. Radio
Garden처럼 인터넷을 직접 쓰는 모듈은 연주하는 동안 컴퓨터의 인터넷이 필요해요.

목록 아래의 **Install from a file**은 컴퓨터에서 내려받은 모듈 압축
파일(`.tar.gz` 또는 `.tgz`)을 받아요. 페이지에 끌어다 놓거나 클릭해서 고르세요.
MPC에 인터넷이 없어도 돼요. 필요한 다른 모듈은 같이 오지 않으니 그것도
설치하세요.

### MPC에서 설치하기

플러그인 선택 화면의 **Schwung** 폴더는 모듈이 하나도 없어도 끝에 **Get more**가
있어요. 거기서 엔코더를 누르면, 선택 화면을 연 슬롯에 맞는 Schwung 모듈이
나와요. 트랙의 악기 자리에는 신스, 이펙트 슬롯에는 오디오 이펙트, MIDI FX
슬롯에는 MIDI 이펙트예요. 이미 설치한 모듈도 목록에 있고, 끝에는 Move에서만 도는
것처럼 그 슬롯에서 못 도는 것이 있어요.

- 엔코더를 돌려 목록을 움직여요. 누르면 모듈 설명이 나와요. 무엇을 하는지, 만든
  사람, 버전, 필요한 것(직접 준비할 파일, 자체 Python과 그 크기, 먼저 설치되는
  다른 모듈)이에요. 엔코더를 돌려 더 읽고, 다시 누르면 돌아와요.
- **B3** (**INSTALL**)은 모듈을 설치해요. 그 줄에 진행 상황이
  나와요(**Downloading 1.3 of 3.4 MB**, 그다음 **Installing**). 곡은 계속
  연주돼요. 그동안 다른 것도 설치하면 차례를 기다려요(**Queued**). 목록을 나가도
  돼요. 끝날 때까지 헤더에 **Installing**이 나와요.
- 설치되면 같은 키에 **LOAD**가 나와요. 선택 화면을 연 슬롯에 모듈을 불러와요.
  저절로 불러오는 것은 없어요.
- 새 버전이 있는 모듈은 **B3**에 **UPDATE**가 나와요.
- **B2** (**REMOVE**)는 확인한 다음 설치된 모듈을 카드에서 지워요. 설치된 다른
  모듈이 필요로 하는 모듈은 남아요. MPC가 어느 것인지 알려 주니 그것을 먼저
  지우세요. 그 모듈을 연주 중인 프로젝트는 웹 페이지에서 지웠을 때처럼 동작해요.
- **B1** (**BACK**)은 선택 화면으로 돌아가요.

Move에서만 돌거나 MPC에서 돌지 않는 모듈은 회색이고, 열면 이유가 나와요. 설치
키가 없어요.

인터넷이 없으면 MPC가 마지막으로 읽은 카탈로그가 나오고, 얼마나 오래됐는지 알려
줘요. 이때 **INSTALL**은 MPC를 온라인으로 만드는 방법을 알려 줘요. USB 케이블을
꽂고 컴퓨터의 인터넷을 공유하면 돼요(아래). **TRY AGAIN**은 다시 시도해요.
카탈로그를 한 번도 안 읽었으면 목록에 같은 단계가 나와요.

카드가 없으면 **Get more**에 **Needs a card**가 나와요. 모듈은 카드에 보관해요.

### 컴퓨터의 인터넷 공유하기

MPC에는 Wi-Fi가 없어요. USB-C로 연결한 컴퓨터를 통해 온라인이 돼요. 공유는 한
번만 켜면 돼요. MPC에 인터넷이 없으면 **Get more** 탭에 이 단계가 나와요.

MPC의 USB 네트워크에만 공유하세요. Wi-Fi에도 같이 공유하거나 브리지로 만들지
마세요. 공유하는 네트워크의 모든 기기가 MPC에 접근할 수 있게 돼요.

**macOS**

1. **System Settings**, **General**, **Sharing**을 차례로 여세요.
2. **Internet Sharing** 옆의 **i**를 클릭하세요.
3. **Share your connection from**에서 Mac이 온라인인 방법(Wi-Fi 등)을 고르세요.
4. **To devices using**에서 MPC를 꽂았을 때 생긴 USB 네트워크만 켜세요.
5. **Done**을 클릭하고 **Internet Sharing**을 켜세요.

**Windows**

1. Windows+R을 누르고 `ncpa.cpl`을 입력한 뒤 Enter를 누르세요.
2. 컴퓨터가 온라인에 쓰는 연결(Wi-Fi 등)을 마우스 오른쪽으로 클릭하고
   **Properties**를 고르세요.
3. **Sharing** 탭에서 **Allow other network users to connect through this
   computer's Internet connection**에 체크하세요. **Bridge Connections**는 쓰지
   마세요.
4. **Home networking connection**을 물으면 MPC를 꽂았을 때 생긴 USB 네트워크를
   고르고 **OK**를 클릭하세요.

**Linux**

1. 네트워크 설정을 열고 MPC를 꽂았을 때 생긴 유선 연결을 찾으세요(대부분의
   데스크톱에서는 `nm-connection-editor`에 나와요).
2. **IPv4** 설정에서 방식을 **Shared to other computers**로 맞추고 저장하세요.
3. 그 연결을 껐다 켜거나, 케이블을 뽑았다 다시 꽂으세요.

MPC는 1분쯤 안에 인터넷을 찾아요. 탭의 **Try again**은 바로 확인해요.

- 공유를 켜거나 끄면 케이블에서 컴퓨터의 주소가 바뀌어요. 어느 쪽이든
  **http://perfectos.local**은 열리지만, 바뀐 뒤 1분쯤 걸릴 수 있어요. Mac이
  공유하는 동안에는 **http://192.168.155.1**이 안 열려요.
- 공유를 끄면 Mac이 케이블에서 주소 없이 남을 수 있어요. 그러면 Perfect'OS가
  30초쯤 안에 MPC의 USB 네트워크를 한 번 껐다 켜요. 케이블을 뽑았다 꽂는 것과
  같아요. 그래도 perfectos.local이 안 열리면 [문제
  해결](exit-and-troubleshooting.md#문제-해결)을 보세요.
- 컴퓨터가 공유하는 동안 웹 페이지는 그 컴퓨터에만 응답해요. 파일 공유와, 켜 둔
  네트워크 Screen Mirror는 컴퓨터가 공유하는 네트워크의 모든 기기에 응답해요.
  컴퓨터의 주소를 흉내 내도록 만든 기기는 그래도 페이지에 닿을 수 있어요.

### 모듈 연주하기

설치한 모듈은 플러그인 선택 화면 **PLUGINS** 맨 위의 **Schwung** 폴더에 있어요.
**Synths**, **Audio FX**, **MIDI FX**가 있고, 그 종류가 하나라도 설치돼 있을
때만 나와요. 줄에는 **SCHWUNG**이 나와요.

- 신스는 트랙의 악기예요. [플러그인 악기](#플러그인-악기)처럼 고르세요.
- 오디오 이펙트는 이펙트 체인에 넣어요. 이펙트 선택 화면의 **Plug-ins**, 이어서
  **Schwung**을 여세요([플러그인 이펙트](#플러그인-이펙트) 참고).
- MIDI 이펙트는 트랙의 MIDI FX에 넣어요. MIDI FX 목록에 설치한 것이 모두
  있어요([MIDI FX 플러그인](#midi-fx-플러그인) 참고). 플러그인 선택 화면에서는
  흐리게 나오고 **MIDI FX only**라고 적혀 있어요.

모듈은 자기 페이지를 그리고, MPC의 컨트롤로 다뤄요([플러그인의 전용
화면](#플러그인의-전용-화면) 참고). 프로젝트는 모듈마다 설정을 저장해요. 다른
플러그인처럼 실행 취소와 모션은 모듈의 노브를 다루지 않아요. 신스와 오디오
이펙트는 44.1 kHz로 돌아가요. 48이나 96 kHz에서는 Open MPC 플러그인처럼
Perfect'OS가 변환해요. MIDI 이펙트는 Perfect'OS 자신의 샘플레이트로 돌아가요.

Belt-In이나 Smack-In처럼 입력을 듣는 모듈은 Record에서 고른 소스(**Mic**,
**Rear**, **USB**의 왼쪽이나 오른쪽)를 거기서 정한 게인으로 들어요([킷과
샘플링](kits-and-sampling.md) 참고). Settings > AUDIO > **Sample rate**가 44.1
kHz일 때만 돼요. 48이나 96 kHz에서는 무음이 들려요. 소스가 **Resample**이나
트랙일 때도 무음이고, 입력에 건 이펙트는 들리는 소리에 포함되지 않아요.

Helm, Vial, Surge XT처럼 Move용으로 만든 큰 신스는 MPC의 성능 대부분을 쓸 수
있어요. 소리가 끊기면 음을 덜 연주하거나 [트랙을
굳히세요](tracks.md#트랙-굳히기).

### Webstream

Webstream은 YouTube, SoundCloud, archive.org, Freesound를 검색하고 Discogs에서
음반을 뒤져서, 찾은 것을 재생해요. 검색과 재생마다 Python이 필요한데 MPC에는
없어서, Webstream은 자체 Python을 함께 가져와요. 설치하면 그 Python도 카드의
Webstream 폴더에 설치돼요. **Details**에 함께 오는 것이 나와요. 추가로 내려받는
것이 약 26 MB, 카드에서는 약 41 MB예요. Webstream을 업데이트하면 그 Python도
다시 받고, 지우면 같이 지워져요. Perfect'OS는 설치할 때 한 번 준비해서, 설치가
내려받기보다 조금 더 걸려요. 준비할 때 잠깐 MPC 메모리 약 160 MB를 쓰고, 그 밖에
Perfect'OS가 300 MB를 비워 둬요. 그만큼 없으면 **Not enough memory to prepare
its Python**으로 설치가 멈춰요. 불러온 모듈과 플러그인을 줄이고 다시 해 보세요.

이전 Perfect'OS가 설치했거나 카드에 복사한 Webstream에는 Python이 없어요.
불러와지지만 검색과 재생이 안 돼요. 줄에 그렇게 나오니 **Install again**을
클릭하세요.

Webstream은 검색하고 재생하는 동안 컴퓨터의 인터넷이 필요해요([컴퓨터의 인터넷
공유하기](#컴퓨터의-인터넷-공유하기) 참고). 검색하는 사이트에 접속하고, 설치할
때는 Python을 가져오는 GitHub에도 접속해요. 파일로 설치해도 Python을 가져오니
먼저 인터넷을 공유하세요.

소스 중 두 곳은 직접 받은 무료 키를 모듈 설정에 입력해야 해요. **Get more** 탭의
**Schwung**에서 Webstream 줄의 **Details**를 클릭하고, **Settings** 아래에
입력한 뒤 **Save**를 클릭하세요. Perfect'OS는 카드의 Webstream `secrets` 폴더에
보관하고 다시 보여 주지 않아요. **Clear**로 지워요. Webstream을 업데이트해도
남아요. Webstream은 시작할 때 키를 읽으니, 저장한 키는 다음에 불러올 때부터
써요.

- **Crate Dig**에는 Discogs 토큰이 필요해요. 없으면 Discogs가 검색을 거절해요.
  Webstream의 도움말은 선택 사항이라고 하지만 MPC에서는 아니에요. discogs.com에
  로그인해서 만드세요: **Settings**, **Developers**, **Generate new token**.
  **Discogs Token** 아래에 입력하세요.
- **Freesound**에는 API 키가 필요해요. freesound.org에 로그인하고
  freesound.org/apiv2/apply에서 신청한 뒤 **FreeSound API Key** 아래에
  입력하세요.

YouTube, SoundCloud, archive.org는 키가 필요 없어요.

Webstream은 커요. 불러올 때 프로그램(ffmpeg, Python 등)이 MPC 메모리에 복사되고,
약 390 MB예요. **Not enough memory for it**이 나오면 [모듈이 불러와지지 않을
때](#모듈이-불러와지지-않을-때)를 보세요.

### 모듈이 파일을 두는 곳

모듈과 모듈이 저장하는 모든 것은 카드의 `PerfectOS/Schwung`에 있고, MPC의 내부
저장소에는 두지 않아요. 카드가 없으면 아무것도 설치되지 않아요.

| 폴더 | 내용 |
| --- | --- |
| `PerfectOS/Schwung/modules/` | 모듈. 하나마다 폴더 하나이고 `sound_generators`, `audio_fx`, `midi_fx`에 나뉘어 있어요 |
| `PerfectOS/Schwung/presets/` | 모듈의 **My Presets**에 저장한 것. 모듈마다 폴더 하나 |
| `PerfectOS/Schwung/UserData/` | Move에서 모듈이 Schwung 옆에 두는 것. `UserLibrary` 등 |
| `PerfectOS/Schwung/` | 모듈이 저장하는 설정과 데이터. `config`, `cache` 등의 폴더 |

자기 파일(사운드 뱅크, ROM 덤프, 샘플)이 필요한 모듈은 탭의 줄에 그 사실과 넣을
폴더가 나와요. 모듈 자신의 폴더
`PerfectOS/Schwung/modules/<kind>/<module>/`예요. 설치하면 **Open the folder in
Files**가 **파일** 탭에서 그 폴더를 열어요. 거기에 파일을 복사하거나, SD card
access나 파일 공유를 쓰세요. Move의 User Library를 읽는 모듈은
`PerfectOS/Schwung/UserData/UserLibrary`에서 찾아요.

### MPC에 없는 것

- **Move only**: 도구와 점령형 모듈은 Move의 패드, 스텝, 화면을 차지해요. 탭
  끝의 **Move only**에 나오지만 설치하지 않아요.
- **Can't run here**: 몇몇 모듈은 줄에 이유와 함께 이렇게 나와요. 예를 들어
  Perfect'OS를 멈추게 하는 것, MPC에 없는 Move의 부품이 필요한 것, Perfect'OS에
  든 것보다 새 Schwung이 필요한 것이에요. 탭은 설치하지 않아요. Structor,
  StreamRTSP, AirPlay가 그런 예예요. MPC에는 AirPlay가 필요로 하는 Avahi가
  없어요.

### 모듈이 불러와지지 않을 때

선택 화면은 불러올 수 없는 모듈을 흐리게, 이유와 함께 보여 줘요. 열리지 않는
모듈은 페이지에 **WON'T OPEN**과 이유가 나와요. 모듈이 카드에서 없어진 슬롯은 FX
페이지, MIDI FX 페이지, 모듈 자신의 페이지에 **NOT INSTALLED**가 나와요. **WON'T
OPEN**은 모듈은 있는데 열리지 않는 경우예요.

- **NOT INSTALLED**: 모듈 폴더가 카드에 없어요. 지웠거나 다른 카드인 경우예요.
  다시 넣거나 다시 설치하고([모듈 설치하기](#모듈-설치하기) 참고) 프로젝트를
  다시 불러오세요. 그동안 슬롯은 설정을 간직해요.

- **Not enough memory for it**: 모듈은 불러올 때 MPC 메모리에 복사되고,
  Perfect'OS는 300 MB를 비워 둬요. 대부분은 작아요. Radio Garden은 약 133 MB,
  Webstream은 약 390 MB예요. 프로젝트에 필요 없는 모듈이나 플러그인을 빼고(두
  트랙에 불러온 모듈은 한 번만 복사돼요) 다시 고르세요.
- **Needs Schwung's v2 API**: 더 오래된 Schwung용 모듈이에요. 새 버전을
  찾아보세요.
- **No dsp library**: 모듈 폴더에 소리 코드가 없어요. 다시 설치하세요.

## Neural Amp Modeler

Perfect'OS 자체의 앰프 시뮬레이터는 Dirt 계열의 **Amp sim** 이펙트예요. 앰프와
페달 캡처에는
[Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler)
플러그인이 Perfect'OS와 함께 와요. 캐비닛 IR과 함께 `.nam` 파일을 연주하고,
캡처는 들어 있지 않아요. 연주할 파일은
`PerfectOS/Plugin Data/Neural Amp Modeler`에 넣어요.

- `Models`: `.nam` 캡처. 원하면 폴더로 나눠도 돼요.
- `IRs`: 캐비닛 임펄스 응답(`.wav`).

Perfect'OS는 플러그인을 처음 열 때 두 폴더를 만들어요. 나중에 추가한 파일은
다음에 열 때 나타나요.

트랙 체인에 플러그인 이펙트로 불러와요. 첫 줄은 **Model**, **Cab**,
**Output**이에요. **K1**이나 **K2**를 돌려 파일을 골라요. 두 번째 줄은
**Bass**, **Middle**, **Treble**이에요. **Slim**은 A2 캡처가 연주되는
크기를 정해요. 0 (lite)은 MPC에서 블록의 약 6분의 1로 돌아가고, full은 그
약 네 배가 들어요. Perfect'OS는 설정한 그대로 둬요. 8192 샘플보다 긴 캐비닛
IR은 거기서 잘려요.

TONE3000 플러그인은 앰프 캡처를 프리셋이나 저장된 프로젝트가 정한 크기,
lite나 full로 연주해요. full은 lite의 세 배쯤 프로세서를 쓰고 소리가 지직거릴
수 있어요. TONE3000은 `PerfectOS/Plugin Data`의 `.config/TONE3000/Presets`에서
프리셋을 읽어요.

## Plugin Data

플러그인은 설정과 프리셋을 카드의 `PerfectOS/Plugin Data`에 저장해요. 리눅스의
홈 폴더처럼 짜여 있어요. 대부분은 거기에 숨김 `.config` 폴더를 써요. Mac에서는
Finder에서 Cmd-Shift-.를 눌러 보여요.

## 레이턴시와 샘플레이트

Perfect'OS는 플러그인 레이턴시를 보정해요. 트랙, 버스, 시퀀서가 내보내는
MIDI가 가장 느린 경로에 맞춰 지연돼요. 직접 연주하는 MIDI는 바로 나가요.
Settings의 **AUDIO** 페이지에 보정값(**PDC**)이 나와요. Open MPC 플러그인은
44.1 kHz로 돌아가요. 48이나 96 kHz에서는 Perfect'OS가 오디오를 변환해서,
어떤 샘플레이트에서도 음정이 맞게 연주돼요. MIDI FX로 쓰면 Perfect'OS 자신의
샘플레이트로 돌아가요([MIDI FX 플러그인](#midi-fx-플러그인) 참고).

---

Previous: [킷과 샘플링](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [악기 트랙과 MIDI 트랙](instrument-and-midi-tracks.md)
