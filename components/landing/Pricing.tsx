"use client";

import { motion } from "framer-motion";
import GradientButton from "../ui/GradientButton";

const plans = [
  {
    name: "Starter",
    price: "20,000",
    unit: "credits",
    cost: "$" + (20000 * 0.0002).toFixed(2),
    description: "Perfect for getting started with MetaBoost",
    features: [
      "~2,000 images with our API",
      "~400 images with Vision API",
      "No API key needed",
      "Fast Processing",
      "CSV export format",
      "Standard support",
    ],
    gradient: "from-blue-500/20 to-purple-500/20",
    buttonGradient: "from-blue-500 to-purple-500",
    popular: false,
  },
  {
    name: "Pro",
    price: "50,000",
    unit: "credits",
    cost: "$" + (50000 * 0.0002).toFixed(2),
    description: "Best for professional creators",
    features: [
      "~5,000 images with our API",
      "~1,000 images with Vision API",
      "No API key needed",
      "Fast Processing",
      "All export formats",
      "Priority support",
      "Bulk processing",
    ],
    gradient: "from-[#4355ff]/20 to-[#ff3d79]/20",
    buttonGradient: "from-[#4355ff] to-[#ff3d79]",
    popular: true,
  },
  {
    name: "Custom",
    price: "Custom",
    description: "For high-volume creators & teams",
    features: [
      "Custom credit amount",
      "Use your own API key option",
      "~3x more images with own API",
      "Vision API support",
      "All export formats",
      "Priority support",
      "Bulk processing",
    ],
    gradient: "from-purple-500/20 to-pink-500/20",
    buttonGradient: "from-purple-500 to-pink-500",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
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
              y: [0, -50, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-1/4 top-1/4 h-48 w-48 rounded-full bg-purple-500 opacity-30 blur-[60px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.3, 0.2],
              x: [-30, 30, -30],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-[#4355ff] opacity-20 blur-[80px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.3, 0.2],
              y: [30, -30, 30],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/3 h-56 w-56 rounded-full bg-[#ff3d79] opacity-25 blur-[70px]"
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
            Simple, credit-based pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-zinc-400"
          >
            Purchase credits once and use them anytime. No subscriptions, no
            hidden fees.
          </motion.p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-5 left-0 right-0 z-10 mx-auto w-32">
                  <div className="relative flex justify-center">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#4355ff] to-[#ff3d79]" />
                    <div className="relative m-[1px] rounded-full bg-[#030014] px-3 py-1">
                      <span className="text-sm font-medium text-white">
                        Most Popular
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Card */}
              <div
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10 ${
                  plan.popular ? "ring-2 ring-[#4355ff]" : ""
                }`}
              >
                {/* Plan name and price */}
                <h3 className="text-xl font-semibold text-white">
                  {plan.name}
                </h3>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  {plan.unit && (
                    <span className="text-lg text-zinc-400">{plan.unit}</span>
                  )}
                </div>
                {plan.cost && (
                  <div className="mt-1 text-zinc-400">{plan.cost}</div>
                )}
                <p className="mt-4 text-zinc-400">{plan.description}</p>

                {/* Features */}
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <svg
                        className="h-5 w-5 text-[#4355ff]"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="ml-3 text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className="mt-8">
                  <GradientButton
                    size="lg"
                    isLink
                    href="/dashboard/credits"
                    className="w-full"
                  >
                    Get Credits
                  </GradientButton>
                </div>

                {/* Hover gradient effect */}
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${plan.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
