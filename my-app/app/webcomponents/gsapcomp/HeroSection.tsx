"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!heroRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(".hero-item", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex flex-col justify-center items-center bg-black text-white"
    >
      <h1 className="hero-item text-6xl font-bold mb-6">
        Build The Future
      </h1>
      <p className="hero-item text-lg opacity-70">
        Scroll to experience animation
      </p>
    </section>
  )
}

export default HeroSection