"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw } from "react-icons/fi";
import styles from "./AdminComponents.module.css";

export default function HeroEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [formData, setFormData] = useState(siteData.hero);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setFormData(siteData.hero);
  }, [siteData.hero]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateSection("hero", formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("hero");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Hero Section</h2>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Tagline</label>
        <input
          type="text"
          name="tagline"
          value={formData.tagline}
          onChange={handleChange}
          className={styles.input}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Offer Marquee Text</label>
        <input
          type="text"
          name="marqueeText"
          value={formData.marqueeText || ""}
          onChange={handleChange}
          className={styles.input}
          placeholder="e.g. 20% OFF ON FIRST HAIRCUT ✦ BOOK NOW ✦ "
        />
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Headline (Part 1)</label>
          <input
            type="text"
            name="headlinePart1"
            value={formData.headlinePart1}
            onChange={handleChange}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Headline (Part 2 - Accent)</label>
          <input
            type="text"
            name="headlinePart2"
            value={formData.headlinePart2}
            onChange={handleChange}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Address Line 1</label>
          <input
            type="text"
            name="addressLine1"
            value={formData.addressLine1}
            onChange={handleChange}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Address Line 2</label>
          <input
            type="text"
            name="addressLine2"
            value={formData.addressLine2}
            onChange={handleChange}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Phone Number</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={styles.input}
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
