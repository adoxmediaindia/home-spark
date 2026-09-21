import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/common/MobileBottomBar";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { PhoneModal } from "@/components/common/PhoneModal";
import { CertificateModal } from "@/components/common/CertificateModal";
import { ProductDetailModal } from "@/components/products/ProductDetailModal";
import { ToastContainer } from "@/components/common/ToastContainer";
import { BackendStatusBanner } from "@/components/common/BackendStatusBanner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0284c7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Home Spark | RO Service, Repair & Water Purifier Solutions",
  description:
    "Professional RO water purifier sales, installation, repair, and annual maintenance (AMC) in Delhi NCR. Doorstep service and water quality testing based in Dwarka Sector 19, Delhi.",
  keywords: [
    "RO service Delhi",
    "RO repair Dwarka",
    "water purifier installation Delhi NCR",
    "RO AMC service",
    "filter replacement Kent Aquaguard",
    "water purifier sales Delhi",
    "Home Spark water",
  ],
  authors: [{ name: "Home Spark Water Solutions" }],
  openGraph: {
    title: "Home Spark | RO Service, Repair & Water Purifier Solutions",
    description:
      "Pure Water. Professional Care. Reliable RO sales, installation, repair, and AMC services across Delhi NCR.",
    url: "https://homespark.in",
    siteName: "Home Spark",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable}`}>
      <body className="min-h-screen flex flex-col font-sans pb-16 md:pb-0 selection:bg-aqua-500 selection:text-white">
        <AppProvider>
          <BackendStatusBanner />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomBar />
          <FloatingWhatsApp />
          <PhoneModal />
          <CertificateModal />
          <ProductDetailModal />
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
