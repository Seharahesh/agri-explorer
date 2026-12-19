
const BASE = process.env.DOA_API_BASE || "http://data.doa.gov.lk";
const CACHE_MINUTES = 30;

const DATASETS = {
  crops: "/cropix/api/v1/crop-details/crops",
  districts: "/cropix/api/v1/admin-divisions/districts",
  seasons: "/cropix/api/v1/geo-data/agriculture-seasons/all-seasons",
  soilTypes: "/cropix/api/v1/soil-types",
};

const cache = new Map();

export default async function handler(req, res) {
  const id = req.query.id;
  const apiPath = DATASETS[id];

  if (!apiPath) {
    return res.status(404).json({ error: "Unknown dataset" });
  }

  const hit = cache.get(id);
  if (hit && Date.now() - hit.time < CACHE_MINUTES * 60000) {
    return res.status(200).json(hit.data);
  }

  try {
    const response = await fetch(BASE + apiPath, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      return res.status(502).json({
        error: `DOA API returned ${response.status}`,
      });
    }

    const data = await response.json();
    cache.set(id, { time: Date.now(), data });

    return res.status(200).json(data);
  } catch (err) {
    console.error("DOA API error:", err.message);
    return res.status(502).json({
      error: "Could not reach the DOA API",
    });
  }
}
