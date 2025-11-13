import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md text-white">
      <div className="flex justify-between items-center px-4 md:px-6 py-3 max-w-full mx-auto">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-start">
          <span className="text-5xl md:text-6xl font-black leading-none inline-block">
            SN
          </span>
          <span className="text-xs md:text-sm font-light leading-none inline-block w-full text-center">
            Studio Nova
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-6 md:space-x-8 relative">
          <Link to="/">Home</Link>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsAboutOpen(true)}
            onMouseLeave={() => setIsAboutOpen(false)}
          >
            <span
              className={`cursor-pointer px-2 py-1 border-b-2 transition-all ${
                isAboutOpen
                  ? "border-white text-black bg-white font-semibold"
                  : "border-transparent hover:border-white hover:text-black hover:bg-white hover:font-semibold"
              }`}
            >
              About ▾
            </span>

            <div
              className={`absolute left-0 top-full bg-black/50 backdrop-blur-md text-white shadow-md rounded-b-md overflow-hidden transition-all duration-200 ${
                isAboutOpen
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <Link
                to="/about/studio"
                className="block px-4 py-2 hover:bg-white hover:text-black transition"
              >
                Our Studio
              </Link>
              <Link
                to="/about/team"
                className="block px-4 py-2 hover:bg-white hover:text-black transition"
              >
                Our Team
              </Link>
              <Link
                to="/about/philosophy"
                className="block px-4 py-2 hover:bg-white hover:text-black transition"
              >
                Design Philosophy
              </Link>
              <Link
                to="/about/recognition"
                className="block px-4 py-2 hover:bg-white hover:text-black transition"
              >
                Recognition
              </Link>
            </div>
          </div>

          {/* Projects Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsProjectsOpen(true)}
            onMouseLeave={() => setIsProjectsOpen(false)}
          >
            <span
              className={`cursor-pointer px-2 py-1 border-b-2 transition-all ${
                isProjectsOpen
                  ? "border-white text-black bg-white font-semibold"
                  : "border-transparent hover:border-white hover:text-black hover:bg-white hover:font-semibold"
              }`}
            >
              Projects ▾
            </span>

            <div
              className={`absolute left-0 top-full bg-black/50 backdrop-blur-md text-white shadow-md rounded-b-md overflow-hidden transition-all duration-200 ${
                isProjectsOpen
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <Link
                to="/projects/residential"
                className="block px-4 py-2 hover:bg-white hover:text-black transition"
              >
                Residential
              </Link>
              <Link
                to="/projects/commercial"
                className="block px-4 py-2 hover:bg-white hover:text-black transition"
              >
                Commercial
              </Link>

            </div>
          </div>

          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
