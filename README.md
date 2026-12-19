# Sri Lanka Agriculture Explorer

CA II – Agricultural Information System.
React + Node.js website that shows crop, district, season and soil data from the **Department of Agriculture, Sri Lanka** (CROPIX public API).

## Features
- 4 API endpoints shown as tabs: crops, districts, seasons, soil types
- Table (cards on phones), search, filter, click-to-sort
- Bar chart, stat cards
- Language dropdown: English / සිංහල / தமிழ்
- Light and dark theme (remembers your choice)
- Loading message, friendly error message with Retry
- Results cached (server 30 min + browser 30 min) to reduce API calls
- Responsive: laptop and phone
- No API key needed (public APIs)

## How it works
```
Browser (React)  ->  Node server (/api/data/:id)  ->  http://data.doa.gov.lk (DOA public API)
```
The DOA API is http-only, so the Node server calls it and the React site talks to the Node server.

## Project structure
```
server/index.js          Express server: API proxy + cache + serves the React build
client/src/App.jsx       page layout, language + theme state
client/src/Header.jsx    header: language dropdown, theme button
client/src/Hero.jsx      title banner
client/src/DataView.jsx  fetch, search/filter/sort, stats, chart, table
client/src/BarChart.jsx  simple CSS bar chart
client/src/Footer.jsx    footer with "Data source: Department of Agriculture, Sri Lanka"
client/src/i18n.js       English / Sinhala / Tamil text
client/src/sample.js     demo data (only when you click "Show sample data")
client/src/styles.css    all styling + light/dark themes
```

## Run on your computer
Needs Node.js 18 or newer.
```
npm install
npm run build
npm start
```
Open http://localhost:3000

## Publish (Render, free)
1. Push this folder to GitHub (node_modules and client/dist are ignored)
2. render.com > New > Web Service > connect your GitHub repo
3. Build Command: `npm install && npm run build`
4. Start Command: `npm start`
5. Create Web Service. You get a link like https://agri-explorer.onrender.com

(The free plan sleeps when unused, so the first visit can take about a minute.)

## Change endpoints
Edit the `DATASETS` list in `server/index.js` and the `DATASETS` list in `client/src/i18n.js` (plus a tab name for each). Table columns and the chart are built automatically from the API fields.

Data source: Department of Agriculture, Sri Lanka
