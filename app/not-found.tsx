"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

function generateHash() {
  const chars = "0123456789abcdef";
  let hash = "";
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

export default function NotFound() {
  const [hash, setHash] = useState("");

  useEffect(() => {
    setHash(generateHash());
  }, []);

  const truncated = hash ? `${hash.slice(0, 8)}...${hash.slice(-4)}` : "generating...";

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow watermark-bg bg-gray-900 relative pt-24 flex items-center justify-center">
        <div className="fixed inset-0 bg-gradient-to-br from-yellow-600/10 via-gray-900 to-red-900/15 pointer-events-none z-[-1]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-3xl md:text-6xl font-bold mb-4">
              <span className="text-gray-400">Error </span>
              <span className="gradient-text font-mono">{truncated}</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Something Went Wrong
            </h2>
            <p className="text-lg text-gray-400 mb-2 max-w-lg mx-auto" style={{ textWrap: "balance" as never }}>
              Our error handling is blockchain-verified, so we never actually see what went wrong.
            </p>
            <p className="text-gray-400 mb-4">
              But our best guess is a <span className="text-yellow-400 font-semibold">404</span>.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mb-4">
              <Link
                href="/"
                className="px-8 py-3 bg-brand-burgundy text-white rounded-lg font-semibold border-2 border-transparent hover:border-white transition-all"
              >
                Go Home
              </Link>
              <Link
                href="/products"
                className="px-8 py-3 bg-gray-800 text-yellow-400 rounded-lg font-semibold border border-yellow-500/30 hover:border-yellow-500 transition-all"
              >
                View Products
              </Link>
            </div>
            <p className="text-xs font-mono text-gray-500 break-all max-w-md mx-auto">
              Proof ID: {hash || "generating..."}
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
