// 원문 L45–46
    description: "get_route의 정거장에서 사람이 확인한 정책 조건·근거 문장·기준일 종류. station을 생략하면 지금을 기준으로 합니다.",
    input_schema: { type: "object", properties: { policy_id: { type: "string" }, station: { type: "string" } }, required: ["policy_id"], additionalProperties: false },

// 원문 L89
  session: JudgeRequestSchema.pick({ profile: true, plan: true, answers: true }),

// 원문 L93–109
const DEMO_ANSWERS = ["반년쯤 뒤에 취업할래요"];

function resolveDemoProfile({ profile, plan }: z.infer<typeof RequestSchema>["session"]) {
  const { examDate, interest } = profile;
  const plannedInterest = plan?.businessAfterMonths != null && plan.employAfterMonths == null ? "startup" : "job";
  if (interest !== plannedInterest) return;
  const registered = findRegisteredPersona(profile);
  if (registered) return { ...registered, interest: plannedInterest, ...(examDate ? { examDate } : {}) } as const;
}

const FinishPlanSchema = z.object({
  summary: z.string().trim().min(1),
  stations: z.array(z.object({
    label: z.string().min(1),
    items: z.array(z.object({ policy_id: z.string().min(1), why: z.string().trim().min(1) })).max(3),
  })),
});

// 원문 L114
  timedOut?: boolean;

// 원문 L132–149
const STATION_STATUS: Record<CellState, string> = {
  ok: "조건 충족", check: "확인 필요", wait: "기간 조건 남음", closed: "모집 기간 아님", no: "조건상 비해당",
};
type StationResults = Map<string, ReadonlyMap<string, JudgedPolicy>>;

function trainingAction(policy: JudgedPolicy | undefined, station: "now" | "completion" | "other") {
  const personal = policy?.axes.personal;
  if (personal?.reasons.includes(REASON.nextRound)) return;
  const rule = personal?.evidence?.find((e) =>
    e.key === "in_training" && e.kind === "excludes" && e.basis === "resolvable_before_start");
  if (station === "now" && rule?.outcome === "check") {
    return "수료 예정일과 지원할 과정 시작일을 비교해, 시작 전에 교육이 끝나는지 확인하세요.";
  }
  if (station === "completion" && rule?.outcome === "met") {
    const proof = rule.quote.text.includes("증빙") ? "과정 시작일과 수료 증빙을 확인하세요." : "과정 시작일을 확인하세요.";
    return `예정대로 수료하면 훈련 수강 제한이 해소될 수 있어요. ${proof}`;
  }
}

// 원문 L152
function routeForAI(r: Roadmap, stationResults: StationResults) {

// 원문 L155–156
  const verified = loadVerified();
  const brief = (id: string, date: string, station: "now" | "completion" | "other") => {

// 원문 L158–167
    const judged = stationResults.get(date)?.get(id);
    let status = "해당 시점 후보에 없음";
    if (judged) {
      const state = stateOf(judged);
      status = STATION_STATUS[state];
      if (state === "ok" && !x.verified) status = "코드 조건 충족(본문 미검토)";
      if (state === "closed" && judged.axes.recruitment === "unknown") status = "모집 기간 확인 필요";
    }
    return { policy_id: id, name: x.name, status, reasons: judged?.axes.personal.reasons.slice(0, 2) ?? [],
      next_action: trainingAction(judged, station), verify: judged ? policyNotice(judged.policy, verified.get(id), date).verifyLabel : x.verifyLabel };

// 원문 L176
      { label: "지금", policies: nowIds.map((id) => brief(id, today, "now")) },

// 원문 L179–180
        new_policies: g.opened.slice(0, 6).map((id) => brief(id, g.date, g.type === "training_completion" ? "completion" : "other")),
        changed_policies: g.changed.slice(0, 6).map((id) => brief(id, g.date, g.type === "training_completion" ? "completion" : "other")),

// 원문 L187
  const startedAt = Date.now();

// 원문 L191
  let otherText: string | undefined;

// 원문 L195–197
  } else if (req.otherText) {
    otherText = req.mode === "answer" ? DEMO_ANSWERS.find((text) => text === req.otherText) : undefined;
    if (!otherText) return { status: 400, body: { error: "등록된 시연 문구를 선택해 주세요." } };

// 원문 L199–200
  const profile = req.persona ? resolveDemoProfile(req.session) : req.session.profile;
  if (!profile) return { status: 400, body: { error: "등록된 시연 인물 정보와 일치하지 않습니다." } };

// 원문 L203–206
  const session: PlanSession = { profile, plan: req.session.plan ?? {}, answers: req.session.answers ?? {} };
  const stationResults: StationResults = new Map();
  const judged = handleJudge({ profile: session.profile, plan: session.plan, answers: session.answers }, ctx.now,
    (date, policies) => stationResults.set(date, policies));

// 원문 L212–215
  const route = routeForAI(roadmap, stationResults);
  const fingerprint = createHash("sha256").update(JSON.stringify({ summary, route, questions })).digest("hex");
  const key = `${toKstDate(ctx.now)}:${req.mode}:${fingerprint}`;
  if (!otherText && cache.has(key)) return { status: 200, body: cache.get(key)! };

// 원문 L218–220
  try {
    const out = await withDeadline(55_000, (deadline) => runPlan(req.mode, summary, route, roadmap, stationResults, questions, otherText, ctx, deadline), startedAt);
    if (!otherText && !out.fallback) cache.set(key, out);

// 원문 L222–225
  } catch (error) {
    if (!(error instanceof DeadlineExceeded)) throw error;
    return { status: 200, body: { fallback: true, timedOut: true } };
  }

// 원문 L233
  stationResults: StationResults,

// 원문 L237
  deadline: Deadline,

// 원문 L239–243
  const known = new Set(roadmap.rows.map((r) => r.policyId));
  const stationCandidates = new Map(route.stations.map((station) => {
    const candidates = "policies" in station ? station.policies : [...station.new_policies, ...station.changed_policies];
    return [station.label, new Map(candidates.map((p) => [p.policy_id, p]))];
  }));

// 원문 L262–263
      }, { signal: deadline.signal, timeout: deadline.remainingMs(), maxRetries: 0 });
      deadline.remainingMs();

// 원문 L265
      deadline.signal.throwIfAborted();

// 원문 L274–276
      const parsedInput = z.record(z.string(), z.unknown()).safeParse(u.input);
      if (!parsedInput.success) return { fallback: true, log };
      const input = parsedInput.data;

// 원문 L285–291
        const stationIndex = route.stations.findIndex(({ label }) => label === (input.station ?? "지금"));
        const date = stationIndex === 0 ? roadmap.months[0] : roadmap.goals[stationIndex - 1]?.date;
        const judged = date && typeof input.policy_id === "string" ? stationResults.get(date)?.get(input.policy_id) : undefined;
        const personal = judged?.axes.personal;
        const evidence = personal?.reasons.includes(REASON.nextRound) ? [] : personal?.evidence?.filter((condition) => condition.confirmed) ?? [];
        log.push({ tool: u.name, summary: judged?.policy.name ?? "근거 없음" });
        reply(evidence.length ? JSON.stringify({ name: judged?.policy.name, round: evidence[0].round, conditions: evidence.map((c) => ({ key: c.key, kind: c.kind, basis: c.basisLabel, quote: c.quote.text })) }) : "이 정거장에서 사람이 확인한 조건별 근거가 없습니다.", !evidence.length);

// 원문 L294–295
        const text = input.text;
        if (!q || typeof text !== "string" || !text.trim() || !guardResponse(text, new Set()).ok) {

// 원문 L302–304
        const { key, value } = input;
        const rule = typeof key === "string" && Object.hasOwn(PARSE, key) ? PARSE[key] : undefined;
        if (!otherText || !rule || typeof key !== "string" || typeof value !== "string" || !rule.values.test(value)) {

// 원문 L315–331
        const finish = FinishPlanSchema.safeParse(input);
        if (!finish.success || !guardResponse(finish.data.summary, known).ok) return { fallback: true, log };

        // 모델은 정책을 고르고, 설명은 해당 정거장에서 계산한 판정과 근거로 조립한다.
        const stations: Station[] = [];
        for (const { label, items } of finish.data.stations) {
          const candidates = stationCandidates.get(label);
          if (!candidates || stations.some((station) => station.label === label)) return { fallback: true, log };
          const station: Station = { label, items: [] };
          for (const { policy_id, why } of items) {
            const candidate = candidates.get(policy_id);
            if (!candidate || station.items.some((item) => item.policyId === policy_id) || !guardResponse(why, known).ok) return { fallback: true, log };
            const details = [candidate.status, ...candidate.reasons.filter((reason) => reason !== candidate.status)];
            station.items.push({ policyId: policy_id, name: candidate.name, why: candidate.next_action ?? details.join(" · ") });
          }
          stations.push(station);
        }

// 원문 L335–338
            summary: stations.some((station) => station.items.length)
              ? "정거장별로 먼저 확인할 정책을 골랐어요."
              : "먼저 확인할 정책을 고르지 않았어요. 로드맵에서 시점별 정책을 확인해 보세요.",
            stations,
