// 원문 L651
          {item.verifyLabel !== "미검증(API)" && <span className={item.verifyLabel === "근거 확인됨" || item.verifyLabel === "공고 항목 확인됨" ? styles.verifiedTag : styles.badge}>{item.verifyLabel}</span>}

// 원문 L672–674
            {item.link && <a href={item.link} target="_blank" rel="noreferrer">{item.verifyLabel === "다음 회차 공고 전" ? "지난 회차 공고 링크" : "공고 링크"}</a>}
            {(!item.verified || item.verifyLabel === "이번 공고 기준 확인 중") && (!verify || verify.status === "error") && (
              <button className={styles.ghost} onClick={onVerify}>{verify?.status === "error" ? "공고 확인 다시 시도" : "에이전트에게 공식 공고 확인 요청"}</button>

// 원문 L701
            <li key={k}><blockquote>{f.quote}</blockquote></li>

// 원문 L708–714
            <li key={k}>
              <b>{MISMATCH[m.kind]}</b>
              <blockquote>{m.quote}</blockquote>
              {m.kind === "different_program" && m.noticeUrl && (
                <a href={m.noticeUrl} target="_blank" rel="noreferrer">다른 사업 공고 원문</a>
              )}
            </li>
