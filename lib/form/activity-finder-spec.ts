/**
 * Activity Finder V1 Form Spec (Legacy)
 *
 * Original activity finder form. Being replaced by Discovery Finder V1.
 * Slug: activity_finder_v1
 */

import { FormDefinition } from "./types";

export const activityFinderFormDef: FormDefinition = {
  slug: "activity_finder_v1",
  title: "Activity Finder",
  description: "Find activities that match your interests and lifestyle.",
  version: 1,
  screens: [
    {
      id: "q1_goals",
      title: "What kind of experience are you looking for?",
      questions: [
        {
          id: "q1_goals",
          type: "checkbox",
          label: "What kind of experience are you looking for?",
          required: true,
          options: [
            { id: "stay_active", label: "Stay physically active" },
            { id: "meet_people", label: "Meet new people" },
            { id: "learn_something", label: "Learn something new" },
            { id: "have_fun", label: "Have fun & enjoy myself" },
            { id: "give_back", label: "Give back / volunteer" },
            { id: "mental_health", label: "Support my mental health" },
          ],
        },
      ],
    },
    {
      id: "q2_interests",
      title: "What type of activity locations are most appealing to you?",
      questions: [
        {
          id: "q2_interests",
          type: "checkbox",
          label: "What type of activity locations are most appealing to you?",
          required: true,
          options: [
            { id: "indoor", label: "Indoor" },
            { id: "outdoor", label: "Outdoor" },
            { id: "online", label: "Online" },
          ],
        },
      ],
    },
    {
      id: "q3_companionship",
      title: "Who are you planning this activity for?",
      questions: [
        {
          id: "q3_companionship",
          type: "radio",
          label: "Who are you planning this activity for?",
          required: true,
          options: [
            { id: "solo", label: "Solo activities" },
            { id: "group", label: "Group activities" },
            { id: "both", label: "Both group and solo" },
          ],
        },
      ],
    },
    {
      id: "q4_cadence",
      title: "What type of activity are you looking for?",
      questions: [
        {
          id: "q4_cadence",
          type: "radio",
          label: "What type of activity are you looking for?",
          required: true,
          options: [
            { id: "one_off", label: "A one-off event or experience" },
            { id: "ongoing", label: "An ongoing regular activity" },
            { id: "both", label: "Both" },
          ],
        },
      ],
    },
    {
      id: "q5_weekly_hours",
      title: "On average, how many hours per week can you dedicate?",
      questions: [
        {
          id: "q5_weekly_hours",
          type: "radio",
          label: "On average, how many hours per week can you dedicate?",
          required: true,
          options: [
            { id: "1_2", label: "1–2 hours" },
            { id: "3_5", label: "3–5 hours" },
            { id: "5_plus", label: "5+ hours" },
          ],
        },
      ],
    },
    {
      id: "q6_life_stage",
      title: "Which best describes your current situation?",
      questions: [
        {
          id: "q6_life_stage",
          type: "radio",
          label: "Which best describes your current situation?",
          required: true,
          options: [
            { id: "working", label: "Still working" },
            { id: "semi_retired", label: "Semi-retired" },
            { id: "recently_retired", label: "Recently retired" },
            { id: "retired_years", label: "Retired for a few years or more" },
          ],
        },
      ],
    },
    {
      id: "q7_age",
      title: "What is your age bracket?",
      questions: [
        {
          id: "q7_age",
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
      id: "q8_gender",
      title: "How do you identify your gender?",
      questions: [
        {
          id: "q8_gender",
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
      id: "q9_accessibility",
      title: "Do you have any specific accessibility requirements?",
      questions: [
        {
          id: "q9_accessibility",
          type: "checkbox",
          label: "Do you have any specific accessibility requirements?",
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
      id: "q10_career",
      title: "What is your current or favourite past job?",
      questions: [
        {
          id: "q10_career",
          type: "text",
          label: "What is your current or favourite past job?",
          required: false,
          placeholder: "e.g., Teacher, Engineer, Nurse...",
        },
      ],
    },
    {
      id: "q11_contact",
      title: "Almost done! Tell us how to reach you.",
      questions: [
        {
          id: "q11_name",
          type: "text",
          label: "What's your first name?",
          required: true,
        },
        {
          id: "q11_email",
          type: "email",
          label: "Email address",
          required: true,
        },
        {
          id: "q11_suburb",
          type: "text",
          label: "What suburb do you live in?",
          required: true,
        },
        {
          id: "q11_terms",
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
    estimatedTimeMinutes: 5,
    category: "activity",
    supportsInAppResults: true,
    supportsWeeklyEmails: true,
  },
};
