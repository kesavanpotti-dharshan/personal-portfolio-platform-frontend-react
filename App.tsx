import React from "react";
import { useScrollTracking } from "./hooks/useScrollTracking";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import OrganizationsStrip from "./components/OrganizationsStrip";
import ImpactSection from "./components/ImpactSection";
import LeadershipSection from "./components/LeadershipSection";
import CaseStudiesSection from "./components/CaseStudiesSection";
import ExperienceSection from "./components/ExperienceSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CredentialsSection from "./components/CredentialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const App: React.FC = () => {
  const { activeSection } = useScrollTracking();

  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <Nav activeSection={activeSection} />
      <main>
        <Hero />
        <OrganizationsStrip />
        <ImpactSection />
        <LeadershipSection />
        <CaseStudiesSection />
        <ExperienceSection />
        <TestimonialsSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
