/**
 * Product User Service
 *
 * Business logic layer for product user operations.
 */

import type { ProductUser } from "@/lib/repositories/product-user-repository";

/**
 * Checks if a user has filled a specific form.
 * Discovery Finder checks hasActivityFinderSubmission (same column).
 */
export function hasFilledForm(
  user: ProductUser,
  formSlug: string
): boolean {
  switch (formSlug) {
    case "discovery_finder_v1":
      return user.hasActivityFinderSubmission;
    case "activity_finder_v1":
      return user.hasActivityFinderSubmission;
    case "event_finder_v1":
      return user.hasEventFinderSubmission;
    default:
      return false;
  }
}
