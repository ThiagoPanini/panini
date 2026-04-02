import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/Geist/webfonts/Geist[wght].woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono/webfonts/GeistMono[wght].woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Panini — Data, Development & Analytics Portfolio",
  description:
    "Personal portfolio of a professional working across data engineering, software development, and analytics. Showcasing projects, expertise, and technical journey.",
  openGraph: {
    title: "Panini — Data, Development & Analytics Portfolio",
    description:
      "Personal portfolio showcasing expertise in data engineering, software development, and analytics.",
    type: "website",
    locale: "en_US",
    siteName: "Panini Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Panini — Data, Development & Analytics Portfolio",
    description:
      "Personal portfolio showcasing expertise in data engineering, software development, and analytics.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
