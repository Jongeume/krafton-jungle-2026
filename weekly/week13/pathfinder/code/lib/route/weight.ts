// 원문 L38
export function deadlineOf(r: JudgedPolicy, now: Date): string | null {

// 원문 L41–44
  if (v?.rounds?.length) {
    const pick = pickRound(v.rounds, toKstDate(now));
    if (pick.state !== "outside" && pick.round) return pick.round.notice.applyEnd;
  }

// 원문 L56
  const end = deadlineOf(r, ctx.now);
