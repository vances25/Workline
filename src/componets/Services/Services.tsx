import styles from "./Services.module.css";

const SERVICES = [
  {
    title: "Diagnostics",
    desc: "Check engine lights, scans, and real answers fast.",
    meta: "Most issues in 30–60 min",
    icon: "/icons/diagnostics.svg",
  },
  {
    title: "Brake Service",
    desc: "Pads, rotors, fluid, and full brake inspections.",
    meta: "Safety-first repairs",
    icon: "/icons/brakes.svg",
  },
  {
    title: "Oil & Maintenance",
    desc: "Oil changes, filters, fluids, and tune-ups.",
    meta: "Keep it running smooth",
    icon: "/icons/oil.svg",
  },
  {
    title: "Engine Repair",
    desc: "Leaks, overheating, misfires, and performance issues.",
    meta: "Quality parts + labor",
    icon: "/icons/engine.svg",
  },
  {
    title: "Suspension",
    desc: "Shocks, struts, alignment checks, and ride issues.",
    meta: "Better handling & comfort",
    icon: "/icons/suspension.svg",
  },
  {
    title: "Battery & Electrical",
    desc: "Starts, alternators, wiring, lights, and charging.",
    meta: "No-start fixes",
    icon: "/icons/battery.svg",
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.kicker}>Services</span>
          <h2 className={styles.title}>Service we provide for you</h2>
          <p className={styles.sub}>
            Quick, clear, and dependable repairs — with honest pricing and
            certified techs.
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((s) => (
            <article key={s.title} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.icon} aria-hidden="true">
                  <img src={s.icon} alt="" />
                </div>
                <div className={styles.cardText}>
                  <h3 className={styles.cardTitle}>{s.title}</h3>
                  <p className={styles.cardDesc}>{s.desc}</p>
                </div>
              </div>

              <div className={styles.cardBottom}>
                <span className={styles.meta}>{s.meta}</span>
                <a className={styles.link} href="#contact">
                  Get Quote →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <a className={styles.primary} href="#contact">
            Request a Quote
          </a>
          <a className={styles.secondary} href="#pricing">
            See Pricing
          </a>
        </div>
      </div>
    </section>
  );
}