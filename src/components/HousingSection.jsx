"use client";
import React, { useEffect, useState } from "react";
import HousingCard from "./HousingCard";
import Link from "next/link";
import GetHouses from "@/app/house/data";

const HousingSection = () => {
   const [data, setData] = useState();
   useEffect(() => {
      const data = GetHouses();
      setData(data);
   }, []);
   return (
      <section className=" max-w-7xl mx-auto px-4  py-10">
         <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl sm:text-3xl flex gap-1.5 font-bold text-blue-900">
               Featured Housing{" "}
               <span className=" md:block hidden">Listings</span>
            </h2>
            <Link
               href="/house"
               className="text-blue-700 text-sm sm:text-base hover:underline"
            >
               View All →
            </Link>
         </div>
         <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.slice(0, 3).map((item, idx) => (
               <HousingCard key={idx} {...item} />
            ))}
         </div>
      </section>
   );
};

export default HousingSection;
