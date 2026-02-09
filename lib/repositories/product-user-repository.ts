/**
 * Product User Repository
 *
 * Manages product user data including form submission linkage
 * and latest submission tracking.
 */

import { FORM_SLUGS } from "@/lib/constants/forms";

export interface ProductUser {
  id: string;
  email: string;
  hasActivityFinderSubmission: boolean;
  hasEventFinderSubmission: boolean;
  latestActivityFinderSubmissionId?: string;
  latestEventFinderSubmissionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Links a form submission to a product user.
 *
 * Discovery Finder sets BOTH hasActivityFinderSubmission AND
 * hasEventFinderSubmission to true, and BOTH latest*SubmissionId fields.
 * This dual-flag strategy is required because no hasDiscoveryFinderSubmission
 * DB column exists.
 */
export async function linkSubmission(
  userId: string,
  formSlug: string,
  submissionId: string
): Promise<void> {
  switch (formSlug) {
    case FORM_SLUGS.DISCOVERY_FINDER:
      // CRITICAL: Discovery Finder sets BOTH flags and BOTH latest IDs
      // because there is no hasDiscoveryFinderSubmission column.
      await updateUser(userId, {
        hasActivityFinderSubmission: true,
        hasEventFinderSubmission: true,
        latestActivityFinderSubmissionId: submissionId,
        latestEventFinderSubmissionId: submissionId,
      });
      break;

    case FORM_SLUGS.ACTIVITY_FINDER:
      await updateUser(userId, {
        hasActivityFinderSubmission: true,
        latestActivityFinderSubmissionId: submissionId,
      });
      break;

    case FORM_SLUGS.EVENT_FINDER:
      await updateUser(userId, {
        hasEventFinderSubmission: true,
        latestEventFinderSubmissionId: submissionId,
      });
      break;

    default:
      console.warn(
        `[ProductUserRepo] Unknown form slug for linkSubmission: ${formSlug}`
      );
  }
}

/**
 * Gets the latest submission ID for a given form slug.
 * Discovery Finder reads latestActivityFinderSubmissionId.
 */
export async function getLatestSubmission(
  user: ProductUser,
  formSlug: string
): Promise<string | undefined> {
  switch (formSlug) {
    case FORM_SLUGS.DISCOVERY_FINDER:
      return user.latestActivityFinderSubmissionId;
    case FORM_SLUGS.ACTIVITY_FINDER:
      return user.latestActivityFinderSubmissionId;
    case FORM_SLUGS.EVENT_FINDER:
      return user.latestEventFinderSubmissionId;
    default:
      return undefined;
  }
}

// ---------------------------------------------------------------------------
// Database helpers (stubs — implementation depends on ORM/database layer)
// ---------------------------------------------------------------------------

async function updateUser(
  _userId: string,
  _updates: Partial<ProductUser>
): Promise<void> {
  // TODO: Implement database update
  console.log(`[ProductUserRepo] Updating user ${_userId}:`, _updates);
}

export async function findUserByEmail(
  _email: string
): Promise<ProductUser | null> {
  // TODO: Implement database lookup
  return null;
}

export async function findUserById(
  _id: string
): Promise<ProductUser | null> {
  // TODO: Implement database lookup
  return null;
}
