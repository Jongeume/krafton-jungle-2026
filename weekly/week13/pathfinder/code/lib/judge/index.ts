// 원문 L18–30
    if (v.rounds?.length) {
      const today = toKstDate(now);
      const pick = pickRound(v.rounds, today);
      if (pick.state === "under_review" && !pick.round) return "unknown";
      if (pick.state !== "outside" && pick.round) {
        const { applyStart, applyEnd } = pick.round.notice;
        if (v.apply.type === "always" && !applyStart && !applyEnd) return "always";
        // 정책의 마감 시각은 동일 신청 기간에만 적용한다.
        const endTime = v.apply.start === applyStart && v.apply.end === applyEnd ? v.apply.endTime : null;
        return isOpenAt(now, applyStart, applyEnd, endTime ?? undefined);
      }
      return v.rounds.some(({ notice }) => notice.applyStart && notice.applyStart > today) ? "upcoming" : "closed";
    }

// 원문 L137–138
  const { result: saved, needsReview } = savedResult(p, v, toKstDate(now));
  if (needsReview) axes.fieldNotes = [...(axes.fieldNotes ?? []), VERIFY_RECHECK];

// 원문 L145–148
  if (e.newRound) {
    lower(REASON.roundReview);
    delete axes.personal.evidence;
  }

// 원문 L164
  const dead = loadDeadLinks();

// 원문 L166
    if (dead.has(p.id)) continue;
