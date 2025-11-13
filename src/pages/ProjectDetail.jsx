import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import projectsData from "../data/projectsData";

// Lightbox import
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ProjectDetail() {
  const { id } = useParams();
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const canvasRef = useRef(null);

  const project =
    projectsData.residential.find((p) => p.id === id) ||
    projectsData.commercial.find((p) => p.id === id);

  // Background animation (subtle particle movement)
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dotsCount = 70;
    const dots = [];

    for (let i = 0; i < dotsCount; i++) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connecting lines
      for (let i = 0; i < dotsCount; i++) {
        for (let j = i + 1; j < dotsCount; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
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

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p>Project not found.</p>
      </div>
    );
  }

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Animated Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Page Content */}
      <div className="relative z-10 min-h-screen text-white pt-[120px] px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Link
            to={-1}
            className="text-gray-400 hover:text-white mb-6 inline-block transition"
          >
            ← Back
          </Link>

          {/* Project Title & Info */}
          <h1 className="text-4xl font-bold mb-2 tracking-tight">
            {project.name}
          </h1>
          <p className="text-gray-400 mb-6 italic">{project.location}</p>
          <p className="text-gray-300 mb-10 leading-relaxed">
            {project.description ||
              `This project reflects Studio Nova’s philosophy of blending
              functionality with refined aesthetics. Every space is curated to
              embody balance, proportion, and material honesty — resulting in
              environments that feel timeless yet contemporary.`}
          </p>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.gallery.map((img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg bg-black/40 hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                <img
                  src={img}
                  alt={`${project.name} ${index + 1}`}
                  className="w-full h-64 object-cover hover:opacity-90 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {lightboxIndex >= 0 && (
            <Lightbox
              open={lightboxIndex >= 0}
              index={lightboxIndex}
              close={() => setLightboxIndex(-1)}
              slides={project.gallery.map((img) => ({ src: img }))}
            />
          )}
        </div>
      </div>
    </section>
  );
}
