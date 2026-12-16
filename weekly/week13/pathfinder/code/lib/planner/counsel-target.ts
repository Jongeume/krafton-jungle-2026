// 원문 L14–19
  | { kind: "preferred_category" }
  | { kind: "recent_history" }
  | { kind: "income_band" }
  | { kind: "marital" }
  | { kind: "tenure_months" }
  | { kind: "sme" };

// 원문 L39–43
  if (t.kind === "preferred_category") return [{ value: "all", label: "모든 분야" }, ...Object.entries(CATEGORIES).map(([value, category]) => ({ value, label: category.label }))];
  if (t.kind === "income_band") return INCOME_BAND_NAMES.map(value => ({ value, label: value === "unknown" ? "잘 모르겠어요" : INCOME_BANDS[value].label }));
  if (t.kind === "marital") return [{ value: "single", label: "미혼" }, { value: "married", label: "기혼" }, { value: "planned", label: "혼인 예정" }];
  if (t.kind === "tenure_months") return [...TENURE_BANDS.map(b => ({ value: b.value, label: b.label })), { value: "unknown", label: "잘 모르겠어요" }];
  if (t.kind === "sme") return [{ value: "yes", label: "중소기업이에요" }, { value: "no", label: "아니에요" }, { value: "unknown", label: "잘 모르겠어요" }];

// 원문 L56
  if (t.kind === "preferred_category") return v === "all" || Object.hasOwn(CATEGORIES, v) ? { ok: true } : { ok: false, message: "보기 중에서 골라 주세요." };

// 원문 L58–62
  const choice = (values: readonly string[]) => values.includes(v) ? { ok: true as const } : { ok: false as const, message: "보기 중에서 골라 주세요." };
  if (t.kind === "income_band") return choice(INCOME_BAND_NAMES);
  if (t.kind === "marital") return choice(MARITAL_VALUES);
  if (t.kind === "tenure_months") return choice([...TENURE_BANDS.map(b => b.value), "unknown"]);
  if (t.kind === "sme") return choice(["yes", "no", "unknown"]);

// 원문 L92–96
  if (t.kind === "preferred_category") return { profile, input: { ...input, preferredCategory: v as Category | "all", mutedKeys: input.mutedKeys.filter(k => k !== "interest") } };
  if (t.kind === "income_band") return { profile: { ...profile, incomeBand: v as IncomeBand }, input };
  if (t.kind === "marital") return { profile: { ...profile, marital: v as Marital }, input };
  if (t.kind === "tenure_months") return { profile: { ...profile, tenureMonths: v === "unknown" ? null : Number(v) }, input };
  if (t.kind === "sme") return { profile: { ...profile, smeEmployee: v as SmeAnswer }, input };
