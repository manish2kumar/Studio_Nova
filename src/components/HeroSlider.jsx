import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import home1 from "../assets/images/home1.jpg";
import home2 from "../assets/images/home2.jpg";
import home3 from "../assets/images/home3.jpg";

const images = [home1, home2, home3];

export default function HeroSlider() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 4000,
    fade: true,
    arrows: false,
    accessibility: true,
    focusOnSelect: false,
    pauseOnFocus: false,
    pauseOnHover: false,
  };

  return (
    <Slider {...settings} className="h-screen">
      {images.map((img, i) => (
        <div
          key={i}
          className="relative h-screen outline-none"
          tabIndex={-1}
        >
          {/* Background Image */}
          <img
            src={img}
            alt={`Studio Nova project ${i + 1}`}
            className="w-full h-screen object-cover"
            draggable="false"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Text Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
              Studio Nova
            </h1>
            <p className="text-lg md:text-2xl font-light max-w-2xl">
              CRAFTING TIMELESS SPACES THAT BLEND ELEGANCE, LIGHT, AND DESIGN PRECISION
            </p>
          </div>
        </div>
      ))}
    </Slider>
  );
}
