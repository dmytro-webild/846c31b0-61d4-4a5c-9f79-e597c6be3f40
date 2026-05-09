"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Rocket, Users, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <ThemeProvider 
      defaultButtonVariant="shift-hover" 
      defaultTextAnimation="entrance-slide" 
      borderRadius="soft" 
      contentWidth="medium" 
      sizing="medium" 
      background="circleGradient" 
      cardStyle="glass-elevated" 
      primaryButtonStyle="gradient" 
      secondaryButtonStyle="glass" 
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple 
          brandName="AiViqo" 
          navItems={[{name: "Home", id: "/"}, {name: "About", id: "/about"}, {name: "Services", id: "/services"}, {name: "Contact", id: "/contact"}]} 
        />
      </div>
      <div id="about-metrics" data-section="about-metrics">
        <AboutMetric 
          title="Defining the Future" 
          metrics={[
            {icon: Rocket, label: "Projects Completed", value: "250+"},
            {icon: Users, label: "Global Clients", value: "150+"},
            {icon: Award, label: "Industry Awards", value: "40+"}
          ]} 
          metricsAnimation="slide-up" 
          useInvertedBackground={true}
        />
      </div>
      <div id="footer-base" data-section="footer-base">
        <FooterBaseReveal 
          logoText="AiViqo" 
          columns={[
            {title: "Company", items: [{label: "About", href: "/about"}, {label: "Careers", href: "#"}]},
            {title: "Services", items: [{label: "Development", href: "/services"}, {label: "Consulting", href: "/services"}]},
            {title: "Legal", items: [{label: "Privacy Policy", href: "#"}, {label: "Terms of Use", href: "#"}]}
          ]} 
          copyrightText="© 2024 AiViqo. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}