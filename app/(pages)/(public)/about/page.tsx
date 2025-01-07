"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Image,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const AboutPage = () => {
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
      <div className="relative">
        {/* Hero Section */}
        <section className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <h1 className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
                Empowering Creators with AI
              </h1>
              <p className="mx-auto max-w-2xl text-lg leading-8 text-zinc-400">
                MetaBoost is revolutionizing image metadata generation through
                advanced AI technology, making content more discoverable and
                valuable.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="relative overflow-hidden px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid gap-12 lg:grid-cols-2 lg:gap-8"
            >
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Our Mission
                </h2>
                <p className="text-lg text-zinc-400">
                  We believe in making AI accessible to everyone. Our platform
                  bridges the gap between advanced AI technology and content
                  creators, enabling them to enhance their work effortlessly.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20">
                    <Target className="h-6 w-6 text-[#4355ff]" />
                  </div>
                  <p className="text-zinc-400">
                    Helping creators reach wider audiences through better
                    content discovery
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#4355ff]/20 to-[#ff3d79]/20 blur-3xl" />
                <div className="relative space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20">
                      <Sparkles className="h-6 w-6 text-[#4355ff]" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      AI-Powered Innovation
                    </h3>
                  </div>
                  <p className="text-zinc-400">
                    Our advanced AI models analyze images deeply, generating
                    rich metadata that makes your content more discoverable and
                    engaging.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-12"
            >
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Why Choose MetaBoost?
                </h2>
                <p className="mt-4 text-lg text-zinc-400">
                  Powerful features designed for modern content creators
                </p>
              </div>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: "Smart Processing",
                    description:
                      "Advanced AI models that understand your images deeply",
                    icon: Image,
                  },
                  {
                    title: "Developer Friendly",
                    description: "Robust API with comprehensive documentation",
                    icon: Code2,
                  },
                  {
                    title: "Community Driven",
                    description: "Built with feedback from creators like you",
                    icon: Users,
                  },
                ].map((feature) => (
                  <motion.div
                    key={feature.title}
                    whileHover={{ scale: 1.02 }}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 transition-colors duration-300 hover:border-white/20 hover:bg-white/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/0 via-[#4355ff]/0 to-[#4355ff]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative space-y-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20">
                        <feature.icon className="h-6 w-6 text-[#4355ff]" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="text-zinc-400">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="relative overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#4355ff]/20 to-[#ff3d79]/20 blur-3xl" />
              <div className="relative space-y-8 rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm sm:p-12">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Ready to Get Started?
                </h2>
                <p className="mx-auto max-w-2xl text-lg text-zinc-400">
                  Join thousands of creators who are already using MetaBoost to
                  enhance their content.
                </p>
                <div>
                  <a
                    href="/dashboard"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#030014] transition-colors hover:bg-zinc-200"
                  >
                    Try MetaBoost Now
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
