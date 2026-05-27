"use client";

import { useEffect, useRef } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { TbScissors } from "react-icons/tb";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { GiRazor, GiBeard, GiComb, GiHairStrands } from "react-icons/gi";
import { MdOutlineColorLens } from "react-icons/md";
import styles from "./Services.module.css";

const iconMap = {
  TbScissors: <TbScissors />,
  GiRazor: <GiRazor />,
  GiBeard: <GiBeard />,
  GiComb: <GiComb />,
  MdOutlineColorLens: <MdOutlineColorLens />,
  GiHairStrands: <GiHairStrands />,
};

export default function Services() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const sliderRef = useRef(null);
  const { siteData } = useSiteContext();
  const services = siteData.services;

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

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

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <section className={`section ${styles.services}`} id="services">
      <div className="container">
        <div className={styles.header}>
          <div className="accent-line" />
          <h2 className="section-title">What We Provide</h2>
          <p className="section-subtitle">
            Massa socio senectus enim semi pharetra ullamcorper interdum.
            We provide a wide range of premium grooming services.
          </p>
        </div>

        <div className={styles.sliderWrapper}>
          <button className={`${styles.sliderArrow} ${styles.sliderArrowLeft}`} onClick={scrollLeft} aria-label="Previous service">
            <FiChevronLeft size={24} />
          </button>
          
          <div className={styles.grid} ref={sliderRef}>
            {services.map((service, index) => (
              <div
                key={service.id || service.title}
                className={styles.card}
                ref={(el) => (cardsRef.current[index] = el)}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className={styles.cardIcon}>{iconMap[service.icon] || <TbScissors />}</div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
                <a href="#" className={styles.readMore}>
                  Read More
                  <span className={styles.readMoreArrow}>→</span>
                </a>
              </div>
            ))}
          </div>

          <button className={`${styles.sliderArrow} ${styles.sliderArrowRight}`} onClick={scrollRight} aria-label="Next service">
            <FiChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
