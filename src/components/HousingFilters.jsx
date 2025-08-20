import React from "react";
import { Search, ChevronDown } from "lucide-react";

const HousingFilters = ({ search, setSearch, priceRange, setPriceRange }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
      {/* Search Input with Icon */}
      <div className="relative w-full sm:w-1/2">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Search by title or location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Custom Select */}
      <div className="relative w-full sm:w-1/4">
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="appearance-none w-full bg-white border border-gray-300 text-gray-700 px-4 py-2 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Filter by Price</option>
          <option value="2000000">Below ₹20 Lakhs</option>

          <option value="5000000">Below ₹50 Lakhs</option>
          <option value="10000000">Below ₹1 Crore</option>
          <option value="10000001">Above ₹1 Crore</option>
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          size={18}
        />
      </div>
    </div>
  );
};

export default HousingFilters;
