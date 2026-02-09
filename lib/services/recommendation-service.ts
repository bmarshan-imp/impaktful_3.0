/**
 * Recommendation Service
 *
 * Handles on-demand recommendation triggers for portal users.
 */

import type { ProductUser } from "@/lib/repositories/product-user-repository";

/**
 * Triggers an on-demand recommendation refresh for a user.
 * Checks that the user has completed the relevant form before triggering.
 */
export async function triggerOnDemandRecommendation(
  user: ProductUser,
  formSlug: string
): Promise<{ triggered: boolean; reason?: string }> {
  // Check if user has filled the form
  const hasForm =
    (formSlug === "activity_finder_v1" && user.hasActivityFinderSubmission) ||
    (formSlug === "event_finder_v1" && user.hasEventFinderSubmission) ||
    (formSlug === "discovery_finder_v1" && user.hasActivityFinderSubmission);

  if (!hasForm) {
    return {
      triggered: false,
      reason: `User has not completed form: ${formSlug}`,
    };
  }

  // TODO: Trigger the recommendation pipeline
  console.log(
    `[RecommendationService] Triggering on-demand for user ${user.id}, form ${formSlug}`
  );

  return { triggered: true };
}
