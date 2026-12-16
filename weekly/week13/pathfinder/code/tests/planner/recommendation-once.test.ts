// 원문 L26–54
test("조건 기준 경로에 사유가 있는 확인 필요 카드가 표시된다", () => {
  const recommendation = { source: "rule" as const, summary: "", notice: null,
    picks: [{ offeringId: "policy", stageId: "current", why: [], confirmation: "현재 상태를 알려 주세요." }] };
  const html = renderToStaticMarkup(React.createElement(Agent, {
    messages: [], busy: false, onClose: () => {}, onSend: () => {}, onAnswer: () => {}, recommendation,
  }));
  expect(html).toContain("조건 기준 추천 경로");
  expect(html).toContain("확인 필요 · 현재 상태를 알려 주세요.");
});

test("추천 질문 중에도 현재 조건으로 경로를 바로 열 수 있다", () => {
  const html = renderToStaticMarkup(React.createElement(Agent, {
    messages: [], busy: false, onClose: () => {}, onSend: () => {}, onAnswer: () => {},
    aiQuestion: { text: "현재 상태가 어떤가요?", target: { kind: "status" } },
    onShowRecommendation: () => {},
  }));
  expect(html).toContain("지금 추천 보기");
});

test("준비된 추천 질문에서는 답변을 건너뛰어 경로를 열 수 없다", () => {
  const html = renderToStaticMarkup(React.createElement(Agent, {
    messages: [], busy: false, onClose: () => {}, onSend: () => {}, onAnswer: () => {},
    aiQuestion: { text: "현재 상태가 어떤가요?", target: { kind: "status" }, preparedAnswers: new Set(["recent_history"]) },
    onShowRecommendation: () => {},
  }));
  expect(html).toContain("추천 질문 2");
  expect(html).toContain("추천 질문 그만하기");
  expect(html).not.toContain("지금 추천 보기");
});

// 원문 L66–69
test("답변 뒤 재판정으로 기존 추천이 지워져도 추천 중인 후속 응답을 표시한다", () => {
  expect(recommendationUpdate("followup", "plan", false, true)).toEqual({ set: true, open: true });
  expect(recommendationUpdate("followup", "fallback", false, true)).toEqual({ set: true, open: true });
});
