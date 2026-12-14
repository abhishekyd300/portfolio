import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { NewHeroSection } from "./components/NewHeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { PricingSection } from "./components/PricingSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { EducationSection } from "./components/EducationSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { BlogSection } from "./components/BlogSection";
import { WorkflowSection, NewsletterSection } from "./components/WorkflowSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { SpiralBackground } from "./components/SpiralBackground";
import { PortfolioChatbot } from "./components/chatbot";
import { ServiceContactPage } from "./components/ServiceContactPage";

export default function App() {
  const [activeSection, setActiveSection] = useState("About");
  const [selectedService, setSelectedService] = useState(null);

  if (selectedService) {
    return (
      <div style={{ background: "var(--bg-color)", minHeight: "100vh", position: "relative" }}>
        <SpiralBackground />
        <ServiceContactPage
          service={selectedService}
          onBack={() => setSelectedService(null)}
        />
        <PortfolioChatbot />
      </div>
    );
  }

  return (
    <div style={{ background: "var(--bg-color)", minHeight: "100vh", position: "relative" }}>
      <SpiralBackground />
      <Navbar active={activeSection} setActive={setActiveSection} />
      <NewHeroSection />
      <AboutSection />
      <WorkflowSection />
      <ServicesSection onServiceSelect={(service) => setSelectedService(service)} />
      {/*<PricingSection />*/}
      <NewsletterSection />
      <TestimonialsSection />
      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <BlogSection />
      <ContactSection />
      <Footer />
      <PortfolioChatbot />
    </div>
  );
}
