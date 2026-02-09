/**
 * Sync Pipeline Trigger
 *
 * Triggers the synchronous recommendation pipeline for forms that
 * support immediate in-app results.
 */

import { FORM_SLUGS } from "@/lib/constants/forms";
import { executeInAppPipeline, PipelineResult } from "./in-app-pipeline-service";

/**
 * Forms that support the synchronous pipeline trigger.
 */
const SUPPORTED_PIPELINE_FORMS = [
  FORM_SLUGS.DISCOVERY_FINDER,
  FORM_SLUGS.ACTIVITY_FINDER,
  FORM_SLUGS.EVENT_FINDER,
];

/**
 * Triggers the recommendation pipeline synchronously for a form submission.
 * Returns null if the form doesn't support sync pipeline.
 */
export async function triggerSyncPipeline(
  formSlug: string,
  submissionId: string,
  answers: Record<string, unknown>
): Promise<PipelineResult | null> {
  if (!SUPPORTED_PIPELINE_FORMS.includes(formSlug)) {
    console.log(
      `[SyncPipeline] Form ${formSlug} does not support sync pipeline`
    );
    return null;
  }

  console.log(
    `[SyncPipeline] Triggering sync pipeline for ${formSlug}:${submissionId}`
  );

  return executeInAppPipeline(formSlug, submissionId, answers);
}
