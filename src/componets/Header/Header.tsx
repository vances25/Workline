"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Why Workline", href: "#why" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={scrolled ? "true" : "false"}
        data-open={open ? "true" : "false"}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label="Workline home">
            <span className={styles.mark}>W</span>
            <span className={styles.word}>Workline</span>
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <a href="tel:+1-000-000-0000" className={styles.phone}>
              (000) 000-0000
            </a>

            <a href="#contact" className={styles.cta}>
              Get Quote
            </a>

            <button
              className={styles.burger}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span className={styles.burgerLine} />
              <span className={styles.burgerLine} />
              <span className={styles.burgerLine} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={styles.overlay}
        data-open={open ? "true" : "false"}
        onClick={() => setOpen(false)}
      >
        <div
          className={styles.mobilePanel}
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.mobileTop}>
            <Link
              href="/"
              className={styles.logo}
              onClick={() => setOpen(false)}
              aria-label="Workline home"
            >
              <span className={styles.mark}>W</span>
              <span className={styles.word}>Workline</span>
            </Link>

            <button
              className={styles.close}
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <nav id="mobile-menu" className={styles.mobileNav} aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.mobileActions}>
            <a
              href="tel:+1-000-000-0000"
              className={styles.mobilePhone}
              onClick={() => setOpen(false)}
            >
              Call: (000) 000-0000
            </a>

            <a
              href="#contact"
              className={styles.mobileCta}
              onClick={() => setOpen(false)}
            >
              Get Quote
            </a>

            <p className={styles.note}>
              Open Mon–Sat • Fast quotes • Trusted local service
            </p>
          </div>
        </div>
      </div>
    </>
  );
}