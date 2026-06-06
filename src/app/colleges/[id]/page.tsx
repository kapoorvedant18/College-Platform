"use client";

import { use, useState } from "react";
import { colleges } from "@/data/colleges";
import { notFound } from "next/navigation";
import { useCompare } from "@/context/CompareContext";
import Link from "next/link";
import {
  MapPin,
  Star,
  Calendar,
  TrendingUp,
  BookOpen,
  Users,
  ArrowLeft,
  GitCompare,
} from "lucide-react";

type Tab = "overview" | "courses" | "placements";

export default function CollegeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const college = colleges.find((c) => c.id === id);
  if (!college) notFound();

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const { toggle, isSelected } = useCompare();
  const selected = isSelected(college.id);

  const fmtPkg = (n: number) => `₹${(n / 100000).toFixed(1)} LPA`;
  const fmtFee = (n: number) => `₹${(n / 100000).toFixed(1)}L/yr`;

  const tabs: { key: Tab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "courses", label: "Courses" },
    { key: "placements", label: "Placements" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 mb-6 transition-colors"
      >
        <ArrowLeft size={15} />
        Back to listings
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <div className="h-3 bg-gradient-to-r from-blue-500 to-indigo-600" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">{college.name}</h1>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin size={14} />
                <span>
                  {college.location}, {college.state}
                </span>
                <span>·</span>
                <Calendar size={14} />
                <span>Est. {college.established}</span>
              </div>
            </div>
            <span
              className={`shrink-0 text-sm font-medium px-3 py-1.5 rounded-full ${
                college.type === "Government"
                  ? "bg-green-100 text-green-700"
                  : college.type === "Private"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              {college.type}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "NIRF Rank", value: `#${college.nirf}` },
              {
                label: "Rating",
                value: (
                  <span className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    {college.rating}
                  </span>
                ),
              },
              { label: "Avg Package", value: fmtPkg(college.placements.averagePackage) },
              { label: "Fees (min)", value: fmtFee(college.fees.min) },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="bg-gray-50 rounded-lg p-3 text-center"
              >
                <p className="text-xs text-gray-500 mb-1">{label}</p>
                <p className="font-bold text-gray-800">{value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => toggle(college)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selected
                ? "bg-red-50 text-red-600 border border-red-300"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <GitCompare size={15} />
            {selected ? "Remove from Compare" : "Add to Compare"}
          </button>
        </div>

        <div className="border-t border-gray-200 flex">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-3.5 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab.key
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "overview" && (
            <div>
              <p className="text-gray-600 leading-relaxed mb-6">{college.overview}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-blue-600 uppercase mb-1">
                    Established
                  </p>
                  <p className="font-bold text-gray-800">{college.established}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-green-600 uppercase mb-1">
                    Placement Rate
                  </p>
                  <p className="font-bold text-gray-800">
                    {college.placements.placementRate}%
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "courses" && (
            <div>
              <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <BookOpen size={16} />
                Programs Offered
              </h3>
              <div className="flex flex-wrap gap-2">
                {college.courses.map((course) => (
                  <span
                    key={course}
                    className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1">Fee Range</p>
                  <p className="font-bold text-gray-800">
                    {fmtFee(college.fees.min)} – {fmtFee(college.fees.max)}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1">Programs Count</p>
                  <p className="font-bold text-gray-800">{college.courses.length}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "placements" && (
            <div>
              <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <TrendingUp size={16} />
                Placement Statistics
              </h3>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  {
                    label: "Average Package",
                    value: fmtPkg(college.placements.averagePackage),
                    color: "bg-blue-50",
                    text: "text-blue-600",
                  },
                  {
                    label: "Highest Package",
                    value: fmtPkg(college.placements.highestPackage),
                    color: "bg-green-50",
                    text: "text-green-600",
                  },
                  {
                    label: "Placement Rate",
                    value: `${college.placements.placementRate}%`,
                    color: "bg-orange-50",
                    text: "text-orange-600",
                  },
                ].map(({ label, value, color, text }) => (
                  <div key={label} className={`${color} rounded-lg p-4 text-center`}>
                    <p className={`text-xs font-semibold ${text} uppercase mb-1`}>
                      {label}
                    </p>
                    <p className="font-bold text-gray-800 text-lg">{value}</p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-600 mb-3 flex items-center gap-2">
                  <Users size={14} />
                  Top Recruiters
                </h4>
                <div className="flex flex-wrap gap-2">
                  {college.placements.topRecruiters.map((r) => (
                    <span
                      key={r}
                      className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
