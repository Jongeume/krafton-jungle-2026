// 원문 L9–12
export type BaseVerdict = { availability: Card["availability"]; reasons: Reason[]; evidence?: Evidence[]; questions?: BenefitQuestion[] };
export type DraftConflictEvaluator = (card: Card, chosen: Card[]) => {
  blocked: boolean; uncertain: boolean; reasons: Reason[]; evidence: Evidence[]; conflicts: string[];
};

// 원문 L78
export function evaluatePlanner(profile: Profile, input: PlannerInput, catalog: Offering[], now: Date, baseEvaluator?: BaseEvaluator, extraBoundaries: string[] = [], options: { backendOverlap?: boolean; draftConflict?: DraftConflictEvaluator; preferredRecommendations?: Choice[] } = {}): Evaluation {

// 원문 L84
  const questions = new Map<string, BenefitQuestion>();

// 원문 L94–96
        const base = options.backendOverlap ? baseEvaluator?.(o, activeProfile(stage.start), stage.start) : undefined;
        const reasons = [{ code: "NO_OVERLAP", message: `${stage.endExclusive ?? stage.start} 일정과 ${o.official.start ?? "미정"} 접수 시작이 겹치지 않아요` }, ...(base?.reasons ?? [])];
        segments.push({ stageId: stage.stageId, window: null, verdict: { ...base, availability: "blocked", reasons } });

// 원문 L108–109
          const conditions = [muted.includes("status") && "현재 상태", muted.includes("residence") && o.regions?.length && "거주지"].filter(Boolean).join("·");
          verdict = { ...verdict, availability: reasons.length && verdict.availability === "blocked" ? "blocked" : "needs_check", reasons: [...reasons, { code: "MUTED_CONDITION", message: `${conditions}를 알려 주면 다시 판정해요` }] };

// 원문 L116–119
      // A later application window cannot clear a benefit conflict at the start of this stage.
      const first = own[0];
      const blockedAtStart = options.backendOverlap && first.verdict.reasons.some(r => r.code === "PARTICIPATION_CONFLICT");
      const piece = blockedAtStart ? first : own.find(s => s.window && s.verdict.availability !== "blocked") ?? first;

// 원문 L166–181
    if (options.draftConflict) {
      const chosen = choices.flatMap(choice => {
        if (choice.offeringId === card.offeringId) return [];
        const other = cards.find(c => c.offeringId === choice.offeringId && c.stageId === choice.stageId);
        return other ? [other] : [];
      });
      if (chosen.length) {
        const draft = options.draftConflict(card, chosen);
        if (draft.blocked) clone.availability = "blocked";
        else if (draft.uncertain && originallyAllowed) clone.availability = "needs_check";
        clone.reasons.unshift(...draft.reasons);
        clone.evidence.push(...draft.evidence.filter(e => !clone.evidence.some(existing => existing.evidenceId === e.evidenceId)));
        clone.conflicts.push(...draft.conflicts);
      }
    }
    for (const target of options.backendOverlap && options.draftConflict ? [] : catalog) {

// 원문 L183–184
      const actual = !options.backendOverlap && (profile.participating.includes(target.policyId) || profile.participating.includes(target.offeringId));
      const chosen = !options.draftConflict && choices.some(c => c.offeringId === target.offeringId);

// 원문 L195
    if (input.mutedKeys.includes("participation") && !actualConflict && clone.availability !== "blocked") { clone.availability = "needs_check"; clone.reasons.push({ code: "MUTED_PARTICIPATION", message: "받고 있는 지원을 알려 주면 함께 받을 수 있는지 확인해요" }); }

// 원문 L200–206
  const recommended: RecommendationChoice[] = [];
  const preferred = new Set(options.preferredRecommendations?.map(c => `${c.stageId}|${c.offeringId}`));
  const preferredRank = (c: Card) => Number(preferred.has(`${c.stageId}|${c.offeringId}`));
  const interested = (c: Card) => Number(c.category === input.preferredCategory && !input.mutedKeys.includes("interest"));
  const usedOfferings = new Set<string>();
  const counts = new Map<string, number>();
  for (const eligibility of ["eligible", "needs_check"] as const) {

// 원문 L208–229
      const candidates = cards.filter(c => c.stageId === stage.stageId && c.availability !== "blocked");
      candidates.sort((a, b) => preferredRank(b) - preferredRank(a)
        || (eligibility === "needs_check" ? a.reasons.length - b.reasons.length : 0)
        || interested(b) - interested(a) || sortCards(a, b));
      for (const card of candidates) {
        const count = counts.get(stage.stageId) ?? 0;
        if (count >= 3 || (count >= 2 && (!preferredRank(card) || eligibility === "needs_check"))) break;
        if (usedOfferings.has(card.offeringId)) continue;
        const result = applyConflicts(card, recommended);
        if (result.eligibility !== eligibility) continue;
        const choice = { offeringId: card.offeringId, stageId: card.stageId };
        const proposed = [...recommended, choice];
        // 방향성이 있는 제한은 신규 카드가 기존 추천을 막는지도 확인한다.
        if (recommended.some(existing => {
          const prior = cards.find(c => c.offeringId === existing.offeringId && c.stageId === existing.stageId)!;
          const updated = applyConflicts(prior, proposed).eligibility;
          return updated === "blocked" || (!existing.confirmation && updated !== "eligible");
        })) continue;
        recommended.push({ ...choice, ...(eligibility === "needs_check" ? { confirmation: result.eligibilityReason } : {}) });
        usedOfferings.add(card.offeringId);
        counts.set(stage.stageId, count + 1);
      }

// 원문 L238
  return { revision: input.revision, today, asOf: catalog[0]?.dataVersion === "fixture-1" ? "2026-11-19" : (catalog[0]?.dataVersion ?? today), evaluatedAt: now.toISOString(), dataVersion: catalog[0]?.dataVersion ?? "empty", demo: input.demoId === "pathfinder-demo-2026", stages, questions: [...questions.values()], cards: evaluated, choiceWarnings, recommendations: stages.flatMap(stage => recommended.filter(choice => choice.stageId === stage.stageId)) };
