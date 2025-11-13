import { useState, useEffect, useRef } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const canvasRef = useRef(null);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", mobile: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  // Animated background (moving dots + lines)
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dotsCount = 70;
    const dots = Array.from({ length: dotsCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1,
    }));

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connecting lines
      for (let i = 0; i < dotsCount; i++) {
        for (let j = i + 1; j < dotsCount; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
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
    <section className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Animated Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Main Content */}
      <div className="relative z-10 pt-[120px] px-6 pb-20 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left Section - Studio Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Contact Us
            </h2>
            <p className="text-gray-300 mb-2">
              27 Crescent Road, Studio Nova Building
            </p>
            <p className="text-gray-300 mb-2">Bandra West, Mumbai 400050</p>
            <p className="text-gray-300 mb-6">Maharashtra, India</p>

            <div className="space-y-1 text-gray-400">
              <p>+91 9666668880 | +91 9123456789</p>
              <p>tanmay34@studionova.co.in</p>
              <p>projects@studionova.co.in</p>
              <p>inquiries@studionova.co.in</p>
            </div>

            {/* Map Section */}
            <div className="mt-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.842710234622!2d72.8303672752148!3d19.069348782133106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91c1d8ff9f1%3A0x92f1f9a3d20a1d77!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1696523548923!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Studio Nova Location"
              ></iframe>
            </div>
          </div>

          {/* Right Section - Form */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                required
              />
              <input
                type="text"
                name="mobile"
                placeholder="Your Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email ID"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                required
              />
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                required
              ></textarea>

              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded text-white font-semibold"
              >
                Submit
              </button>

              {submitted && (
                <p className="text-green-400 mt-3">
                  ✅ Your message has been sent successfully!
                </p>
              )}
            </form>

            <p className="mt-8 text-gray-400">
              For career-related inquiries, please email{" "}
              <span className="text-white font-semibold">
                careers@studionova.co.in
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
