import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white border-t-2 border-yellow-500">
      <div className="absolute inset-0 bg-gray-800/70" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0 text-sm">
          {/* Left: Brand + Copyright */}
          <div className="flex items-center justify-center md:justify-start space-x-3">
            <div className="brand-logo w-8 h-8 rounded-lg bg-yellow-500 flex items-center justify-center p-0.5">
              <Image
                src="/logo-nav.png"
                alt="Aramantos Digital"
                width={32}
                height={32}
                className="w-full h-full rounded-md"
              />
            </div>
            <span className="font-semibold text-white">
              © 2026 Aramantos Digital
            </span>
          </div>

          {/* Center: Tagline */}
          <div className="text-gray-400 text-center">
            <p>Verification and accountability tools. No tracking. No analytics.</p>
            <p>Prove what you create. Stand behind what you publish.</p>
          </div>

          {/* Right: Legal Links */}
          <div className="flex justify-center gap-3">
            <Link
              href="/terms"
              className="px-4 py-2 rounded-lg border border-gray-700 bg-gray-900/50 hover:bg-gray-700 hover:border-gray-600 transition-all text-sm font-medium text-gray-400 hover:text-white"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="px-4 py-2 rounded-lg border border-gray-700 bg-gray-900/50 hover:bg-gray-700 hover:border-gray-600 transition-all text-sm font-medium text-gray-400 hover:text-white"
            >
              Privacy
            </Link>
            <Link
              href="/dpa"
              className="px-4 py-2 rounded-lg border border-gray-700 bg-gray-900/50 hover:bg-gray-700 hover:border-gray-600 transition-all text-sm font-medium text-gray-400 hover:text-white"
            >
              DPA
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
