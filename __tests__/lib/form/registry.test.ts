/**
 * Form Registry Tests
 */

import {
  formRegistry,
  getFormDefinition,
  getAllFormSlugs,
  getAllFormDefinitions,
} from "../../../lib/form/registry";

describe("Form Registry", () => {
  it("should contain 3 form definitions", () => {
    expect(Object.keys(formRegistry)).toHaveLength(3);
  });

  it("should contain discovery_finder_v1", () => {
    expect(formRegistry["discovery_finder_v1"]).toBeDefined();
    expect(formRegistry["discovery_finder_v1"].title).toBe("Activity Finder");
  });

  it("should contain activity_finder_v1", () => {
    expect(formRegistry["activity_finder_v1"]).toBeDefined();
    expect(formRegistry["activity_finder_v1"].title).toBe("Activity Finder");
  });

  it("should contain event_finder_v1", () => {
    expect(formRegistry["event_finder_v1"]).toBeDefined();
    expect(formRegistry["event_finder_v1"].title).toBe("Event Finder");
  });

  it("should list discovery_finder_v1 first", () => {
    const slugs = Object.keys(formRegistry);
    expect(slugs[0]).toBe("discovery_finder_v1");
  });

  describe("getFormDefinition", () => {
    it("should return the discovery finder form", () => {
      const form = getFormDefinition("discovery_finder_v1");
      expect(form).toBeDefined();
      expect(form?.slug).toBe("discovery_finder_v1");
      expect(form?.screens).toHaveLength(13);
    });

    it("should return the activity finder form", () => {
      const form = getFormDefinition("activity_finder_v1");
      expect(form).toBeDefined();
      expect(form?.slug).toBe("activity_finder_v1");
    });

    it("should return the event finder form", () => {
      const form = getFormDefinition("event_finder_v1");
      expect(form).toBeDefined();
      expect(form?.slug).toBe("event_finder_v1");
    });

    it("should return undefined for unknown slug", () => {
      expect(getFormDefinition("nonexistent_form")).toBeUndefined();
    });
  });

  describe("getAllFormSlugs", () => {
    it("should return all 3 form slugs", () => {
      const slugs = getAllFormSlugs();
      expect(slugs).toHaveLength(3);
      expect(slugs).toContain("discovery_finder_v1");
      expect(slugs).toContain("activity_finder_v1");
      expect(slugs).toContain("event_finder_v1");
    });
  });

  describe("getAllFormDefinitions", () => {
    it("should return all 3 form definitions", () => {
      const forms = getAllFormDefinitions();
      expect(forms).toHaveLength(3);
    });
  });

  describe("Discovery Finder V1 form structure", () => {
    const form = getFormDefinition("discovery_finder_v1")!;

    it("should have 13 screens", () => {
      expect(form.screens).toHaveLength(13);
    });

    it("should have correct screen order", () => {
      const screenIds = form.screens.map((s) => s.id);
      expect(screenIds).toEqual([
        "goals_screen",
        "interests_screen",
        "companionship_screen",
        "cadence_screen",
        "time_availability_screen",
        "life_stage_screen",
        "age_screen",
        "gender_screen",
        "mobility_screen",
        "living_situation_screen",
        "budget_screen",
        "career_screen",
        "contact_screen",
      ]);
    });

    it("should have goals with max 3 selections", () => {
      const goalsQuestion = form.screens[0].questions[0];
      expect(goalsQuestion.id).toBe("goals");
      expect(goalsQuestion.type).toBe("checkbox");
      expect(goalsQuestion.maxSelections).toBe(3);
      expect(goalsQuestion.options).toHaveLength(7);
    });

    it("should have interests with max 4 selections", () => {
      const interestsQuestion = form.screens[1].questions[0];
      expect(interestsQuestion.id).toBe("interests");
      expect(interestsQuestion.type).toBe("checkbox");
      expect(interestsQuestion.maxSelections).toBe(4);
      expect(interestsQuestion.options).toHaveLength(12);
    });

    it("should have mobility with has_other_text", () => {
      const mobilityQuestion = form.screens[8].questions[0];
      expect(mobilityQuestion.id).toBe("mobility");
      expect(mobilityQuestion.type).toBe("radio");
      expect(mobilityQuestion.has_other_text).toBe(true);
    });

    it("should have career as optional text field", () => {
      const careerQuestion = form.screens[11].questions[0];
      expect(careerQuestion.id).toBe("career");
      expect(careerQuestion.type).toBe("text");
      expect(careerQuestion.required).toBe(false);
    });

    it("should have contact screen with name, email, suburb, terms", () => {
      const contactScreen = form.screens[12];
      expect(contactScreen.questions).toHaveLength(4);
      expect(contactScreen.questions.map((q) => q.id)).toEqual([
        "name",
        "email",
        "suburb",
        "terms",
      ]);
    });

    it("should support in-app results", () => {
      expect(form.metadata?.supportsInAppResults).toBe(true);
    });

    it("should support weekly emails", () => {
      expect(form.metadata?.supportsWeeklyEmails).toBe(true);
    });
  });
});
