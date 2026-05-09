"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";

export default function ContactPage() {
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
      <div id="contact-form" data-section="contact-form">
        <ContactSplit
          tag="Let's Talk"
          title="Partner with AiViqo"
          description="Support: support@aiviqo.com. Reach out via WhatsApp or email for a consultation."
          imageSrc="http://img.b2bpic.net/free-photo/team-diverse-coworkers-modern-office-discuss-their-project-together_93675-133516.jpg"
          mediaAnimation="opacity"
          buttonText="Send Request"
          background={{variant: "plain"}}
          useInvertedBackground={false}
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