// 원문 L53–60
    const quote = "신청기간 : 2026.03.01(09시) ~ 2026.11.30(18시)";
    const client = scriptedClient(finishWith([{ field: "apply_period", status: "match", notice_value: "2026-03-01~2026-11-30", quote }], null));
    const fetchFn = (async (input) => {
      const response = await fakeFetch(input);
      if (String(input) !== INCHEON_URL) return response;
      return new Response((await response.text()).replace("2026.02.01(09시)", "2026.03.01(09시)"), { headers: response.headers });
    }) as typeof fetch;
    const r = await runVerification(INCHEON, { client, web: createWeb({ fetchFn, extraHosts: [] }), now: NOW });

// 원문 L67
  version: verificationVersion(loadSnapshot().policies.find((p) => p.id === policyId)!, loadVerified().get(policyId), toKstDate(NOW)),

// 원문 L100
  test("대조한 공고가 승인된 회차와 다르면(새 회차) '이번 공고 기준 확인 중' + 원문 링크, 다름으로 낮추지 않음", () => {

// 원문 L103
    expect(e.newRound).toEqual({ text: "이번 공고 기준 확인 중", url: "https://example.go.kr/n" });

// 원문 L107–113
  test("같은 해 추가 모집도 기존 승인 회차와 구분한다", () => {
    const v = loadVerified().get(INCHEON)!;
    const notice = { ...v.rounds![0].notice, round: "추가 모집", title: "추가 모집 공고" };
    const e = fieldCheckEffect(result(INCHEON, [differs("apply_period")], notice), policy(INCHEON), v, "2026-11-16");
    expect(e.newRound).toEqual({ text: "이번 공고 기준 확인 중", url: "https://example.go.kr/n" });
    expect(e.notes).toEqual([]);
  });

// 원문 L165
  test("승인 규칙 정책에서 새 회차 공고를 찾았으면 '이번 공고 기준 확인 중'", async () => {

// 원문 L170
      expect(r.axes.personal.reasons).toContain("이번 공고 기준 확인 중");
