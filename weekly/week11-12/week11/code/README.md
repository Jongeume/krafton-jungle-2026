# 미니 React · 코드

[주차 기록](../README.md) · [mg-2023/sw-ai-week11-12](https://github.com/mg-2023/sw-ai-week11-12)

[가상 DOM 비교](engines/v1-batch/diff.js), [상태와 효과](engines/v1-batch/hooks.js), [마이크로태스크 일괄 처리](engines/v2-microtask/hooks.js)를 구현했습니다. [오목 화면](index.html)에서 세 엔진을 바꿔 가며 [패널](omok/panel.js)로 갱신 과정을 볼 수 있습니다.

팀 `main`에 없는 [feat-Jongeume 원본](https://github.com/mg-2023/sw-ai-week11-12/tree/f595ac53f5de690d59054046fe355d37c7b90292)입니다. 최종 브랜치에 남은 세 엔진과 1단계 검증 화면, 테스트를 보관했습니다. 삭제된 중간 측정 페이지, 녹화 도구와 영상은 제외했습니다.

- 이 폴더에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행하고 브라우저로 `http://127.0.0.1:8000/` 또는 `/phase1.html`을 엽니다.
- 테스트는 Node.js와 jsdom이 필요합니다. 별도 사본에 [같은 시점의 잠금 파일](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/package-lock.json)을 두고 `npm ci --ignore-scripts` 다음 `node --test`를 실행합니다.

## 파일별 출처

Jongeume의 구현과 테스트를 원문 그대로 보관했습니다. 파일명은 로컬 사본, 커밋 번호는 고정된 원문으로 연결됩니다.

### 렌더링 엔진

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [engines/v0/component.js](engines/v0/component.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v0/component.js) |
| [engines/v0/diff.js](engines/v0/diff.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v0/diff.js) |
| [engines/v0/hooks.js](engines/v0/hooks.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v0/hooks.js) |
| [engines/v0/patch.js](engines/v0/patch.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v0/patch.js) |
| [engines/v0/vdom.js](engines/v0/vdom.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v0/vdom.js) |
| [engines/v1-batch/component.js](engines/v1-batch/component.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v1-batch/component.js) |
| [engines/v1-batch/diff.js](engines/v1-batch/diff.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v1-batch/diff.js) |
| [engines/v1-batch/hooks.js](engines/v1-batch/hooks.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v1-batch/hooks.js) |
| [engines/v1-batch/patch.js](engines/v1-batch/patch.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v1-batch/patch.js) |
| [engines/v1-batch/vdom.js](engines/v1-batch/vdom.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v1-batch/vdom.js) |
| [engines/v2-microtask/component.js](engines/v2-microtask/component.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v2-microtask/component.js) |
| [engines/v2-microtask/diff.js](engines/v2-microtask/diff.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v2-microtask/diff.js) |
| [engines/v2-microtask/hooks.js](engines/v2-microtask/hooks.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v2-microtask/hooks.js) |
| [engines/v2-microtask/patch.js](engines/v2-microtask/patch.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v2-microtask/patch.js) |
| [engines/v2-microtask/vdom.js](engines/v2-microtask/vdom.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/engines/v2-microtask/vdom.js) |

### 브라우저 화면과 실행 설정

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [index.html](index.html) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/index.html) |
| [omok/game.js](omok/game.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/omok/game.js) |
| [omok/loader.js](omok/loader.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/omok/loader.js) |
| [omok/panel.js](omok/panel.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/omok/panel.js) |
| [omok/style.css](omok/style.css) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/omok/style.css) |
| [package.json](package.json) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/package.json) |
| [phase1.html](phase1.html) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/phase1.html) |
| [phase1/app.js](phase1/app.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/phase1/app.js) |
| [phase1/history.js](phase1/history.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/phase1/history.js) |
| [phase1/style.css](phase1/style.css) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/phase1/style.css) |

### 테스트

| 보관 파일 | 구분 | 원문 커밋과 줄 |
|---|---|---|
| [test/batch.test.js](test/batch.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/batch.test.js) |
| [test/children.test.js](test/children.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/children.test.js) |
| [test/component.test.js](test/component.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/component.test.js) |
| [test/diff.test.js](test/diff.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/diff.test.js) |
| [test/effect.test.js](test/effect.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/effect.test.js) |
| [test/helpers.js](test/helpers.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/helpers.js) |
| [test/hooks.test.js](test/hooks.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/hooks.test.js) |
| [test/omok-page.test.js](test/omok-page.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/omok-page.test.js) |
| [test/patch.test.js](test/patch.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/patch.test.js) |
| [test/phase2-prep.test.js](test/phase2-prep.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/phase2-prep.test.js) |
| [test/update.test.js](test/update.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/update.test.js) |
| [test/v2-microtask.test.js](test/v2-microtask.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/v2-microtask.test.js) |
| [test/vdom.test.js](test/vdom.test.js) | 전문 | [f595ac53](https://github.com/mg-2023/sw-ai-week11-12/blob/f595ac53f5de690d59054046fe355d37c7b90292/test/vdom.test.js) |
