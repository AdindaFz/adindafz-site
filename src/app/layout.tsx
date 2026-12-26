import type { Metadata } from "next";
import { Geist, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { InteractiveCursor } from "@/components/InteractiveCursor";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adinda Fahmawati Jais — Infrastructure & DevOps",
  description:
    "IT Officer focused on Linux servers, Nginx, Docker, PostgreSQL, and the ERP and LMS systems running on them. Self-hosted on adindafz.my.id.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-[#f7f8fa] text-[#0b1220]">
        <SmoothScroll />
        <InteractiveCursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
