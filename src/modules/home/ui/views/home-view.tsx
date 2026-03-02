import HeroSection from "../components/HeroSection";
import Aurora from "@/components/Aurora";

const HomeView = () => {
  return (
    <div className="relative w-full min-h-screen">
      {/* Background Gradient Layer */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Aurora
          colorStops={["#FFB37C", "#FF8CC6", "#5227FF"]} // Orange -> Pink -> Blue
          speed={0.5}
        />
      </div>

      {/* Content Layer - Hero Section */}
      <div className="relative z-10 w-full">
        <HeroSection />
      </div>
    </div>
  );
};

export default HomeView;
