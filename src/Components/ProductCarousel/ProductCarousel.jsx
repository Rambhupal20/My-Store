import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ProductCarousel.css";

function ProductCarousel({ images }) {
  // If there are no images, don't render the slider to prevent errors
  if (!images || images.length === 0) {
    return <div className="text-center p-5">No images available</div>;
  }

  const settings = {
    dots: true,
    lazyLoad: 'progressive', // 'progressive' is often more reliable than true
    infinite: images.length > 1, // Only loop if there's more than 1 image
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0, // FIX: Always start at the first image (index 0)
    arrows: true,    // Ensure navigation arrows are visible
  };

  return (
    <div className="slider-container w-100"> 
      {/* Pro-tip: If you call this component with <ProductCarousel key={someId} />, 
         it will reset perfectly when the product changes.
      */}
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index} className="d-flex justify-content-center align-items-center">
            <img 
              src={img} 
              alt={`Product ${index}`} 
              className="img-fluid" // Bootstrap class for responsiveness
              style={{ 
                maxHeight: "500px", 
                width: "auto", 
                objectFit: "contain",
                margin: "0 auto" 
              }}  
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ProductCarousel;