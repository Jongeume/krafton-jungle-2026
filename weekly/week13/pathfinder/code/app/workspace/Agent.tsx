// 원문 L11
function AiQuestionCard({ text, target, onAnswer, onSkip, onLater, onShowRecommendation, busy, number }: { text: string; target: CounselTarget; onAnswer: (value: string) => void; onSkip: () => void; onLater?: () => void; onShowRecommendation?: () => void; busy: boolean; number?: number }) {

// 원문 L16
    <p className={s.questionHint}>{number ? `추천 질문 ${number}` : "AI 질문"} · 답하면 바로 다시 판정해요</p>

// 원문 L24–26
    {number && onLater && <button type="button" className={s.textButton} onClick={onLater}>나중에 답할게요</button>}
    <button type="button" className={s.textButton} onClick={onSkip}>{number ? "추천 질문 그만하기" : "나중에 답할게요"}</button>
    {!number && onShowRecommendation && <button type="button" className={s.textButton} onClick={onShowRecommendation}>지금 추천 보기</button>}

// 원문 L72–75
export function Agent({ messages, onSend, onClose, busy, questions, onAnswer, recommendation, recommendationAt, cards, planLoading, loadingAction = "recommend", today, aiQuestion, onAiAnswer, onAiSkip, onAiLater, onShowRecommendation, consentNeeded, onConsent, consentOn, onConsentOff }: {
  messages: Message[]; onSend: (text: string) => void; onClose: () => void; busy: boolean;
  aiQuestion?: { text?: string; target: CounselTarget; preparedAnswers?: ReadonlySet<string> } | null; onAiAnswer?: (value: string) => void; onAiSkip?: () => void; onAiLater?: () => void;
  onShowRecommendation?: () => void;

// 원문 L78
  questions?: BenefitQuestion[]; onAnswer: AnswerHandler; today?: string;

// 원문 L86–88
  const [slow, setSlow] = useState(false);
  // 30초가 넘으면 오래 걸린다고 알린다.
  useEffect(() => { setSlow(false); if (!planLoading) return; const t = setTimeout(() => setSlow(true), 30_000); return () => clearTimeout(t); }, [planLoading]);

// 원문 L97
    {recommendation.picks.map(pick => <div key={pick.offeringId}>

// 원문 L99–100
      {pick.confirmation && <p>확인 필요 · {pick.confirmation}</p>}
      {pick.filled && <p>조건 기준으로 채움</p>}

// 원문 L121
        {aiQuestion?.text && <AiQuestionCard key={aiQuestion.text} text={aiQuestion.text} target={aiQuestion.target} busy={busy} number={aiQuestion.preparedAnswers ? aiQuestion.preparedAnswers.size + 1 : undefined} onAnswer={v => onAiAnswer?.(v)} onSkip={() => onAiSkip?.()} onLater={onAiLater} onShowRecommendation={onShowRecommendation} />}

// 원문 L128
        {planLoading && <p role="status">{loadingAction === "recommend" ? "길잡이가 경로를 고르고 있어요…" : "길잡이가 답을 정리하고 있어요…"}{slow && loadingAction === "recommend" && " 전체 정책을 살펴보는 중이라 조금 걸려요(최대 3분)."}</p>}
