"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { banners } from "../data/bannerData";

const HeroSlider = () => {
  return (
    <section className="relative w-full h-[85vh] overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="w-full h-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id} className="relative">
            {/* Background Image */}
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              priority
              className="object-cover brightness-[0.85]"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/25" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-start justify-center text-white px-6 sm:px-20">
              <h1 className="text-3xl sm:text-5xl font-bold mb-3 drop-shadow-lg">
                {banner.title}
              </h1>
              <p className="text-lg sm:text-xl mb-6 drop-shadow-md">
                {banner.subtitle}
              </p>

              <div className="flex gap-4">
                <button className="bg-[#EA8C00] hover:bg-[#ff9f1a] text-white font-semibold px-8 py-3 rounded-2xl transition">
                  {banner.primaryBtn}
                </button>
                <button className="bg-[#EA8C00]/90 hover:bg-[#ff9f1a] text-white font-semibold px-8 py-3 rounded-2xl transition">
                  {banner.secondaryBtn}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination styles */}
      <style jsx global>{`
        .swiper-pagination-bullet {
          background: #fff;
          opacity: 0.6;
          width: 10px;
          height: 10px;
        }
        .swiper-pagination-bullet-active {
          background: #ea8c00;
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;
