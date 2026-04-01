"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const ScrollCard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current || !cardRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        {
          x: 300,      // Start from right
          opacity: 0,
        },
        {
          x: 0,        // Move to original position
          opacity: 1,
          ease: "none", // IMPORTANT for smooth scroll syncing
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 30%",
            scrub: true,   // 👈 makes it smooth while scrolling
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className=" flex items-center justify-center"
    >
      <div
        ref={cardRef}
        className="w-80 p-6 bg-white rounded-2xl shadow-xl"
      >
        <h2 className="text-xl font-bold mb-2">Smooth Scroll Card</h2>
        <p className="text-gray-600">
          This card slides smoothly from right to left while scrolling.
        </p>
      </div>
    </section>
  )
}

export default ScrollCard