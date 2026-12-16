# 12주차 · 미니 Redis와 미니 DBMS

[전체 목차](../../../README.md) › [11·12주차 목차](../README.md)

2026.11.13–11.19 · [mg-2023/sw-ai-week11-12](https://github.com/mg-2023/sw-ai-week11-12) · [feat2-jongeume](https://github.com/mg-2023/sw-ai-week11-12/tree/feat2-jongeume)

> 풀 리퀘스트(Pull Request, PR) 1건 작성 · 0건 병합 · 이슈 8건 작성 · 팀원 PR 1건 승인

[코드와 실행 방법](code/README.md) · Redis·DBMS 구현과 테스트

메모리 기반 키·값 저장소와 파일 기반 데이터베이스 관리 시스템(Database Management System, DBMS)을 만들었습니다. 재시작 후에도 만료 시각을 보존하는지, 인덱스가 조회에 어떤 차이를 만드는지 확인할 수 있도록 테스트와 측정 도구를 추가했습니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **미니 Redis** | C로 Redis 직렬화 프로토콜 2판(Redis Serialization Protocol 2, RESP2)을 처리하는 이벤트 루프를 구현했습니다. 스냅샷 저장과 변경 명령을 순서대로 기록하는 파일(Append Only File, AOF)을 추가했습니다. | [이벤트 루프](https://github.com/mg-2023/sw-ai-week11-12/commit/83522f51f0e5cf244d6e7a85948dc9d62f187545) · [스냅샷](https://github.com/mg-2023/sw-ai-week11-12/commit/c4851f48334aedc7cece3e9e6dc3d6f8bfd8279f) · [변경 기록](https://github.com/mg-2023/sw-ai-week11-12/commit/183f3906feb802aa8d79675878f1155d25f1df45) |
| **만료와 복구** | 로그를 재생할 때 키의 유효 시간(Time to Live, TTL)을 연장한 기록이 사라지는 문제를 수정했습니다. 동시 증가 연산과 복구 시나리오도 테스트로 만들었습니다. | [만료 회귀 테스트](https://github.com/mg-2023/sw-ai-week11-12/commit/bb746ccf1086b990c23630cf72b40aa6ed5af42a) · [동시 증가](https://github.com/mg-2023/sw-ai-week11-12/commit/d5e33293293185257f1451013128f3dbaae531dc) |
| **미니 DBMS** | 구조화 질의어(Structured Query Language, SQL)의 `INSERT`와 `SELECT`를 해석하고 실행하도록 했습니다. 테이블을 파일로 저장하고 다시 읽는 복구 경로도 만들었습니다. | [구문 분석](https://github.com/mg-2023/sw-ai-week11-12/commit/04501f957f891ca17f38d0a62e847022c8437e5e) · [실행](https://github.com/mg-2023/sw-ai-week11-12/commit/fb75cf8101baa2eb3eadd14cf58174bfe61f7d65) · [저장·복구](https://github.com/mg-2023/sw-ai-week11-12/commit/a7114979c2836d42e47d424066d672f840dfd5f1) |
| **조회와 동시성** | `id` 조회에 B+ 트리 인덱스를 연결했습니다. 100만 건을 대상으로 한 비교 도구와 서버 동시 요청 테스트를 추가했습니다. | [인덱스](https://github.com/mg-2023/sw-ai-week11-12/commit/119a7494b63f888c8d864485244f7019ef1eb053) · [측정](https://github.com/mg-2023/sw-ai-week11-12/commit/5e0138dc7e66783f29cb285680241c1be460bfe1) · [동시성](https://github.com/mg-2023/sw-ai-week11-12/commit/69e60b9086b03ba4b4e3121dc5ddc66383a28dcc) |
| **팀 저장소 제출** | 개인 저장소의 `mini-redis` v1.3.0과 `mini-dbms` v0.3.0을 커밋 이력과 함께 가져왔습니다. 제 제출은 **병합 없이 종료**됐고, 팀원 제출은 제가 승인하고 병합했습니다. | [PR #104](https://github.com/mg-2023/sw-ai-week11-12/pull/104) · [승인 #103](https://github.com/mg-2023/sw-ai-week11-12/pull/103#pullrequestreview-5968160423) |

<details>
<summary>협업 기록 보기</summary>

- 요구사항과 설계 · [이슈 #74](https://github.com/mg-2023/sw-ai-week11-12/issues/74) [이슈 #75](https://github.com/mg-2023/sw-ai-week11-12/issues/75) [이슈 #76](https://github.com/mg-2023/sw-ai-week11-12/issues/76) [이슈 #77](https://github.com/mg-2023/sw-ai-week11-12/issues/77)
- 구현·연동과 측정 · [이슈 #78](https://github.com/mg-2023/sw-ai-week11-12/issues/78) [이슈 #79](https://github.com/mg-2023/sw-ai-week11-12/issues/79) [이슈 #80](https://github.com/mg-2023/sw-ai-week11-12/issues/80) [이슈 #81](https://github.com/mg-2023/sw-ai-week11-12/issues/81)

</details>
