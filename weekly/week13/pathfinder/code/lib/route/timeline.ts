// 원문 L72
export function stateOf(r: JudgedPolicy): CellState {

// 원문 L125
export type StationObserver = (date: string, policies: ReadonlyMap<string, JudgedPolicy>) => void;

// 원문 L127
export function buildTimeline(profile: Profile, now: Date, plan: TimelinePlan, onStation?: StationObserver): Timeline {

// 원문 L148–154
    for (const { notice } of v.rounds ?? []) {
      if (notice.applyStart) points.add(notice.applyStart);
      if (notice.applyEnd) {
        points.add(notice.applyEnd);
        points.add(addDays(notice.applyEnd, 1));
      }
    }

// 원문 L163–165
    const policies = new Map(judgeAll(p, at(ymd), opts).map((r) => [r.policy.id, r] as const));
    if (onStation && (ymd === today || events.some((e) => e.date === ymd))) onStation(ymd, policies);
    return policies;
