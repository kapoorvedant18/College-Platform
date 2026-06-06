"use client";

import React, { createContext, useContext, useState } from "react";
import { College } from "@/types/college";

interface CompareContextType {
  selected: College[];
  toggle: (college: College) => void;
  isSelected: (id: string) => boolean;
  clear: () => void;
}

const CompareContext = createContext<CompareContextType | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<College[]>([]);

  const toggle = (college: College) => {
    setSelected((prev) => {
      const exists = prev.find((c) => c.id === college.id);
      if (exists) return prev.filter((c) => c.id !== college.id);
      if (prev.length >= 3) return prev;
      return [...prev, college];
    });
  };

  const isSelected = (id: string) => selected.some((c) => c.id === id);

  const clear = () => setSelected([]);

  return (
    <CompareContext.Provider value={{ selected, toggle, isSelected, clear }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used inside CompareProvider");
  return ctx;
}
