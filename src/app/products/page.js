"use client";

import { useState, useMemo } from "react";
import { FiSearch, FiChevronDown, FiPackage } from "react-icons/fi";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import ProductCard from "@/components/ProductCard/ProductCard";
import { useSiteContext } from "@/context/SiteContext";
import { categories } from "@/data/defaults";
import styles from "./products.module.css";

export default function ProductsPage() {
  const { siteData } = useSiteContext();
  const products = siteData.products;

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, products]);

  const getCategoryCount = (category) => {
    if (category === "All") return products.length;
    return products.filter((p) => p.category === category).length;
  };

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Page Header */}
        <section className={styles.pageHeader}>
          <div className={styles.headerBg} />
          <div className={`container ${styles.headerContent}`}>
            <div className={styles.breadcrumb}>
              <a href="/" className={styles.breadcrumbLink}>Home</a>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>Products</span>
            </div>
            <div className="accent-line" />
            <h1 className={styles.pageTitle}>Products We Use</h1>
            <p className={styles.pageSubtitle}>
              Discover the salon-grade products our expert stylists trust for every
              treatment. These are the same premium products we use during our
              services — now available for you to bring the salon experience home.
            </p>
            <div className={styles.headerStats}>
              <div className={styles.headerStat}>
                <FiPackage className={styles.headerStatIcon} />
                <span>{products.length} Products</span>
              </div>
              <div className={styles.headerStat}>
                <span className={styles.headerStatDot} />
                <span>{categories.length - 1} Categories</span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Search Section */}
        <section className={`container ${styles.filterSection}`}>
          <div className={styles.filterBar}>
            {/* Search */}
            <div className={styles.searchWrapper}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                id="product-search"
              />
              {searchQuery && (
                <button
                  className={styles.clearBtn}
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* Category Dropdown — Mobile */}
            <div className={styles.dropdownWrapper}>
              <button
                className={styles.dropdownToggle}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                id="category-dropdown"
              >
                <span>{activeCategory}</span>
                <FiChevronDown
                  className={`${styles.dropdownArrow} ${
                    isDropdownOpen ? styles.dropdownArrowOpen : ""
                  }`}
                />
              </button>
              {isDropdownOpen && (
                <div className={styles.dropdownMenu}>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`${styles.dropdownItem} ${
                        activeCategory === cat ? styles.dropdownItemActive : ""
                      }`}
                      onClick={() => {
                        setActiveCategory(cat);
                        setIsDropdownOpen(false);
                      }}
                    >
                      {cat}
                      <span className={styles.dropdownCount}>
                        {getCategoryCount(cat)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Category Pills — Desktop */}
          <div className={styles.categoryPills}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.pill} ${
                  activeCategory === cat ? styles.pillActive : ""
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                <span className={styles.pillCount}>{getCategoryCount(cat)}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Products Grid */}
        <section className={`container ${styles.productsSection}`}>
          {filteredProducts.length > 0 ? (
            <>
              <div className={styles.resultsInfo}>
                <p className={styles.resultsText}>
                  Showing <strong>{filteredProducts.length}</strong>{" "}
                  {filteredProducts.length === 1 ? "product" : "products"}
                  {activeCategory !== "All" && (
                    <> in <strong>{activeCategory}</strong></>
                  )}
                  {searchQuery && (
                    <> matching &quot;<strong>{searchQuery}</strong>&quot;</>
                  )}
                </p>
              </div>
              <div className={styles.grid}>
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>🔍</div>
              <h3 className={styles.emptyTitle}>No Products Found</h3>
              <p className={styles.emptyText}>
                Try adjusting your search or category filter to find what you&apos;re
                looking for.
              </p>
              <button
                className="btn-primary"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* Affiliate Disclaimer */}
        <section className={`container ${styles.disclaimer}`}>
          <p>
            <strong>Disclaimer:</strong> The &quot;Buy Now&quot; buttons redirect you to
            Amazon or Flipkart, where you can complete your purchase. We may earn
            a small commission at no additional cost to you. All products are
            independently selected by our salon professionals.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
