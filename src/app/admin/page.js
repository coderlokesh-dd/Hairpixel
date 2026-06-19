"use client";

import { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import HeroEditor from "@/components/admin/HeroEditor";
import AboutEditor from "@/components/admin/AboutEditor";
import ServicesEditor from "@/components/admin/ServicesEditor";
import HoursEditor from "@/components/admin/HoursEditor";
import BlogEditor from "@/components/admin/BlogEditor";
import ProductsEditor from "@/components/admin/ProductsEditor";
import StylistsEditor from "@/components/admin/StylistsEditor";
import SiteSettingsEditor from "@/components/admin/SiteSettingsEditor";
import styles from "./admin.module.css";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("hero");

  const renderContent = () => {
    switch (activeTab) {
      case "hero":
        return <HeroEditor />;
      case "about":
        return <AboutEditor />;
      case "services":
        return <ServicesEditor />;
      case "hours":
        return <HoursEditor />;
      case "blog":
        return <BlogEditor />;
      case "products":
        return <ProductsEditor />;
      case "stylists":
        return <StylistsEditor />;
      case "settings":
        return <SiteSettingsEditor />;
      default:
        return <HeroEditor />;
    }
  };

  return (
    <div className={styles.adminLayout}>
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className={styles.mainContent}>
        <div className={styles.contentContainer}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
