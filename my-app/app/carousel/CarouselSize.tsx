"use client"
import { Card, CardContent } from "@/components/ui/card"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import React from "react"

const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    description: "Modern online store built with Next.js & Stripe.",
    image: "/project1.jpg",
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    description: "Analytics dashboard with charts and auth system.",
    image: "/project2.jpg",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Personal branding website with animations.",
    image: "/project3.jpg",
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "Full-stack blog with CMS and SEO optimization.",
    image: "/project4.jpg",
  },
]

export function CarouselSize() {

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )
  
  return (
    <Carousel
     plugins={[plugin.current]}
      opts={{
        align: "start",
       watchDrag: true,
        loop: true,
      }}
      

      className="w-full "
    >
      <CarouselContent className="-ml-1">
        
          

          <CarouselItem  className="basis-1/2 pl-2 lg:basis-1/4 md:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-0">
                  <div className="panelcards">
						<img src="./images/ftcourses/1.jpg" className="fllimg" />
						<h5 className="csnms">Accounting & Taxation</h5>
						<p>Post Graduate Certification in 
						Accounting & Taxation <a href="#">Read more..</a></p>
						<div className="tmclcs">
						<img src="./images/wallclock.png" className="tmicn" />
						<p>12 Months</p>
						</div>
						
						<a href="#" className="aplcta">Apply Now</a>
					</div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>

          <CarouselItem  className="basis-1/2 pl-2 lg:basis-1/4 md:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-0">
                  <div className="panelcards">
						<img src="./images/ftcourses/1.jpg" className="fllimg" />
						<h5 className="csnms">Accounting & Taxation</h5>
						<p>Post Graduate Certification in 
						Accounting & Taxation <a href="#">Read more..</a></p>
						<div className="tmclcs">
						<img src="./images/wallclock.png" className="tmicn" />
						<p>12 Months</p>
						</div>
						
						<a href="#" className="aplcta">Apply Now</a>
					</div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>


          <CarouselItem  className="basis-1/2 pl-2 lg:basis-1/4 md:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-0">
                  <div className="panelcards">
						<img src="./images/ftcourses/1.jpg" className="fllimg" />
						<h5 className="csnms">Accounting & Taxation</h5>
						<p>Post Graduate Certification in 
						Accounting & Taxation <a href="#">Read more..</a></p>
						<div className="tmclcs">
						<img src="./images/wallclock.png" className="tmicn" />
						<p>12 Months</p>
						</div>
						
						<a href="#" className="aplcta">Apply Now</a>
					</div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>


          <CarouselItem  className="basis-1/2 pl-2 lg:basis-1/4 md:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-0">
                  <div className="panelcards">
						<img src="./images/ftcourses/1.jpg" className="fllimg" />
						<h5 className="csnms">Accounting & Taxation</h5>
						<p>Post Graduate Certification in 
						Accounting & Taxation <a href="#">Read more..</a></p>
						<div className="tmclcs">
						<img src="./images/wallclock.png" className="tmicn" />
						<p>12 Months</p>
						</div>
						
						<a href="#" className="aplcta">Apply Now</a>
					</div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
