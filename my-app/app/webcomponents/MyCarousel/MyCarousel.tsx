"use client"
import dynamic from 'next/dynamic';
// Import CSS here if not imported globally
import 'owl.carousel/dist/assets/owl.carousel.css';


// Dynamically import OwlCarousel component with ssr disabled
const OwlCarousel = dynamic(() => import('react-owl-carousel'), {
  ssr: false, // This is essential for Next.js
});

const MyCarousel = () => {
  return (
    <OwlCarousel className='owl-theme' loop margin={10} nav>
    <div className='item'>
        <h4>1</h4>
    </div>
    <div className='item'>
        <h4>2</h4>
    </div>
    <div className='item'>
        <h4>3</h4>
    </div>
    <div className='item'>
        <h4>4</h4>
    </div>
    <div className='item'>
        <h4>5</h4>
    </div>
    <div className='item'>
        <h4>6</h4>
    </div>
    <div className='item'>
        <h4>7</h4>
    </div>
    <div className='item'>
        <h4>8</h4>
    </div>
    <div className='item'>
        <h4>9</h4>
    </div>
    <div className='item'>
        <h4>10</h4>
    </div>
    <div className='item'>
        <h4>11</h4>
    </div>
    <div className='item'>
        <h4>12</h4>
    </div>
</OwlCarousel>
  );
};

export default MyCarousel;
