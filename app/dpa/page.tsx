"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function DPA() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen watermark-bg bg-gray-900 relative pt-24">
        <div className="fixed inset-0 bg-gradient-to-br from-yellow-600/10 via-gray-900 to-red-900/15 pointer-events-none z-[-1]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white">Data Processing Agreement</h1>

          <p className="text-sm text-gray-400 mb-8">Last Updated: February 21, 2026</p>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">The Short Version</h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start space-x-2">
                <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                <span>This agreement governs how Aramantos Digital processes data on your behalf</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                <span>Your data is processed only as needed to provide the services you use</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                <span>All sub-processors are listed below with links to their privacy policies</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                <span>Data breaches are reported within 72 hours</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                <span>Your data is returned or deleted when the relationship ends</span>
              </li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-white">The Long Version</h2>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">1. Definitions</h3>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">&quot;Processor&quot;</strong> refers to Aramantos Digital, which processes personal data on behalf of the Controller.</li>
            <li><strong className="text-white">&quot;Controller&quot;</strong> refers to you (the customer), who determines the purposes and means of processing personal data.</li>
            <li><strong className="text-white">&quot;Data Subjects&quot;</strong> refers to the individuals whose personal data is processed (e.g., your users, employees, signatories, or collaborators).</li>
            <li><strong className="text-white">&quot;Sub-processor&quot;</strong> refers to a third-party service engaged by the Processor to assist in processing personal data.</li>
            <li><strong className="text-white">&quot;Personal Data&quot;</strong> has the meaning given in Article 4(1) of the GDPR.</li>
            <li><strong className="text-white">&quot;Services&quot;</strong> refers to any Aramantos Digital product used by the Controller, including ProveChain, SignaSeal, TimeAnchor, Vigilo Verify, and future products.</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">2. Scope and Purpose</h3>
          <p className="text-gray-300 mb-4">
            This Data Processing Agreement (&quot;DPA&quot;) applies when Aramantos Digital processes personal data on behalf of a customer in the course of providing the Services. It supplements the{" "}
            <a href="/terms" className="text-yellow-400 hover:text-yellow-300">Terms of Service</a> and{" "}
            <a href="/privacy" className="text-yellow-400 hover:text-yellow-300">Privacy Policy</a>.
          </p>
          <p className="text-gray-300 mb-6">
            Aramantos Digital processes personal data solely to provide, maintain, and improve the Services as described in the Terms of Service. Data is not processed for any other purpose unless explicitly instructed by the Controller.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">3. Types of Personal Data Processed</h3>
          <p className="text-gray-300 mb-4">
            Depending on which Services the Controller uses, the following categories of personal data may be processed:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">Account data:</strong> Email address, display name, profile image (from OAuth provider)</li>
            <li><strong className="text-white">Identity data:</strong> Legal name, title, mailing address, contact email (SignaSeal)</li>
            <li><strong className="text-white">Document data:</strong> Agreement text, custom templates, placeholder values (SignaSeal)</li>
            <li><strong className="text-white">Signature data:</strong> Typed or drawn signatures, signing timestamps (SignaSeal)</li>
            <li><strong className="text-white">Verification data:</strong> SHA-256 file hashes, proof metadata, blockchain timestamps (ProveChain, SignaSeal, Vigilo Verify)</li>
            <li><strong className="text-white">Audit data:</strong> IP addresses, user agent strings, action timestamps, share tokens</li>
            <li><strong className="text-white">Payment data:</strong> Processed by Stripe, Aramantos Digital does not store card details</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">4. Categories of Data Subjects</h3>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>The Controller&apos;s employees and team members</li>
            <li>The Controller&apos;s clients and business partners</li>
            <li>Signatories and counterparties to agreements (SignaSeal)</li>
            <li>Any individual whose data the Controller submits to the Services</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">5. Processor Obligations</h3>
          <p className="text-gray-300 mb-4">
            Aramantos Digital will:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>Process personal data only on documented instructions from the Controller, unless required by law</li>
            <li>Ensure that personnel authorised to process personal data are bound by confidentiality obligations</li>
            <li>Implement appropriate technical and organisational measures to ensure the security of processing (see Section 8)</li>
            <li>Not engage another processor without prior written authorisation from the Controller (see Section 7 for current sub-processors)</li>
            <li>Assist the Controller in responding to data subject requests (access, rectification, erasure, portability)</li>
            <li>Assist the Controller in ensuring compliance with obligations regarding data breach notification, impact assessments, and prior consultation</li>
            <li>At the Controller&apos;s choice, delete or return all personal data after the end of the provision of Services (see Section 10)</li>
            <li>Make available to the Controller all information necessary to demonstrate compliance with this DPA</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">6. Data Breach Notification</h3>
          <p className="text-gray-300 mb-4">
            In the event of a personal data breach, Aramantos Digital will:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>Notify the Controller without undue delay, and in any case within 72 hours of becoming aware of the breach</li>
            <li>Provide the nature of the breach, categories and approximate number of data subjects affected, likely consequences, and measures taken or proposed to address the breach</li>
            <li>Cooperate with the Controller in investigating and mitigating the breach</li>
            <li>Document all breaches, including facts, effects, and remedial action taken</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">7. Sub-processors</h3>
          <p className="text-gray-300 mb-4">
            Aramantos Digital uses the following sub-processors to provide the Services. Each sub-processor has been assessed for GDPR compliance:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li><strong className="text-white">Cloudflare</strong> (USA, EU data processing) — DNS management and email routing (<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Privacy Policy</a>)</li>
            <li><strong className="text-white">Vercel</strong> (USA, EU data processing) — Application hosting and CDN (<a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Privacy Policy</a>)</li>
            <li><strong className="text-white">Google Cloud Platform</strong> (USA, EU data processing) — Authentication and identity infrastructure (<a href="https://cloud.google.com/terms/cloud-privacy-notice" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Privacy Notice</a>)</li>
            <li><strong className="text-white">Supabase</strong> (USA, EU data processing) — Database and file storage (<a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Privacy Policy</a>)</li>
            <li><strong className="text-white">Stripe</strong> (USA, EU data processing) — Payment processing (<a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Privacy Policy</a>)</li>
            <li><strong className="text-white">Resend</strong> (USA, EU data processing) — Transactional email delivery (<a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Privacy Policy</a>)</li>
            <li><strong className="text-white">OpenTimestamps</strong> (Decentralised) — Bitcoin blockchain timestamping protocol. Open-source, no personal data transmitted, only cryptographic hashes</li>
          </ul>
          <p className="text-gray-300 mb-6">
            Aramantos Digital will notify the Controller at least 30 days before adding or replacing a sub-processor, giving the Controller the opportunity to object. If the Controller objects on reasonable grounds, both parties will work in good faith to resolve the issue. If no resolution is reached, the Controller may terminate the affected Services.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">8. Technical and Organisational Measures</h3>
          <p className="text-gray-300 mb-4">
            Aramantos Digital implements the following measures to protect personal data:
          </p>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">Encryption</h4>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>All data in transit is encrypted via HTTPS/TLS</li>
            <li>Database storage is encrypted at rest (AES-256)</li>
            <li>Payment data is handled entirely by Stripe (PCI DSS compliant)</li>
          </ul>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">Access Control</h4>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>Authentication via OAuth providers (GitHub, Google)</li>
            <li>Row-level security policies on database tables</li>
            <li>API key authentication for internal service-to-service communication</li>
            <li>Unique share tokens with automatic expiration for document access (SignaSeal)</li>
          </ul>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">Integrity</h4>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>SHA-256 cryptographic hashing for file and document integrity</li>
            <li>Bitcoin blockchain anchoring via OpenTimestamps for tamper-evident timestamps</li>
            <li>Hash-chained audit trails for verification history</li>
          </ul>

          <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">Infrastructure</h4>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li>Hosted on Vercel (edge network) and Google Cloud Run (containerised services)</li>
            <li>Supabase database hosted in EU region</li>
            <li>Cloudflare DNS with DDoS protection</li>
            <li>Essential cookies only, no third-party tracking</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">9. International Data Transfers</h3>
          <p className="text-gray-300 mb-4">
            Some sub-processors are based in the United States. Data transfers to these providers are governed by:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li>The EU-US Data Privacy Framework (where the provider is certified)</li>
            <li>Standard Contractual Clauses (SCCs) as adopted by the European Commission</li>
            <li>Each provider&apos;s own GDPR compliance mechanisms (linked in Section 7)</li>
          </ul>
          <p className="text-gray-300 mb-6">
            Blockchain data (cryptographic hashes only, containing no personal data) is written to the Bitcoin network, which is decentralised and global by design.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">10. Data Retention and Deletion</h3>
          <p className="text-gray-300 mb-4">
            Upon termination of the Services or at the Controller&apos;s request:
          </p>
          <ul className="space-y-2 text-gray-300 mb-4 list-disc">
            <li><strong className="text-white">Free tier:</strong> Documents and associated data are retained for 48 hours after completion, then permanently deleted</li>
            <li><strong className="text-white">Individual tiers:</strong> All data permanently deleted within 30 days of account deletion</li>
            <li><strong className="text-white">Enterprise tiers:</strong> All data permanently deleted within 90 days of account deletion (extended window for compliance and data export)</li>
            <li><strong className="text-white">Server logs:</strong> Deleted after 30 days</li>
            <li><strong className="text-white">Backups:</strong> Purged within 90 days of account deletion</li>
          </ul>
          <p className="text-gray-300 mb-6">
            <strong className="text-white">Blockchain records:</strong> Cryptographic hashes anchored to the Bitcoin blockchain are permanent by design and cannot be deleted. These hashes contain no personal data and cannot be used to reconstruct the original content.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">11. Audit Rights</h3>
          <p className="text-gray-300 mb-6">
            The Controller may request information from Aramantos Digital to verify compliance with this DPA. Aramantos Digital will provide reasonable cooperation, including access to relevant documentation and, where necessary, facilitate audits or inspections. Audit requests should be made in writing with reasonable notice to{" "}
            <a href="mailto:support@aramantos.dev" className="text-yellow-400 hover:text-yellow-300">support@aramantos.dev</a>.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">12. Governing Law</h3>
          <p className="text-gray-300 mb-6">
            This DPA is governed by the laws of Ireland and the European Union, including the General Data Protection Regulation (EU 2016/679). Disputes will be resolved in Irish courts.
          </p>

          <h3 className="text-2xl font-semibold mt-8 mb-4 text-white">13. Contact</h3>
          <p className="text-gray-300 mb-4">
            For questions about this DPA or to exercise data protection rights:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6 list-disc">
            <li><strong className="text-white">Email:</strong>{" "}
              <a href="mailto:support@aramantos.dev" className="text-yellow-400 hover:text-yellow-300">support@aramantos.dev</a>
            </li>
            <li><strong className="text-white">Data Processor:</strong> Aramantos Digital</li>
            <li><strong className="text-white">Location:</strong> Ireland</li>
          </ul>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mt-12">
            <p className="text-lg font-semibold mb-4 text-white">Our Commitment:</p>
            <p className="text-gray-300">
              This DPA reflects how Aramantos Digital actually handles data, not how a legal template says we should. The sub-processor list is complete and current, the security measures are real, and the retention periods match what the systems enforce.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
