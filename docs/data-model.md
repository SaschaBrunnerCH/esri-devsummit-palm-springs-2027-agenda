# Agenda data model

The **2026-11-27** capture of the 2027 agenda contains **238 sessions, 238 occurrences, 278 speaker profiles, 26 rooms, and 758 keyword entries**. It covers the March 9–12 summit and the March 8 networking social. See the [discovery report](data-discovery.json) for field coverage and source details.

## Structure

The [public schema](../schemas/agenda.schema.json) defines the JSON bundle. Version **3.1.0** adds a `topics` array that preserves all topic labels. JSON keeps speaker names in each session. Markdown also contains codes, language, modification timestamps, room IDs, duration, attendance flags, and separate speaker profiles.

| Field | Content |
| --- | --- |
| `source`, `event` | Provenance, event identity, catalogue name, and timezone |
| `sessions` | Titles, descriptions, classifications, speaker names, and occurrences |

An occurrence is a scheduled presentation of a session: its own ID, UTC start/end, local date/time, and room name. Sessions can have zero or multiple occurrences. Duration can be calculated from the UTC interval.

The [generator](../scripts/generate-agenda.mjs) validates before writing `public/agenda.json` and `public/agenda.md`, alongside the schema and link page. Both exports order sessions by their first occurrence's local date, time, then title (English alphabetical order), with session ID breaking ties. Occurrences sort by local date/time, UTC start, then ID. Unscheduled sessions come last, sorted by title and ID. JSON keeps each session on one compact line for smaller downloads and readable Git diffs; metadata remains indented. Markdown is generated from the full capture and includes all repeats, session speaker details, and a speaker-profile section.

CI stores raw captures as debugging artifacts and commits public exports on `gh-pages`. Publication retains the first capture timestamp for unchanged source content. The digest identifies source content. Local `data/raw/` and `public/` are ignored by Git.

## Source handling

- Keep all catalogue entries and preserve catalogue membership for filtering. The first plenary is also listed in the Esri Partner Conference catalogue.
- Preserve session/occurrence IDs, display names, and room labels in JSON. Speaker and room IDs also appear in Markdown. Keep the unreliable preferred-name field only in the raw capture.
- Use plain-text descriptions and official classifications without inventing tags. Keep original abstracts and the full attribute list in the raw capture.
- Use `topics` for all official topic labels. For compatibility, `topic` contains the label when there is exactly one and is `null` otherwise.
- Missing scalar metadata becomes `null` and missing lists become `[]`. Nineteen sessions have no speakers in this capture. Markdown retains IDs, companies, session roles and order, biographies, and photos. Event biographies and titles take precedence over global values.
- Use `America/Los_Angeles` for local times and explicit UTC timestamps for comparisons. Treat zero-valued capacity as unspecified.

## Keywords

Sessions contain readable keyword labels:

```json
{
  "keywords": ["JavaScript", "web components", "web development"]
}
```

The [parser](../scripts/lib/keywords.mjs) splits commas, semicolons, newlines, and middle dots outside quotes or parentheses. It preserves phrases and compounds such as `UI/UX` and `CI/CD`.

[Reviewed rules](../data/keyword-rules.json) merge aliases, such as `artificial intelligence` → `AI`, and handle ambiguous strings explicitly. Unknown undelimited phrases stay intact and produce a review diagnostic. Conflicting alias rules and unbalanced quoting/parentheses fail parsing.

The [keyword catalogue](keyword-catalog.json) records labels, aliases, and usage counts for **758 terms and 1,223 session assignments**. Original keyword text remains in the raw capture. Use official topic and product fields alongside these keywords.

## Validation

The [raw schema](../schemas/raw-agenda.schema.json) permits additional source fields; the public schema rejects extra properties. The [validator](../scripts/validate-data.mjs) also checks IDs and UTC/local times, plus raw durations, speaker references and counts, and the source digest. Before publishing, both exports must match the same raw capture; this check requires the raw file (`--input`, default `data/raw/agenda.json`). Agenda overlaps are valid; personal schedules will resolve conflicts later.

The [README](../README.md) lists the commands and endpoints. The daily workflow records export history and deploys the Pages artifact directly after the `gh-pages` update.
