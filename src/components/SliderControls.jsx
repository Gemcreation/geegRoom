// ===================================
// SLIDER CONTROLS COMPONENT
// Next and Prev navigational arrow buttons
// ===================================

const SliderControls = ({ nextSlide, prevSlide }) => {
  return (
    <div className="slider-controls">
      <button onClick={prevSlide} aria-label="Previous Slide">
        <svg width="14" height="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 0L1 12l12 12" stroke="#FFF" fill="none" fillRule="evenodd" />
        </svg>
      </button>
      <button onClick={nextSlide} aria-label="Next Slide">
        <svg width="14" height="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 0l12 12L1 24" stroke="#FFF" fill="none" fillRule="evenodd" />
        </svg>
      </button>
    </div>
  );
};

export default SliderControls;
