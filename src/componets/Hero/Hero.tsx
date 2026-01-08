import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />

      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.badge}>Trusted Local Auto Service</span>

          <h1 className={styles.title}>
            Reliable car repairs,
            <br />
            <span>done right the first time</span>
          </h1>

          <p className={styles.sub}>
            From diagnostics to full repairs, Workline keeps your vehicle
            running safely with honest pricing and certified technicians.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className={styles.primary}>Get Quote</a>
            <a href="#services" className={styles.secondary}>View Services</a>
          </div>

          <div className={styles.stats}>
            <div>
              <strong>15+</strong>
              <span>Years Experience</span>
            </div>
            <div>
              <strong>2,000+</strong>
              <span>Cars Serviced</span>
            </div>
            <div>
              <strong>4.9★</strong>
              <span>Customer Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}