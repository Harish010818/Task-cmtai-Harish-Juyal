import Footer from "../components/shared/Footer";
import Header from "../components/shared/Header";
import AboutSection from "../components/sections/AboutSection";
import Hero from "../components/sections/HeroSection";
import SituationSection from "../components/sections/SituationSection";
import WaterTechSection from "../components/sections/WaterTechSection";
import HealthSection from "../components/sections/HealthSection";
import WaterInnovationSection from "../components/sections/WaterInnovationSection";
import Milestones from "../components/sections/Milestones";
import StatsSection from "../components/sections/StatsSection";
import Team from "../components/sections/Team";
import ReviewSection from "../components/sections/ReviewSection";
import BookNow from "../components/sections/BookNow";
import FloatingIcons from "../components/shared/FloatingIcons";

const Home = () => {
  return (
    <div className="relative">
      <Header />
      <main className="min-h-screen">
        <Hero />
        <AboutSection />
        <SituationSection />
        <WaterTechSection />
        <HealthSection />
        <WaterInnovationSection />
        <Milestones />
        <StatsSection />
        <Team />
        <ReviewSection />
        <BookNow />
      </main>
      <Footer />
      <FloatingIcons />
    </div>
  );
};


export default Home;    