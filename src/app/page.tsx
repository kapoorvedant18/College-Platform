"use client";

import { useState, useMemo } from "react";
import { colleges, states, collegeTypes } from "@/data/colleges";
import CollegeCard from "@/components/CollegeCard";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { College } from "@/types/college";

type SortKey = "ranking" | "rating" | "fees" | "placements";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [maxFees, setMaxFees] = useState(600000);
  const [sortBy, setSortBy] = useState<SortKey>("ranking");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = colleges.filter((c) => {
      const matchQuery =
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.location.toLowerCase().includes(query.toLowerCase()) ||
        c.state.toLowerCase().includes(query.toLowerCase());
      const matchState = !selectedState || c.state === selectedState;
      const matchType = !selectedType || c.type === selectedType;
      const matchFees = c.fees.min <= maxFees;
      return matchQuery && matchState && matchType && matchFees;
    });

    result = [...result].sort((a: College, b: College) => {
      if (sortBy === "ranking") return a.nirf - b.nirf;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "fees") return a.fees.min - b.fees.min;
      if (sortBy === "placements")
        return b.placements.averagePackage - a.placements.averagePackage;
      return 0;
    });

    return result;
  }, [query, selectedState, selectedType, maxFees, sortBy]);

  const activeFilters =
    (selectedState ? 1 : 0) + (selectedType ? 1 : 0) + (maxFees < 600000 ? 1 : 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Find Your Dream College
        </h1>
        <p className="text-gray-500">
          Explore {colleges.length} top colleges across India
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search colleges, cities, states..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
            showFilters || activeFilters > 0
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
          }`}
        >
          <SlidersHorizontal size={16} />
          Filters
          {activeFilters > 0 && (
            <span className="bg-white text-blue-600 rounded-full text-xs w-5 h-5 flex items-center justify-center font-bold">
              {activeFilters}
            </span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6 grid grid-cols-1 md:grid-cols-4 gap-5">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
              State
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All States</option>
              {states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
              Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              {collegeTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
              Max Fees/yr: ₹{(maxFees / 100000).toFixed(1)}L
            </label>
            <input
              type="range"
              min={50000}
              max={600000}
              step={10000}
              value={maxFees}
              onChange={(e) => setMaxFees(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ranking">NIRF Ranking</option>
              <option value="rating">Rating</option>
              <option value="fees">Fees (Low to High)</option>
              <option value="placements">Avg Package</option>
            </select>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-700">{filtered.length}</span> colleges
        </p>
        {activeFilters > 0 && (
          <button
            onClick={() => {
              setSelectedState("");
              setSelectedType("");
              setMaxFees(600000);
            }}
            className="text-sm text-blue-600 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Search size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-lg font-medium">No colleges found</p>
          <p className="text-sm">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      )}
    </div>
  );
}
