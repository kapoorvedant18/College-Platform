"use client";

import Link from "next/link";
import { useCompare } from "@/context/CompareContext";
import { X, GitCompare } from "lucide-react";

export default function CompareBar() {
  const { selected, toggle, clear } = useCompare();

  if (selected.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-xl">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
          <GitCompare size={16} />
          <span>Compare ({selected.length}/3)</span>
        </div>
        <div className="flex gap-2 flex-1 flex-wrap">
          {selected.map((c) => (
            <div
              key={c.id}
              className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
            >
              <span>{c.name}</span>
              <button onClick={() => toggle(c)}>
                <X size={13} />
              </button>
            </div>
          ))}
          {Array.from({ length: 3 - selected.length }).map((_, i) => (
            <div
              key={i}
              className="flex items-center px-3 py-1 rounded-full text-sm border border-dashed border-gray-300 text-gray-400"
            >
              Add college
            </div>
          ))}
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={clear}
            className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2"
          >
            Clear
          </button>
          <Link
            href="/compare"
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Compare Now
          </Link>
        </div>
      </div>
    </div>
  );
}
