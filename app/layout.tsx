import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Instrument_Serif, Hanken_Grotesk, Bricolage_Grotesque } from "next/font/google";
import { ViewTransition } from "react";
import "./globals.css";

// Theme A: Manrope for headings (architectural, tight at bold), Inter for reading text
const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope" });
const inter = Inter({ subsets: ["latin"], variable: "--f-inter" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--f-instrument" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-hanken" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-bricolage" });

export const metadata: Metadata = {
  metadataBase: new URL("https://invictodemojr.vercel.app"),
  openGraph: { siteName: "Invicto Design Studio", type: "website", images: ["/videos/hero.jpg"] },
  title: "Invicto Design Studio | Home interiors in Bangalore",
  description:
    "Home interiors in Bangalore: modular kitchens, bedrooms, living rooms and full homes, designed in 3D and installed in 45 days. Try our AI room studio free.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${instrument.variable} ${hanken.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the logo intro before first paint on repeat visits and for reduced motion (see components/Intro.tsx). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("invicto-intro-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.introSeen="1"}catch(e){}` }} />
        {/* Light or dark before first paint: saved choice, else the device setting (see components/ModeToggle.tsx). */}
        <script dangerouslySetInnerHTML={{ __html: `try{var m=localStorage.getItem("invicto-mode");document.documentElement.dataset.mode=m||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch(e){}` }} />
      </head>
      <body>
        {/* every Link navigation animates: old page lifts away, new page rises in (styles in globals.css) */}
        <ViewTransition default="page">{children}</ViewTransition>
      </body>
    </html>
  );
}
