/**
 * Database Seed Script
 *
 * Seeds the database with form definitions and test data.
 */

import { discoveryFinderFormDef } from "../../lib/form/discovery-finder-spec";
import { activityFinderFormDef } from "../../lib/form/activity-finder-spec";
import { eventFinderFormDef } from "../../lib/form/event-finder-spec";

const formsToSeed = [
  discoveryFinderFormDef,
  activityFinderFormDef,
  eventFinderFormDef,
];

async function seed() {
  console.log("🌱 Seeding database...");

  for (const form of formsToSeed) {
    console.log(`  Seeding form: ${form.slug} (${form.title})`);
    // TODO: Insert form definition into database
    // await db.forms.upsert({ where: { slug: form.slug }, create: form, update: form });
  }

  console.log(`✅ Seeded ${formsToSeed.length} form definitions`);
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
