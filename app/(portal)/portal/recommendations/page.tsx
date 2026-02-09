/**
 * Portal Recommendations Page
 *
 * Shows personalized recommendations for authenticated users in the portal.
 * Filters by form type and checks if the user has completed a finder.
 */

import { FORM_TYPES } from "@/lib/constants/forms";
import RecommendationsClient from "./RecommendationsClient";

// Simulated user type — in production this comes from the database
interface PortalUser {
  hasActivityFinderSubmission: boolean;
  hasEventFinderSubmission: boolean;
}

/**
 * Checks if a user has completed a finder form for the given form type.
 * Discovery Finder uses hasActivityFinderSubmission (same as Activity Finder).
 */
function getHasCompletedFinder(
  user: PortalUser,
  formType: string
): boolean {
  switch (formType) {
    case FORM_TYPES.EVENT_FINDER:
      return user.hasEventFinderSubmission;
    case FORM_TYPES.ACTIVITY_FINDER:
    case FORM_TYPES.DISCOVERY_FINDER:
    default:
      return user.hasActivityFinderSubmission;
  }
}

interface RecommendationsPageProps {
  searchParams: { formType?: string };
}

export default async function RecommendationsPage({
  searchParams,
}: RecommendationsPageProps) {
  const formType = searchParams.formType ?? FORM_TYPES.DISCOVERY_FINDER;

  // Validate form type
  const validFormTypes = [
    FORM_TYPES.ACTIVITY_FINDER,
    FORM_TYPES.EVENT_FINDER,
    FORM_TYPES.DISCOVERY_FINDER,
  ];

  const resolvedFormType = validFormTypes.includes(formType)
    ? formType
    : FORM_TYPES.DISCOVERY_FINDER;

  // TODO: Get the actual user from session/auth
  const user: PortalUser = {
    hasActivityFinderSubmission: false,
    hasEventFinderSubmission: false,
  };

  const hasCompleted = getHasCompletedFinder(user, resolvedFormType);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Your Recommendations</h1>
      <RecommendationsClient
        formType={resolvedFormType as typeof FORM_TYPES.ACTIVITY_FINDER | typeof FORM_TYPES.EVENT_FINDER | typeof FORM_TYPES.DISCOVERY_FINDER}
        hasCompletedFinder={hasCompleted}
      />
    </div>
  );
}
