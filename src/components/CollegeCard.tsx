"use client";

import Link from "next/link";
import { College } from "@/types/college";
import { useCompare } from "@/context/CompareContext";
import { MapPin, Star, Users, BookOpen } from "lucide-react";

interface Props {
  college: College;
}

export default function CollegeCard({ college }: Props) {
  const { toggle, isSelected } = useCompare();
  const selected = isSelected(college.id);

  const fmtFee = (n: number) =>
    n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString()}`;

  const fmtPkg = (n: number) =>
    n >= 100000 ? `₹${(n / 100000).toFixed(1)} LPA` : `₹${n}`;

  return (
    <div className="bg-white rounded-xl border border-gray-200 hover:shadow-md transition-shadow overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <Link
              href={`/colleges/${college.id}`}
              className="font-semibold text-gray-900 hover:text-blue-600 transition-colors text-base leading-snug"
            >
              {college.name}
            </Link>
            <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
              <MapPin size={13} />
              <span>
                {college.location}, {college.state}
              </span>
            </div>
          </div>
          <span
            className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full ${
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

        <div className="grid grid-cols-3 gap-3 text-center py-3 border-y border-gray-100 mb-3">
          <div>
            <p className="text-xs text-gray-500">NIRF Rank</p>
            <p className="font-bold text-gray-800">#{college.nirf}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Avg Package</p>
            <p className="font-bold text-gray-800">
              {fmtPkg(college.placements.averagePackage)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Fees/yr</p>
            <p className="font-bold text-gray-800">{fmtFee(college.fees.min)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="font-medium text-sm">{college.rating}</span>
            <span className="text-xs text-gray-400">
              ({college.reviews.toLocaleString()})
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <BookOpen size={13} />
            <span>{college.courses.length} courses</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Users size={13} />
            <span>{college.placements.placementRate}% placed</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/colleges/${college.id}`}
            className="flex-1 text-center text-sm py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors font-medium"
          >
            View Details
          </Link>
          <button
            onClick={() => toggle(college)}
            className={`flex-1 text-sm py-2 rounded-lg font-medium transition-colors ${
              selected
                ? "bg-red-50 text-red-600 border border-red-300 hover:bg-red-100"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {selected ? "Remove" : "Compare"}
          </button>
        </div>
      </div>
    </div>
  );
}
