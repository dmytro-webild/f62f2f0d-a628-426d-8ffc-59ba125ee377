"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroCentered from "@/components/sections/hero/HeroCentered";
import AboutMetric from "@/components/sections/about/AboutMetric";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FeatureCardSix from "@/components/sections/feature/FeatureCardSix";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Zap, Shield, Sparkles, Flame } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="compact"
      sizing="mediumLargeSizeLargeTitles"
      background="blurBottom"
      cardStyle="gradient-radial"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="NOYX WORLD"
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "Philosophy", id: "philosophy" },
            { name: "Community", id: "community" }
          ]}
          button={{ text: "Shop the Drop", href: "products" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="NOYX WORLD"
          description="Own pieces that define your identity, not trends. A streetwear movement built on discipline, identity, and raw street culture. Built in Silence. Worn with Purpose."
          background={{ variant: "downward-rays-static" }}
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/high-angle-male-performer-playing-electric-guitar_23-2148680328.jpg",              alt: "dark streetwear fashion model cinematic"
            }
          ]}
          avatarText="Underground Movement"
          buttons={[
            { text: "Shop the Drop", href: "#products" },
            { text: "Explore the Brand", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="NOYX WORLD Hero Section"
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="The Mindset. NOYX WORLD is more than clothing. It represents people who move with purpose, build their identity, and refuse to follow the crowd. Identity over hype. Discipline over trends. Confidence that speaks without words."
          metrics={[
            { icon: Zap, label: "Silent Ambition", value: "∞" },
            { icon: Shield, label: "Discipline", value: "100%" },
            { icon: Sparkles, label: "Individuality", value: "Raw" },
            { icon: Flame, label: "Creative Rebellion", value: "Unstoppable" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Drop"
          description="Discover the latest NOYX collection. Minimal design, maximum impact."
          tag="Latest Release"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "1",              name: "Silent Motion Hoodie",              price: "₦18,500",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-teenagers-couple_23-2149162159.jpg",              imageAlt: "black hoodie streetwear clean minimal"
            },
            {
              id: "2",              name: "Discipline Tee",              price: "₦8,999",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-beautiful-woman_158595-2873.jpg",              imageAlt: "black tee streetwear bold design"
            },
            {
              id: "3",              name: "Underground Cargo",              price: "₦22,500",              imageSrc: "http://img.b2bpic.net/free-photo/couple-having-public-intimacy-moments_23-2149459135.jpg",              imageAlt: "black pants streetwear minimalist cut"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
        />
      </div>

      <div id="philosophy" data-section="philosophy">
        <FeatureCardSix
          title="The Philosophy"
          description="NOYX WORLD is rooted in four core beliefs that define our movement."
          tag="Core Values"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Identity Over Hype",              description: "We reject trends. We create lanes. Your style should reflect who you are, not what's popular.",              imageSrc: "http://img.b2bpic.net/free-photo/man-brown-jacket-sitting-brown-wooden-bench-daytime_410324-117.jpg?_wi=1",              imageAlt: "concrete texture dark urban background"
            },
            {
              id: 2,
              title: "Move Different",              description: "Quiet confidence beats loud noise. We move with purpose, discipline, and intention.",              imageSrc: "http://img.b2bpic.net/free-photo/man-brown-jacket-sitting-brown-wooden-bench-daytime_410324-117.jpg?_wi=2",              imageAlt: "concrete texture dark urban background"
            },
            {
              id: 3,
              title: "Built With Purpose",              description: "Every piece tells a story. Rooted in Nigerian street culture with a global vision.",              imageSrc: "http://img.b2bpic.net/free-photo/man-brown-jacket-sitting-brown-wooden-bench-daytime_410324-117.jpg?_wi=3",              imageAlt: "concrete texture dark urban background"
            },
            {
              id: 4,
              title: "Not For Everyone",              description: "NOYX WORLD is for the independent thinker, the creative rebel, the underdog who refuses to blend in.",              imageSrc: "http://img.b2bpic.net/free-photo/man-brown-jacket-sitting-brown-wooden-bench-daytime_410324-117.jpg?_wi=4",              imageAlt: "concrete texture dark urban background"
            }
          ]}
        />
      </div>

      <div id="community" data-section="community">
        <SocialProofOne
          title="Join the Movement"
          description="Be part of NOYX WORLD. Follow our journey and connect with creatives who build their own lane."
          tag="Community"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "@noyx_world",            "Instagram",            "Street Culture",            "Independent Creators",            "Global Movement",            "Discipline",            "Identity",            "Purpose"
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get in Touch"
          title="Connect With Us"
          description="Have questions? Reach out directly via phone, WhatsApp, or visit us in Ogun State, Nigeria."
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-vector/login-page-template-design-dark-theme-website-application_1017-33515.jpg"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter email for exclusive drops"
          buttonText="Get Early Access"
          termsText="We respect your privacy. Unsubscribe anytime."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "NOYX WORLD",              items: [
                { label: "Shop", href: "#products" },
                { label: "About", href: "#about" },
                { label: "Philosophy", href: "#philosophy" },
                { label: "Community", href: "#community" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Instagram @noyx_world", href: "https://www.instagram.com/noyx.world" },
                { label: "WhatsApp", href: "https://wa.me/2349046682527" },
                { label: "Phone: 0904 668 2527", href: "tel:+2349046682527" },
                { label: "Ogun State, Nigeria", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Returns & Exchanges", href: "#" },
                { label: "Contact Us", href: "#contact" }
              ]
            }
          ]}
          copyrightText="© 2025 NOYX WORLD. Built in Silence. Worn with Purpose."
        />
      </div>
    </ThemeProvider>
  );
}