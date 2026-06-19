import Link from "next/link";
import { 
  FiHome, 
  FiInfo, 
  FiGrid, 
  FiClock, 
  FiFileText, 
  FiShoppingBag,
  FiSettings,
  FiArrowLeft,
  FiUsers
} from "react-icons/fi";
import styles from "./AdminSidebar.module.css";

const tabs = [
  { id: "hero", label: "Hero Section", icon: <FiHome /> },
  { id: "about", label: "About Section", icon: <FiInfo /> },
  { id: "services", label: "Services", icon: <FiGrid /> },
  { id: "hours", label: "Opening Hours", icon: <FiClock /> },
  { id: "blog", label: "Blog Posts", icon: <FiFileText /> },
  { id: "products", label: "Products", icon: <FiShoppingBag /> },
  { id: "stylists", label: "Stylists", icon: <FiUsers /> },
  { id: "settings", label: "Site Settings", icon: <FiSettings /> },
];

export default function AdminSidebar({ activeTab, setActiveTab }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.logoIcon}>✂</span>
        <h2 className={styles.title}>CMS Admin</h2>
      </div>

      <nav className={styles.nav}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.navItem} ${
              activeTab === tab.id ? styles.active : ""
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className={styles.icon}>{tab.icon}</span>
            <span className={styles.label}>{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className={styles.footer}>
        <Link href="/" className={styles.backLink}>
          <FiArrowLeft /> Back to Site
        </Link>
      </div>
    </aside>
  );
}
