"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { defaultData } from "@/data/defaults";

const SiteContext = createContext();

export const useSiteContext = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSiteContext must be used within a SiteProvider");
  }
  return context;
};

export const SiteProvider = ({ children }) => {
  const [siteData, setSiteData] = useState(defaultData);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Load from local storage on mount
    const storedData = localStorage.getItem("hairPixelSiteData");
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        // Merge with defaults to ensure new fields are present if defaults update
        setSiteData((prev) => ({ ...prev, ...parsed }));
      } catch (err) {
        console.error("Failed to parse site data from localStorage", err);
      }
    }
    setIsHydrated(true);
  }, []);

  const updateSection = (sectionKey, newData) => {
    setSiteData((prev) => {
      const updatedData = { ...prev, [sectionKey]: newData };
      localStorage.setItem("hairPixelSiteData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  const resetSection = (sectionKey) => {
    setSiteData((prev) => {
      const updatedData = { ...prev, [sectionKey]: defaultData[sectionKey] };
      localStorage.setItem("hairPixelSiteData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  const resetAll = () => {
    setSiteData(defaultData);
    localStorage.removeItem("hairPixelSiteData");
  };

  // Don't render children until hydrated to prevent hydration mismatch
  if (!isHydrated) {
    return null; // Or a loading spinner if preferred
  }

  return (
    <SiteContext.Provider
      value={{ siteData, updateSection, resetSection, resetAll }}
    >
      {children}
    </SiteContext.Provider>
  );
};
