// 원문 L30
const MAX_TURNS = 12;

// 원문 L32–33
/** 추천 한 번(질문 1개 또는 최종 추천 1번)에 AI 가 쓸 수 있는 시간. 서버 함수 한도(maxDuration 200초)보다 짧아야 한다. */
export const DEADLINE_MS = 180_000;

// 원문 L40–43
  z.object({ kind: z.literal("income_band") }),
  z.object({ kind: z.literal("marital") }),
  z.object({ kind: z.literal("tenure_months") }),
  z.object({ kind: z.literal("sme") }),

// 원문 L50–51
  /** 이번 추천에서 지금까지 물은 횟수. 서버는 저장하지 않고 화면이 실어 보낸다. */
  recommendSession: z.object({ id: z.string().max(64), asked: z.number().int().min(0).max(100), skipped: z.number().int().min(0).max(100), skippedKeys: z.array(z.string().max(120)).max(40).optional() }).optional(),

// 원문 L60
export type CounselPick = RecommendationPick;

// 원문 L94
  { name: "get_evaluation", description: "코드가 낸 1차 판정: 시점 목록과 정책 카드(id · 해당 시점들 · 판정 · 확인 필요 조건 키 · 마감까지 남은 일). 같은 정책은 한 번만, 불가 카드는 뺌. 첫 호출에만 전체, 이후에는 바뀐 카드만", input_schema: { type: "object", properties: {}, additionalProperties: false } },

// 원문 L97
  { name: "get_open_questions", description: "답하면 판정이 바뀌는 질문 후보(바뀔 수 있는 카드가 많은 순)와 그 답 칸(target)", input_schema: { type: "object", properties: {}, additionalProperties: false } },

// 원문 L116–117
  const confirmation = evaluation.recommendations.some(c => c.confirmation);
  return { kind: "fallback", source: "rule", notice: confirmation ? `${notice} ‘확인 필요’ 후보는 남은 조건을 확인해 주세요.` : notice, picks: evaluation.recommendations.map(c => ({ ...c, why: [] })), ...extra };

// 원문 L132
    offering_id: c.offeringId, stage_id: c.stageId, title: c.title, category: CATEGORIES[c.category].label, judgement: c.eligibility === "eligible" ? "신청 가능" : c.eligibility === "needs_check" ? "확인 필요" : "불가",

// 원문 L136–154
/** 시점별 전체 카드를 정책 한 줄로 묶어 보낸다(불가 제외, 담은 카드는 표시). 정렬은 신청 가능 · 확인 조건 적은 순 · 관심 분야 · 마감 순. */
function cardEntries(ev: Evaluation, profile: Profile, input: PlannerInput) {
  const interested = (c: Card) => Number(c.category === input.preferredCategory && !input.mutedKeys.includes("interest"));
  const groups = new Map<string, { card: Card; stages: string[]; conditions: string[]; chosen: boolean }>();
  for (const c of ev.cards) {
    const chosen = c.selectedStageId === c.stageId;
    if (c.eligibility === "blocked" && !chosen) continue;
    const conditions = cardConditionKeys(c, profile, input);
    const key = [c.offeringId, c.eligibility, conditions.join(",")].join("|");
    const g = groups.get(key) ?? { card: c, stages: [], conditions, chosen: false };
    g.stages.push(c.stageId); g.chosen ||= chosen;
    groups.set(key, g);
  }
  return [...groups.values()].sort((a, b) => Number(b.card.eligibility === "eligible") - Number(a.card.eligibility === "eligible")
    || a.conditions.length - b.conditions.length || interested(b.card) - interested(a.card)
    || (a.card.daysLeft ?? Infinity) - (b.card.daysLeft ?? Infinity))
    .map(g => ({ id: g.card.offeringId, stages: g.stages, title: g.card.title, category: CATEGORIES[g.card.category].label, judgement: g.card.eligibility === "eligible" ? "신청 가능" : g.card.eligibility === "needs_check" ? "확인 필요" : "불가", open_conditions: g.conditions, deadline_days: g.card.daysLeft, ...(g.chosen ? { chosen: true } : {}) }));
}
function evaluationForAI(ev: Evaluation, persona: boolean, profile: Profile, input: PlannerInput) {

// 원문 L158
    cards: cardEntries(ev, profile, input),

// 원문 L165
    preferred_category: req.input.preferredCategory === "all" || req.input.mutedKeys.includes("interest") ? "모든 분야" : CATEGORIES[req.input.preferredCategory].label,

// 원문 L169
    ...answeredLabels(p),

// 원문 L215
  const key = cacheable ? `${toKstDate(ctx.now)}:${createHash("sha256").update(JSON.stringify({ p: profileForAI(req, persona, evaluation.today), e: evaluationForAI(evaluation, persona, req.profile, req.input), recommendSession: req.recommendSession })).digest("hex")}` : null;

// 원문 L236–248
  // 질문 후보와 추천 허용 여부는 코드가 정한다(질문 순서는 collectOpenConditions 한 곳).
  const askable = askableConditions(collectOpenConditions(req.profile, req.input, ev), req.recommendSession);
  const session = req.recommendSession ?? { id: "", asked: 0, skipped: 0 };
  const gate = req.action === "recommend" ? mayFinish(askable, session, message) : { allowed: true as const };
  const mustAsk = req.action === "recommend" && !gate.allowed;
  const completedQuestionnaire = req.action === "recommend" && gate.allowed;
  const codeQuestion = (): CounselBody | undefined => {
    const first = mustAsk ? askable[0]?.question : undefined;
    return first ? { kind: "question", source: "rule", text: first.text, target: first.target, options: answerOptions(first.target) } : undefined;
  };
  const questions = askable.map((c: OpenCondition) => ({ condition: c.label, cards: c.cards, question: c.question!.text, target: c.question!.target }));
  let sentCards: Set<string> | null = null;
  const tools = completedQuestionnaire ? TOOLS.filter(tool => ["get_evaluation", "find_cards", "get_policy_evidence", "finish_plan"].includes(tool.name)) : TOOLS;

// 원문 L254–255
  const task = completedQuestionnaire ? "질문을 마쳤어요. 현재 판정과 선호 분야를 반영해 finish_plan으로 시점마다 2~3개씩 추천하세요."
    : req.action === "recommend" ? `사용자가 추천을 요청했어요. 이번 추천에서 ${session.asked}번 물었어요. 먼저 get_open_questions 1순위 조건을 ask_user 로 하나만 물으세요. 이 단계에서는 finish_plan 을 부르지 않습니다.`

// 원문 L265
      res = await client.beta.messages.create({ model: "configured-by-adapter", max_tokens: MAX_TOKENS, system: SYSTEM, tools, messages }, { signal: deadline.signal, timeout: deadline.remainingMs(), maxRetries: 0 });

// 원문 L273
    if (!uses.length) return codeQuestion() ?? (req.action === "recommend" ? fallback() : { kind: "none" });

// 원문 L276
      if (completedQuestionnaire && !tools.some(tool => tool.name === u.name)) return fallback("답변을 반영한 조건 기준 경로를 표시해요.");

// 원문 L281–288
      if (u.name === "get_evaluation") {
        // 첫 호출에만 전체 카드. 이후에는 바뀐 카드만(같은 요청 안에서는 판정이 바뀌지 않는다).
        const now = evaluationForAI(ev, persona, req.profile, req.input);
        const sig = (c: (typeof now.cards)[number]) => JSON.stringify(c);
        if (!sentCards) reply(JSON.stringify(now));
        else reply(JSON.stringify({ changed_since_last: now.cards.filter(c => !sentCards!.has(sig(c))) }));
        sentCards = new Set(now.cards.map(sig));
      }

// 원문 L306
        if (!target.success || !targetIsAskable(target.data, askable) || !text || !guardResponse(text, known).ok) { reply("target 이 get_open_questions 후보의 것이 아니거나 쓸 수 없는 문장이에요. 1순위 후보의 target 으로 다시 묻거나, 후보가 없으면 finish_plan 하세요.", true); continue; }

// 원문 L317
        if (mustAsk) { reply("먼저 get_open_questions 1순위로 ask_user 하세요", true); continue; }

// 원문 L324
          if (!c || c.eligibility === "blocked" || kept.some(k => k.offeringId === c.offeringId) || kept.filter(k => k.stageId === c.stageId).length >= 3) { dropped++; continue; }

// 원문 L329–341
        if (!kept.length) return fallback(ev.recommendations.length
          ? "현재 판정을 기준으로 경로를 정리했어요."
          : "지금까지 입력한 조건으로 신청 가능으로 확인된 정책이 없어요. ‘확인 필요’ 탭에서 남은 조건을 확인해 주세요.");
        const planned = evaluateRequest(req.profile, req.input, ctx.now, undefined, kept).recommendations;
        const completed = planned.map(c => {
          const modelPick = kept.find(p => p.offeringId === c.offeringId && p.stageId === c.stageId);
          return { ...c, ...(modelPick ? {} : { filled: true }), why: c.confirmation ? [] : modelPick?.why ?? ["현재 조건으로 신청 가능해요."] };
        });
        const conditional = completed.some(c => c.confirmation);
        const summary = !conditional && typeof input.summary === "string" && guardResponse(input.summary, known).ok && !numbersOutside(input.summary, allowed) ? input.summary.trim() : "시점별로 먼저 확인할 정책을 골랐어요.";
        dropped += kept.filter(p => !completed.some(c => c.offeringId === p.offeringId && c.stageId === p.stageId)).length;
        const notice = [conditional ? "‘확인 필요’ 후보는 남은 조건을 확인해 주세요." : "", dropped ? `AI 추천 ${dropped}개는 지금 판정과 맞지 않아 뺐어요.` : ""].filter(Boolean).join(" ");
        return { kind: "plan", source: "ai", summary, picks: completed, ...(notice ? { notice } : {}) };

// 원문 L345
        if (!target.success || !targetIsAskable(target.data, askable) || !validateAnswer(target.data, value, ev.today).ok) { reply("값이 형식에 맞지 않아요. 확실하지 않으면 ask_user 로 다시 물으세요.", true); continue; }

// 원문 L352
      else if (u.name === "no_more_questions") { if (mustAsk) reply("먼저 get_open_questions 1순위로 ask_user 하세요", true); else return req.action === "recommend" ? fallback() : { kind: "none" }; }

// 원문 L357
  return codeQuestion() ?? fallback(); // 도구 턴 상한
