// 원문 L33–47
type Out = { status: number; body: { source?: "saved" | "cache" | "live"; result?: VerifyResult; error?: string; retryable?: boolean } };

function verificationFailure(error: unknown): Out {
  if (error instanceof DeadlineExceeded) {
    return { status: 504, body: { error: "공고 확인 제한 시간을 넘겼습니다. 같은 공고를 다시 확인해 주세요.", retryable: true } };
  }
  return { status: 502, body: { error: "AI 검증 중 오류가 났습니다. 잠시 뒤 다시 시도해 주세요." } };
}

/** 공고 링크가 끊긴 정책은 AI 없이 notice_not_found 로 답한다 */
function deadLinkResult(policyId: string, now: Date): VerifyResult {
  const usage = { calls: 0, inputTokens: 0, outputTokens: 0, pagesOpened: 0 };
  const trail = [{ step: 1, action: "stop" as const, target: "", reason: "공고 링크가 없어졌어요(HTTP 404)" }];
  return { policyId, mode: "agent", outcome: "notice_not_found", noticeUrl: null, findings: [], mismatches: [], fieldChecks: [], notice: null, checkedAt: toKstDate(now), trail, usage };
}

// 원문 L50
  const startedAt = Date.now();

// 원문 L59
  if (loadDeadLinks().has(policyId)) return { status: 200, body: { source: "saved", result: deadLinkResult(policyId, ctx.now) } };

// 원문 L61–68
  const date = toKstDate(ctx.now);
  const version = verificationVersion(policy, v, date);
  if (version.roundKey === null) return { status: 409, body: { error: VERIFY_RECHECK } };
  const key = verificationKey(policyId, version);
  const { result, needsReview } = lookupSaved(ctx.saved, policyId, version);
  if (result) return { status: 200, body: { source: "saved", result } };
  const cached = cache.get(key);
  if (cached) return { status: 200, body: { source: "cache", result: cached } };

// 원문 L70–72
  // 그 회차에 승인된 규칙이 있으면 사람이 확인한 근거로 판정한다: 실시간 AI 대조로 덮지 않는다(5.4)
  if (v?.rounds?.length && pickRound(v.rounds, date).state === "approved") {
    return { status: 409, body: { error: needsReview ? VERIFY_RECHECK : "승인된 공고 규칙이 있는 정책은 실시간 AI 대조를 하지 않습니다." } };

// 원문 L74–77
  if (!verifyAiConfigured(ctx.env)) {
    return needsReview
      ? { status: 409, body: { error: VERIFY_RECHECK } }
      : { status: 503, body: { error: "AI 검증이 꺼져 있습니다. 저장된 결과가 있는 정책만 볼 수 있습니다." } };

// 원문 L80–88
  // 같은 버전을 이미 실행 중이면 그 결과를 함께 기다린다(중복 실행·중복 과금 방지)
  const running = inflight.get(key);
  if (running) {
    try {
      return { status: 200, body: { source: "cache", result: await running } };
    } catch (error) {
      return verificationFailure(error);
    }
  }

// 원문 L92
  const configuredMs = Number(ctx.env.VERIFY_DEADLINE_MS);

// 원문 L97–101
    // Gemini는 함수 호출과 웹 검색을 함께 쓸 수 없고 OpenAI 어댑터는 서버 검색 도구를 버려서, 검색 없이 공식 링크로만 탐색한다
    enableSearch: !["gemini", "openai"].includes(verifyProvider(ctx.env) ?? ""),
    startedAt,
    // 배포 실행 한도(300초) 전에 재시도 안내를 응답할 시간을 남긴다.
    deadlineMs: configuredMs > 0 ? Math.min(configuredMs, 290_000) : undefined,

// 원문 L103
  inflight.set(key, p);

// 원문 L108–109
  } catch (error) {
    return verificationFailure(error);

// 원문 L111
    inflight.delete(key);
