/** 신청 기간과 일치하는 회차를 고른다. 기간이 겹치면 식별값이 있어야 특정할 수 있다. */
export function pickRound(rounds: Round[], date: string, roundId?: string): { round: Round | null; state: "approved" | "under_review" | "outside" } {
  const covering = rounds.filter((r) => inRange(r, date) && (roundId === undefined || r.id === roundId));
  if (covering.length === 1) return { round: covering[0], state: covering[0].status };
  if (covering.length > 1 || roundId !== undefined) return { round: null, state: "under_review" };
  const approved = rounds.filter((r) => r.status === "approved").sort((a, b) =>
    b.notice.year - a.notice.year || (b.notice.applyStart ?? "").localeCompare(a.notice.applyStart ?? "") || a.id.localeCompare(b.id));
  return { round: approved.find((r) => !r.notice.applyStart || r.notice.applyStart <= date) ?? null, state: "outside" };
