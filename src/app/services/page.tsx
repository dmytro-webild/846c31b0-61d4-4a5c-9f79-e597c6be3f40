"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";

export default function ServicesPage() {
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
          navItems={[{ name: "Home", id: "/" }, { name: "About", id: "/about" }, { name: "Services", id: "/services" }, { name: "Contact", id: "/contact" }]}
        />
      </div>
      <div id="services-list" data-section="services-list">
        <ProductCardThree
          title="Service Packages"
          description="Premium service tiers designed to align with your growth objectives."
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="split"
          useInvertedBackground={false}
          products={[
            { id: "s1", name: "Strategy & Consulting", price: "From $5k", imageSrc: "http://img.b2bpic.net/free-photo/3d-render-vs-company-metal-letter-logo_460848-6493.jpg" },
            { id: "s2", name: "Enterprise Development", price: "From $15k", imageSrc: "http://img.b2bpic.net/free-photo/smartwatch-with-people-icons-around-world_1134-391.jpg" },
            { id: "s3", name: "AI Model Training", price: "From $10k", imageSrc: "http://img.b2bpic.net/free-photo/geometric-bokeh_1017-3221.jpg" },
            { id: "s4", name: "Cloud Operations", price: "Custom", imageSrc: "http://img.b2bpic.net/free-vector/cloud-computing-banner_1284-13656.jpg" },
            { id: "s5", name: "UX/UI Design", price: "From $3k", imageSrc: "http://img.b2bpic.net/free-photo/filter-icon-front-side_187299-45145.jpg" },
            { id: "s6", name: "Data Analytics", price: "From $4k", imageSrc: "http://img.b2bpic.net/free-photo/business-report-graphs-charts-business-reports-pile-documents-business-concept_1150-2254.jpg" }
          ]}
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterBaseReveal
          logoText="AiViqo"
          columns={[
            { title: "Company", items: [{ label: "About", href: "/about" }, { label: "Careers", href: "#" }] },
            { title: "Services", items: [{ label: "Development", href: "/services" }, { label: "Consulting", href: "/services" }] },
            { title: "Legal", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Use", href: "#" }] }
          ]}
          copyrightText="© 2024 AiViqo. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}