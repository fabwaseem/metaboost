"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How does MetaBoost's AI tagging work?",
    answer:
      "MetaBoost uses advanced AI algorithms to analyze your images and generate relevant tags. Our system learns from millions of successful stock photos to suggest metadata that increases visibility and sales potential. It considers visual elements, market trends, and buyer behavior to optimize your content's discoverability.",
  },
  {
    question: "Can I process multiple images at once?",
    answer:
      "Yes! Our batch processing feature allows you to handle multiple images simultaneously. Pro users can process up to 1000 images per month, while Enterprise users get unlimited processing. The system maintains consistent quality across all images while saving you hours of manual work.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "MetaBoost supports all major image formats including JPEG, PNG, TIFF, and RAW files. Pro and Enterprise plans also support additional formats and allow you to export metadata in various formats compatible with major stock photo platforms.",
  },
  {
    question: "How accurate is the AI metadata generation?",
    answer:
      "Our AI system maintains a 95%+ accuracy rate for metadata generation. It's continuously trained on successful stock photos and market data to ensure high-quality, relevant tags that improve your content's visibility and sales potential.",
  },
  {
    question: "Can I customize the generated metadata?",
    answer:
      "Absolutely! While our AI provides optimized suggestions, you maintain full control. You can edit, add, or remove any tags, and create custom templates for consistent branding across your portfolio. Pro and Enterprise users can also save custom presets for different types of content.",
  },
  {
    question: "Is there a limit to how many images I can process?",
    answer:
      "Free accounts can process up to 50 images per month. Pro accounts get 1000 images per month, and Enterprise accounts have unlimited processing. All plans include our full AI capabilities, with higher tiers offering additional features and priority processing.",
  },
];

const FAQs = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section
      id="faqs"
      className="relative overflow-hidden bg-[#030014] py-24 sm:py-32"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated gradient circles */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.2, 0.3],
              x: [0, 50, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-purple-500 opacity-20 blur-[100px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.3, 0.2],
              x: [-30, 30, -30],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-24 bottom-1/4 h-72 w-72 rounded-full bg-[#4355ff] opacity-20 blur-[100px]"
          />
        </div>

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,0,20,0)_0%,rgba(3,0,20,0.7)_50%,rgba(3,0,20,0.9)_100%)]" />

        {/* Diagonal lines pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
          <div className="absolute inset-0 bg-[linear-gradient(-45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
        </div>

        {/* Noise texture */}
        <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-soft-light">
          <div className="h-full w-full bg-[url('/noise.png')] bg-repeat" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl"
          >
            Frequently asked questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-zinc-400"
          >
            Find answers to common questions about MetaBoost and how it can help
            optimize your content
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-3xl"
        >
          <div className="divide-y divide-white/10">
            {faqs.map((faq, index) => (
              <div key={index} className="py-6">
                <button
                  onClick={() =>
                    setExpandedIndex(expandedIndex === index ? null : index)
                  }
                  className="group flex w-full items-start justify-between text-left"
                >
                  <span className="text-lg font-semibold leading-7 text-white">
                    {faq.question}
                  </span>
                  <span className="ml-6 flex h-7 items-center">
                    <svg
                      className={`h-6 w-6 transform text-zinc-400 transition-transform duration-200 ${
                        expandedIndex === index ? "rotate-45" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  </span>
                </button>
                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-zinc-400">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQs;
