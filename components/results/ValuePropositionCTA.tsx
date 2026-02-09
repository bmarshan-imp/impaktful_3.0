/**
 * Value Proposition CTA
 *
 * Call-to-action component shown on results pages, encouraging users
 * to retake the finder for updated recommendations.
 */

export function ValuePropositionCTA() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 text-center">
      <h2 className="text-xl font-semibold mb-3">
        Want different recommendations?
      </h2>
      <p className="text-gray-600 mb-6">
        Your preferences may have changed. Take the finder again to get
        fresh, personalised suggestions.
      </p>
      <a
        href="/forms/discovery_finder_v1"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Try the Activity Finder again
      </a>
    </div>
  );
}
