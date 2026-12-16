# 1주차 · DailyDrop

[전체 목차](../../README.md)

2026.08.25–08.27 · [seo-dongyeon/DailyDrop](https://github.com/seo-dongyeon/DailyDrop)

> 풀 리퀘스트(Pull Request, PR) 18건 작성 · 18건 병합

[코드와 실행 방법](code/README.md) · Flask 인증, 날짜별 출제와 테스트

하루에 한 문제를 푸는 서비스입니다. 팀이 인증·퀴즈·랭킹을 나눠 개발할 수 있도록 공통 기능을 분리하고, 같은 날 접속한 사용자가 같은 문제를 받도록 했습니다.

| 주제 | 내가 한 일 | 원문 |
|---|---|---|
| **공통 구조** | Flask의 Blueprint로 기능을 분리했습니다. 데이터베이스 연결, 세션 인증, 점수 계산과 한국 시간 오전 10시를 기준으로 한 날짜 계산을 공통 모듈에 모았습니다. | [PR #1](https://github.com/seo-dongyeon/DailyDrop/pull/1) |
| **가입과 인증** | 닉네임에 고유 인덱스를 적용하고 가입 직후 로그인하도록 했습니다. 이미 삭제된 계정의 세션은 요청 시 정리합니다. | [PR #3](https://github.com/seo-dongyeon/DailyDrop/pull/3) · [PR #4](https://github.com/seo-dongyeon/DailyDrop/pull/4) · [PR #19](https://github.com/seo-dongyeon/DailyDrop/pull/19) |
| **화면 분리** | 로그인·가입 폼을 정리하고, 랭킹과 통계 패널을 서로 다른 파일로 나눴습니다. 상단바와 사이드바 위치도 고정했습니다. | [PR #2](https://github.com/seo-dongyeon/DailyDrop/pull/2) · [PR #5](https://github.com/seo-dongyeon/DailyDrop/pull/5) · [PR #6](https://github.com/seo-dongyeon/DailyDrop/pull/6) · [PR #8](https://github.com/seo-dongyeon/DailyDrop/pull/8) · [PR #11](https://github.com/seo-dongyeon/DailyDrop/pull/11) · [PR #27](https://github.com/seo-dongyeon/DailyDrop/pull/27) |
| **퀴즈와 힌트** | 오늘의 퀴즈 화면과 요청 처리 코드를 정리하고, 사용한 힌트 수에 따라 다음 힌트를 표시하도록 고쳤습니다. | [PR #10](https://github.com/seo-dongyeon/DailyDrop/pull/10) · [PR #12](https://github.com/seo-dongyeon/DailyDrop/pull/12) · [PR #16](https://github.com/seo-dongyeon/DailyDrop/pull/16) · [PR #26](https://github.com/seo-dongyeon/DailyDrop/pull/26) |
| **날짜별 출제** | 날짜가 없는 문제 중 하나를 무작위로 고릅니다. 날짜가 지정된 문제에만 고유 인덱스를 걸어 동시 요청이 와도 한 날짜에 두 문제가 배정되지 않도록 했습니다. | [PR #29](https://github.com/seo-dongyeon/DailyDrop/pull/29) |
| **시연 준비** | 서버 실행 설정을 추가하고, 날짜를 바꾸거나 풀이 기록을 초기화할 수 있게 했습니다. | [PR #14](https://github.com/seo-dongyeon/DailyDrop/pull/14) · [PR #30](https://github.com/seo-dongyeon/DailyDrop/pull/30) · [PR #32](https://github.com/seo-dongyeon/DailyDrop/pull/32) |
