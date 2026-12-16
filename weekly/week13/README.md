# 13주차 · 미니 웹서버와 리버스 프록시

[전체 목차](../../README.md) · 같은 주에 진행한 [Pathfinder 해커톤](pathfinder/README.md)

2026.11.23–11.26 · [kuk-hwan/WEEK13-Kkilkkilson](https://github.com/kuk-hwan/WEEK13-Kkilkkilson)

> 풀 리퀘스트(Pull Request, PR) 8건 작성 · 8건 병합 · 이슈 2건 작성 · 팀원 PR 12건 승인

[코드와 실행 방법](code/README.md) · 서버·데모와 테스트

C 웹서버에서 동시에 처리할 연결 수를 제한하고, 요청이 몰리거나 종료 신호가 들어왔을 때의 동작을 정의했습니다. 두 백엔드로 요청을 나누는 동작은 데모와 자동 테스트로 확인할 수 있게 했습니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **과부하 처리** | 고정된 수의 작업 스레드와 크기가 제한된 순환 큐를 넣었습니다. 큐가 가득 차면 새 연결에 `503 Service Unavailable` 응답을 시도하고 연결을 닫습니다. | [PR #21](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/21) |
| **안전한 종료** | 종료 신호가 오면 대기 중인 메인 루프를 깨워 새 연결 수락을 멈추고 유휴 연결을 닫도록 했습니다. 종료 중인 서버는 응답에 `Connection: close`를 보냅니다. | [PR #26](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/26) |
| **연결 재사용** | 한 연결에서 여러 요청을 순서대로 처리하도록 했습니다. 다음 요청의 바이트를 보존하고 요청별 상태 코드·응답 크기·처리 시간을 기록합니다. | [PR #27](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/27) |
| **프록시 설정과 검증** | 한 경로에 여러 백엔드를 지정할 수 있도록 설정을 확장했습니다. 기존 라운드 로빈 로직은 유지하고, 동시 요청 100개가 두 서버에 50개씩 분배되는지 확인하는 테스트를 추가했습니다. | [PR #33](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/33) |
| **시연과 자동 검사** | 데모 페이지와 `curl` 검사를 만들고 자동 빌드에 연결했습니다. 두 서버의 교대 응답, 한글 요청 본문, 없는 파일의 404 응답을 확인합니다. | [PR #34](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/34) |
| **발표 문서** | 실행 절차와 성능 그림을 정리하고, 스레드 풀을 선택한 이유를 블로킹 작업 격리와 여러 코어 활용 관점에서 설명했습니다. | [PR #39](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/39) · [PR #41](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/41) · [PR #43](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/43) |

<details>
<summary>협업 기록 보기</summary>

- 발표 문서 이슈 · [이슈 #40](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/issues/40) [이슈 #42](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/issues/42)
- 팀원 PR 승인 · [승인 #2](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/2#pullrequestreview-6016819016) [승인 #17](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/17#pullrequestreview-6017391219) [승인 #18](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/18#pullrequestreview-6017919737) [승인 #20](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/20#pullrequestreview-6033668277) [승인 #22](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/22#pullrequestreview-6034142650) [승인 #24](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/24#pullrequestreview-6036093428) [승인 #25](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/25#pullrequestreview-6036160306) [승인 #29](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/29#pullrequestreview-6040343164) [승인 #35](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/35#pullrequestreview-6051837712) [승인 #36](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/36#pullrequestreview-6050979265) [승인 #37](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/37#pullrequestreview-6051991823) [승인 #38](https://github.com/kuk-hwan/WEEK13-Kkilkkilson/pull/38#pullrequestreview-6053406706)

</details>
