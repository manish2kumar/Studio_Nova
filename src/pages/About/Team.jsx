import { motion } from "framer-motion";
import AboutSidebar from "../../components/AboutSidebar";
import { useEffect, useRef } from "react";

// Import images
import founder from "../../assets/images/about/founder.png";
import member1 from "../../assets/images/about/member1.png";
import member2 from "../../assets/images/about/member2.png";
import member3 from "../../assets/images/about/member3.png";
import member4 from "../../assets/images/about/member4.png";
import member5 from "../../assets/images/about/member5.png";
import member6 from "../../assets/images/about/member6.png";
import member7 from "../../assets/images/about/member7.png";
import member8 from "../../assets/images/about/member8.png";
import member9 from "../../assets/images/about/member9.png";

export default function Team() {
  const canvasRef = useRef(null);

  // --- Studio Nova Team Data ---
  const teamMembers = [
    { img: member1, name: "Jone Doe", position: "Senior Interior Designer" },
    { img: member2, name: "Pari Nayla", position: "Senior 3D Visualizer" },
    { img: member3, name: "Ayan Parth", position: "Lead Architect" },
    { img: member4, name: "Sara Mehta", position: "Interior Designer" },
    { img: member5, name: "Rohan Verma", position: "Architect" },
    { img: member6, name: "Aman Raj", position: "Interior Designer" },
    { img: member7, name: "Adhya Panjal", position: "Design Associate" },
    { img: member8, name: "Isha Gurg", position: "Intern Architect" },
    { img: member9, name: "Tarun Singh", position: "Junior Interior Designer" },
  ];

  // --- Background Animation ---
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

      // connecting lines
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

      // dots movement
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
    <div className="flex flex-col md:flex-row min-h-screen bg-black text-white relative">
      {/* Sidebar */}
      <AboutSidebar />

      {/* Main Section */}
      <main className="flex-1 flex flex-col lg:flex-row pt-24 md:pt-28 px-8 md:px-14 lg:px-20 overflow-hidden">
        {/* Founder Section */}
        <div className="lg:w-1/2 flex flex-col items-center lg:items-start space-y-5 pr-0 lg:pr-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-2xl md:text-3xl font-semibold text-white mt-10 lg:mt-0 text-center lg:text-left"
          >
            Founder & Principal Architect
          </motion.h2>

          <motion.img
            src={founder}
            alt="Founder & Principal Architect"
            className="w-full max-w-md object-cover object-center shadow-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          />

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-lg font-semibold text-white text-center lg:text-left"
          >
            Tanmay Sharma
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-gray-300 text-sm md:text-base leading-relaxed max-w-lg text-center lg:text-left"
          >
            Studio Nova was founded in 2015 by Tanmay Sharma with a vision to blend
            contemporary architecture with sustainable design thinking.
            A graduate of Delhi University, Tanmay worked with leading
            firms across Delhi and Pune before establishing Studio Nova.
            <br />
            <br />
            Over the past decade, the studio has delivered bespoke residential,
            commercial, and hospitality projects known for timeless aesthetics
            and thoughtful spatial planning.
            <br />
            <br />
            Tanmay’s design philosophy centers around innovation, simplicity,
            and context-driven detailing.
            <br />
            <br />
            Mail us at:{" "}
            <span className="text-white font-medium">
              tanmay34@studionova.in
            </span>
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="lg:w-1/2 flex flex-col">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-2xl md:text-3xl font-semibold text-white mt-10 lg:mt-0 text-center lg:text-left"
          >
            The Studio Nova Team
          </motion.h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative group overflow-hidden"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-[300px] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  draggable="false"
                />
                <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity duration-500">
                  <p className="text-white text-sm md:text-base font-semibold">
                    {member.name}
                  </p>
                  <p className="text-gray-300 text-xs md:text-sm mt-1">
                    {member.position}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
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
