'use client';
import Link from "next/link"
import mylogo from '../../images/ay.png'
import Image from "next/image"
import React, { useEffect, useState } from 'react';
const Webhaeader = () => {

    const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = () => {
    // Check if the vertical scroll position is greater than a certain threshold (e.g., 50px)
    if (window.scrollY > 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    // Add the scroll event listener when the component mounts
    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component unmounts to prevent memory leaks
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // The empty dependency array ensures the effect runs only once on mount

  
  return (
    
    <header className={`site-header topmain mobexheight ${isScrolled ? 'scrolled-class' : ''}`}>



    <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container-fluid">
            {/* <!-- Brand --> */}

           <Link className="navbar-brand" href="/">
           <Image src={mylogo} className="navbar-brand-img" alt="logo" />
           </Link>
            

            {/* <!-- Toggler --> */}
            <button className="navbar-toggler openhdas" type="button" data-toggle="collapse" data-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
                <i className="fal fa-bars"></i>
                <i className="fal fa-times"></i>
            </button>

            {/* <!-- Collapse --> */}
            <div className="navbar-collapse" id="navbarCollapse">
                <div className="mobile-widgets">
                    <div className="cross" data-toggle="collapse" data-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="true" aria-label="Toggle navigation">
                        <i className="fal fa-times"></i>
                    </div>
                </div>

                {/* <!-- Navigation --> */}
                <div className="ml-auto" id="accordionExample">
                    <ul className="navbar-nav ml-auto position-relative" id="menu-center">
                        <li className="nav-item nosublnk active">
                            
                            <Link className="nav-link bidevices" href={'/'} >About Me</Link>
                           
                        </li>

                        <li className="nav-item nosublnk">
                            <a className="nav-link  bidevices subarrs" href="#">Recent Projects</a>
                        </li>

                        <li className="nav-item nosublnk">
                            <a className="nav-link bidevices subarrs" href="#">Experience </a>
                        </li>

                        
                       <li className="nav-item nosublnk">
                            <a className="nav-link  bidevices subarrs" href="#">Contact</a>
                        </li>
                        

                       <li className="nav-item nosublnk">
                        <Link className="navbar-brand" href="/blogs">Blogs</Link>
                           
                        </li>

                        

                        
                    </ul>
                </div>
            </div>
        </div>
    </nav>
</header>

    
  )
}

export default Webhaeader