"use client";

import { useSiteContext } from "@/context/SiteContext";
import { useParams, useRouter } from "next/navigation";
import { FiArrowLeft, FiClock, FiTag } from "react-icons/fi";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import styles from "./blog-post.module.css";

export default function BlogPost() {
  const params = useParams();
  const router = useRouter();
  const { siteData } = useSiteContext();

  const post = siteData.blog.find((b) => b.id === params.id);

  if (!post) {
    return (
      <>
        <Navbar />
        <main className={styles.notFound}>
          <h1>Post Not Found</h1>
          <button className="btn-primary" onClick={() => router.push("/")}>Return Home</button>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <article className={styles.article}>
          <div className={styles.hero}>
            <img src={post.image} alt={post.title} className={styles.heroImage} />
            <div className={styles.heroOverlay} />
            <div className={`container ${styles.heroContent}`}>
              <button className={styles.backBtn} onClick={() => router.push("/#blog")}>
                <FiArrowLeft /> Back to Blog
              </button>
              <div className={styles.meta}>
                <span className={styles.tag}><FiTag /> {post.category}</span>
                <span className={styles.date}><FiClock /> {post.date}</span>
              </div>
              <h1 className={styles.title}>{post.title}</h1>
            </div>
          </div>
          
          <div className={`container ${styles.contentWrapper}`}>
            <div className={styles.content}>
              {post.content ? (
                post.content.split("\n").map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))
              ) : (
                <p>No content available for this post.</p>
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
