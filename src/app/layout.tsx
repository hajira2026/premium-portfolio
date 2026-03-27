import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hajira | BCA Student & Web Developer",
  description: "Portfolio of Hajira - A passionate BCA student and web developer building modern digital experiences with React, Next.js, and more.",
  keywords: ["Hajira", "BCA Student", "Web Developer", "Frontend Developer", "Portfolio", "React", "Next.js"],
  authors: [{ name: "Hajira" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Hajira | BCA Student & Web Developer",
    description: "Building Digital Experiences with Passion",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hajira | BCA Student & Web Developer",
    description: "Building Digital Experiences with Passion",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Noise overlay for premium feel */}
        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
