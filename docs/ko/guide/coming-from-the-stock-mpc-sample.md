# 기본 MPC Sample에서 넘어오셨나요

Previous: [개요](overview.md) · [Contents](../GUIDE.md) · Next: [기본기](basics.md)

Perfect'OS는 MPC Sample에 인쇄된 컨트롤을 그대로 써요. 기본 앱을 안다면 하던 일의 대부분이 그대로 돼요. 이 장은 같은 점, 다른 점, 그리고 습관을 바꾸는 방법을 정리해요.

Perfect'OS는 모든 페이지를 보여 주는 **Full**로 시작해요. **Basic**은 기본 앱의 페이지에 트랙, 플러그인, 믹서, Song을 더해서 보여 줘요([Basic과 Full](settings.md#basic과-full) 참고).

## 그대로인 것

- 인쇄된 버튼 이름의 뜻은 그대로예요. **CHOP**은 자르고, **SAMPLE RECORD**는 샘플을 녹음하고, **SAMPLE SELECT**는 브라우저를 열고, **NOTE REPEAT**는 반복하고, **16 LEVELS**는 패드 하나를 16개 패드에 펼치고, **MUTE**는 뮤트하고, **LOOP**는 지금 패드를 루프해요.
- 인쇄된 **SHIFT** 기능은 기본 앱처럼 동작해요. **SHIFT** + **SAMPLE**은 Input Config, **SHIFT** + **SEQ**는 Step Edit, **SHIFT** + **ERASE**는 복사, **SHIFT** + **PAD FX**는 Flex Beat, **SHIFT** + **CHOP**은 Note On, **SHIFT** + **LOOP**는 패드 리버스, **SHIFT** + **16 LEVELS**는 종류 정하기, **SHIFT** + **TAP TEMPO**는 메트로놈, **SHIFT** + **PLAY**는 이어서 재생, **SHIFT** + **−** / **+**는 실행 취소와 다시 실행이에요.
- 패드 아래에 인쇄된 **SHIFT** + 패드 기능도 기본 앱처럼 동작해요. 달라진 것은 **Pad 8**뿐이에요. Settings를 열고, MIDI Config는 그 안의 페이지 하나예요.
- 킷은 뱅크 8개(A–H)에 패드 128개가 있어요. **PAD BANK**는 다음 뱅크, **SHIFT** + **PAD BANK**는 이전 뱅크예요.
- 킷의 패드 페이지는 기본 앱의 Sample 모드 페이지예요. Trim, Tune, Amp Env, Play, Mix, Filter, Filt Env이고, 노브가 하는 일도 같아요. Stage에서는 하는 일에 따라 묶여 있어요. **B1**에 Trim, Tune, Amp Env, **B2**에 Play, **B3**에 Mix, Filter, Filt Env가 있어요.
- MPC 킷은 패드 색을 그대로 유지해요.
- **SAMPLE**을 누른 채 패드를 누르면 연주하지 않고 그 패드를 골라요.
- **SEQ RECORD**와 **PLAY**로 클립을 녹음해요. **ERASE** + 패드는 기본 앱처럼 패드나 그 노트를 지워요. **ERASE** + **SEQ RECORD**는 고른 패드의 노트를 바로 지워요. 기본 앱은 먼저 물어봐요. **SHIFT** + **−**로 되돌릴 수 있어요.
- **SHIFT** + **Pad 12**는 Song을 열어요. **SHIFT** + **Pad 16**은 Project를 열어요. 샘플 브라우저를 포함한 모든 페이지에서 돼요.
- **STOP**을 두 번 누르면 모든 노트가 멈춰요. 정지 상태에서 두 번째로 누르면 all notes off를 보내요.
- **TAP TEMPO**를 누른 채 엔코더를 돌리면 템포가 바뀌어요. 돌리지 않고 누르고 있으면 Tempo 페이지가 열려요.
- 엔코더를 누르면 다음 노브 카드로 넘어가요. Perfect'OS가 엔코더에 더한 것이 하나 있어요. 길게 누르면 Menu가 열려요([Menu](basics.md#menu) 참고).
- 프로젝트는 백그라운드에서 저장돼요. **SHIFT** + **Pad 16**, **B1**(**SAVE AS**)은 새 이름으로 저장해요.
- Knob FX, Pad FX, Flex Beat, 마스터 컴프레서는 기본 앱처럼 동작하고, 기본 이펙트가 기본 순서대로 들어 있어요.
- 레벨 미터는 기본 앱의 레벨에서 켜져요.

## 다른 것

| 기본 앱 | Perfect'OS |
| --- | --- |
| 프로젝트는 킷 하나예요. | 프로젝트에 트랙이 16개 있어요. 트랙은 킷, 키그룹, 플러그인 악기, MIDI 트랙, 오디오 트랙 중 무엇이든 될 수 있어요. 새 프로젝트에는 트랙이 없어요. 1번 트랙이 트랙 종류와 함께 열려요. 1번 트랙에 MPC의 기본 킷으로 시작하려면 Project 페이지에서 **B3**(**NEW**), 그다음 **B2**(**KIT**)를 누르세요. |
| **PAD BANK**를 누른 채 패드 1–8: 뱅크 A–H로 이동. | **PAD BANK**를 누른 채 패드: 트랙 1–16을 골라요. 뱅크를 옮기려면 **PAD BANK**를 누른 채 엔코더를 돌리거나 **−** / **+**를 누르세요. |
| **SAMPLE**은 Sample 모드를 열어요. | **SAMPLE**은 어느 페이지에서든 **Stage**, 즉 고른 트랙의 사운드 페이지를 열어요. 킷에서 Stage에는 Sample 모드 페이지가 있어요. Stage에서 **SAMPLE**을 누르면 **B1**의 첫 페이지로 돌아가요. **SAMPLE**을 누르고 있으면 트랙의 패드가 보여요. 킷에서는 **Pads**, 악기에서는 **Keys**예요. |
| Sequence 모드에서는 패드가 시퀀스를 골라요. | Settings > **SEQ** > **Scenes**를 켜면(기본은 꺼짐: 클립만) 시퀀스를 Perfect'OS가 부르는 이름인 씬으로 똑같이 해요. **SEQ**가 **Scenes**를 열고, 패드가 모든 트랙의 씬을 실행해요. **B2**와 **B3**는 **Roll**과 **Motion**을 열어요. 어느 페이지에서든 **SEQ**를 누르고 있으면 고른 트랙의 클립이 나오고, 그때 **SHIFT** + 패드는 씬을 실행해요. |
| 시퀀스는 킷의 모든 패드를 연주해요. | 씬은 트랙마다 클립 하나를 기억해요. 트랙마다 A–H 뱅크에 클립 128개가 따로 있어요. 씬에서 한 트랙만 다른 클립으로 바꾸려면 **B1**을 다시 눌러 **Clips**로 가거나, **SEQ**를 누른 채 패드를 누르세요. |
| Song 모드는 시퀀스 목록이에요. | **Song**은 트랙마다 레인이 있는 타임라인이에요. 클립을 배치하고, 마커와 템포 변화를 넣어요. 기본 프로젝트의 곡은 마커 하나가 한 스텝인 클립으로 열려요. |
| 프로젝트는 내부 드라이브에 있어요. | Perfect'OS의 프로젝트는 카드의 `PerfectOS/Projects`에 있어요. 프로젝트 목록에서 **B2**(**INTERNAL**)는 내부 드라이브를 보여 줘요. 기본 프로젝트는 복사본으로 열려요([MPC Sample 프로젝트](projects-and-files.md#mpc-sample-프로젝트) 참고). |
| **SHIFT** + **KNOB FX**(FX Select)는 패드 이펙트를 골라요. | **SHIFT** + **KNOB FX**는 이펙트 체인을 열어요. Track, Bus, Master, 그리고 킷에서는 Pad예요. |
| **SHIFT** + **SEQ RECORD**는 마지막 루프를 시퀀스로 가져와요. | **SHIFT** + **SEQ RECORD**(Recall)는 모든 트랙에서 마지막으로 연주한 구절을 각 트랙의 다음 빈 클립에 넣어요. |
| **SAMPLE RECORD**는 샘플을 녹음해요. | 킷에서는 같아요. 키그룹, 플러그인, MIDI 트랙에서는 연주하거나 부른 것을 노트로 녹음해요([악기나 목소리를 노트로 녹음하기](instrument-and-midi-tracks.md#악기나-목소리를-노트로-녹음하기) 참고). 오디오 트랙에서는 그 트랙의 **INPUT**을 열어요. |
| 루퍼가 없어요. | **LOOP**와 **16 LEVELS**를 함께 누르면 **Looper**가 열려요(Full에서). |
| 믹서가 없어요. | **PAD FX**와 **KNOB FX**를 함께 누르면 [믹서](mixer-and-effects.md#믹서)가 열려요. 모든 트랙, 서브믹스, 버스, 입력, 마스터에 센드, 이펙트, EQ, 컴프레서가 있어요. |
| **POWER**로 전원을 꺼요. | **POWER**를 짧게 누르면 Exit 화면이 열려요. 머무르기, 전원 끄기, 기본 앱으로 돌아가기 중에서 골라요. |

![킷의 Stage: Sample 모드처럼 AMP ENV](../../images/screens/stagekitampenv.png)

## 습관 바꾸기

기본 앱 사용자가 가장 먼저 찾는 동작들이에요.

1. **연주하기 전에 트랙을 고르세요.** 패드는 고른 트랙을 연주해요. **PAD BANK**를 누른 채 패드를 눌러 고르세요. 고른 트랙은 헤더 오른쪽에 나와요.
2. **킷을 만들고 예전처럼 쓰세요.** 새 프로젝트에서 1번 트랙에 트랙 종류가 보여요. **Drum**에서 엔코더를 누르고, 이어서 소스에서 누르세요. **SAMPLE SELECT**, **SAMPLE**, **CHOP**, **SAMPLE RECORD**, **16 LEVELS**는 기본 앱처럼 킷에서 동작해요.
3. **SEQ를 짧게 누르면 씬, 길게 누르면 클립이에요.** 씬은 기본으로 꺼져 있어요. 먼저 Settings > **SEQ** > **Scenes**를 **On**으로 하세요(꺼져 있으면 **SEQ**가 Clips를 열어요). **SEQ**를 짧게 누르면 **Scenes**가 열려요(그 트랙에서 마지막에 열었던 것이 Clips, Roll, Motion이면 그것이 열려요). **SEQ**를 길게 누르면 어느 페이지에서든 패드가 고른 트랙의 클립이 되고, **SHIFT** + 패드는 모든 트랙의 씬을 실행해요. 바뀌는 시점은 기본 앱처럼 재생 중인 클립이나 씬이 끝날 때이고, 정지 중이면 바로예요. 다음 마디에서 바꾸려면 Settings > **SEQ** > **Launch**를 **Next bar**로 하세요.

   ![SEQ를 누르고 있을 때: 시트](../../images/screens/seqsheet.png)

4. **뒤로 가려면 SHIFT + 엔코더 누르기.** Perfect'OS의 페이지는 서로에게서 열려요. **SHIFT** + 누르기는 한 페이지 뒤로 가요. **B1**은 모든 시트에서 BACK이나 CANCEL이에요. **SHIFT** + 패드 기능으로 연 페이지는 그 기능을 다시 누르면 닫혀요.
5. **기본 프로젝트를 여세요.** Project 페이지에서 **B2**(**OPEN**)를 누르세요. 내부 드라이브의 프로젝트는 **B2**(**INTERNAL**)를 누르고, 카드의 기본 프로젝트는 **MPC Sample** 폴더를 여세요.

---

Previous: [개요](overview.md) · [Contents](../GUIDE.md) · Next: [기본기](basics.md)
