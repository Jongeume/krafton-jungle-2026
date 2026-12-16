// 원문 L193
          <span className={row.verifyLabel === "근거 확인됨" || row.verifyLabel === "공고 항목 확인됨" ? s.verifyOn : s.verifyOff}>{row.verifyLabel}</span>

// 원문 L205
              AI 추천 {CIRCLED[pick.rank - 1] ?? pick.rank}

// 원문 L207
            {pick.reasons.map((reason, index) => <p key={index}>{reason.station} · {reason.why}</p>)}

// 원문 L254
              <dt>{row.verifyLabel === "다음 회차 공고 전" ? "지난 회차 조건별 근거(참고)" : "조건별 근거"}</dt>

// 원문 L264
                        {row.verifyLabel !== "다음 회차 공고 전" && <span>{OUTCOME[e.outcome]}</span>}

// 원문 L266
                      {e.confirmed && <blockquote>“{e.quote.text}”</blockquote>}

// 원문 L286
            {row.verifyLabel === "근거 확인 대기" ? "조건마다 사람이 근거를 다시 확인하는 중이에요." : row.verifyLabel === "미검증(API)" ? "온통청년 API 값으로 판정했어요." : row.verifyLabel}

// 원문 L291
                  {row.link.kind === "official" ? row.verifyLabel === "다음 회차 공고 전" ? "지난 회차 공식 출처 열기" : "공식 출처 열기" : "온통청년 등록 링크(미검증)"}
