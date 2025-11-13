import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import AboutSidebar from "../../components/AboutSidebar";
import mediaImage from "../../assets/images/about/media1.png";

export default function MediaPublication() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dotsCount = 60;
    const dots = Array.from({ length: dotsCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
    }));

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines
      for (let i = 0; i < dotsCount; i++) {
        for (let j = i + 1; j < dotsCount; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(255,255,255,${0.12 - dist / 1000})`;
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

      // Limit FPS to ~30
      setTimeout(() => requestAnimationFrame(animate), 1000 / 30);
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
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-0"></div>

      {/* Sidebar */}
      <div className="relative z-10">
        <AboutSidebar />
      </div>

      {/* Main Section */}
      <main className="relative z-10 flex-1 flex flex-col md:flex-row pt-24 md:pt-28 px-8 md:px-14 lg:px-20">
        {/* Left Content */}
        <div className="w-full md:w-1/2 pr-6 md:pr-12 flex flex-col justify-start space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl md:text-4xl font-bold text-white mb-3"
          >
            Media & Publication
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl mx-auto text-gray-300 leading-relaxed text-sm md:text-base mb-12"
          >
            Studio Nova was founded in <strong>2015</strong> by a team of passionate
            architects and designers with a shared vision of creating timeless spaces that
            blend functionality with aesthetic innovation.
            <br />
            <br />
            The studio’s work spans across residential, commercial, and interior design
            projects each reflecting a commitment to precision, sustainability, and
            human-centered design.
            <br />
            <br />
            Over the years, Studio Nova has collaborated with leading developers and
            creative professionals, contributing to a variety of architectural concepts
            and visual design publications.
            <br />
            <br />
            Guided by a philosophy of simplicity and balance, Studio Nova continues to
            explore new ways of redefining modern architecture through thoughtful design
            and innovation.
          </motion.p>
        </div>

        {/* Right Image Section */}
        <div className="w-full md:w-1/2 flex items-start justify-center mt-0 md:mt-6 pr-6 md:pr-10">
          <img
            src={mediaImage}
            alt="Media and Publication"
            className="w-[95%] h-auto max-h-[90vh] object-contain drop-shadow-2xl transition duration-500 hover:grayscale hover:opacity-90"
            draggable="false"
          />
        </div>
      </main>
    </div>
  );
}
