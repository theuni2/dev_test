"use client";
import React, { useEffect, useState } from "react";
import HousingHero from "./HousingHero";
import HousingFilters from "./HousingFilters";
import HousingCard from "./HousingCard";
import GetHouses from "@/app/house/data";

const housingComp = () => {
   const [search, setSearch] = useState("");
   const [priceRange, setPriceRange] = useState("");
   const [currentPage, setCurrentPage] = useState(1);
   const [data, setData] = useState([]);

   const itemsPerPage = 12;

   const filteredData = data.filter((item) => {
      const matchesSearch =
         item.title?.toLowerCase().includes(search.toLowerCase()) ||
         item.location?.toLowerCase().includes(search.toLowerCase());

      const matchesPrice =
         !priceRange ||
         (priceRange === "2000000" && item.price < 2000000) ||
         (priceRange === "5000000" && item.price < 5000000) ||
         (priceRange === "10000000" && item.price < 10000000) ||
         (priceRange === "10000001" && item.price >= 10000001);

      return matchesSearch && matchesPrice;
   });

   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
   const paginatedData = filteredData.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage,
   );

   const handlePageChange = (page) => {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" }); // Optional scroll-to-top
   };

   useEffect(() => {
      const data = GetHouses();
      setData(data);
   }, []);
   return (
      <div className="min-h-screen bg-gray-50">
         <HousingHero />
         <div className="max-w-7xl mx-auto px-4 py-8">
            <HousingFilters
               search={search}
               setSearch={setSearch}
               priceRange={priceRange}
               setPriceRange={setPriceRange}
            />

            {paginatedData.length > 0 ? (
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedData.map((item, idx) => (
                     <HousingCard key={idx} {...item} />
                  ))}
               </div>
            ) : (
               <p className="text-center text-gray-500 mt-10">
                  No listings found.
               </p>
            )}

            {/* Pagination */}
            {/* Pagination */}
            {totalPages > 1 && (
               <div className="flex justify-center mt-10 space-x-2 items-center">
                  <button
                     onClick={() =>
                        currentPage > 1 && handlePageChange(currentPage - 1)
                     }
                     className={`px-3 py-1 rounded-md text-sm ${
                        currentPage === 1
                           ? "text-gray-400 cursor-not-allowed"
                           : "text-blue-700 hover:bg-blue-100"
                     }`}
                     disabled={currentPage === 1}
                  >
                     ‹
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => index + 1)
                     .filter((page) => {
                        // Show only 3 pages: current, and one on each side
                        return (
                           page === 1 ||
                           page === totalPages ||
                           (page >= currentPage - 1 && page <= currentPage + 1)
                        );
                     })
                     .map((page, i, arr) => {
                        // Show ellipsis if there's a gap
                        const prevPage = arr[i - 1];
                        const showEllipsis = prevPage && page - prevPage > 1;
                        return (
                           <React.Fragment key={page}>
                              {showEllipsis && (
                                 <span className="text-gray-400">...</span>
                              )}
                              <button
                                 onClick={() => handlePageChange(page)}
                                 className={`px-3 py-1 rounded-md text-sm ${
                                    currentPage === page
                                       ? "bg-blue-700 text-white"
                                       : "bg-white text-blue-700 border border-blue-300 hover:bg-blue-100"
                                 }`}
                              >
                                 {page}
                              </button>
                           </React.Fragment>
                        );
                     })}

                  <button
                     onClick={() =>
                        currentPage < totalPages &&
                        handlePageChange(currentPage + 1)
                     }
                     className={`px-3 py-1 rounded-md text-sm ${
                        currentPage === totalPages
                           ? "text-gray-400 cursor-not-allowed"
                           : "text-blue-700 hover:bg-blue-100"
                     }`}
                     disabled={currentPage === totalPages}
                  >
                     ›
                  </button>
               </div>
            )}
         </div>
      </div>
   );
};

export default housingComp;
