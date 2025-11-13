import HeroSlider from "../components/HeroSlider";
import AboutAnimated from "../components/AboutAnimated";
import ProjectSlider from "../components/ProjectSlider";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <HeroSlider />
      <AboutAnimated />
      <ProjectSlider />
      {/* Footer comes here if used, no extra gap */}
    </div>
  );
}
