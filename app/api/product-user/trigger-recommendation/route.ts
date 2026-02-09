/**
 * Trigger Recommendation API Route
 *
 * Allows authenticated users to trigger an on-demand recommendation refresh.
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { triggerOnDemandRecommendation } from "@/lib/services/recommendation-service";
import { findUserById } from "@/lib/repositories/product-user-repository";

const requestSchema = z.object({
  userId: z.string(),
  formSlug: z.enum([
    "activity_finder_v1",
    "event_finder_v1",
    "discovery_finder_v1",
  ]),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { userId, formSlug } = parsed.data;
    const user = await findUserById(userId);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const result = await triggerOnDemandRecommendation(user, formSlug);

    return NextResponse.json(result);
  } catch (error) {
    console.error("[TriggerRecommendation] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
