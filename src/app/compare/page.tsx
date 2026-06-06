"use client";

import { useCompare } from "@/context/CompareContext";
import Link from "next/link";
import { ArrowLeft, Star, Check, X } from "lucide-react";

export default function ComparePage() {
  const { selected, toggle, clear } = useCompare();

  const fmtPkg = (n: number) => `₹${(n / 100000).toFixed(1)} LPA`;
  const fmtFee = (n: number) => `₹${(n / 100000).toFixed(1)}L`;

  const rows: { label: string; render: (c: (typeof selected)[0]) => React.ReactNode }[] = [
    { label: "Location", render: (c) => `${c.location}, ${c.state}` },
    { label: "Type", render: (c) => c.type },
    { label: "Established", render: (c) => c.established },
    {
      label: "NIRF Rank",
      render: (c) => (
        <span className="font-bold text-blue-600">#{c.nirf}</span>
      ),
    },
    {
      label: "Rating",
      render: (c) => (
        <span className="flex items-center justify-center gap-1">
          <Star size={13} className="text-yellow-400 fill-yellow-400" />
          <span className="font-semibold">{c.rating}</span>
        </span>
      ),
    },
    {
      label: "Fees (min/yr)",
      render: (c) => fmtFee(c.fees.min),
    },
    {
      label: "Fees (max/yr)",
      render: (c) => fmtFee(c.fees.max),
    },
    {
      label: "Avg Package",
      render: (c) => (
        <span className="font-semibold text-green-700">
          {fmtPkg(c.placements.averagePackage)}
        </span>
      ),
    },
    {
      label: "Highest Package",
      render: (c) => fmtPkg(c.placements.highestPackage),
    },
    {
      label: "Placement Rate",
      render: (c) => `${c.placements.placementRate}%`,
    },
    {
      label: "Courses",
      render: (c) => c.courses.join(", "),
    },
    {
      label: "Top Recruiters",
      render: (c) => c.placements.topRecruiters.slice(0, 3).join(", "),
    },
  ];

  const getBest = (key: keyof (typeof selected)[0]) => {
    if (selected.length < 2) return null;
    return selected.reduce((best, c) => {
      const val = c[key] as number;
      return val < (best[key] as number) ? c : best;
    });
  };

  const bestNirf = getBest("nirf");
  const bestRating = selected.length >= 2
    ? selected.reduce((b, c) => (c.rating > b.rating ? c : b))
    : null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 mb-2 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to listings
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Compare Colleges</h1>
        </div>
        {selected.length > 0 && (
          <button
            onClick={clear}
            className="text-sm text-red-500 hover:text-red-600 border border-red-200 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {selected.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <div className="text-5xl mb-4">⚖️</div>
          <p className="text-lg font-medium text-gray-600 mb-2">No colleges selected</p>
          <p className="text-sm mb-6">Go to the listing and click "Compare" on colleges</p>
          <Link
            href="/"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Browse Colleges
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-4 text-sm font-semibold text-gray-500 w-40 bg-gray-50">
                    Feature
                  </th>
                  {selected.map((c) => (
                    <th key={c.id} className="p-4 text-center min-w-48">
                      <div className="relative">
                        <button
                          onClick={() => toggle(c)}
                          className="absolute -top-1 -right-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <X size={14} />
                        </button>
                        <div className="h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-3" />
                        <p className="font-bold text-gray-900 text-sm">{c.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {c.location}, {c.state}
                        </p>
                        {c.id === bestNirf?.id && (
                          <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            🏆 Best Rank
                          </span>
                        )}
                        {c.id === bestRating?.id && c.id !== bestNirf?.id && (
                          <span className="inline-block mt-1 text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                            ⭐ Top Rated
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                  {selected.length < 3 && (
                    <th className="p-4 text-center min-w-40">
                      <Link
                        href="/"
                        className="inline-flex flex-col items-center gap-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-400 hover:border-blue-400 hover:text-blue-400 transition-colors"
                      >
                        <span className="text-2xl">+</span>
                        <span className="text-xs">Add College</span>
                      </Link>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.label}
                    className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                  >
                    <td className="p-4 text-sm font-medium text-gray-600 bg-gray-50 border-r border-gray-100">
                      {row.label}
                    </td>
                    {selected.map((c) => (
                      <td key={c.id} className="p-4 text-sm text-gray-700 text-center">
                        {row.render(c)}
                      </td>
                    ))}
                    {selected.length < 3 && <td />}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
