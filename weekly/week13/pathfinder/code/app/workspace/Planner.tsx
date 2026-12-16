// 원문 L42
  const response = await fetch("/api/judge", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ profile, benefits: profile.benefits, plannerV2: input }) });

// 원문 L57
type PendingSave = { target: Draft; recommendation: boolean; source?: AiRecommendation["source"] };

// 원문 L63–65
  const [session, setSession] = useState(0);
  return <PlannerSession key={session} onRestart={() => setSession(value => value + 1)} />;
}

// 원문 L72
  const [planLoading, setPlanLoading] = useState(false);

// 원문 L74
  const planSeq = useRef(0);

// 원문 L82
  const [aiQuestion, setAiQuestion] = useState<(CounselBody & { target: CounselTarget; forRecommendation: boolean; preparedAnswers?: ReadonlySet<string> }) | null>(null);

// 원문 L84–97
  const counselHistory = useRef<CounselTurn[]>([]), autoCalls = useRef(0), outOfScope = useRef(0);
  function clearRecommendation() {
    planSeq.current++;
    setRecommendation(null);
    setPlanLoading(false);
  }
  function restart() {
    try { sessionStorage.removeItem(DRAFT_KEY); }
    catch { setStorageNotice("임시 초안을 지우지 못했어요."); return; }
    clearRecommendation();
    seq.current++;
    window.location.hash = "signup";
    onRestart();
  }

// 원문 L101–105
  // 화면은 주소 해시로 정한다(#signup · #onboarding · #building · #board · #saved · #roadmap · #account). 해시가 없으면 초안 유무로 정한다
  const [hash, setHash] = useState<Screen | null>(null);
  const screen = resolveScreen(hash, !!draft);
  const route = screen === "roadmap" ? "roadmap" : "select";
  const startKind = useRef<"demo" | "user">("demo");

// 원문 L122–148
  const [verifyMap, setVerifyMap] = useState<Record<string, VerifyState>>({});
  const [verifyMarks, setVerifyMarks] = useState<VerifyMarks>({});
  useEffect(() => { setVerifyMarks(readVerifyMarks()); }, []);
  // 정책의 확인 표시를 바꾸고 저장한다(사람 확인 뒤에는 AI 표시로 되돌리지 않음)
  function setMark(id: string, state: VerifyMark["state"]) {
    setVerifyMarks(prev => {
      if (prev[id]?.state === "human" && state === "ai") return prev;
      const next = { ...prev, [id]: { state, at: new Date().toISOString() } };
      writeVerifyMarks(next);
      return next;
    });
  }
  // 정책 하나를 /api/verify 로 AI 공고 대조한다(판정은 바꾸지 않음)
  async function verifyPolicy(id: string) {
    setVerifyMap(v => ({ ...v, [id]: { status: "loading" } }));
    try {
      const res = await fetch("/api/verify", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ policyId: id }) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? `HTTP ${res.status}`);
      if (!body.result) throw new Error("공고 확인 결과가 비어 있어요.");
      setVerifyMap(v => ({ ...v, [id]: { status: "done", result: body.result, source: body.source } }));
      // 공고를 못 찾은 결과는 배지를 바꾸지 않는다
      if ((body.result.fieldChecks ?? []).some((f: { status: string }) => f.status === "match" || f.status === "differs")) setMark(id, "ai");
    } catch (e) {
      setVerifyMap(v => ({ ...v, [id]: { status: "error", error: e instanceof Error ? e.message : "공고 확인에 실패했어요." } }));
    }
  }

// 원문 L164–165
    const target: Screen = next === "select" ? "board" : "roadmap";
    setHash(target); window.location.hash = target;

// 원문 L205–207
    // 주소 해시가 바뀌면 화면을 바꾸고 열린 상세는 닫는다
    const syncScreen = () => { setHash(screenOf(window.location.hash)); setDetail(null); };
    syncScreen(); window.addEventListener("hashchange", syncScreen);

// 원문 L212
    let alive = true, restoredDraft = false;

// 원문 L216
        const restored = parseDraft(raw); restoredDraft = true;

// 원문 L222–223
          const exampleInput: PlannerInput = { ...restored.input, revision: 0, events: PERSONA_DEMO_EVENTS, choices: [], mutedKeys: [], preferredCategory: "all" };
          fetchEvaluation(personaProfile, exampleInput).then(evaluation => { if (alive) { const input = { ...exampleInput, choices: evaluation.recommendations }; const next = createDraft(personaProfile, input, withChoices(evaluation, input.choices)); setExample(savedSnapshot(next, "예시 계획", "example")); } }).catch(() => { /* regular draft remains available */ });

// 원문 L227–228
    // 로그인(시연)에서 곧바로 #building 으로 들어오면 초안이 없으므로 예시로 시작한다
    if (!restoredDraft && screenOf(window.location.hash) === "building") demoStart((profile, demo) => void start(profile, demo));

// 원문 L233–234
      if (document.visibilityState !== "visible" || !current || toKstDate(new Date()) === current.evaluation.today) return;
      clearRecommendation();

// 원문 L253
  async function commit(next: Draft, nextHistory: PlanEvent[][] = historyRef.current, success?: string, onApplied?: (draft: Draft) => void): Promise<Draft | null> {

// 원문 L255
    clearRecommendation();

// 원문 L264
      onApplied?.(resolved);

// 원문 L267
      if (requestId === seq.current) { setError(err instanceof Error ? err.message : "판정 요청에 실패했어요."); draftRef.current = confirmedRef.current; retry.current = () => { void commit(next, nextHistory, success, onApplied); }; }

// 원문 L317
    try { const input = { ...draft.input, choices: picks.map(({ offeringId, stageId }) => ({ offeringId, stageId })) }; const evaluation = await fetchEvaluation(draft.profileSnapshot, input); setSaveDialog({ target: { ...draft, input, evaluation }, recommendation: true, source: recommendationSource }); }

// 원문 L328–329
    const card = boardCards.find(item => cardKey(item) === cardKey(choice));
    if (!card) { setDetail(choice); return; }

// 원문 L343
      const evaluation = await fetchEvaluation(view.profileSnapshot, view.input);

// 원문 L359–370
  function finishRecommendationWithCurrentAnswers() {
    const current = confirmedRef.current;
    if (!current) return;
    planSeq.current++;
    setPlanLoading(false);
    setAiQuestion(null);
    say("지금까지 답한 내용을 반영했어요.");
    showRuleRecommendation(current.evaluation, "현재 조건으로 추천한 경로예요. 확인 필요 후보는 카드의 남은 조건을 확인해 주세요.");
  }
  /** 서버로 보내는 이번 추천의 질문 횟수. 그만두면 건너뛰기 한도를 채워 보낸다. */
  function sessionPayload(): RecommendSession | undefined {
    const session = recommendSession.current; if (!session) return undefined;

// 원문 L373–376
  /** 추천 질문 흐름의 다음 걸음. AI 상담이 가능하면 서버(AI)가 묻거나 추천하고, 아니면 같은 질문 순서를 코드가 직접 보여 준다. */
  async function continueRecommendation(current: Draft) {
    if (canCounsel(current)) { await counsel("recommend"); return; }
    const payload = sessionPayload()!;

// 원문 L378–382
    const question = mayFinish(askable, payload).allowed ? undefined : askable[0]?.question;
    if (!question) { say("답변을 반영해 추천 경로를 정리했어요."); showRuleRecommendation(current.evaluation, "답변을 반영한 조건 기준 경로예요."); return; }
    setAiQuestion({ ...question, kind: "question", source: "rule", forRecommendation: true, preparedAnswers: new Set([...recommendSession.current!.asked, ...recommendSession.current!.skippedKeys]) });
    remember({ role: "assistant", text: `질문: ${question.text}` });
  }

// 원문 L387
    void continueRecommendation(current);

// 원문 L389–399
  function stopRecommendationQuestions() {
    const current = draftRef.current; if (!current || !recommendSession.current) return;
    recommendSession.current.stopped = true; setAiQuestion(null);
    void continueRecommendation(current);
  }
  function laterRecommendationQuestion() {
    const current = draftRef.current, session = recommendSession.current; if (!current || !session || !aiQuestion) return;
    session.skippedKeys.push(questionKey(aiQuestion.target)); setAiQuestion(null);
    void continueRecommendation(current);
  }
  async function counsel(action: "message" | "recommend" | "followup", message?: string, continuingRecommendation = false) {

// 원문 L401
    const forRecommendation = action === "recommend" || (action === "followup" && continuingRecommendation);

// 원문 L415
      if (forRecommendation) showRuleRecommendation(current.evaluation, "지금은 AI 상담이 꺼져 있어 조건 기준 경로를 표시해요");

// 원문 L419–420
    if (result.kind === "question" && result.target && result.text) { const session = recommendSession.current; setAiQuestion({ ...result, target: result.target, forRecommendation, ...(action === "recommend" && session ? { preparedAnswers: new Set([...session.asked, ...session.skippedKeys]) } : {}) }); remember({ role: "assistant", text: `질문: ${result.text}` }); return; }
    if (result.kind === "parsed" && result.target && result.value) { await answerAi(result.target, result.value, forRecommendation); return; }

// 원문 L424–426
      const update = recommendationUpdate(action, result.kind, !!recommendation, continuingRecommendation);
      if (result.kind === "plan") say(`${result.summary}\n(AI 정리 · 판정은 카드의 코드 값 그대로예요)`);
      else if (update.set) say(action === "followup" ? "답변을 판정에 반영했어요." : "추천 결과를 정리했어요.");

// 원문 L429
      if (update.open && action === "followup") toggleRecommendation(true);

// 원문 L433
    if (forRecommendation) showRuleRecommendation(current.evaluation, result.error ?? "지금까지 답한 조건으로 추천 경로를 표시해요.");

// 원문 L437
  async function answerAi(target: CounselTarget, value: string, forRecommendation = aiQuestion?.forRecommendation ?? false) {

// 원문 L439
    const inSession = aiQuestion?.target === target && !!aiQuestion.preparedAnswers && !!recommendSession.current;

// 원문 L442
      say(valid.message);

// 원문 L446–447
    await commit({ ...current, profileSnapshot: next.profile, input: { ...next.input, revision: current.input.revision + 1 } }, undefined, "답을 반영해 다시 판정했어요", resolved => {
      setAiQuestion(null);

// 원문 L450–457
      if (inSession) { recommendSession.current!.asked.push(questionKey(target)); void continueRecommendation(resolved); return; }
      if (autoCalls.current < 3) { autoCalls.current++; void counsel("followup", undefined, forRecommendation); }
      else if (forRecommendation) {
        const notice = "추가 질문을 마쳤어요. 지금까지 답한 조건으로 추천 경로를 표시해요.";
        say(notice);
        showRuleRecommendation(resolved.evaluation, notice);
      } else say("답변을 반영했어요. 이어서 확인할 내용이 있으면 물어봐 주세요.");
    });

// 원문 L462–465
    if (aiQuestion?.preparedAnswers) {
      if (wantsImmediateRecommendation(text)) { stopRecommendationQuestions(); return; }
      say("추천을 계속하려면 질문 카드에서 답을 골라 주세요. 바로 추천받으려면 바로 추천해줘 라고 말해 주세요."); return;
    }

// 원문 L477–478
      clearRecommendation();
      if (recommend) toggleRecommendation(false);

// 원문 L517–520
  const activeRecommendation = readOnly ? null : recommendation;
  const recommendationSource = activeRecommendation?.source ?? "rule";
  const recommendationLabel = recommendationSource === "ai" ? "AI 추천" : "조건 기준 추천";
  const picks = activeRecommendation?.picks ?? evaluation?.recommendations ?? [];

// 원문 L524–525
  const boardCards = evaluation ? selectBoardCards(evaluation.stages, evaluation.cards) : [];
  const filteredCards = boardCards.filter(c => matchesSearch(c, query) && (filter.category === "all" || c.category === filter.category));

// 원문 L548–549
    {account && <Modal title="내 계정과 저장 공간" onClose={() => setAccount(false)}>{accountPanel(false)}</Modal>}
    {editProfile && draft && <Modal title="내 정보 편집" onClose={() => setEditProfile(false)}><ProfileForm mutedKeys={draft.input.mutedKeys} initial={draft.profileSnapshot} submitLabel="현재 초안에 반영" onSave={(profile, unknownKeys) => { void mutate({ mutedKeys: [...new Set([...draft.input.mutedKeys.filter(k => !["status", "participation"].includes(k)), ...unknownKeys])] }, profile); setEditProfile(false); }} /></Modal>}

// 원문 L553
    {detailCard && evaluation && <DetailDialog card={detailCard} today={evaluation.today} stageLabel={stageLabel(detailCard.stageId)} busy={busy} readOnly={readOnly} verify={verifyMap[detailCard.policyId]} mark={verifyMarks[detailCard.policyId]} onVerify={() => void verifyPolicy(detailCard.policyId)} onConfirm={() => setMark(detailCard.policyId, "human")} onClose={() => setDetail(null)} onChoose={c => void choose(c)} />}

// 원문 L559–561
  // 입력 화면 3개(회원가입 · 내 정보 · 로딩). 초안이 없으면 어떤 해시여도 회원가입으로 온다
  const frame = (body: ReactNode) => <div className={s.app}>{body}{showDialogs()}</div>;
  if (screen === "building") return frame(<Building ready={!!draft && !busy} onDone={() => window.location.replace("#board")} />);

// 원문 L579–580
    {recommend && !aiQuestion?.preparedAnswers && <section ref={recommendRef} className={s.recommendSummary} aria-label={recommendationLabel + " 경로"}><div className={s.recommendHead}><div className={s.recommendTitle}><span className={s.recommendTag}>✦ AI 맞춤 경로</span><strong>추천 정책 {picks.length}개</strong><button className={s.recommendToggle} aria-expanded={recommendExpanded} onClick={() => setRecommendExpanded(v => !v)}>{recommendExpanded ? "접기 ▾" : "펼치기 ▸"}</button></div><button className={s.primaryButton} disabled={busy || !picks.length} onClick={() => void previewSave(true)}>새 계획으로 저장</button></div><p className={s.recommendNotice}>{activeRecommendation?.notice ?? activeRecommendation?.summary ?? "현재 조건으로 확인한 경로예요."}</p>{recommendExpanded && <div className={s.recommendLinks}>{picks.map(choice => { const card = evaluation.cards.find(c => cardKey(c) === cardKey(choice)); if (!card) return null; const hidden = (eligibilityTab !== "all" && eligibilityTab !== card.eligibility) || (filter.category !== "all" && filter.category !== card.category); const stage = choice.stageId === "current" ? "current" : stageLabel(choice.stageId).includes("수료") ? "course" : stageLabel(choice.stageId).includes("취업") ? "job" : "other"; const dueDate = card.personalWindow?.end ?? card.official.end; const dated = card.deadlineKind !== "closed" && card.deadlineKind !== "rolling" && card.deadlineKind !== "unknown" && !!dueDate; const soon = dated && card.daysLeft !== null && card.daysLeft <= 7; const due = card.deadlineKind === "closed" ? "접수 마감" : dated ? `마감 ${dateLabel(dueDate, evaluation.today)}` : card.deadlineKind === "unknown" ? "공고 마감 확인 필요" : "기한 미정"; const filled = "filled" in choice && choice.filled === true; const sub = filled ? "조건 기준으로 채움" : choice.stageId === "current" ? `${CATEGORIES[card.category].label}` : `${stageLabel(choice.stageId)} 시점에 신청`; const state = choice.confirmation ? "check" : card.conflicts.length ? "conflict" : "ok"; return <button key={cardKey(choice)} className={s.recommendLink} onClick={() => { if (hidden) { setDetail(choice); announce("현재 탭이나 분야 필터에서 숨김 상태예요. 상세에서 확인하거나 분류·분야를 바꿔 주세요."); } else locate(choice); }}><span className={s.recommendRow}><span className={`${s.stageBadge} ${s[`stage_${stage}`]}`}>{stage === "current" ? "현재 신청" : stageLabel(choice.stageId)}</span><span className={`${s.recommendDue} ${soon ? s.recommendDueSoon : ""}`}>{due}</span></span><span className={s.recommendName}>{card.title}</span><span className={s.recommendFoot}><span>• {sub}</span><span className={`${s.stateBadge} ${s[`state_${state}`]}`}>{state === "check" ? "확인 필요" : state === "conflict" ? "별도 계획에서 가능" : "신청 가능"}</span></span>{choice.confirmation && <small className={s.recommendConfirm}>{choice.confirmation}</small>}</button>; })}{!picks.length && <p className={s.recommendEmpty}>현재 확인된 조건으로 추천할 수 있는 정책이 없어요. 확인 필요 정책은 직접 살펴보고 담을 수 있어요.</p>}</div>}</section>}
    <div className={s.categoryFilters} role="tablist" aria-label="수혜 가능성 분류">{ELIGIBILITY_TABS.map((item, index) => <button key={item.id} id={`eligibility-tab-${item.id}`} role="tab" aria-selected={eligibilityTab === item.id} aria-controls="eligibility-policy-board" tabIndex={eligibilityTab === item.id ? 0 : -1} className={`${s.filter} ${eligibilityTab === item.id ? s.filterActive : ""}`} onKeyDown={event => { if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return; event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? ELIGIBILITY_TABS.length - 1 : (index + (event.key === "ArrowRight" ? 1 : ELIGIBILITY_TABS.length - 1)) % ELIGIBILITY_TABS.length; setEligibilityTab(ELIGIBILITY_TABS[next].id); event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus(); }} onClick={() => setEligibilityTab(item.id)}>{item.label} <span aria-label={`${eligibilityCounts[item.id]}개`}>{eligibilityCounts[item.id]}</span></button>)}</div><p className={s.emptyHint}>이후 열에는 새로 신청할 수 있는 후보와 해당 시점에 담은 정책이 표시돼요. 탭 개수는 검색·분야 필터를 적용한 보드 기준이에요.</p>

// 원문 L582
    <p className={s.notice}>기준일 {fullDate(evaluation.today)} · 공고 데이터 기준 {evaluation.asOf} · 현재 공고와 입력한 예정일을 기준으로 계산한 결과입니다. 신청 전 공식 공고를 확인해 주세요.</p>

// 원문 L587–590
      const profile = draft.profileSnapshot;
      void mutate({ mutedKeys: draft.input.mutedKeys.filter(key => key !== "participation") }, {
        ...profile, benefits: applyAnswer(profile.benefits ?? [], question, answer),
      });
