"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Eye,
  MessageCircle,
  ArrowRight,
  ShoppingBag,
  Info,
  Droplets,
  Sparkles,
} from "lucide-react";
import { productsList } from "@/data/productsData";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";
import { LiquidBackground } from "@/components/water/LiquidBackground";
import { WaterDroplets } from "@/components/water/WaterDroplets";
import { WaterWave } from "@/components/water/WaterWave";

export const ProductsPreview: React.FC = () => {
  const { openProductModal } = useApp();
  const [selectedFilter, setSelectedFilter] = useState<string>("All Categories");

  const categories = ["All Categories", "RO + UV + UF", "Domestic RO", "Under Sink RO", "Commercial RO"];

  const filteredProducts =
    selectedFilter === "All Categories"
      ? productsList.slice(0, 4)
      : productsList.filter((p) => p.category === selectedFilter).slice(0, 4);

  return (
    <section id="products" className="relative py-24 bg-white dark:bg-navy-900 overflow-hidden">
      {/* Liquid Caustics & Subtle Droplet Ambience */}
      <LiquidBackground variant="ambient" />
      <WaterDroplets
        droplets={[
          { top: "15%", left: "94%", size: 10, delay: "0.8s", duration: "7s", opacity: 0.65 },
          { top: "45%", left: "3%", size: 14, delay: "2.4s", duration: "8.5s", opacity: 0.7, hideOnMobile: true },
          { top: "85%", left: "91%", size: 8, delay: "1.2s", duration: "6s", opacity: 0.6, hideOnMobile: true },
        ]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Catalog CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100/90 dark:bg-navy-800 text-cyan-900 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3.5 border border-cyan-200/80 dark:border-navy-700 shadow-xs">
              <ShoppingBag className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Purification Systems</span>
            </div>
            <h2 className="text-3.5xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
              RO Water Purifiers & Systems
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2.5 max-w-xl leading-relaxed">
              Domestic, under-sink, and commercial RO systems. Inquire for model availability and
              tailored pricing for your water supply.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 py-3 px-6 rounded-2xl border border-aqua-200 dark:border-navy-700 bg-aqua-50/80 dark:bg-navy-800/90 hover:bg-aqua-100 dark:hover:bg-navy-700 text-aqua-900 dark:text-cyan-300 font-bold text-xs sm:text-sm transition-all shadow-xs self-start md:self-auto"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Demo Catalog Disclosure Note */}
        <div className="mb-8 p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2.5 shadow-2xs">
          <Info className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
          <span>
            <strong>Catalog Note:</strong> Displayed entries illustrate system types and form factors. Final specifications and quotes are provided upon client inquiry.
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                selectedFilter === cat
                  ? "bg-gradient-to-r from-aqua-600 to-cyan-600 text-white shadow-md shadow-aqua-600/30"
                  : "bg-slate-100 dark:bg-navy-800/90 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-navy-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid with Liquid Backdrops */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {filteredProducts.map((prod) => {
            const whatsappText = `Hello Home Spark, I would like to enquire about the "${prod.name}". Please provide details and pricing for Delhi NCR.`;

            return (
              <div
                key={prod.id}
                className="group relative rounded-3xl water-glass-card p-4 sm:p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_-12px_rgba(14,165,233,0.25)] dark:hover:shadow-[0_22px_45px_-12px_rgba(6,182,212,0.25)] flex flex-col justify-between"
              >
                <div>
                  {/* Purifier Visual Stage with Liquid Ripple Backdrop */}
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-sky-50 via-cyan-50/50 to-white dark:from-navy-950 dark:via-navy-950/80 dark:to-navy-900 border border-sky-100 dark:border-navy-800 aspect-square flex items-center justify-center p-4 mb-4 shadow-inner">
                    
                    {/* Background Subtle Water Wave within Card */}
                    <div className="absolute inset-x-0 bottom-0 h-16 opacity-40 dark:opacity-25 pointer-events-none">
                      <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full text-cyan-400 fill-current">
                        <path d="M0,30 C120,60 220,10 320,45 C360,55 380,45 400,40 L400,100 L0,100 Z" />
                      </svg>
                    </div>

                    {/* Concentric Expanding Water Ring on Hover */}
                    <div className="absolute inset-4 rounded-full border border-cyan-400/40 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 pointer-events-none" />

                    {/* Status / Availability Pill */}
                    <span className="absolute top-2.5 right-2.5 z-10 px-2 py-0.5 rounded-md bg-white/90 dark:bg-navy-800/90 text-slate-700 dark:text-slate-300 text-[10px] font-bold border border-slate-200/60 dark:border-navy-700 shadow-2xs backdrop-blur-xs">
                      {prod.availability}
                    </span>

                    {/* Product Purifier Image */}
                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                      <Image
                        src={prod.images[0]}
                        alt={prod.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-contain rounded-xl group-hover:scale-108 transition-transform duration-500 filter drop-shadow-[0_8px_16px_rgba(14,165,233,0.18)]"
                      />
                    </div>
                  </div>

                  <div className="text-xs mb-1">
                    <span className="text-[11px] font-bold text-aqua-600 dark:text-cyan-400 uppercase tracking-wider">
                      {prod.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white group-hover:text-aqua-600 dark:group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                    {prod.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {prod.tagline}
                  </p>

                  {/* Translucent Specification Plate */}
                  <div className="mt-3 py-1.5 px-2.5 rounded-xl bg-slate-50/90 dark:bg-navy-950/70 border border-slate-200/70 dark:border-navy-800 text-[10px] text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                    <Droplets className="w-3 h-3 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
                    <span className="truncate">Tech: {prod.specifications.purificationTechnology}</span>
                  </div>
                </div>

                {/* Pricing & Interaction Actions */}
                <div className="pt-4 mt-3 border-t border-slate-100 dark:border-navy-800">
                  <div className="mb-3">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {prod.priceDisplay}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openProductModal(prod)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-aqua-100 dark:hover:bg-navy-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all shadow-2xs"
                    >
                      <Eye className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                      <span>Details</span>
                    </button>

                    <a
                      href={getWhatsAppLink(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Undulating wave transition into Why Choose Us */}
      <WaterWave
        position="bottom"
        height={65}
        showCrestHighlight={true}
        className="text-slate-50 dark:text-navy-950 mt-16"
      />
    </section>
  );
};
