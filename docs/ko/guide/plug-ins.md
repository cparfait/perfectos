# 플러그인

Previous: [킷과 샘플링](kits-and-sampling.md) · [Contents](../GUIDE.md) · Next: [악기 트랙과 MIDI 트랙](instrument-and-midi-tracks.md)

Perfect'OS는 VST3, LV2, CLAP, VST2 플러그인과 악기, 이펙트를 호스팅해요.
CLAP과 64비트 VST2 플러그인은 [MIDI FX](#midi-fx-플러그인)로도 쓸 수 있어요.

## 어떤 플러그인이 돌아갈까요

플러그인은 카드의 `PerfectOS/Plugins`에 넣어요(최상위의 `PerfectOS` 폴더
안에 있는 `Plugins` 폴더예요). 하위 폴더는 어디든 괜찮아요. 이전 버전은 카드
최상위의 `Plugins` 폴더를 읽었어요. 그 안의 내용을 `PerfectOS/Plugins`로
옮기세요. 이전 버전으로 저장한 프로젝트도 그 폴더에서 플러그인을 찾아요.

플러그인 선택 화면은 `PerfectOS/Plugins`에서 열리고(헤더에
**PLUGINS**라고 나와요), 그다음부터는 마지막에 있던 폴더와 행에서 열려요.
**B1** (**BACK**)을 누르면 카드 맨 위까지 한 폴더씩 올라가서, 카드의 다른
곳에 있는 플러그인도 불러올 수 있어요. 카드 맨 위에서는 헤더에 **CARD**가
나오고 **B1**은 **CANCEL**로 바뀌어요.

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

## 플러그인 악기

1. **PAD BANK** + 패드로 빈 트랙을 골라요. Stage에 트랙 종류가 나와요.
   새 프로젝트는 트랙 1에서 열리고 트랙 종류가 나와요.
2. 엔코더를 **Plugin**까지 돌리고 눌러요. 플러그인 선택 화면이 열려요.
3. 엔코더를 플러그인까지 돌리고 눌러서 불러와요.

![플러그인 선택 화면](../../images/screens/plugins.png)

선택 화면은 플러그인마다 형식(VST3, LV2, CLAP, VST2, ARMV7)을 표시하고,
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

![플러그인 이펙트의 시트](../../images/screens/rackpluginsheet.png)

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
페이지가 **MUTE**와 **ERASE** 탭을 받거나 패드에 불을 켤 수도 있어요(킷의
패드는 자기 불을 유지해요). 패드는 계속 트랙을 연주해요. 자기 화면이 없는
플러그인은 거기에 파라미터 페이지를 보여 주고, 누르면 페이지가 닫혀요.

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
  누르면 전체 페이지가 열려요. **B3**이나 **SHIFT** + 누르기로 돌아가요.
  **SHIFT** + **B3** (**OPTIONS**)은 트랙, 서브믹스, 버스, 루프, 마스터의 모든
  이펙트에서처럼 슬롯의 시트를 열어요.

![플러그인 이펙트 자체의 스트립](../../images/screens/rackpluginscreen.png)

![누르면: 전체 페이지](../../images/screens/rackpluginpanel.png)

- Settings > SCREEN > **Plug-in screens**를 끄면: 모든 플러그인에
  Perfect'OS 자신의 페이지가 나와요.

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
