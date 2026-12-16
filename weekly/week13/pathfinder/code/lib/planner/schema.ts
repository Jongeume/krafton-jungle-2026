// 원문 L8
  benefits: BenefitsSchema.optional(),

// 원문 L12–14
  // 상담 질문의 답. 예전에 저장한 계획에는 없으므로 모두 선택 칸이다.
  incomeBand: z.enum(["p60", "p100", "p150", "over", "unknown"]).optional(), marital: z.enum(["single", "married", "planned"]).optional(),
  tenureMonths: z.number().int().min(0).max(600).nullable().optional(), smeEmployee: z.enum(["yes", "no", "unknown"]).optional(),

// 원문 L58–59
  questions: z.array(z.object({
    policyId: z.string(), sourcePolicyId: z.string(), sourceName: z.string(),

// 원문 L61
  })).default([]),

// 원문 L64
  choiceWarnings: z.array(z.object({ offeringId: z.string(), stageId: z.string(), title: z.string(), message: z.string(), otherStageIds: z.array(z.string()) })), recommendations: z.array(z.object({ offeringId: z.string(), stageId: z.string(), confirmation: z.string().optional() })),
