"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Privacy() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen watermark-bg bg-gray-900 relative pt-24">
        <div className="fixed inset-0 bg-gradient-to-br from-yellow-600/10 via-gray-900 to-red-900/15 pointer-events-none z-[-1]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white">Privacy Policy</h1>

          <p className="text-sm text-gray-400 mb-8">Last Updated: February 21, 2026</p>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">The Short Version</h2>
            <ul className="space-y-2 text-gray-300">
              <li>&#x2713; We don&apos;t track you</li>
              <li>&#x2713; We don&apos;t sell your data</li>
              <li>&#x2713; We don&apos;t use analytics (no Google Analytics, no cookies)</li>
              <li>&#x2713; If you create an account, we store your email (to send you login links)</li>
              <li>&#x2713; ProveChain and TimeAnchor process everything client-side, your files never leave your browser</li>
              <li>&#x2713; If you use SignaSeal, signed documents are stored securely on our platform for the signing workflow</li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-white">The Long Version</h2>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">1. Information We Collect</h3>
          <p className="text-gray-300 mb-4">
            We collect minimal information necessary to provide our services:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">Account Information:</strong> If you create an account, we collect your email address.</li>
            <li><strong className="text-white">Usage Data:</strong> Basic server logs (IP addresses, timestamps) for security and debugging purposes. These are deleted after 30 days.</li>
            <li><strong className="text-white">Payment Information:</strong> If you subscribe to a paid plan, payment processing is handled by Stripe. We never see or store your credit card details.</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">2. How We Use Your Information</h3>
          <p className="text-gray-300 mb-4">
            We use collected information solely to:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>Provide and maintain our services</li>
            <li>Send you transactional emails (login links, receipts, service updates)</li>
            <li>Prevent abuse and ensure security</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p className="text-gray-300 mb-6">
            <strong className="text-white">We never:</strong> Sell your data, use it for advertising, or share it with third parties (except as required by law).
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">3. Product-Specific Data Handling</h3>
          <p className="text-gray-300 mb-4">
            Each product handles data differently:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">ProveChain:</strong> Files are hashed entirely client-side via WebAssembly. Your files never leave your browser. Only the cryptographic hash is transmitted for blockchain timestamping. File hashes may be publicly verifiable, that is the purpose of the service.</li>
            <li><strong className="text-white">TimeAnchor:</strong> Proof verification runs entirely in your browser. No data is transmitted to any server. Nothing is stored. Even if we could see the data, a cryptographic hash reveals nothing about the original content.</li>
            <li><strong className="text-white">SignaSeal:</strong> Signed documents are stored on our platform with encrypted database storage to support the signing workflow, sharing, and audit trails. Signing metadata (timestamps, IP addresses, signatures) is stored to provide non-repudiation guarantees. Free tier documents are retained for 48 hours after completion, then deleted. Paid tier documents are retained until you delete them.</li>
            <li><strong className="text-white">Vigilo Verify:</strong> File integrity checks are performed client-side. Hash comparisons happen locally. Only hash data is stored for continuous monitoring purposes.</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">4. Your Rights (GDPR)</h3>
          <p className="text-gray-300 mb-4">
            Under GDPR, you have the right to:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li><strong className="text-white">Access:</strong> Request a copy of your data</li>
            <li><strong className="text-white">Rectification:</strong> Correct inaccurate data</li>
            <li><strong className="text-white">Erasure:</strong> Delete your account and data</li>
            <li><strong className="text-white">Portability:</strong> Export your data</li>
            <li><strong className="text-white">Objection:</strong> Object to data processing</li>
          </ul>
          <p className="text-gray-300 mb-6">
            To exercise these rights, email us at{" "}
            <a href="mailto:support@aramantos.dev" className="text-yellow-400 hover:text-yellow-300">support@aramantos.dev</a>
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">5. Cookies and Tracking</h3>
          <p className="text-gray-300 mb-4">
            We use minimal essential cookies for:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>Session management (keeping you logged in)</li>
            <li>Security (CSRF protection)</li>
          </ul>
          <p className="text-gray-300 mb-6">
            <strong className="text-white">We do NOT use:</strong> Google Analytics, Facebook Pixel, or any third-party tracking tools.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">6. Third-Party Services</h3>
          <p className="text-gray-300 mb-4">
            We use the following third-party services:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li><strong className="text-white">Cloudflare:</strong> DNS management and email routing (<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">cloudflare.com/privacypolicy</a>)</li>
            <li><strong className="text-white">Vercel:</strong> Application hosting and CDN (<a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">vercel.com/legal/privacy-policy</a>)</li>
            <li><strong className="text-white">Google Cloud Platform:</strong> Authentication and identity infrastructure (<a href="https://cloud.google.com/terms/cloud-privacy-notice" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">cloud.google.com/terms/cloud-privacy-notice</a>)</li>
            <li><strong className="text-white">Supabase:</strong> Database and file storage (<a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">supabase.com/privacy</a>)</li>
            <li><strong className="text-white">Stripe:</strong> Payment processing (<a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">stripe.com/privacy</a>)</li>
            <li><strong className="text-white">Resend:</strong> Transactional email delivery (<a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">resend.com/legal/privacy-policy</a>)</li>
            <li><strong className="text-white">OpenTimestamps:</strong> Bitcoin blockchain timestamping protocol (open-source, no data collection)</li>
          </ul>
          <p className="text-gray-300 mb-6">
            These services are GDPR-compliant and do not track users beyond what is necessary for their functionality.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">7. Data Retention</h3>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">Account data:</strong> Retained until you delete your account</li>
            <li><strong className="text-white">Free tier documents (SignaSeal):</strong> Retained for 48 hours after completion, then permanently deleted</li>
            <li><strong className="text-white">Paid tier documents:</strong> Retained until you delete them or your account</li>
            <li><strong className="text-white">Account deletion (Individual tiers):</strong> Data permanently deleted within 30 days</li>
            <li><strong className="text-white">Account deletion (Enterprise tiers):</strong> Data permanently deleted within 90 days</li>
            <li><strong className="text-white">Server logs:</strong> Deleted after 30 days</li>
            <li><strong className="text-white">Backups:</strong> Retained for 90 days for disaster recovery</li>
            <li><strong className="text-white">Blockchain records:</strong> Permanent by design (Bitcoin timestamps cannot be removed)</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">8. Changes to This Policy</h3>
          <p className="text-gray-300 mb-6">
            We may update this policy occasionally. If we make significant changes, we will notify you via email (if you have an account) or a prominent notice on our website.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">9. Contact Us</h3>
          <p className="text-gray-300 mb-4">
            If you have questions about this Privacy Policy:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">Email:</strong>{" "}
              <a href="mailto:support@aramantos.dev" className="text-yellow-400 hover:text-yellow-300">support@aramantos.dev</a>
            </li>
            <li><strong className="text-white">Data Controller:</strong> Aramantos Digital</li>
            <li><strong className="text-white">Location:</strong> Ireland</li>
          </ul>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mt-12">
            <p className="text-lg font-semibold mb-4 text-white">Our Promise:</p>
            <p className="text-gray-300">
              This policy is not legal boilerplate. It is a commitment. Aramantos Digital builds tools that respect your privacy, and this policy reflects that.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
