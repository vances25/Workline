import styles from "./Footer.module.css";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Workline", href: "#why" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Top */}
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.mark}>W</span>
              <span className={styles.word}>Workline</span>
            </div>
            <p className={styles.tagline}>
              Honest auto repair with clear pricing, certified techs,
              and no-pressure recommendations.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className={styles.link}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className={styles.contact}>
            <a href="tel:+1-000-000-0000" className={styles.phone}>
              (000) 000-0000
            </a>
            <a href="#contact" className={styles.cta}>
              Get a Quote
            </a>
            <p className={styles.hours}>
              Mon–Sat: 8am–6pm <br />
              Sun: Closed
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom */}
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Workline Auto Repair</span>
          <span className={styles.note}>
            Serving Minneapolis & surrounding areas
          </span>
        </div>
      </div>
    </footer>
  );
}