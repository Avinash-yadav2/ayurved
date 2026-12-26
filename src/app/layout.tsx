import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ayurved | Authentic Ayurvedic Medicines & Herbal Wellness in Varanasi",
    template: "%s | Ayurved",
  },
  description:
    "Shop 100% authentic, AYUSH-certified Ayurvedic medicines, Shilajit, Chyawanprash, herbal juices, and classical oils. Direct WhatsApp & Vaidya consultation in Varanasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white text-ayurved-ink">
        <Navbar cartCount={0} />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}