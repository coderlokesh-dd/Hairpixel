"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw, FiTrash2, FiPlus } from "react-icons/fi";
import styles from "./AdminComponents.module.css";

export default function BlogEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [posts, setPosts] = useState(siteData.blog);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setPosts(siteData.blog);
  }, [siteData.blog]);

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newPosts = [...posts];
    newPosts[index] = { ...newPosts[index], [name]: value };
    setPosts(newPosts);
  };

  const handleAdd = () => {
    setPosts([
      ...posts,
      {
        id: `b${Date.now()}`,
        image: "/blog-haircut.png",
        title: "New Blog Post Title",
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        category: "Tips",
        content: "",
      },
    ]);
  };

  const handleDelete = (index) => {
    if (confirm("Delete this blog post?")) {
      const newPosts = posts.filter((_, i) => i !== index);
      setPosts(newPosts);
    }
  };

  const handleSave = () => {
    updateSection("blog", posts);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("blog");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Blog Posts</h2>
      </div>

      <div className={styles.itemList}>
        {posts.map((post, index) => (
          <div key={post.id} className={styles.itemCard}>
            <div className={styles.itemHeader}>
              <span className={styles.itemTitle}>Post {index + 1}</span>
              <div className={styles.itemActions}>
                <button
                  className={`${styles.iconBtn} ${styles.danger}`}
                  onClick={() => handleDelete(index)}
                  title="Delete"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Title</label>
              <input
                type="text"
                name="title"
                value={post.title}
                onChange={(e) => handleChange(index, e)}
                className={styles.input}
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Category</label>
                <input
                  type="text"
                  name="category"
                  value={post.category}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Date</label>
                <input
                  type="text"
                  name="date"
                  value={post.date}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Image URL</label>
              <input
                type="text"
                name="image"
                value={post.image}
                onChange={(e) => handleChange(index, e)}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Content</label>
              <textarea
                name="content"
                value={post.content || ""}
                onChange={(e) => handleChange(index, e)}
                className={styles.textarea}
                style={{ minHeight: "120px" }}
                placeholder="Write your blog content here..."
              />
            </div>
          </div>
        ))}
      </div>

      <button className={styles.addBtn} onClick={handleAdd}>
        <FiPlus /> Add New Post
      </button>

      <div className={styles.actions}>
        <button className={styles.resetBtn} onClick={handleReset}>
          <FiRefreshCcw /> Reset to Defaults
        </button>
        <button className={styles.saveBtn} onClick={handleSave}>
          <FiSave /> {isSaved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
