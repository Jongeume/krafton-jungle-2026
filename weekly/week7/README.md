# 7주차 · Pintos · 스레드

[전체 목차](../../README.md)

2026.10.10–10.15 · [picky232/ThreeJ-team-Pintos](https://github.com/picky232/ThreeJ-team-Pintos)

> 풀 리퀘스트(Pull Request, PR) 5건 작성 · 4건 병합 · 이슈 2건 작성 · 팀원 PR 8건 승인

[파일별 원문과 변경 줄](code/README.md) · 원본 라이선스의 재배포 제한으로 제 커밋의 해당 줄을 연결했습니다.

우선순위가 높은 스레드가 락을 기다릴 때 락 보유자의 우선순위를 올립니다. 여러 락 중 하나만 풀었을 때도 다른 락의 대기자가 준 우선순위는 유지해야 합니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **알람 분석** | `timer_sleep`이 시간을 계속 확인하는 과정과 타이머 인터럽트가 맡을 일을 정리했습니다. | [이슈 #9](https://github.com/picky232/ThreeJ-team-Pintos/issues/9) · [이슈 #10](https://github.com/picky232/ThreeJ-team-Pintos/issues/10) · [PR #16](https://github.com/picky232/ThreeJ-team-Pintos/pull/16) |
| **알람 구현안** | 깨울 시각순으로 스레드를 정렬해 대기시키고, 매 틱마다 시간이 된 스레드만 깨우는 안을 제출했습니다. **병합 없이 종료**됐습니다. 팀에서 채택한 별도 구현은 제가 검토하고 병합했습니다. | [PR #20](https://github.com/picky232/ThreeJ-team-Pintos/pull/20) · [승인 #21](https://github.com/picky232/ThreeJ-team-Pintos/pull/21#pullrequestreview-5490189592) |
| **우선순위 기부** | 락을 기다리는 스레드의 우선순위가 더 높으면 보유자에게 기부합니다. 기부를 받은 동안 기본 우선순위가 바뀌어도 현재 기부 효과가 사라지지 않게 했습니다. | [PR #24](https://github.com/picky232/ThreeJ-team-Pintos/pull/24) · [PR #25](https://github.com/picky232/ThreeJ-team-Pintos/pull/25) |
| **락 해제** | 해제한 락을 기다리는 기부자만 목록에서 뺍니다. 남은 기부자 중 가장 높은 값과 기본값을 비교해 새 우선순위를 정합니다. | [PR #27](https://github.com/picky232/ThreeJ-team-Pintos/pull/27) |

<details>
<summary>협업 기록 보기</summary>

- 그 밖의 팀원 PR 승인 · [승인 #15](https://github.com/picky232/ThreeJ-team-Pintos/pull/15#pullrequestreview-5485811373) [승인 #22](https://github.com/picky232/ThreeJ-team-Pintos/pull/22#pullrequestreview-5490211659) [승인 #23](https://github.com/picky232/ThreeJ-team-Pintos/pull/23#pullrequestreview-5503237599) [승인 #26](https://github.com/picky232/ThreeJ-team-Pintos/pull/26#pullrequestreview-5514678323) [승인 #28](https://github.com/picky232/ThreeJ-team-Pintos/pull/28#pullrequestreview-5527338373) [승인 #29](https://github.com/picky232/ThreeJ-team-Pintos/pull/29#pullrequestreview-5527353314) [승인 #30](https://github.com/picky232/ThreeJ-team-Pintos/pull/30#pullrequestreview-5527359702)

</details>
