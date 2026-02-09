/**
 * In-App Pipeline Service
 *
 * Extracts structured user data from form answers and executes the
 * recommendation pipeline. Supports Discovery Finder V1 field IDs first,
 * falling back to legacy Activity Finder / Event Finder field IDs.
 */

// Pipeline configuration: which pipeline variant to run for each form slug
export const FORM_TO_PIPELINE_CONFIG: Record<string, string> = {
  discovery_finder_v1: "full",
  activity_finder_v1: "full",
  event_finder_v1: "events_only",
};

// ---------------------------------------------------------------------------
// Extraction helpers
// ---------------------------------------------------------------------------

/**
 * Extract user location from form answers.
 * Discovery Finder uses "suburb", legacy forms use "q11_suburb" or "q9_location".
 */
export function extractLocation(
  answers: Record<string, unknown>
): string | undefined {
  // Discovery Finder V1
  if (answers["suburb"]) return String(answers["suburb"]);

  // Legacy Activity Finder
  if (answers["q11_suburb"]) return String(answers["q11_suburb"]);

  // Legacy Event Finder
  if (answers["q9_location"]) return String(answers["q9_location"]);

  return undefined;
}

/**
 * Extract demographic fields from form answers.
 * Discovery Finder fields first, then legacy fields.
 * Normalizes gender: woman→female, man→male.
 */
export function extractDemographics(
  answers: Record<string, unknown>
): {
  age?: string;
  gender?: string;
  career?: string;
  lifeStage?: string;
} {
  // Age: Discovery Finder → legacy
  const age =
    answers["age"] ??
    answers["q7_age"] ??
    answers["q6_age"];

  // Gender: Discovery Finder → legacy (with normalization)
  let gender =
    answers["gender"] ??
    answers["q8_gender"] ??
    answers["q7_gender"];
  if (typeof gender === "string") {
    if (gender === "woman") gender = "female";
    if (gender === "man") gender = "male";
  }

  // Career: Discovery Finder → legacy
  const career =
    answers["career"] ??
    answers["q10_career"] ??
    answers["q13_career"] ??
    answers["q14_career"] ??
    answers["q15_career"];

  // Life stage: Discovery Finder → legacy
  const lifeStage =
    answers["life_stage"] ??
    answers["q6_life_stage"] ??
    answers["q12_life_stage"] ??
    answers["q5_life_stage"];

  return {
    age: age != null ? String(age) : undefined,
    gender: gender != null ? String(gender) : undefined,
    career: career != null ? String(career) : undefined,
    lifeStage: lifeStage != null ? String(lifeStage) : undefined,
  };
}

/**
 * Extract activity preferences (goals + interests) from form answers.
 * Discovery Finder uses "goals" and "interests" fields.
 */
export function extractPreferences(
  answers: Record<string, unknown>
): {
  goals?: string[];
  interests?: string[];
} {
  // Goals: Discovery Finder → legacy
  let goals = answers["goals"] ?? answers["q1_goals"] ?? answers["q1_experience"];
  if (typeof goals === "string") goals = [goals];

  // Interests: Discovery Finder → legacy
  let interests =
    answers["interests"] ??
    answers["q2_interests"] ??
    answers["q2_categories"];
  if (typeof interests === "string") interests = [interests];

  return {
    goals: Array.isArray(goals) ? (goals as string[]) : undefined,
    interests: Array.isArray(interests) ? (interests as string[]) : undefined,
  };
}

/**
 * Extract group/solo preference from form answers.
 * Discovery Finder "companionship" values map to human-readable labels.
 */
export function extractGroupOrSolo(
  answers: Record<string, unknown>
): string | undefined {
  // Discovery Finder V1
  const companionship = answers["companionship"];
  if (companionship) {
    const mapping: Record<string, string> = {
      alone: "Solo activities",
      withfriend: "With partner or friend",
      newpeople: "Group activities (meeting new people)",
      mix: "Both group and solo",
    };
    return mapping[String(companionship)] ?? String(companionship);
  }

  // Legacy Activity Finder
  if (answers["q3_companionship"]) return String(answers["q3_companionship"]);

  // Legacy Event Finder
  if (answers["q3_companions"]) return String(answers["q3_companions"]);

  return undefined;
}

/**
 * Extract special considerations from form answers.
 * Discovery Finder uses "mobility" (radio) + "mobility_otherText" (free text)
 * + "living_situation" (radio). These are placed BEFORE legacy accessibility blocks.
 */
export function extractSpecialConsiderations(
  answers: Record<string, unknown>
): string {
  const parts: string[] = [];

  // Discovery Finder V1: Mobility
  const mobility = answers["mobility"];
  if (mobility) {
    const mobilityLabels: Record<string, string> = {
      fully_active: "Fully active – no limitations",
      prefer_gentle: "Prefers gentle or low-impact activities",
      some_limitations: "Has some mobility limitations",
      mobility_aid: "Uses a mobility aid (e.g., walker, wheelchair)",
    };
    const mobilityLabel =
      mobilityLabels[String(mobility)] ?? String(mobility);
    parts.push(`Mobility: ${mobilityLabel}`);
  }

  // Discovery Finder V1: Mobility other text
  const mobilityOtherText = answers["mobility_otherText"];
  if (mobilityOtherText) {
    parts.push(`Mobility notes: ${String(mobilityOtherText)}`);
  }

  // Discovery Finder V1: Living situation
  const livingSituation = answers["living_situation"];
  if (livingSituation) {
    const livingLabels: Record<string, string> = {
      alone: "Lives alone",
      partner: "Lives with a partner",
      family: "Lives with family",
      others: "Lives with others (e.g., shared housing, care facility)",
    };
    const livingLabel =
      livingLabels[String(livingSituation)] ?? String(livingSituation);
    parts.push(`Living situation: ${livingLabel}`);
  }

  // Legacy: Accessibility fields
  const accessibility =
    answers["q9_accessibility"] ?? answers["q8_accessibility"];
  if (accessibility) {
    if (Array.isArray(accessibility)) {
      parts.push(`Accessibility: ${accessibility.join(", ")}`);
    } else {
      parts.push(`Accessibility: ${String(accessibility)}`);
    }
  }

  // Legacy: Accessibility additional notes
  const accessibilityNotes = answers["q9_accessibility_notes"];
  if (accessibilityNotes) {
    parts.push(`Accessibility notes: ${String(accessibilityNotes)}`);
  }

  return parts.join(". ");
}

/**
 * Extract weekly time availability.
 * Discovery Finder uses "time_availability", legacy uses "q5_weekly_hours".
 */
export function extractWeeklyHours(
  answers: Record<string, unknown>
): string | undefined {
  // Discovery Finder V1
  const timeAvailability = answers["time_availability"];
  if (timeAvailability) {
    const mapping: Record<string, string> = {
      few_hours: "A few hours per week",
      half_day: "Half a day per week",
      day_plus: "A full day or more per week",
      flexible: "Flexible schedule",
    };
    return mapping[String(timeAvailability)] ?? String(timeAvailability);
  }

  // Legacy Activity Finder
  if (answers["q5_weekly_hours"]) return String(answers["q5_weekly_hours"]);

  return undefined;
}

/**
 * Extract activity cadence preference (one-off, ongoing, both).
 * Discovery Finder uses "cadence", legacy Activity Finder uses "q4_cadence".
 */
export function extractCadence(
  answers: Record<string, unknown>
): string | undefined {
  // Discovery Finder V1
  const cadence = answers["cadence"];
  if (cadence) {
    const mapping: Record<string, string> = {
      oneoff: "one-off",
      ongoing: "ongoing",
      both: "both",
    };
    return mapping[String(cadence)] ?? String(cadence);
  }

  // Legacy Activity Finder
  const legacyCadence = answers["q4_cadence"];
  if (legacyCadence) {
    const legacyMapping: Record<string, string> = {
      one_off: "one-off",
      ongoing: "ongoing",
      both: "both",
    };
    return legacyMapping[String(legacyCadence)] ?? String(legacyCadence);
  }

  return undefined;
}

/**
 * Extract budget preference.
 * New for Discovery Finder V1.
 */
export function extractBudget(
  answers: Record<string, unknown>
): string | undefined {
  const budget = answers["budget"];
  if (!budget) return undefined;

  const mapping: Record<string, string> = {
    free_only: "Free activities only",
    low_cost: "Under $50 per activity",
    flexible: "Budget is not a concern",
  };
  return mapping[String(budget)] ?? String(budget);
}

// ---------------------------------------------------------------------------
// Pipeline orchestration
// ---------------------------------------------------------------------------

export interface PipelineInput {
  userLocation?: string;
  age?: string;
  gender?: string;
  career?: string;
  lifeStage?: string;
  goals?: string[];
  interests?: string[];
  groupOrSolo?: string;
  specialConsiderations?: string;
  weeklyHours?: string;
  cadence?: string;
  budgetPreference?: string;
  formSlug: string;
  submissionId: string;
}

export interface PipelineResult {
  recommendations: unknown[];
  debug?: Record<string, unknown>;
}

/**
 * Execute the in-app recommendation pipeline.
 *
 * Extracts all user data from form answers, determines the pipeline
 * configuration, and calls the orchestrator.
 */
export async function executeInAppPipeline(
  formSlug: string,
  submissionId: string,
  answers: Record<string, unknown>,
  orchestrator?: { execute: (input: PipelineInput) => Promise<PipelineResult> }
): Promise<PipelineResult> {
  const pipelineConfig = FORM_TO_PIPELINE_CONFIG[formSlug] ?? "full";

  // Extract all fields
  const location = extractLocation(answers);
  const demographics = extractDemographics(answers);
  const preferences = extractPreferences(answers);
  const groupOrSolo = extractGroupOrSolo(answers);
  const specialConsiderations = extractSpecialConsiderations(answers);
  const weeklyHours = extractWeeklyHours(answers);
  const userCadence = extractCadence(answers);
  const budget = extractBudget(answers);

  // Determine cadence: use extracted value or default based on pipeline config
  const cadence = userCadence
    ? userCadence
    : pipelineConfig === "events_only"
      ? "one-off"
      : "ongoing";

  // Debug logging
  const debugInfo = {
    formSlug,
    submissionId,
    pipelineConfig,
    extractedLocation: location,
    extractedDemographics: demographics,
    extractedPreferences: preferences,
    extractedGroupOrSolo: groupOrSolo,
    extractedSpecialConsiderations: specialConsiderations,
    extractedWeeklyHours: weeklyHours,
    extractedCadence: userCadence,
    extractedBudget: budget,
    resolvedCadence: cadence,
  };

  console.log("[InAppPipeline] Executing pipeline:", debugInfo);

  // Build pipeline input
  // CRITICAL: budget key MUST be "budgetPreference" (not "budget")
  // The query generator at lib/services/search/strategy/query-generator.ts:279
  // reads userContext.budgetPreference
  const pipelineInput: PipelineInput = {
    userLocation: location,
    age: demographics.age,
    gender: demographics.gender,
    career: demographics.career,
    lifeStage: demographics.lifeStage,
    goals: preferences.goals,
    interests: preferences.interests,
    groupOrSolo,
    specialConsiderations: specialConsiderations || undefined,
    weeklyHours,
    cadence,
    budgetPreference: budget,
    formSlug,
    submissionId,
  };

  if (orchestrator) {
    return orchestrator.execute(pipelineInput);
  }

  // Default: return empty result (orchestrator would be injected in production)
  return {
    recommendations: [],
    debug: debugInfo,
  };
}
