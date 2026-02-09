/**
 * Admin Product User Portal Data API Route
 *
 * Returns detailed portal data for a specific product user,
 * including all form submissions and preference sets.
 */

import { NextRequest, NextResponse } from "next/server";

interface RouteParams {
  params: { id: string };
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;

    // TODO: Fetch user from database
    // const user = await findUserById(id);
    // if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // TODO: Fetch all submissions and preferences from database
    // For now, return structured placeholder

    // Filter submissions by form type
    const allSubmissions: unknown[] = []; // placeholder

    const activityFinderSubmissions = (allSubmissions as { formSlug: string }[]).filter(
      (s) => s.formSlug === "activity_finder_v1"
    );
    const eventFinderSubmissions = (allSubmissions as { formSlug: string }[]).filter(
      (s) => s.formSlug === "event_finder_v1"
    );
    const discoveryFinderSubmissions = (allSubmissions as { formSlug: string }[]).filter(
      (s) => s.formSlug === "discovery_finder_v1"
    );

    // Filter preference sets
    const allPreferences: unknown[] = []; // placeholder

    const activityFinderPreferences = (allPreferences as { formSlug: string }[]).filter(
      (p) => p.formSlug === "activity_finder_v1"
    );
    const eventFinderPreferences = (allPreferences as { formSlug: string }[]).filter(
      (p) => p.formSlug === "event_finder_v1"
    );
    const discoveryFinderPreferences = (allPreferences as { formSlug: string }[]).filter(
      (p) => p.formSlug === "discovery_finder_v1"
    );

    // Get latest preference for each form type
    const latestActivityFinderPrefs =
      activityFinderPreferences.length > 0
        ? activityFinderPreferences[activityFinderPreferences.length - 1]
        : null;
    const latestEventFinderPrefs =
      eventFinderPreferences.length > 0
        ? eventFinderPreferences[eventFinderPreferences.length - 1]
        : null;
    const latestDiscoveryFinderPrefs =
      discoveryFinderPreferences.length > 0
        ? discoveryFinderPreferences[discoveryFinderPreferences.length - 1]
        : null;

    return NextResponse.json({
      userId: id,
      activityFinder: {
        submissions: activityFinderSubmissions,
        preferenceSets: activityFinderPreferences,
        currentPreferences: latestActivityFinderPrefs,
      },
      eventFinder: {
        submissions: eventFinderSubmissions,
        preferenceSets: eventFinderPreferences,
        currentPreferences: latestEventFinderPrefs,
      },
      discoveryFinder: {
        submissions: discoveryFinderSubmissions,
        preferenceSets: discoveryFinderPreferences,
        currentPreferences: latestDiscoveryFinderPrefs,
      },
    });
  } catch (error) {
    console.error("[AdminPortalData] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
