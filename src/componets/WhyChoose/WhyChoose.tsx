import styles from "./WhyChoose.module.css";

const FEATURES = [
  {
    title: "Certified Technicians",
    desc: "Experienced techs who diagnose fast and fix it right.",
    icon: "/icons/certified.svg",
  },
  {
    title: "Upfront Estimates",
    desc: "Clear pricing before we start — no surprise charges.",
    icon: "/icons/estimate.svg",
  },
  {
    title: "Warranty-Backed Work",
    desc: "Quality parts and labor you can count on.",
    icon: "/icons/warranty.svg",
  },
  {
    title: "Fast Turnaround",
    desc: "Quick scheduling and same-day options when possible.",
    icon: "/icons/clock.svg",
  },
];

export default function WhyChoose() {
  return (
    <section className={styles.section} id="why">
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <span className={styles.kicker}>Why Workline</span>
            <h2 className={styles.title}>Honest repairs you can trust.</h2>
            <p className={styles.sub}>
              We keep it simple: diagnose accurately, explain clearly, and fix
              it the right way — with transparent pricing and certified techs.
            </p>

            <div className={styles.points}>
              <div className={styles.point}>
                <span className={styles.dot} />
                <span>Photo/video notes when helpful</span>
              </div>
              <div className={styles.point}>
                <span className={styles.dot} />
                <span>OEM-quality parts options</span>
              </div>
              <div className={styles.point}>
                <span className={styles.dot} />
                <span>Friendly, no-pressure recommendations</span>
              </div>
            </div>

            <div className={styles.actions}>
              <a className={styles.primary} href="#contact">
                Get Quote
              </a>
              <a className={styles.secondary} href="#reviews">
                Read Reviews
              </a>
            </div>
          </div>

          <div className={styles.right}>
            {FEATURES.map((f) => (
              <article key={f.title} className={styles.card}>
                <div className={styles.icon} aria-hidden="true">
                  <img src={f.icon} alt="" />
                </div>
                <h3 className={styles.cardTitle}>{f.title}</h3>
                <p className={styles.cardDesc}>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}