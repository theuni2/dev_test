import React from "react";
import Link from "next/link";
import { data } from "../app/government-schemes/data";
// Reusable list of soft random color classes
const bgColors = [
  "bg-red-100/60 hover:bg-red-200 border-red-200 hover:border-red-300",
  "bg-blue-100/60 hover:bg-blue-200 border-blue-200 hover:border-blue-300",
  "bg-green-100/60 hover:bg-green-200 border-green-200 hover:border-green-300",
  "bg-yellow-100/60 hover:bg-yellow-200 border-yellow-200 hover:border-yellow-300",
  "bg-purple-100/60 hover:bg-purple-200 border-purple-200 hover:border-purple-300",
  "bg-pink-100/60 hover:bg-pink-200 border-pink-200 hover:border-pink-300",
  "bg-orange-100/60 hover:bg-orange-200 border-orange-200 hover:border-orange-300",
  "bg-teal-100/60 hover:bg-teal-200 border-teal-200 hover:border-teal-300",
  "bg-indigo-100/60 hover:bg-indigo-200 border-indigo-200 hover:border-indigo-300",
  "bg-emerald-100/60 hover:bg-emerald-200 border-emerald-200 hover:border-emerald-300",
];

const FeaturedSchemesSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-blue-900">
          Government Schemes
        </h2>
        <Link
          href="/government-schemes"
          className="text-blue-700 whitespace-nowrap text-sm sm:text-base hover:underline"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.slice(0, 6).map((item, index) => {
          const colorClasses = bgColors[index % bgColors.length];

          return (
            <Link
              key={item.id}
              href={`/government-schemes/${item.id}`} // dynamic route
              className={`min-h-[60px] p-4 md:py-8 rounded-md border transition-all duration-300 shadow-sm text-sm font-medium ${colorClasses}`}
            >
              <h3 className="text-lg font-semibold text-center">
                {item.title}
              </h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedSchemesSection;
