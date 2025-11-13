import { motion } from "framer-motion";
import AboutSidebar from "../../components/AboutSidebar";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useRef } from "react";

// Import images
import philosophy1 from "../../assets/images/about/philosophy1.png";
import philosophy2 from "../../assets/images/about/philosophy2.png";

export default function DesignPhilosophy() {
  const images = [philosophy1, philosophy2];
  const canvasRef = useRef(null);

  const sliderSettings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 1500,
    fade: true,
    arrows: false,
    pauseOnHover: false,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dotsCount = 60;
    const dots = [];

    for (let i = 0; i < dotsCount; i++) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines
      for (let i = 0; i < dotsCount; i++) {
        for (let j = i + 1; j < dotsCount; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(255,255,255,${0.1 - dist / 1000})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      dots.forEach((dot) => {
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fill();

        dot.x += dot.vx;
        dot.y += dot.vy;

        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative flex flex-col md:flex-row min-h-screen bg-black text-white overflow-hidden">
      {/* Sidebar */}
      <AboutSidebar />

      {/* Main Section */}
      <main className="flex-1 flex flex-col md:flex-row pt-24 md:pt-28 px-8 md:px-14 lg:px-20 relative z-10 overflow-hidden">
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-start space-y-4 pr-6 md:pr-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Design Philosophy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-3xl text-gray-300 leading-relaxed text-sm md:text-base"
          >
            At <strong>Studio Nova</strong>, design begins with purpose. Every
            form, texture, and proportion is born from understanding not just
            aesthetics. We believe that each project carries its own narrative,
            shaped by light, material, and human interaction.
            <br />
            <br />
            Our process values curiosity and experimentation. Instead of
            following a fixed style, we let context, culture, and function guide
            each concept. We celebrate simplicity, balance, and timelessness
            ensuring that our spaces evolve gracefully with time.
            <br />
            <br />
            True sustainability, for us, lies in emotional resonance. We design
            spaces that feel alive, layered with details that unfold differently
            for every person who experiences them.
          </motion.p>
        </div>

        {/* Right Image Slider */}
        <div className="w-full md:w-1/2 h-[75vh] md:h-[88vh] mt-6 flex items-center justify-center pr-4">
          <Slider {...sliderSettings} className="w-full h-full">
            {images.map((img, i) => (
              <div key={i} className="flex items-center justify-center h-full">
                <img
                  src={img}
                  alt={`Design Philosophy slide ${i + 1}`}
                  className="w-full h-full object-cover object-center rounded-none"
                  draggable="false"
                />
              </div>
            ))}
          </Slider>
        </div>
      </main>

      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />
    </div>
  );
}
