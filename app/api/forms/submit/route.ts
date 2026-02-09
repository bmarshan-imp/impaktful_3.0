/**
 * Form Submission API Route
 *
 * Handles form submissions and triggers the in-app recommendation pipeline
 * for supported forms.
 */

import { NextRequest, NextResponse } from "next/server";
import { FORM_SLUGS } from "@/lib/constants/forms";

/**
 * Checks if a form slug supports in-app recommendations.
 */
function supportsInAppRecommendations(formSlug: string): boolean {
  return (
    formSlug === FORM_SLUGS.ACTIVITY_FINDER ||
    formSlug === FORM_SLUGS.EVENT_FINDER ||
    formSlug === FORM_SLUGS.DISCOVERY_FINDER
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formSlug, answers, userId } = body;

    if (!formSlug || !answers) {
      return NextResponse.json(
        { error: "Missing required fields: formSlug, answers" },
        { status: 400 }
      );
    }

    // Store submission
    const submissionId = crypto.randomUUID();
    const submission = {
      id: submissionId,
      formSlug,
      answers,
      userId,
      createdAt: new Date().toISOString(),
    };

    // TODO: Persist submission to database

    // Trigger in-app pipeline if supported
    if (supportsInAppRecommendations(formSlug)) {
      // TODO: Trigger pipeline via Inngest or direct execution
      console.log(
        `[FormSubmit] Triggering in-app pipeline for ${formSlug}:${submissionId}`
      );
    }

    return NextResponse.json({
      success: true,
      submissionId,
      supportsInAppResults: supportsInAppRecommendations(formSlug),
    });
  } catch (error) {
    console.error("[FormSubmit] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
