"use client";

import Image from "next/image";
import { FaStar, FaRegStar } from "react-icons/fa";

export default function ProductCard({
  image,
  title,
  categories,
  priceRange,
  rating = 0,
  onAddToCart,
}) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden relative group">
      {/* Image */}
      {image && (
        <div className="w-full relative aspect-[1/1] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            style={{ objectFit: "cover" }}
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      {/* Card Info */}
      <div className="p-4 text-left relative z-10">
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        {categories && (
          <p className="text-sm text-gray-500 mb-1">{categories.join(", ")}</p>
        )}
        <p className="text-green-700 font-[32px] font-semibold mb-2">{priceRange}</p>

        <div className="flex items-center mb-2">
          {[1, 2, 3, 4, 5].map((i) =>
            i <= rating ? (
              <FaStar key={i} className="text-yellow-400 mr-1" />
            ) : (
              <FaRegStar key={i} className="text-gray-300 mr-1" />
            )
          )}
        </div>

        {/* Default Add to Cart button at bottom */}
        <button
          onClick={onAddToCart}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition w-full group-hover:opacity-0"
        >
          Add to Cart
        </button>
      </div>

      {/* Overlay on hover with transparent background */}
      <div className="absolute inset-0 bg-white bg-opacity-20 flex flex-col justify-between opacity-0 group-hover:opacity-90 transition duration-300 z-20 cursor-pointer">
        {/* Add to Cart button centered on hover */}
        <div className="flex items-center justify-center flex-1">
          <button
            onClick={onAddToCart}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition "
          >
            Add to Cart
          </button>
        </div>

        {/* View Details full width at bottom */}
        <div className="p-4">
          <button className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
