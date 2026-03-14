import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  const settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,
    speed: 500,
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
          <img
            src="public/Screenshot 2026-03-14 133913.png"
            alt="image"
            height={"500px"}
            width={"100%"}
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
        <div>
          <img
            src="public/Screenshot 2026-03-14 133733.png"
            alt="image"
            height={"500px"}
            width={"100%"}
            style={{ objectFit: "cover", objectPosition: "bottom" }}
          />
        </div>
      </Slider>
    </div>
  );
}

export default Carousel;
