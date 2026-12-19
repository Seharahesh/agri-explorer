// Hero: title on top of layered paddy terraces and a turmeric sun
export default function Hero({ t }) {
  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>{t("title")}</h1>
        <p>{t("lead")}</p>
      </div>
      <svg className="terraces" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="1030" cy="46" r="34" fill="var(--turmeric)" />
        <path d="M0 70 C200 30 380 100 600 60 S1000 30 1200 70 V160 H0Z" fill="var(--terrace-1)" />
        <path d="M0 95 C220 60 400 120 640 90 S1000 70 1200 100 V160 H0Z" fill="var(--terrace-2)" />
        <path d="M0 120 C200 95 420 140 660 118 S1010 105 1200 125 V160 H0Z" fill="var(--terrace-3)" />
        <path d="M0 142 C240 125 430 155 680 140 S1020 132 1200 146 V160 H0Z" fill="var(--terrace-4)" />
      </svg>
    </section>
  );
}
