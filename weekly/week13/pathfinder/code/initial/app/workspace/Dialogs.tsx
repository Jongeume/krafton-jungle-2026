// 원문 L51–104
const benefitStatuses = {
  receiving: "받는 중", ended: "끝남", selected: "선정됨", applied: "신청함", eligible_unpaid: "자격만 있음",
};

function BenefitFields({ benefits, onChange }: { benefits: Benefit[]; onChange: (rows: Benefit[]) => void }) {
  const [sources, setSources] = useState<{ policyId: string; name: string; asksAmount?: boolean }[]>([]);
  const month = toKstDate(new Date()).slice(0, 7);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/overlap/sources", { signal: controller.signal });
        if (!response.ok) throw new Error();
        const body = await response.json();
        if (!controller.signal.aborted) setSources(body.sources);
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }
    void load();
    return () => controller.abort();
  }, []);
  function update(index: number, row: Benefit) {
    onChange(benefits.map((current, i) => i === index ? row : current));
  }
  return <fieldset><legend>지금 받고 있거나 받았던 정책</legend>
    {benefits.map((row, i) => <fieldset key={row.policyId}>
      <legend>{sources.find(source => source.policyId === row.policyId)?.name ?? row.policyId}</legend>
      <label>수혜 상태<select value={row.status ?? ""} onChange={e => {
        update(i, { ...row, status: e.target.value as keyof typeof benefitStatuses, lastPaymentDate: undefined, ...(e.target.value === "receiving" ? {} : { monthlyPayment: undefined }) });
      }}>
        {!(row.status && row.status in benefitStatuses) && <option value={row.status ?? ""}>기존 상태 유지</option>}
        {Object.entries(benefitStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      {row.status === "receiving" && sources.find(source => source.policyId === row.policyId)?.asksAmount && <label>이번 달 받은 금액(원)
        <input type="number" inputMode="numeric" min={0} step={1} value={row.monthlyPayment?.month === month ? row.monthlyPayment.amountWon : ""}
          onChange={e => {
            const amountWon = Number(e.target.value);
            if (e.target.value === "") update(i, { ...row, monthlyPayment: undefined });
            else if (Number.isInteger(amountWon) && amountWon >= 0) update(i, { ...row, monthlyPayment: { month, amountWon } });
          }} /></label>}
      {row.status === "ended" && <label>마지막 지급일<input type="date" value={row.lastPaymentDate ?? ""}
        onChange={e => update(i, { ...row, lastPaymentDate: e.target.value || undefined })} /></label>}
      <button type="button" onClick={() => onChange(benefits.filter((_, index) => index !== i))}>삭제</button>
    </fieldset>)}
    <label>정책 추가<select value="" onChange={e => onChange([...benefits, { policyId: e.target.value, status: "receiving" }])}>
      <option value="" disabled>정책 선택</option>
      {sources.filter(source => !benefits.some(row => row.policyId === source.policyId))
        .map(source => <option key={source.policyId} value={source.policyId}>{source.name}</option>)}
    </select></label>
    {error && <p role="alert">정책 목록을 불러오지 못했어요.</p>}
  </fieldset>;
}

// 원문 L114
  return <form className={s.form} onSubmit={e => { e.preventDefault(); onSave({ ...(initial ?? {}), birthYm, sigungu, school, currentStatus: status === "training" ? ["in_training", "unemployed"] : status === "employed" ? ["employed", "health_insured_employee"] : status === "business" ? ["business_registered"] : status === "unemployed" ? ["unemployed"] : [], interest: initial?.interest ?? "job", participating: policyOptions && participationKnown ? participation : [], benefits, events: initial?.events ?? [], source: initial?.source ?? "user" }, [...(status === "unknown" ? ["status"] : []), ...(policyOptions && !participationKnown ? ["participation"] : [])]); }}><label>출생연월<input type="month" value={birthYm} max={new Date().toISOString().slice(0, 7)} required onChange={e => setBirth(e.target.value)} /></label><label>현재 시·군·구<select value={sigungu} onChange={e => setRegion(e.target.value)} required><option value="">거주지 선택</option>{regionOptions().map(r => <option key={r.code} value={r.code}>{r.label}</option>)}</select></label><label>최종 학력<select value={school} onChange={e => setSchool(e.target.value)} required><option value="">학력 선택</option><option value="0049003">고등학교 졸업</option><option value="0049005">대학 재학</option><option value="0049007">대학교 졸업</option><option value="0049008">대학원 재학·졸업</option><option value="0049010">기타</option></select></label><label>현재 상태<select value={status} onChange={e => setStatus(e.target.value)}><option value="unknown">모름 · 나중에 확인</option><option value="training">교육·훈련 수강 중</option><option value="unemployed">미취업·구직 중</option><option value="employed">재직 중</option><option value="business">사업자등록 있음</option></select></label>{policyOptions && <><label>현재 수혜 중인 정책 (여러 개 선택 가능)<select multiple value={participation} onChange={e => { setParticipation(Array.from(e.target.selectedOptions, option => option.value)); setParticipationKnown(true); }}>{policyOptions.map(p => <option key={p.policyId} value={p.policyId}>{p.title}</option>)}</select></label><label className={s.checkboxLabel}><input type="checkbox" checked={participationKnown} onChange={e => setParticipationKnown(e.target.checked)} />현재 수혜 내역을 확인했어요 (없음 포함)</label></>}<BenefitFields benefits={benefits} onChange={setBenefits} /><p className={s.emptyHint}>모르는 조건은 확인 필요로 남겨요. 입력 정보는 외부 AI로 보내지 않아요.</p><button className={s.primaryButton}>{submitLabel}</button></form>;
