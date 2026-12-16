// 원문 L41–48
  const notice = result.notice;
  const matchesNotice = (round: NonNullable<typeof approved>) => notice?.year === round.notice.year && notice.round === round.notice.round;
  const savedRound = notice && v?.rounds?.find(matchesNotice);

  // 이미 알고 있는 다른 회차의 대조는 현재 회차에 영향을 주지 않는다.
  if (savedRound && savedRound.id !== pick?.round?.id) return out;
  if (approved && notice && !matchesNotice(approved)) {
    out.newRound = { text: "이번 공고 기준 확인 중", url: result.noticeUrl };

// 원문 L51
  if (pick?.state === "under_review") return out;
