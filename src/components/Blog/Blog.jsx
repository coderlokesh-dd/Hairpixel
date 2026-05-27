"use client";

import { useEffect, useRef } from "react";
import { useSiteContext } from "@/context/SiteContext";
import Link from "next/link";
import styles from "./Blog.module.css";

export default function Blog() {
  const cardsRef = useRef([]);
  const { siteData } = useSiteContext();
  const posts = siteData.blog;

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
    <section className={`section ${styles.blog}`} id="blog">
      <div className="container">
        <div className={styles.header}>
          <div>
            <div className="accent-line" />
            <h2 className="section-title">Our Blog</h2>
            <p className="section-subtitle">
              Stay updated with the latest trends, tips, and news from the world
              of grooming and styling.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {posts.map((post, index) => (
            <article
              key={post.id || post.title}
              className={styles.card}
              ref={(el) => (cardsRef.current[index] = el)}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={post.image}
                  alt={post.title}
                  className={styles.cardImage}
                />
                <div className={styles.category}>{post.category}</div>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.date}>{post.date}</span>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <Link href={`/blog/${post.id}`} className={styles.readLink}>
                  Read Article
                  <span className={styles.linkArrow}>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
