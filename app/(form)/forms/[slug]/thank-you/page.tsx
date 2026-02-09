/**
 * Form Thank You Page
 *
 * Shows a thank-you message after form submission, with form-specific
 * messaging based on form type.
 */

import { FORM_SLUGS } from "@/lib/constants/forms";

// Maps form slugs to their activity type labels for the thank-you message
const FORM_TYPE_MAP: Record<string, string> = {
  [FORM_SLUGS.ACTIVITY_FINDER]: "activity",
  [FORM_SLUGS.EVENT_FINDER]: "event",
  [FORM_SLUGS.DISCOVERY_FINDER]: "activity",
};

interface ThankYouPageProps {
  params: { slug: string };
  searchParams: { submissionId?: string };
}

export default function ThankYouPage({
  params,
  searchParams,
}: ThankYouPageProps) {
  const { slug } = params;
  const { submissionId } = searchParams;
  const formType = FORM_TYPE_MAP[slug] ?? "activity";

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-bold mb-4">Thank you!</h1>
      <p className="text-lg text-gray-600 mb-8">
        We&apos;re finding the best {formType} recommendations for you.
        {submissionId && (
          <span className="block mt-2 text-sm text-gray-400">
            Reference: {submissionId}
          </span>
        )}
      </p>
      {submissionId && (
        <a
          href={`/results/${submissionId}`}
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          View your recommendations
        </a>
      )}
    </div>
  );
}
