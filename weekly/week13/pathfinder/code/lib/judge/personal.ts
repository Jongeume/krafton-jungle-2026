// 원문 L76–88
/** 답으로 가릴 수 있는 조건: 충족이면 사유를 지우고, 미충족이면 불가, 모름 · 미답이면 확인 필요로 둔다. */
function judgeAnswered(verdict: Verdict, result: "met" | "unmet" | "unknown", unmet: string, unknown: string) {
  if (result === "unmet") verdict.push("ineligible", unmet);
  else if (result === "unknown") verdict.push("needs_check", unknown);
}
function judgeIncome(verdict: Verdict, profile: Profile, text: string) {
  const limit = medianIncomeLimit(text);
  judgeAnswered(verdict, incomeResult(profile.incomeBand, limit), `소득 조건(기준 중위소득 ${limit}% 이하) 밖`, REASON.income);
}
function judgeTenure(verdict: Verdict, profile: Profile, since: string, today: string) {
  const needed = neededTenureMonths(since, today);
  judgeAnswered(verdict, tenureResult(profile.tenureMonths, needed), `재직 기간 조건(${needed}개월 이상) 미달`, REASON.tenure);
}

// 원문 L164–174
      if (pick.state === "under_review") {
        verdict.push("needs_check", REASON.roundReview);
        if (pick.round) {
          verdict.evidence = judgeConditions(pick.round, status, profile.examDate ? statusAt(profile, profile.examDate) : null)
            .evidence.filter((condition) => condition.confirmed);
        }
      } else if (pick.state === "outside") {
        verdict.push("needs_check", REASON.nextRound);
        if (pick.round) verdict.evidence = judgeConditions(pick.round, status, profile.examDate ? statusAt(profile, profile.examDate) : null).evidence;
        return verdict;
      } else if (pick.round) {

// 원문 L181–182
      if (v.tenure && status.has("employed")) judgeTenure(verdict, profile, v.tenure.since, today);
      if (v.incomeQuote) judgeIncome(verdict, profile, v.incomeQuote.text);

// 원문 L207–208
    if (v.tenure && status.has("employed")) judgeTenure(verdict, profile, v.tenure.since, today);
    if (v.incomeQuote) judgeIncome(verdict, profile, v.incomeQuote.text);

// 원문 L225–227
  if (p.specialCodes.length && !p.specialCodes.includes("0014010")) judgeAnswered(verdict, smeResult(profile.smeEmployee, p.specialCodes), "특화 조건(중소기업) 불충족", REASON.special);
  if (p.marriageCode && p.marriageCode !== "0055003") judgeAnswered(verdict, marriageResult(profile.marital, p.marriageCode), "혼인 조건 불충족", REASON.marriage);
  if (p.incomeCode === "0043002" || p.incomeCode === "0043003") judgeIncome(verdict, profile, p.texts.income);
