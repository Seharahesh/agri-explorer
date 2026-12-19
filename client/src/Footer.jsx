export default function Footer({ t }) {
  return (
    <footer className="site-footer" id="about">
      <div className="wrap footer-grid">
        <section>
          <h2>{t("aboutTitle")}</h2>
          <p>{t("aboutText")}</p>
        </section>
        <section>
          <h2>{t("linksTitle")}</h2>
          <ul>
            <li><a href="https://doa.gov.lk" target="_blank" rel="noopener noreferrer">{t("linkDoa")}</a></li>
            <li><a href="https://apiweb.doa.gov.lk" target="_blank" rel="noopener noreferrer">{t("linkApi")}</a></li>
          </ul>
        </section>
        <section>
          <h2>{t("projectTitle")}</h2>
          <p>{t("projectText")}</p>
        </section>
      </div>
      <div className="wrap footer-bottom">
        <p>{t("source")}</p>
      </div>
    </footer>
  );
}
