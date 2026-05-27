"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw } from "react-icons/fi";
import styles from "./AdminComponents.module.css";

export default function HoursEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [hours, setHours] = useState(siteData.hours);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setHours(siteData.hours);
  }, [siteData.hours]);

  const handleChange = (index, e) => {
    const { name, value, type, checked } = e.target;
    const newHours = [...hours];
    newHours[index] = { 
      ...newHours[index], 
      [name]: type === "checkbox" ? checked : value 
    };
    
    // Auto-update time text if closed
    if (type === "checkbox" && checked) {
      newHours[index].time = "Closed";
    }
    
    setHours(newHours);
  };

  const handleSave = () => {
    updateSection("hours", hours);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("hours");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Opening Hours</h2>
      </div>

      <div className={styles.itemList}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Day</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {hours.map((hour, index) => (
              <tr key={hour.id}>
                <td>
                  <strong>{hour.day}</strong>
                </td>
                <td>
                  <label className={styles.toggle}>
                    <input
                      type="checkbox"
                      name="closed"
                      checked={hour.closed}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <span>{hour.closed ? "Closed" : "Open"}</span>
                  </label>
                </td>
                <td>
                  <input
                    type="text"
                    name="time"
                    value={hour.time}
                    onChange={(e) => handleChange(index, e)}
                    className={styles.input}
                    disabled={hour.closed}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
