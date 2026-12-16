// 원문 L199–200
      setAiPicks({});
      setOnlyAi(false);

// 원문 L247–249
    const demoChanged = findRegisteredPersona(sess.profile) && !findRegisteredPersona(nextSess.profile);
    const aiNote = demoChanged ? "\n등록된 시연 인물의 기본 조건을 변경했어요. 새 조건은 로드맵에서 확인할 수 있어요. AI 정리는 등록 조건에서 쓸 수 있어요." : "";
    askNext(nextSess, nextAsked, body, `로드맵을 다시 계산했어요. ${countLine(body.roadmap)}${aiNote}`);

// 원문 L265–266
    if (!sess || !findRegisteredPersona(sess.profile)) return;
    const id = seq.current;

// 원문 L271
      if (id !== seq.current) return;

// 원문 L274–278
      else if (body.timedOut) {
        setAiPicks({});
        setOnlyAi(false);
        push({ role: "ai", text: "AI 계획 정리 제한 시간을 넘겼어요. 기본 로드맵을 계속 볼 수 있어요." });
      }

// 원문 L282–283
        const picks = groupPlanPicks(stations);
        const rank = Object.keys(picks).length;

// 원문 L285
        setOnlyAi(rank > 0);

// 원문 L291
      if (id === seq.current) push({ role: "ai", text: "AI 계획 정리에 실패했어요." });

// 원문 L327–328
    seq.current++;
    setBusy(false);

// 원문 L333–334
    setAiPicks({});
    setOnlyAi(false);

// 원문 L418
            aiPlan={findRegisteredPersona(sess.profile) ? { busy: planBusy, onRun: () => void runPlanAgent() } : undefined}
