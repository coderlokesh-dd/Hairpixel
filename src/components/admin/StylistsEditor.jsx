"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw, FiTrash2, FiPlus } from "react-icons/fi";
import styles from "./AdminComponents.module.css";

export default function StylistsEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [stylists, setStylists] = useState(siteData.stylists || []);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setStylists(siteData.stylists || []);
  }, [siteData.stylists]);

  const handleAddStylist = () => {
    const newStylist = {
      id: `st${Date.now()}`,
      name: "New Stylist",
      image: "",
      number: "",
      experience: "",
      isLoggedIn: false,
    };
    setStylists([...stylists, newStylist]);
  };

  const handleRemoveStylist = (id) => {
    if (confirm("Delete this stylist?")) {
      setStylists(stylists.filter((s) => s.id !== id));
    }
  };

  const handleChange = (id, field, value) => {
    setStylists((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const handleSave = () => {
    updateSection("stylists", stylists);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("stylists");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Manage Stylists</h2>
      </div>

      <div className={styles.itemList}>
        {stylists.map((stylist) => (
          <div key={stylist.id} className={styles.itemCard}>
            <div className={styles.itemHeader}>
              <span className={styles.itemTitle}>{stylist.name || "Stylist"}</span>
              <div className={styles.itemActions}>
                <button
                  className={`${styles.iconBtn} ${styles.danger}`}
                  onClick={() => handleRemoveStylist(stylist.id)}
                  title="Delete Stylist"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Stylist Name</label>
                <input
                  type="text"
                  value={stylist.name}
                  onChange={(e) => handleChange(stylist.id, "name", e.target.value)}
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Stylist Image URL</label>
                <input
                  type="text"
                  value={stylist.image || ""}
                  onChange={(e) => handleChange(stylist.id, "image", e.target.value)}
                  className={styles.input}
                  placeholder="e.g. /stylist1.png"
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Stylist Phone Number</label>
                <input
                  type="text"
                  value={stylist.number || ""}
                  onChange={(e) => handleChange(stylist.id, "number", e.target.value)}
                  className={styles.input}
                  placeholder="e.g. +1 234 567 890"
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Experience</label>
                <input
                  type="text"
                  value={stylist.experience || ""}
                  onChange={(e) => handleChange(stylist.id, "experience", e.target.value)}
                  className={styles.input}
                  placeholder="e.g. 5 years"
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.checkboxLabel} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={stylist.isLoggedIn}
                  onChange={(e) =>
                    handleChange(stylist.id, "isLoggedIn", e.target.checked)
                  }
                  style={{ width: '18px', height: '18px' }}
                />
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                  Is Logged In (Available)
                </span>
              </label>
            </div>
          </div>
        ))}
      </div>

      <button className={styles.addBtn} onClick={handleAddStylist}>
        <FiPlus /> Add New Stylist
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
