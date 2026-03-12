"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen watermark-bg bg-gray-900 relative pt-24">
        {/* Static gradient background - fixed position */}
        <div className="fixed inset-0 bg-gradient-to-br from-yellow-600/10 via-gray-900 to-red-900/15 pointer-events-none z-[-1]" />

        {/* Hero Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">About Aramantos Digital</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                An Irish software company building verification and accountability tools, founded on the principle that digital accountability should be a choice, not a mandate.
              </p>
            </motion.div>
          </div>
        </section>

        {/* The Founder */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-8">
                <span className="text-white inline-block">The Founder<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <div className="md:flex md:gap-8 md:items-start">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-gray-800 border border-gray-700 flex-shrink-0 mx-auto md:mx-0 mb-8 md:mb-0 overflow-hidden">
                  <Image
                    src="/founder.jpg"
                    alt="John Doyle, Founder of Aramantos Digital"
                    width={224}
                    height={224}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">John Doyle</h3>

                  <p className="text-gray-300 mb-4 text-lg">
                    After five years at Apple and two on Google&apos;s SRE team, I interviewed for a senior engineering role and made it to the final round, having never held a junior developer position. They decided not to take a chance on me. So I decided to take a chance on myself.
                  </p>

                  <p className="text-gray-300 mb-4 text-lg">
                    I started building tooling that solved my own problems at first. But the more I built, the more I realised that my problems, both technologically and in terms of digital trust, had to be felt by others too. That&apos;s when I decided to take what Apple taught me about putting users first and what Google taught me about building for scale, and turn these tools into user-centric, scalable products that I truly believe solve a real-world problem.
                  </p>

                  <p className="text-gray-300 mb-4 text-lg">
                    The deeper that exploration went, with the help of our custom AI-assisted workflow, the clearer it became that what had started as individual tools was growing into an ecosystem that fits a real need, one driven by the pollution and dilution of trustable information online.
                  </p>

                  <p className="text-gray-300 text-lg">
                    More and more people are questioning the authenticity of what they&apos;re being shown online. When they start looking for an answer, I&apos;m hoping that answer will be Aramantos Digital.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Started */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white inline-block">How It Started<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <p className="text-gray-300 mb-6 text-lg">
                The first thing I built was <span className="font-semibold text-white">SRE Chaos Challenge</span>, a chaos engineering tool that started as a love letter to the SRE roles I&apos;d be applying for. Then I realised it had a legitimate use case beyond my portfolio.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                That raised a question: if I wanted to discuss this with anyone, how do I protect the IP? Do I need NDA agreements? The existing tools were either bloated or expensive, so I started building <span className="font-semibold text-white">SignaSeal</span>.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                SignaSeal led me to blockchain-verified signatures, and the more I explored that space, the more I saw its potential. That&apos;s where <span className="font-semibold text-white">ProveChain</span> came from, cryptographic proof of what you created, when you created it, anchored to the Bitcoin blockchain.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                None of this was planned as a product suite. Each tool grew out of a real problem the previous one uncovered. That&apos;s still how Aramantos Digital works: solve the problem in front of you, and let the next one reveal itself.
              </p>

              <p className="text-gray-300 text-lg">
                But when it came time to launch, it became clear that ProveChain was the <Link href="https://timeanchor.aramantos.dev" className="font-semibold text-white hover:text-yellow-400 transition-colors">anchor</Link>, the foundation from which everything else builds. Proving the authenticity of your documents is the starting point, both for a user&apos;s journey into digital trust and for this company&apos;s journey toward showing that integrity and authenticity online are possible.
              </p>

              <div className="mt-6">
                <Link
                  href="/products"
                  className="text-yellow-400 hover:text-yellow-300 font-medium transition-colors"
                >
                  See the full product ecosystem →
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* The Business Model */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white inline-block">The Business Model<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <p className="text-gray-300 mb-6 text-lg">
                Core functionality is free. Always will be. ProveChain&apos;s hashing and verification is free. TimeAnchor is entirely free, no account needed. The fundamental guarantees, hashing, timestamping, verification, should never be gated behind a paywall.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                Cloud storage, team features, priority Bitcoin anchoring, API access, <span className="font-semibold text-white">that&apos;s what the paid tiers are for.</span> Convenience and scale, not the fundamental guarantees.
              </p>

              <p className="text-gray-300 text-lg">
                Aramantos Digital is not VC-backed. Not chasing unicorn valuations. Not building to flip. Sustainable tools that solve real problems without compromising your privacy or autonomy.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Why Accountability Matters CTA */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 md:p-12">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  Why Accountability Matters
                </h3>
                <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                  The internet has an authenticity problem. Aramantos Digital believes opt-in accountability, built on cryptography rather than institutions, is the way forward.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link
                    href="/mission"
                    className="px-8 py-3 bg-brand-burgundy text-white rounded-lg font-semibold border-2 border-transparent hover:border-white transition-all"
                  >
                    Read the Mission
                  </Link>
                  <Link
                    href="/products"
                    className="px-8 py-3 bg-gray-900 text-red-400 rounded-lg font-semibold border border-brand-burgundy hover:bg-red-950/50 transition-all"
                  >
                    View Our Products
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-4xl font-bold mb-8">
                <span className="text-white inline-block">Get in Touch<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
                <p className="text-gray-300 mb-6" style={{ textWrap: 'balance' }}>
                  Interested in our products, exploring a partnership, or just curious about Aramantos Digital? We&apos;d love to hear from you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:john@aramantos.dev"
                    className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-yellow-400 hover:text-yellow-300 hover:border-gray-600 transition-all flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    john@aramantos.dev
                  </a>
                  <a
                    href="https://www.linkedin.com/company/aramantos-digital"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-yellow-400 hover:text-yellow-300 hover:border-gray-600 transition-all flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    href="https://discord.gg/H9VTFdcj5S"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-yellow-400 hover:text-yellow-300 hover:border-gray-600 transition-all flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                    </svg>
                    Discord
                  </a>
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
