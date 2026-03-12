"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen watermark-bg bg-gray-900 relative">
        {/* Static gradient background - fixed position */}
        <div className="fixed inset-0 bg-gradient-to-br from-yellow-600/10 via-gray-900 to-red-900/15 pointer-events-none z-[-1]" />
        {/* Hero Section */}
        <section className="relative min-h-screen pt-8 md:pt-16 flex items-center justify-center overflow-hidden">

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              {/* Main Heading - H1 Gradient Style */}
              <h1 className="text-5xl md:text-7xl font-bold mb-8">
                <span className="gradient-text-inverse">Digital truth is no longer about honesty.</span>{" "}
                <span className="text-white">It&apos;s about accountability.</span>
              </h1>

              {/* Subheading */}
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
                We&apos;re building the infrastructure for opt-in accountability.
                <br />
                Tools that let you stand behind what you create.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <a
                  href="#products"
                  className="px-8 py-4 bg-brand-burgundy text-white rounded-lg font-semibold text-lg border-2 border-transparent hover:border-white transition-all"
                >
                  Explore Products
                </a>
                <Link
                  href="/mission"
                  className="px-8 py-4 bg-gray-800/80 text-yellow-400 rounded-lg font-semibold text-lg border border-yellow-500/30 hover:border-yellow-500 transition-all"
                >
                  Read Our Mission
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-4 bg-gray-800/80 text-yellow-400 rounded-lg font-semibold text-lg border border-yellow-500/30 hover:border-yellow-500 transition-all"
                >
                  Learn More
                </Link>
              </div>

              {/* Feature Pills/Badges */}
              <div className="flex flex-wrap gap-3 justify-center mb-12">
                <span className="px-4 py-2 bg-brand-burgundy/15 border border-brand-burgundy/30 rounded-full text-yellow-400 text-sm font-medium">
                  Authenticity
                </span>
                <span className="px-4 py-2 bg-brand-burgundy/15 border border-brand-burgundy/30 rounded-full text-yellow-400 text-sm font-medium">
                  Transparency
                </span>
                <span className="px-4 py-2 bg-brand-burgundy/15 border border-brand-burgundy/30 rounded-full text-yellow-400 text-sm font-medium">
                  Privacy
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="pt-6 pb-12 md:pt-10 md:pb-20">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              {/* H2: White + Gold Underline Style */}
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="text-white inline-block">Our Flagship Products<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-6">
                Prove, sign, and verify. Independently.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* ProveChain Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-provechain rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative bg-gray-900 rounded-2xl p-8 border border-gray-700 group-hover:border-brand-burgundy/50 transition-all duration-300 h-full flex flex-col">
                  <h3 className="text-2xl font-bold mb-3">
                    <span className="gradient-text">ProveChain</span>
                  </h3>
                  <p className="text-gray-400 mb-6 flex-grow">
                    Bitcoin-anchored file integrity verification. Prove what you created, when you created it, with permanent, independently verifiable proof.
                  </p>
                  <a
                    href="https://provechain.aramantos.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center px-6 py-3 bg-gradient-btn-fire text-yellow-300 rounded-lg font-semibold border-2 border-transparent hover:border-yellow-300 transition-all"
                  >
                    Visit ProveChain →
                  </a>
                </div>
              </motion.div>

              {/* SignaSeal Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-signaseal rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative bg-gray-900 rounded-2xl p-8 border border-gray-700 group-hover:border-brand-burgundy/50 transition-all duration-300 h-full flex flex-col">
                  <h3 className="text-2xl font-bold mb-3">
                    <span className="gradient-text">SignaSeal</span>
                  </h3>
                  <p className="text-gray-400 mb-6 flex-grow">
                    Digital signatures with tamper-proof records. Tools for creating verifiable agreements with permanent proof of who signed what, and when.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-orange-400">
                      <span>⏳ Coming Q2 2026</span>
                    </div>
                    <button
                      disabled
                      className="block w-full text-center px-6 py-3 bg-gray-800 text-gray-500 rounded-lg font-semibold cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Vigilo Verify Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-provechain rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative bg-gray-900 rounded-2xl p-8 border border-gray-700 group-hover:border-brand-burgundy/50 transition-all duration-300 h-full flex flex-col">
                  <h3 className="text-2xl font-bold mb-3">
                    <span className="gradient-text">Vigilo Verify</span>
                  </h3>
                  <p className="text-gray-400 mb-6 flex-grow">
                    Continuous file integrity monitoring. Prove your files haven&apos;t just existed, they&apos;ve remained unchanged. Permanent, independently verifiable audit trails.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-orange-400">
                      <span>⏳ Coming Q3 2026</span>
                    </div>
                    <button
                      disabled
                      className="block w-full text-center px-6 py-3 bg-gray-800 text-gray-500 rounded-lg font-semibold cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* TimeAnchor Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-provechain rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative bg-gray-900 rounded-2xl p-6 border border-gray-700 group-hover:border-brand-burgundy/50 transition-all duration-300 flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold mb-1">
                      <span className="gradient-text">TimeAnchor</span>
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Independent proof verification. Verify proofs from across the Aramantos ecosystem, or check your own proofs against public ledgers like OpenTimestamps and Ethereum. Runs entirely client-side in your browser. Free, no account required.
                    </p>
                  </div>
                  <a
                    href="https://timeanchor.aramantos.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-6 py-3 bg-gradient-btn-fire text-yellow-300 rounded-lg font-semibold border-2 border-transparent hover:border-yellow-300 transition-all"
                  >
                    Visit TimeAnchor →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Principles Section */}
        <section className="pt-6 pb-12 md:pt-10 md:pb-20">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-white inline-block">Built on Principles<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>
              <p className="text-xl text-gray-400 mt-6">Not extraction.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-red-900 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Verifiable, Not Just Claimed</h3>
                <p className="text-gray-400">
                  We don&apos;t ask you to trust us. We give you the tools to check. Open standards. Bitcoin-anchored proofs. Independently verifiable.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-red-900 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Opt-In, Never Forced</h3>
                <p className="text-gray-400">
                  Accountability is a choice, not a mandate. Our tools let you step forward when you&apos;re ready, not surveil you into compliance.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-red-900 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Built on Mathematics</h3>
                <p className="text-gray-400">
                  Our guarantees come from open standards and the Bitcoin blockchain. Not from institutions. Not from promises. Checkable by anyone.
                </p>
              </motion.div>
            </div>

            {/* CTA with multiple button styles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 text-center"
            >
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  We're Not a Multinational Extracting Data
                </h3>
                <p className="text-lg text-gray-400 mb-8">
                  Our tools help you keep your data authentic and provable while respecting your privacy.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  {/* P1: Burgundy Solid */}
                  <Link
                    href="/about"
                    className="px-8 py-3 bg-brand-burgundy text-white rounded-lg font-semibold border-2 border-transparent hover:border-white transition-all"
                  >
                    Learn Our Story
                  </Link>
                  {/* S2: Dark + Burgundy */}
                  <Link
                    href="/products"
                    className="px-8 py-3 bg-gray-900 text-red-400 rounded-lg font-semibold border border-brand-burgundy hover:bg-red-950/50 transition-all"
                  >
                    View All Products
                  </Link>
                  <Link
                    href="/mission"
                    className="px-8 py-3 bg-gray-900 text-red-400 rounded-lg font-semibold border border-brand-burgundy hover:bg-red-950/50 transition-all"
                  >
                    Read Our Mission
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
