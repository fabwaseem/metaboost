"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import GradientButton from "@/components/ui/GradientButton";
import { useRef, useEffect, useState } from "react";

interface Stats {
  activeUsers: number;
  filesProcessed: number;
  supportedPlatforms: number;
}

const CTA = () => {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true });
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/stats");
        const data = await response.json();
        if (data.success) {
          setStats(data.stats);
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M+";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K+";
    }
    return num + "+";
  };

  const statItems = stats
    ? [
        {
          value: formatNumber(stats.activeUsers),
          label: "Active Users",
          gradient: "from-[#4355ff] to-[#ff3d79]",
          delay: 0,
        },
        {
          value: formatNumber(stats.filesProcessed),
          label: "Files Processed",
          gradient: "from-[#ff3d79] to-[#4355ff]",
          delay: 0.1,
        },
        {
          value: stats.supportedPlatforms.toString(),
          label: "Supported Platforms",
          gradient: "from-[#4355ff] to-[#ff3d79]",
          delay: 0.2,
        },
      ]
    : [];

  return (
    <section className="relative overflow-hidden bg-[#030014] py-24 sm:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated gradient circles with enhanced effects */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.2, 0.3],
              y: [0, -50, 0],
              rotate: [0, 45, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-1/4 top-1/4 h-48 w-48 rounded-full bg-[#4355ff] opacity-30 blur-[60px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.3, 0.2],
              x: [-30, 30, -30],
              rotate: [0, -45, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-[#ff3d79] opacity-20 blur-[80px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.3, 0.2],
              y: [30, -30, 30],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/3 h-56 w-56 rounded-full bg-purple-500 opacity-25 blur-[70px]"
          />
        </div>

        {/* Enhanced radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,0,20,0)_0%,rgba(3,0,20,0.8)_50%,rgba(3,0,20,0.95)_100%)]" />

        {/* Animated diagonal lines pattern */}
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-20"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
          <div className="absolute inset-0 bg-[linear-gradient(-45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
        </motion.div>

        {/* Enhanced noise texture */}
        <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay">
          <div className="h-full w-full bg-[url('/noise.png')] bg-repeat" />
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl"
          >
            Transform your{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] bg-clip-text">
                metadata workflow
              </span>
              <motion.span
                className="absolute -bottom-2 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#4355ff] to-[#ff3d79]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-lg leading-8 text-zinc-400"
          >
            Join thousands of content creators who are maximizing their earnings
            with our powerful AI-driven metadata tools. Start with{" "}
            <span className="text-white">20,000 credits</span> today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <GradientButton
              size="lg"
              isLink
              href="/auth/register"
              className="group relative overflow-hidden"
            >
              <span className="relative z-10">Get Started Now</span>
              <motion.div
                className="absolute inset-0 -z-10 bg-gradient-to-r from-[#4355ff] to-[#ff3d79] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                initial={false}
                animate={{ scale: [0.8, 1] }}
                transition={{ duration: 0.3 }}
              />
            </GradientButton>
            <Link
              href="#pricing"
              className="group flex items-center text-sm font-semibold leading-6 text-zinc-300"
            >
              <span className="relative">
                View pricing
                <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
              </span>
              <motion.span
                className="ml-2 inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>
        </div>

        {/* Enhanced Stats */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 sm:max-w-xl sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3"
        >
          {!loading &&
            statItems.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: stat.delay + 0.3,
                  ease: "easeOut",
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-lg"
              >
                <motion.dt
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: stat.delay + 0.4 }}
                  className="text-base leading-7 text-zinc-400"
                >
                  {stat.label}
                </motion.dt>
                <motion.dd
                  initial={{ opacity: 0, y: -10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: stat.delay + 0.5 }}
                  className={`bg-gradient-to-r ${stat.gradient} bg-clip-text text-3xl font-bold tracking-tight text-transparent`}
                >
                  {stat.value}
                </motion.dd>
                {/* Enhanced hover gradient effect */}
                <motion.div
                  initial={false}
                  animate={{ opacity: [0, 0.15, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4355ff]/20 via-transparent to-[#ff3d79]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
