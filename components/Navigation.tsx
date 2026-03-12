"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    if (pathname === href) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-900/80 backdrop-blur-lg border-b-2 border-yellow-500"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link href="/" className="flex items-center space-x-2">
            <div className="brand-logo w-8 h-8 md:w-10 md:h-10 rounded-lg bg-yellow-500 flex items-center justify-center p-0.5">
              <Image
                src="/logo-nav.png"
                alt="Aramantos Digital"
                width={40}
                height={40}
                className="w-full h-full rounded-md"
              />
            </div>
            <span className="font-bold text-lg md:text-xl text-white border-b-2 border-yellow-500 pb-1">
              Aramantos Digital
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {[
              { href: "/", label: "Home" },
              { href: "/products", label: "Products" },
              { href: "/mission", label: "Mission" },
              { href: "/about", label: "About" },
            ].map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative pb-1 font-medium transition-colors ${
                    isActive ? "text-white" : "text-gray-300 hover:text-red-400"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ backgroundColor: "#0ea5e9" }}
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="/about#contact"
              className="px-6 py-2 bg-brand-burgundy text-white rounded-lg font-medium border-2 border-transparent hover:border-white transition-all"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Burger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-yellow-500 hover:text-yellow-400 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-900/95 backdrop-blur-lg border-t border-gray-800"
          >
            <div className="px-4 py-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              <Link href="/" onClick={() => { setMobileMenuOpen(false); handleNavClick("/"); }} className="text-center py-3 text-yellow-500 hover:text-yellow-400 transition-colors font-medium border border-yellow-500/30 rounded-lg">Home</Link>
              <Link href="/products" onClick={() => { setMobileMenuOpen(false); handleNavClick("/products"); }} className="text-center py-3 text-yellow-500 hover:text-yellow-400 transition-colors font-medium border border-yellow-500/30 rounded-lg">Products</Link>
              <Link href="/mission" onClick={() => { setMobileMenuOpen(false); handleNavClick("/mission"); }} className="text-center py-3 text-yellow-500 hover:text-yellow-400 transition-colors font-medium border border-yellow-500/30 rounded-lg">Mission</Link>
              <Link href="/about" onClick={() => { setMobileMenuOpen(false); handleNavClick("/about"); }} className="text-center py-3 text-yellow-500 hover:text-yellow-400 transition-colors font-medium border border-yellow-500/30 rounded-lg">About</Link>
              </div>
              <Link href="/about#contact" onClick={() => setMobileMenuOpen(false)} className="block w-full text-center px-6 py-3 bg-brand-burgundy text-white rounded-lg font-medium border-2 border-transparent hover:border-white transition-all">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
