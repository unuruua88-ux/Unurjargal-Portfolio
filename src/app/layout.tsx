import type { Metadata } from "next";
import { Onest } from "next/font/google";
import type { CSSProperties } from "react";
import { seoConfig, themeConfig } from "@config/portfolio-config";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin", "cyrillic", "cyrillic-ext"] });

export const metadata: Metadata = {
  title: seoConfig.title,
  description: seoConfig.description,
  keywords: seoConfig.keywords,
};

const themeVars = {
  "--primary": themeConfig.primaryColor,
  "--secondary": themeConfig.secondaryColor,
  "--accent": themeConfig.accentColor,
} as CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${onest.variable} antialiased`} style={themeVars}>
      <body>{children}</body>
    </html>
  );
}
