"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen watermark-bg bg-gray-900 relative pt-24">
        <div className="fixed inset-0 bg-gradient-to-br from-yellow-600/10 via-gray-900 to-red-900/15 pointer-events-none z-[-1]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white">Terms of Service</h1>

          <p className="text-sm text-gray-400 mb-8">Last Updated: February 21, 2026</p>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">The Short Version</h2>
            <ul className="space-y-2 text-gray-300">
              <li>&#x2713; Free tiers are free forever (no bait-and-switch)</li>
              <li>&#x2713; Pro tiers are monthly subscriptions (cancel anytime, no penalties)</li>
              <li>&#x2713; Don&apos;t use our tools for illegal purposes</li>
              <li>&#x2713; We are not liable if you misuse the tools</li>
              <li>&#x2713; If we shut down, you get 90 days notice and your data</li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-white">The Long Version</h2>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">1. Acceptance of Terms</h3>
          <p className="text-gray-300 mb-6">
            By accessing or using Aramantos Digital services (including ProveChain, TimeAnchor, SignaSeal, Vigilo Verify, and future products), you agree to be bound by these Terms of Service. If you do not agree, do not use our services.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">2. Description of Services</h3>
          <p className="text-gray-300 mb-4">
            Aramantos Digital provides verification and accountability tools:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li><strong className="text-white">ProveChain:</strong> Cryptographic file timestamping and integrity verification using SHA-256 hashing and Bitcoin blockchain anchoring via OpenTimestamps</li>
            <li><strong className="text-white">TimeAnchor:</strong> Independent, client-side proof verification tool. Free, no account required</li>
            <li><strong className="text-white">SignaSeal:</strong> Digital signature platform with tamper-proof signing records and verifiable proof of who signed what, and when</li>
            <li><strong className="text-white">Vigilo Verify:</strong> Continuous file integrity monitoring with hash-chained audit trails</li>
            <li><strong className="text-white">Future products:</strong> As announced on our website</li>
          </ul>
          <p className="text-gray-300 mb-6">
            Aramantos Digital provides the technology platform and tools. The outcomes of using these tools, including the legal validity of documents, the accuracy of your content, and compliance with your local laws, are your responsibility.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">3. Free vs Paid Tiers</h3>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">Free Tiers</h4>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>Free tiers are genuinely free, forever</li>
            <li>We will not remove features from free tiers (no bait-and-switch)</li>
            <li>Free tier limits (e.g., number of verifications) are clearly stated</li>
            <li>We may add new free features but will not remove existing ones</li>
          </ul>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">Paid Tiers</h4>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>Monthly subscriptions, billed automatically</li>
            <li>Cancel anytime, no penalties or fees</li>
            <li>Refunds: Pro-rated if service is unavailable for 48+ hours</li>
            <li>Price changes: 30 days notice before any increase</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">4. Acceptable Use</h3>
          <p className="text-gray-300 mb-4">
            You agree NOT to use our services to:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>Violate laws or regulations</li>
            <li>Infringe on intellectual property rights</li>
            <li>Distribute malware, viruses, or harmful code</li>
            <li>Harass, abuse, or harm others</li>
            <li>Attempt to breach our security or infrastructure</li>
            <li>Use automated tools to scrape or abuse our services</li>
          </ul>
          <p className="text-gray-300 mb-6">
            Violation may result in account suspension or termination.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">5. User Content</h3>
          <p className="text-gray-300 mb-4">
            You retain ownership of any content you submit (files, documents, signatures, etc.).
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">ProveChain:</strong> File hashes may be publicly visible for verification purposes. Files themselves never leave your browser.</li>
            <li><strong className="text-white">TimeAnchor:</strong> No content is stored or transmitted. Verification is entirely client-side.</li>
            <li><strong className="text-white">SignaSeal:</strong> Signed documents are stored securely on our platform to support the signing workflow, sharing, and verification. SignaSeal provides the tools and platform for creating agreements, the legal standing of any contract depends on its content, which you control.</li>
            <li>We do not claim ownership of your content</li>
            <li>You are responsible for ensuring you have the right to submit content</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">6. Intellectual Property</h3>
          <p className="text-gray-300 mb-4">
            Our services, including website design and code, logos, branding, trademarks, and documentation, are owned by Aramantos Digital and protected by intellectual property laws.
          </p>
          <p className="text-gray-300 mb-6">
            <strong className="text-white">Open Source:</strong> Some components (e.g., ProveChain CLI) are open source under MIT license. See individual repositories for details.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">7. Limitation of Liability</h3>
          <p className="text-gray-300 mb-4">
            <strong className="text-white">Important:</strong> Aramantos Digital provides verification and accountability tools. You are responsible for how you use them, including the accuracy of your content and compliance with your local laws.
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>We are not liable for data loss, business interruption, or indirect damages</li>
            <li>Maximum liability is limited to the amount you paid in the last 12 months</li>
            <li>For free tier users, liability is limited to &#x20AC;100</li>
          </ul>
          <p className="text-gray-300 mb-6">
            <strong className="text-white">Best effort:</strong> We will do our best to keep services running, but we cannot guarantee 100% uptime.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">8. Service Availability</h3>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>We aim for 99.9% uptime but do not guarantee it</li>
            <li>Scheduled maintenance will be announced 24 hours in advance</li>
            <li>Emergency maintenance may happen without notice</li>
            <li>If service is unavailable for 48+ hours, paid users get a pro-rated refund</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">9. Force Majeure</h3>
          <p className="text-gray-300 mb-6">
            Aramantos Digital is not liable for service interruptions caused by circumstances beyond reasonable control, including but not limited to: widespread telecommunications or infrastructure failures, cyber-attacks or distributed denial-of-service attacks (where reasonable preventive measures were taken), sudden changes in law or regulation that affect service delivery, natural disasters, or failures of third-party services on which the platform depends (such as blockchain networks, cloud infrastructure providers, or payment processors).
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">10. Account Termination</h3>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">By You</h4>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>Delete your account anytime from account settings</li>
            <li>Free tier: Documents retained for 48 hours after completion, then permanently deleted</li>
            <li>Individual tiers: Data permanently deleted within 30 days of account deletion</li>
            <li>Enterprise tiers: Data permanently deleted within 90 days of account deletion</li>
            <li>Paid subscriptions: Cancel anytime, no refunds for partial months</li>
          </ul>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">By Us</h4>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>We may terminate accounts that violate these terms</li>
            <li>We will provide 14 days notice (unless illegal activity is involved)</li>
            <li>You will have 7 days to export your data before deletion</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">11. Service Shutdown</h3>
          <p className="text-gray-300 mb-4">
            If Aramantos Digital decides to shut down:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>90 days notice will be given</li>
            <li>All paid users will receive pro-rated refunds</li>
            <li>You will have 90 days to export your data</li>
            <li>Tools will be provided to help you migrate to alternatives</li>
          </ul>
          <p className="text-gray-300 mb-6">
            <strong className="text-white">Open source commitment:</strong> ProveChain CLI will remain open source, even if the business shuts down.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">12. Changes to Terms</h3>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>We may update these terms occasionally</li>
            <li>Significant changes: 30 days notice via email</li>
            <li>Minor changes: Posted on website with updated date</li>
            <li>Continued use after changes constitutes acceptance</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">13. Governing Law</h3>
          <p className="text-gray-300 mb-6">
            These terms are governed by the laws of Ireland. Disputes will be resolved in Irish courts.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">14. Contact</h3>
          <p className="text-gray-300 mb-4">
            Questions about these terms?
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">Email:</strong>{" "}
              <a href="mailto:support@aramantos.dev" className="text-yellow-400 hover:text-yellow-300">support@aramantos.dev</a>
            </li>
            <li><strong className="text-white">Legal Entity:</strong> Aramantos Digital</li>
            <li><strong className="text-white">Location:</strong> Ireland</li>
          </ul>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mt-12">
            <p className="text-lg font-semibold mb-4 text-white">Our Philosophy:</p>
            <p className="text-gray-300">
              These terms are written to be fair and readable, not to trick you with legal loopholes. If something is not clear, ask us.
            </p>
            <p className="text-gray-300 mt-4">
              Aramantos Digital builds tools that respect your autonomy. These terms reflect that commitment.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
