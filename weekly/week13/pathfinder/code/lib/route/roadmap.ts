// 원문 L14
export type VerifyLabel = "근거 확인됨" | "근거 확인 대기" | "이번 공고 기준 확인 중" | "다음 회차 공고 전" | "공고 항목 확인됨" | "AI 대조(사람 미확인)" | "미검증(API)" | "공고 재확인 필요";

// 원문 L92–96
function statusOf({ personalAtStart, verified, cells }: Timeline["rows"][number]): { status: RoadmapStatus; label: string } {
  if (personalAtStart === "needs_check") return { status: "check", label: "확인 필요" };
  if (personalAtStart === "eligible" || personalAtStart === "code_met_unreviewed") {
    return { status: "ok", label: verified ? "조건 충족" : "코드 조건 충족(본문 미검토)" };
  }

// 원문 L101–104
function labelOf(v: VerifiedPolicy | undefined, saved: VerifyResult | undefined, pick: ReturnType<typeof pickRound> | null, effect: FieldEffect | null, needsReview: boolean): VerifyLabel {
  if (effect?.newRound || pick?.state === "under_review") return "이번 공고 기준 확인 중";
  if (pick?.state === "outside") return "다음 회차 공고 전";
  if (pick?.round?.conditions.length && pick.round.conditions.every((c) => c.supportsConfirmed)) return "근거 확인됨";

// 원문 L106–107
  if (needsReview) return "공고 재확인 필요";
  if (saved?.fieldChecks?.some((field) => field.status === "match" || field.status === "differs")) return saved.fieldChecksConfirmed ? "공고 항목 확인됨" : "AI 대조(사람 미확인)";

// 원문 L126–154
export function policyNotice(p: Policy | undefined, v: VerifiedPolicy | undefined, date: string) {
  const apiLink = p?.links.apply ?? p?.links.ref ?? null;
  const lookup = p ? savedResult(p, v, date) : undefined;
  const saved = lookup?.result;
  const pick = v?.rounds?.length ? pickRound(v.rounds, date) : null;
  const effect = p && saved?.outcome === "verified_against_notice" ? fieldCheckEffect(saved, p, v, date) : null;
  const notice = effect?.newRound ? saved?.notice : pick?.round?.notice;
  const officialUrl = (effect?.newRound ? effect.newRound.url : pick?.round?.notice.url) ?? (pick ? null : v?.sources[0].url);
  let official: RoadmapRow["official"];
  if (notice) {
    const always = v?.apply.type === "always" && !notice.applyStart && !notice.applyEnd;
    official = { type: always ? "always" : "period", start: notice.applyStart, end: notice.applyEnd };
  } else if (pick) {
    official = { type: "period", start: null, end: null };
  } else if (v) {
    official = { type: v.apply.type, start: v.apply.start, end: v.apply.end };
  } else {
    official = { type: p?.applyPeriodType ?? "closed", start: p?.applyStart ?? null, end: p?.applyEnd ?? null };
  }
  const link: RoadmapRow["link"] = officialUrl ? { url: officialUrl, kind: "official" }
    : apiLink && !pick ? { url: apiLink, kind: "api" } : null;
  return {
    verifyLabel: labelOf(v, saved, pick, effect, lookup?.needsReview ?? false),
    fieldNotes: effect ? notesOf(effect) : lookup?.needsReview ? [VERIFY_RECHECK] : [],
    newRound: Boolean(effect?.newRound),
    official,
    link,
  };
}

// 원문 L163–164
    const { status, label } = statusOf(r);
    const notice = policyNotice(p, v, r.firstAvailable ?? timeline.months[0]);

// 원문 L172–175
      verifyLabel: notice.verifyLabel,
      fieldNotes: notice.fieldNotes,
      evidence: notice.newRound ? [] : r.evidence,
      official: notice.official,

// 원문 L193
      link: notice.link,
