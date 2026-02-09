/**
 * Portal Recommendations API Route
 *
 * Returns recommendations for authenticated portal users filtered
 * by form type.
 */

import { NextRequest, NextResponse } from "next/server";
import { FORM_TYPES } from "@/lib/constants/forms";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const formTypeParam = searchParams.get("formType");

    // Validate form type
    if (
      formTypeParam &&
      formTypeParam !== FORM_TYPES.ACTIVITY_FINDER &&
      formTypeParam !== FORM_TYPES.EVENT_FINDER &&
      formTypeParam !== FORM_TYPES.DISCOVERY_FINDER
    ) {
      return NextResponse.json(
        { error: "Invalid form type" },
        { status: 400 }
      );
    }

    // TODO: Fetch recommendations from database based on user and form type
    const recommendations: unknown[] = [];

    return NextResponse.json({
      recommendations,
      formType: formTypeParam,
    });
  } catch (error) {
    console.error("[PortalRecommendations] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
