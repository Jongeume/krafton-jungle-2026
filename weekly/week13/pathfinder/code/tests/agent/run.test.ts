  test("12/1에는 지난 인천 응시료 공고의 조건 근거를 모델에 보내지 않는다", async () => {
    const id = "20260406005400212445";
    const v = loadVerified().get(id)!;
    const client = scriptedClient([[{ name: "get_policy_evidence", input: { policy_id: id } }], textTurn("정리했습니다.")]);
    await handleAgent({ personaId: "demo-1" }, { env, now: new Date("2026-12-01T12:00:00+09:00"), makeClient: () => client });
    const sent = JSON.stringify(client.requests[1]);
    expect(sent).toContain("이번 신청 시점에 사람이 확인한 조건별 근거가 없습니다.");
    for (const quote of v.statusConditions.quotes) expect(sent).not.toContain(quote.text);
  });
