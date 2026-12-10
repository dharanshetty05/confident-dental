
"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { layout } from "@/design/layout";
import { typography } from "@/design/typography";
import { cn } from "@/lib/utils";

const headlineLines = [
  ["A healthier smile"],
  ["begins with the right care."],
];

export function Hero() {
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
      y: shouldReduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  const headingVariants: Variants = {
    hidden: { opacity: 1 },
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
      y: shouldReduceMotion ? 0 : 24,
      filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className={cn(
  "relative isolate flex w-full items-center overflow-hidden",
  "min-h-screen min-h-[100svh]",
  "bg-[#F4F8FC]"
)}
    >
      {/* Background photography */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        initial={{
          opacity: 0,
          scale: shouldReduceMotion ? 1 : 1.025,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.4,
          ease,
        }}
      >
        <Image
          src="/images/confident-hero.png"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          draggable={false}
          className={cn(
            "object-cover",
            "object-[68%_center]"
          )}
        />
      </motion.div>

      {/* Desktop readability gradient */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-[1]",
          "hidden w-[76%] md:block lg:w-[70%]",
          "bg-linear-to-r",
          "from-[#F4F8FC]/95",
          "via-[#F4F8FC]/90",
          "via-50% to-transparent"
        )}
      />

      {/* Mobile readability overlay */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-[1] md:hidden",
          "bg-linear-to-b",
          "from-[#F4F8FC]/95",
          "via-[#F4F8FC]/85",
          "to-[#F4F8FC]/35"
        )}
      />

      {/* Main content */}
      <div
        className={cn(
          layout.container,
          "relative z-10 w-full",
          "flex items-center",
          "py-12 sm:py-14",
          "md:py-12 lg:py-10"
        )}
      >
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          className={cn(
            "w-full max-w-[700px]",
            "text-center md:text-left"
          )}
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className={cn(
              "mb-5 flex items-center justify-center gap-3",
              "md:justify-start",
              "text-[10px] sm:text-[11px]",
              "font-semibold uppercase tracking-[0.13em]",
              "text-[#2864C8]"
            )}
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-7 shrink-0 rounded-full bg-[#2864C8]"
            />

            MULTISPECIALITY DENTAL CARE IN BENGALURU
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            variants={headingVariants}
            className={cn(
              typography.h2,
              "mx-auto md:mx-0",
              "max-w-[700px]",
              "!text-[clamp(2.4rem,7vw,3.5rem)]",
              "md:!text-[clamp(3.3rem,4.5vw,4.6rem)]",
              "!text-[#172B46]",
              "leading-[1.13] md:leading-[1.08]",
              "tracking-[-0.045em]",
              "text-balance"
            )}
          >
            <span className="sr-only">
              A healthier smile begins with the right care.
            </span>

            <span aria-hidden="true" className="block">
              {headlineLines.map((line, lineIndex) => (
                <span key={lineIndex} className="block">
                  {line.map((word, wordIndex) => (
                    <motion.span
                      key={word}
                      variants={wordVariants}
                      className="inline-block"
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
            className={cn(
              typography.small,
              "mx-auto mt-5 md:mt-6",
              "max-w-[540px]",
              "text-[14px] sm:text-[15px] md:text-[16px]",
              "leading-[1.75]",
              "text-[#536276]",
              "text-pretty",
              "md:mx-0"
            )}
          >
            From everyday dental concerns to specialist treatments,
            discover thoughtful dental care backed by experience,
            expertise and a team dedicated to your oral health.
          </motion.p>

          {/* Calls to action */}
          <motion.div
            variants={itemVariants}
            className={cn(
              "mt-7 flex flex-col items-center",
              "gap-3 sm:flex-row sm:gap-4",
              "md:items-center"
            )}
          >
            {/* Primary CTA */}
            <motion.a
              href="#contact"
              whileHover={
                shouldReduceMotion ? undefined : { y: -3 }
              }
              whileTap={
                shouldReduceMotion ? undefined : { scale: 0.98 }
              }
              transition={{ duration: 0.25, ease }}
              className={cn(
                "group inline-flex min-h-[56px]",
                "w-full sm:w-auto",
                "items-center justify-center gap-3",
                "rounded-full",
                "bg-[#2864C8] px-7 py-3.5",
                "text-[14px] font-semibold",
                "tracking-[-0.01em] text-white",
                "shadow-[0_8px_24px_rgba(40,100,200,0.20)]",
                "transition-colors duration-300",
                "hover:bg-[#1D52AD]",
                "focus-visible:outline-none",
                "focus-visible:ring-2 focus-visible:ring-[#2864C8]",
                "focus-visible:ring-offset-2"
              )}
            >
              <CalendarDays
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              Book an Appointment

              <ArrowRight
                size={17}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>

            {/* Secondary CTA */}
            <motion.a
              href="#treatments"
              whileHover={
                shouldReduceMotion ? undefined : { y: -3 }
              }
              whileTap={
                shouldReduceMotion ? undefined : { scale: 0.98 }
              }
              transition={{ duration: 0.25, ease }}
              className={cn(
                "group inline-flex min-h-[56px]",
                "w-full sm:w-auto",
                "items-center justify-center gap-2",
                "rounded-full",
                "border border-[#CBD8E8]",
                "bg-white/80 px-7 py-3.5",
                "text-[14px] font-semibold",
                "text-[#233B59]",
                "backdrop-blur-md",
                "transition-all duration-300",
                "hover:border-[#2864C8]/40",
                "hover:bg-white",
                "focus-visible:outline-none",
                "focus-visible:ring-2 focus-visible:ring-[#2864C8]",
                "focus-visible:ring-offset-2"
              )}
            >
              Explore Our Treatments

              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>
          </motion.div>

          {/* Trust information */}
          <motion.div
            variants={itemVariants}
            className={cn(
              "mt-7 flex flex-wrap items-center",
              "justify-center gap-x-3 gap-y-2",
              "border-t border-[#CBD8E8]/80 pt-5",
              "text-[12px] font-medium",
              "text-[#43536A]",
              "md:justify-start md:text-[13px]"
            )}
          >
            <span>30 Years of Experience</span>

            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[#2864C8]"
            />

            <span>2 Bengaluru Locations</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
