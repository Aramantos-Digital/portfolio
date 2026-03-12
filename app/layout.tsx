import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import ForcedDarkModeDetector from "@/components/ForcedDarkModeDetector";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aramantos Digital - Verification and Accountability Tools",
  description: "Cryptographic verification and opt-in accountability tools. Prove, verify, and sign. From Aramantos Digital.",
  keywords: ["verification tools", "digital accountability", "cryptographic proof", "blockchain verification", "digital signatures", "privacy by design"],
  authors: [{ name: "John Doyle" }],
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
  other: {
    "color-scheme": "dark only",
    "supported-color-schemes": "dark only",
  },
  openGraph: {
    title: "Aramantos Digital - Verification and Accountability Tools",
    description: "Cryptographic proof, blockchain verification, and opt-in accountability. Tools that let you stand behind what you create.",
    type: "website",
    locale: "en_IE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aramantos Digital - Verification and Accountability Tools",
    description: "Cryptographic proof, blockchain verification, and opt-in accountability. Tools that let you stand behind what you create.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="electric-blue" style={{ colorScheme: 'dark' }}>
      <body className={inter.className} suppressHydrationWarning>
        {children}
        <Analytics />
        <ForcedDarkModeDetector />
      </body>
    </html>
  );
}
