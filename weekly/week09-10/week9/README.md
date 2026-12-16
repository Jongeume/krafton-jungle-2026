# 9주차 · Pintos · 지연 로딩과 초기 스택

[전체 목차](../../../README.md) › [9·10주차 목차](../README.md)

2026.10.22–10.28 · [pinn99k/final_pintos](https://github.com/pinn99k/final_pintos)

> 풀 리퀘스트(Pull Request, PR) 5건 작성 · 5건 병합 · 팀원 PR 1건 승인

[파일별 원문과 변경 줄](code/README.md) · 원본 라이선스의 재배포 제한으로 제 커밋의 해당 줄을 연결했습니다.

실행 파일의 각 페이지에 대해 읽을 위치와 크기를 먼저 등록하고, 처음 접근할 때 내용을 메모리에 읽도록 바꿨습니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **페이지 등록** | 실행 파일을 페이지 단위로 나눠 보조 페이지 테이블(Supplemental Page Table, SPT)에 등록했습니다. 각 페이지에 초기화 함수와 쓰기 가능 여부를 저장합니다. | [PR #151](https://github.com/pinn99k/final_pintos/pull/151) |
| **메타데이터 정리** | 초기화 정보에서 쓰지 않는 필드를 제거하고 페이지 구조체를 동적으로 할당하도록 수정했습니다. | [PR #152](https://github.com/pinn99k/final_pintos/pull/152) · [PR #153](https://github.com/pinn99k/final_pintos/pull/153) |
| **첫 접근** | 초기화 함수가 물리 프레임을 다시 할당하지 않도록 수정했습니다. 이미 받은 프레임에 파일 내용을 읽고 남은 영역을 0으로 채웁니다. | [PR #159](https://github.com/pinn99k/final_pintos/pull/159) |
| **초기 스택** | 익명 페이지에 스택 표시를 붙이고 프레임을 확보한 뒤, 스택 포인터를 사용자 스택의 시작 위치에 맞췄습니다. | [PR #160](https://github.com/pinn99k/final_pintos/pull/160) |

<details>
<summary>협업 기록 보기</summary>

- 팀원 PR 승인 · [승인 #1](https://github.com/pinn99k/final_pintos/pull/1#pullrequestreview-5612923223)

</details>
