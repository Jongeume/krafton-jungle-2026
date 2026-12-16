// 원문 L265–266
            <span className={s.aiChip} title={pick.reasons.map((reason) => `${reason.station} · ${reason.why}`).join("\n")}>
              AI 추천 {CIRCLED[pick.rank - 1] ?? pick.rank} · {pick.reasons.map((reason) => reason.station).join(" / ")}

// 원문 L272
          <span className={r.verifyLabel === "근거 확인됨" || r.verifyLabel === "공고 항목 확인됨" ? s.verifyOn : s.verifyOff}>{r.verifyLabel}</span>
