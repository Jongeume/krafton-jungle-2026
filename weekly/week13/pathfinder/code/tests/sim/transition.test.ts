// 원문 L32
  test("취업 상태로 변경: 인천 응시료는 응시일 확인, 국취는 대상 정의 확인, 종료된 드림For는 다음 공고 대기", () => {

// 원문 L37
    expect(d.change).toBe("unchanged");

// 원문 L39–46
    expect(d.after.personal).toMatchObject({ value: "needs_check", reasons: expect.arrayContaining([REASON.nextRound]) });
  });

  test("모집 기간 중인 드림For는 취업 시 조건 충족을 검토한다", () => {
    const rs = simulateTransition(PERSONA_A, "get_employed", new Date("2026-05-06T12:00:00+09:00"));
    const d = rs.find((r) => r.policyId === DREAMFOR)!;
    expect(d.change).toBe("eligible_if_conditions");
    expect(d.after.recruitment).toBe("open");
