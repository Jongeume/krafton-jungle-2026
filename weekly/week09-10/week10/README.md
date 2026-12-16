# 10주차 · Pintos · 복제와 메모리 회수

[전체 목차](../../../README.md) › [9·10주차 목차](../README.md)

2026.10.29–11.04 · [pinn99k/final_pintos](https://github.com/pinn99k/final_pintos)

> 풀 리퀘스트(Pull Request, PR) 12건 작성 · 12건 병합

[파일별 원문과 변경 줄](code/README.md) · 원본 라이선스의 재배포 제한으로 제 커밋의 해당 줄을 연결했습니다.

프로세스를 복제할 때 페이지 종류에 맞게 복사하고, 종료할 때 수정된 파일 내용이 부모 프로세스에 보이도록 정리 순서를 고쳤습니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **스택 경계** | 스레드에 `stack_bottom`을 기록하고 페이지 폴트 처리기에서 접근 주소와 스택 포인터를 확인하도록 수정했습니다. | [PR #166](https://github.com/pinn99k/final_pintos/pull/166) · [PR #168](https://github.com/pinn99k/final_pintos/pull/168) |
| **프로세스 복제** | `fork`에서 보조 페이지 테이블(Supplemental Page Table, SPT)을 복사합니다. 초기화 전 페이지는 지연 로딩 상태를 유지하고, 익명 페이지는 새 프레임에 복사했습니다. 자식 페이지를 중복 조회하던 부분도 줄였습니다. | [PR #172](https://github.com/pinn99k/final_pintos/pull/172) · [PR #173](https://github.com/pinn99k/final_pintos/pull/173) |
| **파일 매핑 해제** | `munmap`에서 매핑한 범위의 페이지를 제거합니다. 수정된 페이지만 파일에 다시 쓰고, 한 번도 접근하지 않은 페이지의 파일도 닫도록 했습니다. | [PR #177](https://github.com/pinn99k/final_pintos/pull/177) |
| **종료 순서** | 부모가 깨어나 파일을 먼저 읽으면 자식이 변경한 내용이 보이지 않을 수 있었습니다. `process_cleanup()`이 끝난 뒤 부모를 깨우도록 순서를 바꿨습니다. | [PR #178](https://github.com/pinn99k/final_pintos/pull/178) |
| **스왑 인** | 스왑 슬롯 관리 구조와 락을 초기화하고, 익명 페이지는 스왑 디스크에서, 파일 기반 페이지는 원본 파일에서 다시 읽도록 구현했습니다. | [PR #180](https://github.com/pinn99k/final_pintos/pull/180) · [PR #182](https://github.com/pinn99k/final_pintos/pull/182) · [PR #183](https://github.com/pinn99k/final_pintos/pull/183) · [PR #185](https://github.com/pinn99k/final_pintos/pull/185) |
| **파일 읽기** | 파일 기반 페이지와 지연 로딩 경로에서 `file_read_at` 호출이 중복되던 분기를 정리했습니다. | [PR #186](https://github.com/pinn99k/final_pintos/pull/186) · [PR #187](https://github.com/pinn99k/final_pintos/pull/187) |
