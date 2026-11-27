# Esri Developer & Technology Summit 2027 agenda

Session data for March 9–12, 2027 at the Palm Springs Convention Center. The scraper reads [Esri's detailed agenda](https://registration.esri.com/flow/esri/27epcdev/deveventportal/page/detailed-agenda).

[Agenda page](https://saschabrunnerch.github.io/esri-devsummit-palm-springs-2027-agenda/) · [JSON](https://saschabrunnerch.github.io/esri-devsummit-palm-springs-2027-agenda/agenda.json) · [Markdown](https://saschabrunnerch.github.io/esri-devsummit-palm-springs-2027-agenda/agenda.md) · [JSON schema](https://saschabrunnerch.github.io/esri-devsummit-palm-springs-2027-agenda/agenda.schema.json)

## Local use

Requires **Node.js 24+**. The scraper uses public source data and needs no login.

```bash
npm ci
npm test
npm run scrape
npm run generate
npm run validate
npm run preview
```

Open the [local preview](http://localhost:4173/) for the scheduling prompt and example agendas. It serves [JSON](http://localhost:4173/agenda.json), [Markdown](http://localhost:4173/agenda.md), and the [JSON schema](http://localhost:4173/agenda.schema.json).

The scraper saves its capture to `data/raw/agenda.json`. The generator writes the complete static site and exports to `public/`. Git ignores both directories. Scraping and generation leave unchanged files untouched. Run either script with `--help` to see its options.

[Data model](docs/data-model.md) · [Public schema](schemas/agenda.schema.json) · [Raw schema](schemas/raw-agenda.schema.json) · [Keyword catalogue](docs/keyword-catalog.json) · [Parsing rules](data/keyword-rules.json)

## Publication

| Location | Content |
| --- | --- |
| `main` | Scripts, schemas, docs, and synthetic test fixtures |
| CI workspace | Temporary raw capture and generated site |
| CI artifact | Raw capture for debugging, retained for 30 days |
| `gh-pages` | Public JSON, Markdown, schema, and agenda data page with change history |

The [workflow](.github/workflows/update-agenda.yml) runs daily at **04:17 UTC**, on pushes to `main`, or on manual dispatch. It tests the code, scrapes and validates the agenda, records changed exports on `gh-pages`, and deploys the same files through GitHub Pages. The Pages publishing source is **GitHub Actions**.

Unchanged source content keeps its first capture timestamp, avoiding daily history commits caused only by the clock. The raw artifact retains the current run's capture time. Publication failures leave the previous live site available.

## Use with an agent

Download `agenda.json` from the preview and attach it to your chat. Edit the preferences in the page's reusable prompt, or start with the following.

> Build my Developer Summit agenda for March 9–12, 2027 using the attached agenda.json.
>
> Read and parse the entire file before planning. Verify March 9–12 and the closing session are present. Ask for the full JSON if you cannot confirm completeness.
>
> My interests are JavaScript mapping apps, web components, 3D, and AI development. Use any context you already have about my work or goals to refine these interests, and explain your assumptions. Include both plenaries, the keynote, and the closing session. Choose sessions from the Developer Summit catalogue.
>
> Start with a short summary of what I can expect to learn. Then show my agenda and good alternatives, with dates, start/end times, titles linked to official session pages, rooms, and reasons for each choice. Explain which session each alternative replaces or which free slot it fills. Use America/Los_Angeles times, omit IDs, avoid overlaps and repeats, and state the source capture date. Flag gaps, ask for missing preferences, and remind me to check the official agenda.

The page includes examples for JavaScript/web, Python/data, native apps, GIS architecture, DevOps, and AI. They cover all four summit days and link to official sessions. Use topic and product classifications and keywords to refine preferences. Catalogue membership identifies activities shared with the Partner Conference.
