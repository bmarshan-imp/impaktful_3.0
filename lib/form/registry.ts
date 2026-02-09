/**
 * Form Registry
 *
 * Central registry of all form definitions. Discovery Finder is listed first
 * as the primary/recommended form, with legacy forms following.
 */

import { FormDefinition } from "./types";
import { discoveryFinderFormDef } from "./discovery-finder-spec";
import { activityFinderFormDef } from "./activity-finder-spec";
import { eventFinderFormDef } from "./event-finder-spec";

export const formRegistry: Record<string, FormDefinition> = {
  [discoveryFinderFormDef.slug]: discoveryFinderFormDef,
  [activityFinderFormDef.slug]: activityFinderFormDef,
  [eventFinderFormDef.slug]: eventFinderFormDef,
};

export function getFormDefinition(slug: string): FormDefinition | undefined {
  return formRegistry[slug];
}

export function getAllFormSlugs(): string[] {
  return Object.keys(formRegistry);
}

export function getAllFormDefinitions(): FormDefinition[] {
  return Object.values(formRegistry);
}
