// src/components/AboutSidebar.jsx
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

// Studio Nova - Sidebar thumbnails (replace with your own optimized images)
import thumbProfile from "../assets/images/about/sidebar-profile.png";
import thumbTeam from "../assets/images/about/sidebar-team.png";
import thumbApproach from "../assets/images/about/sidebar-philosophy.png";
import thumbMedia from "../assets/images/about/sidebar-media.png";


const ITEMS = [
  {
    name: "Studio Profile",
    path: "/about/studio",
    img: thumbProfile,
  },
  {
    name: "Our Team",
    path: "/about/team",
    img: thumbTeam,
  },
  {
    name: "Design Approach",
    path: "/about/philosophy",
    img: thumbApproach,
  },
  {
    name: "Media & Publications",
    path: "/about/recognition",
    img: thumbMedia,
  },
];

export default function AboutSidebar() {
  return (
    <aside className="w-full md:w-72 bg-black flex md:flex-col items-center md:items-start border-b md:border-b-0 md:border-r border-gray-800 py-6 md:py-12 px-4 md:pl-8">
      {/* Title */}
      <h2 className="hidden md:block text-2xl font-bold mb-8 text-white tracking-wide">
        About Studio Nova
      </h2>

      {/* Navigation */}
      <nav className="w-full flex md:flex-col gap-6 items-center md:items-start">
        {ITEMS.map((item) => (
          <NavLink key={item.path} to={item.path} end>
            {({ isActive }) => (
              <motion.div
                initial={false}
                animate={{ scale: isActive ? 1.03 : 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="relative w-40 md:w-56 cursor-pointer group"
                aria-current={isActive ? "page" : undefined}
              >
                {/* Image thumbnail */}
                <img
                  src={item.img}
                  alt={item.name}
                  className={`w-full h-28 md:h-32 object-cover rounded-xl shadow-md transition-all duration-500 ${
                    isActive
                      ? "grayscale-0 saturate-125 contrast-105"
                      : "grayscale hover:grayscale-0"
                  }`}
                  draggable="false"
                />

                {/* Overlay effect */}
                <div
                  className={`absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-500 ${
                    isActive
                      ? "opacity-60 bg-gradient-to-br from-yellow-500/30 via-transparent to-pink-500/15"
                      : "opacity-0 group-hover:opacity-10"
                  }`}
                />

                {/* Label */}
                <div className="absolute left-3 bottom-3 text-sm md:text-base font-semibold text-white drop-shadow-md tracking-wide">
                  {item.name}
                </div>

                {/* Accessibility helper */}
                <span className="sr-only">{item.name}</span>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
