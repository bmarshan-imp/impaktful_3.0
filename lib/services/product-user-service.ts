/**
 * Product User Service
 *
 * Business logic layer for product user operations.
 */

import type { ProductUser } from "@/lib/repositories/product-user-repository";
import { FORM_SLUGS } from "@/lib/constants/forms";

/**
 * Checks if a user has filled a specific form.
 * Discovery Finder checks hasActivityFinderSubmission (same column).
 */
export function hasFilledForm(
  user: ProductUser,
  formSlug: string
): boolean {
  switch (formSlug) {
    case FORM_SLUGS.DISCOVERY_FINDER:
      return user.hasActivityFinderSubmission;
    case FORM_SLUGS.ACTIVITY_FINDER:
      return user.hasActivityFinderSubmission;
    case FORM_SLUGS.EVENT_FINDER:
      return user.hasEventFinderSubmission;
    default:
      return false;
  }
}
