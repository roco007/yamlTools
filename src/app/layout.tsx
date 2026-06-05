import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free YAML Validator & Formatter Online (Instant Syntax Checker)",
  description: "Validate, format, and beautify YAML instantly in your browser. Convert YAML to JSON and JSON to YAML. 100% private client-side processing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable}`}>
      <body>
        <Navbar />
        {children}
        <footer className="site-footer">
          <div className="container footer-container">
            <div>
              &copy; {new Date().getFullYear()} YAML Editor Pro. All rights reserved.
            </div>
            <div className="footer-links">
              <a href="/yaml-validator" className="footer-link">Validator</a>
              <a href="/yaml-formatter" className="footer-link">Formatter</a>
              <a href="/yaml-to-json" className="footer-link">YAML to JSON</a>
              <a href="/json-to-yaml" className="footer-link">JSON to YAML</a>
            </div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
              Your data never leaves your browser. Safe & Secure.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
