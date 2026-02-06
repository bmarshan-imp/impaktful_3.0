# Search Parameters Audit: N8N Activity Finder Flow

**Date:** 2026-02-06
**Scope:** Review whether all form fields collected by each webhook are being used in the search process (node "3. Generate Search Ideas" and downstream).

---

## 1. Summary of Findings

The search query generation prompt ("3. Generate Search Ideas") uses **9 fields**. However, **3 collected fields are never used in the search process at all**, and there are **inconsistencies across the 4 webhook versions** in how fields like `SpecialConsiderations` are enriched.

### Critical Issues

| # | Issue | Severity | Affected Webhooks |
|---|-------|----------|-------------------|
| 1 | `Time` (hours/week) collected but never used in search | Medium | All (v1.0, v2.0, v3.0, Events) |
| 2 | `locationPreference` collected but never used in search | Medium | Events only |
| 3 | `activationHelp` collected but never used in search | Low | Events only |
| 4 | Potential case mismatch: `ActivityCadence` vs `activityCadence` | High | All |
| 5 | v2.0 `SpecialConsiderations` missing Mood/Cost enrichment | High | v2.0 |
| 6 | v1.0 `SpecialConsiderations` missing Mood/Cost enrichment | High | v1.0 |
| 7 | v1.0 `Career` hardcoded as "Not provided" | Medium | v1.0 |
| 8 | v3.0 `SpecialConsiderations` missing `Accessibility (additional notes)` | Low | v3.0 |

---

## 2. Fields Used in "3. Generate Search Ideas"

The search query generation prompt explicitly references these fields from `$json`:

```
Age: {{ $json.Age }}
Gender: {{ $json.Gender }}
RetirementStatus: {{ $json.RetirementStatus }}
Goals: {{ $json.Goals }}
ActivityPreferences: {{ $json.ActivityPreferences }}
GroupOrSolo: {{ $json.GroupOrSolo }}
Career: {{ $json.Career }}
SpecialConsiderations: {{ $json.SpecialConsiderations }}
ActivityCadence: {{ $json.ActivityCadence }}
```

---

## 3. Field Collection by Webhook Version

### 3a. Events Webhook (1d → 2d. Set User Details Events)

| Output Field | Source Expression | In Search? |
|-------------|-------------------|------------|
| `Career` | `$json.body.answers.Job` | Yes |
| `userLocation` | `$json.body.answers.Suburb` | No (used in Broad Search) |
| `Email` | `$json.body.answers.Email` | No (email only) |
| `firstName` | `$json.body.answers.Name` | No (email only) |
| `Time` | `$json.body.answers.Timing` | **NO - NEVER USED IN SEARCH** |
| `Age` | `$json.body.answers.Age` | Yes |
| `RetirementStatus` | `$json.body.answers['Life Stage']` | Yes |
| `GroupOrSolo` | `$json.body.answers.Companions` | Yes |
| `ActivityPreferences` | `$json.body.answers.Categories` | Yes |
| `SpecialConsiderations` | Enriched: Mood + Cost + Accessibility + Accessibility notes | Yes |
| `Goals` | `$json.body.answers.Experience` | Yes |
| `Gender` | `$json.body.answers.Gender` | Yes |
| `locationPreference` | `$json.body.answers.Location` | **NO - NEVER USED IN SEARCH** |
| `activationHelp` | `$json.body.answers.Help` | **NO - NEVER USED IN SEARCH** |
| `activityCadence` | Hardcoded: `"A one-off event"` | Yes (but case mismatch) |

**SpecialConsiderations composition (GOLD STANDARD):**
```
The activities should be at {{ $json.body.answers.Mood }} pace,
with a rough cost of {{ $json.body.answers.Cost }} per event,
and the following special considerations:
{{ $json.body.answers.Accessibility }},
{{ $json.body.answers['Accessibility (additional notes)'] }}
```

### 3b. Webhook v3.0 (1b → 2b. Set User Details v3.0)

| Output Field | Source Expression | In Search? |
|-------------|-------------------|------------|
| `Career` | `body['What is your current or favourite past job?']` | Yes |
| `userLocation` | Postal/Zip + Suburb + Country | No (used in Broad Search) |
| `Email` | `body.Email` | No (email only) |
| `firstName` | `body["What's your first name?"]` | No (email only) |
| `Time` | `body['On average, how many hours per week...']` | **NO - NEVER USED** |
| `Age` | `body['What is your age bracket?']` | Yes |
| `RetirementStatus` | `body['Which best describes your current situation?']` | Yes |
| `GroupOrSolo` | `body['Who are you planning this activity for?']` | Yes |
| `ActivityPreferences` | 15 sub-questions combined into comma-separated string | Yes |
| `SpecialConsiderations` | Enriched: Pace + Cost + Accessibility (no additional notes) | Yes |
| `Goals` | `body['What kind of experience are you looking for?']` | Yes |
| `Gender` | `body['How do you identify your gender?']` | Yes |
| `activityCadence` | `body['What type of activity are you looking for?']` | Yes (case mismatch) |
| `locationPreference` | Hardcoded: `"Not specified"` | No |
| `activationHelp` | Hardcoded: `"Not specified"` | No |

**SpecialConsiderations composition:**
```
The activities should be at {{ body["To help us find the perfect fit, what's your preferred pace..."] }},
with a cost of roughly {{ body['Roughly how much could you afford for activities each week?'] }} per week,
and the following special considerations: {{ body['Do you have any specific accessibility requirements?'] }}
```

**Missing vs Events:** No `Accessibility (additional notes)` field.

### 3c. Webhook v2.0 (1a → 2a. Set User Details v2.0)

| Output Field | Source Expression | In Search? |
|-------------|-------------------|------------|
| `Career` | `body['What is your current or past job?']` | Yes |
| `userLocation` | Suburb + Postcode + Country | No (used in Broad Search) |
| `Email` | `body.Email` | No (email only) |
| `firstName` | `body['First Name']` | No (email only) |
| `Time` | `body['On average, how many hours per week...']` | **NO - NEVER USED** |
| `Age` | `body['What is your age bracket?']` | Yes |
| `RetirementStatus` | `body['Which best describes your current situation? (retirement stage)']` | Yes |
| `GroupOrSolo` | `body['Do you prefer group activities, solo activities...']` | Yes |
| `ActivityPreferences` | `body['What type of activity locations are most appealing to you?']` | Yes |
| `SpecialConsiderations` | Raw text only (NO Mood/Cost enrichment) | Yes (degraded) |
| `Goals` | `body['Which of the following goals are you most focused on right now?']` | Yes |
| `Gender` | `body['What is your gender?']` | Yes |
| `activityCadence` | `body['What type of activity are you looking for?']` | Yes (case mismatch) |
| `locationPreference` | Hardcoded: `"Not specified"` | No |
| `activationHelp` | Hardcoded: `"Not specified"` | No |

**SpecialConsiderations composition (DEGRADED):**
```
{{ body['Do you have any special considerations we should know about...'] }}
```

**Missing vs Events:** No Mood/pace, no Cost, no structured format at all.

### 3d. Webhook v1.0 (1c → 2c. Set User Details v1.0)

| Output Field | Source Expression | In Search? |
|-------------|-------------------|------------|
| `Career` | Hardcoded: `"Not provided"` | Yes (empty) |
| `userLocation` | Postal/Zip + Suburb + Country | No (used in Broad Search) |
| `Email` | `body.Email` | No (email only) |
| `firstName` | `body["What's your first name?"]` | No (email only) |
| `Time` | `body['On average, how many hours per week...']` | **NO - NEVER USED** |
| `Age` | `body['What is your age bracket?']` | Yes |
| `RetirementStatus` | `body['Which best describes your current situation?']` | Yes |
| `GroupOrSolo` | `body['Who are you planning this activity for?']` | Yes |
| `ActivityPreferences` | `body['What activity would you like to do?']` | Yes |
| `SpecialConsiderations` | Only accessibility (NO Mood/Cost) | Yes (degraded) |
| `Goals` | `body['Tell us why you are interested in or enjoy this activity']` | Yes |
| `Gender` | `body['How do you identify your gender?']` | Yes |
| `activityCadence` | `body['What type of activity are you looking for?']` | Yes (case mismatch) |
| `locationPreference` | Hardcoded: `"Not specified"` | No |
| `activationHelp` | Hardcoded: `"Not specified"` | No |

**SpecialConsiderations composition (DEGRADED):**
```
I have the following special considerations: {{ body['Do you have any specific accessibility requirements?'] }}
```

**Missing vs Events:** No Mood/pace, no Cost, no Career.

---

## 4. Downstream Field Usage (Beyond Search Query Generation)

### 6. Broad Search
- Uses: `activityPair` (from generated queries), `userLocation`, `activityCadence`
- Does NOT re-reference: Goals, Age, SpecialConsiderations, etc.

### 9. Generate Ranked Candidate List
- Uses: `Goals`, `ActivityPreferences`, `GroupOrSolo`, `SpecialConsiderations`, `Gender`, `Career`, `userLocation`, `activityCadence`
- Does NOT use: `Age`, `RetirementStatus`, `Time`

### 17. Activity Validator
- Uses: `userLocation`, `activityCadence`, activity name from loop
- Does NOT use: Any user profile fields for validation (only location/cadence matching)

### 21. Select Top 3 & Assemble
- Uses: `Goals`, `ActivityPreferences`, `GroupOrSolo`, `activityCadence`, `SpecialConsiderations`
- Does NOT use: `Age`, `Gender`, `Career`, `RetirementStatus`, `Time`

### 22. Email Formatter
- Uses: `firstName`, `Email`, `Age`, `RetirementStatus`, `userLocation`, `Time`, `ActivityPreferences`, `GroupOrSolo`, `activityCadence`, `Goals`, `SpecialConsiderations`
- Note: `Time` is displayed in the email but never influenced the search

---

## 5. Recommendations

### HIGH PRIORITY

#### 5.1 Fix `activityCadence` case mismatch
**Issue:** The "3. Generate Search Ideas" prompt references `{{ $json.ActivityCadence }}` (capital A), but all Set User Details nodes output `activityCadence` (lowercase a). This likely results in `undefined` being passed to the search prompt.

**Fix:** In node "3. Generate Search Ideas", change:
```
ActivityCadence: {{ $json.ActivityCadence }}
```
to:
```
ActivityCadence: {{ $json.activityCadence }}
```

#### 5.2 Add `Time` to search parameters
**Issue:** The user's available hours per week is collected but never used in search query generation. A user with 2 hours/week should get different suggestions than one with 10+ hours.

**Fix:** Add `Time` to the "3. Generate Search Ideas" prompt inputs:
```
TimeAvailable: {{ $json.Time }}
```
And add to the system prompt: "Consider the user's available time per week when suggesting activities. For users with limited time, prefer shorter sessions or drop-in activities."

#### 5.3 Align v2.0 SpecialConsiderations with Events/v3.0 pattern
**Issue:** v2.0 passes raw special considerations without Mood/Cost enrichment.

**Fix:** Update "2a. Set User Details v2.0" SpecialConsiderations to match the enriched pattern if the form collects mood/cost fields. If the v2.0 form doesn't collect these, consider deprecating v2.0 in favour of v3.0.

#### 5.4 Align v1.0 SpecialConsiderations with Events/v3.0 pattern
**Issue:** v1.0 passes minimal special considerations and hardcodes Career.

**Fix:** If v1.0 is still actively used, update it to collect Career and enrich SpecialConsiderations. If v1.0 is legacy, consider deprecating it.

### MEDIUM PRIORITY

#### 5.5 Add `locationPreference` to search parameters
**Issue:** The Events form collects indoor/outdoor/online preference but this is never used in search.

**Fix:** Add `locationPreference` to the "3. Generate Search Ideas" prompt:
```
LocationPreference: {{ $json.locationPreference }}
```
And update the prompt to consider this when generating queries (e.g., "outdoor gardening" vs "indoor pottery").

#### 5.6 Add `activationHelp` context to search or SpecialConsiderations
**Issue:** The Events form asks what help the user needs but this is ignored.

**Fix:** Either add as a separate input to search, or append to SpecialConsiderations:
```
SpecialConsiderations: "..., and the user would like help with: {{ $json.body.answers.Help }}"
```

#### 5.7 Add `Accessibility (additional notes)` to v3.0
**Issue:** v3.0 includes the main accessibility field but not the additional notes, unlike Events.

**Fix:** If the v3.0 form collects additional accessibility notes, add them to the SpecialConsiderations string.

### LOW PRIORITY

#### 5.8 Add `Time` to ranking/selection nodes
**Issue:** Nodes "9. Generate Ranked Candidate List" and "21. Select Top 3 & Assemble" don't consider Time.

**Fix:** Add Time to these prompts so activities requiring large time commitments aren't recommended to time-limited users.

---

## 6. Field Flow Matrix

| Field | Events | v3.0 | v2.0 | v1.0 | Search (3) | Rank (9) | Top 3 (21) | Email (22) |
|-------|--------|------|------|------|------------|----------|------------|------------|
| Age | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ |
| Gender | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| RetirementStatus | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ |
| Goals | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ActivityPreferences | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| GroupOrSolo | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Career | ✅ | ✅ | ✅ | ❌* | ✅ | ✅ | ❌ | ❌ |
| SpecialConsiderations | ✅++ | ✅+ | ⚠️ | ⚠️ | ✅ | ✅ | ✅ | ✅ |
| activityCadence | ✅ | ✅ | ✅ | ✅ | ⚠️** | ✅ | ✅ | ✅ |
| **Time** | ✅ | ✅ | ✅ | ✅ | **❌** | **❌** | **❌** | ✅ |
| **locationPreference** | ✅ | ❌* | ❌* | ❌* | **❌** | **❌** | **❌** | ❌ |
| **activationHelp** | ✅ | ❌* | ❌* | ❌* | **❌** | **❌** | **❌** | ❌ |
| userLocation | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ |

**Legend:**
- ✅++ = Enriched with Mood + Cost + Accessibility + Additional notes
- ✅+ = Enriched with Pace + Cost + Accessibility (no additional notes)
- ⚠️ = Present but degraded (missing Mood/Cost enrichment)
- ❌* = Hardcoded as "Not specified" or "Not provided"
- ⚠️** = Potential case mismatch (`ActivityCadence` vs `activityCadence`)
