// src/App.jsx
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SplashScreen from "./components/SplashScreen";

// Pages
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import ProjectDetail from "./pages/ProjectDetail";
import ResidentialProjects from "./pages/ResidentialProjects";
import CommercialProjects from "./pages/CommercialProjects";

// About Pages
import AboutUs from "./pages/About/AboutUs";
import Team from "./pages/About/Team";
import DesignPhilosophy from "./pages/About/DesignPhilosophy";
import MediaPublication from "./pages/About/MediaPublication";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading splash screen (e.g. for branding)
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <SplashScreen />;

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white text-gray-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />

            {/* Project Routes */}
            <Route path="/projects/residential" element={<ResidentialProjects />} />
            <Route path="/projects/commercial" element={<CommercialProjects />} />
            <Route path="/project/:id" element={<ProjectDetail />} />

            {/* About Section */}
            <Route path="/about/studio" element={<AboutUs />} />
            <Route path="/about/team" element={<Team />} />
            <Route path="/about/philosophy" element={<DesignPhilosophy />} />
            <Route path="/about/recognition" element={<MediaPublication />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
