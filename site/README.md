# Agenda data page

One page for Markdown and JSON exports, with an editable prompt for an agent to create a personal agenda. The prompt can use the agent's existing knowledge of your work and goals. If the agent cannot read the complete JSON, it asks the user to download and attach the file before planning.

```bash
npm run preview
```

Open **http://localhost:4173/**. The event banner links to the main event page and stays at 270px on desktop and 240px on mobile.

Native Node.js serves the HTML, CSS, and JavaScript. The page copies the JSON link for the current host, copies the editable prompt, and shows when the data was captured in Palm Springs time. Event artwork © 2027 Esri. [Official event overview](https://www.esri.com/en-us/about/events/devtech/overview) · [Banner source](https://www.esri.com/content/dam/esrisites/en-us/about/events/dev-summit/assets/2027/dev27-banner-lg-overview.jpg) · [Esri's terms](https://www.esri.com/en-us/legal/terms/web-site-service)

Six role tabs show curated examples for March 9–12, 2027. Each includes both plenaries, the keynote, the closing session, and a selection of technical sessions or demo theater presentations. Titles, times, rooms, and official session links come from the local JSON.

The generator includes the page, CSS, JavaScript modules, and WebP banner. The [publication workflow](../README.md#publication) refreshes the GitHub Pages site daily.
