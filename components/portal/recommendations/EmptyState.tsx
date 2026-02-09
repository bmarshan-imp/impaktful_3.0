/**
 * Recommendations Empty State
 *
 * Shown when a user hasn't yet completed a finder form.
 * Directs them to the appropriate form.
 */

import { FORM_TYPES } from "@/lib/constants/forms";

type FormType =
  | typeof FORM_TYPES.ACTIVITY_FINDER
  | typeof FORM_TYPES.EVENT_FINDER
  | typeof FORM_TYPES.DISCOVERY_FINDER;

interface EmptyStateProps {
  formType: FormType;
}

export function EmptyState({ formType }: EmptyStateProps) {
  const formLinks: Record<string, { href: string; label: string }> = {
    [FORM_TYPES.ACTIVITY_FINDER]: {
      href: "/forms/activity_finder_v1",
      label: "Take the Activity Finder",
    },
    [FORM_TYPES.EVENT_FINDER]: {
      href: "/forms/event_finder_v1",
      label: "Take the Event Finder",
    },
    [FORM_TYPES.DISCOVERY_FINDER]: {
      href: "/forms/discovery_finder_v1",
      label: "Take the Activity Finder",
    },
  };

  const link = formLinks[formType] ?? formLinks[FORM_TYPES.DISCOVERY_FINDER];

  return (
    <div className="text-center py-16">
      <h2 className="text-xl font-semibold mb-4">
        No recommendations yet
      </h2>
      <p className="text-gray-600 mb-8">
        Complete the finder to get personalized recommendations.
      </p>
      <a
        href={link.href}
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
      >
        {link.label}
      </a>
    </div>
  );
}
