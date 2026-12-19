import { useState } from "react";

// state that is remembered in localStorage (language, theme)
export function useLocalState(key, initial) {
  const [value, setValue] = useState(() => {
    try { return localStorage.getItem(key) ?? initial; } catch { return initial; }
  });
  const save = (v) => {
    setValue(v);
    try { localStorage.setItem(key, v); } catch {}
  };
  return [value, save];
}

export const pretty = (k) =>
  k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_.]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
export const isNum = (v) => typeof v === "number" || (typeof v === "string" && /^-?[\d,]+(\.\d+)?$/.test(v.trim()));
export const toNum = (v) => (typeof v === "number" ? v : Number(String(v).replace(/,/g, "")));

// ---- turn any API response into a flat list of rows ----
function findRows(j) {
  if (Array.isArray(j)) return j;
  if (j && typeof j === "object") {
    for (const k of ["data", "content", "results", "result", "items", "records", "payload"]) {
      if (j[k] !== undefined) return findRows(j[k]);
    }
    const arr = Object.values(j).find(Array.isArray);
    if (arr) return arr;
    const vals = Object.values(j);
    if (vals.length && vals.every((v) => v && typeof v === "object")) return vals;
    return [j];
  }
  return [];
}

function flatten(o, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(o)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = Array.isArray(v) ? v.join(", ") : v;
  }
  return out;
}

export const toRows = (json) =>
  findRows(json).filter((r) => r && typeof r === "object").map((r) => flatten(r));

// ---- work out which columns to show, which are numbers, which can be a filter ----
export function analyse(rows) {
  const cols = [...new Set(rows.slice(0, 50).flatMap(Object.keys))]
    .filter((k) => !/(^|[._])(id|created\w*|updated\w*|modified\w*|deleted\w*|version|isActive|active)$/i.test(k))
    .slice(0, 8);
  const numCols = cols.filter((k) => {
    const vals = rows.map((r) => r[k]).filter((v) => v !== null && v !== undefined && v !== "");
    return vals.length && vals.filter(isNum).length / vals.length >= 0.8 && !/(code|year)$/i.test(k);
  });
  const textCols = cols.filter((k) => !numCols.includes(k));
  const filterCol = textCols.find((k) => {
    const n = new Set(rows.map((r) => r[k])).size;
    return n >= 2 && n <= 15 && n < rows.length;
  }) || null;
  return { cols, numCols, filterCol, labelCol: textCols[0] || cols[0] };
}
