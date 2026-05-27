"use client";

import { useEffect, useRef } from "react";
import { FiExternalLink } from "react-icons/fi";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { HiCheckBadge } from "react-icons/hi2";
import styles from "./ProductCard.module.css";

function StarRating({ rating }) {
  const stars = [];
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.3 && rating - full <= 0.7;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  for (let i = 0; i < full; i++) {
    stars.push(<FaStar key={`full-${i}`} />);
  }
  if (hasHalf) {
    stars.push(<FaStarHalfAlt key="half" />);
  }
  for (let i = 0; i < empty; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} />);
  }

  return (
    <div className={styles.stars}>
      {stars}
      <span className={styles.ratingText}>{rating}</span>
    </div>
  );
}

export default function ProductCard({ product, index = 0 }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.05 }
    );
    const el = cardRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <div
      className={styles.card}
      ref={cardRef}
      style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
    >
      {/* Badge */}
      <div className={styles.badge}>
        <HiCheckBadge size={14} />
        <span>Used In Our Salon</span>
      </div>

      {/* Platform Tag */}
      <div className={styles.platformTag}>{product.platform}</div>

      {/* Image */}
      <div className={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        <StarRating rating={product.rating} />

        <div className={styles.priceRow}>
          <span className={styles.price}>{product.price}</span>
          <a
            href={product.affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.buyBtn}
          >
            Buy Now
            <FiExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
