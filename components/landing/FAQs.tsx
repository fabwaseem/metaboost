"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How does MetaBoost's AI tagging work?",
    answer:
      "MetaBoost uses advanced AI algorithms, including Vision API, to analyze your images and generate relevant tags. Our system learns from millions of successful stock photos to suggest metadata that increases visibility and sales potential. You can choose between using our API for faster processing or your own API key for more cost-effective processing.",
  },
  {
    question: "How do credits work?",
    answer:
      "Credits are our payment system - you purchase them once and use them anytime. With our API, each image costs 10 credits for standard processing and 50 credits for Vision API processing. If you use your own API key, the costs are reduced to 3 credits for standard processing and 5 credits for Vision API, allowing you to process approximately 3 times more images.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "MetaBoost supports all major image formats including JPEG, PNG, TIFF, and RAW files. You can export metadata in various formats, with CSV being the standard format for all users. Additional export formats are available in Pro and Custom packages.",
  },
  {
    question: "How accurate is the AI metadata generation?",
    answer:
      "Our AI system maintains high accuracy by using state-of-the-art models including Vision API for enhanced image understanding. The system is optimized for stock photography metadata, ensuring relevant tags that improve your content's visibility and sales potential.",
  },
  {
    question: "Can I customize the generated metadata?",
    answer:
      "Yes! While our AI provides optimized suggestions, you maintain full control. You can edit, add, or remove any tags before finalizing. The system works with both our API and your own API key, giving you flexibility in how you process your images.",
  },
  {
    question:
      "What's the difference between standard and Vision API processing?",
    answer:
      "Standard processing uses base AI models for metadata generation, while Vision API processing utilizes advanced computer vision capabilities for more detailed and accurate analysis. Vision API costs more credits but provides enhanced recognition of objects, scenes, and contexts in your images.",
  },
  {
    question: "Can I process multiple images at once?",
    answer:
      "Yes! Our bulk processing feature allows you to handle multiple images simultaneously. The number of images you can process depends on your available credits. For example, with 20,000 credits, you can process around 2,000 images with standard processing or 400 images with Vision API.",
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
            Learn more about our credit-based system and how MetaBoost can
            enhance your content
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
