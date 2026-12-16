# 2026 Krafton Jungle

크래프톤 정글 과정 동안의 **주차별 과제 코드 · 공부 노트 · 블로그 글** 저장소.
주차별 진척도는 [깃허브 프로젝트 — 크래프톤 정글 2026 학습 기록](https://github.com/users/Jongeume/projects/1) 에서 봅니다.

## 📂 폴더 구조

```
krafton-jungle-2026/
├── weekly/                          # 주차별 과제 코드 · 협업 기록
│   ├── week1/                       # DailyDrop
│   ├── week02-03/                   # 자료구조 & 알고리즘 (Python)
│   │   ├── week2/
│   │   │   ├── 1. basic/            # 기본 15문제
│   │   │   └── 2. advanced/         # 심화 5문제
│   │   └── week3/
│   │       ├── 1. basic/            # 기본 9문제
│   │       └── 2. advanced/         # 심화 3문제
│   ├── week4/                       # C 자료구조 구현
│   │   └── Data-Structures/
│   │       ├── Linked_List/         # Q1 ~ Q7
│   │       ├── Stack_and_Queue/     # Q1 ~ Q7
│   │       ├── Binary_Tree/         # Q1 ~ Q8
│   │       └── Binary_Search_Tree/  # Q1 ~ Q5
│   ├── week5/                       # C 메모리 버그 gdb 디버깅
│   │   ├── challenges/              # 01_use_after_free ~ 20_vector_stale_pointer
│   │   └── scripts/
│   ├── week6/
│   │   └── malloc-lab/              # 동적 메모리 할당기 구현 (Dev Container 포함)
│   ├── week7/                       # Pintos 스레드
│   ├── week09-10/                   # Pintos 가상 메모리
│   │   ├── week9/
│   │   └── week10/
│   ├── week11-12/                   # 미니 React · Redis · DBMS
│   │   ├── week11/
│   │   └── week12/
│   └── week13/                      # 미니 웹서버 · 리버스 프록시
│       └── pathfinder/              # 청년 정책 해커톤
├── study-notes/                     # 책 · 개념 공부 노트
│   └── csapp/
│       └── 09-virtual-memory/       # CS:APP 9장 가상메모리 (9.1 ~ 9.6.3)
├── blog/                            # 블로그 글 아카이브 (블로그 리포에서 자동 미러링)
│   └── _posts/
└── README.md
```

| 폴더 | 언어 | 문제 수 | 비고 |
|---|---|---|---|
| [`weekly/week02-03/week2`](weekly/week02-03/week2) | Python | 15 + 5 | 문자열 · 배열부터 재귀 · 백트래킹 · 정렬까지 |
| [`weekly/week02-03/week3`](weekly/week02-03/week3) | Python | 9 + 3 | 트리 · 그래프 · DP · 그리디, 위상 정렬 · LCS · 다익스트라 |
| [`weekly/week4`](weekly/week4) | C | 27 | 연결 리스트 · 스택 / 큐 · 이진 트리 · BST 를 C 로 구현 |
| [`weekly/week5`](weekly/week5) | C | 20 | 메모리 버그를 gdb 로 찾고 고치기 (분석 README 01 ~ 07) |
| [`weekly/week6`](weekly/week6) | C | — | malloc-lab 진행 중 — Dev Container 로 `-m32` 빌드 환경 준비 |
| [`study-notes/csapp`](study-notes/csapp) | — | — | CS:APP 9장 9.1 ~ 9.6.3 (9.7 ~ 9.11 예정) |

## 주차별 협업 기록

**코드**에서 직접 작성한 소스와 테스트를 볼 수 있습니다. 공유 파일은 작성 구간과 원문을 함께 표시했습니다. Pintos는 원본 라이선스의 재배포 제한에 따라 **원문 줄**에서 제 변경 내용을 확인할 수 있습니다.

Jongeume 계정으로 외부 저장소 6개에 **풀 리퀘스트(Pull Request, PR) 62건**을 보냈고 **59건이 병합됐습니다**. 다른 사람이 소유한 저장소 5개에서 49건 중 47건, 해커톤 조직 저장소에서 13건 중 12건이 병합됐습니다.

| 주차 · 프로젝트 | 주요 작업 | PR 작성 | 병합 | 이슈 작성 | 팀원 PR 승인 |
|---|---|---:|---:|---:|---:|
| [1주차 · DailyDrop](weekly/week1/README.md) · [코드](weekly/week1/code/README.md) | 회원 인증과 날짜별 퀴즈 배정 | 18 | 18 | 0 | 0 |
| [7주차 · Pintos · 스레드](weekly/week7/README.md) · [원문 줄](weekly/week7/code/README.md) | 잠든 스레드 깨우기와 락별 우선순위 복원 | 5 | 4 | 2 | 8 |
| [9주차 · Pintos · 지연 로딩과 초기 스택](weekly/week09-10/week9/README.md) · [원문 줄](weekly/week09-10/week9/code/README.md) | 실행 파일의 지연 로딩과 초기 스택 구성 | 5 | 5 | 0 | 1 |
| [10주차 · Pintos · 복제와 메모리 회수](weekly/week09-10/week10/README.md) · [원문 줄](weekly/week09-10/week10/code/README.md) | 프로세스 복제, 파일 매핑 해제와 스왑 인 | 12 | 12 | 0 | 0 |
| [11주차 · 미니 React](weekly/week11-12/week11/README.md) · [코드](weekly/week11-12/week11/code/README.md) | 가상 DOM 갱신과 오목 화면의 렌더링 비교 | 0 | 0 | 22 | 1 |
| [12주차 · 미니 Redis와 미니 DBMS](weekly/week11-12/week12/README.md) · [코드](weekly/week11-12/week12/code/README.md) | 키 만료와 재시작 복구, B+ 트리 조회 | 1 | 0 | 8 | 1 |
| [13주차 · 미니 웹서버와 리버스 프록시](weekly/week13/README.md) · [코드](weekly/week13/code/README.md) | 연결 큐, 안전한 종료와 요청 분산 검증 | 8 | 8 | 2 | 12 |
| [13주차 · 해커톤 · Pathfinder](weekly/week13/pathfinder/README.md) · [코드](weekly/week13/pathfinder/code/README.md) | 청년 정책의 신청 시점 판정, 추천과 공고 대조 | 13 | 12 | 0 | 0 |
| **합계** | | **62** | **59** | **34** | **23** |

2026년 정글 과제 기준입니다. 날짜는 한국 시간 기준 첫 활동일과 마지막 활동일입니다. 발표일에 마무리한 작업은 해당 과제에 포함했습니다. 병합 수는 각 PR의 대상 브랜치 기준입니다. 팀 변경을 모아 올린 PR도 포함하므로 기능 수와는 다릅니다.

## 📝 study-notes
- [CS:APP 9장 가상메모리](study-notes/csapp/09-virtual-memory/README.md) — 절마다 요약 · 비유 · 설명 구조, 9.1 ~ 9.6.3

## ✍️ blog
- 발행된 블로그 : [jongeume.github.io](https://jongeume.github.io)
- [몰입과 소통 사이에서](blog/_posts/2026-09-01-jungle-essay.md) (2026-09-01, 에세이)

---

### 컨벤션
- 브랜치 : 주차 과제는 `weekN`, 공부 노트는 `cs/weekN` → `main` 으로 PR
- 챕터 · 글 폴더는 `01-`, `02-` 번호 접두사 + 영문 슬러그 (읽는 순서대로 정렬)
- 각 폴더의 `README.md` 가 그 안의 목차 역할
- 이미지는 `assets/`, 실습 코드는 `code/`
- `blog/` 는 블로그 리포의 `_posts/` 를 자동으로 옮겨 오는 아카이브 — 여기서 직접 고치지 않는다
