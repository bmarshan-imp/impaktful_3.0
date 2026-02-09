/**
 * Recommendation Service
 *
 * Handles on-demand recommendation triggers for portal users.
 */

import type { ProductUser } from "@/lib/repositories/product-user-repository";
import { FORM_SLUGS } from "@/lib/constants/forms";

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
    (formSlug === FORM_SLUGS.ACTIVITY_FINDER && user.hasActivityFinderSubmission) ||
    (formSlug === FORM_SLUGS.EVENT_FINDER && user.hasEventFinderSubmission) ||
    (formSlug === FORM_SLUGS.DISCOVERY_FINDER && user.hasActivityFinderSubmission);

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
