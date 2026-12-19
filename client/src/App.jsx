import { useEffect, useState } from "react";
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
import DataView from "./DataView.jsx";
import Footer from "./Footer.jsx";
import { DATASETS, makeT } from "./i18n.js";
import { useLocalState } from "./utils.js";

export default function App() {
  const prefersDark = typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const [lang, setLang] = useLocalState("lang", "en");
  const [theme, setTheme] = useLocalState("theme", prefersDark ? "dark" : "light");
  const [dataset, setDataset] = useState(DATASETS[0]);
  const [sample, setSample] = useState(false);
  const t = makeT(lang);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
    document.title = t("title");
  }, [theme, lang]);

  return (
    <div id="top">
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <Hero t={t} />
      <main className="wrap" id="explore">
        <nav className="tabs" aria-label="Datasets">
          {DATASETS.map((id) => (
            <button key={id} aria-pressed={id === dataset} onClick={() => setDataset(id)}>
              {t(id)}
            </button>
          ))}
        </nav>
        <DataView key={dataset} id={dataset} t={t} sample={sample} setSample={setSample} />
      </main>
      <Footer t={t} />
    </div>
  );
}
