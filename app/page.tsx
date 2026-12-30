import Header from "@/components/header";
import Footer from "@/components/footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SponsorsSection from "@/components/sections/SponsorsSection";
import TracksSection from "@/components/sections/TracksSection";
import ScheduleSection from "@/components/sections/ScheduleSection";
import OrganizersSection from "@/components/sections/OrganizersSection";
import FaqSection from "@/components/sections/FaqSection";
import RegisterSection from "@/components/sections/RegisterSection";
import { Stop } from "@/components/street/stop";
import { Street } from "@/components/street/street";
import { StreetTrail } from "@/components/street/street-trail";
import { WalkEngine } from "@/components/street/walk-engine";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Street hero={<HeroSection />}>
          <Stop n={1}><AboutSection /></Stop>
          <Stop n={2}><SponsorsSection /></Stop>
          <Stop n={3}><TracksSection /></Stop>
          <Stop n={4}><ScheduleSection /></Stop>
          <Stop n={5}><OrganizersSection /></Stop>
          <Stop n={6}><FaqSection /></Stop>
          <Stop n={7}><RegisterSection /></Stop>
        </Street>
      </main>
      <Footer />
      <StreetTrail />
      <WalkEngine />
    </>
  );
}
