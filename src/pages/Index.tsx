import EduCompanion from "@/components/landing/EduCompanion";
import CursorFollower from "@/components/landing/CursorFollower";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import EduOverviewSection from "@/components/landing/EduOverviewSection";
import SolutionSection from "@/components/landing/SolutionSection";
import DisciplinesSection from "@/components/landing/DisciplinesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import AudienceSection from "@/components/landing/AudienceSection";
import ImpactSection from "@/components/landing/ImpactSection";
import VideoSection from "@/components/landing/VideoSection";
import SchoolsSection from "@/components/landing/SchoolsSection";
import GuidesSection from "@/components/landing/GuidesSection";
import FaqSection from "@/components/landing/FaqSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import SectionDivider from "@/components/landing/SectionDivider";

const Index = () => {
  return (
    <div id="top" className="landing-page min-h-screen bg-background">
      <CursorFollower />
      <Navbar />
      <HeroSection />
      <SectionDivider variant="wave" />
      <ProblemSection />
      <SectionDivider variant="pulse" />
      <EduOverviewSection />
      <SectionDivider variant="orbit" />
      <SolutionSection />
      <SectionDivider variant="glitch" />
      <DisciplinesSection />
      <SectionDivider variant="wave" />
      <HowItWorksSection />
      <SectionDivider variant="pulse" />
      <AudienceSection />
      <SectionDivider variant="orbit" />
      <ImpactSection />
      <SectionDivider variant="glitch" />
      <VideoSection />
      <SectionDivider variant="wave" />
      <SchoolsSection />
      <SectionDivider variant="pulse" />
      <GuidesSection />
      <SectionDivider variant="orbit" />
      <FaqSection />
      <SectionDivider variant="glitch" />
      <CTASection />
      <Footer />
      <EduCompanion />
    </div>
  );
};

export default Index;
