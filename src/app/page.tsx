import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickServiceBar } from "@/components/home/QuickServiceBar";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProductsPreview } from "@/components/home/ProductsPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CertificatesPreview } from "@/components/home/CertificatesPreview";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { PublicReachSection } from "@/components/home/PublicReachSection";
import { BookingCtaSection } from "@/components/home/BookingCtaSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Exceptional Hero with Liquid Wave & Concentric Water Ripple Simulation */}
      <HeroSection />

      {/* 2. 1-Click Priority Service Dispatch Bar */}
      <QuickServiceBar />

      {/* 3. Comprehensive RO Services Showcase */}
      <ServicesSection />

      {/* 4. RO Products Marketplace Spotlight */}
      <ProductsPreview />

      {/* 5. Why Choose Home Spark (Visual Proof & Discipline) */}
      <WhyChooseUs />

      {/* 6. 4-Step Progressive Workflow */}
      <HowItWorks />

      {/* 7. Dedicated ISO 9001:2015 Certification Spotlight */}
      <CertificatesPreview />

      {/* 8. Customer Trust & Verified Reviews */}
      <CustomerReviews />

      {/* 9. Real-time Platform Reach & Service Activity Counters */}
      <PublicReachSection />

      {/* 10. Interactive Doorstep Service Booking */}
      <BookingCtaSection />

      {/* 11. Dwarka Sector 19 Operational Base & Contact Form */}
      <ContactSection />
    </div>
  );
}
