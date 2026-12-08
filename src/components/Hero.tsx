
"use client";

// components/Hero.tsx

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Playfair_Display } from "next/font/google";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import ScrollToWork from "./ScrollToWork";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const headlineLines = [
  ["Interiors", "that", "feel", "like", "they"],
  ["belong", "to", "you."],
];

export default function Hero () {
  const shouldReduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  const contentVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease,
      },
    },
  };

  // Individual word reveal
  const headingVariants: Variants = {
    hidden: {
      opacity: 1,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.075,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 22,
      filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease,
      },
    },
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate h-svh min-h-170 overflow-hidden bg-neutral-900"
      id="home"
    >
      {/* Background photography */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        initial={{
          opacity: 0,
          scale: shouldReduceMotion ? 1 : 1.025,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.5,
          ease,
        }}
      >
        <Image
          src="/images/hero.avif"
          alt="Contemporary residential interior"
          fill
          priority
          sizes="100vw"
          className="
            hero-image
            object-cover
            object-[58%_center]
            max-[567px]:object-[55%_75%]
            md:object-center
          "
        />
      </motion.div>

      {/* Image treatment */}
      <div className="absolute inset-0 bg-black/[0.14]" />

      <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/25 to-transparent" />

      {/* Mobile readability */}
      <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-black/10 md:hidden" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex h-full max-w-360 items-center px-6 sm:px-10 lg:px-16 xl:px-20">
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          className="max-w-205 text-white"
        >
          {/* Word-by-word headline */}
          <motion.h1
            id="hero-heading"
            variants={headingVariants}
            className="font-sans text-[clamp(3rem,4.6vw,4.7rem)] font-medium leading-[1.02] tracking-tighter"
          >
            {/* Accessible complete heading */}
            <span className="sr-only">
              Interiors that feel like they belong to you.
            </span>

            {/* Animated visual heading */}
            <span aria-hidden="true" className="block">
              {headlineLines.map((line, lineIndex) => (
                <span key={lineIndex} className="block">
                  {line.map((word, wordIndex) => (
                    <motion.span
                      key={word}
                      variants={wordVariants}
                      className={`inline-block ${
                        lineIndex === 1
                          ? `font-normal italic tracking-tight ${playfair.className}`
                          : ""
                      }`}
                    >
                      {word}
                      {wordIndex !== line.length - 1 && "\u00A0"}
                    </motion.span>
                  ))}
                </span>
              ))}
            </span>
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-127.5 text-[15px] leading-7 text-white/85 sm:text-[17px]"
          >
            Thoughtfully designed homes across Hyderabad for people who care
            about how their space looks, feels, and works.
          </motion.p>

          {/* Calls to action */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="https://wa.me/917795116095?text=Hi! I'd like to know more about Aarva Interiors"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-medium text-neutral-900 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-100 hover:shadow-xl"
            >
              Discuss Your Project

              <ArrowRight
                size={16}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <ScrollToWork />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
