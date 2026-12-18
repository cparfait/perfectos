# Perfect'OS 빠른 시작

이 가이드는 릴리스 zip 파일에서 시작해서, 킷과 플러그인 악기로 만든 비트를 저장하는 데까지 안내해요. Perfect'OS는 Kerem Kilic(Ellic Studio)의 Melodee 0.18.1을 포크한 프로그램이고, AGPL-3.0 라이선스예요. 모든 페이지와 컨트롤이 궁금하면 [사용자 가이드](GUIDE.md)를 읽어 보세요.

**MPC가 처음이에요?** 1단계로 설치하고, 이 빠른 시작을 따라 해 보세요. 한 장짜리 [치트 시트](cheat-sheet.md)는 기기 옆에 두면 좋아요.

1. [설치하기](#1-설치하기)
2. [컨트롤 익히기](#2-컨트롤-익히기)
3. [트랙 고르기](#3-트랙-고르기)
4. [샘플을 킷에 불러오기](#4-샘플을-킷에-불러오기)
5. [패드 편집하기](#5-패드-편집하기)
6. [비트 녹음하기](#6-비트-녹음하기)
7. [플러그인 악기 추가하기](#7-플러그인-악기-추가하기)
8. [프로젝트 저장하기](#8-프로젝트-저장하기)
9. [Perfect'OS 끝내기](#9-perfectos-끝내기)

## 1. 설치하기

필요한 것은 다음과 같아요.

- 펌웨어 **1.3.0.12**, **1.4.0.7**, **1.4.0.8** 중 하나가 깔린 Akai MPC Sample. 다른 펌웨어에서는 Perfect'OS가 시작되지 않고 기본 앱이 계속 실행돼요.
- 펌웨어 1.4라면 **Developer Mode**를 켜야 해요. 기본 앱의 Settings에 있는 **DEV ENHANCEMENTS (BETA)** 페이지에서 켜요.
- microSD 카드 한 장.
- 릴리스 zip 파일, `PerfectOS-MPC-Sample-<version>.zip`.

zip 안에는 `autorun` 폴더와 `autorun.sh` 파일이 들어 있어요. `README.txt`와 라이선스 파일은 `autorun/perfectos/`에 있어요.

Perfect'OS를 설치하는 방법이에요.

1. 카드를 백업하세요. 카드 맨 위에 `autorun` 폴더가 있다면 안전한 곳으로 옮기세요. Perfect'OS의 `autorun` 폴더가 그 자리를 대신해요.
2. 릴리스 압축을 풀고, `autorun` 폴더와 `autorun.sh`를 카드 맨 위로 복사하세요. 그러면 카드에 `autorun.sh`, `autorun/autorun.sh`, `autorun/perfectos/`가 생겨요. 이 안의 파일은 고치거나 이름을 바꾸지 마세요. 파일이 바뀐 autorun은 MPC가 시작하지 않아요.
3. 선택 사항이에요. 플러그인을 쓰려면 카드의 `PerfectOS` 폴더 안에 `Plugins` 폴더(`PerfectOS/Plugins`)를 만들고 플러그인을 복사하세요. 플러그인의 릴리스 zip은 그대로 넣어도 돼요. 플러그인 선택 화면을 다음에 열 때 Perfect'OS가 압축을 풀어 줘요. 어떤 플러그인이 돌아가는지는 [플러그인](guide/plug-ins.md)에서 확인하세요.
4. 카드를 MPC에 넣고 전원을 켜세요. 기본 앱이 먼저 시작해요. 펌웨어 1.4에서는 카드의 autorun 스크립트를 실행할지 물어봐요. Yes를 누르세요. 몇 초 뒤 Perfect'OS가 시작하고, 1번 트랙이 열린 새 프로젝트가 나와요.
5. 처음에는 Perfect'OS가 레슨 언어를 물어봐요. **English**(기본), **Français**, **Deutsch**,
   **Italiano**, **Español**, **Polski**, **简体中文**(중국어), **日本語**(일본어),
   **한국어**, **Nederlands**, **Русский**(러시아어), **Українська**(우크라이나어),
   **Português**가 있어요. 엔코더를 돌려 하나를 고르고 눌러요(**B1**을 누르면 English로 정해져요). 다음으로 레슨
   목록인 **LEARN**이 열려요. 엔코더를 눌러 첫 레슨을 시작하거나, **B1**을 두 번 눌러 내 프로젝트로 가세요. 언어는
   나중에 바꿀 수 있어요([레슨 언어](guide/basics.md#레슨-언어) 참고).

Perfect'OS는 MPC 자체에는 아무것도 바꾸지 않아요. 시작되지 않게 하려면 카드에서 `autorun` 폴더와 `autorun.sh`를 지우세요.

Perfect'OS가 실행되는 동안 MPC를 USB-C로 컴퓨터에 연결하고, 브라우저에서 **http://perfectos.local**을 열어 보세요. 이 페이지에서 플러그인과 업데이트를 설치하고, 카드와 파일을 주고받고, 이 빠른 시작과 사용자 가이드를 볼 수 있어요. 나중에 Perfect'OS를 업데이트하는 방법은 [Perfect'OS 업데이트](guide/projects-and-files.md#perfectos-업데이트)를 보세요.

> **다음은?** Perfect'OS를 설치했어요. 아래 2단계를 이어서 하고, 사용자 가이드의 [기본기](guide/basics.md)를 읽어 보세요. MPC에서는 음성 레슨(엔코더 길게 누르기, **B3** **GO**, 패드 16 **LEARN**)이 동작 하나하나를 안내해요. 프랑스어를 읽을 수 있다면, 입문 코스 [Premiers pas](../fr/premiers-pas/README.md)가 첫 소리부터 완성된 곡까지 차근차근 이끌어 줘요.

## 2. 컨트롤 익히기

인쇄된 버튼은 MPC에서의 뜻 그대로예요. 패드 아래에 인쇄된 기능은 기본 앱처럼 **SHIFT** + 패드로 써요. 아래 그림은 Perfect'OS에서 각 버튼이 하는 일을 보여 줘요.

![Perfect'OS에서 MPC Sample의 컨트롤](../images/guide/panel.png)

모든 페이지는 같은 구성이에요.

![Perfect'OS 페이지의 구성](../images/guide/screen.png)

다음 컨트롤은 모든 페이지에서 똑같이 동작해요.

| 컨트롤 | 동작 |
| --- | --- |
| **B1**, **B2**, **B3** | 각 키 위에 적힌 페이지나 동작을 골라요. |
| **K1**, **K2**, **K3** | 각 노브 위 카드의 값을 정해요. |
| 엔코더(돌리기) | 목록 안에서 움직이거나, 윤곽이 있는 카드를 미세하게 조절해요. |
| 엔코더(누르기) | 커서가 가리키는 항목을 열거나, 다음 카드로 넘어가요. |
| 엔코더(길게 누르기) | **Menu**를 열어요. 이 페이지의 기능(**HERE**)과 16개의 장소(**GO**)가 있어요. |
| **SHIFT** + 엔코더 누르기 | 한 페이지 뒤로 가요. |
| **SHIFT** + **−** / **+** | 실행 취소 / 다시 실행. |

Perfect'OS는 모든 페이지를 보여 주는 **Full**로 시작해요. **Basic**은 기본 앱의 페이지에 트랙, 플러그인, 믹서, Song을 더해서 보여 줘요. 바꾸려면 **SHIFT** + **Pad 8**(Settings)을 누르고 **K1**(**FEATURES**)을 돌리세요. [Basic과 Full](guide/settings.md#basic과-full)을 보세요.

Perfect'OS에는 **LEARN**에 음성 레슨이 아홉 개 있어요. 음성이 단계마다 내 언어로 설명해 주고, 말하는 패드에 불이 들어와요. 엔코더를 왼쪽으로 돌리면 그 단계를 다시 들을 수 있어요. LEARN을 열려면 엔코더를 길게 누르고 **B3**(**GO**), 그다음 패드 16을 누르세요. 빈 트랙의 **Learn** 카드를 골라도 돼요. [레슨](guide/basics.md#레슨)을 보세요.

## 3. 트랙 고르기

Perfect'OS에는 트랙이 16개 있고, 패드마다 하나씩이에요. 패드 1(왼쪽 아래)이 1번 트랙이에요.

트랙을 고르려면 **PAD BANK**를 누른 채 패드를 누르세요. 어느 페이지에서나 돼요.

새 프로젝트에는 트랙이 없어요. 1번 트랙이 트랙 종류 화면과 함께 열리니, 이 트랙이 무엇인지 먼저 정하세요([4단계](#4-샘플을-킷에-불러오기)에서 킷으로 만들어요). 다른 트랙은 무엇인지 정할 때까지 비어 있어요([7단계](#7-플러그인-악기-추가하기) 참고).

트랙을 믹싱하려면 **PAD FX**와 **KNOB FX**를 함께 눌러 믹서를 여세요. 트랙마다 스트립이 하나씩 있고, 고른 트랙에 불이 들어와요. **+**를 누르고 있으면 그 트랙의 카드(센드, EQ, 컴프레서)가 보이고, **−**를 누르고 있으면 스트립으로 돌아가요. 패드를 누르거나 엔코더를 돌려 트랙을 고르세요. 페이더는 트랙의 볼륨을, **K1**–**K3**은 센드 A–C를 정해요. **B2**는 EQ, **B3**는 컴프레서예요([믹서](guide/mixer-and-effects.md#믹서) 참고).

![믹서](../images/screens/mixer.png)

## 4. 샘플을 킷에 불러오기

Perfect'OS는 카드의 `PerfectOS/Samples`나 카드 안 어디에 있든 WAV(16, 24, 32비트), MP3, FLAC, Ogg Vorbis, AIFF 파일을 읽어요(샘플레이트는 상관없고, WAV는 최대 6시간까지). MPC에 들어 있는 기본 사운드도 읽을 수 있어요.

1. 1번 트랙을 고르세요(**PAD BANK**를 누른 채 패드 1). 새 프로젝트에서는 트랙 종류가 보여요.
2. 엔코더를 **Drum**에 맞춰 누르고, 이어서 **Card**에서 누르세요. 이제 1번 트랙은 킷이고, 샘플 브라우저가 열려요. 이미 킷인 트랙에서는 **SAMPLE SELECT**를 눌러 브라우저를 열어요.
3. 엔코더를 돌려 목록을 움직여요. 엔코더를 누르면 폴더가 열려요. 폴더에서 나오려면 **B1**을 누르세요.
4. **B2**를 누르면 카드(**CARD**)와 MPC의 기본 사운드(**INTERNAL**) 사이를 오가요.
5. **B3**를 눌러 **PREVIEW**를 켜세요. 파일로 옮겨 갈 때마다 소리가 나요. **PREVIEW**는 끌 때까지 켜져 있어요.
6. 불러올 패드를 치고, 파일에서 엔코더를 누르세요. 파일은 마지막으로 친 패드에 들어가요.

파일을 다음 빈 패드에 불러오려면 **SHIFT**를 누른 채 아무 패드나 누르세요.

![샘플 브라우저](../images/screens/samples.png)

브라우저는 SFZ, MPC 프로그램과 익스팬션, EXS24, SoundFont, DecentSampler 악기도 패드에 불러와요. [샘플 악기](guide/kits-and-sampling.md#샘플링한-악기)를 보세요. MPC 킷에서 엔코더를 누르면 **LOAD KIT**가 열려요. 킷 전체나 고른 뱅크만 불러올 수 있어요. [샘플 불러오기](guide/kits-and-sampling.md#샘플-불러오기)를 보세요.

## 5. 패드 편집하기

**SAMPLE**을 눌러 **Stage**를 여세요. Stage에는 고른 트랙의 빠른 페이지가 모여 있어요. 킷에서는 마지막으로 친 패드의 기본 Sample 모드 페이지들이에요.

![킷의 Stage: TRIM](../images/screens/trim.png)

- **B1**은 **TRIM**, **LAYERS**, **TUNE**, **AMP ENV**를 차례로 넘겨요(샘플 악기에서는 **ZONES**, **TUNE**, **AMP ENV**).
- **B2**는 **PLAY**, **COLOUR**, **FOLLOW**, **CLOUD**, **MIDI FX**를 차례로 넘겨요(킷 전체에 대한 설정이에요).
- **B3**는 **MIX**, **SENDS**, **FX**(패드 자체의 이펙트), **FILTER**, **FILT ENV**를 차례로 넘겨요. **FILTER**에서 **SHIFT**를 누르고 있으면 킷 필터가 나와요.

막대가 있는 키를 다시 누르면 그 키의 다음 페이지로 가요. 키 아래의 점은 그 키의 페이지들이고, 긴 점이 지금 열린 페이지예요. 키에 있는 다른 표시는 [화면](guide/basics.md#화면)에서 확인하세요.

Basic에서 킷은 기본 앱의 페이지 일곱 개와 **FX**, **MIDI FX**를 가져요. **B1**에 **TRIM**, **TUNE**, **AMP ENV**, **B2**에 **PLAY**, **MIDI FX**, **B3**에 **MIX**, **FX**, **FILTER**, **FILT ENV**가 있어요. Full은 나머지 페이지를 더해요.

**TRIM**에서는 **K1**로 시작점, **K2**로 끝점, **K3**로 루프 지점을 정해요. **SHIFT**를 누른 채 노브를 돌리면 그 지점을 확대해서 볼 수 있어요.

샘플을 슬라이스로 자르려면 **CHOP**을 누르세요. [Chop](guide/kits-and-sampling.md#chop)을 보세요.

## 6. 비트 녹음하기

1. **SEQ**를 눌러 **Clips**를 여세요. Roll이나 Motion이 열리면 **B1**(**CLIPS**)을 누르세요. 고른 트랙의 A 뱅크 클립이 패드 모양대로 놓여요. 왼쪽 아래의 패드 1이 **A1**(A 뱅크, 패드 1)이에요. 새 트랙은 **A1**에 있어요. Clips에서 패드는 고른 트랙의 클립을 실행해요. 킷을 연주하지 않아요.
2. **K1**으로 클립 길이를 마디 단위로, **K2**로 그리드(Q)를, **K3**로 고른 트랙 클립의 스윙을 정해요(50 %가 스트레이트예요). 모든 트랙의 스윙은 Tempo 페이지(**TAP TEMPO**를 길게 누르기)의 **K2**예요. 새 클립은 **Free**예요. **K1**을 **Free**에 두면 첫 테이크가 길이를 정해요([Free length](guide/sequencing.md#자유-길이) 참고). 어느 페이지에서든 이 카드들을 정하려면 **SEQ**를 누른 채 **K1**–**K3**을 돌리세요.
3. **SAMPLE**을 눌러 **Stage**를 여세요. 패드로 다시 킷을 연주해요.
4. **SEQ RECORD**를 누르세요. 버튼이 깜박이고, 화면에 녹음 준비가 됐다고 나와요.
5. **PLAY**를 누르세요. 녹음이 시작돼요. 패드를 연주하세요.

   ![SEQ RECORD 준비 상태](../images/screens/recarmed.png)

6. **SEQ RECORD**를 다시 눌러 녹음을 멈추세요. 재생은 계속돼요.
7. **STOP**을 눌러 멈추세요.

테이크 하나가 실행 취소 한 단계예요. 되돌리려면 **SHIFT** + **−**를 누르세요.

녹음 옵션이에요.

- **SHIFT** + **Pad 4**: 한 마디 카운트인을 켜고 꺼요.
- **SHIFT** + **Pad 10**: **Rec Quantize**를 켜고 꺼요. 처음에는 켜져 있어서, 녹음한 노트가 클립의 Q에 맞춰져요.
- **SHIFT** + **TAP TEMPO**: 메트로놈을 Off, On, Rec 중에서 정해요.

다른 클립에 녹음하려면 어느 페이지에서든 **SEQ**를 누른 채 그 클립의 패드를 누르세요. 재생 중이면 지금 재생 중인 클립이 끝날 때 시작해요.

씬은 기본으로 꺼져 있어요. 씬은 트랙마다 클립 하나씩을 기억해서, 패드 하나로 모든 트랙이 바뀌어요. 쓰려면 [씬](guide/sequencing.md#씬)을 보세요.

노트를 편집하려면 **SEQ**를 누르고 **B2**(**ROLL**)를 눌러 피아노 롤을 열거나, **SHIFT** + **SEQ**를 눌러 **Step Edit**를 여세요. Step Edit에서 **SHIFT** + **B1**(**PADS**)을 누르면 **STEPS** 모드가 돼요. 패드마다 마디의 스텝 하나를 켜고 꺼요. 킷에서 STEPS는 마지막으로 친 패드를 편집해요.

![STEPS 모드의 Step Edit](../images/screens/stepeditsteps.png)

## 7. 플러그인 악기 추가하기

Perfect'OS는 MPC의 ARM 프로세서용으로 만든 VST3, LV2, CLAP, VST2 악기를 불러와요. Melodee Poly, Melodee PD, Melodee Chip 신스도 그래요. 먼저 카드의 `PerfectOS/Plugins` 폴더에 넣어 두세요([1단계](#1-설치하기) 참고). Melodee 신스는 무료로 받을 수 있어요. [플러그인](guide/plug-ins.md)을 보세요.

1. **PAD BANK**를 누른 채 패드 2를 눌러 2번 트랙을 고르세요.
2. 트랙이 비어 있어서, MPC처럼 Stage가 트랙 종류와 함께 열려요. **Drum**(빈 킷, 카드의 샘플, 또는 녹음), **Keygroup**(건반 전체에 걸쳐 연주하는 악기), **Plugin**(플러그인 악기), **MIDI**(MIDI Out 잭이나 USB에 연결한 외부 악기), **Audio**(입력을 녹음)가 있어요.

   ![빈 트랙의 Stage](../images/screens/stageemptysynth.png)

3. 엔코더를 **Plugin**에 맞춰 누르세요. 플러그인 선택 화면이 `PerfectOS/Plugins` 폴더에서 열려요.
4. 엔코더를 돌려 플러그인을 고르고, 눌러서 불러오세요. MPC에서 돌릴 수 없는 플러그인은 흐리게 보여요. 불러오고 나면 Perfect'OS는 원래 있던 페이지로 돌아가요.

   ![플러그인 선택 화면](../images/screens/plugins.png)

5. **SAMPLE**을 눌러 Stage를 열고 패드를 연주해 보세요. 패드가 연주하는 키와 스케일을 정하려면 **SAMPLE**을 길게 눌러 **Keys**를 보고, **K1**으로 루트, **K2**로 스케일, **K3**로 패드 배치를 정하세요. **−** / **+**를 누르면 옥타브가 바뀌어요.

   ![Keys](../images/screens/keys.png)

6. **SAMPLE**을 다시 누르면 **B1**의 첫 페이지인 **PRESETS**가 나와요. 엔코더를 돌리면 플러그인의 프리셋을 하나씩 넘기고, 누르면 전체 목록이 열려요. **K1**–**K3**은 모든 플러그인에서 **FILTER**, **ECHO**, **SPACE**예요.

   ![플러그인 트랙의 Stage PRESETS](../images/screens/stagepluginpresets.png)

7. **B1**을 누르면 다음 페이지인 **EDIT**가 나와요. 플러그인 자체의 파라미터가 세 개씩 한 줄로 **K1**–**K3**에 와요. 엔코더를 돌려 줄 사이를 움직이고, **−** / **+**를 눌러 플러그인의 앞 페이지나 뒤 페이지로 가세요.

   ![Stage EDIT: 플러그인의 파라미터](../images/screens/stagepluginedit.png)

플러그인 트랙도 [6단계](#6-비트-녹음하기)의 킷과 같은 방법으로 녹음해요.

## 8. 프로젝트 저장하기

Perfect'OS는 컨트롤을 마지막으로 쓰고 3초 뒤, 아무것도 재생하지 않을 때 프로젝트를 저절로 저장해요. 새 프로젝트는 **Project 1**, **Project 2**처럼 저장돼요. 나만의 이름을 붙이려면 이렇게 하세요.

1. **SHIFT** + **Pad 16**을 눌러 **Project**를 여세요.
2. **B1**(**SAVE AS**)을 누르세요.

![Project: SAVE AS, OPEN, NEW](../images/screens/project.png)

Perfect'OS가 이름을 물어봐요. 패드는 휴대폰 키처럼 입력해요. 키마다 글자 수만큼 한 번씩 누르면 Perfect'OS가 단어를 찾아 줘요. 패드 1과 3은 다른 후보를 넘기고, 패드 2는 띄어쓰기, 패드 12는 숫자로 바꾸기, 패드 16은 지우기예요. 엔코더를 돌려 커서를 옮기세요. 저장하려면 **B3**(**SAVE**)를 누르거나 엔코더를 누르세요. 취소하려면 **B1**을 누르세요.

![프로젝트 이름 정하기](../images/screens/nameproject.png)

프로젝트는 카드의 `PerfectOS/Projects`에 저장돼요. 다른 프로젝트를 열려면 Project 페이지에서 **B2**(**OPEN**)를 누르세요.

## 9. Perfect'OS 끝내기

**POWER**를 짧게 누르세요. Exit 화면이 열려요.

- **B1**(**STAY**): Perfect'OS로 돌아가요.
- **B2**(**POWER OFF**): 프로젝트를 저장하고 MPC 전원을 꺼요.
- **B3**(**MPC APP**): 프로젝트를 저장하고, 다음에 MPC를 켤 때까지 기본 앱으로 돌아가요.
- **OTHER OS**: 엔코더를 키 아래 줄로 돌려 누르세요. MPC가 SampleBoot 같은 카드의 부트 메뉴로 다시 시작해서, 다른 시스템을 시작할 수 있어요([다른 OS](guide/basics.md#다른-os) 참고).

![Exit 화면](../images/screens/exitcard.png)

Perfect'OS를 다시 시작하면, 열어 두었던 프로젝트가 열려요.

## 다음 단계

- [기본기](guide/basics.md): 화면, 이동하기, 누르고 있는 버튼, Menu, 레슨, 실행 취소.
- [치트 시트](cheat-sheet.md): 버튼과 기본 동작을 한 장에 담은 인쇄용 페이지.
- [기본 MPC Sample에서 넘어오셨나요](guide/coming-from-the-stock-mpc-sample.md): 같은 점과 다른 점.
- [시퀀싱](guide/sequencing.md): 클립, 씬, Roll, Step Edit, 파라미터 락.
- [Song](guide/song.md): 클립을 배열하고 믹스다운이나 MPC 3 프로젝트로 내보내기.
- [Keygroup 트랙](guide/instrument-and-midi-tracks.md#키그룹-트랙)과 오토 샘플러: 플러그인이나 외부 악기를 샘플링해요.
- [오디오 트랙](guide/audio-tracks.md): 입력을 클립에 녹음해요.
- [코드 진행](guide/instrument-and-midi-tracks.md#코드-진행): **16 LEVELS**를 누른 채 **B2**(**CHORDS**)를 누르세요.
- [MIDI FX](guide/instrument-and-midi-tracks.md#midi-fx): 트랙의 노트를 스트럼, 반복, 무작위로 바꾸거나 다른 스케일로 연주해요.
- [루퍼](guide/looper.md): **LOOP**와 **16 LEVELS**를 함께 눌러요(Full에서).
- [이펙트](guide/mixer-and-effects.md): 이펙트 체인, Knob FX, Pad FX.
- [Perfect'OS가 더한 것](guide/overview.md#perfectos가-더한-것): Melodee 위에 Perfect'OS가 가져온 것.
