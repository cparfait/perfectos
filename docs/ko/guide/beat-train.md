# Beat-Train

Previous: [프로젝트와 파일](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [설정](settings.md)

Beat-Train은 Perfect'OS 웹 페이지에서 하는 리듬 게임이에요. 곡은 컴퓨터에서 재생되고, 드럼 노트가 화면 아래로 흘러내려요. 박자에 맞춰 MPC의 패드로 노트를 쳐요. Perfect'OS에는 데모 곡이 들어 있고, **Song → Kit** 탭은 어떤 곡으로든 Beat-Train 곡을 만들어 줘요.

## 플레이

1. Perfect'OS를 실행한 채 MPC를 USB-C로 컴퓨터에 연결하고, **perfectos.local**의 **Beat-Train** 탭을 여세요.
2. 패드를 몇 번 치세요. 패드 지도에 불이 들어오고 표시등에 **Pads: connected**라고 나와요.
3. 목록에서 곡을 고르고(커버가 있으면 커버와 함께 보여요) **Play**를 누르세요. 페이지가 어느 패드로 연주할지 물어봐요([패드](#패드) 참고). 고르면 3초 카운트다운 뒤에 시작해요.
4. MPC의 **STOP**(또는 페이지의 **Pause**)은 게임을 일시정지해요. 음악과 노트가 멈춰요. **STOP**이나 **PLAY**를 누르면 이어져요.
5. **Stop**은 게임을 끝내요. 끝나면 **Play again**은 같은 곡을 다시 시작하고, **Another song**은 목록으로 돌아가요.

MPC가 없어도 키보드로 연주할 수 있어요. 스페이스바는 킥, D F J K는 색깔 노트예요.

## 패드

고를 수 있는 배치가 두 가지예요. 페이지가 **Play**를 누를 때마다 물어보고, **Pad layout** 설정이 다음번을 위해 기억해요.

| 패드 | **Kick on pad 1**(처음 설정) | **As in Beat-Train** |
|---|---|---|
| 1 | 킥 | 스네어 |
| 2 | 스네어 | 하이햇 |
| 3 | 하이햇 | 탐 |
| 4 | 심벌 | 심벌 |
| 5 | 탐 | 킥 |
| 8 | 플로어 탐 | 플로어 탐 |

화면은 고른 배치를 따라가요. 열이 패드 순서대로 놓이고, 각 목표 아래에 패드 번호가 있어요. **Kick on pad 1**에서는 화면에 패드 1부터 4처럼 열이 네 개예요. 킥(빨강), 스네어(노랑), 하이햇(파랑), 그리고 심벌과 탐(초록, 패드 4, 5, 8)이에요. **As in Beat-Train**에서는 킥이 화면을 가로지르는 주황색 막대예요. 다른 패드는 노트를 연주하지 않아요.

게임 중에는 MPC도 패드의 소리를 내요. 곡이 시작되면 MPC는 곡의 킷을 1번 트랙에 불러오고, 고른 배치에 맞는 뱅크에 패드를 올려요. **뱅크 A**는 패드 1이 킥이고, **뱅크 G**는 Beat-Train처럼 놓여 있어요. 열려 있는 프로젝트는 먼저 저장돼요. 한 번도 저장하지 않은 프로젝트는 먼저 물어봐요. 킷이 이미 열려 있으면 뱅크만 바뀌어요. 컴퓨터 소리만 들으려면 MPC의 볼륨을 줄이세요.

## 설정

- **Difficulty**: Easy(처음 설정), Medium, Hard, Expert. 곡에 있을 때만 골라요.
- **Beginner: kick and snare only**(처음에는 켜짐): 킥과 스네어 노트만 내려와요.
- **Scroll speed**: 빠를수록 노트 사이가 더 멀어져요.
- **Audio offset**: 내 타격이 늘 조금 빠르거나 늦으면, 여기서 5 ms 단위로 옮기세요.
- **Mute the song's drums**: 드럼 트랙(`drums.ogg`)이 조용해지고, 드럼은 내가 연주해요.
- **Pad sounds**: 곡에 `sounds` 폴더가 있으면, 칠 때마다 컴퓨터가 알맞은 소리를 내요([곡 목록](#곡-목록) 참고).

## 점수

타격은 **Perfect**(45 ms 이내), **Great**(90 ms), **Good**(150 ms)로 판정돼요. 치지 못하고 지나간 노트는 **Miss**이고, 연속 기록이 끊겨요. 연속으로 10개를 칠 때마다 배수가 올라가서 최대 x4까지 가요. 끝나면 페이지가 정확도와 판정별 개수를 보여 줘요. 곡마다 최고 점수는 브라우저에 남고 목록에 나와요.

곡이 끝났을 때 정확도가 80 % 이상이면 페이지가 다음 단계를 권해요. 먼저 **All the pads**(Beginner가 꺼져요), 그다음 **Next level**이에요. 누르면 그 레벨로 곡이 다시 시작돼요.

## 데모 곡

Perfect'OS에는 Cris Tof의 "Le Cercle"이 바로 연주할 수 있게 들어 있어요.

- Beat-Train 곡, 커버와 패드 소리가 함께 들어 있어요.
- 스템 네 개는 `PerfectOS/Samples/Stems`에 있어요.
- 킷은 `PerfectOS/Samples/Banks`의 **Le Cercle 91 BPM** 뱅크예요. **LOAD KIT**로 열어요(뱅크 A는 패드 1이 킥, 뱅크 B는 스템, 뱅크 C는 정리된 순서의 킷, 뱅크 D부터 F는 chop, 뱅크 G는 Beat-Train처럼 배치). 커버는 MPC에도 나와요.

처음 시작할 때 카드에 한 번만 복사돼요. 지우면 그대로 지워진 채로 있어요. 이 곡은 Cris Tof의 작품이고 모든 권리는 저작자에게 있으며, 저작자의 허락을 받아 Perfect'OS와 함께 공유해요.

## 곡 만들기

웹 페이지의 **Song → Kit** 탭([곡에서 킷으로](projects-and-files.md#웹-페이지에서-곡을-킷으로) 참고)은 킷마다 Beat-Train 곡을 만들어 줘요. 드럼 트랙의 타격에서 뽑은 드럼 악보(4단계 레벨), 오디오로 쓰는 스템 네 개, 킷의 주요 소리가 든 `sounds` 폴더예요. **Play in Beat-Train**을 누르면 그 곡으로 게임이 열려요. 전에 만든 킷은 킷 목록의 **Make for Beat-Train**으로 만들 수 있어요.

## 곡 목록

곡은 카드의 `BeatTrain/Songs` 폴더에서 와요. 곡마다 폴더 하나이고, Clone Hero의 개방형 형식을 따라요.

- `song.ini`: 제목, 아티스트, 오프셋.
- `notes.mid`: 악보예요. 게임은 그중 **PART DRUMS** 파트를 읽어요.
- 오디오 파일(`.ogg`, `.opus`, `.mp3`, `.wav`), 드럼은 `drums`.
- `album.jpg` 또는 `album.png`: 목록에 보이는 커버. 곡의 **Cover** 버튼은 컴퓨터의 그림을 커버로 정해요. 그림은 정사각형으로 잘라서 `album.jpg`로 저장돼요. **Song to Kit**은 곡 파일(MP3, FLAC, Ogg, WAV)에 들어 있는 커버를 저절로 가져가요.
- `sounds/`: 색마다 소리 하나. `kick`, `red`, `yellow`, `blue`, `orange`, `green`이에요. Beat-Train과 Trackyard가 쓰는 방식 그대로예요.

같은 곡이 부트 메뉴의 BeatTrain 시스템에서도 돼요. 곡을 추가하려면 폴더를 `BeatTrain/Songs`에 복사한 다음(SD 카드 접근이나 웹 페이지로) **Refresh**를 누르세요.

**Play** 옆의 **Delete**는 확인을 받은 뒤 카드에서 곡의 폴더를 지워요. 되돌릴 수 없어요.

Previous: [프로젝트와 파일](projects-and-files.md) · [Contents](../GUIDE.md) · Next: [설정](settings.md)
