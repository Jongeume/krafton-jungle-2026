// 원문 L11
  consent: boolean; outOfScopeStreak: number; recommendSession?: RecommendSession; fetcher?: typeof fetch; timeoutMs?: number;

// 원문 L14
  const timer = setTimeout(() => controller.abort(), args.timeoutMs ?? 190_000);

// 원문 L19
        version: 2, action: args.action, consent: args.consent, recommendSession: args.recommendSession, profile: args.draft.profileSnapshot, input: args.draft.input,
