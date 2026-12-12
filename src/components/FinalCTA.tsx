
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";

import { layout } from "@/design/layout";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// Replace with the actual booking URL and clinic phone number.
const BOOKING_HREF = "#contact";
const CLINIC_PHONE = "+91XXXXXXXXXX";

export default function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: {
      once: true,
      margin: "-60px",
    },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.7,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="bg-[#F4F8FC] py-14 sm:py-16 md:py-20"
    >
      <div className={layout.container}>
        <div
          className={cn(
            "relative overflow-hidden",
            "rounded-[18px]",
            "bg-[#172B46]",
            "px-6 py-10",
            "sm:px-10 sm:py-12",
            "lg:px-14 lg:py-14",
            "xl:px-16 xl:py-16"
          )}
        >
          {/* Decorative background detail */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute",
              "-right-24 -top-32",
              "h-72 w-72 rounded-full",
              "border border-white/[0.05]",
              "sm:h-96 sm:w-96"
            )}
          />

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute",
              "-right-12 -top-20",
              "h-56 w-56 rounded-full",
              "border border-white/[0.05]",
              "sm:h-72 sm:w-72"
            )}
          />

          <div className="relative z-10 max-w-5xl">

            {/* Heading */}
            <motion.h2
              {...reveal()}
              id="final-cta-heading"
              className={cn(
                "max-w-[850px]",
                "font-sans font-bold",
                "text-[clamp(2rem,4.5vw,3.75rem)]",
                "leading-[1.12]",
                "tracking-[-0.045em]",
                "text-white",
                "text-balance"
              )}
            >
              Ready to take the next step towards better oral health?
            </motion.h2>

            {/* Description */}
            <motion.div
              {...reveal(0.12)}
              className="mt-5 max-w-2xl"
            >
              <p className="font-sans text-[14px] leading-[1.8] text-[#D0D9E6] sm:text-[15px] sm:leading-7">
                Whether you have a specific dental concern or simply want to
                explore your options, we&apos;re here to help you get started.
              </p>
            </motion.div>

            {/* Actions */}
            <motion.div
              {...reveal(0.24)}
              className={cn(
                "mt-7 flex flex-col gap-3",
                "sm:mt-8 sm:flex-row sm:items-center"
              )}
            >
              {/* Primary CTA */}
              <a
                href={BOOKING_HREF}
                className={cn(
                  "group inline-flex min-h-12 w-full",
                  "items-center justify-center gap-3",
                  "rounded-full bg-white",
                  "px-6 py-3",
                  "font-sans text-sm font-semibold",
                  "text-[#172B46]",
                  "transition-all duration-300",
                  "hover:-translate-y-0.5 hover:bg-[#EAF2FC]",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-white",
                  "focus-visible:ring-offset-4",
                  "focus-visible:ring-offset-[#172B46]",
                  "sm:w-auto",
                  "motion-reduce:transition-none",
                  "motion-reduce:hover:translate-y-0"
                )}
              >
                <span>Book an Appointment</span>

                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              {/* Secondary CTA */}
              <a
                href={`tel:${CLINIC_PHONE}`}
                className={cn(
                  "group inline-flex min-h-12 w-full",
                  "items-center justify-center gap-2.5",
                  "rounded-full",
                  "border border-white/40",
                  "bg-white/[0.04]",
                  "px-6 py-3",
                  "font-sans text-sm font-semibold",
                  "!text-white",
                  "transition-all duration-300",
                  "hover:-translate-y-0.5",
                  "hover:border-white hover:bg-white/10",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-white",
                  "focus-visible:ring-offset-4",
                  "focus-visible:ring-offset-[#172B46]",
                  "sm:w-auto",
                  "motion-reduce:transition-none",
                  "motion-reduce:hover:translate-y-0"
                )}
              >
                <Phone
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.8}
                  className="shrink-0 text-white"
                />

                <span className="text-white">Call Our Clinic</span>
              </a>
            </motion.div>

            {/* Locations */}
            <motion.div
              {...reveal(0.36)}
              className={cn(
                "mt-8 border-t border-white/15",
                "pt-5"
              )}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <MapPin
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#A9C9F5]"
                />

                <p className="font-sans text-[12px] leading-6 text-[#D0D9E6] sm:text-[13px]">
                  Rajajinagar
                  <span className="px-2 text-white/40">·</span>
                  HSR Layout
                  <span className="px-2 text-white/40">·</span>
                  Bengaluru
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
