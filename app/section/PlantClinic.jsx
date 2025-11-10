"use client";

import React from "react";
import Image from "next/image";
import { FaCamera } from "react-icons/fa";
import plantImage from "../../public/products/1.jpg";
export default function PlantClinic() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto  flex flex-col lg:flex-row items-center gap-8 px-20">
        <div className="lg:w-7/12 text-left">
          <h2 className="text-4xl font-bold text-[#2D5016] mb-4">
            Plant Clinic Analysis
          </h2>
          <p className="text-gray-700 mb-8 max-w-xl">
            Upload a photo of your plant and get instant AI-powered diagnosis
            with treatment recommendations from our experts
          </p>

          <label className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full cursor-pointer hover:bg-green-700 transition">
            <FaCamera />
            Diagnose Your Plant
            <input type="file" className="hidden" />
          </label>
        </div>

        <div className="lg:w-5/12 w-full relative h-80 lg:h-[300px] rounded-lg overflow-hidden shadow-md">
          <Image
            src={plantImage}
            alt="Plant Clinic"
            fill
            style={{ objectFit: "cover" }}
            className="rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}
