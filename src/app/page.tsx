"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function HomePage() {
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
      <div id="hero" data-section="hero">
        <HeroSplitDualMedia 
          title="Empowering Innovation Through AI" 
          description="AiViqo delivers high-end digital agency services tailored for the future of enterprise software and automation." 
          tag="PREMIUM AGENCY" 
          background={{variant: "canvas-reveal"}} 
          rating={5} 
          ratingText="Trusted by industry leaders globally." 
          mediaItems={[
            {imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-living-with-disability-analyzing-report-laptop-working-with-statistics-disability-friendly-office-asian-employee-suffering-from-chronic-impairment-using-wheelchair_482257-44595.jpg", imageAlt: "High tech agency dashboard"},
            {imageSrc: "http://img.b2bpic.net/free-photo/computer-screens-desk-empty-software-it-agency-office-computers-background-running-programming-code-data-algorithms-neural-network-servers-cloud-computing-data-room_482257-33530.jpg", imageAlt: "AI development workspace"}
          ]} 
          mediaAnimation="slide-up" 
          buttons={[{text: "Explore Services", href: "/services"}, {text: "Contact Us", href: "/contact"}]}
        />
      </div>
      <div id="services-features" data-section="services-features">
        <FeatureCardEight 
          title="Comprehensive AI Services" 
          description="From custom machine learning models to enterprise digital transformation, we scale your potential." 
          textboxLayout="split" 
          useInvertedBackground={false} 
          features={[
            {title: "Digital Transformation", description: "Revitalize your legacy systems with modern cloud infrastructure.", imageSrc: "http://img.b2bpic.net/free-photo/saas-concept-collage_23-2149399284.jpg", imageAlt: "Transformation"},
            {title: "AI & Automation", description: "Implement autonomous workflows that boost organizational efficiency.", imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-biorobots-concept_23-2149524390.jpg", imageAlt: "AI Automation"},
            {title: "Custom Software", description: "Bespoke development tailored to your specific business requirements.", imageSrc: "http://img.b2bpic.net/free-photo/technician-looking-ui-computer-monitor-executing-programming-code_482257-125130.jpg", imageAlt: "Custom Development"}
          ]}
        />
      </div>
      <div id="footer-base" data-section="footer-base">
        <FooterBaseCard 
          logoText="AiViqo" 
          columns={[
            {title: "Products", items: [{label: "Enterprise AI", href: "/services"}, {label: "Automation Suite", href: "/services"}, {label: "Cloud Infrastructure", href: "/services"}]},
            {title: "Support", items: [{label: "Help Center", href: "#"}, {label: "Developer API", href: "#"}, {label: "Status", href: "#"}]},
            {title: "Company", items: [{label: "About Us", href: "/about"}, {label: "Careers", href: "#"}, {label: "Blog", href: "#"}]},
            {title: "Legal", items: [{label: "Privacy Policy", href: "#"}, {label: "Terms of Use", href: "#"}]}
          ]} 
          copyrightText="© 2025 AiViqo. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}