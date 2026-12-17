# MIDI와 싱크

Previous: [믹서와 이펙트](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [프로젝트와 파일](projects-and-files.md)

**SHIFT** + **Pad 8**을 누르고 **MIDI**를 여세요. 엔코더를 줄로 돌리세요. **K1**이 그 값을 정해요. 카드(**VALUE**)에 줄의 값이 나와요. **−** / **+**는 값을 하나씩 움직여요. **MIDI panic**은 **Push**로 해요. Remote CC 줄에서 **Push**를 누르면 학습해요. 컨트롤러의 컨트롤을 움직이면, 그 줄이 CC를 가져가고 **Remote channel**이 채널을 가져가요. **B1**은 뒤로 가요. MIDI가 지나갈 때 헤더의 **IN**과 **OUT**에 불이 들어와요.

![MIDI Config](../../images/screens/midiconfig.png)

| 줄 | 설정 |
| --- | --- |
| MIDI port | External(MIDI 잭) 또는 USB |
| MIDI in channel | All 또는 1–16. 이 채널의 노트는 고른 트랙을 연주해요. |
| MIDI out channel | 패드와 클립이 쓰는 채널 |
| Track channel | Off 또는 1–16: 고른 트랙만의 채널. 어느 트랙을 골랐든 이 채널은 그 트랙을 연주하고, 트랙의 노트는 이 채널로 나가요. |
| Track MIDI in | 트랙 자신의 채널이 들리는 곳: Any, External, USB |
| Pad MIDI in | On 또는 off: 들어오는 노트와 압력이 트랙을 연주하는지 |
| Scale on white keys | On 또는 off. Scale이나 Chords 트랙에서 흰 건반이 C4를 루트로 하는 스케일을 연주하고, 검은 건반은 아무것도 연주하지 않아요. [흰 건반으로 스케일 연주하기](#흰-건반으로-스케일-연주하기)를 보세요. |
| Pad MIDI out | Never, Always, Empty(자기 소리가 없는 패드와 트랙만 노트를 보내요) |
| MIDI sync in / out | Off, MIDI Clock, MTC |
| MIDI thru | On 또는 off |
| Receive program change | Off, Scene, Plug-in. Scene: 프로그램 체인지가 Scenes의 패드처럼 그 씬을 실행해요. Plug-in: 연주 대상 트랙의 플러그인에 그 프리셋을 불러와요. [예 5](#예-5-컨트롤러로-플러그인-프리셋-바꾸기)를 보세요. |
| Send program change | On 또는 off. On: 플러그인 트랙에서 프리셋을 고르면 프로그램 체인지로 나가요. [프로그램 체인지 보내기](#프로그램-체인지-보내기)를 보세요. |
| Remote channel | Off 또는 1–16: Remote CC의 채널 |
| Remote track CC | 트랙을 골라요. 값 0이 1번 트랙이에요. 기본 CC 102. |
| Remote clip CC | 고른 트랙의 클립을 실행해요. 값 0이 A1이에요. 기본 CC 103. |
| Remote scene CC | 씬을 실행해요. 값 0이 첫 번째 씬이에요. 기본 CC 104. |
| Remote play CC | Off 또는 CC: 누르면 재생하고, 재생 중에 누르면 멈춰요. [예 7](#예-7-풋-페달로-시작하고-멈추기)을 보세요. |
| Remote record CC | Off 또는 CC: 누르면 **SEQ RECORD**와 같은 일을 해요 |
| Remote loop record CC | Off 또는 CC: 누르면 **LOOPER**의 맨 위 패드처럼 지금 루프를 녹음, 닫기, 오버더브, 재생해요. Looper가 꺼져 있으면 처음 누를 때 켜져요. [예 8](#예-8-풋-페달로-looper-다루기)을 보세요. |
| Remote loop play CC | Off 또는 CC: 누르면 다음 경계에서 지금 루프를 재생하거나 멈춰요 |
| Remote loop undo CC | Off 또는 CC: 누르면 마지막 오버더브를 실행 취소하고, 다음에 누르면 되살려요 |
| Remote next loop CC | Off 또는 CC: 누르면 다음 루프가 지금 루프가 돼요. L1부터 L4까지, 그리고 다시 처음으로 |
| Remote preset CC | Off 또는 CC: 고른 트랙의 프리셋을 넘기는 노브. [예 6](#예-6-노브로-프리셋-넘기기)을 보세요. |
| Remote preset knob | 그 노브가 값을 보내는 방식: Absolute, Binary offset, 2's complement, Signed bit, Signed bit 2 |
| CV/sync out | On 또는 off: 싱크 출력의 클록 펄스. **CV/sync base**(1–8)와 **CV/sync division**(1–24)이 4분음표마다 몇 개인지 정해요. |
| MIDI panic | Push: 모든 채널과 포트의 모든 노트를 끝내요 |

테이크오버 줄은 Settings의 **KNOBS**에 있고, **Reset factory settings**는 Settings의 **SYSTEM**에 있어요.

- **MIDI in**: 노트, 압력, CC 1(모드 휠), 피치 휠, 서스테인 페달, 다른 CC, All Notes Off가 모든 페이지와 모든 종류의 트랙에서 들어와요. 킷은 노트 36을 패드 A01로 연주해요. 노트는 **SEQ RECORD**로 녹음돼요.
  - 피치 휠은 플러그인 트랙과 킷을 벤딩해요(킷에서는 위아래로 2반음). 모드 휠과 피치 휠은 고른 트랙의 Motion 레인으로 녹음되고, 플러그인이나 MIDI 트랙의 압력도 그래요.
  - 서스테인 페달(CC 64)은 킷의 노트를 붙잡아 둬요. 플러그인 트랙은 모든 CC를 들어오는 대로 받아요. MIDI 트랙은 CC와 프로그램 체인지를 자기 포트와 채널로 내보내요. **Receive program change**가 **Scene**이면, 씬을 실행하는 프로그램 체인지는 내보내지 않아요.
  - 트랙마다 자기 컨트롤러를 받을 수 있어요. 트랙을 고르고(**PAD BANK** + 패드), **Track channel**을 정한 다음 **Track MIDI in**을 정하세요. 고른 트랙, 싱크, Thru, 씬을 위한 프로그램 체인지는 **MIDI port**에서 들어요. 트랙 자신의 채널은 그 트랙의 Track MIDI in을 써요. Seq Record는 한 채널이 연주하는 모든 트랙을 한꺼번에 녹음해요.
  - Remote CC는 어느 포트에서든 들리고 트랙에는 전달되지 않아요. 마지막 트랙, 클립, 씬을 넘어선 값은 아무 일도 하지 않아요.
  - **Step Edit**와 **Roll**에서는 건반이 패드처럼 노트를 써요(Roll에서는 **SEQ RECORD**가 준비돼 있을 때). Step Edit는 캐럿 위치에 쓰고, 모든 건반에서 손을 떼면 다음으로 넘어가요. Step Edit의 패드에서 스텝을 누르고 있으면 연주한 건반이 그 스텝에 들어가요.
- **MIDI clock in**: Start, Continue, Stop, Song Position, 템포. 헤더에 **EXT CLOCK**이 나와요. Continue는 Song Position부터 이어서 재생하고, 고른 트랙의 속도로 세요([트랙 속도](tracks.md#트랙-속도) 참고). **SHIFT** + **PLAY**가 세는 방식과 같아요. 클록이 들어오는 동안은 클록이 템포를 정해요. 템포를 돌리거나 **TAP TEMPO**를 누르면 잠금 표시와 **MIDI SYNC**가 나와요. MPC에서 템포를 정하려면 **MIDI sync in**을 **Off**로 하세요.
- **MTC in**(24, 25, 29.97 드롭 프레임, 30 fps): Perfect'OS가 타임코드를 따라가요. Song에서는 곡을, 그렇지 않으면 클립을 따라가요. 헤더에 **EXT MTC**가 나와요. 정지 중에 큐가 오면 같은 방식으로 세어 그 위치로 플레이헤드를 옮겨요.
- **MIDI out**: 패드, 클립, 아르페지에이터, MIDI 클록(Start, Continue, Stop, Song Position 포함), MTC, CV 클록. 연주하는 것(패드, 건반, MIDI in, 페이더, 노브)은 바로 나가요. 클립, 아르페지에이터, 클록은 소리가 들리는 시점에 맞춰 나가서, 바깥 장비가 Perfect'OS 자체의 트랙과 박자가 맞아요.
  - [MIDI FX](instrument-and-midi-tracks.md#midi-fx)가 있는 트랙은 체인을 거친 결과를 보내요. 그 트랙에서 연주한 노트는 최대 3 ms 늦게 나가요.

## MIDI 컨트롤러 쓰기

예시는 Arturia MiniLab 3을 써요. 건반 25개, 패드 8개(뱅크 둘), 피치 스트립, 모드 스트립, 엔코더 8개, 페이더 4개, 서스테인 페달 입력이 있어요. 노트와 CC를 보내는 컨트롤러라면 어떤 것이든 같은 방식으로 동작해요.

MiniLab 3이 기본으로 보내는 것이에요. 이 부분의 Shift와 패드 번호는 MPC가 아니라 MiniLab 3의 버튼이에요.

| 컨트롤 | 보내는 것 |
| --- | --- |
| 건반 | 채널 1의 노트. 채널을 바꾸려면 MiniLab 3의 Shift를 누른 채 건반을 누르세요. 첫 번째 F가 채널 1이고, 한 건반씩 올라갈 때마다 하나씩 늘어 채널 16까지예요. |
| 패드, 뱅크 A | 채널 10의 노트 36–43 |
| 패드, 뱅크 B(MiniLab 3 Shift + 패드 2) | 채널 10의 노트 44–51 |
| 피치 스트립 | 피치 벤드 |
| 모드 스트립 | CC 1 |
| 페달 입력 | 페달의 CC(서스테인 페달은 CC 64) |

### 연결하기

MPC의 USB-C 포트는 컴퓨터용이에요. 컨트롤러를 꽂을 수 없어요.

- **MIDI In 잭**: MiniLab 3의 5핀 MIDI Out을 5핀-3.5 mm MIDI 어댑터로 MPC의 MIDI In 잭에 연결하세요. MiniLab 3은 USB 전원 어댑터로 전원을 주세요. **MIDI port**를 **External**로 하세요.
- **컴퓨터를 거치기**: MiniLab 3과 MPC를 컴퓨터에 꽂으세요. DAW나 MIDI 앱에서 MiniLab 3을 MPC의 MIDI 포트로 연결하세요. **MIDI port**를 **USB**로 하세요.

### 예 1: 고른 트랙 연주하기

1. **MIDI in channel**을 **All**로 하세요.
2. 트랙을 고르고 건반을 연주하세요. 피치 스트립으로 벤딩하고, 모드 스트립을 쓰고, 서스테인 페달로 노트를 붙잡아 보세요.
3. **SEQ RECORD**와 **PLAY**를 눌러 녹음하세요. 피치 스트립과 모드 스트립은 Motion 레인으로 녹음돼요.

**Step Edit**에서는 건반마다 캐럿 위치에 노트를 써요. **Roll**에서는 정지하고 **SEQ RECORD**를 누르면 건반이 커서 위치에 써요. **SEQ RECORD**가 꺼져 있으면 건반은 연주만 해요.

#### 흰 건반으로 스케일 연주하기

1. 악기 트랙에서 **SAMPLE**을 누르고 있으면 **Keys**가 보여요. **K1**으로 루트, **K2**로 스케일, **K3**로 배치를 **Scale**이나 **Chords**로 정하세요.
2. **MIDI Config**에서 **Scale on white keys**를 **On**으로 하세요.
3. 흰 건반을 연주하세요. C4는 루트, D4는 스케일의 두 번째 음, 이런 식으로 이어져요. 검은 건반은 아무것도 연주하지 않아요.

일곱 음 스케일에서는 모든 C가 루트를 연주해요. Minor pent처럼 음이 더 적거나 많은 스케일은 건반 하나에 음 하나씩 흰 건반을 따라 올라가요. Chromatic 스케일에서는 건반마다 있는 그대로 연주해요. 킷, 그리고 Chromatic, Drums, Prog 배치의 트랙은 바뀌지 않아요.

### 예 2: 신스 트랙은 건반으로, 킷은 패드로

패드는 채널 10으로 노트 36–51을 보내고, 킷은 노트 36을 패드 A01로 연주해요. 뱅크 A는 A01–A08, 뱅크 B는 A09–A16을 연주해요.

1. 킷 트랙을 고르세요. **Track channel**을 **10**으로 하세요.
2. 신스나 플러그인 트랙을 고르세요. **Track channel**을 **1**로 하세요.
3. 패드와 건반을 연주하세요. 어느 트랙을 골랐든 두 트랙이 모두 연주돼요.
4. **SEQ RECORD**와 **PLAY**를 누르세요. Perfect'OS가 두 트랙을 한 번에 녹음해요.

### 예 3: MIDI In 잭 하나에 컨트롤러 두 대

MPC에는 MIDI In 잭이 하나뿐이에요. 컨트롤러 두 대를 연주하려면 MIDI 머지 박스로 합치고 그 출력을 MIDI In 잭에 연결하세요. Perfect'OS는 채널로 컨트롤러를 구분하므로, 컨트롤러마다 자기 채널이 필요해요.

예 2에 이어서, MiniLab 3이 신스(건반, 채널 1)와 킷(패드, 채널 10)을 연주해요. 두 번째 키보드는 베이스 트랙을 연주해요.

1. 두 번째 키보드를 채널 2로 하세요.
2. 베이스 트랙을 고르세요. **Track channel**을 **2**로 하세요.
3. 두 컨트롤러를 모두 연주하세요. 건반, 패드, 두 번째 키보드가 어느 트랙을 골랐든 각자 자기 트랙을 연주하고, **SEQ RECORD**는 세 트랙을 모두 녹음해요.

**Track MIDI in**은 MIDI In 잭과 USB-C의 컴퓨터를 구분해요. **External**로 정한 트랙은 컴퓨터에서 오는 자기 채널의 노트를 듣지 않고, **USB**로 정한 트랙은 잭을 듣지 않아요. 고른 트랙, 싱크, Thru, 씬을 위한 프로그램 체인지는 **MIDI port**에서만 들어요.

### 예 4: MiniLab 3으로 트랙, 클립, 씬 바꾸기

Arturia의 MIDI Control Center에서 User 프로그램을 만들어 MiniLab 3에 보내세요. 고르려면 MiniLab 3의 Shift를 누른 채 패드 3을 누르세요. 누를 때마다 MiniLab 3의 화면에서 Arturia, DAW, User 프로그램을 차례로 넘겨요. 옵션 이름은 MIDI Control Center의 버전에 따라 다를 수 있어요.

| MiniLab 3 컨트롤 | 보내도록 정하기 | Perfect'OS에서 |
| --- | --- | --- |
| 페이더 1 | CC 102, 채널 16, 범위 0–15 | 트랙 1–16을 골라요 |
| 패드 1–8, 뱅크 A | CC 103, 채널 16, 값 0–7 | 고른 트랙의 클립 A1–A8을 실행해요 |
| 패드 1–8, 뱅크 B | CC 104, 채널 16, 값 0–7 | 씬 1–8을 실행해요 |

1. Perfect'OS에서 **Remote channel**을 **16**으로 하세요. **Remote track CC**, **Remote clip CC**, **Remote scene CC**는 이미 102, 103, 104예요.
2. 페이더 1을 움직여 트랙을 고르세요. 뱅크 A 패드를 누르면 그 트랙의 클립이, 뱅크 B 패드를 누르면 씬이 실행돼요. 둘 다 Settings > **SEQ** > **Launch**가 정한 대로 시작해요(정지 중이면 바로).

Remote에는 어느 트랙도 연주하지 않는 채널을 쓰세요. Remote CC는 트랙에 전달되지 않아요. **Receive program change**가 켜져 있으면, Program Change를 보내도록 정한 패드가 그 씬을 실행해요.

### 예 5: 컨트롤러로 플러그인 프리셋 바꾸기

**Receive program change**를 **Plug-in**으로 하세요. 그러면 프로그램 체인지가, 같은 채널의 노트가 연주할 트랙의 플러그인에 프리셋을 불러와요. 그 **Track channel**을 가진 트랙, 없으면 고른 트랙이에요. VST3, VST2, CLAP, LV2, MPC 플러그인에서 되고, MIDI 프로그램 체인지를 무시하는 플러그인에서도 돼요.

| 메시지 | 불러오는 것 |
| --- | --- |
| 프로그램 1(0으로 전송) | 첫 번째 프리셋 |
| 프로그램 2–128 | 그 뒤의 프리셋들, **PRESETS**에서 엔코더가 넘기는 순서대로 |
| Bank Select CC 32 = 1, 그다음 프로그램 1 | 프리셋 129 |
| Bank Select CC 0 = 1, CC 32 = 0, 그다음 프로그램 1 | 프리셋 16385 |

1. 플러그인 트랙을 고르세요.
2. 컨트롤러에서 프로그램 5를 보내세요. 화면에 **Program 5**와 다섯 번째 프리셋의 이름이 나와요.
3. **SHIFT** + **B2**(**PRESETS**)를 눌러 목록에서 그 프리셋을 보세요.

뱅크는 다음 Bank Select가 올 때까지 그 채널에 정해진 채로 남아요. 마지막 프리셋을 넘어선 프로그램은 **No preset**을 보여 주고 아무것도 바꾸지 않아요. 굳힌 트랙의 플러그인은 프리셋을 그대로 유지해요.

**PROG +** 버튼을 누르고 있거나 한 스텝마다 하나씩 보내는 노브처럼 빠르게 들어오는 프로그램 체인지는 줄을 서지 않아요. 불러오던 프리셋이 끝나면 마지막으로 보낸 것이 불러와져요. 프로그램 체인지 하나는 바로 불러와요.

### 예 6: 노브로 프리셋 넘기기

컨트롤러의 노브를 **Remote preset CC**로 학습시키세요. 오른쪽으로 돌리면 고른 트랙의 다음 프리셋, 왼쪽으로 돌리면 이전 프리셋을 어느 페이지에서든 불러와요.

1. **MIDI**(**SHIFT** + **Pad 8**)를 여세요. 엔코더를 **Remote preset CC**로 돌리세요.
2. **Push**를 누르세요. 줄에 **Learning**이 나와요.
3. 노브를 천천히 오른쪽으로 돌렸다가 손을 떼세요. 화면에 CC, 채널, 노브가 보내는 방식이 나와요. **Remote channel**이 노브의 채널로 정해져요. 그 뒤에 이어지는 돌림은 노브가 잠시 쉴 때까지 아무 일도 하지 않아요.
4. 플러그인 트랙을 고르고 노브를 돌리세요. 화면에 프리셋마다 이름이 나와요. 노브가 멈추면 프리셋이 불러와져요.

| 트랙 | 노브가 넘기는 것 |
| --- | --- |
| Plug-in | 프리셋. **PRESETS**에서 엔코더가 하는 것과 같아요 |
| MIDI | **PROGRAM** 1–128, 바로 전송돼요 |

노브가 반대로 넘기거나 건너뛰면, **Remote preset knob**을 컨트롤러가 보내는 방식으로 정하세요.

| Remote preset knob | 컨트롤러가 보내는 것 | 예 |
| --- | --- | --- |
| Absolute | 위치, 0–127 | 끝이 있는 노브. 끝에서는 더 넘기지 않아요. |
| Binary offset | 오른쪽으로 한 스텝은 65, 왼쪽으로 한 스텝은 63 | Relative1의 MiniLab 3 엔코더, DAW 모드 REL의 SMK-37 노브 |
| 2's complement | 오른쪽으로 한 스텝은 1, 왼쪽으로 한 스텝은 127 | Relative2의 MiniLab 3 엔코더 |
| Signed bit | 오른쪽으로 한 스텝은 1, 왼쪽으로 한 스텝은 65 | |
| Signed bit 2 | 오른쪽으로 한 스텝은 65, 왼쪽으로 한 스텝은 1 | |

끝이 없는 엔코더를 상대값 모드로 쓰세요. 양쪽 방향으로 계속 넘겨요. 그 줄에서 **Push**를 다시 누르면 학습이 멈춰요. 10초가 지나거나 **MIDI**를 떠나도 학습이 멈춰요.

### 예 7: 풋 페달로 시작하고 멈추기

풋 페달(CC를 보내는 키보드나 MIDI 컨트롤러의 풋스위치)을 **Remote play CC**로 학습시키세요. 그러면 한 번 누르면 재생이 시작되고, 다음에 누르면 멈춰요. 손은 건반 위에 둔 채로요.

1. **MIDI**(**SHIFT** + **Pad 8**)를 여세요. 엔코더를 **Remote play CC**로 돌리세요.
2. **Push**를 누르세요. 줄에 **Learning**이 나와요.
3. 페달을 누르세요. 화면에 CC와 채널이 나와요. **Remote channel**이 페달의 채널로 정해져요.
4. 페달을 눌러 재생하세요. 다시 누르면 멈춰요.

두 번째 페달이나 버튼은 같은 방법으로 **Remote record CC**로 학습시키세요. 누르면 **SEQ RECORD**처럼 녹음 준비, 녹음, 녹음 멈춤을 해요.

누르는 것은 64 이상의 값이에요. 페달에서 발을 떼는 것(64 미만의 값)은 아무 일도 하지 않아요. 래치로 정한 페달은 한 번 누르면 127, 다음에 누르면 0을 보내서 두 번에 한 번만 동작해요. 모멘터리로 정하세요. Remote CC는 트랙에 전달되지 않으니, 서스테인 페달이 아닌 다른 페달이나 다른 채널을 쓰세요.

### 예 8: 풋 페달로 Looper 다루기

1. **MIDI**(**SHIFT** + **Pad 8**)를 여세요. 엔코더를 **Remote loop record CC**로 돌리세요.
2. **Push**를 누르고 페달을 누르세요. 줄에 그 CC가 나와요.
3. 페달이 더 있으면 **Remote loop play CC**, **Remote loop undo CC**, **Remote next loop CC**도 같은 방법으로 하세요. 모두 같은 채널로 보내야 해요.
4. 녹음 페달을 누르세요. Looper가 꺼져 있으면 이것이 켜요. 다시 누르면 녹음해요. 다음에 누르면 루프를 닫고, 오버더브하고, 재생해요.

재생이 멈춘 동안 루프는 패드에서 할 때처럼 **PLAY**를 기다려요. 먼저 재생을 시작하거나 **Remote play CC**도 학습시키세요.

페달은 어느 페이지에서든 마지막으로 쓴 루프에서 동작해요(처음에는 L1). 루프를 지우는 페달은 없어요. 지우려면 **LOOPER**에서 맨 아래 패드를 누르고 계세요. CC 하나는 한 가지 일만 해요. CC를 학습하는 줄은 그 CC를 가지고 있던 줄에서 가져가요.

### 프로그램 체인지 보내기

**Send program change**를 **On**으로 하세요. 플러그인 트랙에서 프리셋을 고르면 Perfect'OS가 **MIDI port**에서 그 트랙의 채널로 보내요. 그 트랙의 **Track channel**, 없으면 **MIDI out channel**이에요. 화면이 있는 컨트롤러나 그 채널의 두 번째 악기가 따라올 수 있어요.

| 보내는 것 | 값 |
| --- | --- |
| Bank Select MSB(CC 0) | 뱅크 ÷ 128 |
| Bank Select LSB(CC 32) | 뱅크의 나머지 ÷ 128 |
| 프로그램 체인지 | 뱅크 안에서 프리셋의 위치, 1–128 |

숫자는 **Receive program change**와 같아요. 프리셋 1은 뱅크 0, 프로그램 1이고, 프리셋 129는 뱅크 1(CC 32 = 1), 프로그램 1이에요. **PRESETS**에서 엔코더를 돌리거나 프리셋 노브를 돌릴 때는 멈춘 프리셋만 보내요. MIDI로 들어온 프로그램 체인지는 다시 보내지 않아요.

---

Previous: [믹서와 이펙트](mixer-and-effects.md) · [Contents](../GUIDE.md) · Next: [프로젝트와 파일](projects-and-files.md)
