// 원문 L21
const DREAMFOR_OPEN = new Date("2026-05-06T12:00:00+09:00");

// 원문 L58–63
  test("드림For 모집 회차: 재직자 대상이라 비해당, 모집 중, 확인된 중복 관계", () => {
    const a = judgePolicy(P(DREAMFOR), V(DREAMFOR), PERSONA_A, DREAMFOR_OPEN);
    expect(a.personal.value).toBe("ineligible");
    expect(a.recruitment).toBe("open");
    expect(a.restriction.value).toBe("confirmed_relation");
  });

// 원문 L65–66
  test("인천 응시료 마감일 18시 이후에도 같은 회차의 자격은 유지된다", () => {
    const a = judgePolicy(P(INCHEON), V(INCHEON), PERSONA_A, new Date("2026-11-30T18:10:00+09:00"));

// 원문 L71–87
  test("인천 응시료 12/7은 모집 종료이며 지난 회차 근거는 참고로 보관한다", () => {
    const a = judgePolicy(P(INCHEON), V(INCHEON), PERSONA_A, new Date("2026-12-07T12:00:00+09:00"));
    expect(a.recruitment).toBe("closed");
    expect(a.personal.value).toBe("needs_check");
    expect(a.personal.reasons).toContain(REASON.nextRound);
    expect(a.personal.evidence).toEqual(expect.arrayContaining([expect.objectContaining({ round: V(INCHEON)!.rounds![0].notice.title })]));
  });

  test("등록 회차가 하나여도 모집 기간은 회차 날짜로 판정한다", () => {
    const v = V(INCHEON)!;
    const round = v.rounds![0];
    const currentOnly = { ...v, rounds: [{ ...round, notice: { ...round.notice, applyStart: "2026-11-25", applyEnd: "2026-11-28" } }] };
    const j = (date: string) => judgePolicy(P(INCHEON), currentOnly, PERSONA_A, new Date(`${date}T12:00:00+09:00`));
    expect(j("2026-11-24").recruitment).toBe("upcoming");
    expect(j("2026-11-25").recruitment).toBe("open");
    expect(j("2026-11-29").recruitment).toBe("closed");
  });

// 원문 L91
    const edge = judgePolicy(P(DREAMFOR), V(DREAMFOR), { ...employed, birthYm: "1986-01" }, DREAMFOR_OPEN);

// 원문 L94
    const ok = judgePolicy(P(DREAMFOR), V(DREAMFOR), { ...employed, birthYm: "1995-06" }, DREAMFOR_OPEN);

// 원문 L96
    const over = judgePolicy(P(DREAMFOR), V(DREAMFOR), { ...employed, birthYm: "1985-11" }, DREAMFOR_OPEN);
