"use client";

import { useState } from "react";
import { useSiteContext } from "@/context/SiteContext";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import styles from "./Footer.module.css";

const socialLinks = [
  { icon: <FaFacebookF />, href: "#", label: "Facebook" },
  { icon: <FaTwitter />, href: "#", label: "Twitter" },
  { icon: <FaInstagram />, href: "#", label: "Instagram" },
  { icon: <FaYoutube />, href: "#", label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { siteData } = useSiteContext();
  const { site } = siteData;

  const socialLinks = [
    { icon: <FaFacebookF />, href: site.social.facebook, label: "Facebook" },
    { icon: <FaTwitter />, href: site.social.twitter, label: "Twitter" },
    { icon: <FaInstagram />, href: site.social.instagram, label: "Instagram" },
    { icon: <FaYoutube />, href: site.social.youtube, label: "YouTube" },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className={styles.footer} id="contact">
      <div className={`container ${styles.footerGrid}`}>
        {/* Column 1: Brand & Address */}
        <div className={styles.col}>
          <a href="#home" className={styles.logo}>
            <span className={styles.logoIcon}>✂</span>
            <span className={styles.logoText}>HAIR PIXEL</span>
          </a>
          <div className={styles.contactItem}>
            <FiMapPin className={styles.contactIcon} />
            <div>
              <p>{site.addressLine1}</p>
              <p>{site.addressLine2}</p>
            </div>
          </div>
          <div className={styles.contactItem}>
            <FiMail className={styles.contactIcon} />
            <p>{site.email}</p>
          </div>
          <div className={styles.socials}>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={styles.socialLink}
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Phone */}
        <div className={styles.col}>
          <div className={styles.phoneBlock}>
            <FiPhone className={styles.phoneIcon} />
            <span className={styles.phoneNumber}>{site.phone}</span>
          </div>
          <div className={styles.quickLinks}>
            <h4 className={styles.quickTitle}>Quick Links</h4>
            <a href="#home" className={styles.quickLink}>Home</a>
            <a href="#about" className={styles.quickLink}>About Us</a>
            <a href="#services" className={styles.quickLink}>Services</a>
            <a href="#blog" className={styles.quickLink}>Blog</a>
          </div>
        </div>

        {/* Column 3: Newsletter */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Subscribe Our Newsletter</h4>
          <p className={styles.colDesc}>
            {site.footerDesc}
          </p>
          <form className={styles.subscribeForm} onSubmit={handleSubscribe}>
            <div className={styles.inputWrapper}>
              <FiMail className={styles.inputIcon} />
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.emailInput}
                required
              />
            </div>
            <button type="submit" className={styles.subscribeBtn}>
              {subscribed ? "Subscribed!" : "Subscribe"}
              {!subscribed && <FiSend size={14} />}
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className={styles.copyright}>
        <div className="container">
          <p>© {new Date().getFullYear()} Hair Pixel. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
