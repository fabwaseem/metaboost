"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

const testimonials = [
  {
    content:
      "MetaBoost has revolutionized my workflow. The AI-powered tagging saves me hours of work and has significantly improved my content's visibility.",
    author: "Sarah Johnson",
    role: "Professional Photographer",
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    content:
      "The batch processing feature is a game-changer. I can now process hundreds of images with accurate metadata in minutes instead of hours.",
    author: "Michael Chen",
    role: "Stock Content Creator",
    image: "https://i.pravatar.cc/100?img=2",
  },
  {
    content:
      "Since using MetaBoost, my stock photo sales have increased by 40%. The AI suggestions are spot-on and help my content reach the right audience.",
    author: "Emma Rodriguez",
    role: "Digital Artist",
    image: "https://i.pravatar.cc/100?img=3",
  },
  {
    content:
      "The platform's intuitive interface and powerful features make metadata management a breeze. Best investment for my content business.",
    author: "David Kim",
    role: "Content Creator",
    image: "https://i.pravatar.cc/100?img=4",
  },
  {
    content:
      "MetaBoost's market trend analysis helps me optimize my tags for better visibility. My content now ranks higher in search results.",
    author: "Lisa Thompson",
    role: "Stock Photographer",
    image: "https://i.pravatar.cc/100?img=5",
  },
];

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [Autoplay({ delay: 5000, stopOnInteraction: false })],
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section
      id="testimonials"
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
            className="absolute right-1/3 top-1/4 h-48 w-48 rounded-full bg-purple-500 opacity-30 blur-[60px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.3, 0.2],
              y: [-30, 30, -30],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-[#4355ff] opacity-20 blur-[80px]"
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
            Loved by content creators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-zinc-400"
          >
            See what our users have to say about their experience with MetaBoost
          </motion.p>
        </div>

        <div className="relative mx-auto mt-16">
          {/* Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="relative min-w-0 flex-[0_0_100%] px-4 sm:px-6 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10"
                  >
                    {/* Quote icon */}
                    <svg
                      className="h-10 w-10 text-[#4355ff]"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                      />
                    </svg>

                    {/* Testimonial content */}
                    <p className="mt-6 text-lg leading-8 text-zinc-300">
                      {testimonial.content}
                    </p>

                    {/* Author info */}
                    <div className="mt-6 flex items-center gap-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {testimonial.author}
                        </h3>
                        <p className="text-sm text-zinc-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    {/* Hover gradient effect */}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4355ff]/20 to-[#ff3d79]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={scrollPrev}
              className="rounded-full border border-white/10 bg-white/5 p-3 text-white/80 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10"
              aria-label="Previous slide"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              onClick={scrollNext}
              className="rounded-full border border-white/10 bg-white/5 p-3 text-white/80 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10"
              aria-label="Next slide"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
