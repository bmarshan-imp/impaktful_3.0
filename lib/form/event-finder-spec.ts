/**
 * Event Finder V1 Form Spec (Legacy)
 *
 * Original event finder form. Being replaced by Discovery Finder V1.
 * Slug: event_finder_v1
 */

import { FormDefinition } from "./types";

export const eventFinderFormDef: FormDefinition = {
  slug: "event_finder_v1",
  title: "Event Finder",
  description: "Find events happening near you.",
  version: 1,
  screens: [
    {
      id: "q1_experience",
      title: "What kind of experience are you looking for?",
      questions: [
        {
          id: "q1_experience",
          type: "checkbox",
          label: "What kind of experience are you looking for?",
          required: true,
          options: [
            { id: "social", label: "Social & community events" },
            { id: "learning", label: "Learning & workshops" },
            { id: "active", label: "Active & outdoors" },
            { id: "creative", label: "Creative & arts" },
            { id: "wellness", label: "Health & wellness" },
          ],
        },
      ],
    },
    {
      id: "q2_categories",
      title: "What categories interest you?",
      questions: [
        {
          id: "q2_categories",
          type: "checkbox",
          label: "What categories interest you?",
          required: true,
          options: [
            { id: "music", label: "Music & entertainment" },
            { id: "food", label: "Food & dining" },
            { id: "sports", label: "Sports & recreation" },
            { id: "arts", label: "Arts & culture" },
            { id: "community", label: "Community events" },
          ],
        },
      ],
    },
    {
      id: "q3_companions",
      title: "Who will you be attending with?",
      questions: [
        {
          id: "q3_companions",
          type: "radio",
          label: "Who will you be attending with?",
          required: true,
          options: [
            { id: "solo", label: "Going solo" },
            { id: "partner", label: "With a partner or friend" },
            { id: "group", label: "With a group" },
          ],
        },
      ],
    },
    {
      id: "q4_timing",
      title: "When are you available?",
      questions: [
        {
          id: "q4_timing",
          type: "radio",
          label: "When are you available?",
          required: true,
          options: [
            { id: "weekdays", label: "Weekdays" },
            { id: "weekends", label: "Weekends" },
            { id: "evenings", label: "Evenings" },
            { id: "flexible", label: "Flexible" },
          ],
        },
      ],
    },
    {
      id: "q5_life_stage",
      title: "Which best describes your current situation?",
      questions: [
        {
          id: "q5_life_stage",
          type: "radio",
          label: "Which best describes your current situation?",
          required: true,
          options: [
            { id: "working", label: "Still working" },
            { id: "semi_retired", label: "Semi-retired" },
            { id: "retired", label: "Retired" },
          ],
        },
      ],
    },
    {
      id: "q6_age",
      title: "What is your age bracket?",
      questions: [
        {
          id: "q6_age",
          type: "radio",
          label: "What is your age bracket?",
          required: true,
          options: [
            { id: "under_55", label: "Under 55" },
            { id: "55_64", label: "55–64" },
            { id: "65_74", label: "65–74" },
            { id: "75_84", label: "75–84" },
            { id: "85_plus", label: "85+" },
          ],
        },
      ],
    },
    {
      id: "q7_gender",
      title: "How do you identify your gender?",
      questions: [
        {
          id: "q7_gender",
          type: "radio",
          label: "How do you identify your gender?",
          required: true,
          options: [
            { id: "female", label: "Female" },
            { id: "male", label: "Male" },
            { id: "non_binary", label: "Non-binary" },
            { id: "prefer_not_to_say", label: "Prefer not to say" },
          ],
        },
      ],
    },
    {
      id: "q8_accessibility",
      title: "Do you have any accessibility requirements?",
      questions: [
        {
          id: "q8_accessibility",
          type: "checkbox",
          label: "Do you have any accessibility requirements?",
          required: false,
          options: [
            { id: "wheelchair", label: "Wheelchair accessible" },
            { id: "hearing", label: "Hearing assistance" },
            { id: "vision", label: "Vision assistance" },
            { id: "none", label: "None" },
          ],
        },
      ],
    },
    {
      id: "q9_contact",
      title: "Your details",
      questions: [
        {
          id: "q9_name",
          type: "text",
          label: "What's your first name?",
          required: true,
        },
        {
          id: "q9_email",
          type: "email",
          label: "Email address",
          required: true,
        },
        {
          id: "q9_location",
          type: "text",
          label: "Your suburb or postcode",
          required: true,
        },
        {
          id: "q9_terms",
          type: "checkbox",
          label: "I agree to the terms and conditions",
          required: true,
          options: [
            {
              id: "accepted",
              label: "I agree to the terms and conditions and privacy policy",
            },
          ],
        },
      ],
    },
  ],
  metadata: {
    estimatedTimeMinutes: 3,
    category: "event",
    supportsInAppResults: true,
    supportsWeeklyEmails: false,
  },
};
