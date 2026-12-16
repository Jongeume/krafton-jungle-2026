// 원문 L25
const personaProfile: Profile = { ...PERSONA_A, events: [] };

// 원문 L44
  const [recommendation, setRecommendation] = useState<AiRecommendation | null>(null);

// 원문 L126
    return () => { alive = false; planSeq.current++; window.removeEventListener("popstate", popRoute); window.removeEventListener("storage", storageListener); document.removeEventListener("visibilitychange", visibility); if (toastTimer.current) clearTimeout(toastTimer.current); };

// 원문 L155
    const input: PlannerInput = { revision: 0, events: demo ? structuredClone(PERSONA_DEMO_EVENTS) : [], choices: [], mutedKeys: [...new Set([...mutedKeys, ...(profile.currentStatus.length ? [] : ["status"])])], preferredCategory: "all", ...(demo ? { demoId: "pathfinder-demo-2026" as const } : {}) };

// 원문 L226–246
    if (command.type === "recommend") {
      if (readOnly) {
        say("이 계획의 추천 경로를 보려면 ‘복사해 편집’을 눌러 주세요.");
        return;
      }
      if (!draft) return;
      navigate("select");
      toggleRecommendation(true);
      const id = ++planSeq.current;
      setPlanLoading(true);
      void requestAiRecommendation({
        profile: draft.profileSnapshot, events: draft.input.events ?? [], evaluation: draft.evaluation,
        seq: id, currentSeq: () => planSeq.current,
      }).then(result => {
        if (result && id === planSeq.current) {
          setRecommendation(result);
          setPlanLoading(false);
        }
      });
      return;
    }

// 원문 L285
  function renderCard(card: Card, surface = "board") { return <PolicyCard key={cardKey(card)} card={card} today={evaluation!.today} recommended={recommend && picks.some(c => cardKey(c) === cardKey(card))} onDetail={setDetail} onChoose={c => void choose(c)} disabled={busy || readOnly} surface={surface} />; }

// 원문 L310
    {recommend && <section ref={recommendRef} className={s.recommendSummary} aria-label={recommendationLabel + " 경로"}><div className={s.sectionHeader}><button className={s.textButton} aria-expanded={recommendExpanded} onClick={() => setRecommendExpanded(v => !v)}><strong>{recommendationLabel} · {picks.length}개</strong> {recommendExpanded ? "접기" : "경로 보기"}</button><button className={s.primaryButton} disabled={busy || !picks.length} onClick={() => void previewSave(true)}>새 계획으로 저장</button></div><p className={s.emptyHint}>{activeRecommendation?.notice ?? activeRecommendation?.summary ?? "현재 조건으로 확인한 경로예요."}</p>{recommendExpanded && <div className={s.recommendLinks}>{picks.map(choice => { const card = evaluation.cards.find(c => cardKey(c) === cardKey(choice)); if (!card) return null; const hidden = filter.unavailable || (filter.category !== "all" && filter.category !== card.category); return <button key={cardKey(choice)} className={s.recommendLink} onClick={() => { if (hidden) { setDetail(choice); announce("현재 필터에서 숨김 상태예요. 상세에서 확인하거나 전체 분야로 바꿔 주세요."); } else locate(choice); }}>{card.title}<small>{stageLabel(choice.stageId)} · {hidden ? "현재 필터에서 숨김" : card.conflicts.length ? "별도 계획에서 가능" : deadlineText(card, evaluation.today)}</small></button>; })}{!picks.length && <p>현재 확인된 조건으로 추천할 수 있는 정책이 없어요. 확인 필요 정책은 직접 살펴보고 담을 수 있어요.</p>}</div>}</section>}
