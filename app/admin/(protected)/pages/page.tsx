/**
 * Admin Pages Management
 *
 * Admin interface for viewing and managing form submissions.
 */

"use client";

const FORM_SLUGS = [
  { value: "discovery_finder_v1", label: "Discovery Finder V1" },
  { value: "activity_finder_v1", label: "Activity Finder V1" },
  { value: "event_finder_v1", label: "Event Finder V1" },
];

export default function AdminPagesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Form Submissions</h1>

      <div className="mb-6">
        <label htmlFor="form-slug" className="block text-sm font-medium mb-2">
          Filter by form
        </label>
        <select
          id="form-slug"
          className="border rounded-lg px-3 py-2"
          defaultValue=""
        >
          <option value="">All forms</option>
          {FORM_SLUGS.map((form) => (
            <option key={form.value} value={form.value}>
              {form.label}
            </option>
          ))}
        </select>
      </div>

      {/* TODO: Render submissions table */}
      <div className="text-center py-12 text-gray-400">
        <p>Select a form to view submissions</p>
      </div>
    </div>
  );
}
