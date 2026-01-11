import HeroSection from "./components/Sections/HeroSection";
import UsabilityTesting from "./components/Sections/UsabilityTestingSection";
import Problem from "./components/Sections/ProblemSection";
import Outcome from "./components/Sections/OutcomeSection";
import Reflections from "./components/Sections/ReflectionsSection";
import PrototypeSection from "./components/Sections/PrototypeSection";
import ResumeSection from "./components/Sections/ResumeSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <UsabilityTesting />
      <Problem />
      <Outcome />
      <Reflections />
      <PrototypeSection />
      <ResumeSection />
    </div>
  );
}

