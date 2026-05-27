"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "Home", href: "/#home", isHash: true },
  { label: "About", href: "/#about", isHash: true },
  { label: "Services", href: "/#services", isHash: true },
  { label: "Products", href: "/products", isHash: false },
  { label: "Gallery", href: "/#gallery", isHash: true },
  { label: "Blog", href: "/#blog", isHash: true },
  { label: "Contact", href: "/#contact", isHash: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const handleNavClick = (e, link) => {
    setIsMobileOpen(false);

    // For hash links on the homepage, scroll smoothly
    if (link.isHash && pathname === "/") {
      e.preventDefault();
      const hash = link.href.replace("/", "");
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    // For hash links on other pages, navigate to homepage + hash (handled by browser)
    // For page links like /products, let Next.js handle routing
  };

  const isActive = (link) => {
    if (!link.isHash) {
      return pathname === link.href;
    }
    return false;
  };

  return (
    <nav
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}
      id="navbar"
    >
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>✂</span>
          <span className={styles.logoText}>HAIR PIXEL</span>
        </Link>

        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.isHash ? (
                <a
                  href={link.href}
                  className={styles.navLink}
                  onClick={(e) => handleNavClick(e, link)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={`${styles.navLink} ${
                    isActive(link) ? styles.navLinkActive : ""
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <Link href="/#contact" className={`btn-primary ${styles.bookBtn}`}>
          Book Now
        </Link>

        <button
          className={styles.hamburger}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`${styles.mobileOverlay} ${
          isMobileOpen ? styles.overlayActive : ""
        }`}
        onClick={() => setIsMobileOpen(false)}
      />
      <div
        className={`${styles.mobileDrawer} ${
          isMobileOpen ? styles.drawerActive : ""
        }`}
      >
        <div className={styles.drawerHeader}>
          <span className={styles.logoText}>HAIR PIXEL</span>
          <button
            onClick={() => setIsMobileOpen(false)}
            className={styles.drawerClose}
            aria-label="Close menu"
          >
            <HiX size={24} />
          </button>
        </div>
        <ul className={styles.drawerLinks}>
          {navLinks.map((link, i) => (
            <li
              key={link.label}
              style={{ animationDelay: `${i * 0.05}s` }}
              className={isMobileOpen ? styles.drawerLinkAnimate : ""}
            >
              {link.isHash ? (
                <a
                  href={link.href}
                  className={styles.drawerLink}
                  onClick={(e) => handleNavClick(e, link)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={`${styles.drawerLink} ${
                    isActive(link) ? styles.drawerLinkActive : ""
                  }`}
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className={`btn-primary ${styles.drawerBookBtn}`}
          onClick={() => setIsMobileOpen(false)}
        >
          Book Now
        </Link>
      </div>
    </nav>
  );
}
