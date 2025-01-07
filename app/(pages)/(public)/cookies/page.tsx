"use client";

import { motion } from "framer-motion";

const CookiesPolicy = () => {
  return (
    <div className="relative min-h-screen bg-[#030014]">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,0,20,0)_0%,rgba(3,0,20,0.7)_50%,rgba(3,0,20,0.9)_100%)]" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
          <div className="absolute inset-0 bg-[linear-gradient(-45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-zinc-400 sm:py-32 lg:px-8">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="prose prose-invert prose-zinc mx-auto max-w-none space-y-8"
        >
          <header className="text-center">
            <h1 className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              Cookie Policy
            </h1>
            <p className="mt-6 text-lg leading-8">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </header>

          <div className="space-y-8">
            <p>
              This Cookie Policy explains how MetaBoost uses cookies and similar
              tracking technologies on our website. By using our service, you
              consent to the use of cookies as described in this policy.
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                What Are Cookies?
              </h2>
              <p className="mt-4">
                Cookies are small text files that are stored on your device when
                you visit our website. They help us:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Remember your preferences and settings</li>
                <li>Understand how you use our service</li>
                <li>Improve your browsing experience</li>
                <li>Provide personalized features</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Types of Cookies We Use
              </h2>
              <div className="mt-4 space-y-6">
                <div>
                  <h3 className="font-medium text-white">Essential Cookies</h3>
                  <p className="mt-2">
                    Required for basic website functionality. These cannot be
                    disabled and include:
                  </p>
                  <ul className="mt-2 list-disc space-y-2 pl-5">
                    <li>Authentication and security</li>
                    <li>Session management</li>
                    <li>Load balancing</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-medium text-white">Functional Cookies</h3>
                  <p className="mt-2">
                    Help us remember your preferences and settings:
                  </p>
                  <ul className="mt-2 list-disc space-y-2 pl-5">
                    <li>Language preferences</li>
                    <li>Theme settings</li>
                    <li>User interface customizations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-medium text-white">Analytics Cookies</h3>
                  <p className="mt-2">
                    Help us understand how visitors use our website:
                  </p>
                  <ul className="mt-2 list-disc space-y-2 pl-5">
                    <li>Pages visited and time spent</li>
                    <li>Feature usage patterns</li>
                    <li>Error tracking</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Third-Party Cookies
              </h2>
              <p className="mt-4">
                Some features use third-party services that may set their own
                cookies:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Payment processing services</li>
                <li>Analytics tools</li>
                <li>Security providers</li>
              </ul>
              <p className="mt-4">
                These third parties have their own privacy and cookie policies
                which we encourage you to review.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Managing Cookies
              </h2>
              <p className="mt-4">
                You can control cookies through your browser settings:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Block all or certain types of cookies</li>
                <li>Clear cookies when closing your browser</li>
                <li>Receive notifications when cookies are set</li>
                <li>Review and delete existing cookies</li>
              </ul>
              <p className="mt-4 text-sm">
                Note: Blocking essential cookies may affect website
                functionality.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Updates to This Policy
              </h2>
              <p className="mt-4">
                We may update this Cookie Policy to reflect changes in our
                practices or for operational, legal, or regulatory reasons. We
                will notify you of any material changes through our website or
                other communication channels.
              </p>
            </div>

            <div className="rounded-lg bg-white/5 p-6 text-center">
              <p className="text-lg font-medium text-white">
                Questions about our cookie policy?
              </p>
              <p className="mt-2">
                Contact us at{" "}
                <a
                  href="mailto:support@metaboost.ai"
                  className="text-[#4355ff] hover:text-[#ff3d79]"
                >
                  support@metaboost.ai
                </a>
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default CookiesPolicy;
