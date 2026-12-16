# 미니 Redis와 미니 DBMS · 코드

[주차 기록](../README.md) · [mg-2023/sw-ai-week11-12](https://github.com/mg-2023/sw-ai-week11-12)

[미니 Redis 저장소](mini-redis/src/store.c)와 [로그 복구](mini-redis/src/persist.c), [미니 DBMS의 B+ 트리](mini-dbms/src/bptree.c)와 [실행기](mini-dbms/src/executor.c)를 작업했습니다.

[feat2-jongeume 제출본](https://github.com/mg-2023/sw-ai-week11-12/tree/c3670483cee787aedde400d323eaba864f0b9c71)의 [PR #104](https://github.com/mg-2023/sw-ai-week11-12/pull/104)는 **미병합**입니다. #103의 팀원 구현은 제외했습니다. 아래 링크는 두 하위 폴더와 트리 내용이 일치하는 개인 작업 이력입니다. 제출본에서 확인하려면 [mini-redis](https://github.com/mg-2023/sw-ai-week11-12/tree/c3670483cee787aedde400d323eaba864f0b9c71/mini-redis) 또는 [mini-dbms](https://github.com/mg-2023/sw-ai-week11-12/tree/c3670483cee787aedde400d323eaba864f0b9c71/mini-dbms) 아래에 같은 상대경로를 붙입니다.

### Windows에서 확인하기

MinGW GCC와 Python이 있는 환경에서 각 폴더의 별도 사본을 사용합니다.

- **mini-redis v1.3.0**은 외부 참조 구현과 공식 벡터를 제외했습니다. 원본의 [src/siphash.c](https://github.com/mg-2023/sw-ai-week11-12/blob/c3670483cee787aedde400d323eaba864f0b9c71/mini-redis/src/siphash.c)와 [tests/siphash_vectors.h](https://github.com/mg-2023/sw-ai-week11-12/blob/c3670483cee787aedde400d323eaba864f0b9c71/mini-redis/tests/siphash_vectors.h)를 같은 위치에 복원한 뒤 `mingw32-make all test`, `python tests/test_integration.py`, `python tests/test_scenarios.py`를 실행합니다. [SipHash 원저작자](https://github.com/veorq/SipHash)는 Jean-Philippe Aumasson과 Daniel J. Bernstein이며 참조 구현은 CC0입니다.
- **mini-dbms v0.3.0**은 `mingw32-make test`, `mingw32-make test-server`로 확인합니다. `data/catalog.txt`에는 테이블 정의만 있습니다. `tests/sql/`은 테스트 입력과 기대 출력입니다.

## 파일별 출처

Jongeume의 구현과 테스트를 원문 그대로 보관했습니다. 파일명은 로컬 사본, 커밋 번호는 고정된 원문으로 연결됩니다.

### 미니 Redis · 구현과 실행

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [mini-redis/Makefile](mini-redis/Makefile) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/Makefile) |
| [mini-redis/examples/benchmark.ps1](mini-redis/examples/benchmark.ps1) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/examples/benchmark.ps1) |
| [mini-redis/examples/benchmark.py](mini-redis/examples/benchmark.py) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/examples/benchmark.py) |
| [mini-redis/examples/demo.py](mini-redis/examples/demo.py) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/examples/demo.py) |
| [mini-redis/examples/report_api.c](mini-redis/examples/report_api.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/examples/report_api.c) |
| [mini-redis/src/commands.c](mini-redis/src/commands.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/commands.c) |
| [mini-redis/src/commands.h](mini-redis/src/commands.h) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/commands.h) |
| [mini-redis/src/net.c](mini-redis/src/net.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/net.c) |
| [mini-redis/src/net.h](mini-redis/src/net.h) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/net.h) |
| [mini-redis/src/persist.c](mini-redis/src/persist.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/persist.c) |
| [mini-redis/src/persist.h](mini-redis/src/persist.h) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/persist.h) |
| [mini-redis/src/resp.c](mini-redis/src/resp.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/resp.c) |
| [mini-redis/src/resp.h](mini-redis/src/resp.h) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/resp.h) |
| [mini-redis/src/server.c](mini-redis/src/server.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/server.c) |
| [mini-redis/src/siphash.h](mini-redis/src/siphash.h) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/siphash.h) |
| [mini-redis/src/store.c](mini-redis/src/store.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/store.c) |
| [mini-redis/src/store.h](mini-redis/src/store.h) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/src/store.h) |

### 미니 Redis · 테스트와 입력

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [mini-redis/tests/test_commands.c](mini-redis/tests/test_commands.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/tests/test_commands.c) |
| [mini-redis/tests/test_integration.py](mini-redis/tests/test_integration.py) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/tests/test_integration.py) |
| [mini-redis/tests/test_persist.c](mini-redis/tests/test_persist.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/tests/test_persist.c) |
| [mini-redis/tests/test_resp.c](mini-redis/tests/test_resp.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/tests/test_resp.c) |
| [mini-redis/tests/test_scenarios.py](mini-redis/tests/test_scenarios.py) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/tests/test_scenarios.py) |
| [mini-redis/tests/test_siphash.c](mini-redis/tests/test_siphash.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/tests/test_siphash.c) |
| [mini-redis/tests/test_store.c](mini-redis/tests/test_store.c) | 전문 | [48455e12](https://github.com/mg-2023/sw-ai-week11-12/blob/48455e128bccd43a3d9f7b5242ab145e5c689b82/tests/test_store.c) |

### 미니 DBMS · 구현과 실행

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [mini-dbms/Makefile](mini-dbms/Makefile) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/Makefile) |
| [mini-dbms/data/catalog.txt](mini-dbms/data/catalog.txt) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/data/catalog.txt) |
| [mini-dbms/src/bptree.c](mini-dbms/src/bptree.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/bptree.c) |
| [mini-dbms/src/bptree.h](mini-dbms/src/bptree.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/bptree.h) |
| [mini-dbms/src/catalog.c](mini-dbms/src/catalog.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/catalog.c) |
| [mini-dbms/src/catalog.h](mini-dbms/src/catalog.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/catalog.h) |
| [mini-dbms/src/cli.c](mini-dbms/src/cli.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/cli.c) |
| [mini-dbms/src/cli.h](mini-dbms/src/cli.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/cli.h) |
| [mini-dbms/src/db.c](mini-dbms/src/db.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/db.c) |
| [mini-dbms/src/db.h](mini-dbms/src/db.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/db.h) |
| [mini-dbms/src/executor.c](mini-dbms/src/executor.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/executor.c) |
| [mini-dbms/src/executor.h](mini-dbms/src/executor.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/executor.h) |
| [mini-dbms/src/http.c](mini-dbms/src/http.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/http.c) |
| [mini-dbms/src/http.h](mini-dbms/src/http.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/http.h) |
| [mini-dbms/src/lexer.c](mini-dbms/src/lexer.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/lexer.c) |
| [mini-dbms/src/lexer.h](mini-dbms/src/lexer.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/lexer.h) |
| [mini-dbms/src/main.c](mini-dbms/src/main.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/main.c) |
| [mini-dbms/src/os.c](mini-dbms/src/os.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/os.c) |
| [mini-dbms/src/os.h](mini-dbms/src/os.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/os.h) |
| [mini-dbms/src/parser.c](mini-dbms/src/parser.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/parser.c) |
| [mini-dbms/src/parser.h](mini-dbms/src/parser.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/parser.h) |
| [mini-dbms/src/result.c](mini-dbms/src/result.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/result.c) |
| [mini-dbms/src/result.h](mini-dbms/src/result.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/result.h) |
| [mini-dbms/src/server.c](mini-dbms/src/server.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/server.c) |
| [mini-dbms/src/server.h](mini-dbms/src/server.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/server.h) |
| [mini-dbms/src/table.c](mini-dbms/src/table.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/table.c) |
| [mini-dbms/src/table.h](mini-dbms/src/table.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/table.h) |
| [mini-dbms/src/threadpool.c](mini-dbms/src/threadpool.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/threadpool.c) |
| [mini-dbms/src/threadpool.h](mini-dbms/src/threadpool.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/src/threadpool.h) |

### 미니 DBMS · 테스트와 입력

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [mini-dbms/tests/measure_lock_wait.py](mini-dbms/tests/measure_lock_wait.py) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/measure_lock_wait.py) |
| [mini-dbms/tests/measure_scan.py](mini-dbms/tests/measure_scan.py) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/measure_scan.py) |
| [mini-dbms/tests/run_cli_tests.py](mini-dbms/tests/run_cli_tests.py) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/run_cli_tests.py) |
| [mini-dbms/tests/sql/basic_insert_select.expected](mini-dbms/tests/sql/basic_insert_select.expected) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/basic_insert_select.expected) |
| [mini-dbms/tests/sql/basic_insert_select.sql](mini-dbms/tests/sql/basic_insert_select.sql) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/basic_insert_select.sql) |
| [mini-dbms/tests/sql/comments.expected](mini-dbms/tests/sql/comments.expected) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/comments.expected) |
| [mini-dbms/tests/sql/comments.sql](mini-dbms/tests/sql/comments.sql) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/comments.sql) |
| [mini-dbms/tests/sql/error_stops.expected](mini-dbms/tests/sql/error_stops.expected) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/error_stops.expected) |
| [mini-dbms/tests/sql/error_stops.sql](mini-dbms/tests/sql/error_stops.sql) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/error_stops.sql) |
| [mini-dbms/tests/sql/limit.expected](mini-dbms/tests/sql/limit.expected) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/limit.expected) |
| [mini-dbms/tests/sql/limit.sql](mini-dbms/tests/sql/limit.sql) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/limit.sql) |
| [mini-dbms/tests/sql/multi_rows.expected](mini-dbms/tests/sql/multi_rows.expected) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/multi_rows.expected) |
| [mini-dbms/tests/sql/multi_rows.sql](mini-dbms/tests/sql/multi_rows.sql) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/multi_rows.sql) |
| [mini-dbms/tests/sql/where_text.expected](mini-dbms/tests/sql/where_text.expected) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/where_text.expected) |
| [mini-dbms/tests/sql/where_text.sql](mini-dbms/tests/sql/where_text.sql) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/sql/where_text.sql) |
| [mini-dbms/tests/test.h](mini-dbms/tests/test.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test.h) |
| [mini-dbms/tests/test_bptree.c](mini-dbms/tests/test_bptree.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_bptree.c) |
| [mini-dbms/tests/test_catalog.c](mini-dbms/tests/test_catalog.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_catalog.c) |
| [mini-dbms/tests/test_db.c](mini-dbms/tests/test_db.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_db.c) |
| [mini-dbms/tests/test_dir.h](mini-dbms/tests/test_dir.h) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_dir.h) |
| [mini-dbms/tests/test_http.c](mini-dbms/tests/test_http.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_http.c) |
| [mini-dbms/tests/test_lexer.c](mini-dbms/tests/test_lexer.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_lexer.c) |
| [mini-dbms/tests/test_os.c](mini-dbms/tests/test_os.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_os.c) |
| [mini-dbms/tests/test_parser.c](mini-dbms/tests/test_parser.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_parser.c) |
| [mini-dbms/tests/test_server.py](mini-dbms/tests/test_server.py) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_server.py) |
| [mini-dbms/tests/test_table.c](mini-dbms/tests/test_table.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_table.c) |
| [mini-dbms/tests/test_threadpool.c](mini-dbms/tests/test_threadpool.c) | 전문 | [a64fdca3](https://github.com/mg-2023/sw-ai-week11-12/blob/a64fdca32b3b3e9bc9ecb2ac6656a1935c014872/tests/test_threadpool.c) |
