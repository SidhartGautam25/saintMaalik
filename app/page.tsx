import Hero from "./components/Hero";
import Credentials from "./components/Credentials";
import AcademicPrograms from "./components/AcademicPrograms";
import WelcomeSection from "./components/WelcomeSection";
import LifeAtSMMI from "./components/LifeAtSMMI";
import DirectorMessage from "./components/DirectorMessage";
import CampusActivities from "./components/CampusActivities";
import Facilities from "./components/Facilities";
import CampusGallery from "./components/CampusGallery";
import FaqSection from "./components/FaqSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Hero />
      <Credentials />
      <AcademicPrograms />
      <WelcomeSection />
      <LifeAtSMMI />
      <DirectorMessage />
      <CampusActivities />
      <Facilities />
      <CampusGallery />
      <FaqSection />
    </div>
  );
}
