"use client";
import React from "react";
import { MapPin, Bed, Bath, MoveRight } from "lucide-react";
import Link from "next/link";

const HousingCard = ({ image, title, location, price, beds, baths, url }) => {
  return (
    <Link href={url} target="_blank">
      <div className="bg-white rounded-xl shadow group hover:shadow-lg transition p-4 flex flex-col">
        <div className="h-48 w-full overflow-hidden rounded-md">
          <img
            src={image}
            alt={title}
            className=" w-full group-hover:scale-105 object-bottom object-cover transition  mb-4"
          />
        </div>
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          {location}
        </div>
        <div className="flex justify-between text-sm text-gray-700 mb-3">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            {beds} Beds
          </div>
          {/* <div className="flex hidden items-center gap-1">
            <Bath className="h-4 w-4" />
            {baths} Baths
          </div> */}
        </div>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-blue-700 font-semibold text-lg">
            ₹{price || 2500000}
          </span>
          <button className="text-blue-700 hover:underline text-sm flex items-center gap-1">
            View Details <MoveRight className="w-4 h-4" />
          </button>
        </div>
      </div>{" "}
    </Link>
  );
};

export default HousingCard;
