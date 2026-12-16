export function recommendationUpdate(action: "message" | "recommend" | "followup", kind: "plan" | "fallback", showing: boolean, continuingRecommendation = false): { set: boolean; open: boolean } {
  if (action === "recommend" || (action === "followup" && continuingRecommendation)) return { set: true, open: true };
