/**
 * In-App Pipeline Service Tests
 *
 * Tests all extraction functions with Discovery Finder field IDs,
 * plus legacy Activity Finder and Event Finder field IDs.
 */

import {
  extractLocation,
  extractDemographics,
  extractPreferences,
  extractGroupOrSolo,
  extractSpecialConsiderations,
  extractWeeklyHours,
  extractCadence,
  extractBudget,
  executeInAppPipeline,
  FORM_TO_PIPELINE_CONFIG,
} from "../../../lib/services/in-app-pipeline-service";

// ---------------------------------------------------------------------------
// FORM_TO_PIPELINE_CONFIG
// ---------------------------------------------------------------------------

describe("FORM_TO_PIPELINE_CONFIG", () => {
  it("should include discovery_finder_v1 as full pipeline", () => {
    expect(FORM_TO_PIPELINE_CONFIG["discovery_finder_v1"]).toBe("full");
  });

  it("should include activity_finder_v1 as full pipeline", () => {
    expect(FORM_TO_PIPELINE_CONFIG["activity_finder_v1"]).toBe("full");
  });

  it("should include event_finder_v1 as events_only pipeline", () => {
    expect(FORM_TO_PIPELINE_CONFIG["event_finder_v1"]).toBe("events_only");
  });
});

// ---------------------------------------------------------------------------
// extractLocation
// ---------------------------------------------------------------------------

describe("extractLocation", () => {
  it("should extract location from Discovery Finder suburb field", () => {
    expect(extractLocation({ suburb: "Richmond, VIC" })).toBe("Richmond, VIC");
  });

  it("should extract location from legacy Activity Finder q11_suburb", () => {
    expect(extractLocation({ q11_suburb: "Hawthorn, VIC" })).toBe(
      "Hawthorn, VIC"
    );
  });

  it("should extract location from legacy Event Finder q9_location", () => {
    expect(extractLocation({ q9_location: "Fitzroy, VIC" })).toBe(
      "Fitzroy, VIC"
    );
  });

  it("should prefer Discovery Finder suburb over legacy fields", () => {
    expect(
      extractLocation({
        suburb: "Richmond, VIC",
        q11_suburb: "Hawthorn, VIC",
      })
    ).toBe("Richmond, VIC");
  });

  it("should return undefined when no location field present", () => {
    expect(extractLocation({})).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// extractDemographics
// ---------------------------------------------------------------------------

describe("extractDemographics", () => {
  it("should extract demographics from Discovery Finder fields", () => {
    const result = extractDemographics({
      age: "65_74",
      gender: "woman",
      career: "Teacher",
      life_stage: "recently_retired",
    });
    expect(result.age).toBe("65_74");
    expect(result.gender).toBe("female"); // woman→female normalization
    expect(result.career).toBe("Teacher");
    expect(result.lifeStage).toBe("recently_retired");
  });

  it("should normalize woman to female", () => {
    expect(extractDemographics({ gender: "woman" }).gender).toBe("female");
  });

  it("should normalize man to male", () => {
    expect(extractDemographics({ gender: "man" }).gender).toBe("male");
  });

  it("should pass through non_binary unchanged", () => {
    expect(extractDemographics({ gender: "non_binary" }).gender).toBe(
      "non_binary"
    );
  });

  it("should extract from legacy Activity Finder fields", () => {
    const result = extractDemographics({
      q7_age: "75_84",
      q8_gender: "male",
      q10_career: "Engineer",
      q6_life_stage: "retired_years",
    });
    expect(result.age).toBe("75_84");
    expect(result.gender).toBe("male");
    expect(result.career).toBe("Engineer");
    expect(result.lifeStage).toBe("retired_years");
  });

  it("should prefer Discovery Finder fields over legacy", () => {
    const result = extractDemographics({
      age: "65_74",
      q7_age: "75_84",
    });
    expect(result.age).toBe("65_74");
  });

  it("should return undefined fields when nothing present", () => {
    const result = extractDemographics({});
    expect(result.age).toBeUndefined();
    expect(result.gender).toBeUndefined();
    expect(result.career).toBeUndefined();
    expect(result.lifeStage).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// extractPreferences
// ---------------------------------------------------------------------------

describe("extractPreferences", () => {
  it("should extract goals and interests from Discovery Finder", () => {
    const result = extractPreferences({
      goals: ["stay_active", "meet_people"],
      interests: ["sports_fitness", "outdoor_nature"],
    });
    expect(result.goals).toEqual(["stay_active", "meet_people"]);
    expect(result.interests).toEqual(["sports_fitness", "outdoor_nature"]);
  });

  it("should extract from legacy Activity Finder fields", () => {
    const result = extractPreferences({
      q1_goals: ["stay_active"],
      q2_interests: ["indoor"],
    });
    expect(result.goals).toEqual(["stay_active"]);
    expect(result.interests).toEqual(["indoor"]);
  });

  it("should prefer Discovery Finder fields over legacy", () => {
    const result = extractPreferences({
      goals: ["meet_people"],
      q1_goals: ["stay_active"],
    });
    expect(result.goals).toEqual(["meet_people"]);
  });

  it("should handle string values by wrapping in array", () => {
    const result = extractPreferences({
      goals: "stay_active",
    });
    expect(result.goals).toEqual(["stay_active"]);
  });

  it("should return undefined when no fields present", () => {
    const result = extractPreferences({});
    expect(result.goals).toBeUndefined();
    expect(result.interests).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// extractGroupOrSolo
// ---------------------------------------------------------------------------

describe("extractGroupOrSolo", () => {
  it("should map Discovery Finder alone to Solo activities", () => {
    expect(extractGroupOrSolo({ companionship: "alone" })).toBe(
      "Solo activities"
    );
  });

  it("should map Discovery Finder withfriend to With partner or friend", () => {
    expect(extractGroupOrSolo({ companionship: "withfriend" })).toBe(
      "With partner or friend"
    );
  });

  it("should map Discovery Finder newpeople to Group activities", () => {
    expect(extractGroupOrSolo({ companionship: "newpeople" })).toBe(
      "Group activities (meeting new people)"
    );
  });

  it("should map Discovery Finder mix to Both group and solo", () => {
    expect(extractGroupOrSolo({ companionship: "mix" })).toBe(
      "Both group and solo"
    );
  });

  it("should extract from legacy Activity Finder q3_companionship", () => {
    expect(extractGroupOrSolo({ q3_companionship: "solo" })).toBe("solo");
  });

  it("should extract from legacy Event Finder q3_companions", () => {
    expect(extractGroupOrSolo({ q3_companions: "partner" })).toBe("partner");
  });

  it("should prefer Discovery Finder over legacy", () => {
    expect(
      extractGroupOrSolo({
        companionship: "alone",
        q3_companionship: "both",
      })
    ).toBe("Solo activities");
  });

  it("should return undefined when no field present", () => {
    expect(extractGroupOrSolo({})).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// extractSpecialConsiderations
// ---------------------------------------------------------------------------

describe("extractSpecialConsiderations", () => {
  it("should extract Discovery Finder mobility with human-readable label", () => {
    const result = extractSpecialConsiderations({
      mobility: "fully_active",
    });
    expect(result).toContain("Mobility: Fully active – no limitations");
  });

  it("should extract prefer_gentle mobility", () => {
    const result = extractSpecialConsiderations({
      mobility: "prefer_gentle",
    });
    expect(result).toContain(
      "Mobility: Prefers gentle or low-impact activities"
    );
  });

  it("should extract some_limitations mobility", () => {
    const result = extractSpecialConsiderations({
      mobility: "some_limitations",
    });
    expect(result).toContain("Mobility: Has some mobility limitations");
  });

  it("should extract mobility_aid mobility", () => {
    const result = extractSpecialConsiderations({
      mobility: "mobility_aid",
    });
    expect(result).toContain(
      "Mobility: Uses a mobility aid (e.g., walker, wheelchair)"
    );
  });

  it("should include mobility_otherText when present", () => {
    const result = extractSpecialConsiderations({
      mobility: "some_limitations",
      mobility_otherText: "Bad knee",
    });
    expect(result).toContain("Mobility notes: Bad knee");
  });

  it("should extract living_situation with human-readable label", () => {
    const result = extractSpecialConsiderations({
      living_situation: "alone",
    });
    expect(result).toContain("Living situation: Lives alone");
  });

  it("should extract partner living_situation", () => {
    const result = extractSpecialConsiderations({
      living_situation: "partner",
    });
    expect(result).toContain("Living situation: Lives with a partner");
  });

  it("should extract family living_situation", () => {
    const result = extractSpecialConsiderations({
      living_situation: "family",
    });
    expect(result).toContain("Living situation: Lives with family");
  });

  it("should extract others living_situation", () => {
    const result = extractSpecialConsiderations({
      living_situation: "others",
    });
    expect(result).toContain(
      "Living situation: Lives with others (e.g., shared housing, care facility)"
    );
  });

  it("should combine multiple Discovery Finder fields", () => {
    const result = extractSpecialConsiderations({
      mobility: "prefer_gentle",
      mobility_otherText: "Recovering from surgery",
      living_situation: "partner",
    });
    expect(result).toContain("Mobility:");
    expect(result).toContain("Mobility notes:");
    expect(result).toContain("Living situation:");
  });

  it("should extract legacy accessibility fields", () => {
    const result = extractSpecialConsiderations({
      q9_accessibility: ["wheelchair", "hearing"],
    });
    expect(result).toContain("Accessibility: wheelchair, hearing");
  });

  it("should return empty string when no fields present", () => {
    expect(extractSpecialConsiderations({})).toBe("");
  });
});

// ---------------------------------------------------------------------------
// extractWeeklyHours
// ---------------------------------------------------------------------------

describe("extractWeeklyHours", () => {
  it("should map Discovery Finder few_hours", () => {
    expect(extractWeeklyHours({ time_availability: "few_hours" })).toBe(
      "A few hours per week"
    );
  });

  it("should map Discovery Finder half_day", () => {
    expect(extractWeeklyHours({ time_availability: "half_day" })).toBe(
      "Half a day per week"
    );
  });

  it("should map Discovery Finder day_plus", () => {
    expect(extractWeeklyHours({ time_availability: "day_plus" })).toBe(
      "A full day or more per week"
    );
  });

  it("should map Discovery Finder flexible", () => {
    expect(extractWeeklyHours({ time_availability: "flexible" })).toBe(
      "Flexible schedule"
    );
  });

  it("should extract from legacy q5_weekly_hours", () => {
    expect(extractWeeklyHours({ q5_weekly_hours: "3_5" })).toBe("3_5");
  });

  it("should prefer Discovery Finder over legacy", () => {
    expect(
      extractWeeklyHours({
        time_availability: "few_hours",
        q5_weekly_hours: "3_5",
      })
    ).toBe("A few hours per week");
  });

  it("should return undefined when no field present", () => {
    expect(extractWeeklyHours({})).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// extractCadence (new for Discovery Finder)
// ---------------------------------------------------------------------------

describe("extractCadence", () => {
  it("should map oneoff to one-off", () => {
    expect(extractCadence({ cadence: "oneoff" })).toBe("one-off");
  });

  it("should map ongoing to ongoing", () => {
    expect(extractCadence({ cadence: "ongoing" })).toBe("ongoing");
  });

  it("should map both to both", () => {
    expect(extractCadence({ cadence: "both" })).toBe("both");
  });

  it("should extract from legacy Activity Finder q4_cadence one_off", () => {
    expect(extractCadence({ q4_cadence: "one_off" })).toBe("one-off");
  });

  it("should extract from legacy Activity Finder q4_cadence ongoing", () => {
    expect(extractCadence({ q4_cadence: "ongoing" })).toBe("ongoing");
  });

  it("should extract from legacy Activity Finder q4_cadence both", () => {
    expect(extractCadence({ q4_cadence: "both" })).toBe("both");
  });

  it("should prefer Discovery Finder cadence over legacy q4_cadence", () => {
    expect(
      extractCadence({ cadence: "oneoff", q4_cadence: "ongoing" })
    ).toBe("one-off");
  });

  it("should return undefined when no cadence field", () => {
    expect(extractCadence({})).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// extractBudget (new for Discovery Finder)
// ---------------------------------------------------------------------------

describe("extractBudget", () => {
  it("should map free_only to Free activities only", () => {
    expect(extractBudget({ budget: "free_only" })).toBe(
      "Free activities only"
    );
  });

  it("should map low_cost to Under $50 per activity", () => {
    expect(extractBudget({ budget: "low_cost" })).toBe(
      "Under $50 per activity"
    );
  });

  it("should map flexible to Budget is not a concern", () => {
    expect(extractBudget({ budget: "flexible" })).toBe(
      "Budget is not a concern"
    );
  });

  it("should return undefined when no budget field", () => {
    expect(extractBudget({})).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// executeInAppPipeline
// ---------------------------------------------------------------------------

describe("executeInAppPipeline", () => {
  it("should execute pipeline with Discovery Finder answers", async () => {
    const answers = {
      suburb: "Richmond, VIC",
      age: "65_74",
      gender: "woman",
      career: "Teacher",
      life_stage: "recently_retired",
      goals: ["stay_active", "meet_people"],
      interests: ["sports_fitness", "outdoor_nature"],
      companionship: "newpeople",
      mobility: "prefer_gentle",
      mobility_otherText: "Bad knee",
      living_situation: "partner",
      time_availability: "half_day",
      cadence: "both",
      budget: "low_cost",
    };

    const mockOrchestrator = {
      execute: jest.fn().mockResolvedValue({
        recommendations: [{ id: "rec1" }],
      }),
    };

    const result = await executeInAppPipeline(
      "discovery_finder_v1",
      "sub-123",
      answers,
      mockOrchestrator
    );

    expect(mockOrchestrator.execute).toHaveBeenCalledTimes(1);
    const input = mockOrchestrator.execute.mock.calls[0][0];

    // Verify extracted fields
    expect(input.userLocation).toBe("Richmond, VIC");
    expect(input.age).toBe("65_74");
    expect(input.gender).toBe("female"); // woman→female
    expect(input.career).toBe("Teacher");
    expect(input.lifeStage).toBe("recently_retired");
    expect(input.goals).toEqual(["stay_active", "meet_people"]);
    expect(input.interests).toEqual(["sports_fitness", "outdoor_nature"]);
    expect(input.groupOrSolo).toBe("Group activities (meeting new people)");
    expect(input.specialConsiderations).toContain("Mobility:");
    expect(input.specialConsiderations).toContain("Living situation:");
    expect(input.weeklyHours).toBe("Half a day per week");
    expect(input.cadence).toBe("both");

    // CRITICAL: Budget must use budgetPreference key
    expect(input.budgetPreference).toBe("Under $50 per activity");
    expect(input.budget).toBeUndefined();

    expect(result.recommendations).toHaveLength(1);
  });

  it("should default cadence to ongoing for full pipeline", async () => {
    const result = await executeInAppPipeline(
      "activity_finder_v1",
      "sub-456",
      {}
    );
    expect(result.debug?.resolvedCadence).toBe("ongoing");
  });

  it("should default cadence to one-off for events_only pipeline", async () => {
    const result = await executeInAppPipeline(
      "event_finder_v1",
      "sub-789",
      {}
    );
    expect(result.debug?.resolvedCadence).toBe("one-off");
  });

  it("should use extracted cadence when present", async () => {
    const result = await executeInAppPipeline(
      "discovery_finder_v1",
      "sub-abc",
      { cadence: "oneoff" }
    );
    expect(result.debug?.resolvedCadence).toBe("one-off");
  });
});
