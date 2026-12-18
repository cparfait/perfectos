# 개요

[Contents](../GUIDE.md) · Next: [기본 MPC Sample에서 넘어오셨나요](coming-from-the-stock-mpc-sample.md)

Perfect'OS는 MPC Sample용 그루브박스 앱이에요. 기본 앱 대신 microSD 카드에서 실행돼요. MPC 자체에는 아무것도 바꾸지 않아요.

Perfect'OS는 Kerem Kilic(Ellic Studio)의 그루브박스 앱 Melodee 0.18.1을 포크한 프로그램이고, 같은 라이선스(AGPL-3.0)를 따라요. Melodee가 하는 일은 Perfect'OS도 모두 해요. 나머지는 [Perfect'OS가 더한 것](#perfectos가-더한-것)을 보세요.

Perfect'OS **프로젝트**에는 이런 것이 들어 있어요.

- **트랙 16개**, 패드마다 하나씩이에요. 새 프로젝트에는 트랙이 없어요. 1번 트랙이 트랙 종류와 함께 열려요([새 트랙 만들기](tracks.md#새-트랙-만들기) 참고). 트랙은 다음 종류 중 하나예요.
  - **Kit**(SAMPLER): 뱅크 8개(A–H)에 패드 128개가 있고, 패드마다 샘플이나 샘플 악기 하나를 연주해요.
  - **Keygroup**(KEYGROUP): 샘플 악기 하나나 샘플 하나를 패드와 건반 전체에 걸쳐 연주해요.
  - **Plug-in**(PLUGIN): 카드에서 불러온 VST3, LV2, CLAP, VST2 악기.
  - **MIDI**: 외부 악기로 보내는 노트, CC, 프로그램 체인지.
  - **Audio**: 클립마다 입력을 녹음한 것.
- **트랙마다 클립 128개**, 16개씩 8개 뱅크(A–H)예요. 클립에는 노트와 노브 움직임(Motion)이 들어 있고, 길이는 최대 128마디예요. 트랙은 한 번에 클립 하나를 재생하고, 스스로 클립을 바꿀 수도 있어요.
- **씬 128개**. 씬은 트랙마다 클립 하나를 기억하거나, 그 트랙을 꺼 둬요. 씬을 실행하면 모든 트랙이 한꺼번에 바뀌어요.
- **곡**: 타임라인에 클립을 배열한 것이고, 트랙마다 레인이 하나씩이에요.
- **믹서**: 트랙마다 레벨, 팬, 센드 4개, 버스 4개(A–D), 마스터. 킷에서는 패드마다 자기만의 센드 4개도 있어요.
- **이펙트**: 모든 트랙, 버스, 마스터에 슬롯 여섯 개짜리 체인이 있어요. 슬롯에는 내장 이펙트나 플러그인 이펙트가 들어가요.
- **Looper**: 템포를 따라가는 오디오 루프 네 개(L1–L4).
- **프린트**: 트랙을 굳힐 수 있어요. 클립이 카드에 오디오로 렌더링되고 거기서 재생되어서 CPU를 아껴요([트랙 굳히기](tracks.md#트랙-굳히기) 참고).

프로젝트 둘레에는 이런 것이 있어요.

- **Menu**: 어느 페이지에서든 엔코더를 길게 누르세요. 그 페이지의 기능과 16개의 장소를 보여 주고, 레슨을 열고, 다른 OS로 다시 시작해요([Menu](basics.md#menu) 참고).
- **Basic과 Full**: Perfect'OS는 이 가이드의 모든 페이지를 보여 주는 Full로 시작해요. Basic은 기본 앱의 페이지에 트랙, 플러그인, 믹서, Song을 더해서 보여 줘요([Basic과 Full](settings.md#basic과-full) 참고).
- **플러그인**은 카드의 `PerfectOS/Plugins`에 넣어요. 플러그인 선택 화면은 카드의 다른 폴더에 있는 플러그인도 불러올 수 있어요([플러그인](plug-ins.md) 참고).
- **카드**: Perfect'OS가 만드는 것은 모두 `PerfectOS` 폴더에 있어요. 프로젝트는 `PerfectOS/Projects`, 샘플은 `PerfectOS/Samples`예요. 카드 맨 위에서 Perfect'OS가 필요로 하는 다른 폴더는 `autorun`뿐이에요([카드의 파일](projects-and-files.md#카드의-파일) 참고).
- **웹 페이지**: Perfect'OS가 실행되는 동안 MPC를 USB-C로 컴퓨터에 연결하고 **http://perfectos.local**을 여세요. 탭은 **Device**(MPC 화면 실시간 보기, 업데이트, 플러그인 zip), **Files**(카드의 파일, 킷, 익스팬션), **First steps**(빠른 시작), **Manual**(이 가이드)이에요. 웹 페이지는 열세 가지 언어로 나와요([웹 페이지](projects-and-files.md#웹-페이지) 참고).
- **업데이트**: 카드에 복사하거나 웹 페이지에서 보낸 릴리스 zip으로 Perfect'OS를 업데이트해요([Perfect'OS 업데이트](projects-and-files.md#perfectos-업데이트) 참고).

## Perfect'OS가 더한 것

Melodee 0.18.1 위에 Perfect'OS가 더한 것이에요.

- **레슨의 열세 가지 언어**: English(기본), Français, Deutsch, Italiano, Español, Polski,
  중국어, 일본어, 한국어, 네덜란드어, 러시아어, 우크라이나어, 포르투갈어. 처음 시작할 때 하나를 골라요([레슨
  언어](basics.md#레슨-언어)와 [언어](settings.md#언어) 참고).
- **음성 레슨**: **LEARN**의 코스 아홉 개를 내 언어로 읽어 줘요. 음성이 말하는 패드에 불이 들어와요([레슨](basics.md#레슨) 참고).
- **Other OS**: SampleBoot 같은 카드의 부트 메뉴로 MPC를 다시 시작해서 다른 시스템을 시작해요([다른 OS](basics.md#다른-os)와 [끝내기](exit-and-troubleshooting.md#끝내기) 참고).
- **어디서나 SHIFT + Pad 16**: 샘플 브라우저와 빈 트랙을 포함한 모든 페이지에서 Project를 열어요([Project 페이지](projects-and-files.md#project-페이지) 참고).
- **패드에 자동 샘플링**: 플러그인이나 악기를 샘플링해서, 새 킷의 패드마다 노트 하나씩 담아요([패드에 자동 샘플링](instrument-and-midi-tracks.md#패드로-오토-샘플) 참고).
- **킷 템포**: 킷을 불러오면 프로젝트의 템포가 그 킷의 템포가 돼요([킷 템포](kits-and-sampling.md#킷-템포) 참고).
- **저절로 끝나는 SD 카드 접근**: 컴퓨터에서 카드를 꺼내거나 케이블을 뽑으면 MPC가 카드를 되찾아요([SD 카드 접근](projects-and-files.md#sd-card-access) 참고).
- **더 풍부한 웹 페이지**: 열세 가지 언어, 헤더의 버전, MPC 화면 실시간 보기, 킷 폴더 통째로, 킷 zip, MPC 익스팬션을 한 번에 보내기([웹 페이지](projects-and-files.md#웹-페이지) 참고).
- **플러그인 열한 개와 악기 128개**가 카드에 미리 설치돼 있어요. 스크래치, 코드, 신스, 이펙트, GeneralUser GS SoundFont예요([Perfect'OS에 들어 있는 플러그인](plug-ins.md#perfectos와-함께-오는-플러그인) 참고).
- **부트 메뉴 아래에서 업데이트**: 카드 맨 위든 부트 메뉴 아래든, Perfect'OS가 실행되는 곳에 업데이트가 설치돼요([업데이트와 부트 메뉴](projects-and-files.md#업데이트와-부트-메뉴) 참고).

---

[Contents](../GUIDE.md) · Next: [기본 MPC Sample에서 넘어오셨나요](coming-from-the-stock-mpc-sample.md)
