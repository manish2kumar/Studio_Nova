import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

// Project images
import residential1 from "../assets/images/residential1.png";
import residential2 from "../assets/images/residential2.png";
import commercial1 from "../assets/images/commercial1.png";
import commercial2 from "../assets/images/commercial2.png";

export default function ProjectSlider() {
  const images = [residential1, residential2, commercial1, commercial2];

  const settings = {
    dots: false,
    infinite: true,
    speed: 5000,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    centerMode: true,
    centerPadding: "60px",
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, centerPadding: "40px" } },
      { breakpoint: 640, settings: { slidesToShow: 1, centerPadding: "20px" } },
    ],
  };

  return (
    <section className="bg-black/95 overflow-visible">
      <div className="max-w-7xl mx-auto px-4 py-20">
        {/* Heading with same style as About */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-white mb-12 text-center"
        >
          Our Projects
        </motion.h2>

        <div className="overflow-visible">
          <Slider {...settings} className="overflow-visible">
            {images.map((img, i) => (
              <motion.div
                key={i}
                className="px-3 relative"
                whileHover={{ scale: 1.1, y: -15 }}
                transition={{ type: "spring", stiffness: 250, damping: 25 }}
              >
                <div className="relative h-[30rem] md:h-[32rem] rounded-2xl shadow-xl bg-black/70 border border-black/40 overflow-visible">
                  <img
                    src={img}
                    alt={`Project ${i + 1}`}
                    className="w-full h-full object-cover rounded-2xl"
                    draggable="false"
                  />
                  <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
                </div>
              </motion.div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
