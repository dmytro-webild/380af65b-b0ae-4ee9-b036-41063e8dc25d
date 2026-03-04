"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Award, ArrowRight, CheckCircle, Crown, Shield, Sparkles, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Idris's AI"
          navItems={[
            { name: "Features", id: "features" },
            { name: "How It Works", id: "how-it-works" },
            { name: "Pricing", id: "pricing" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Get Started",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Get Perfect Answers, Every Time"
          description="Idris's AI is an intelligent assistant that provides accurate, detailed answers to any question. Experience lightning-fast responses powered by advanced artificial intelligence."
          tag="AI-Powered Intelligence"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          leftCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/a-sophisticated-artificial-intelligence--1772622022658-c6989492.png?_wi=1",              imageAlt: "AI Interface Dashboard"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/abstract-visualization-of-precision-and--1772622020707-f8a57fe8.png?_wi=1",              imageAlt: "Accuracy Visualization"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/dynamic-illustration-of-lightning-fast-a-1772622021136-5ea66aea.png?_wi=1",              imageAlt: "Speed Performance"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/professional-security-and-privacy-visual-1772622023581-91da52d8.png?_wi=1",              imageAlt: "Security Features"
            }
          ]}
          rightCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/professional-security-and-privacy-visual-1772622023581-91da52d8.png?_wi=2",              imageAlt: "Security Protection"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/a-sophisticated-artificial-intelligence--1772622022658-c6989492.png?_wi=2",              imageAlt: "AI Technology"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/dynamic-illustration-of-lightning-fast-a-1772622021136-5ea66aea.png?_wi=2",              imageAlt: "Performance Metrics"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/abstract-visualization-of-precision-and--1772622020707-f8a57fe8.png?_wi=2",              imageAlt: "Quality Assurance"
            }
          ]}
          buttons={[
            { text: "Start Asking Now", href: "#contact" },
            { text: "Learn More", href: "#features" }
          ]}
          buttonAnimation="blur-reveal"
          carouselPosition="right"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Why Choose Idris's AI"
          description="Powerful features designed to deliver exceptional results with every interaction"
          tag="Core Capabilities"
          tagIcon={CheckCircle}
          features={[
            {
              title: "Precision Accuracy",              description: "Advanced algorithms ensure accurate, well-researched answers to complex questions",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/abstract-visualization-of-precision-and--1772622020707-f8a57fe8.png?_wi=3",              imageAlt: "Accuracy Feature"
            },
            {
              title: "Lightning Speed",              description: "Get instant responses without waiting. Our AI processes queries in milliseconds",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/dynamic-illustration-of-lightning-fast-a-1772622021136-5ea66aea.png?_wi=3",              imageAlt: "Speed Feature"
            },
            {
              title: "Enterprise Security",              description: "Your data is protected with military-grade encryption and privacy protocols",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/professional-security-and-privacy-visual-1772622023581-91da52d8.png?_wi=3",              imageAlt: "Security Feature"
            },
            {
              title: "24/7 Availability",              description: "Access instant answers anytime, anywhere. Our AI never sleeps",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/a-sophisticated-artificial-intelligence--1772622022658-c6989492.png?_wi=3",              imageAlt: "Always Available"
            }
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="how-it-works" data-section="how-it-works">
        <TextSplitAbout
          title="How Idris's AI Works"
          description={[
            "Our intelligent system analyzes your questions using advanced natural language processing and machine learning models. Each query is processed through multiple verification layers to ensure maximum accuracy.",            "We combine real-time data processing with historical knowledge bases to provide comprehensive, nuanced answers. Whether you need factual information, creative solutions, or detailed explanations, Idris's AI delivers consistent excellence.",            "Your data security is paramount. All conversations are encrypted end-to-end, and we never store personal information without explicit consent."
          ]}
          buttons={[
            { text: "Explore Documentation", href: "#contact" }
          ]}
          useInvertedBackground={false}
          showBorder={true}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Simple, Transparent Pricing"
          description="Choose the perfect plan for your needs. All plans include our core AI capabilities"
          tag="Flexible Plans"
          tagIcon={Zap}
          plans={[
            {
              id: "starter",              badge: "Starter",              badgeIcon: Sparkles,
              price: "$9/mo",              subtitle: "Perfect for individuals",              buttons: [
                { text: "Get Started", href: "#contact" },
                { text: "View Details", href: "#" }
              ],
              features: [
                "500 questions per month",                "Standard response time",                "Email support",                "Basic analytics"
              ]
            },
            {
              id: "professional",              badge: "Professional",              badgeIcon: Crown,
              price: "$29/mo",              subtitle: "For growing teams",              buttons: [
                { text: "Get Started", href: "#contact" },
                { text: "View Details", href: "#" }
              ],
              features: [
                "10,000 questions per month",                "Priority response time",                "Priority support",                "Advanced analytics",                "API access"
              ]
            },
            {
              id: "enterprise",              badge: "Enterprise",              badgeIcon: Shield,
              price: "Custom",              subtitle: "For large organizations",              buttons: [
                { text: "Contact Sales", href: "#contact" },
                { text: "Schedule Demo", href: "#" }
              ],
              features: [
                "Unlimited questions",                "Instant response time",                "Dedicated support",                "Custom analytics",                "Full API integration",                "SLA guarantee"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/professional-headshot-of-a-confident-bus-1772622020553-3784acbc.png",              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",              name: "Michael Chen",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/professional-headshot-of-a-tech-industry-1772622019779-266887f9.png",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              name: "Emma Rodriguez",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/professional-headshot-of-a-creative-indu-1772622021855-49a19207.png",              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",              name: "David Kim",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/professional-headshot-of-an-entrepreneur-1772622021268-37967584.png",              imageAlt: "David Kim"
            }
          ]}
          cardTitle="Over 50,000 users trust Idris's AI to provide accurate answers daily"
          cardTag="Trusted by Professionals"
          cardTagIcon={Award}
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Get answers to common questions about Idris's AI features and usage"
          tag="Help & Support"
          faqs={[
            {
              id: "1",              title: "How accurate is Idris's AI?",              content: "Idris's AI achieves 99.2% accuracy across millions of queries. Our system continuously learns and improves through advanced machine learning algorithms and real-time verification processes."
            },
            {
              id: "2",              title: "What topics can I ask about?",              content: "You can ask about virtually any topic: science, technology, history, business, creative writing, problem-solving, and much more. Our AI is trained on extensive knowledge bases and specializes in providing detailed, nuanced responses."
            },
            {
              id: "3",              title: "Is my data secure?",              content: "Yes. All conversations are encrypted with AES-256 encryption. We comply with GDPR, CCPA, and international data protection regulations. We never sell or share your data with third parties."
            },
            {
              id: "4",              title: "How fast are responses?",              content: "Most queries receive responses in under 2 seconds. Our infrastructure is optimized for speed without compromising accuracy. Premium plans enjoy even faster response times."
            },
            {
              id: "5",              title: "Can I use Idris's AI for business?",              content: "Absolutely. Our Enterprise plan is designed for businesses, including API access for integration, unlimited questions, and dedicated support. Contact our sales team for custom solutions."
            },
            {
              id: "6",              title: "What payment methods do you accept?",              content: "We accept all major credit cards, PayPal, and bank transfers. Annual subscriptions receive a 20% discount. Contact our billing team for custom payment arrangements."
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATgKbpY7eQWgxXd4si9TMlTF62/friendly-ai-assistant-visual-representat-1772622021367-a6cf3d54.png"
          imageAlt="AI Support Illustration"
          mediaPosition="left"
          mediaAnimation="slide-up"
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Experience AI Excellence?"
          ctaDescription="Start getting accurate answers to any question. Join thousands of satisfied users today."
          ctaButton={{
            text: "Create Free Account",            href: "#"
          }}
          ctaIcon={ArrowRight}
          faqs={[
            {
              id: "1",              title: "Do I need a credit card to start?",              content: "No! You can start with our free tier immediately. Access to 10 questions per day without entering payment information."
            },
            {
              id: "2",              title: "Can I cancel anytime?",              content: "Yes. Cancel your subscription anytime with no questions asked. Your data is exported immediately."
            },
            {
              id: "3",              title: "What's your uptime guarantee?",              content: "Enterprise customers receive 99.99% uptime SLA. Standard plans operate on 99.9% infrastructure."
            }
          ]}
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <FooterBaseReveal
        columns={[
          {
            title: "Product",            items: [
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "API Documentation", href: "#" },
              { label: "Status", href: "#" }
            ]
          },
          {
            title: "Company",            items: [
              { label: "About Us", href: "#" },
              { label: "Blog", href: "#" },
              { label: "Careers", href: "#" },
              { label: "Contact", href: "#contact" }
            ]
          },
          {
            title: "Legal",            items: [
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              { label: "Security", href: "#" },
              { label: "Compliance", href: "#" }
            ]
          }
        ]}
        copyrightText="© 2025 Idris's AI. All rights reserved."
      />
    </ThemeProvider>
  );
}
