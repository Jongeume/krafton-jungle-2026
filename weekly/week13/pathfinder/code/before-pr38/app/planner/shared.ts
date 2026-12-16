// 원문 L35
export const DEMO = PERSONA_A;

// 원문 L75
export type AiPick = { rank: number; reasons: { station: string; why: string }[] };

// 원문 L78–88
export function groupPlanPicks(stations: { label: string; items: { policyId: string; why: string }[] }[]): AiPicks {
  const picks: AiPicks = {};
  let rank = 0;
  for (const station of stations) {
    for (const item of station.items) {
      const pick = picks[item.policyId] ??= { rank: ++rank, reasons: [] };
      pick.reasons.push({ station: station.label, why: item.why });
    }
  }
  return picks;
}
