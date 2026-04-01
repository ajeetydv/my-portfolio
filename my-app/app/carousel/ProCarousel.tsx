"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useRef, useState } from "react";

export default function ProCarousel() {

  const autoplay = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center"
    },
    [autoplay.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const slides = [1,2,3,4,5,6];

  return (
    <div className="relative max-w-6xl mx-auto py-20">

      {/* Gradient edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10"/>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10"/>

      {/* Slider */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">

          {slides.map((slide, index) => {

            const isActive = index === selectedIndex;

            return (
              <div
                key={slide}
                className="flex-[0_0_80%] md:flex-[0_0_50%] lg:flex-[0_0_33%] p-6 transition-all duration-500"
              >
                <div
                  className={`h-72 rounded-2xl flex items-center justify-center text-2xl font-bold transition-all duration-500
                  ${isActive
                    ? "scale-100 bg-black text-white shadow-2xl"
                    : "scale-90 bg-gray-200 blur-[1px] opacity-70"}
                  `}
                >
                  Card {slide}
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-black text-white w-10 h-10 rounded-full z-20"
      >
        ←
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white w-10 h-10 rounded-full z-20"
      >
        →
      </button>

      {/* Pagination */}
      <div className="flex justify-center gap-3 mt-10">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`transition-all duration-300 rounded-full
              ${index === selectedIndex
                ? "w-8 h-3 bg-black"
                : "w-3 h-3 bg-gray-400"}
            `}
          />
        ))}
      </div>

    </div>
  );
}