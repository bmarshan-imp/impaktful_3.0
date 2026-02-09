/**
 * Form Page Client Component
 *
 * Client-side form renderer that loads the form definition and handles
 * progressive screen navigation.
 */

"use client";

import { FORM_SLUGS } from "@/lib/constants/forms";

interface FormPageClientProps {
  slug: string;
  formDefinition: {
    slug: string;
    title: string;
    screens: unknown[];
  };
}

/**
 * Determines if a form slug supports in-app results (shown immediately
 * after submission rather than via email).
 */
function isInAppResultsForm(slug: string): boolean {
  return (
    slug === FORM_SLUGS.ACTIVITY_FINDER ||
    slug === FORM_SLUGS.EVENT_FINDER ||
    slug === FORM_SLUGS.DISCOVERY_FINDER
  );
}

export default function FormPageClient({
  slug,
  formDefinition,
}: FormPageClientProps) {
  const showInAppResults = isInAppResultsForm(slug);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">{formDefinition.title}</h1>
      {/* TODO: Render form screens progressively */}
      <div className="text-center py-12 text-gray-400">
        <p>Form: {slug}</p>
        <p>Screens: {formDefinition.screens.length}</p>
        <p>In-app results: {showInAppResults ? "Yes" : "No"}</p>
      </div>
    </div>
  );
}
