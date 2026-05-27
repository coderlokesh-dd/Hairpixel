"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw, FiTrash2, FiPlus, FiArrowUp, FiArrowDown } from "react-icons/fi";
import styles from "./AdminComponents.module.css";

const availableIcons = [
  "TbScissors",
  "GiRazor",
  "GiBeard",
  "GiComb",
  "MdOutlineColorLens",
  "GiHairStrands",
];

export default function ServicesEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [services, setServices] = useState(siteData.services);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setServices(siteData.services);
  }, [siteData.services]);

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newServices = [...services];
    newServices[index] = { ...newServices[index], [name]: value };
    setServices(newServices);
  };

  const handleAdd = () => {
    setServices([
      ...services,
      {
        id: `s${Date.now()}`,
        icon: "TbScissors",
        title: "New Service",
        description: "Description of the new service.",
      },
    ]);
  };

  const handleDelete = (index) => {
    if (confirm("Delete this service?")) {
      const newServices = services.filter((_, i) => i !== index);
      setServices(newServices);
    }
  };

  const handleMove = (index, direction) => {
    const newServices = [...services];
    if (direction === "up" && index > 0) {
      [newServices[index - 1], newServices[index]] = [newServices[index], newServices[index - 1]];
    } else if (direction === "down" && index < services.length - 1) {
      [newServices[index + 1], newServices[index]] = [newServices[index], newServices[index + 1]];
    }
    setServices(newServices);
  };

  const handleSave = () => {
    updateSection("services", services);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("services");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Services</h2>
      </div>

      <div className={styles.itemList}>
        {services.map((service, index) => (
          <div key={service.id} className={styles.itemCard}>
            <div className={styles.itemHeader}>
              <span className={styles.itemTitle}>Service {index + 1}</span>
              <div className={styles.itemActions}>
                <button
                  className={styles.iconBtn}
                  onClick={() => handleMove(index, "up")}
                  disabled={index === 0}
                  title="Move Up"
                >
                  <FiArrowUp />
                </button>
                <button
                  className={styles.iconBtn}
                  onClick={() => handleMove(index, "down")}
                  disabled={index === services.length - 1}
                  title="Move Down"
                >
                  <FiArrowDown />
                </button>
                <button
                  className={`${styles.iconBtn} ${styles.danger}`}
                  onClick={() => handleDelete(index)}
                  title="Delete"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Title</label>
                <input
                  type="text"
                  name="title"
                  value={service.title}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Icon Name</label>
                <select
                  name="icon"
                  value={service.icon}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.select}
                >
                  {availableIcons.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Description</label>
              <textarea
                name="description"
                value={service.description}
                onChange={(e) => handleChange(index, e)}
                className={styles.textarea}
                style={{ minHeight: "60px" }}
              />
            </div>
          </div>
        ))}
      </div>

      <button className={styles.addBtn} onClick={handleAdd}>
        <FiPlus /> Add New Service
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
