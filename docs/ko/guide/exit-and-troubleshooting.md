# 끝내기와 문제 해결

Previous: [설정](settings.md) · [Contents](../GUIDE.md) · Next: [단축키 표](shortcut-tables.md)

## 끝내기

**POWER**를 짧게 누르세요. Exit 화면이 열려요.

![Exit](../../images/screens/exitcard.png)

- **B1**(**STAY**) 또는 **POWER**를 다시 누르기: Perfect'OS로 돌아가요.
- **B2**(**POWER OFF**): 프로젝트를 저장하고 MPC 전원을 꺼요.
- **B3**(**MPC APP**): 프로젝트를 저장하고, 다음에 MPC를 켤 때까지 기본 앱을 실행해요.
- **OTHER OS**, 그 아래 줄: SampleBoot 같은 카드의 부트 메뉴로 MPC를 다시 시작해서 다른 시스템을 시작해요. 엔코더를 **MPC APP**을 지나 줄에 **OTHER OS - PUSH TO RESTART**가 나올 때까지 돌리고 누르세요. **Autosave**가 켜져 있으면 먼저 프로젝트를 저장해요. 카드에 부트 메뉴가 없으면 Perfect'OS가 다시 시작해요([다른 OS](basics.md#다른-os) 참고).

엔코더를 돌려 하나를 골라 눌러도 돼요. 화면이 열릴 때는 **STAY**가 골라져 있어요. 프로젝트에 바뀐 부분이 있으면 헤더에 **UNSAVED**가 나오고, 저장되면 **SAVED**가 나와요. **Autosave**가 꺼져 있으면(Project 페이지, **SHIFT** + **B2**) **POWER OFF**와 **MPC APP**은 저장하지 않아요. 프로젝트에 바뀐 부분이 있으면 **DISCARDS**라고 나와요.

다음에 Perfect'OS를 시작하면, 시작할 때 열도록 정한 프로젝트를 열어요. 정해 둔 것이 없으면 마지막으로 열었거나 저장한 프로젝트를 열어요.

## 문제 해결

**Perfect'OS가 시작되지 않아요.** MPC의 펌웨어가 1.3.0.12, 1.4.0.7, 1.4.0.8 중 하나인지, `autorun` 폴더와 `autorun.sh`가 카드 맨 위에 파일이 바뀌지 않은 채로 있는지 확인하세요. 펌웨어 1.4에서는 Developer Mode가 켜져 있어야 해요(기본 앱 Settings, **DEV ENHANCEMENTS (BETA)**). 기본 앱은 카드의 autorun 스크립트를 실행하기 전에 물어봐요. Yes를 누르세요.

**기본 앱이 다시 나왔어요.** Perfect'OS가 멈추거나 시작하지 못하면 기본 앱이 대신 시작해요. MPC를 껐다 켜면 Perfect'OS가 다시 시작해요. 펌웨어 1.4에서는 기본 앱이 시작할 때마다 카드의 autorun 스크립트를 실행할지 물어봐요. Perfect'OS를 다시 시작하려면 Yes를 누르세요. 멈추면 카드의 `PerfectOS/Crashes`에 보고서가 써져요. 멈출 때마다 파일 하나이고, 마지막으로 누른 버튼과 그때의 페이지가 들어 있어요. 문제를 알릴 때 이 파일도 함께 보내 주세요.

**이 가이드에 나오는 페이지나 키가 없어요.** Perfect'OS가 Basic이에요. **SHIFT** + **Pad 8**을 누르고 **K1**(**FEATURES**)을 **Full**로 돌리세요([Basic과 Full](settings.md#basic과-full) 참고).

**지직거리거나 소리가 끊겨요.** Settings의 **SYSTEM**을 여세요. 코어마다 프로세서 부하와 오디오 끊김, 카드 읽기 문제가 나와요. 일어나면 호박색과 횟수로 보여 줘요. **AUDIO**에서 오디오 버퍼를 더 크게 하거나, 가장 바쁜 트랙에서 이펙트나 플러그인을 빼세요(Menu 헤더에 CPU와 고른 트랙의 부하가 나와요).

![끊김과 카드 읽기 문제가 나오는 System](../../images/screens/abouttrouble.png)

**플러그인이 불러와지지 않아요.** 선택 화면이 이유를 알려 줘요. 예를 들면
"Windows and Mac builds only"예요. Perfect'OS는 Linux ARM 빌드만 돌려요.
불러와졌지만 열 수 없는 플러그인은 Stage의 **EDIT** 페이지에 **WON'T OPEN** 또는
**MISSING LIBRARY**가 나와요. 플러그인이나 모듈이 카드에서 없어진 슬롯에는 **NOT
INSTALLED**가 나와요. 다시 넣거나 다시 설치한 다음 프로젝트를 다시 불러오세요.
32비트 플러그인이 멈추면 그 페이지에 **STOPPED**가 나와요. 다시 고르면 다시
열려요. 줄에 **Stopped Perfect'OS**가 붙은 플러그인은 목록이 그것을 살펴보는
동안 Perfect'OS를 멈추게 했어요([플러그인 악기](plug-ins.md#플러그인-악기)
참고). Schwung 모듈은 [모듈이 불러와지지 않을
때](plug-ins.md#모듈이-불러와지지-않을-때)를 참고하세요.

**Mac이 인터넷 공유를 멈춘 뒤 perfectos.local이 안 열려요.** Mac이 케이블에서
주소 없이 남을 수 있어요. 공유가 멈춘 뒤 케이블 너머에서 MPC에 아무도 응답하지
않으면, Perfect'OS가 MPC의 USB 네트워크를 5초 동안 껐다가 다시 켜요. 한 번만
그러고, 케이블을 뽑았다 꽂는 것과 같아요. 공유를 끈 뒤 30초쯤 안에 일어나고,
누를 것은 없어요. 그래도 perfectos.local이 안 열리면 USB-C 케이블을 뽑고 몇 초
기다렸다가 다시 꽂으세요.

**악기나 긴 샘플을 불러오는 게 느려요.** 악기의 FLAC, Ogg, AIFF, SoundFont 샘플과 긴 MP3, FLAC, Ogg, AIFF 샘플은 처음에 `PerfectOS/Cache`로 디코딩돼요. 그다음부터는 빨라요. WAV 샘플은 디코딩이 필요 없어요.

**SD 카드 접근이 카드를 찾지 못해요.** 컴퓨터 브라우저에서 **perfectos.local/storage**를 여세요. MPC가 저장소를 어떻게 보고 있는지와 SD 카드 접근의 마지막 메시지가 텍스트 그대로 나와요. 문제를 알릴 때 이것도 함께 보내 주세요.

**웹 페이지가 카드를 컴퓨터에 빌려 줬다고 해요.** SD 카드 접근이 켜져 있어요. 컴퓨터에서 카드를 꺼내거나 케이블을 뽑으세요. MPC가 저절로 카드를 되찾아요([SD 카드 접근](projects-and-files.md#sd-card-access) 참고).

**레슨이 시작되지 않아요.** 레슨에는 카드와, MPC 내부 저장소의 기본 킷이 필요해요. 테이크 중에는 시작되지 않아요. 방금 연 MPC Sample 프로젝트는 먼저 저장해야 해요([레슨](basics.md#레슨) 참고).

문제를 알릴 때는 무엇을 눌렀는지, 무엇이 보였는지, 그리고 버전을 알려 주세요(**SYSTEM** 페이지에서 **B3**를 누르면 나와요).

---

Previous: [설정](settings.md) · [Contents](../GUIDE.md) · Next: [단축키 표](shortcut-tables.md)
