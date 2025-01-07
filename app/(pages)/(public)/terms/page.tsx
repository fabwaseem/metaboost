"use client";

import { motion } from "framer-motion";

const TermsOfService = () => {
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
              Terms of Service
            </h1>
            <p className="mt-6 text-lg leading-8">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </header>

          <div className="space-y-8">
            <p>
              Welcome to MetaBoost. By accessing or using our service, you agree
              to be bound by these Terms of Service. Please read these terms
              carefully before using MetaBoost.
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Account Terms
              </h2>
              <p className="mt-4">To use our services, you must:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Be at least 18 years old</li>
                <li>Provide accurate and complete registration information</li>
                <li>
                  Be responsible for maintaining the security of your account
                </li>
                <li>Notify us immediately of any unauthorized access or use</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Payment Terms
              </h2>
              <p className="mt-4">
                Our service operates on a credit-based system:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Credits must be purchased before using the service</li>
                <li>Credits are non-refundable once used</li>
                <li>Unused credits remain valid for 12 months from purchase</li>
                <li>Pricing is subject to change with notice</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">API Usage</h2>
              <p className="mt-4">When using our API services:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Do not exceed rate limits or abuse the service</li>
                <li>Keep your API keys secure and confidential</li>
                <li>Use the API in compliance with our documentation</li>
                <li>We reserve the right to suspend service for violations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Content Rights
              </h2>
              <p className="mt-4">
                You retain all rights to your content. By using our service:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  You grant us license to process your images for metadata
                  generation
                </li>
                <li>
                  You confirm you have rights to use the content you upload
                </li>
                <li>We do not claim ownership of your content</li>
                <li>We may use anonymized data for service improvement</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Service Limitations
              </h2>
              <p className="mt-4">
                We strive to maintain high availability but:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  Services are provided &quot;as is&quot; without warranties
                </li>
                <li>We may modify or discontinue features with notice</li>
                <li>We are not liable for any indirect damages</li>
                <li>
                  Uptime and performance are subject to reasonable variation
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">Termination</h2>
              <p className="mt-4">
                We may suspend or terminate accounts that violate these terms.
                Upon termination:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Unused credits may be refunded at our discretion</li>
                <li>You lose access to all services and features</li>
                <li>You can request export of your data within 30 days</li>
                <li>
                  Some terms survive termination (e.g., payment obligations)
                </li>
              </ul>
            </div>

            <div className="rounded-lg bg-white/5 p-6 text-center">
              <p className="text-lg font-medium text-white">
                Questions about our terms?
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

export default TermsOfService;
