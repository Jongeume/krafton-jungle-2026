// 원문 L50–53
  if (status !== "not_in_notice" && (!quote || !quoted(quote) || !supportsComparedValue(field, quote, noticeValue))) status = "notice_not_found";
  else if (status !== "not_in_notice" && (field === "apply_period" || field === "biz_period" || field === "age" || field === "apply_link")) status = noticeValue === apiValue.replace(/\s+/g, "") ? "match" : "differs";
  const supported = status === "match" || status === "differs";
  return [{ field, status, apiValue, noticeValue: supported ? noticeValue : "", quote: supported ? quote : "" }];

// 원문 L56
export type AiRequestOptions = { signal?: AbortSignal; timeout?: number; maxRetries?: number };

// 원문 L59
  beta: { messages: { create(params: Record<string, unknown>, options?: AiRequestOptions): Promise<Anthropic.Beta.BetaMessage> } };

// 원문 L66–69
/** 미리 열어 둔 공식 페이지로 끝내 보는 빠른 시도의 최대 턴 */
const FAST_TURNS = 3;
/** AI에게 보내는 페이지 본문 길이(인용 검사는 원문 전체로 한다) */
const PROMPT_CHARS = 8000;

// 원문 L102
  version?: VerifyVersion;

// 원문 L120
type Deps = { client: AnthropicLike; web: Web; now: Date; enableSearch?: boolean; deadlineMs?: number; startedAt?: number; clock?: () => number };

// 원문 L190
                source_url: { type: "string", description: "인용 출처. different_program일 때는 열린 다른 사업 주소를 지정" },

// 원문 L257–260
/** 공식 링크 목록: 옮겨진 공고 주소를 찾아 뒀으면 맨 앞에 둔다 */
function officialLinks(p: Policy): (string | null)[] {
  return [movedLink(p.id), p.links.apply, p.links.ref, p.links.ref2];
}

// 원문 L264
  return officialLinks(p).map(hostOf).filter((h): h is string => !!h);

// 원문 L288–291
/** 공고를 못 찾았을 때의 결과 모양(loop 끝과 404 즉시 종료가 함께 쓴다) */
function notFoundResult(policyId: string, version: VerifyVersion, mode: "agent" | "fixed", now: Date, state: State): VerifyResult {
  return { policyId, version, mode, outcome: "notice_not_found", noticeUrl: null, findings: [], mismatches: [], fieldChecks: [], notice: null, checkedAt: toKstDate(now), trail: state.trail, usage: state.usage };
}

// 원문 L296
  ctx: { policy: Policy; rounds: Round[]; activeRound: Round | null; version: VerifyVersion; web: Web; state: State; mode: "agent" | "fixed"; openedUrls: string[]; now: Date; signal: AbortSignal },

// 원문 L303–304
    const r = await web.openPage(url, ctx.signal);
    ctx.signal.throwIfAborted();

// 원문 L307–312
    // 공고 링크가 없어졌으면(404·410) 다른 길을 찾지 않고 바로 결과를 확정한다
    if (!r.ok && /^HTTP (404|410)$/.test(r.text)) {
      state.trail.push({ step: step + 1, action: "stop", target: url, reason: `공고 링크가 없어졌어요(${r.text})` });
      state.result = notFoundResult(ctx.policy.id, ctx.version, ctx.mode, ctx.now, state);
      return { content: r.text, isError: true };
    }

// 원문 L315
    return r.ok ? { content: focusText(r.text, PROMPT_CHARS) } : { content: r.text, isError: true };

// 원문 L344
      if (!noticeUrl || !ctx.openedUrls.includes(noticeUrl) || (ctx.mode === "agent" && state.judgements.get(noticeUrl) !== "matching_notice")) {

// 원문 L349–368
    const sourceUrl = outcome === "verified_against_notice" ? noticeUrl : null;
    const quoted = (quote: unknown, declaredUrl?: unknown) =>
      sourceUrl !== null && (declaredUrl === undefined || declaredUrl === sourceUrl) && hasQuote(web, [sourceUrl], quote);
    const n = sourceUrl && input.notice && typeof input.notice === "object" ? (input.notice as Record<string, unknown>) : null;
    const candidate: NoticeRound | null =
      n && typeof n.year === "number" ? { year: n.year, round: String(n.round ?? ""), title: String(n.title ?? ""), applyStart: ymdOrNull(n.apply_start), applyEnd: ymdOrNull(n.apply_end) } : null;
    const pageText = sourceUrl ? web.pageText(sourceUrl) ?? "" : "";
    const notice = candidate && quoted(candidate.title)
      && (candidate.title.includes(String(candidate.year)) || [candidate.applyStart, candidate.applyEnd].some((date) => date?.startsWith(`${candidate.year}-`)))
      && (quoted(candidate.round) || (candidate.round === `${candidate.year}년` && [candidate.applyStart, candidate.applyEnd].some((date) => date?.startsWith(`${candidate.year}-`))))
      && [candidate.applyStart, candidate.applyEnd].every((date) => date === null || containsNoticeDate(pageText, date))
      ? candidate : null;
    const known = ctx.rounds.filter((round) => round.notice.url === sourceUrl);
    const identified = notice && known.find((round) => round.notice.year === notice.year && round.notice.round === notice.round);
    const matchedActive = known.some((round) => round.id === ctx.activeRound?.id);
    if (sourceUrl && (ctx.version.roundKey === null || (known.length > 0 && !matchedActive)
      || (identified && identified.id !== ctx.activeRound?.id) || (known.length > 1 && !identified))) {
      state.trail.push({ step, action: "reject", target: sourceUrl, reason: "현재 모집 회차의 공고를 확인할 수 없음" });
      return { content: "현재 모집 회차의 공식 공고를 찾거나 notice_not_found로 끝내세요.", isError: true };
    }

// 원문 L370
    const findings = sourceUrl

// 원문 L372
          .filter((f) => typeof f.quote === "string" && quoted(f.quote, f.source_url) && supportsEvidence(String(f.kind), f.quote))

// 원문 L375–391
    const mismatches = asObjects(input.mismatches).flatMap((m): Mismatch[] => {
      if (typeof m.quote !== "string") return [];
      const kind = String(m.kind) as MismatchKind;
      let quoteUrl = sourceUrl;
      if (kind === "different_program") {
        const pages = [...state.judgements].filter(([url, verdict]) => verdict === "different_program"
          && (m.source_url === undefined || m.source_url === url) && hasQuote(web, [url], m.quote));
        if (pages.length !== 1) return [];
        quoteUrl = pages[0][0];
      } else if ((m.source_url !== undefined && m.source_url !== sourceUrl) || !quoted(m.quote) || !supportsEvidence(kind, m.quote)) {
        return [];
      }
      return [{ kind, apiValue: String(m.api_value ?? ""), noticeValue: String(m.notice_value ?? ""), quote: m.quote, noticeUrl: quoteUrl }];
    });
    const fieldChecks = sourceUrl ? asObjects(input.field_checks).flatMap((f) =>
      toFieldCheck(f, ctx.policy, (quote) => quoted(quote, f.source_url)
        && (f.field !== "apply_link" || (typeof f.notice_value === "string" && ctx.openedUrls.includes(f.notice_value.trim()))))) : [];

// 원문 L394–395
      policyId: ctx.policy.id,
      version: ctx.version,

// 원문 L412
async function loop(policy: Policy, deps: Deps, mode: "agent" | "fixed", firstMessage: string, maxTurns: number, deadline: Deadline): Promise<VerifyResult> {

// 원문 L415–420
  const verified = loadVerified().get(policy.id);
  const rounds = verified?.rounds ?? [];
  const date = toKstDate(deps.now);
  const selected = rounds.length ? pickRound(rounds, date) : null;
  const activeRound = selected?.state === "outside" ? null : selected?.round ?? null;
  const version = verificationVersion(policy, verified, date);

// 원문 L427
    const first = [policy.links.apply, policy.links.ref, policy.links.ref2].find(Boolean);

// 원문 L429–431
      deadline.remainingMs();
      const r = await deps.web.openPage(first, deadline.signal);
      deadline.remainingMs();

// 원문 L438–462
  // 공식 링크를 동시에 미리 열어 둔다(agent 모드)
  let prefetched = false;
  if (mode === "agent") {
    const links = [...new Set(officialLinks(policy).filter((l): l is string => !!l))].slice(0, 3);
    if (links.length) {
      deadline.remainingMs();
      const opened = await Promise.all(links.map(async (url) => ({ url, r: await deps.web.openPage(url, deadline.signal) })));
      deadline.signal.throwIfAborted();
      const blocks: string[] = [];
      for (const { url, r } of opened) {
        state.trail.push({ step: state.trail.length + 1, action: "open", target: url, reason: r.ok ? "열림" : r.text });
        if (!r.ok) continue;
        openedUrls.push(url);
        blocks.push(`[${url}]\n${focusText(r.text, PROMPT_CHARS)}`);
      }
      if (!openedUrls.length) {
        const gone = opened.every(({ r }) => /^HTTP (404|410)$/.test(r.text));
        state.trail.push({ step: state.trail.length + 1, action: "stop", target: links[0], reason: gone ? `공고 링크가 없어졌어요(${opened[0].r.text})` : "공고 링크를 열지 못했어요" });
        state.usage.pagesOpened = deps.web.opened();
        return notFoundResult(policy.id, version, mode, deps.now, state);
      }
      prefetched = true;
      messages[0] = { role: "user", content: `${firstMessage}\n\n[열어 둔 공식 페이지]\n${blocks.join("\n\n")}\n\n이 페이지들로 판단해 record_judgement 후 finish 로 끝내세요. 부족할 때만 open_page 를 쓰세요.` };
    }
  }

// 원문 L464–468
  let used = 0;
  let halted = false;
  // 턴을 limit 만큼 돈다. 결과가 나오거나 거절·빈 응답이면 halted 로 표시하고 멈춘다
  async function runTurns(limit: number, defs: () => Record<string, unknown>[]) {
    for (let n = 0; n < limit && !state.result && !halted; n++, used++) {

// 원문 L476
        tools: defs(),

// 원문 L478–479
      }, { signal: deadline.signal, timeout: deadline.remainingMs(), maxRetries: 0 });
      deadline.remainingMs();

// 원문 L508–510
        deadline.remainingMs();
        const r = await executeTool(u.name, u.input as Record<string, unknown>, { policy, rounds, activeRound, version, web: deps.web, state, mode, openedUrls, now: deps.now, signal: deadline.signal });
        deadline.signal.throwIfAborted();

// 원문 L517
      if (used === maxTurns - 3) content.push({ type: "text", text: "단계 한도가 가깝습니다. 다음 응답에서 finish로 끝내세요." });

// 원문 L522–524
  // 빠른 시도: 웹 검색 없이 미리 연 페이지로 최대 FAST_TURNS 턴 안에 끝내 본다
  if (prefetched) await runTurns(Math.min(FAST_TURNS, maxTurns), () => tools(0));
  await runTurns(maxTurns - used, toolDefs);

// 원문 L532
  return notFoundResult(policy.id, version, mode, deps.now, state);

// 원문 L538–539
  return withDeadline(deps.deadlineMs ?? DEFAULT_DEADLINE_MS,
    (deadline) => loop(p, deps, "agent", `다음 정책을 공식 공고와 대조해 주세요.\n\n${policyBrief(p)}`, MAX_TURNS, deadline), deps.startedAt, deps.clock);

// 원문 L546–547
  return withDeadline(deps.deadlineMs ?? DEFAULT_DEADLINE_MS,
    (deadline) => loop(p, deps, "fixed", `다음 정책을 공식 공고와 대조해 주세요.\n\n${policyBrief(p)}`, 2, deadline), deps.startedAt, deps.clock);
