import { useEffect, useMemo, useState } from "react";
import BarChart from "./BarChart.jsx";
import { SAMPLE } from "./sample.js";
import { analyse, isNum, pretty, toNum, toRows } from "./utils.js";

const CACHE_MINUTES = 30;

// get rows from our Node server (saved in localStorage to reduce API calls)
async function fetchRows(id, force) {
  const key = `doa:${id}`;
  try {
    const hit = JSON.parse(localStorage.getItem(key) || "null");
    if (!force && hit && Date.now() - hit.t < CACHE_MINUTES * 60000) return hit.rows;
  } catch {}
  const res = await fetch(`/api/data/${id}`);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const rows = toRows(await res.json());
  if (!rows.length) throw new Error("No data");
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), rows })); } catch {}
  return rows;
}

export default function DataView({ id, t, sample, setSample }) {
  const [fetched, setFetched] = useState({ status: "loading", rows: [] });
  const [attempt, setAttempt] = useState(0);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState({ key: null, dir: 1 });
  const [metric, setMetric] = useState(null);

  useEffect(() => {
    if (sample) return;
    let cancelled = false;
    setFetched({ status: "loading", rows: [] });
    fetchRows(id, attempt > 0)
      .then((rows) => !cancelled && setFetched({ status: "ok", rows }))
      .catch((e) => { console.error(e); if (!cancelled) setFetched({ status: "error", rows: [] }); });
    return () => { cancelled = true; };
  }, [id, attempt, sample]);

  const rows = sample ? SAMPLE[id] : fetched.rows;
  const status = sample ? "ok" : fetched.status;
  const info = useMemo(() => analyse(rows), [rows]);
  const metricKey = info.numCols.includes(metric) ? metric : info.numCols[0] || null;

  const visible = useMemo(() => {
    let r = rows;
    if (filter) r = r.filter((x) => String(x[info.filterCol]) === filter);
    if (q) {
      const s = q.toLowerCase();
      r = r.filter((x) => info.cols.some((k) => String(x[k] ?? "").toLowerCase().includes(s)));
    }
    if (sort.key) {
      const numeric = info.numCols.includes(sort.key);
      r = [...r].sort((a, b) =>
        (numeric ? toNum(a[sort.key]) - toNum(b[sort.key])
                 : String(a[sort.key] ?? "").localeCompare(String(b[sort.key] ?? ""))) * sort.dir);
    }
    return r;
  }, [rows, info, filter, q, sort]);

  if (status === "loading") {
    return (
      <div className="notice" role="status">
        <span className="spinner" aria-hidden="true" />
        <p>{t("loading")}</p>
      </div>
    );
  }
  if (status === "error") {
    return (
      <div className="notice error" role="alert">
        <p>{t("error")}</p>
        <div className="actions">
          <button className="btn" onClick={() => setAttempt((n) => n + 1)}>{t("retry")}</button>
          <button className="btn ghost" onClick={() => setSample(true)}>{t("useSample")}</button>
        </div>
      </div>
    );
  }

  // numbers for the stat cards and chart
  const total = metricKey ? visible.reduce((s, r) => s + (isNum(r[metricKey]) ? toNum(r[metricKey]) : 0), 0) : null;
  const groups = info.filterCol ? new Set(visible.map((r) => r[info.filterCol])).size : null;

  let chart = null;
  if (metricKey) {
    const top = visible.filter((r) => isNum(r[metricKey]))
      .sort((a, b) => toNum(b[metricKey]) - toNum(a[metricKey])).slice(0, 10);
    chart = { title: t("chartTitle", { col: pretty(metricKey) }),
              items: top.map((r) => ({ label: String(r[info.labelCol]), value: toNum(r[metricKey]) })) };
  } else if (info.filterCol) {
    const counts = {};
    visible.forEach((r) => { const k = String(r[info.filterCol] ?? "-"); counts[k] = (counts[k] || 0) + 1; });
    chart = { title: t("chartCount", { col: pretty(info.filterCol) }),
              items: Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([label, value]) => ({ label, value })) };
  }

  const filterOptions = info.filterCol ? [...new Set(rows.map((r) => r[info.filterCol]))].sort() : [];

  return (
    <>
      {sample && (
        <div className="banner">
          <span>{t("sampleBanner")}</span>
          <button className="link-btn" onClick={() => setSample(false)}>{t("useLive")}</button>
        </div>
      )}

      <div className="stats">
        <div className="stat"><b>{visible.length.toLocaleString()}</b><span>{t("records")}</span></div>
        {groups !== null && <div className="stat"><b>{groups}</b><span>{t("groups", { col: pretty(info.filterCol) })}</span></div>}
        {total !== null && <div className="stat"><b>{total.toLocaleString()}</b><span>{t("total", { col: pretty(metricKey) })}</span></div>}
      </div>

      <div className="controls">
        <label className="field grow">
          <span>{t("search")}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        </label>
        {info.filterCol && (
          <label className="field">
            <span>{t("filter")}</span>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">{t("all")} – {pretty(info.filterCol)}</option>
              {filterOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </label>
        )}
      </div>

      {chart && chart.items.length > 0 && (
        <BarChart title={chart.title} items={chart.items}>
          {metricKey && info.numCols.length > 1 && (
            <select aria-label="Metric" value={metricKey} onChange={(e) => setMetric(e.target.value)}>
              {info.numCols.map((k) => <option key={k} value={k}>{pretty(k)}</option>)}
            </select>
          )}
        </BarChart>
      )}

      {visible.length === 0 ? (
        <p className="empty">{t("noResults")}</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {info.cols.map((k) => {
                  const dir = sort.key === k ? (sort.dir === 1 ? "ascending" : "descending") : "none";
                  return (
                    <th key={k} aria-sort={dir} className={info.numCols.includes(k) ? "num" : ""}>
                      <button onClick={() => setSort({ key: k, dir: sort.key === k ? -sort.dir : 1 })}>{pretty(k)}</button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {visible.map((r, i) => (
                <tr key={i}>
                  {info.cols.map((k) => {
                    const n = info.numCols.includes(k) && isNum(r[k]);
                    return (
                      <td key={k} data-label={pretty(k)} className={n ? "num" : ""}>
                        {n ? toNum(r[k]).toLocaleString() : String(r[k] ?? "")}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
