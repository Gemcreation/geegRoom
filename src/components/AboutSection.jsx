// ===================================
// ABOUT SECTION COMPONENT
// Lower section with text and two static images
// ===================================

import aboutDark from '../assets/images/about-dark.jpg';
import aboutLight from '../assets/images/about-light.jpg';

const AboutSection = () => {
  return (
    <section className="about">
      <div className="about__img">
        <img src={aboutDark} alt="Dark aesthetic living room with a coffee table" />
      </div>
      <div className="about__content">
        <h2>About our furniture</h2>
        <p>
          Our multifunctional collection blends design and function to suit your individual taste. 
          Make each room unique, or pick a cohesive theme that best express your interests and what inspires you. 
          Find the furniture pieces you need, from traditional to contemporary styles or anything in between. 
          Product specialists are available to help you create your dream space.
        </p>
      </div>
      <div className="about__img">
        <img src={aboutLight} alt="White plastic minimalist chair in a bright all-white room" />
      </div>
    </section>
  );
};

export default AboutSection;
