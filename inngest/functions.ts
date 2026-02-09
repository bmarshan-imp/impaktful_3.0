/**
 * Inngest Functions
 *
 * Background job definitions for async processing including
 * recommendation pipelines, email sends, and data sync.
 */

// ---------------------------------------------------------------------------
// In-App Pipeline
// ---------------------------------------------------------------------------

/**
 * Forms that support the in-app recommendation pipeline.
 * Uses string literals (not FORM_SLUGS constants) because Inngest
 * serializes these values.
 */
const IN_APP_PIPELINE_FORMS = [
  "discovery_finder_v1",
  "activity_finder_v1",
  "event_finder_v1",
];

export function createInAppPipelineFunction() {
  return {
    id: "in-app-pipeline",
    name: "In-App Recommendation Pipeline",
    handler: async ({
      event,
    }: {
      event: {
        data: { formSlug: string; submissionId: string; answers: Record<string, unknown> };
      };
    }) => {
      const { formSlug, submissionId, answers } = event.data;

      if (!IN_APP_PIPELINE_FORMS.includes(formSlug)) {
        console.log(
          `[Inngest] Form ${formSlug} does not support in-app pipeline`
        );
        return { skipped: true };
      }

      console.log(
        `[Inngest] Running in-app pipeline for ${formSlug}:${submissionId}`
      );

      // TODO: Import and call executeInAppPipeline
      return { success: true, submissionId };
    },
  };
}

// ---------------------------------------------------------------------------
// Weekly Email Pipeline
// ---------------------------------------------------------------------------

export function createWeeklyEmailFunction() {
  return {
    id: "weekly-email-pipeline",
    name: "Weekly Email Recommendations",
    handler: async () => {
      // TODO: Implement weekly email pipeline
      return { success: true };
    },
  };
}

// ---------------------------------------------------------------------------
// Supported Pipeline Forms (for general pipeline processing)
// ---------------------------------------------------------------------------

/**
 * All forms that have any pipeline support (in-app or email).
 * String literals for Inngest serialization.
 */
const SUPPORTED_PIPELINE_FORMS = [
  "discovery_finder_v1",
  "activity_finder_v1",
  "event_finder_v1",
];

export function createGeneralPipelineFunction() {
  return {
    id: "general-pipeline",
    name: "General Pipeline Processor",
    handler: async ({
      event,
    }: {
      event: { data: { formSlug: string; submissionId: string } };
    }) => {
      const { formSlug, submissionId } = event.data;

      if (!SUPPORTED_PIPELINE_FORMS.includes(formSlug)) {
        console.log(`[Inngest] Form ${formSlug} not in supported pipeline forms`);
        return { skipped: true };
      }

      console.log(
        `[Inngest] General pipeline for ${formSlug}:${submissionId}`
      );

      // TODO: Implement general pipeline processing
      return { success: true, submissionId };
    },
  };
}

// Export all functions for Inngest registration
export const inngestFunctions = [
  createInAppPipelineFunction(),
  createWeeklyEmailFunction(),
  createGeneralPipelineFunction(),
];
