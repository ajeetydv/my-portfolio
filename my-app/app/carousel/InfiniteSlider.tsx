"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode,  Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/pagination";

const logos = [
  "/img1.jpg",
  "/img2.jpg",
  "/img3.jpg",
  "/img4.jpg",
  "/img5.jpg",
  "/img6.jpg",
   "/img1.jpg",
  "/img2.jpg",
  "/img3.jpg",
  "/img4.jpg",
  "/img5.jpg",
  "/img6.jpg",
   "/img1.jpg",
  "/img2.jpg",
  "/img3.jpg",
  "/img4.jpg",
  "/img5.jpg",
  "/img6.jpg",
   
];

export default function InfiniteSlider() {
  return (
    <div className="w-full py-10">
      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView="auto"
        spaceBetween={30}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        loopAdditionalSlides={logos.length}
        speed={5000}
        freeMode={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
       
        breakpoints={{
          0: {
            slidesPerView: 2, // mobile
          },
          768: {
            slidesPerView: 2, // tablet
          },
          1024: {
            slidesPerView: 5, // desktop
          },
        }}

        className="mySwiper"
      >
        {[...logos, ...logos].map((logo, i) => (
          <SwiperSlide key={i} style={{ width: "250px" }}>
            <div className="bg-gray-200 h-40 flex items-center justify-center rounded-xl">
              {logo}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}