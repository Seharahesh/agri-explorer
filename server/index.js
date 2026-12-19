// Small Node.js server:
//  1. /api/data/:id  -> fetches the DOA public API (server side) and caches the result
//  2. serves the built React site from client/dist
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "..", "client", "dist");

// The public CROPIX API is http-only, so the browser cannot call it from an https site.
const BASE = process.env.DOA_API_BASE || "http://data.doa.gov.lk";
const CACHE_MINUTES = 30;

// Only these datasets can be requested
const DATASETS = {
  crops: "/cropix/api/v1/crop-details/crops",
  districts: "/cropix/api/v1/admin-divisions/districts",
  seasons: "/cropix/api/v1/geo-data/agriculture-seasons/all-seasons",
  soilTypes: "/cropix/api/v1/soil-types",
};

const cache = new Map(); // id -> { time, data }
const app = express();

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.get("/api/data/:id", async (req, res) => {
  const apiPath = DATASETS[req.params.id];
  if (!apiPath) return res.status(404).json({ error: "Unknown dataset" });

  const hit = cache.get(req.params.id);
  if (hit && Date.now() - hit.time < CACHE_MINUTES * 60000) {
    return res.json(hit.data);
  }

  try {
    const response = await fetch(BASE + apiPath, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      return res.status(502).json({ error: `DOA API returned ${response.status}` });
    }
    const data = await response.json();
    cache.set(req.params.id, { time: Date.now(), data });
    res.json(data);
  } catch (err) {
    console.error("DOA API error:", err.message);
    res.status(502).json({ error: "Could not reach the DOA API" });
  }
});

app.use(express.static(DIST));
app.use((req, res) => res.sendFile(path.join(DIST, "index.html")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
