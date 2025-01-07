"use client";

import { motion } from "framer-motion";

const PrivacyPolicy = () => {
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
              Privacy Policy
            </h1>
            <p className="mt-6 text-lg leading-8">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </header>

          <div className="space-y-8">
            <p>
              Welcome to MetaBoost. We respect your privacy and are committed to
              protecting your personal data. This privacy policy explains how we
              collect, use, and safeguard your information when you use our
              service.
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Information We Collect
              </h2>
              <p className="mt-4">
                We collect information that you provide directly to us,
                including:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  Account Information: Name, email address, and profile details
                </li>
                <li>
                  Payment Data: Processed securely through trusted providers
                </li>
                <li>API Keys: When using your own AI services</li>
                <li>Usage Data: Metadata about processed images</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                How We Use Your Data
              </h2>
              <p className="mt-4">We use the collected information for:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Providing and maintaining our service</li>
                <li>Processing payments and managing credits</li>
                <li>Generating metadata using AI services</li>
                <li>Improving and optimizing our services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Data Security
              </h2>
              <p className="mt-4">
                We implement robust security measures to protect your data:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Encryption of sensitive data in transit and at rest</li>
                <li>Secure storage of API keys and credentials</li>
                <li>Regular security audits and updates</li>
                <li>Limited employee access to personal information</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Data Retention
              </h2>
              <p className="mt-4">
                We retain your personal information only for as long as
                necessary to provide you with our services and as required by
                law. Your image metadata is stored securely and can be deleted
                upon request through your account settings.
              </p>
            </div>

            <div className="rounded-lg bg-white/5 p-6 text-center">
              <p className="text-lg font-medium text-white">
                Have questions about our privacy policy?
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

export default PrivacyPolicy;
