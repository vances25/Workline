"use client";

import { useState } from "react";
import styles from "./Booking.module.css";

const OPTIONS = [
  {
    title: "Request a Quote",
    desc: "Tell us what’s going on — we’ll reply fast with an estimate.",
    meta: "Best for diagnostics + repairs",
    href: "#contact-form",
    cta: "Start Quote",
  },
  {
    title: "Call the Shop",
    desc: "Prefer to talk? Call and we’ll get you scheduled.",
    meta: "Fastest way to book",
    href: "tel:+1-000-000-0000",
    cta: "Call Now",
  },
  {
    title: "Drop-Off Scheduling",
    desc: "Pick a day/time window and we’ll confirm availability.",
    meta: "Same-day options when possible",
    href: "#contact-form",
    cta: "Schedule",
  },
];

export default function Booking() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function goTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.kicker}>Contact</span>
          <h2 className={styles.title}>Book your service in minutes.</h2>
          <p className={styles.sub}>
            No pressure. No surprises. Free estimates and clear approvals before any work starts.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.panel}>
            <div className={styles.panelTop}>
              <h3 className={styles.panelTitle}>Quick Booking</h3>
              <p className={styles.panelSub}>Choose the fastest way to get started.</p>
            </div>

            <div className={styles.cards}>
              {OPTIONS.map((o) => {
                const isHash = o.href.startsWith("#");
                return (
                  <a
                    key={o.title}
                    className={styles.card}
                    href={o.href}
                    onClick={(e) => {
                      if (!isHash) return;
                      e.preventDefault();
                      goTo(o.href.replace("#", ""));
                    }}
                  >
                    <div className={styles.cardHead}>
                      <div className={styles.cardText}>
                        <h4 className={styles.cardTitle}>{o.title}</h4>
                        <p className={styles.cardDesc}>{o.desc}</p>
                      </div>
                      <span className={styles.cardCta}>{o.cta} →</span>
                    </div>
                    <div className={styles.cardMeta}>{o.meta}</div>
                  </a>
                );
              })}
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.box}>
              <h3 className={styles.boxTitle}>Send a Quote Request</h3>

              <form
                id="contact-form"
                className={styles.form}
                onSubmit={(e) => {
                  e.preventDefault();
                  setStatus("sent");
                }}
              >
                <div className={styles.row}>
                  <label className={styles.field}>
                    <span className={styles.label}>Name</span>
                    <input className={styles.input} name="name" placeholder="Your name" required />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.label}>Phone</span>
                    <input
                      className={styles.input}
                      name="phone"
                      placeholder="(000) 000-0000"
                      inputMode="tel"
                      required
                    />
                  </label>
                </div>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span className={styles.label}>Vehicle</span>
                    <input className={styles.input} name="vehicle" placeholder="2016 Honda Civic" />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.label}>Preferred time</span>
                    <input className={styles.input} name="time" placeholder="Today / Tomorrow / This week" />
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.label}>What’s going on?</span>
                  <textarea
                    className={styles.textarea}
                    name="message"
                    placeholder="Describe the issue (sounds, lights, leaks, etc.)"
                    required
                  />
                </label>

                <div className={styles.formActions}>
                  <button className={styles.primaryBtn} type="submit">
                    {status === "sent" ? "Request Sent" : "Request a Quote"}
                  </button>
                  <a className={styles.secondaryBtn} href="tel:+1-000-000-0000">
                    Call Now
                  </a>
                </div>

                <p className={styles.note}>We’ll confirm pricing before any work begins.</p>
              </form>

              <div className={styles.divider} />

              <div className={styles.info}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Phone</span>
                  <a className={styles.valueLink} href="tel:+1-000-000-0000">
                    (000) 000-0000
                  </a>
                </div>

                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Hours</span>
                  <span className={styles.value}>
                    Mon–Sat: 8am–6pm <br />
                    Sun: Closed
                  </span>
                </div>

                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Address</span>
                  <span className={styles.value}>123 Main St, Minneapolis, MN</span>
                </div>

                <div className={styles.badges}>
                  <div className={styles.badge}>
                    <strong>Fast</strong>
                    <span>Quotes</span>
                  </div>
                  <div className={styles.badge}>
                    <strong>Clear</strong>
                    <span>Approvals</span>
                  </div>
                  <div className={styles.badge}>
                    <strong>Warranty</strong>
                    <span>Backed</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}