"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw } from "react-icons/fi";
import styles from "./AdminComponents.module.css";

export default function SiteSettingsEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [formData, setFormData] = useState(siteData.site);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setFormData(siteData.site);
  }, [siteData.site]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      social: { ...prev.social, [name]: value },
    }));
  };

  const handleSave = () => {
    updateSection("site", formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("site");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Site Settings</h2>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Site Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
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
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Footer Description</label>
        <textarea
          name="footerDesc"
          value={formData.footerDesc}
          onChange={handleChange}
          className={styles.textarea}
          style={{ minHeight: "60px" }}
        />
      </div>

      <h3 className={styles.label} style={{ marginTop: "2rem", color: "var(--color-accent)" }}>
        Social Links
      </h3>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Facebook URL</label>
          <input
            type="text"
            name="facebook"
            value={formData.social.facebook}
            onChange={handleSocialChange}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Twitter URL</label>
          <input
            type="text"
            name="twitter"
            value={formData.social.twitter}
            onChange={handleSocialChange}
            className={styles.input}
          />
        </div>
      </div>
      
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Instagram URL</label>
          <input
            type="text"
            name="instagram"
            value={formData.social.instagram}
            onChange={handleSocialChange}
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>YouTube URL</label>
          <input
            type="text"
            name="youtube"
            value={formData.social.youtube}
            onChange={handleSocialChange}
            className={styles.input}
          />
        </div>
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
