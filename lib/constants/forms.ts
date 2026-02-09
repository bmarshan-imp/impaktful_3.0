/**
 * Form Constants
 *
 * Central location for form type identifiers and slug mappings.
 */

export const FORM_TYPES = {
  ACTIVITY_FINDER: "activity_finder",
  EVENT_FINDER: "event_finder",
  DISCOVERY_FINDER: "discovery_finder",
} as const;

export const FORM_SLUGS = {
  ACTIVITY_FINDER: "activity_finder_v1",
  EVENT_FINDER: "event_finder_v1",
  DISCOVERY_FINDER: "discovery_finder_v1",
} as const;

/**
 * Maps a form type (e.g. "activity_finder") to its current slug (e.g. "activity_finder_v1").
 */
export function getFormSlugFromType(
  formType: string
): string | undefined {
  switch (formType) {
    case FORM_TYPES.ACTIVITY_FINDER:
      return FORM_SLUGS.ACTIVITY_FINDER;
    case FORM_TYPES.EVENT_FINDER:
      return FORM_SLUGS.EVENT_FINDER;
    case FORM_TYPES.DISCOVERY_FINDER:
      return FORM_SLUGS.DISCOVERY_FINDER;
    default:
      return undefined;
  }
}

/**
 * Maps a form slug (e.g. "activity_finder_v1") to its type (e.g. "activity_finder").
 */
export function getFormTypeFromSlug(
  formSlug: string
): string | undefined {
  switch (formSlug) {
    case FORM_SLUGS.ACTIVITY_FINDER:
      return FORM_TYPES.ACTIVITY_FINDER;
    case FORM_SLUGS.EVENT_FINDER:
      return FORM_TYPES.EVENT_FINDER;
    case FORM_SLUGS.DISCOVERY_FINDER:
      return FORM_TYPES.DISCOVERY_FINDER;
    default:
      return undefined;
  }
}
