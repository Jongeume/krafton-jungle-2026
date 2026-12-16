// 원문 L19–61
test.each([54_999, 55_001])("계획의 전체 제한 직전·직후 응답 (%i ms)", async (delay) => {
  vi.useFakeTimers();
  resetPlanState();
  const client = scriptedClient([[{ name: "finish_plan", input: { summary: "계획 안내", stations: [] } }]]);
  const create = client.beta.messages.create;
  let signal: AbortSignal | undefined;
  client.beta.messages.create = async (params, options?: { signal?: AbortSignal }) => {
    signal = options?.signal;
    await new Promise((resolve) => setTimeout(resolve, delay));
    return create(params);
  };
  try {
    const pending = handlePlan({ mode: "replan", persona: true, session: session(PERSONA_A) }, ctx(ON, client));
    await vi.advanceTimersByTimeAsync(55_000);
    const out = await Promise.race([pending, Promise.resolve("pending")]);
    expect(out).toMatchObject({ status: 200, body: delay < 55_000 ? { fallback: false } : { fallback: true, timedOut: true } });
    expect(signal?.aborted).toBe(delay > 55_000);
    await vi.advanceTimersByTimeAsync(1);
    expect(signal?.aborted).toBe(delay > 55_000);
  } finally {
    vi.useRealTimers();
    resetPlanState();
  }
});

test("이미 종료된 회차의 확인 근거는 지금 정거장의 AI 근거로 전달하지 않는다", async () => {
  resetPlanState();
  const policyId = "20260406005400212442";
  const v = loadVerified().get(policyId)!;
  const original = v.rounds!;
  const round = original[0];
  const condition = round.conditions[0];
  const client = scriptedClient([[{ name: "get_policy_evidence", input: { policy_id: policyId, station: "지금" } }], [{ name: "no_more_questions", input: {} }]]);
  try {
    v.rounds = [{ ...round, conditions: [{ ...condition, supportsConfirmed: { by: "human", at: "2026-05-10" } }] }];
    await handlePlan({ mode: "replan", persona: true, session: session(PERSONA_A) }, ctx(ON, client));
    expect(JSON.stringify(client.requests[1])).toContain("이 정거장에서 사람이 확인한 조건별 근거가 없습니다.");
    expect(JSON.stringify(client.requests[1])).not.toContain(condition.quote.text);
  } finally {
    v.rounds = original;
    resetPlanState();
  }
});

// 원문 L74–80
  test("등록되지 않은 시군구는 입력 코드 대신 확인 안내로 요약한다", () => {
    const summary = summarizeForAI({
      profile: { ...USER, sigungu: "99999" }, plan: { move: { sigungu: "00000", afterMonths: 3 } }, answers: {},
    }, NOW);
    expect(summary.region).toBe("지역 확인 필요");
    expect(summary.plans).toContain("이사(가정): 오늘부터 3개월 뒤, 지역 확인 필요");
  });

// 원문 L101–124
  test("사용자용 AI가 꺼져 있으면 시연 표시를 붙인 미등록 프로필도 외부 AI를 부르지 않는다", async () => {
    const client = scriptedClient([]);
    const profile = { ...USER, source: "demo_persona" };
    const out = await handlePlan({ mode: "replan", persona: true, session: { ...session(USER), profile } }, ctx(ON, client));
    expect(out.status).toBe(400);
    expect(client.calls).toBe(0);
  });

  test("등록 인물을 복제해도 서버의 시연 문구에 없는 자유 입력은 모델에 보내지 않는다", async () => {
    const client = scriptedClient([]);
    const out = await handlePlan({ mode: "answer", persona: true, session: session(PERSONA_A), otherText: "합성문장-privacy-04" }, ctx(ON, client));
    expect(out.status).toBe(400);
    expect(client.calls).toBe(0);
  });

  test("사용자 동의가 있어도 허용 필드가 아닌 자유 문장은 모델 요청 전체에서 제외한다", async () => {
    const client = scriptedClient([[{ name: "get_route", input: {} }], [{ name: "no_more_questions", input: {} }]]);
    const note = "합성문장-privacy-04";
    const userSession = { ...session(USER), answers: { note } };
    const out = await handlePlan({ mode: "replan", persona: false, consent: true, session: userSession }, ctx({ ...ON, PLAN_AI_FOR_USERS: "true" }, client));
    expect(out.status).toBe(200);
    expect(client.calls).toBe(2);
    expect(JSON.stringify(client.requests)).not.toContain(note);
  });

// 원문 L147–193
  test("등록 인물에게 화면의 구조화된 가정을 적용해 계획을 만든다", async () => {
    const client = scriptedClient([[{ name: "finish_plan", input: { summary: "정리", stations: [] } }]]);
    const demoSession = {
      profile: { ...PERSONA_A, interest: "startup", examDate: "2026-10-01" },
      plan: { businessAfterMonths: 6, move: { sigungu: "11110", afterMonths: 3 } },
      answers: { recent_history: "예" },
    };
    const out = await handlePlan({ mode: "replan", persona: true, session: demoSession }, ctx(ON, client));
    expect(out.status).toBe(200);
    expect(out.body.plan).toBeDefined();
    const sent = JSON.stringify(client.requests);
    expect(sent).toContain("사업자등록(가정)");
    expect(sent).toContain("서울 종로구");
    expect(sent).not.toContain("2026-10-01");
  });

  test("수강 제한의 근거에 맞춰 날짜 비교와 수료 후의 가정을 안내한다", async () => {
    const item = { policy_id: KNEWDEAL, why: "신청 자격을 확인하세요." };
    const client = scriptedClient([[{ name: "finish_plan", input: { summary: "계획", stations: [
      { label: "지금", items: [item] }, { label: "수료 후(1개월 뒤)", items: [item] },
    ] } }]]);
    const out = await handlePlan({ mode: "replan", persona: true, session: session(PERSONA_A) }, {
      ...ctx(ON, client), now: new Date("2026-11-19T12:00:00+09:00"),
    });
    const why = out.body.plan!.stations.map((s) => s.items[0].why);
    expect(why[0]).toMatch(/수료.*과정 시작일/);
    expect(why[1]).toMatch(/예정대로 수료하면.*증빙/);
  });

  test("K-뉴딜은 지금과 수료 후의 판정 및 사유를 따로 전달한다", async () => {
    const client = scriptedClient([
      [{ name: "get_route", input: {} }],
      [{ name: "finish_plan", input: { summary: "정리", stations: [] } }],
    ]);
    await handlePlan({ mode: "replan", persona: true, session: session(PERSONA_A) }, {
      ...ctx(ON, client), now: new Date("2026-11-19T12:00:00+09:00"),
    });
    const request = client.requests[1] as { messages: { content: { content: string }[] }[] };
    const route = JSON.parse(request.messages.at(-1)!.content[0].content);
    const target = (p: { policy_id: string }) => p.policy_id === KNEWDEAL;
    const now = route.stations.find((s: { label: string }) => s.label === "지금");
    const after = route.stations.find((s: { label: string }) => s.label === "수료 후(1개월 뒤)");
    expect(now.policies.find(target)).toMatchObject({
      status: "확인 필요", reasons: expect.arrayContaining([expect.stringContaining("개시일 전")]),
    });
    expect(after.changed_policies.find(target)).toMatchObject({ status: "조건 충족", reasons: [] });
  });

// 원문 L226
    const out = await handlePlan({ mode: "answer", persona: true, session: session(PERSONA_A), otherText: "반년쯤 뒤에 취업할래요" }, ctx(ON, client));

// 원문 L228
    expect(client.calls).toBe(3);
