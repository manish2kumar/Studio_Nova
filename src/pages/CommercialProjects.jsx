import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import projectsData from "../data/projectsData";

export default function CommercialProjects() {
  const projects = projectsData.commercial;
  const canvasRef = useRef(null);

  // Background animation (dots + connecting lines)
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

      // Lines between dots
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

      // Dots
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
    <section className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Animated Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Content */}
      <div className="relative z-10 pt-[120px] pb-20 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-center text-white">
          Commercial Projects
        </h1>

        <p className="max-w-4xl mx-auto text-center text-gray-300 mb-12 leading-relaxed">
          <strong>Studio Nova</strong> delivers commercial spaces that merge
          design innovation with business functionality. Each project is
          approached with an understanding of brand identity, spatial efficiency,
          and user experience resulting in environments that inspire
          productivity and engagement. From retail outlets and showrooms to
          corporate offices and hospitality spaces, we emphasize clean geometry,
          natural lighting, and material harmony. Our goal is to create
          distinctive commercial architecture that reflects modern aesthetics
          while supporting real-world business needs.
        </p>

        {/* Project Cards Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className="group bg-black/60 rounded-lg overflow-hidden shadow hover:scale-105 transition"
            >
              {/* Image with grayscale hover */}
              <img
                src={project.coverImage}
                alt={project.name}
                className="w-full h-52 object-cover filter grayscale group-hover:grayscale-0 transition duration-500 ease-in-out group-hover:scale-110"
              />
              {/* Text */}
              <div className="p-4 text-center">
                <h3 className="font-semibold text-lg group-hover:text-white transition">
                  {project.name}
                </h3>
                <p className="text-gray-400 text-sm">{project.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
