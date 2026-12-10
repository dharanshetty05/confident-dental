
"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { layout } from "@/design/layout";
import { cn } from "@/lib/utils";

const differentiators = [
  {
    number: "01",
    title: "30 Years of Dental Experience",
    description:
      "Our three decades of experience reflect our continued commitment to providing dental care across a range of specialities.",
  },
  {
    number: "02",
    title: "A Multispeciality Dental Team",
    description:
      "From orthodontics and implants to children's dentistry and oral surgery, our team includes professionals across different dental specialities.",
  },
  {
    number: "03",
    title: "Patient Safety Comes First",
    description:
      "We maintain a focus on sterilisation and infection control, supported by a centralised sterilisation facility.",
  },
  {
    number: "04",
    title: "Modern Dental Facilities",
    description:
      "Our facilities include digital dental imaging and dedicated operating rooms to support different dental procedures.",
  },
];

export function WhyUs() {
  const shouldReduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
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
        duration: shouldReduceMotion ? 0 : 0.65,
        ease,
      },
    },
  };

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative overflow-hidden bg-[#F4F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className={cn(layout.container, "relative")}>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-20">

          {/* LEFT: Clinic photography */}
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              ease,
            }}
            className="relative"
          >
            <div className="relative aspect-[4/4.7] overflow-hidden rounded-2xl bg-[#E3EAF2] sm:aspect-[5/4.5] lg:aspect-[4/5.3]">

              <Image
                src="https://images.unsplash.com/photo-1685022036266-7db6e5161ee1?auto=format&fit=crop&w=1200&q=85"
                alt="Dentist carefully examining a patient during a dental consultation"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.025]"
              />

            </div>
          </motion.div>

          {/* RIGHT: Content */}
          <div className="flex flex-col">

            {/* Introduction */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              variants={containerVariants}
              className="mb-8 lg:mb-9"
            >

              {/* Heading */}
              <motion.h2
                id="why-us-heading"
                variants={itemVariants}
                className={cn(
                  "font-sans font-bold",
                  "text-[clamp(2rem,3.8vw,3.25rem)]",
                  "leading-[1.12]",
                  "tracking-[-0.045em]",
                  "text-[#172B46]",
                  "text-balance"
                )}
              >
                Experience, expertise and care you can feel confident in.
              </motion.h2>

              {/* Supporting copy */}
              <motion.p
                variants={itemVariants}
                className="mt-5 max-w-[600px] font-sans text-[14px] leading-[1.85] text-[#536276] sm:text-[15px]"
              >
                Choosing a dental clinic is an important decision.
                At Confident Dental Care, our focus is on bringing
                experience, specialist expertise and patient-focused
                facilities together under one roof.
              </motion.p>

            </motion.div>

            {/* Differentiators */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.12,
              }}
              variants={containerVariants}
              className="border-t border-[#CBD8E8]"
            >
              {differentiators.map((item) => (
                <motion.article
                  key={item.number}
                  variants={itemVariants}
                  className={cn(
                    "grid grid-cols-[38px_1fr]",
                    "gap-3 sm:grid-cols-[48px_1fr] sm:gap-4",
                    "border-b border-[#CBD8E8]",
                    "py-5 sm:py-6"
                  )}
                >
                  {/* Number */}
                  <span className="pt-0.5 font-sans text-[13px] font-semibold tracking-wide text-[#2864C8]">
                    {item.number}
                  </span>

                  {/* Text */}
                  <div>
                    <h3 className="font-sans text-[16px] font-bold leading-snug tracking-[-0.025em] text-[#172B46] sm:text-[18px]">
                      {item.title}
                    </h3>

                    <p className="mt-2 max-w-[540px] font-sans text-[13px] leading-[1.75] text-[#536276] sm:text-[14px]">
                      {item.description}
                    </p>
                  </div>

                </motion.article>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                ease,
              }}
              className="mt-7"
            >
              <a
                href="/about"
                className={cn(
                  "group inline-flex items-center gap-3",
                  "text-[14px] font-semibold",
                  "text-[#2864C8]",
                  "transition-colors duration-300",
                  "hover:text-[#1D52AD]",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-[#2864C8]",
                  "focus-visible:ring-offset-4"
                )}
              >
                Discover More About Us

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2864C8]/30 transition-all duration-300 group-hover:border-[#2864C8] group-hover:bg-[#2864C8] group-hover:text-white">
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
