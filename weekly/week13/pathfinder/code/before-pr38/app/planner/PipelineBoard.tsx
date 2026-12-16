// 원문 L46
            <span className={c.verifyLabel === "근거 확인됨" || c.verifyLabel === "공고 항목 확인됨" ? s.verifyOn : s.verifyOff}>{c.verifyLabel}</span>

// 원문 L48
          {pick?.reasons.map((reason, index) => <span key={index} className={s.cardWhy}>{reason.station} · {reason.why}</span>)}
