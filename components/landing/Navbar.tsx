"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import GradientButton from "../ui/GradientButton";

const navigation = ["Features", "Pricing", "Testimonials", "FAQs"];

const Navbar = ({ session }: { session: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuVars = {
    initial: {
      scaleY: 0,
    },
    animate: {
      scaleY: 1,
      transition: {
        duration: 0.5,
        ease: [0.12, 0, 0.39, 0],
      },
    },
    exit: {
      scaleY: 0,
      transition: {
        delay: 0.5,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const containerVars = {
    initial: {
      transition: {
        staggerChildren: 0.09,
        staggerDirection: -1,
      },
    },
    animate: {
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.09,
        staggerDirection: 1,
      },
    },
  };

  const mobileLinkVars = {
    initial: {
      y: "30vh",
      transition: {
        duration: 0.5,
        ease: [0.37, 0, 0.63, 1],
      },
    },
    animate: {
      y: 0,
      transition: {
        ease: [0, 0.55, 0.45, 1],
        duration: 0.7,
      },
    },
  };

  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-50">
        <div className="relative">
          {/* Blur effect background */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-xl" />

          {/* Navbar content */}
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-xl font-bold text-white">MetaBoost</span>
              </Link>

              {/* Navigation Links - Desktop */}
              <nav className="hidden space-x-8 sm:flex">
                {navigation.map((item) => (
                  <Link
                    key={item}
                    href={`/#${item.toLowerCase()}`}
                    className="group relative text-sm text-zinc-400"
                  >
                    <span className="relative block overflow-hidden py-1">
                      {/* Text that slides up */}
                      <span className="relative block transform transition-transform duration-300 group-hover:-translate-y-full">
                        {item}
                      </span>
                      {/* Clone that slides up from bottom */}
                      <span className="absolute inset-0 block translate-y-full transform text-white transition-transform duration-300 group-hover:translate-y-0">
                        {item}
                      </span>
                    </span>
                  </Link>
                ))}
              </nav>

              {/* Auth Button and Hamburger */}
              <div className="flex items-center space-x-4">
                <GradientButton
                  size="sm"
                  isLink
                  href={session ? "/dashboard" : "/login"}
                >
                  {session ? "Dashboard" : "Login"}
                </GradientButton>

                {/* Hamburger Menu Button */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full sm:hidden"
                  aria-label="Toggle Menu"
                >
                  <div className="absolute flex w-5 flex-col items-end justify-center">
                    <motion.span
                      animate={
                        isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: -4 }
                      }
                      transition={{ duration: 0.3 }}
                      className="absolute h-0.5 w-full bg-white"
                    />
                    <motion.span
                      animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute h-0.5 w-full bg-white"
                    />
                    <motion.span
                      animate={
                        isOpen ? { rotate: -45, y: 6 } : { rotate: 0, y: 4 }
                      }
                      transition={{ duration: 0.3 }}
                      className="absolute h-0.5 w-full bg-white"
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-40 origin-top bg-[#030014]"
          >
            {/* Background Elements */}
            <div className="pointer-events-none absolute inset-0">
              {/* Animated gradient circles */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.2, 0.3],
                    y: [0, -50, 0],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute right-1/4 top-1/4 h-48 w-48 rounded-full bg-[#4355ff] opacity-30 blur-[60px]"
                />
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.3, 0.2],
                    x: [-30, 30, -30],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-[#ff3d79] opacity-20 blur-[80px]"
                />
              </div>

              {/* Radial gradient overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,0,20,0)_0%,rgba(3,0,20,0.8)_50%,rgba(3,0,20,0.95)_100%)]" />

              {/* Diagonal lines pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
                <div className="absolute inset-0 bg-[linear-gradient(-45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
              </div>
            </div>

            {/* Mobile Menu Content */}
            <motion.div
              variants={containerVars}
              initial="initial"
              animate="animate"
              exit="initial"
              className="relative z-50 flex h-full flex-col items-center justify-center space-y-8 p-8"
            >
              {navigation.map((item) => (
                <div key={item} className="overflow-hidden">
                  <motion.div variants={mobileLinkVars}>
                    <Link
                      href={`#${item.toLowerCase()}`}
                      className="text-4xl font-bold text-white transition-colors duration-300 hover:text-[#4355ff]"
                      onClick={() => setIsOpen(false)}
                    >
                      {item}
                    </Link>
                  </motion.div>
                </div>
              ))}
              <div className="overflow-hidden pt-8">
                <motion.div variants={mobileLinkVars}>
                  <GradientButton
                    size="lg"
                    isLink
                    href={session ? "/dashboard" : "/login"}
                    onClick={() => setIsOpen(false)}
                  >
                    {session ? "Dashboard" : "Login"}
                  </GradientButton>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
