# 13주차 · 해커톤 · Pathfinder

[전체 목차](../../../README.md) · 같은 주에 진행한 [웹서버 과제](../README.md)

2026.11.20–11.23 · [KCCI-Hackathon/pathfinder](https://github.com/KCCI-Hackathon/pathfinder)

> 풀 리퀘스트(Pull Request, PR) 13건 작성 · 12건 병합

[코드와 실행 방법](code/README.md) · 신청 판정, 추천과 공고 대조

수료·취업·이사 시점에 따라 신청 가능한 청년 정책을 보여 주는 프로젝트입니다. 신청 자격과 공고 확인 상태를 분리하고, 추천 전에 사용자에게 필요한 정보를 묻도록 했습니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **판정 근거** | 신청 시점에 맞는 모집 회차와 추천 근거를 연결하고 공고 인용을 검증했습니다. 요청 시간 제한과 재시도를 추가했습니다. 팀 통합 PR의 커밋 19개 중 8개를 작성했습니다. | [시점](https://github.com/KCCI-Hackathon/pathfinder/commit/bc2e7225718c7f6b056805f0e5752fc987dfa3dc) · [근거](https://github.com/KCCI-Hackathon/pathfinder/commit/fefa5c18558235c843d4ea35522e07b73a8bdc4c) · [재시도](https://github.com/KCCI-Hackathon/pathfinder/commit/b3babef61b57fbf3ecafbe72b40296c91a58e387) · [PR #2](https://github.com/KCCI-Hackathon/pathfinder/pull/2) |
| **중복 수혜** | 개인의 수혜 상태를 입력·저장하고, 받고 있는 혜택과의 충돌·부분 제한 및 계획에 함께 담은 정책끼리의 충돌을 화면에 구분해 표시했습니다. | [입력](https://github.com/KCCI-Hackathon/pathfinder/commit/ebcd471074bf09a367cb93b46fa998af6c7bb058) · [수혜 판정](https://github.com/KCCI-Hackathon/pathfinder/commit/be12ab0cbe8e10e2325c41fe7df27690687ca8d6) · [계획 충돌](https://github.com/KCCI-Hackathon/pathfinder/commit/74445bf1051c3c9a667cb5d912e3cda61d57fc33) |
| **추천 흐름** | 공통 조건을 먼저 묻고 답변마다 후보를 다시 판정하도록 했습니다. 인공지능(Artificial Intelligence, AI)이 추천한 경로를 시점·마감·상태가 표시된 카드로 구성했습니다. | [추천 연결](https://github.com/KCCI-Hackathon/pathfinder/commit/4ec29c227e1e67f25b29268cac5e8bc869537c31) · [PR #25](https://github.com/KCCI-Hackathon/pathfinder/pull/25) · [PR #44](https://github.com/KCCI-Hackathon/pathfinder/pull/44) |
| **공고 확인** | 공식 공고 대조 결과와 사용자가 직접 확인한 상태를 구분했습니다. 끊긴 링크를 목록으로 관리하고 한 페이지의 지연이 전체 검증을 중단시키지 않도록 했습니다. | [PR #38](https://github.com/KCCI-Hackathon/pathfinder/pull/38) |
| **별도 제안** | 확인 중 404·410 응답이 나온 정책을 해당 브라우저에서만 숨기고 복원하는 추가 제안은 **병합 없이 종료**됐습니다. | [PR #43](https://github.com/KCCI-Hackathon/pathfinder/pull/43) |
| **팀 통합** | 상담 기능의 환경 설정 예시를 보완하고, 가입·추천·채팅 변경을 모아 `dev`에서 `main`으로 병합하는 PR을 열었습니다. | [PR #12](https://github.com/KCCI-Hackathon/pathfinder/pull/12) · [PR #26](https://github.com/KCCI-Hackathon/pathfinder/pull/26) · [PR #39](https://github.com/KCCI-Hackathon/pathfinder/pull/39) · [PR #42](https://github.com/KCCI-Hackathon/pathfinder/pull/42) |
| **공모전 제출** | 제출용 소개 문서와 구조도를 추가하고, 설명 범위와 데모 진입 링크를 정리했습니다. | [PR #51](https://github.com/KCCI-Hackathon/pathfinder/pull/51) · [PR #52](https://github.com/KCCI-Hackathon/pathfinder/pull/52) · [PR #53](https://github.com/KCCI-Hackathon/pathfinder/pull/53) · [PR #54](https://github.com/KCCI-Hackathon/pathfinder/pull/54) |
