// 원문 L135–140
        const pick = v?.rounds?.length ? pickRound(v.rounds, toKstDate(ctx.now)) : null;
        const round = pick?.state === "outside" ? null : pick?.round;
        const conditions = round?.conditions.filter((condition) => condition.supportsConfirmed).map((condition) => ({ key: condition.key, kind: condition.kind, basis: BASIS_LABEL[condition.basis], quote: condition.quote.text }));
        const evidence = pick
          ? conditions?.length ? { name: v?.name, round: round?.notice.title, conditions } : null
          : v ? { name: v.name, referenceDate: v.referenceDate, quotes: v.statusConditions.quotes.map((q) => q.text), restrictions: v.restrictionQuotes.map((q) => q.text), lookback: v.lookback?.quote.text ?? null } : null;

// 원문 L145–146
          content: evidence ? JSON.stringify(evidence) : "이번 신청 시점에 사람이 확인한 조건별 근거가 없습니다.",
          ...(evidence ? {} : { is_error: true }),
