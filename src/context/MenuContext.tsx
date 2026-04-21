import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { MenuItem } from "@/types/menu";
import { DEFAULT_MENU } from "@/data/menu";

interface MenuContextType {
  menuItems: any[];
  categories: any[];
  isLoading: boolean;
  refreshMenu: () => Promise<void>;
}

const STORAGE_KEY = "sweet_spoon_menu";

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshMenu = useCallback(async () => {
    setIsLoading(true);
    try {
      const [itemsRes, catsRes] = await Promise.all([
        fetch("http://localhost:5000/api/products"),
        fetch("http://localhost:5000/api/products/categories")
      ]);
      const itemsData = await itemsRes.json();
      const catsData = await catsRes.json();

      setMenuItems(itemsData.products || []);
      setCategories(catsData.categories || []);
    } catch (error) {
      console.error("Failed to fetch menu:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMenu();
  }, [refreshMenu]);

  return (
    <MenuContext.Provider value={{ menuItems, categories, isLoading, refreshMenu }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("useMenu must be used within MenuProvider");
  return ctx;
}
