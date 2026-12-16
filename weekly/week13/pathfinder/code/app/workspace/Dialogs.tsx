// 원문 L39–56
/** 정책별 AI 공고 확인 상태(/api/verify 응답) */
export type VerifyState = { status: "loading" | "done" | "error"; result?: VerifyResult; source?: string; error?: string };

const MISMATCH: Record<string, string> = { recruitment_status: "모집 상태가 다름", region_scope: "시행 지역이 다름", reference_date_wording: "기준 시점 문구가 다름", different_program: "링크가 다른 사업을 가리킴", notice_only_condition: "공고에만 있는 조건" };
const VERDICT: Record<string, string> = { matching_notice: "맞는 공고", site_home: "사이트 첫 화면", different_program: "다른 사업", error: "접속 오류" };
const isHttp = (url: string | null | undefined): url is string => !!url && url.startsWith("http");

/** AI 공고 확인 결과: 판정 · 근거 인용 · 출처 · 확인한 링크 (사람 미확인) */
function VerifyView({ r, source }: { r: VerifyResult; source?: string }) {
  return <div className={s.evidence}>
    <strong>AI 대조 결과</strong>{source === "saved" && <span className={s.hint}> · 저장된 실행</span>}
    {r.outcome === "verified_against_notice" ? <p>판정: 공식 공고와 대조함{isHttp(r.noticeUrl) && <> · <a href={r.noticeUrl} target="_blank" rel="noopener noreferrer">근거 공고 열기</a></>}</p> : <><p><b>공고 페이지를 찾지 못했어요</b></p>{[...r.trail].reverse().find(t => t.action === "stop")?.reason && <p>{[...r.trail].reverse().find(t => t.action === "stop")?.reason}</p>}{[...r.trail].reverse().find(t => t.action === "open" && isHttp(t.target)) && <p><a href={[...r.trail].reverse().find(t => t.action === "open" && isHttp(t.target))?.target} target="_blank" rel="noopener noreferrer">공고 링크 열기</a></p>}<p>이 정책은 확인 필요로 둬요.</p></>}
    {r.findings.map((f, i) => <blockquote key={i}>{f.quote}</blockquote>)}
    {r.mismatches.map((m, i) => <div key={i}><b>{MISMATCH[m.kind] ?? m.kind}</b><blockquote>{m.quote}</blockquote>{m.kind === "different_program" && isHttp(m.noticeUrl) && <a href={m.noticeUrl} target="_blank" rel="noopener noreferrer">다른 사업 공고 원문</a>}</div>)}
    <details><summary>확인한 링크와 에이전트가 한 일 ({r.trail.length}단계)</summary><ol>{r.trail.map(t => <li key={t.step}>{t.action === "open" ? "페이지 열기" : t.action === "judge" ? `판단: ${VERDICT[t.judgement?.verdict ?? ""] ?? ""}` : t.action === "search" ? "검색" : t.action === "finish" ? "종료" : t.action === "reject" ? "거부됨" : "중단"} <span className={s.hint}>{t.target.slice(0, 80)}{t.reason && ` · ${t.reason.slice(0, 80)}`}</span></li>)}</ol></details>
    <p className={s.hint}>AI가 만든 결과예요. 판정(신청 가능 여부)은 바꾸지 않았어요.</p>
  </div>;
}

// 원문 L58–59
export function DetailDialog({ card, today, stageLabel, busy, readOnly, verify, mark, onVerify, onConfirm, onClose, onChoose }: { card: Card; today: string; stageLabel: string; busy: boolean; readOnly: boolean; verify?: VerifyState; mark?: VerifyMark; onVerify?: () => void; onConfirm?: () => void; onClose: () => void; onChoose: (c: Card) => void }) {
  const shownLabel = labelWithMark(card.verifyLabel, mark);

// 원문 L62
  return <Modal title={card.title} onClose={onClose}><span className={s.demoBadge}>{CATEGORIES[card.category].label}</span><span className={s.emptyHint}>{card.roundLabel}</span><section className={s.detailSection}><h3>지원 내용</h3><p>{card.support || card.summary || "공식 공고에서 지원 내용을 확인해 주세요."}</p></section><dl className={s.facts}><dt>해당 시점</dt><dd>{stageLabel}</dd><dt>공식 접수 시작</dt><dd>{card.official.start ? fullDate(card.official.start) : "공고 확인 필요"}</dd><dt>공식 마감</dt><dd>{card.official.end ? `${fullDate(card.official.end)} ${card.official.closeAt ? `${card.official.closeAt} (한국 시간)` : "당일 포함"}` : card.official.kind === "rolling" ? "상시 모집" : card.official.kind === "budget" ? "예산 소진 시" : "공고 확인 필요"}</dd><dt>이 열의 신청 시작</dt><dd>{card.stageWindow ? fullDate(card.stageWindow.start) : "현재 일정으로 신청 불가"}</dd><dt>이어지는 내 기한</dt><dd>{deadlineText(card, today)}</dd><dt>담은 시점</dt><dd>{card.selectedStageId === card.stageId ? "이 시점에 담음" : card.selectedStageId ? "다른 시점에 담음" : "아직 담지 않음"}</dd></dl><section className={s.detailSection}><h3>수혜 분류와 판정 시점</h3><p><strong>{eligibilityLabel}</strong> · {card.eligibilityReason}</p><p>판정 기준일 {today} · {stageLabel}</p><p>{overlapStatus}</p></section><section className={s.detailSection}><h3>내 신청 가능한 구간</h3>{card.applicationWindows.length ? card.applicationWindows.map((w, i) => <p key={i}>{fullDate(w.start)} ~ {w.end ? fullDate(w.end) : "기한 미정"}</p>) : <p>현재 일정에서 확인된 신청 구간이 없어요.</p>}</section><section className={s.detailSection}><h3>판정 이유와 확인할 항목</h3>{card.reasons.length ? card.reasons.map((r, i) => <p key={`${r.code}-${i}`}>{r.message}</p>) : <p>확인된 조건과 이 계획의 예정일을 기준으로 계산했어요.</p>}</section><section className={s.detailSection}><h3>공식 근거와 검토 상태</h3>{shownLabel && <span className={s.demoBadge}>{shownLabel}</span>}{card.verifyLabel === "미검증(API)" && onVerify && (mark?.state === "human" ? <button className={s.primaryButton} disabled>✓ 확인했어요</button> : (verify?.status === "done" && verify.result?.outcome !== "notice_not_found") || (mark?.state === "ai" && verify?.result?.outcome !== "notice_not_found") ? <button className={s.primaryButton} onClick={onConfirm}>확인했어요</button> : <button className={s.outlineButton} disabled={verify?.status === "loading"} onClick={onVerify}>{verify?.status === "error" || verify?.result?.outcome === "notice_not_found" ? "AI로 공고 다시 확인" : "AI로 공고 확인"}</button>)}{mark?.state === "ai" && !verify?.result && <p className={s.emptyHint}>이전에 AI로 대조했어요. 공고 링크를 직접 열어 확인한 뒤 ‘확인했어요’를 눌러 주세요.</p>}{verify?.status === "loading" && <p className={s.emptyHint} role="status">공고를 확인하는 중이에요(최대 몇 분)</p>}{verify?.status === "error" && <p className={s.error} role="alert">{verify.error}</p>}{verify?.status === "done" && verify.result && <VerifyView r={verify.result} source={verify.source} />}{card.evidence.length ? card.evidence.map(e => <div className={s.evidence} key={e.evidenceId}><strong>{e.title}</strong><blockquote>{e.quote}</blockquote><p>{e.reviewed ? "근거 확인됨" : "공고 확인 필요"} · 확인 {e.reviewedAt}</p>{e.overlapReview && <p>{e.overlapReview.source === "agent" ? `조항 근거 검토 · ${e.overlapReview.model ?? "배치 에이전트"} · ${e.overlapReview.verdict ?? "결과 없음"}` : "조사 자료로 구조화된 규칙"} · 사용자 판정 {e.overlapReview.judgement === "blocked" ? "금지 규칙" : "추가 확인 필요"}{e.overlapReview.reason ? ` · ${e.overlapReview.reason}` : ""}</p>}{e.url && /^https?:\/\//.test(e.url) && <a href={e.url} target="_blank" rel="noopener noreferrer">공식 원문 열기</a>}</div>) : <p>검토된 근거가 아직 없어요. 신청 전 기관에 대상 조건과 기준일을 확인해 주세요.</p>}<p>{card.org} · 공고 데이터 기준 {card.dataVersion}</p></section><div className={s.dialogActions}><button className={s.outlineButton} onClick={onClose}>닫기</button>{!readOnly && <button className={s.primaryButton} disabled={busy || (card.availability === "blocked" && !card.canReplace && card.selectedStageId !== card.stageId)} onClick={() => onChoose(card)}>{actionText(card)}</button>}</div></Modal>;

// 원문 L140–143
const statusOptions = [["unknown", "모름 · 나중에 확인"], ["training", "교육·훈련 수강 중"], ["unemployed", "미취업·구직 중"], ["employed", "재직 중"], ["business", "사업자등록 있음"]] as const;
// 외부 AI 사용 안내 : 시연 인물은 AI 경로 추천에 요약이 가고, 그 밖에는 AI 상담에 동의한 경우에만 간다
const privacyNotice = (demo: boolean) => demo
  ? "시연 인물로 AI 경로 추천을 쓰면 나이대·지역·학력·일정 요약과 판정 결과만 외부 AI로 가요. 수혜 입력은 판정에만 써요."

// 원문 L156
  const [benefits, setBenefits] = useState<Benefit[]>(initial?.benefits ?? []);

// 원문 L170–173
    {policyOptions && <><label>현재 수혜 중인 정책 (여러 개 선택 가능)<select multiple value={participation} onChange={e => { setParticipation(Array.from(e.target.selectedOptions, option => option.value)); setParticipationKnown(true); }}>{policyOptions.map(p => <option key={p.policyId} value={p.policyId}>{p.title}</option>)}</select></label><label className={s.checkboxLabel}><input type="checkbox" checked={participationKnown} onChange={e => setParticipationKnown(e.target.checked)} />현재 수혜 내역을 확인했어요 (없음 포함)</label></>}
    <BenefitFields benefits={benefits} onChange={setBenefits} />
    <p className={s.emptyHint}>모르는 조건은 확인 필요로 남겨요. {privacyNotice(initial?.source === "demo_persona")}</p>
    <div className={`${s.inlineActions} ${s.spread}`}>{onBack ? <button type="button" className={s.textButton} onClick={onBack}>이전</button> : <span />}<button className={s.primaryButton}>{submitLabel}</button></div>
