"use client";

import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import { ProductData } from "../data/productData";
import { FaChevronRight } from "react-icons/fa";

const FeatureProduct = () => {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= ProductData.length ? 0 : prev + visibleCount
    );
  };

  const visibleProducts = ProductData.slice(
    startIndex,
    startIndex + visibleCount
  );

  return (
    <section className="py-16 bg-green-50">
      <h2 className="text-[#2D5016] font-[var(--font-poppins)] font-semibold text-[52px] text-center mb-12">
        Featured Product
      </h2>

      <div className="max-w-7xl mx-auto px-4 relative flex items-center gap-4">
        <div className="grid grid-cols-4 gap-6 flex-1 pl-15">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              categories={product.categories}
              priceRange={product.priceRange}
              rating={product.rating}
              onAddToCart={() => console.log(`${product.title} added to cart`)}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-12 h-12 flex items-center justify-center border border-green-700 text-green-700 hover:text-white rounded-full hover:bg-green-700 transition z-10"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default FeatureProduct;
