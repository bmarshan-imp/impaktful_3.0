/**
 * Form Test Data
 *
 * Test personas with complete answers for all form types.
 * Used in tests and seed scripts.
 */

export interface TestPersona {
  name: string;
  formSlug: string;
  answers: Record<string, unknown>;
}

/**
 * Discovery Finder test persona with all answer fields filled.
 */
export const DISCOVERY_FINDER_PERSONA: TestPersona = {
  name: "Discovery Finder Test User",
  formSlug: "discovery_finder_v1",
  answers: {
    goals: ["stay_active", "meet_people", "learn_something"],
    interests: ["sports_fitness", "outdoor_nature", "arts_crafts", "food_cooking"],
    companionship: "newpeople",
    cadence: "both",
    time_availability: "half_day",
    life_stage: "recently_retired",
    age: "65_74",
    gender: "woman",
    mobility: "prefer_gentle",
    mobility_otherText: "Recovering from knee surgery",
    living_situation: "partner",
    budget: "low_cost",
    career: "Primary school teacher",
    name: "Margaret",
    email: "margaret.test@example.com",
    suburb: "Richmond, VIC",
    terms: ["accepted"],
  },
};

/**
 * Activity Finder test persona.
 */
export const ACTIVITY_FINDER_PERSONA: TestPersona = {
  name: "Activity Finder Test User",
  formSlug: "activity_finder_v1",
  answers: {
    q1_goals: ["stay_active", "have_fun"],
    q2_interests: ["indoor", "outdoor"],
    q3_companionship: "both",
    q4_cadence: "ongoing",
    q5_weekly_hours: "3_5",
    q6_life_stage: "retired_years",
    q7_age: "75_84",
    q8_gender: "male",
    q9_accessibility: ["none"],
    q10_career: "Engineer",
    q11_name: "Robert",
    q11_email: "robert.test@example.com",
    q11_suburb: "Hawthorn, VIC",
    q11_terms: ["accepted"],
  },
};

/**
 * Event Finder test persona.
 */
export const EVENT_FINDER_PERSONA: TestPersona = {
  name: "Event Finder Test User",
  formSlug: "event_finder_v1",
  answers: {
    q1_experience: ["social", "creative"],
    q2_categories: ["music", "arts"],
    q3_companions: "partner",
    q4_timing: "weekends",
    q5_life_stage: "semi_retired",
    q6_age: "55_64",
    q7_gender: "female",
    q8_accessibility: ["none"],
    q9_name: "Susan",
    q9_email: "susan.test@example.com",
    q9_location: "Fitzroy, VIC",
    q9_terms: ["accepted"],
  },
};

/**
 * Returns the appropriate test persona for a given form slug.
 */
export function getTestPersona(formSlug: string): TestPersona | undefined {
  switch (formSlug) {
    case "discovery_finder_v1":
      return DISCOVERY_FINDER_PERSONA;
    case "activity_finder_v1":
      return ACTIVITY_FINDER_PERSONA;
    case "event_finder_v1":
      return EVENT_FINDER_PERSONA;
    default:
      return undefined;
  }
}
