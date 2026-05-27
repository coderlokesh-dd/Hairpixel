"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw } from "react-icons/fi";
import styles from "./AdminComponents.module.css";

export default function AboutEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [formData, setFormData] = useState(siteData.about);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setFormData(siteData.about);
  }, [siteData.about]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleStatChange = (statKey, e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [statKey]: { ...prev[statKey], [name]: value },
    }));
  };

  const handleSave = () => {
    updateSection("about", formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("about");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>About Section</h2>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Title (Part 1)</label>
          <input
            type="text"
            name="titlePart1"
            value={formData.titlePart1}
            onChange={handleChange}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Title (Part 2 - Accent)</label>
          <input
            type="text"
            name="titlePart2"
            value={formData.titlePart2}
            onChange={handleChange}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Description Paragraph 1</label>
        <textarea
          name="description1"
          value={formData.description1}
          onChange={handleChange}
          className={styles.textarea}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Description Paragraph 2</label>
        <textarea
          name="description2"
          value={formData.description2}
          onChange={handleChange}
          className={styles.textarea}
        />
      </div>

      <h3 className={styles.label} style={{ marginTop: "2rem", color: "var(--color-accent)" }}>
        Statistics
      </h3>

      {/* Stat 1 */}
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Stat 1: Number</label>
          <input
            type="text"
            name="number"
            value={formData.stat1.number}
            onChange={(e) => handleStatChange("stat1", e)}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Stat 1: Label</label>
          <input
            type="text"
            name="label"
            value={formData.stat1.label}
            onChange={(e) => handleStatChange("stat1", e)}
            className={styles.input}
          />
        </div>
      </div>
      <div className={styles.formGroup}>
        <label className={styles.label}>Stat 1: Description</label>
        <textarea
          name="description"
          value={formData.stat1.description}
          onChange={(e) => handleStatChange("stat1", e)}
          className={styles.textarea}
          style={{ minHeight: "60px" }}
        />
      </div>

      {/* Stat 2 */}
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Stat 2: Number</label>
          <input
            type="text"
            name="number"
            value={formData.stat2.number}
            onChange={(e) => handleStatChange("stat2", e)}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Stat 2: Label</label>
          <input
            type="text"
            name="label"
            value={formData.stat2.label}
            onChange={(e) => handleStatChange("stat2", e)}
            className={styles.input}
          />
        </div>
      </div>
      <div className={styles.formGroup}>
        <label className={styles.label}>Stat 2: Description</label>
        <textarea
          name="description"
          value={formData.stat2.description}
          onChange={(e) => handleStatChange("stat2", e)}
          className={styles.textarea}
          style={{ minHeight: "60px" }}
        />
      </div>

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
