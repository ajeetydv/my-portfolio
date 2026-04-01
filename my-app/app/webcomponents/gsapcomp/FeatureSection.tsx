"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Typewriter from "./page"

gsap.registerPlugin(ScrollTrigger)

const FeatureSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".feature-card",
        { x: 300, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 30%",
            scrub: 1.2, // smooth delay
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={sectionRef}
      className="  flex items-center justify-center"
    >
      <div className="abms-akycard  col-md-12 col-lg-12 feature-card w-96  bg-white">
        
        

         <h2 className="mainhds mb-lg-4"> <Typewriter/></h2>
              <p>Frontend Developer & UI Specialist with <b>8+ years</b> of total experience in <b>Web Design, UI Development,  WordPress Developer and Shopify Web Developer,</b> including <b>3+ years</b> of hands-on experience with the <b>MERN stack</b>.

                I specialize in building scalable, high-performance web applications using <b>React.js, Next.Js,</b> JavaScript, and modern frontend architectures, while maintaining strong UI/UX principles.</p>
                <p>Currently, I’m continuously looking for opportunity to work as Individual contributor to work on projects that includes Full Stack Development.</p>
        
      </div>
    </div>
  )
}

export default FeatureSection