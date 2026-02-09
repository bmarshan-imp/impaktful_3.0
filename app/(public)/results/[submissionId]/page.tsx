/**
 * Results Page
 *
 * Public-facing results page for a form submission, showing
 * recommended activities or events.
 */

import { FORM_SLUGS } from "@/lib/constants/forms";

// Maps form slugs to their activity type labels
const FORM_TYPE_MAP: Record<string, string> = {
  [FORM_SLUGS.ACTIVITY_FINDER]: "activity",
  [FORM_SLUGS.EVENT_FINDER]: "event",
  [FORM_SLUGS.DISCOVERY_FINDER]: "activity",
};

interface ResultsPageProps {
  params: { submissionId: string };
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { submissionId } = params;

  // TODO: Fetch submission and recommendations from database
  const submission = null; // placeholder
  const formSlug = submission
    ? (submission as { formSlug: string }).formSlug
    : "discovery_finder_v1";
  const formType = FORM_TYPE_MAP[formSlug] ?? "activity";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">
        Your {formType} recommendations
      </h1>
      <p className="text-gray-600 mb-8">
        Based on your preferences, here are our top picks for you.
      </p>

      {/* TODO: Render recommendation cards */}
      <div className="text-center py-12 text-gray-400">
        <p>Loading recommendations for {submissionId}...</p>
      </div>
    </div>
  );
}
