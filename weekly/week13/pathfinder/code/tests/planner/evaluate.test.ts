// 원문 L77–78
  test("muted residence keeps policies as explicitly conditional recommendations", () => {
    const i = { ...input(), mutedKeys: ["status", "residence"] };

// 원문 L81–102
    expect(out.recommendations).toHaveLength(out.stages.length * 2);
    expect(out.recommendations.every(c => !!c.confirmation)).toBe(true);
  });
  test("confirmed cards take priority over model-preferred cards that still need confirmation", () => {
    const base = demoCatalog().find(o => o.offeringId === "demo-housing")!;
    const confirmed = { ...base, offeringId: "confirmed" };
    const conditional = { ...base, offeringId: "conditional", overlapAssessment: "unresolved" as const };
    const result = evaluatePlanner(DEMO_PROFILE, { ...input(), events: [] }, [conditional, confirmed], now, undefined, [], {
      preferredRecommendations: [{ offeringId: conditional.offeringId, stageId: "current" }],
    });
    expect(result.recommendations).toEqual([
      { offeringId: confirmed.offeringId, stageId: "current" },
      { offeringId: conditional.offeringId, stageId: "current", confirmation: expect.any(String) },
    ]);
  });
  test("muted conditions explain what the applicant can provide", () => {
    const out = evaluatePlanner(DEMO_PROFILE, { ...input(), mutedKeys: ["status", "participation"] }, demoCatalog(), now);
    const card = out.cards.find(c => c.offeringId === "demo-housing" && c.stageId === "current")!;
    expect(card.reasons).toEqual(expect.arrayContaining([
      { code: "MUTED_CONDITION", message: "현재 상태를 알려 주면 다시 판정해요" },
      { code: "MUTED_PARTICIPATION", message: "받고 있는 지원을 알려 주면 함께 받을 수 있는지 확인해요" },
    ]));
