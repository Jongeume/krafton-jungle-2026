# 11주차 · 미니 React

[전체 목차](../../../README.md) › [11·12주차 목차](../README.md)

2026.11.06–11.11 · [mg-2023/sw-ai-week11-12](https://github.com/mg-2023/sw-ai-week11-12) · [feat-Jongeume](https://github.com/mg-2023/sw-ai-week11-12/tree/feat-Jongeume)

> 풀 리퀘스트(Pull Request, PR) 0건 작성 · 0건 병합 · 이슈 22건 작성 · 팀원 PR 1건 승인

[코드와 실행 방법](code/README.md) · 세 가지 엔진, 오목과 테스트

상태가 바뀌면 화면에서 어느 부분을 다시 그려야 하는지 확인하는 렌더링 엔진을 만들었습니다. 오목판에서 돌을 놓을 때 엔진별 갱신 과정을 비교할 수 있습니다.

팀 저장소의 개인 브랜치에 작성 커밋 47개가 남아 있습니다. 1단계 이슈에서 인공지능(Artificial Intelligence, AI)을 활용한 구현과 코드 학습·검증을 구분해 기록했습니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **화면 비교** | 문서 객체 모델(Document Object Model, DOM)을 가상 트리로 변환합니다. 이전 트리와 다음 트리를 비교해 변경할 노드와 작업 목록을 만듭니다. | [변환](https://github.com/mg-2023/sw-ai-week11-12/commit/dbcb040e7c3d4127adde882700fa14642ca9fab4) · [비교](https://github.com/mg-2023/sw-ai-week11-12/commit/9f6f3771e6c93e0cb2bdb9b8293cc6da335fc2ab) |
| **부분 갱신** | 변경 목록을 실제 화면에 적용하고 이전·다음 상태로 이동할 수 있도록 했습니다. 검증 페이지에서 두 화면과 변경 목록을 함께 확인할 수 있습니다. | [변경·이력](https://github.com/mg-2023/sw-ai-week11-12/commit/60a1508a27b6787e9770dd4d6e165eecb78d6472) · [검증 페이지](https://github.com/mg-2023/sw-ai-week11-12/commit/2c39b1522c3147d5be14950bb1676cd2cdad861c) |
| **상태와 효과** | 상태가 바뀌면 변경된 부분만 반영하도록 했습니다. `useEffect`는 화면을 바꾼 다음 실행하고, 다시 실행하기 전에 이전 효과를 정리합니다. | [상태 갱신](https://github.com/mg-2023/sw-ai-week11-12/commit/c2471a11bc6c44de9f4df2a78d6a8235a5059e73) · [효과 처리](https://github.com/mg-2023/sw-ai-week11-12/commit/deaa6f5b04f3470ed7ff12c8b094cd34cd6be022) |
| **렌더링 비교** | 여러 상태 변경을 한 번에 처리하는 방식과 마이크로태스크로 모아 처리하는 방식을 만들었습니다. 오목 화면에 엔진별 내부 상태와 변경된 노드를 표시했습니다. | [일괄 처리](https://github.com/mg-2023/sw-ai-week11-12/commit/33f66cb49c802bc633092a9bb46f298a06e6926e) · [엔진 비교](https://github.com/mg-2023/sw-ai-week11-12/commit/a2a579981f60d49cb46bbbed24123e5bdb634a5d) · [시연](https://github.com/mg-2023/sw-ai-week11-12/commit/e616e3203116bd51727ef7576bc3add06de5dc1d) |

<details>
<summary>협업 기록 보기</summary>

- 설계와 사전 학습 · [이슈 #20](https://github.com/mg-2023/sw-ai-week11-12/issues/20) [이슈 #21](https://github.com/mg-2023/sw-ai-week11-12/issues/21) [이슈 #22](https://github.com/mg-2023/sw-ai-week11-12/issues/22) [이슈 #23](https://github.com/mg-2023/sw-ai-week11-12/issues/23) [이슈 #24](https://github.com/mg-2023/sw-ai-week11-12/issues/24)
- 구현과 화면 확인 · [이슈 #25](https://github.com/mg-2023/sw-ai-week11-12/issues/25) [이슈 #26](https://github.com/mg-2023/sw-ai-week11-12/issues/26) [이슈 #27](https://github.com/mg-2023/sw-ai-week11-12/issues/27) [이슈 #28](https://github.com/mg-2023/sw-ai-week11-12/issues/28) [이슈 #29](https://github.com/mg-2023/sw-ai-week11-12/issues/29) [이슈 #30](https://github.com/mg-2023/sw-ai-week11-12/issues/30)
- 코드 읽기 · [이슈 #31](https://github.com/mg-2023/sw-ai-week11-12/issues/31) [이슈 #32](https://github.com/mg-2023/sw-ai-week11-12/issues/32) [이슈 #33](https://github.com/mg-2023/sw-ai-week11-12/issues/33) [이슈 #34](https://github.com/mg-2023/sw-ai-week11-12/issues/34)
- 경계 사례와 테스트 · [이슈 #35](https://github.com/mg-2023/sw-ai-week11-12/issues/35) [이슈 #36](https://github.com/mg-2023/sw-ai-week11-12/issues/36) [이슈 #37](https://github.com/mg-2023/sw-ai-week11-12/issues/37) [이슈 #38](https://github.com/mg-2023/sw-ai-week11-12/issues/38)
- 설계 설명 · [이슈 #39](https://github.com/mg-2023/sw-ai-week11-12/issues/39) [이슈 #40](https://github.com/mg-2023/sw-ai-week11-12/issues/40) [이슈 #41](https://github.com/mg-2023/sw-ai-week11-12/issues/41)
- 팀원 PR 승인 · [승인 #69](https://github.com/mg-2023/sw-ai-week11-12/pull/69#pullrequestreview-5859048915)

</details>
