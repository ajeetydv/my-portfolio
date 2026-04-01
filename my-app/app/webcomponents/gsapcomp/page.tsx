"use client"

import { useEffect, useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const Typewriter: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const textRef = useRef<HTMLHeadingElement | null>(null)

  const text = "About Me"

  useLayoutEffect(() => {
    if (!sectionRef.current || !textRef.current) return

    const ctx = gsap.context(() => {
      // Clear text initially
      textRef.current!.textContent = ""

      const obj = { count: 0 }

      gsap.to(obj, {
        count: text.length,
        duration: 2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
           if (!textRef.current) return

          textRef.current!.textContent = text.slice(
            0,
            Math.floor(obj.count)
          )
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [text])

  return (
    <section
      ref={sectionRef}
      className=" flex items-center justify-center"
    >
      <div
        ref={textRef}
        className="sdd"
      />
    </section>
  )
}

export default Typewriter