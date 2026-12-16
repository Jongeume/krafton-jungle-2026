// 원문 L13–28
export function backendDraftConflict(now: Date, benefits: Benefit[] = []): DraftConflictEvaluator {
  const approved = loadOverlap();
  return (card, chosen) => {
    const rules = approved.get(card.policyId);
    if (!rules) return { blocked: false, uncertain: false, reasons: [], evidence: [], conflicts: [] };
    const { planned_conflicts } = evaluateRules(rules, benefits, plannedFor(card, chosen), now);
    const verdict = restrictionVerdict(planned_conflicts, card.policyId, "planned");
    const sources = new Set(planned_conflicts.filter(blocksParticipation).map(r => r.sourceId));
    return {
      blocked: verdict.availability === "blocked", uncertain: verdict.availability === "needs_check",
      reasons: verdict.reasons.map(r => r.code === "DRAFT_CONFLICT" ? { ...r, message: r.message + " · 예정 기간 기준" } : r),
      evidence: verdict.evidence,
      conflicts: chosen.filter(other => other.offeringId !== card.offeringId && sources.has(other.policyId)).map(other => other.offeringId),
    };
  };
}

// 원문 L55
      verifyLabel: policyNotice(p, v, round?.notice.applyStart ?? today).verifyLabel,

// 원문 L67–71
    let availability = axes.personal.value === "ineligible" ? "blocked" as const : axes.personal.value === "eligible" ? "eligible" as const : "needs_check" as const;
    const overlap = restrictionVerdict(axes.restriction.current_restrictions ?? [], p.id, "current");
    const personalReasons = axes.personal.reasons.filter(message => message !== "중복수혜 제한 조건 확인 필요");
    const reasons = [...personalReasons, ...(axes.fieldNotes ?? []), ...(axes.time.note ? [axes.time.note] : [])].map(message => ({ code: message.includes("지역") ? "RESIDENCE" : message.includes("취업") || message.includes("수강") ? "STATUS" : "BASE_CONDITION", message }));
    if (axes.personal.value === "code_met_unreviewed") reasons.unshift({ code: "UNREVIEWED", message: "일부 조건 충족 · 공고 확인 필요" });

// 원문 L73–74
    if (availability !== "blocked" && overlap.availability) availability = overlap.availability;
    return { ...overlap, availability, reasons: [...overlap.reasons, ...reasons] };

// 원문 L77–79
  const evaluation = evaluatePlanner(profile, input, catalog, now, baseEvaluator, [...new Set(boundaries)], {
    backendOverlap: true, draftConflict: backendDraftConflict(now, profile.benefits),
  });
