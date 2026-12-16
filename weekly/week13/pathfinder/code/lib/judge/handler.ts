// 원문 L35–37
  // 상담 질문의 답(소득은 구간만). 없으면 아직 묻지 않은 것이다.
  incomeBand: z.enum(["p60", "p100", "p150", "over", "unknown"]).optional(), marital: z.enum(["single", "married", "planned"]).optional(),
  tenureMonths: z.number().int().min(0).max(600).nullable().optional(), smeEmployee: z.enum(["yes", "no", "unknown"]).optional(),

// 원문 L67
  verifyLabel: VerifyLabel;

// 원문 L103–104
export function handleJudge(body: unknown, now: Date, onStation?: StationObserver): { status: number; body: JudgeBody } {
  const parsed = JudgeRequestSchema.safeParse(body);

// 원문 L127
  const timeline = buildTimeline(origin, now, parsed.data.plan ?? {}, onStation);

// 원문 L134
  const today = toKstDate(now);

// 원문 L138
    const notice = policyNotice(r.policy, v, today);

// 원문 L144
      verifyLabel: notice.verifyLabel,

// 원문 L148
      deadline: r.axes.recruitment === "open" ? notice.official.end : null,

// 원문 L154
      link: notice.link?.url ?? null,

// 원문 L167
      today,
