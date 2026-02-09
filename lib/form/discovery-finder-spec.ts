/**
 * Discovery Finder V1 Form Spec
 *
 * Unified form replacing both activity_finder_v1 and event_finder_v1.
 * Slug: discovery_finder_v1, customer-facing title: "Activity Finder"
 * 13 screens, 16 FormQuestion nodes (12 single-question screens + 4 in contact screen).
 */

import { FormDefinition } from "./types";

export const discoveryFinderFormDef: FormDefinition = {
  slug: "discovery_finder_v1",
  title: "Activity Finder",
  description:
    "Tell us a bit about yourself and we'll find activities you'll love.",
  version: 1,
  screens: [
    // Screen 1: Goals
    {
      id: "goals_screen",
      title: "What are you hoping to get out of new activities?",
      subtitle: "Choose up to 3",
      questions: [
        {
          id: "goals",
          type: "checkbox",
          label: "What are you hoping to get out of new activities?",
          required: true,
          maxSelections: 3,
          options: [
            {
              id: "stay_active",
              label: "Stay physically active",
              icon: "💪",
            },
            {
              id: "meet_people",
              label: "Meet new people",
              icon: "👋",
            },
            {
              id: "learn_something",
              label: "Learn something new",
              icon: "📚",
            },
            {
              id: "have_fun",
              label: "Have fun & enjoy myself",
              icon: "🎉",
            },
            {
              id: "give_back",
              label: "Give back / volunteer",
              icon: "❤️",
            },
            {
              id: "mental_health",
              label: "Support my mental health",
              icon: "🧠",
            },
            {
              id: "routine",
              label: "Build a regular routine",
              icon: "📅",
            },
          ],
        },
      ],
    },
    // Screen 2: Interests
    {
      id: "interests_screen",
      title: "What types of activities interest you?",
      subtitle: "Choose up to 4",
      questions: [
        {
          id: "interests",
          type: "checkbox",
          label: "What types of activities interest you?",
          required: true,
          maxSelections: 4,
          options: [
            {
              id: "sports_fitness",
              label: "Sports & fitness",
              icon: "⚽",
            },
            {
              id: "outdoor_nature",
              label: "Outdoor & nature",
              icon: "🌿",
            },
            {
              id: "arts_crafts",
              label: "Arts & crafts",
              icon: "🎨",
            },
            {
              id: "music_dance",
              label: "Music & dance",
              icon: "🎵",
            },
            {
              id: "food_cooking",
              label: "Food & cooking",
              icon: "🍳",
            },
            {
              id: "games_social",
              label: "Games & social",
              icon: "🎲",
            },
            {
              id: "education_talks",
              label: "Education & talks",
              icon: "🎓",
            },
            {
              id: "technology",
              label: "Technology",
              icon: "💻",
            },
            {
              id: "volunteering",
              label: "Volunteering",
              icon: "🤝",
            },
            {
              id: "travel_daytrips",
              label: "Travel & day trips",
              icon: "✈️",
            },
            {
              id: "mindfulness_wellness",
              label: "Mindfulness & wellness",
              icon: "🧘",
            },
            {
              id: "pets_animals",
              label: "Pets & animals",
              icon: "🐾",
            },
          ],
        },
      ],
    },
    // Screen 3: Companionship
    {
      id: "companionship_screen",
      title: "Who would you like to do activities with?",
      questions: [
        {
          id: "companionship",
          type: "radio",
          label: "Who would you like to do activities with?",
          required: true,
          options: [
            {
              id: "alone",
              label: "On my own",
              icon: "🧑",
            },
            {
              id: "withfriend",
              label: "With a partner or friend",
              icon: "👫",
            },
            {
              id: "newpeople",
              label: "Group activities (meeting new people)",
              icon: "👥",
            },
            {
              id: "mix",
              label: "A mix of group and solo",
              icon: "🔄",
            },
          ],
        },
      ],
    },
    // Screen 4: Cadence
    {
      id: "cadence_screen",
      title: "What type of activity are you looking for?",
      questions: [
        {
          id: "cadence",
          type: "radio",
          label: "What type of activity are you looking for?",
          required: true,
          options: [
            {
              id: "oneoff",
              label: "One-off events or experiences",
              icon: "1️⃣",
            },
            {
              id: "ongoing",
              label: "Ongoing / regular activities",
              icon: "🔁",
            },
            {
              id: "both",
              label: "Both one-off and ongoing",
              icon: "🔀",
            },
          ],
        },
      ],
    },
    // Screen 5: Time Availability
    {
      id: "time_availability_screen",
      title: "How much time can you dedicate to activities each week?",
      questions: [
        {
          id: "time_availability",
          type: "radio",
          label: "How much time can you dedicate to activities each week?",
          required: true,
          options: [
            {
              id: "few_hours",
              label: "A few hours",
              icon: "⏰",
            },
            {
              id: "half_day",
              label: "Half a day",
              icon: "🕐",
            },
            {
              id: "day_plus",
              label: "A full day or more",
              icon: "📆",
            },
            {
              id: "flexible",
              label: "I'm flexible",
              icon: "🤷",
            },
          ],
        },
      ],
    },
    // Screen 6: Life Stage
    {
      id: "life_stage_screen",
      title: "Which best describes your current situation?",
      questions: [
        {
          id: "life_stage",
          type: "radio",
          label: "Which best describes your current situation?",
          required: true,
          options: [
            {
              id: "working",
              label: "Still working",
              icon: "💼",
            },
            {
              id: "semi_retired",
              label: "Semi-retired",
              icon: "⏳",
            },
            {
              id: "recently_retired",
              label: "Recently retired",
              icon: "🎊",
            },
            {
              id: "retired_years",
              label: "Retired for a few years or more",
              icon: "🏖️",
            },
            {
              id: "other",
              label: "Other",
              icon: "✨",
            },
          ],
        },
      ],
    },
    // Screen 7: Age
    {
      id: "age_screen",
      title: "What is your age bracket?",
      questions: [
        {
          id: "age",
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
    // Screen 8: Gender
    {
      id: "gender_screen",
      title: "How do you identify your gender?",
      questions: [
        {
          id: "gender",
          type: "radio",
          label: "How do you identify your gender?",
          required: true,
          options: [
            { id: "woman", label: "Woman" },
            { id: "man", label: "Man" },
            { id: "non_binary", label: "Non-binary" },
            { id: "prefer_not_to_say", label: "Prefer not to say" },
          ],
        },
      ],
    },
    // Screen 9: Mobility
    {
      id: "mobility_screen",
      title: "How would you describe your mobility?",
      questions: [
        {
          id: "mobility",
          type: "radio",
          label: "How would you describe your mobility?",
          required: true,
          has_other_text: true,
          options: [
            {
              id: "fully_active",
              label: "Fully active – no limitations",
              icon: "🏃",
            },
            {
              id: "prefer_gentle",
              label: "I prefer gentle or low-impact activities",
              icon: "🚶",
            },
            {
              id: "some_limitations",
              label: "I have some mobility limitations",
              icon: "🦯",
            },
            {
              id: "mobility_aid",
              label: "I use a mobility aid (e.g., walker, wheelchair)",
              icon: "♿",
            },
          ],
        },
      ],
    },
    // Screen 10: Living Situation
    {
      id: "living_situation_screen",
      title: "What is your current living situation?",
      questions: [
        {
          id: "living_situation",
          type: "radio",
          label: "What is your current living situation?",
          required: true,
          options: [
            {
              id: "alone",
              label: "I live alone",
              icon: "🏠",
            },
            {
              id: "partner",
              label: "I live with a partner",
              icon: "👫",
            },
            {
              id: "family",
              label: "I live with family",
              icon: "👨‍👩‍👧",
            },
            {
              id: "others",
              label: "I live with others (e.g., shared housing, care facility)",
              icon: "🏘️",
            },
          ],
        },
      ],
    },
    // Screen 11: Budget
    {
      id: "budget_screen",
      title: "What's your budget for activities?",
      questions: [
        {
          id: "budget",
          type: "radio",
          label: "What's your budget for activities?",
          required: true,
          options: [
            {
              id: "free_only",
              label: "Free activities only",
              icon: "🆓",
            },
            {
              id: "low_cost",
              label: "Under $50 per activity",
              icon: "💵",
            },
            {
              id: "flexible",
              label: "Budget is not a concern",
              icon: "💰",
            },
          ],
        },
      ],
    },
    // Screen 12: Career
    {
      id: "career_screen",
      title: "What is your current or favourite past job?",
      subtitle: "This helps us personalise your recommendations",
      questions: [
        {
          id: "career",
          type: "text",
          label: "What is your current or favourite past job?",
          required: false,
          placeholder: "e.g., Teacher, Engineer, Nurse...",
        },
      ],
    },
    // Screen 13: Contact details (name, email, suburb, terms)
    {
      id: "contact_screen",
      title: "Almost done! Tell us how to reach you.",
      questions: [
        {
          id: "name",
          type: "text",
          label: "What's your first name?",
          required: true,
          placeholder: "Your first name",
        },
        {
          id: "email",
          type: "email",
          label: "Email address",
          required: true,
          placeholder: "your@email.com",
        },
        {
          id: "suburb",
          type: "text",
          label: "What suburb do you live in?",
          required: true,
          placeholder: "e.g., Richmond, VIC",
        },
        {
          id: "terms",
          type: "checkbox",
          label: "I agree to the terms and conditions and privacy policy",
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
    category: "discovery",
    supportsInAppResults: true,
    supportsWeeklyEmails: true,
  },
};
