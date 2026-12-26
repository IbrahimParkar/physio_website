import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DrTAPhysio | Dr. Talha Parkar",
  description: "Premium physiotherapy, rehabilitation, and tele-rehabilitation care in Mumbai by Dr. Talha Parkar.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/assets/brand/logo-square.jpg", type: "image/jpeg" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "DrTAPhysio | Dr. Talha Parkar",
    description: "Structured physiotherapy, rehabilitation, tele-rehab programs, patient portal and clinician-led recovery tracking.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body style={{ "--asset-background": `url(${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/backgrounds/background.png)` } as React.CSSProperties}>{children}</body>
    </html>
  );
}
