// 원문 L11–18
export type RecommendationChoice = Choice & { confirmation?: string };
export type RecommendationPick = RecommendationChoice & { why: string[]; filled?: boolean };
export type AiRecommendation = {
  source: "ai" | "rule";
  summary: string;
  picks: RecommendationPick[];
  notice: string | null;
};

// 원문 L29
  verifyLabel?: string | null; regions?: string[]; restrictions: Restriction[]; reviewed: boolean; dataVersion: string;

// 원문 L34
  verifyLabel: string | null;

// 원문 L44–47
export type AnswerKind = "receiving" | "selected" | "ended_date" | "monthly_amount";
export type BenefitQuestion = {
  policyId: string; sourcePolicyId: string; sourceName: string;
  ruleId: string; question: string; answerKind: AnswerKind;

// 원문 L51
export type Evaluation = { questions: BenefitQuestion[]; revision: number; today: string; asOf: string; evaluatedAt: string; dataVersion: string; demo: boolean; stages: Stage[]; cards: Card[]; choiceWarnings: ChoiceWarning[]; recommendations: RecommendationChoice[] };

// 원문 L53
export type SavedPlan = { planId: string; schemaVersion: 2; name: string; createdAt: string; source: "manual" | "recommendation" | "example"; recommendationSource?: AiRecommendation["source"]; profileSnapshot: Profile; input: PlannerInput; savedEvaluation: Evaluation };
