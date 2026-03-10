import { useState } from 'react';
import SliderContent from './SliderContent';
import SliderControls from './SliderControls';

import hero1 from '../assets/images/hero1.jpg';
import hero2 from '../assets/images/hero2.jpg';
import hero3 from '../assets/images/hero3.jpg';

// ===================================
// HERO SLIDER COMPONENT
// Handles image and content sliding using React state
// ===================================

const sliderData = [
  {
    image: hero1,
    title: 'Discover innovative ways to decorate',
    description: 'We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.',
  },
  {
    image: hero2,
    title: 'We are available all across the globe',
    description: "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we're in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
  },
  {
    image: hero3,
    title: 'Manufactured with the best materials',
    description: 'Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.',
  }
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === sliderData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? sliderData.length - 1 : prev - 1));
  };

  return (
    <section className="hero">
      <div className="slider-image">
        <img 
          src={sliderData[currentSlide].image} 
          alt={sliderData[currentSlide].title} 
          key={currentSlide} // Forces re-render for animation
        />
        {/* Render controls absolutely positioned onto the hero */}
        <div className="slider-controls-wrapper-mobile">
          {/* Note: the design positions slider controls on bottom right of the image in mobile but bottom left of the right content box on desktop. We can position it correctly via CSS using relative contexts. */}
        </div>
      </div>
      
      <SliderContent data={sliderData[currentSlide]} />
      <SliderControls nextSlide={nextSlide} prevSlide={prevSlide} />
      
    </section>
  );
};

export default HeroSlider;
