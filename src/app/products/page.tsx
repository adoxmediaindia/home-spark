"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Search,
  Filter,
  Star,
  SlidersHorizontal,
  ShieldCheck,
  Eye,
  MessageCircle,
  Wrench,
  CheckCircle2,
  PhoneCall,
  ShoppingBag,
} from "lucide-react";
import { productsList } from "@/data/productsData";
import { ProductCategory, Product } from "@/types";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";

export const dynamic = "force-dynamic";

export default function ProductsPage() {
  const { openProductModal, openPhoneModal, products } = useApp();

  // Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [sortBy, setSortBy] = useState<"featured" | "name-asc">("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  const categories: string[] = [
    "All Categories",
    "RO + UV + UF",
    "Domestic RO",
    "Under Sink RO",
    "Commercial RO",
    "UV Purifiers",
    "Water Dispensers",
    "Filters & Membranes",
    "RO Accessories",
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((prod) => {
        // Search
        const matchesSearch =
          prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prod.description.toLowerCase().includes(searchQuery.toLowerCase());

        // Category
        const matchesCat =
          selectedCategory === "All Categories" || prod.category === selectedCategory;

        // Stock
        const matchesStock = !inStockOnly || prod.availability === "In Stock";

        return matchesSearch && matchesCat && matchesStock;
      })
      .sort((a, b) => {
        if (sortBy === "name-asc") return a.name.localeCompare(b.name);
        return 0; // featured default
      });
  }, [products, searchQuery, selectedCategory, inStockOnly, sortBy]);

  return (
    <div className="py-12 sm:py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 dark:bg-navy-800 text-cyan-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Water Purification Catalog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Explore RO Water Purifiers & Spares
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Sample models and filtration assemblies for residential and commercial water setups in Delhi NCR.
          </p>
        </div>

        {/* Demo Catalog Disclaimer Banner */}
        <div className="max-w-4xl mx-auto mb-10 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-300 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Sample Catalog Notice:</strong> Products shown below are representative demonstration models. Official pricing and installation quotations are provided upon request following raw water TDS inspection at your location in Delhi NCR.
          </div>
        </div>

        {/* Search & Top Controls */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by model, technology (e.g. Copper, Under Sink, 50 LPH)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200 dark:border-navy-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200 dark:border-navy-800 text-xs font-semibold text-slate-700 dark:text-slate-300 w-full md:w-auto justify-between">
              <span className="text-slate-400 whitespace-nowrap">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-slate-900 dark:text-white font-bold focus:outline-none text-xs"
              >
                <option value="featured">Featured First</option>
                <option value="name-asc">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Marketplace Layout: Sidebar + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filter Sidebar */}
          <div className="lg:col-span-3 space-y-6 bg-slate-50 dark:bg-navy-950/60 p-6 rounded-3xl border border-slate-200/80 dark:border-navy-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-navy-800">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <Filter className="w-4 h-4 text-aqua-600 dark:text-cyan-400" />
                <span>Refine Filters</span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Categories");
                  setSearchQuery("");
                  setInStockOnly(false);
                }}
                className="text-[11px] font-semibold text-aqua-600 dark:text-cyan-400 hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                Product Category
              </label>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                      selectedCategory === cat
                        ? "bg-aqua-600 text-white font-bold shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-navy-800"
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* In Stock Only Checkbox */}
            <div className="pt-2 border-t border-slate-200/60 dark:border-navy-800">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded text-aqua-600 focus:ring-aqua-500 w-4 h-4"
                />
                <span>Ready Stock Only</span>
              </label>
            </div>

            {/* Consultation CTA in Sidebar */}
            <div className="p-4 rounded-2xl bg-aqua-100/70 dark:bg-navy-800/80 border border-aqua-200 dark:border-navy-700 text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <div className="font-bold text-slate-900 dark:text-white">
                Not sure about your water TDS?
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Book a free doorstep water test in Delhi NCR before deciding which purifier you
                need.
              </p>
              <button
                type="button"
                onClick={openPhoneModal}
                className="w-full py-2 px-3 rounded-xl bg-aqua-600 text-white font-bold text-xs hover:bg-aqua-500 transition-colors shadow-sm"
              >
                Request Free TDS Advice
              </button>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-slate-50 dark:bg-navy-950/40 border border-slate-200 dark:border-navy-800">
                <div className="text-base font-bold text-slate-800 dark:text-white mb-2">
                  No products match your criteria
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  Try adjusting your search query or selecting a different category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Categories");
                    setSearchQuery("");
                    setInStockOnly(false);
                  }}
                  className="py-2.5 px-5 rounded-xl bg-aqua-600 text-white text-xs font-bold hover:bg-aqua-500 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const whatsappEnquiry = `Hello Home Spark, I would like to inquire about specifications and pricing for "${product.name}". Please let me know availability in Delhi NCR.`;

                  return (
                    <div
                      key={product.id}
                      className="group rounded-3xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/80 dark:border-navy-800 p-5 shadow-sm hover:shadow-water-md hover:border-aqua-300 dark:hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        {/* Image Canvas */}
                        <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-navy-900 border border-slate-100 dark:border-navy-800 aspect-square flex items-center justify-center p-3 mb-4 shadow-inner">
                          <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-slate-900/80 dark:bg-navy-800/90 text-white text-[10px] font-semibold tracking-wide backdrop-blur-sm">
                            Sample Model
                          </span>

                          <span className="absolute top-2.5 right-2.5 z-10 px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                            {product.availability}
                          </span>

                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            width={400}
                            height={400}
                            className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Category & Evaluation Tag */}
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-[11px] font-bold text-aqua-600 dark:text-cyan-400 uppercase tracking-wider">
                            {product.category}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            Evaluation Unit
                          </span>
                        </div>

                        {/* Title & Tagline */}
                        <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-aqua-600 dark:group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {product.tagline}
                        </p>

                        {/* Specs Pill */}
                        <div className="mt-3 p-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200/60 dark:border-navy-800 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Tech:</span>
                            <span className="font-semibold truncate max-w-[150px]">
                              {product.specifications.purificationTechnology}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Capacity:</span>
                            <span className="font-semibold">
                              {product.specifications.storageCapacity}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Pricing & CTAs */}
                      <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-navy-800">
                        <div className="mb-3">
                          <span className="text-xs font-bold text-aqua-700 dark:text-cyan-400 bg-aqua-50 dark:bg-navy-800 px-2.5 py-1 rounded-lg inline-block">
                            {product.priceDisplay || "Price on request"}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => openProductModal(product)}
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white dark:bg-navy-800 hover:bg-aqua-50 dark:hover:bg-navy-700 border border-slate-200 dark:border-navy-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all shadow-xs"
                          >
                            <Eye className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                            <span>View Details</span>
                          </button>

                          <a
                            href={getWhatsAppLink(whatsappEnquiry)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-sm"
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
