// ===================================
// SLIDER CONTENT COMPONENT
// Renders the dynamic title, description, and "Shop Now" button
// ===================================

const SliderContent = ({ data }) => {
  return (
    <div className="slider-content">
      {/* Adding a key to animate text changes smoothly if needed */}
      <div key={data.title} className="slider-content__inner">
        <h1>{data.title}</h1>
        <p>{data.description}</p>
        <button className="slider-content__btn" aria-label="Shop now">
          SHOP NOW
          <svg width="40" height="12" xmlns="http://www.w3.org/2000/svg">
            <path d="M34.05 0l5.481 5.527h.008v.008L40 6l-.461.465v.063l-.062-.001L34.049 12l-.662-.668 4.765-4.805H0v-1h38.206l-4.82-4.86L34.05 0z" fill="#000" fillRule="nonzero"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SliderContent;
