/**
 * Recommendations Client Component
 *
 * Client-side component that fetches and displays recommendations,
 * or shows an empty state if the user hasn't completed a finder.
 */

"use client";

import { FORM_TYPES } from "@/lib/constants/forms";
import { EmptyState } from "@/components/portal/recommendations/EmptyState";

type FormType =
  | typeof FORM_TYPES.ACTIVITY_FINDER
  | typeof FORM_TYPES.EVENT_FINDER
  | typeof FORM_TYPES.DISCOVERY_FINDER;

interface RecommendationsClientProps {
  formType: FormType;
  hasCompletedFinder: boolean;
}

export default function RecommendationsClient({
  formType,
  hasCompletedFinder,
}: RecommendationsClientProps) {
  if (!hasCompletedFinder) {
    return <EmptyState formType={formType} />;
  }

  return (
    <div>
      {/* TODO: Fetch and render recommendations */}
      <div className="text-center py-12 text-gray-400">
        <p>Loading recommendations for {formType}...</p>
      </div>
    </div>
  );
}
