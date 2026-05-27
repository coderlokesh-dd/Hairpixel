"use client";

import { useState, useEffect } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FiSave, FiRefreshCcw, FiTrash2, FiPlus } from "react-icons/fi";
import styles from "./AdminComponents.module.css";
import { categories } from "@/data/defaults"; // we will import categories or hardcode

const productCategories = [
  "Hair Care",
  "Skin Care",
  "Hair Serums",
  "Shampoos",
  "Conditioners",
  "Professional Salon Products",
];

export default function ProductsEditor() {
  const { siteData, updateSection, resetSection } = useSiteContext();
  const [products, setProducts] = useState(siteData.products);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setProducts(siteData.products);
  }, [siteData.products]);

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newProducts = [...products];
    newProducts[index] = { ...newProducts[index], [name]: value };
    setProducts(newProducts);
  };

  const handleAdd = () => {
    setProducts([
      ...products,
      {
        id: `p${Date.now()}`,
        name: "New Product",
        image: "/products/shampoo.png",
        description: "Product description...",
        category: "Hair Care",
        price: "₹999",
        rating: 4.5,
        affiliateLink: "https://www.amazon.in",
        platform: "Amazon",
      },
    ]);
  };

  const handleDelete = (index) => {
    if (confirm("Delete this product?")) {
      const newProducts = products.filter((_, i) => i !== index);
      setProducts(newProducts);
    }
  };

  const handleSave = () => {
    updateSection("products", products);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset to defaults?")) {
      resetSection("products");
    }
  };

  return (
    <div className={styles.editorCard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Products Catalog</h2>
      </div>

      <div className={styles.itemList}>
        {products.map((product, index) => (
          <div key={product.id} className={styles.itemCard}>
            <div className={styles.itemHeader}>
              <span className={styles.itemTitle}>{product.name || `Product ${index + 1}`}</span>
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

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={product.name}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Category</label>
                <select
                  name="category"
                  value={product.category}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.select}
                >
                  {productCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Description</label>
              <textarea
                name="description"
                value={product.description}
                onChange={(e) => handleChange(index, e)}
                className={styles.textarea}
                style={{ minHeight: "60px" }}
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Price (e.g., ₹999)</label>
                <input
                  type="text"
                  name="price"
                  value={product.price}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Rating (1-5)</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  name="rating"
                  value={product.rating}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Platform (Amazon/Flipkart)</label>
                <input
                  type="text"
                  name="platform"
                  value={product.platform}
                  onChange={(e) => handleChange(index, e)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Affiliate URL</label>
                <input
                  type="text"
                  name="affiliateLink"
                  value={product.affiliateLink}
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
                value={product.image}
                onChange={(e) => handleChange(index, e)}
                className={styles.input}
              />
            </div>
          </div>
        ))}
      </div>

      <button className={styles.addBtn} onClick={handleAdd}>
        <FiPlus /> Add New Product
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
