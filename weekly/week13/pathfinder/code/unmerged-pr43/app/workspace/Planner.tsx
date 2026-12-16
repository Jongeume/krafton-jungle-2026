// 원문 L135–144
  const [hiddenPolicies, setHiddenPolicies] = useState<HiddenPolicies>({}), [hiddenDialog, setHiddenDialog] = useState(false);
  useEffect(() => { setHiddenPolicies(readHiddenPolicies()); }, []);
  // 정책을 이 브라우저의 숨김 목록에 넣는다
  function hidePolicy(id: string, title: string, reason: string) {
    setHiddenPolicies(prev => { const next = { ...prev, [id]: { title, reason, at: new Date().toISOString() } }; writeHiddenPolicies(next); return next; });
  }
  // 숨긴 정책을 다시 보이게 한다
  function unhidePolicy(id: string) {
    setHiddenPolicies(prev => { const next = { ...prev }; delete next[id]; writeHiddenPolicies(next); return next; });
  }

// 원문 L154–161
      // 공고 링크가 404/410 이면 이 브라우저의 숨김 목록에 넣고 상세를 닫는다
      if (isNoticeGone(body.result)) {
        const title = (draftRef.current?.evaluation.cards ?? []).find(c => c.policyId === id)?.title ?? id;
        hidePolicy(id, title, "공고 링크가 없어졌어요(404)");
        setDetail(null);
        announce(`공고 링크가 없어져 ‘${title}’을 보드에서 숨겼어요`);
        return;
      }

// 원문 L536–540
  // 추천 항목(offeringId)의 policyId 를 카드에서 찾는다
  const policyOfOffering = (c: { offeringId: string }) => evaluation?.cards.find(card => card.offeringId === c.offeringId)?.policyId;
  const hiddenCount = Object.keys(hiddenPolicies).length;
  // 숨긴 정책을 뺀 추천(화면용)
  const activeRecommendation = useMemo(() => readOnly || !recommendation ? null : { ...recommendation, picks: withoutHidden(recommendation.picks, hiddenPolicies, policyOfOffering) }, [readOnly, recommendation, hiddenPolicies]);

// 원문 L543
  const picks = activeRecommendation?.picks ?? withoutHidden(evaluation?.recommendations ?? [], hiddenPolicies, policyOfOffering);

// 원문 L547
  const boardCards = evaluation ? withoutHidden(selectBoardCards(evaluation.stages, evaluation.cards), hiddenPolicies, c => c.policyId) : [];

// 원문 L577
    {hiddenDialog && <Modal title="숨긴 정책" onClose={() => setHiddenDialog(false)}><p className={s.emptyHint}>공고 링크가 없어져 이 브라우저에서만 숨긴 정책이에요.</p>{hiddenCount === 0 && <p className={s.emptyState}>숨긴 정책이 없어요.</p>}<ul className={s.saveItems}>{Object.entries(hiddenPolicies).map(([id, item]) => <li key={id}><strong>{item.title}</strong><small>{item.reason}</small><button className={s.outlineButton} onClick={() => unhidePolicy(id)}>다시 보이기</button></li>)}</ul><div className={s.dialogActions}><button className={s.outlineButton} onClick={() => setHiddenDialog(false)}>닫기</button></div></Modal>}

// 원문 L595
    <main className={s.workspace} aria-busy={busy}>{tab === "saved" ? <><header className={s.pageHeader}><div><p className={s.eyebrow}>관심 정책</p><h1>별표한 정책을 모아 봐요</h1></div></header><Saved stars={stars.filter(id => !hiddenPolicies[id])} evaluation={evaluation} onToggle={toggleStar} onDetail={setDetail} onChoose={c => void choose(c)} busy={busy || readOnly} /></> : tab === "account" ? <><header className={s.pageHeader}><div><p className={s.eyebrow}>계정</p><h1>내 정보와 저장 위치</h1></div></header><div className={s.accountGrid}><section className={s.panel}><h2>계정 상태</h2><p>{me?.mode === "account" ? `${me.displayName} · 저장 방식 · 내 계정${me.durable ? "" : " (시연용 서버)"}` : "게스트 · 저장 방식 · 이 브라우저"}</p><p>저장한 계획 {plans.length}개</p><p>{draft.input.demoId ? "예시 프로필" : "내 프로필"}</p></section><section className={s.panel}><h2>내 정보</h2><p>{regionLabel(draft.profileSnapshot.sigungu)} · {draft.profileSnapshot.birthYm}</p><button className={s.primaryButton} onClick={() => { window.location.hash = "onboarding"; }}>내 정보 수정</button>{me?.mode === "account" ? <button className={s.textButton} onClick={() => void logout()}>로그아웃</button> : <a href="/login">로그인</a>}</section>{me?.mode === "account" && <AccountNotifications />}</div></> : <><header className={s.pageHeader}><div><p className={s.eyebrow}>나의 다음을 준비하는 공간</p><h1>{route === "select" ? "정책 선택하기" : "내 정책 로드맵"}</h1><p className={s.subtitle}>{evaluation.demo && <span className={s.demoBadge}>시연 인물</span>}{route === "select" ? "내 일정에 맞는 정책을 살펴보고, 나만의 계획에 담아보세요." : "내가 고른 정책을 하나의 시간 위에서 확인해 보세요."}</p><p className={s.emptyHint}>기준일 {evaluation.today} · 공고 데이터 기준 {evaluation.asOf}</p></div><div className={s.inlineActions}></div></header>

// 원문 L602
    {route === "select" ? <><div className={s.toolbar}><label className={s.srOnly} htmlFor="policy-search">정책 검색</label><input ref={searchRef} id="policy-search" className={s.search} type="search" placeholder="정책 이름 검색  ( / )" value={query} onChange={e => setQuery(e.target.value)} /><div className={s.categoryFilters} role="group" aria-label="분야 필터">{(["all", ...Object.keys(CATEGORIES)] as (Category | "all")[]).map(cat => <button key={cat} className={`${s.filter} ${filter.category === cat ? s.filterActive : ""}`} aria-pressed={filter.category === cat} onClick={() => setFilter({ ...filter, category: cat })}>{cat === "all" ? "전체" : CATEGORIES[cat].label}</button>)}</div><div className={s.inlineActions}><button className={recommend ? s.primaryButton : s.outlineButton} aria-pressed={recommend} disabled={!!aiQuestion?.preparedAnswers} onClick={openAiRecommendation}>✦ {recommend ? "추천 경로 닫기" : "AI 추천 경로 보기"}</button>{hiddenCount > 0 && <button className={s.textButton} onClick={() => setHiddenDialog(true)}>숨긴 정책 {hiddenCount}개</button>}</div></div>
