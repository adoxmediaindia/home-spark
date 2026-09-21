"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  ShieldCheck,
  Wrench,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Info,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";
import { submitProductEnquiry } from "@/services/productService";

export const ProductDetailModal: React.FC = () => {
  const {
    activeProductModal,
    closeProductModal,
    openPhoneModal,
    addLead,
    addToast,
    config,
  } = useApp();

  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProductModal();
    };
    if (activeProductModal) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProductModal, closeProductModal]);

  if (!activeProductModal) return null;

  const product = activeProductModal;

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryPhone || enquiryPhone.length < 10) {
      addToast({
        type: "warning",
        title: "Valid Mobile Required",
        message: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await submitProductEnquiry({
        productId: product.id,
        productName: product.name,
        name: enquiryName || "Web Enquirer",
        phone: enquiryPhone,
        message: `Customer requested pricing & specifications for ${product.name}`,
      });

      addLead({
        name: enquiryName || "Web Enquirer",
        phone: enquiryPhone,
        interest: `Product Enquiry: ${product.name}`,
        source: "Product Enquiry",
        status: "New",
        notes: `Requested quote & details for ${product.name}`,
      });

      addToast({
        type: "success",
        title: "Enquiry Received",
        message: `Our technical consultant will contact you at ${enquiryPhone} shortly.`,
      });
      setEnquiryName("");
      setEnquiryPhone("");
      closeProductModal();
    } catch {
      addToast({
        type: "error",
        title: "Enquiry Error",
        message: "Unable to log enquiry. Please try WhatsApp inquiry or call directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappInquiryText = `Hello Home Spark, I am interested in purchasing "${product.name}". Please share availability and pricing for Delhi NCR.`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={closeProductModal}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-aqua-200/60 dark:border-navy-700 animate-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeProductModal}
          className="absolute top-4 right-4 p-2.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors z-10"
          aria-label="Close product view"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Image */}
          <div>
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 aspect-square flex items-center justify-center shadow-inner">
              <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-white/90 dark:bg-navy-900/90 backdrop-blur-md text-xs font-bold text-aqua-600 dark:text-cyan-400 shadow-sm">
                {product.category}
              </div>

              <div className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full bg-slate-800/90 text-white text-xs font-bold shadow-sm">
                {product.availability}
              </div>

              <Image
                src={product.images[0]}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full object-contain p-2 transform hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-[11px] text-amber-900 dark:text-amber-300 flex items-start gap-2">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
              <div>
                <strong>Sample Specification:</strong> Product details shown are representative of
                standard system types. Final models and warranty terms will be specified upon inquiry.
              </div>
            </div>
          </div>

          {/* Right Column: Details & Fast Inquiry */}
          <div className="flex flex-col">
            <div>
              <h2
                id="product-detail-title"
                className="text-2xl font-display font-extrabold text-slate-900 dark:text-white leading-tight"
              >
                {product.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {product.tagline}
              </p>

              <div className="my-4 p-3.5 bg-slate-50 dark:bg-navy-950/60 rounded-2xl border border-slate-200/80 dark:border-navy-800">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {product.priceDisplay}
                </span>
                <span className="text-xs text-slate-500 block mt-0.5">
                  Final quotation provided based on water TDS and installation setup
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {product.description}
              </p>
            </div>

            {/* Key Features */}
            <div className="mb-5">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                Features & Capabilities
              </h3>
              <ul className="space-y-1.5">
                {product.keyFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specifications Table */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                Technical Specifications (Sample)
              </h3>
              <div className="border border-slate-200 dark:border-navy-800 rounded-xl overflow-hidden text-xs">
                <div className="grid grid-cols-2 p-2 bg-slate-50 dark:bg-navy-800/60 border-b border-slate-200 dark:border-navy-800">
                  <span className="text-slate-500 dark:text-slate-400">Purification Tech</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {product.specifications.purificationTechnology}
                  </span>
                </div>
                <div className="grid grid-cols-2 p-2 border-b border-slate-200 dark:border-navy-800">
                  <span className="text-slate-500 dark:text-slate-400">Storage Capacity</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {product.specifications.storageCapacity}
                  </span>
                </div>
                <div className="grid grid-cols-2 p-2 bg-slate-50 dark:bg-navy-800/60 border-b border-slate-200 dark:border-navy-800">
                  <span className="text-slate-500 dark:text-slate-400">Suitable Water TDS</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {product.specifications.suitableForTds}
                  </span>
                </div>
                <div className="grid grid-cols-2 p-2">
                  <span className="text-slate-500 dark:text-slate-400">Warranty Notice</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {product.specifications.warrantyNotice}
                  </span>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <form
              onSubmit={handleEnquirySubmit}
              className="p-4 rounded-2xl bg-aqua-50/50 dark:bg-navy-800/70 border border-aqua-100 dark:border-navy-700 mb-4"
            >
              <div className="text-xs font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                <span>Request Price Quote & Information</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500"
                />
                <input
                  type="tel"
                  placeholder="10-digit Phone Number *"
                  required
                  maxLength={10}
                  value={enquiryPhone}
                  onChange={(e) => setEnquiryPhone(e.target.value.replace(/\D/g, ""))}
                  className="px-3 py-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 font-mono"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white text-xs font-bold shadow-md shadow-aqua-600/25 transition-all disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Request Product Information"}
              </button>
            </form>

            {/* WhatsApp & Call Actions */}
            <div className="grid grid-cols-2 gap-2 mt-auto">
              <a
                href={getWhatsAppLink(whatsappInquiryText)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Inquiry</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  closeProductModal();
                  openPhoneModal();
                }}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 hover:bg-slate-50 dark:hover:bg-navy-700 text-slate-800 dark:text-white text-xs font-bold transition-all shadow-sm"
              >
                <PhoneCall className="w-4 h-4 text-aqua-600 dark:text-cyan-400" />
                <span>Contact Desk</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
