"use client";

import { useEffect, useRef } from "react";
import { useSiteContext } from "@/context/SiteContext";
import styles from "./About.module.css";

export default function About() {
  const sectionRef = useRef(null);
  const { siteData } = useSiteContext();
  const about = siteData.about;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.15 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section className={`section ${styles.about}`} id="about" ref={sectionRef}>
      <div className={styles.watermark}>HAIR PIXEL</div>
      <div className={`container ${styles.aboutGrid}`}>
        <div className={styles.left}>
          <div className={styles.imageWrapper}>
            <img
              src="/about-barber.png"
              alt="Professional barber at work"
              className={styles.aboutImage}
            />
            <div className={styles.imageBorder} />
          </div>
        </div>

        <div className={styles.right}>
          <div className="accent-line" />
          <h2 className={`section-title ${styles.title}`}>
            {about.titlePart1}
            <br />
            <span className={styles.titleAccent}>{about.titlePart2}</span>
          </h2>
          <p className={styles.description}>{about.description1}</p>
          <p className={styles.description}>{about.description2}</p>

          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{about.stat1.number}</span>
              <span className={styles.statLabel}>{about.stat1.label}</span>
              <p className={styles.statDesc}>{about.stat1.description}</p>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{about.stat2.number}</span>
              <span className={styles.statLabel}>{about.stat2.label}</span>
              <p className={styles.statDesc}>{about.stat2.description}</p>
            </div>
          </div>

          <a href="#services" className="btn-primary">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
