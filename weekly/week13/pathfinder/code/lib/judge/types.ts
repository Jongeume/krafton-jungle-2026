// 원문 L29–34
  /** 상담 질문의 답. 없으면 아직 묻지 않음 · "unknown" 은 모른다고 답함(둘 다 판정은 '확인 필요'). 소득은 금액이 아니라 구간만 */
  incomeBand?: "p60" | "p100" | "p150" | "over" | "unknown";
  marital?: "single" | "married" | "planned";
  /** 지금 회사 재직 기간 구간의 시작 개월. null 은 모름 */
  tenureMonths?: number | null;
  smeEmployee?: "yes" | "no" | "unknown";

// 원문 L74–75
  roundReview: "이번 공고 기준 확인 중",
  nextRound: "다음 회차 공고 전",
