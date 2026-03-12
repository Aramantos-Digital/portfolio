"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Mission() {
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
                <span className="gradient-text">We&apos;re Trying to Change How People Use the Internet</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Whether we succeed is down to more than just us. But we believe the internet needs to change, and we hope you agree.
</p>
            </motion.div>
          </div>
        </section>

        {/* The Problem */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white inline-block">The Problem<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <p className="text-gray-300 mb-6 text-lg">
                The internet lets people hide behind anonymity and produce content that even they themselves don&apos;t believe in. They do it for money, for influence, or for the power that comes from disinformation, regardless of the cost to everyone else.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                This erodes something fundamental. Every piece of bad-faith content adds to the noise, the fear, the cynicism. Over time, it chips away at the moral centre of how we communicate. People stop trusting what they read. They stop trusting each other. The default becomes suspicion.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                AI is accelerating this. Synthetic content is getting closer and closer to being indistinguishable from human-created work, and the cost of producing it is approaching zero. But AI isn&apos;t the root cause. The root cause is that you have no idea if someone believes in and stands by their content, or is just creating it for their own ends.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                It&apos;s easy to feel helpless about this. <span className="font-semibold text-white">But we&apos;re not.</span> We can change how the system works. We can build tools that let people who choose to be accountable be seen, so that everyone else can tell the difference.
              </p>

              <p className="text-gray-300 mb-8 text-lg">
                The current approaches aren&apos;t trying to do that:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-3">Policing</h3>
                  <p className="text-gray-400">
                    Content moderation, fact-checking, platform bans. Reactive, politically charged, and fundamentally unscalable. Someone has to decide what&apos;s true, and that someone always has an agenda.
                  </p>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-3">Indifference</h3>
                  <p className="text-gray-400">
                    &quot;The internet is the internet.&quot; Accept the noise and hope people develop better media literacy. Meanwhile, the noise gets louder and the literacy doesn&apos;t come.
                  </p>
                </div>
              </div>

              <p className="text-gray-300 text-lg">
                Neither approach empowers you. One tries to control speech from the top down. The other tells you to just deal with it. <span className="font-semibold text-white">We think there&apos;s a better option: give people the tools to be accountable on their own terms.</span>
              </p>
            </motion.div>
          </div>
        </section>

        {/* What We Believe */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white inline-block">What We Believe<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <p className="text-gray-300 mb-6 text-lg">
                We don&apos;t claim to have all the answers. But we believe there&apos;s a third option that nobody has really tried: <span className="font-semibold text-white">opt-in accountability.</span>
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                Not forcing anyone to verify themselves. Not censoring content. Instead, building tools that allow people who <span className="font-semibold text-white">want</span> to stand behind what they create to do so with cryptographic proof. The distinction between verified and unverified becomes visible. Trust becomes a signal, not an assumption.
              </p>

              <p className="text-gray-300 mb-8 text-lg">
                The idea is simple: you can post whatever you want. But if you choose to, you can also prove it&apos;s really you, that you stand behind it, and that it hasn&apos;t been altered since you published it. That choice changes everything, because suddenly readers can tell the difference.
              </p>

              <p className="text-gray-300 mb-8 text-lg">
                Our tools don&apos;t create accountability. You do. We just make it provable.
              </p>

              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 my-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">This is NOT:</h3>
                    <ul className="space-y-2 text-gray-400">
                      <li className="flex items-start space-x-2">
                        <span className="w-4 text-center flex-shrink-0" style={{ color: '#f87171' }}>&#x2717;</span>
                        <span><span className="font-semibold text-white">Censorship</span>, you can still say anything</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-4 text-center flex-shrink-0" style={{ color: '#f87171' }}>&#x2717;</span>
                        <span><span className="font-semibold text-white">Surveillance</span>, encrypted by default, privacy preserved</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-4 text-center flex-shrink-0" style={{ color: '#f87171' }}>&#x2717;</span>
                        <span><span className="font-semibold text-white">Gatekeeping</span>, personal accounts stay completely free and anonymous</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">This IS:</h3>
                    <ul className="space-y-2 text-gray-400">
                      <li className="flex items-start space-x-2">
                        <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                        <span><span className="font-semibold text-white">A choice</span>, stand behind what you create, if and when you want to</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                        <span><span className="font-semibold text-white">A signal</span>, readers can see who&apos;s accountable and who isn&apos;t</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-4 text-center flex-shrink-0" style={{ color: '#4ade80' }}>&#x2713;</span>
                        <span><span className="font-semibold text-white">Verifiable</span>, cryptographic proof, not badges you can buy</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* The Honest Truth */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white inline-block">The Honest Truth<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <p className="text-gray-300 mb-6 text-lg">
                We have no idea if this business will be successful. Getting people to change how they use the internet is one of the hardest challenges in technology. We appreciate that.
              </p>

              <p className="text-gray-300 mb-6 text-lg">
                But we believe it <span className="font-semibold text-white">should</span> succeed, because what it&apos;s trying to achieve genuinely needs to happen. The internet should change in the ways we&apos;re proposing. Its resources should benefit the users and readers, not bad-faith creators. Because a creator who isn&apos;t willing to stand behind their work and be held accountable for it is not a creator that can be trusted.
              </p>

              <blockquote className="border-l-4 border-yellow-500 pl-6 py-4 my-8 bg-gray-900/50 rounded-r-xl">
                <p className="text-xl text-white italic">
                  &quot;I might not always be right. I might not always have the facts. But I&apos;m willing to stand up and say: this is what I truly believe, right here, right now. If I&apos;m wrong, I&apos;m wrong. But this is it.&quot;
                </p>
              </blockquote>

              <p className="text-gray-300 mb-6 text-lg">
                That&apos;s the spirit of what we&apos;re building. Not a system that punishes people for being wrong, but one that lets people choose to stand behind what they believe. This isn&apos;t a passport that feels like a leash. It&apos;s a badge you choose to wear.
              </p>

              <p className="text-gray-300 text-lg">
                Forced accountability is surveillance. But when you choose it, you&apos;re choosing integrity. That distinction is the foundation of everything we build.
              </p>

              <p className="text-gray-300 text-lg">
                We have no idea if we&apos;ll succeed. But we truly believe our ecosystem can benefit anyone with a digital footprint. Take a look, try the tools, and see what they can bring to your digital life.
              </p>
            </motion.div>
          </div>
        </section>

        {/* The Spectrum */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white inline-block">The Spectrum<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <p className="text-gray-300 mb-8 text-lg">
                The ecosystem supports a full spectrum of opt-in participation, and the reader always knows which level they&apos;re looking at:
              </p>

              <div className="space-y-4">
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 flex items-start space-x-4">
                  <div className="w-3 h-3 rounded-full bg-gray-500 mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Anonymous</h3>
                    <p className="text-gray-400">No identity. Content is still hashed and timestamped for integrity, but the source is protected. Critical for whistleblowing and sensitive disclosures.</p>
                  </div>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 flex items-start space-x-4">
                  <div className="w-3 h-3 rounded-full bg-teal-300 mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Pseudonymous</h3>
                    <p className="text-gray-400">A handle only. Content is hashed and timestamped. Reputation-based accountability without revealing real identity. Like building a track record under a pen name.</p>
                  </div>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 flex items-start space-x-4">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Verified</h3>
                    <p className="text-gray-400">Real identity. Content is hashed, timestamped, and cryptographically signed. Full non-repudiation. For publishing, professional work, and anyone who wants to stand fully behind what they create.</p>
                  </div>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 flex items-start space-x-4">
                  <div className="w-3 h-3 rounded-full bg-sky-100 mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Institutional</h3>
                    <p className="text-gray-400">Organisation identity. Content carries the full weight of an institution&apos;s endorsement, cryptographically bound. For official statements, press releases, and corporate communications.</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-300 mt-8 text-lg">
                A verified statement carries more weight than an anonymous one, not because the anonymous one is censored, but because the verified one has cryptographic backing. The reader decides what to trust.
              </p>
            </motion.div>
          </div>
        </section>

        {/* What You Trust */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white inline-block">What You Trust, What You Don&apos;t<span className="block h-1 bg-yellow-500 mt-2"></span></span>
              </h2>

              <p className="text-gray-300 mb-8 text-lg">
                We believe in being explicit about this. The value of any trust system depends on understanding exactly where the trust sits:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-yellow-400 mb-4">Trust IS required in:</h3>
                  <ul className="space-y-3 text-gray-400">
                    <li className="flex items-start space-x-2">
                      <span className="text-yellow-500 mt-1 flex-shrink-0">&#x2022;</span>
                      <span>The correctness of <span className="text-white">open-source cryptographic algorithms</span> (SHA-256, Ed25519, Merkle trees). Industry-standard and publicly audited.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-yellow-500 mt-1 flex-shrink-0">&#x2022;</span>
                      <span>The integrity of the <span className="text-white">Bitcoin blockchain</span> for timestamp anchoring.</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-yellow-400 mb-4">Trust is NOT required in:</h3>
                  <ul className="space-y-3 text-gray-400">
                    <li className="flex items-start space-x-2">
                      <span className="text-yellow-500 mt-1 flex-shrink-0">&#x2022;</span>
                      <span><span className="text-white">Aramantos servers.</span> In anonymous mode, the file never leaves the browser. The server only sees the hash.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-yellow-500 mt-1 flex-shrink-0">&#x2022;</span>
                      <span><span className="text-white">Any single provider.</span> Dual anchoring means two independent paths to Bitcoin. If either is compromised, the other still holds.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-yellow-500 mt-1 flex-shrink-0">&#x2022;</span>
                      <span><span className="text-white">Aramantos for verification.</span> TimeAnchor performs client-side verification. The maths is checkable by anyone.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="text-gray-300 mt-8 text-lg font-semibold">
                We build the tools, but the guarantees come from mathematics and the Bitcoin blockchain, not from trusting us.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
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
                  See What We&apos;ve Built So Far
                </h3>
                <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                  The mission is long-term. The tools are available now. ProveChain and TimeAnchor are live and free to use.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link
                    href="/products"
                    className="px-8 py-3 bg-brand-burgundy text-white rounded-lg font-semibold border-2 border-transparent hover:border-white transition-all"
                  >
                    View Our Products
                  </Link>
                  <Link
                    href="/about"
                    className="px-8 py-3 bg-gray-900 text-red-400 rounded-lg font-semibold border border-brand-burgundy hover:bg-red-950/50 transition-all"
                  >
                    About Aramantos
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
