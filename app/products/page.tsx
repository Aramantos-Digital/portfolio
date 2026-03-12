"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const activeProducts = [
  {
    name: "ProveChain",
    image: "/provechain-logo.png",
    imagePadding: "p-4",
    glowFrom: "#00e5ff",
    glowTo: "#d946ef",
    hoverBorder: "rgb(209 70 239 / 0.5)",
    accentColor: "#00e5ff",
    nameGradient: "linear-gradient(135deg, #00e5ff 0%, #d946ef 75%)",
    btnBg: "#00e5ff",
    btnText: "#0f172a",
    btnHoverBg: "#d946ef",
    btnHoverText: "#ffffff",
    tagline: "Bitcoin-anchored file integrity verification",
    description: [
      "Prove what you created, when you created it, cryptographically. SHA-256 hashing with Bitcoin timestamping via OpenTimestamps. Files are hashed client-side via WASM, they never leave your browser. We see the hash, never the content.",
      "Every version of your work gets its own cryptographic proof, anchored to the Bitcoin blockchain. Not just a one-time snapshot, a complete, verifiable history of your creative output.",
      "No account required for basic hashing. Drop a file, get a proof. Free accounts get a dashboard with proof history, version control, and tagging, with proofs retained for 24 to 48 hours. Paid subscriptions unlock team features, cloud storage, integrations, and long-term retention. Every proof is portable and independently verifiable via TimeAnchor or any compatible OTS tool.",
    ],
    features: [
      "Client-side WASM hashing",
      "Bitcoin blockchain timestamps",
      "Merkle tree inclusion proofs",
      "No account required for hashing",
      "CLI + Web interface",
      "Team/enterprise features",
      "Independently verifiable proofs",
      "PyPI package",
    ],
    status: "Live",
    statusColor: "text-green-400",
    statusIcon: "✓",
    cta: {
      label: "Visit ProveChain →",
      href: "https://provechain.aramantos.dev",
      enabled: true,
    },
  },
  {
    name: "TimeAnchor",
    image: "/timeanchor-logo.png",
    imagePadding: "p-1",
    glowFrom: "#9ca3af",
    glowTo: "#e5e7eb",
    hoverBorder: "rgb(229 231 235 / 0.4)",
    accentColor: "#d1d5db",
    nameGradient: "linear-gradient(135deg, #9ca3af 0%, #f3f4f6 75%)",
    btnBg: "#d1d5db",
    btnText: "#1f2937",
    btnHoverBg: "#f3f4f6",
    btnHoverText: "#111827",
    tagline: "Independent proof verification",
    description: [
      "A free, client-side verification tool. Verify proofs from across the Aramantos ecosystem, or check your own proofs against public ledgers like OpenTimestamps and Ethereum.",
      "The maths is checkable by anyone. No accounts, no sign-ups, no trust required. Just cryptographic verification running entirely in your browser.",
      "Nothing is stored, nothing is transmitted. Your proof files are read and verified locally. Even if we could see the data, a cryptographic hash reveals nothing about the original content, it is a one-way function by design.",
    ],
    features: [
      "Client-side WASM verification",
      "Works with OTS/Ethereum/Aramantos ledger",
      "Integrates with all Aramantos Digital apps",
      "No account required",
      "Nothing stored or transmitted",
      "Fully independent",
    ],
    status: "Live",
    statusColor: "text-green-400",
    statusIcon: "✓",
    cta: {
      label: "Visit TimeAnchor →",
      href: "https://timeanchor.aramantos.dev",
      enabled: true,
    },
  },
];

const comingSoonProducts = [
  {
    name: "SignaSeal",
    image: "/signaseal-logo.png",
    imagePadding: "p-6",
    glowFrom: "#6b7280",
    glowTo: "#d1d5db",
    hoverBorder: "rgb(209 213 219 / 0.4)",
    accentColor: "#9ca3af",
    nameGradient: "linear-gradient(135deg, #e5e7eb 0%, #6b7280 75%)",
    tagline: "Digital signatures with tamper-proof records",
    description: [
      "A platform for creating and signing agreements with blockchain-verified proof of signing. Built for developers and creators who need a professional signing workflow without the enterprise overhead.",
      "Cryptographic non-repudiation, signers can't deny they signed. Every signature is anchored to the blockchain, creating an immutable record of who signed what, and when.",
      "SignaSeal provides the tools, templates, and signing infrastructure for creating professional agreements. The legal standing of any agreement depends on its content and jurisdiction, which you control. We provide the platform, you own the wording.",
    ],
    features: [
      "Contract templates you can customise",
      "Blockchain-verified signatures",
      "Privacy-respecting by design",
      "No enterprise overhead",
    ],
    status: "Coming Q2 2026",
    statusColor: "text-orange-400",
    statusIcon: "⏳",
    cta: { label: "Coming Soon", enabled: false },
  },
  {
    name: "Vigilo Verify",
    glowFrom: "#3b82f6",
    glowTo: "#1d4ed8",
    hoverBorder: "rgb(59 130 246 / 0.4)",
    accentColor: "#3b82f6",
    nameGradient: "linear-gradient(135deg, #60a5fa 0%, #1d4ed8 75%)",
    tagline: "Continuous file integrity monitoring",
    description: [
      "Know when your files change, and when they don't. Vigilo Verify monitors files on your terms: detect unwanted tampering, confirm expected updates have happened, or simply prove that a file has remained untouched over time.",
      "All verification happens client-side. We never see your files. We compare hashes and tell you the result: same, or different. Whether you want change or don't want change, you'll know.",
      "Hash-chained audit logs create an unbroken record of every check, verifiable against the Bitcoin blockchain at any time. Useful on its own, or alongside ProveChain for a complete chain of custody.",
    ],
    features: [
      "Detect unwanted changes",
      "Confirm expected updates",
      "Hash-chained audit logs",
      "Bitcoin-verifiable audit trails",
      "Client-side verification",
      "Compliance-ready reporting",
    ],
    status: "Coming Q3 2026",
    statusColor: "text-orange-400",
    statusIcon: "⏳",
    cta: { label: "Coming Soon", enabled: false },
  },
];

const plannedProducts = [
  {
    name: "DevAudit",
    description:
      "Comprehensive security scanning for your entire development environment. Scans your dependencies, virtual environments, system packages, and more. Not just 'here's a vulnerability,' but 'here's exactly how to fix it,' with prioritised, actionable recommendations. Local scanning is free, always.",
    status: "Planned",
  },
  {
    name: "SRE Chaos Challenge",
    description:
      "An out-of-the-box sandbox playground for site reliability engineering. Spin up a complete, isolated environment to build your own monitoring systems, test them under realistic conditions, and stress-test them to breaking point. No infrastructure setup required, just deploy and start breaking things on purpose.",
    status: "Planned",
  },
];

export default function Products() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen watermark-bg bg-gray-900 relative pt-24">
        {/* Static gradient background - fixed position */}
        <div className="fixed inset-0 bg-gradient-to-br from-yellow-600/10 via-gray-900 to-red-900/15 pointer-events-none z-[-1]" />

        {/* Hero Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">One Ecosystem.</span>{" "}
                <span className="text-white">Complete Accountability.</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                The core of our ecosystem is built on the same key principles: cryptographic proof, blockchain verification, and your data never leaving your browser. They form a trust layer that you can verify yourself.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Active Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-white inline-block">Active<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>
            </motion.div>

            <div className="space-y-8">
              {activeProducts.map((product, index) => (
                <ProductRow key={product.name} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-white inline-block">Coming Soon<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>
            </motion.div>

            <div className="space-y-8">
              {comingSoonProducts.map((product, index) => (
                <ProductRow key={product.name} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Planned Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-white inline-block">Planned<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {plannedProducts.map((product, index) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-600 to-gray-700 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
                  <div className="relative bg-gray-900 rounded-2xl p-8 border border-gray-700 h-full">
                    <h3 className="text-2xl font-bold mb-3">
                      <span className="gradient-text">{product.name}</span>
                    </h3>
                    <p className="text-gray-400 mb-4">{product.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  Questions About Our Products?
                </h3>
                <p className="text-lg text-gray-400 mb-8">
                  We&apos;re happy to talk about how our tools can help. Get in touch or learn more about who we are and why we build this way.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link
                    href="/about#contact"
                    className="px-8 py-3 bg-brand-burgundy text-white rounded-lg font-semibold border-2 border-transparent hover:border-white transition-all"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/about"
                    className="px-8 py-3 bg-gray-900 text-red-400 rounded-lg font-semibold border border-brand-burgundy hover:bg-red-950/50 transition-all"
                  >
                    Learn Our Story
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

interface ProductRowProps {
  product: {
    name: string;
    image?: string;
    imagePadding?: string;
    glowFrom?: string;
    glowTo?: string;
    hoverBorder?: string;
    accentColor?: string;
    nameGradient?: string;
    btnBg?: string;
    btnText?: string;
    btnHoverBg?: string;
    btnHoverText?: string;
    tagline: string;
    description: string[];
    features: string[];
    status: string;
    statusColor: string;
    statusIcon: string;
    cta: {
      label: string;
      href?: string;
      enabled: boolean;
    };
  };
  index: number;
}

function ProductRow({ product, index }: ProductRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <div
        className="absolute -inset-0.5 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"
        style={{ backgroundImage: `linear-gradient(135deg, ${product.glowFrom || '#0ea5e9'}, ${product.glowTo || '#1e40af'})` }}
      ></div>
      <div
        className="relative bg-gray-900 rounded-2xl p-8 border border-gray-700 transition-all duration-300"
        onMouseEnter={(e) => e.currentTarget.style.borderColor = product.hoverBorder || 'rgb(14 165 233 / 0.5)'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = ''}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo */}
          <div className="md:col-span-1 flex items-center justify-center">
            <div className={`bg-gray-800 rounded-2xl w-full aspect-square flex items-center justify-center ${product.imagePadding || "p-4"}`}>
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  width={200}
                  height={200}
                  className="w-full h-full object-contain rounded-xl"
                />
              ) : (
                <span
                  className="text-2xl font-bold text-center px-4"
                  style={{
                    backgroundImage: product.nameGradient || 'linear-gradient(135deg, #22d3ee 0%, #e0f2fe 75%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {product.name}
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
              <h3 className="text-3xl font-bold">
                <span
                  style={{
                    backgroundImage: product.nameGradient || 'linear-gradient(135deg, #22d3ee 0%, #e0f2fe 75%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    paddingBottom: '0.15em',
                    lineHeight: '1.2',
                  }}
                >
                  {product.name}
                </span>
              </h3>
              <div className="flex items-center gap-4">
                {!product.cta.enabled && (
                  <span className={`text-sm font-medium ${product.statusColor}`}>
                    {product.statusIcon} {product.status}
                  </span>
                )}
                {product.cta.enabled ? (
                  <a
                    href={product.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-lg font-semibold border-2 border-transparent transition-all"
                    style={{
                      backgroundColor: product.btnBg || '#0ea5e9',
                      color: product.btnText || '#0f172a',
                    }}
                    onMouseEnter={(e) => {
                      if (product.btnHoverBg) e.currentTarget.style.backgroundColor = product.btnHoverBg;
                      if (product.btnHoverText) e.currentTarget.style.color = product.btnHoverText;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = product.btnBg || '#0ea5e9';
                      e.currentTarget.style.color = product.btnText || '#0f172a';
                    }}
                  >
                    {product.cta.label}
                  </a>
                ) : (
                  <button
                    disabled
                    className="px-6 py-3 bg-gray-800 text-gray-500 rounded-lg font-semibold cursor-not-allowed"
                  >
                    {product.cta.label}
                  </button>
                )}
              </div>
            </div>
            <p className="text-lg text-gray-400 mb-4 italic">{product.tagline}</p>

            <div className="space-y-3 mb-6">
              {product.description.map((para, i) => (
                <p key={i} className="text-gray-300">{para}</p>
              ))}
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-center text-sm text-gray-400">
                  <span className="mr-2" style={{ color: product.accentColor || '#0ea5e9' }}>▸</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
