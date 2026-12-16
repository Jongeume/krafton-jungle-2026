# DailyDrop · 코드

[주차 기록](../README.md) · [seo-dongyeon/DailyDrop](https://github.com/seo-dongyeon/DailyDrop)

[가입과 세션](core/auth.py)에서 삭제된 계정의 세션을 정리하고, [데이터베이스 인덱스](core/db.py)와 [오늘의 문제 배정](quiz/routes.py)으로 같은 날짜에 한 문제만 배정했습니다. [오늘의 퀴즈 화면](templates/quiz/today.html)은 PR #10 당시의 원문입니다.

- [공통 함수](core/utils.py)와 [경계 테스트](tests/test_utils.py)는 서로 맞는 PR #1의 점수식과 한국 시간 오전 10시 기준을 담았습니다. 이후 팀에서 바꾼 점수식은 제외했습니다. `demo-update/`는 날짜 이동과 초기화 화면이 추가된 시점의 발췌입니다.
- `app.py`의 기본 세션 키는 `<SET_SECRET_KEY>`로 바꿨습니다. 팀원의 퀴즈·랭킹 구현, 빈 패키지 파일, 초기 스텁과 더미 계정 시드는 제외했습니다.
- [힌트 응답의 전체 문맥](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L63-L70)에서 사용 횟수를 늘리기 전에 저장한 인덱스로 힌트를 읽습니다. 팀의 응답 객체 안에 있는 69행은 링크에서 확인하세요.
- 이 폴더에서 pytest로 `python -m pytest tests/test_utils.py`만 실행합니다. `test_db.py`는 모듈을 가져올 때 MongoDB에 접속해 ping을 보냅니다.
- **DB 주의** · 앱을 시작하면 [인덱스를 교체](core/db.py)할 수 있고 `setup_pool.py`와 `demo/routes.py`는 데이터를 지우므로 공유 DB에 연결하지 마세요. 이 발췌본만으로 앱을 실행할 수 없으며 팀 원본의 라우트와 템플릿도 필요합니다.

## 파일별 출처

Jongeume이 작성한 파일은 원문 그대로, 공유 파일은 본인 변경 줄만 보관했습니다. 서로 떨어진 구간은 원문 줄 번호 주석으로 구분했습니다. 발췌 파일에는 함수의 일부와 별도 문맥의 코드가 섞여 있어 원본 파일을 덮어쓰면 안 됩니다. 적용할 때는 링크에서 같은 커밋의 주변 코드와 함께 확인하세요.

### Flask와 테스트

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [app.py](app.py) | 발췌 · 앱 생성 · 기본 키 치환 | [dc04e07f](https://github.com/seo-dongyeon/DailyDrop/blob/dc04e07f40b1010908b2e994109e8440d9672f4c/app.py) · [L1–46](https://github.com/seo-dongyeon/DailyDrop/blob/dc04e07f40b1010908b2e994109e8440d9672f4c/app.py#L1-L46) |
| [core/auth.py](core/auth.py) | 전문 | [6018d9fa](https://github.com/seo-dongyeon/DailyDrop/blob/6018d9fa44b38d333fbe15647f7ebab91ff04d84/core/auth.py) |
| [core/db.py](core/db.py) | 전문 | [697b4972](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/core/db.py) |
| [core/utils.py](core/utils.py) | 전문 · PR #1 점수식과 날짜 경계 | [f5219a16](https://github.com/seo-dongyeon/DailyDrop/blob/f5219a167a46ef2d8daf9472471cd3083d2fe777/core/utils.py) |
| [demo/routes.py](demo/routes.py) | 전문 | [cd74c313](https://github.com/seo-dongyeon/DailyDrop/blob/cd74c3130e105b4e7596e25586e869972b9b740d/demo/routes.py) |
| [quiz/routes.py](quiz/routes.py) | 발췌 · 문제 배정 · 힌트 · 정답 처리 | [697b4972](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py) · [L8–42](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L8-L42), [L44](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L44), [L56–58](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L56-L58), [L63–66](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L63-L66), [L79–81](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L79-L81), [L104–107](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L104-L107), [L115–117](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L115-L117), [L124–125](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L124-L125), [L146–150](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/quiz/routes.py#L146-L150) |
| [setup_pool.py](setup_pool.py) | 전문 | [697b4972](https://github.com/seo-dongyeon/DailyDrop/blob/697b4972529c89d8318bd47a163d5d250ecec88a/setup_pool.py) |
| [test_db.py](test_db.py) | 전문 | [10c2158d](https://github.com/seo-dongyeon/DailyDrop/blob/10c2158deaad7f4bd4ea4ba489bdeae07f4dfb5a/test_db.py) |
| [tests/test_utils.py](tests/test_utils.py) | 전문 | [f5219a16](https://github.com/seo-dongyeon/DailyDrop/blob/f5219a167a46ef2d8daf9472471cd3083d2fe777/tests/test_utils.py) |

### 화면

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [templates/auth/login.html](templates/auth/login.html) | 전문 | [0ab7e444](https://github.com/seo-dongyeon/DailyDrop/blob/0ab7e444f96b737104acfeac03aba9a4cd1f4891/templates/auth/login.html) |
| [templates/auth/signup.html](templates/auth/signup.html) | 전문 | [0ab7e444](https://github.com/seo-dongyeon/DailyDrop/blob/0ab7e444f96b737104acfeac03aba9a4cd1f4891/templates/auth/signup.html) |
| [templates/base.html](templates/base.html) | 전문 | [30357055](https://github.com/seo-dongyeon/DailyDrop/blob/303570553a959e63a785a0e6611d4e240a5a66f0/templates/base.html) |
| [templates/quiz/today.html](templates/quiz/today.html) | 전문 · PR #10 화면 | [30357055](https://github.com/seo-dongyeon/DailyDrop/blob/303570553a959e63a785a0e6611d4e240a5a66f0/templates/quiz/today.html) |
| [templates/ranking/side_panel/_ranking_panel.html](templates/ranking/side_panel/_ranking_panel.html) | 발췌 · 랭킹 제목과 링크 | [7b6a0aec](https://github.com/seo-dongyeon/DailyDrop/blob/7b6a0aec69595eb23b159b8c7daaa0ca617339ba/templates/ranking/side_panel/_ranking_panel.html) · [L2–5](https://github.com/seo-dongyeon/DailyDrop/blob/7b6a0aec69595eb23b159b8c7daaa0ca617339ba/templates/ranking/side_panel/_ranking_panel.html#L2-L5) |
| [templates/ranking/side_panel/_stats_panel.html](templates/ranking/side_panel/_stats_panel.html) | 발췌 · 통계 제목 | [7b6a0aec](https://github.com/seo-dongyeon/DailyDrop/blob/7b6a0aec69595eb23b159b8c7daaa0ca617339ba/templates/ranking/side_panel/_stats_panel.html) · [L2](https://github.com/seo-dongyeon/DailyDrop/blob/7b6a0aec69595eb23b159b8c7daaa0ca617339ba/templates/ranking/side_panel/_stats_panel.html#L2) |

### 시연용 변경

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [demo-update/core/utils.py](demo-update/core/utils.py) | 발췌 · PR #30 날짜 이동 | [dc04e07f](https://github.com/seo-dongyeon/DailyDrop/blob/dc04e07f40b1010908b2e994109e8440d9672f4c/core/utils.py) · [L12–50](https://github.com/seo-dongyeon/DailyDrop/blob/dc04e07f40b1010908b2e994109e8440d9672f4c/core/utils.py#L12-L50) |
| [demo-update/templates/quiz/today.html](demo-update/templates/quiz/today.html) | 발췌 · PR #32 시연 화면 · 힌트 | [cd74c313](https://github.com/seo-dongyeon/DailyDrop/blob/cd74c3130e105b4e7596e25586e869972b9b740d/templates/quiz/today.html) · [L1–108](https://github.com/seo-dongyeon/DailyDrop/blob/cd74c3130e105b4e7596e25586e869972b9b740d/templates/quiz/today.html#L1-L108), [L112–140](https://github.com/seo-dongyeon/DailyDrop/blob/cd74c3130e105b4e7596e25586e869972b9b740d/templates/quiz/today.html#L112-L140), [L166–167](https://github.com/seo-dongyeon/DailyDrop/blob/cd74c3130e105b4e7596e25586e869972b9b740d/templates/quiz/today.html#L166-L167), [L170](https://github.com/seo-dongyeon/DailyDrop/blob/cd74c3130e105b4e7596e25586e869972b9b740d/templates/quiz/today.html#L170) |
