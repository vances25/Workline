import styles from "./Pricing.module.css";

const TIERS = [
  {
    name: "Basic",
    price: "$79",
    note: "Starting at",
    desc: "Quick essentials and common maintenance.",
    features: [
      "Multi-point inspection",
      "Oil & filter (standard)",
      "Fluid top-off",
      "Battery + charging check",
      "Digital service notes",
    ],
    cta: "Get Quote",
    href: "#contact",
  },
  {
    name: "Standard",
    price: "$149",
    note: "Starting at",
    desc: "Most popular for diagnostics + repair planning.",
    features: [
      "Full diagnostic scan",
      "Brake + tire inspection",
      "Leak + noise check",
      "Written estimate before work",
      "Priority scheduling",
    ],
    highlight: true,
    cta: "Request Estimate",
    href: "#contact",
  },
  {
    name: "Premium",
    price: "$249",
    note: "Starting at",
    desc: "Best for deeper issues and performance concerns.",
    features: [
      "Advanced diagnostics",
      "Road test + symptom verification",
      "Electrical system checks",
      "Detailed repair plan",
      "Same-day options (when available)",
    ],
    cta: "Book Now",
    href: "#booking",
  },
];

const ADDONS = [
  { label: "Oil change (synthetic)", value: "from $99" },
  { label: "Brake pads + labor", value: "from $249" },
  { label: "Battery replacement", value: "from $189" },
  { label: "Alignment check", value: "from $59" },
];

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.kicker}>Pricing</span>
          <h2 className={styles.title}>Clear pricing. No surprise charges.</h2>
          <p className={styles.sub}>
            These are common starting prices. Final cost depends on your vehicle
            and what we find — we always confirm before work begins.
          </p>
        </div>

        <div className={styles.grid}>
          {TIERS.map((t) => (
            <article
              key={t.name}
              className={`${styles.card} ${t.highlight ? styles.featured : ""}`}
            >
              <div className={styles.top}>
                <div>
                  <h3 className={styles.name}>{t.name}</h3>
                  <p className={styles.desc}>{t.desc}</p>
                </div>

                <div className={styles.priceWrap}>
                  <div className={styles.price}>{t.price}</div>
                  <div className={styles.note}>{t.note}</div>
                </div>
              </div>

              <ul className={styles.list}>
                {t.features.map((f) => (
                  <li key={f} className={styles.item}>
                    <span className={styles.dot} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a className={styles.cta} href={t.href}>
                {t.cta}
              </a>

              {t.highlight && (
                <div className={styles.ribbon} aria-hidden="true">
                  Most Popular
                </div>
              )}
            </article>
          ))}
        </div>

        <div className={styles.bottomGrid}>
          <div className={styles.addons}>
            <h3 className={styles.blockTitle}>Popular add-ons</h3>
            <div className={styles.addonList}>
              {ADDONS.map((a) => (
                <div key={a.label} className={styles.addonRow}>
                  <span className={styles.addonLabel}>{a.label}</span>
                  <span className={styles.addonValue}>{a.value}</span>
                </div>
              ))}
            </div>
            <p className={styles.smallNote}>
              Add-ons vary by make/model and parts availability.
            </p>
          </div>

          <div className={styles.promise}>
            <h3 className={styles.blockTitle}>Our pricing promise</h3>
            <div className={styles.promiseGrid}>
              <div className={styles.promiseCard}>
                <strong>Approve first</strong>
                <span>We confirm the estimate before repairs.</span>
              </div>
              <div className={styles.promiseCard}>
                <strong>Explain clearly</strong>
                <span>No jargon — just what’s needed and why.</span>
              </div>
              <div className={styles.promiseCard}>
                <strong>Quality parts</strong>
                <span>OEM-quality options available.</span>
              </div>
              <div className={styles.promiseCard}>
                <strong>Warranty-backed</strong>
                <span>Parts + labor coverage when applicable.</span>
              </div>
            </div>

            <div className={styles.ctaRow}>
              <a className={styles.primary} href="#contact">
                Get a Quote
              </a>
              <a className={styles.secondary} href="#booking">
                Book Now
              </a>
            </div>
          </div>
        </div>

        <p className={styles.disclaimer}>
          “Starting at” prices are estimates for common services. Taxes, shop
          supplies, and parts may apply. We’ll always confirm pricing before
          beginning work.
        </p>
      </div>
    </section>
  );
}