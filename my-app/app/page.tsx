"use client"

import Image from "next/image";
import Link from "next/link"

import CountUp from 'react-countup';
import myimage from './images/ajeet2.png'
import mypic from './images/aky.jpg'
import Webhaeader from "./webcomponents/header/page";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";

import FeatureSection from "./webcomponents/gsapcomp/FeatureSection";
import AutoCarousel from "./carousel/AutoCarousel";
import SmoothCarousel from "./carousel/SmoothCarousel";
import InfiniteSlider from "./carousel/InfiniteSlider";
import ProCarousel from "./carousel/ProCarousel";


export default function Home() {

  const words = [
    {
      text: "I ",
    },
    {
      text: "enjoy",
    },
    {
      text: "working",
    },
    {
      text: "closely",
    },

     {
      text: "with ",
    },
    
     {
      text: "designers",
    },

    {
      text: "backend",
    },
    {
      text: "developers",
    },

    {
      text: "and",
    },

    {
      text: "product",
    },

    {
      text: "teams",
    },

    {
      text: "to",
    },

    {
      text: "deliver",
    },

    {
      text: "clean",
    },

    {
      text: "maintainable",
    },

    {
      text: "and",
    },

     {
      text: "user-focused",
    },

     {
      text: "interfaces.",
    },

    
  ];

  return (

    <>
      
      <Webhaeader />
      <section className="homemainbanner">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-6 col-lg-7 text-center align-self-center">
              <h1 className="bnrhd scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance" data-aos="fade-down" data-aos-easing="linear" data-aos-duration="1500" >
                Ajeet  Yadav
                <span className="text-xl font-semibold tracking-tight">Web Developer </span>
              </h1>
              <TypewriterEffect words={words} className="myowninfo lg:text-xl  text-light dark:text-light" />
              
<div className="aos-init" data-aos="fade-down" data-aos-easing="linear" data-aos-duration="2500" >
        <button  className="common-outlinecta">
      <Link href="#">View My Work</Link>
    </button>

         <button  className="common-outlinecta">
      <Link href="#">Get In Touch</Link>
    </button>
    </div>


            </div>
            <div className="col-md-6 col-lg-5 text-right p-0">
              <Image
                src={myimage}
                style={{ display: 'inline' }}
                alt="Picture of the author"
                data-aos="fade-up" data-aos-duration="3000"
              />


            </div>

          </div>
        </div>
      </section>

  
     


      <section className="cmm-sct aboutsect">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-6 col-lg-6 text-center" data-aos="fade-right" data-aos-duration="1000" data-aos-easing="ease-in-sine">
              <div className="vdthmbs">
                {/* <img src="./images/playicon.png" className="plicon" /> */}
                <Image src={mypic} alt="Picture of the author"
                  data-aos="fade-up" data-aos-duration="3000" className="fllimg" />
              </div>
            </div>

            <div className="col-md-6 col-lg-6  align-self-center">
<FeatureSection/>
            </div>
            

            {/* <div className="abms-akycard col-md-6 col-lg-6  align-self-center" data-aos="fade-right" data-aos-duration="1000">
              <h2 className="mainhds mb-lg-4"> <Typewriter/></h2>
              <p>Frontend Developer & UI Specialist with <b>8+ years</b> of total experience in <b>Web Design, UI Development,  WordPress Developer and Shopify Web Developer,</b> including <b>3+ years</b> of hands-on experience with the <b>MERN stack</b>.

                I specialize in building scalable, high-performance web applications using <b>React.js, Next.Js,</b> JavaScript, and modern frontend architectures, while maintaining strong UI/UX principles.</p>
                <p>Currently, I’m continuously looking for opportunity to work as Individual contributor to work on projects that includes Full Stack Development.</p>
            </div> */}
          </div>

          <div className="counters numbers">
            <div className="row">
              <div className="col-6 col-md-4 col-lg-3 text-center">
                <h3 className="orgmds numbround number-item">  <span className="value" id='cm'>

                  <CountUp enableScrollSpy={true} end={250000} /></span>+</h3>
                <p>Line of Code</p>
              </div>

              <div className="col-6 col-md-4 col-lg-3 text-center">
                <h3 className="orgmds"><span className="value"><CountUp enableScrollSpy={true} end={500} /></span>+</h3>
                <p>Projects</p>
              </div>

              <div className="col-6 col-md-4 col-lg-3 text-center">
                <h3 className="orgmds"><span className="value"><CountUp enableScrollSpy={true} end={10} /></span>+</h3>
                <p>Companies</p>
              </div>

              <div className="col-6 col-md-4 col-lg-3 text-center mx-md-auto">
                <h3 className="orgmds">24/7</h3>
                <p>lms support</p>
              </div>
            </div>
          </div>
        </div>

      </section>


      <section className="cmm-sct featuredcls">
        <div className="container-fluid">
          <div className="text-center hdingst">
            <h2 className="mainhds">My Latest Projects</h2>
          </div>

          <div className="coursespanels">
           
            <InfiniteSlider/>
          </div>
        </div>
      </section>



      <section className="cmm-sct tpcateg">
	<div className="container-fluid">
		<div className="text-center hdingst whtxt">
			<h2 className="mainhds">Top Categories</h2>
		</div>

    
		
			<div className="categchecks userreview owl-theme owl-carousel">
					
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						<div className="item">
							<button className="catcheck">Digital Marketing</button>
							<a href="#" className="catcheck">Digital Marketing</a>
						</div>
						
						
						
					
					
			</div>
		
	</div>
</section>

<AutoCarousel/>

<SmoothCarousel/>

<ProCarousel/>


    </>

  );
}
