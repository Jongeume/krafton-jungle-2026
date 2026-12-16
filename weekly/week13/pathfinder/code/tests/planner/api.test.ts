// 원문 L3–8
import { PERSONA_A } from "@/lib/judge/personas";
import { DEMO_EVENTS, PERSONA_DEMO_EVENTS } from "@/lib/planner/fixtures";
const now = new Date("2026-11-22T12:00:00+09:00");
const plannerV2 = { revision: 7, events: PERSONA_DEMO_EVENTS, choices: [], mutedKeys: [], preferredCategory: "all", demoId: "pathfinder-demo-2026" };
test("demo entry uses real data with the registered persona", () => {
  const out = handleJudge({ profile: { ...PERSONA_A, events: [] }, plannerV2 }, now);

// 원문 L10–14
  expect(out.body).toHaveProperty("plannerV2.today", "2026-11-22");
  expect(out.body).toHaveProperty("plannerV2.demo", true);
  const evaluation = "plannerV2" in out.body ? out.body.plannerV2 : undefined;
  expect(evaluation?.cards.some(c => c.offeringId.startsWith("demo-"))).toBe(false);
});

// 원문 L16
  const out = handleJudge({ profile: PERSONA_A, plannerV2: { ...plannerV2, events: [{ ...DEMO_EVENTS[0], date: "2027-02-30" }] } }, now);
