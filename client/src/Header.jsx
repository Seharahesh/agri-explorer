function Logo() {
  return (
    <svg className="logo" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="var(--paddy)" />
      <path d="M20 31V16M20 20c-4 0-7-3-7-7 4 0 7 3 7 7zm0 4c4 0 7-3 7-7-4 0-7 3-7 7z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29" cy="11" r="3.2" fill="var(--turmeric)" />
    </svg>
  );
}

const Sun = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export default function Header({ t, lang, setLang, theme, setTheme }) {
  const next = theme === "dark" ? "light" : "dark";
  const label = t(theme === "dark" ? "lightMode" : "darkMode");
  return (
    <header className="site-header">
      <div className="wrap bar">
        <a className="brand" href="#top">
          <Logo />
          <span className="brand-text">
            <b>{t("brand")}</b>
            <small>{t("brandSub")}</small>
          </span>
        </a>

        <nav className="nav" aria-label="Main">
          <a href="#explore">{t("navExplore")}</a>
          <a href="#about">{t("navAbout")}</a>
        </nav>

        <div className="tools">
          <label className="lang-select">
            <span className="sr">{t("language")}</span>
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="en">English</option>
              <option value="si">සිංහල</option>
              <option value="ta">தமிழ்</option>
            </select>
          </label>
          <button className="icon-btn" onClick={() => setTheme(next)} aria-label={label} title={label}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
        </div>
      </div>
    </header>
  );
}
