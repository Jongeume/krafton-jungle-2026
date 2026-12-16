// 원문 L27–30
function regionForAI(code: string): string {
  const label = regionLabel(code);
  return label === code ? "지역 확인 필요" : label;
}

// 원문 L41
    ...(s.plan.move ? [`이사(가정): 오늘부터 ${after(s.plan.move.afterMonths)}, ${regionForAI(s.plan.move.sigungu)}`] : []),

// 원문 L45
    region: regionForAI(s.profile.sigungu),
