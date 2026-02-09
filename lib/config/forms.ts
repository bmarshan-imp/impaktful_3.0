/**
 * Form Configuration
 *
 * Runtime configuration for each form type, including display names,
 * feature flags, and routing paths.
 */

export interface FormConfig {
  slug: string;
  displayName: string;
  supportsWeeklyEmails: boolean;
  editPath: string;
}

export const FORM_CONFIG: Record<string, FormConfig> = {
  activity_finder: {
    slug: "activity_finder_v1",
    displayName: "Activity Finder",
    supportsWeeklyEmails: true,
    editPath: "/portal/activity-finder/edit",
  },
  event_finder: {
    slug: "event_finder_v1",
    displayName: "Event Finder",
    supportsWeeklyEmails: false,
    editPath: "/portal/event-finder/edit",
  },
  discovery_finder: {
    slug: "discovery_finder_v1",
    displayName: "Activity Finder",
    supportsWeeklyEmails: true,
    editPath: "/portal/activity-finder/edit",
  },
};

export function getFormConfig(formType: string): FormConfig | undefined {
  return FORM_CONFIG[formType];
}
