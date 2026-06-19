"use client";

import { useEffect, useRef } from "react";
import { useSiteContext } from "@/context/SiteContext";
import styles from "./Team.module.css";

export default function Team() {
  const sectionRef = useRef(null);
  const { siteData } = useSiteContext();
  const { team, hours, stylists = [] } = siteData;

  const availableStylists = stylists.filter((s) => s.isLoggedIn);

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
    <section className={styles.team} id="team" ref={sectionRef}>
      <div className={styles.splitGrid}>
        {/* Left Panel */}
        <div className={styles.leftPanel}>
          <div className={styles.leftBg}>
            <img src="/team-bg.png" alt="Team of professionals" />
          </div>
          <div className={styles.leftOverlay} />
          <div className={styles.leftContent}>
            <div className="accent-line" />
            <h2 className={styles.leftTitle}>
              {team.headingPart1}
              <br />
              {team.headingPart2}
              <br />
              <span className={styles.leftTitleAccent}>{team.headingPart3}</span>
            </h2>
            <p className={styles.leftDesc}>
              {team.description}
            </p>

            <div className={styles.miniSchedule}>
              <div className={styles.scheduleItem}>
                <span className={styles.scheduleDay}>Mon – Fri</span>
                <span className={styles.scheduleDots} />
                <span className={styles.scheduleTime}>9:00 am – 7:30 pm</span>
              </div>
              <div className={styles.scheduleItem}>
                <span className={styles.scheduleDay}>Saturday</span>
                <span className={styles.scheduleDots} />
                <span className={styles.scheduleTime}>9:00 am – 5:00 pm</span>
              </div>
            </div>

            <a href="#contact" className="btn-primary">
              Book Now
            </a>
          </div>
        </div>

        {/* Right Panel */}
        <div className={styles.rightPanel}>
          <div className={styles.rightContent}>
            <h3 className={styles.rightTitle}>
              Special Opening
              <br />
              Hours
            </h3>
            <div className={styles.hoursTable}>
              {hours.map((item) => (
                <div
                  key={item.day}
                  className={`${styles.hourRow} ${
                    item.day === "Sunday" ? styles.hourRowClosed : ""
                  }`}
                >
                  <span className={styles.hourDay}>{item.day}</span>
                  <span className={styles.hourDots} />
                  <span
                    className={`${styles.hourTime} ${
                      item.time === "Closed" ? styles.closed : ""
                    }`}
                  >
                    {item.time}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.stylistSection}>
              <h3 className={styles.stylistTitle}>Available stylist</h3>
              {availableStylists.length > 0 ? (
                <ul className={styles.stylistList}>
                  {availableStylists.map((stylist) => (
                    <li key={stylist.id} className={styles.stylistItem}>
                      <div className={styles.stylistImageContainer}>
                        {stylist.image ? (
                          <img
                            src={stylist.image}
                            alt={stylist.name}
                            className={styles.stylistImage}
                          />
                        ) : (
                          <div className={styles.stylistImagePlaceholder}>
                            {stylist.name.charAt(0)}
                          </div>
                        )}
                        <span className={styles.statusDot}></span>
                      </div>
                      
                      <div className={styles.stylistInfo}>
                        <span className={styles.stylistName}>{stylist.name}</span>
                        <div className={styles.stylistMeta}>
                          {stylist.number && (
                            <span className={styles.stylistNumber}>{stylist.number}</span>
                          )}
                          {stylist.number && stylist.experience && (
                            <span className={styles.metaSeparator}>•</span>
                          )}
                          {stylist.experience && (
                            <span className={styles.stylistExperience}>{stylist.experience} exp</span>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.noStylists}>No stylists available right now.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
