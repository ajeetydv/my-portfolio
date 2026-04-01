"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const slides = [
  {
    title: "Card One",
    image: "/images/project1.png",
  },
  {
    title: "Card Two",
    image: "/images/project1.png",
  },
  {
    title: "Card Three",
    image: "/images/project1.png",
  },
  {
    title: "Card Four",
    image: "/images/project1.png",
  },
];

export default function AutoCarousel() {
  const autoplay = useRef(
    Autoplay({
      delay: 1000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
      skipSnaps: false,
    },
    [autoplay.current]
  );

  return (
    <div className="overflow-hidden w-full" ref={emblaRef}>
      <div className="flex">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="min-w-[100%] sm:min-w-[50%] lg:min-w-[33.333%] p-4"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold">{slide.title}</h3>
                <button className="mt-2 px-4 py-2 bg-black text-white rounded">
                  View More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}