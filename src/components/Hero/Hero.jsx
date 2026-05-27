"use client";

import { useEffect, useRef } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiPhone, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import CurvedLoop from "@/components/CurvedLoop/CurvedLoop";
import styles from "./Hero.module.css";

export default function Hero() {
  const heroRef = useRef(null);
  const { siteData } = useSiteContext();
  const hero = siteData.hero;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1 }
    );
    const el = heroRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section className={styles.hero} id="home">
      <div className={styles.bgImage}>
        <img src="/hero-bg.png" alt="Hair Pixel Salon" />
      </div>
      <div className={styles.overlay} />

      <div className={`container ${styles.heroContent}`} ref={heroRef}>
        {/* Straight Offer Marquee */}
        <div className={styles.marqueeWrapper}>
          <CurvedLoop 
            marqueeText={hero.marqueeText || "20% OFF ON FIRST HAIRCUT ✦ BOOK NOW ✦ "}
            speed={1.5}
            curveAmount={0}
            direction="left"
            interactive={true}
            className={styles.customMarquee}
          />
        </div>
        <div className={styles.tagline}>{hero.tagline}</div>
        <h1 className={styles.headline}>
          {hero.headlinePart1}
          <br />
          <span className={styles.headlineAccent}>{hero.headlinePart2}</span>
        </h1>

        <div className={styles.infoRow}>
          <div className={styles.infoItem}>
            <HiOutlineLocationMarker className={styles.infoIcon} />
            <div>
              <p className={styles.infoText}>{hero.addressLine1}</p>
              <p className={styles.infoText}>{hero.addressLine2}</p>
            </div>
          </div>
          <div className={styles.infoItem}>
            <FiPhone className={styles.infoIcon} />
            <p className={styles.infoText}>{hero.phone}</p>
          </div>
        </div>

        <div className={styles.scrollIndicator}>
          <div className={styles.scrollLine} />
          <span className={styles.scrollText}>Scroll Down</span>
        </div>
      </div>
    </section>
  );
}
