
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

import { layout } from "@/design/layout";
import { cn } from "@/lib/utils";

type Testimonial = {
  name: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Manali Mehta",
    quote:
      "I used to be afraid of dentist, but my experience has been great! I appreciate all the patience and work done. Thank you so much!",
  },
  {
    name: "Masayuki Murakami",
    quote:
      "Doctor saved my trip to continue. Thank you very much. I guess doctor, staff and facility are very nice.",
  },
  {
    name: "Harish S (Corporator)",
    quote:
      "Very good ambience, professional approach and lastly good care and staffs are very good.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function TestimonialCard({
  review,
}: {
  review: Testimonial;
}) {
  const initials = review.name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");

  return (
    <article
      className={cn(
        "flex min-h-[290px]",
        "w-[min(86vw,420px)] shrink-0",
        "flex-col justify-between",
        "rounded-[20px]",
        "border border-[#DCE5F0]",
        "bg-white",
        "p-6 sm:p-7 lg:p-8"
      )}
    >
      <div>
        {/* Quote mark */}
        <div
          aria-hidden="true"
          className="mb-5 font-serif text-[54px] leading-[0.8] text-[#2864C8]/25"
        >
          “
        </div>

        {/* Testimonial */}
        <blockquote className="font-sans text-[15px] font-medium leading-[1.8] tracking-[-0.02em] text-[#263A54] sm:text-[16px]">
          {review.quote}
        </blockquote>
      </div>

      {/* Patient attribution */}
      <div className="mt-7 flex items-center gap-3 border-t border-[#E7EDF4] pt-5">

        {/* Initials */}
        <div
          aria-hidden="true"
          className={cn(
            "flex h-11 w-11 shrink-0",
            "items-center justify-center",
            "rounded-full",
            "border border-[#DCE5F0]",
            "bg-[#EEF4FB]",
            "font-sans text-[12px] font-semibold",
            "tracking-wide text-[#2864C8]"
          )}
        >
          {initials}
        </div>

        {/* Name */}
        <div className="min-w-0">
          <p className="font-sans text-[14px] font-semibold tracking-tight text-[#172B46]">
            {review.name}
          </p>

          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#8996A8]">
            Patient
          </p>
        </div>

      </div>
    </article>
  );
}

export function Testimonials() {
  const shouldReduceMotion = useReducedMotion();
  const [touchPaused, setTouchPaused] = useState(false);

  const track = (
    duplicate = false
  ) => (
    <div
      aria-hidden={duplicate ? true : undefined}
      className="flex shrink-0 gap-4 pr-4"
    >
      {testimonials.map((review) => (
        <TestimonialCard
          key={`${duplicate ? "duplicate-" : ""}${review.name}`}
          review={review}
        />
      ))}
    </div>
  );

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#F4F8FC] py-20 md:py-24 lg:py-28"
    >
      <style>{`
        @keyframes confident-testimonials-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .confident-testimonials-track {
          animation: confident-testimonials-marquee 65s linear infinite;
          will-change: transform;
        }

        .confident-testimonials-track:hover,
        .confident-testimonials-track:focus-within {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .confident-testimonials-track {
            animation: none !important;
            transform: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div className="w-full">

        {/* Section introduction */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-80px",
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: EASE,
          }}
          className={cn(
            layout.container,
            "mb-10 flex flex-col",
            "justify-between gap-6",
            "md:mb-12 md:flex-row md:items-end"
          )}
        >

          {/* Heading */}
          <div className="max-w-2xl">

            {/* Title */}
            <h2
              id="testimonials-heading"
              className={cn(
                "max-w-[650px]",
                "font-sans font-bold",
                "text-[clamp(2rem,4vw,3.25rem)]",
                "leading-[1.12]",
                "tracking-[-0.045em]",
                "text-[#172B46]",
                "text-balance"
              )}
            >
              Kind words from people we've cared for.
            </h2>

          </div>

          {/* Supporting copy */}
          <p className="w-full max-w-lg font-sans text-[14px] leading-[1.85] text-[#536276] md:w-[42%] md:pb-1 sm:text-[15px]">
            We value the trust our patients place in us.
            Here's what some of them have shared about
            their experience at Confident Dental Care.
          </p>

        </motion.div>

        {/* Testimonial marquee */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-50px",
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            ease: EASE,
          }}
          onTouchStart={() => setTouchPaused(true)}
          onTouchEnd={() => setTouchPaused(false)}
          onTouchCancel={() => setTouchPaused(false)}
          className={cn(
            "overflow-hidden",
            shouldReduceMotion && "overflow-x-auto"
          )}
        >

          <div
            className="confident-testimonials-track flex w-max"
            style={{
              animationPlayState: touchPaused
                ? "paused"
                : "running",
            }}
          >

            {/* Original testimonials */}
            {track()}

            {/* Duplicate testimonials for seamless marquee */}
            {!shouldReduceMotion && track(true)}

          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 16 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-60px",
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: EASE,
          }}
          className={cn(
            layout.container,
            "mt-10 flex flex-col",
            "gap-4 sm:flex-row",
            "sm:items-center sm:justify-between",
            "md:mt-14"
          )}
        >

          <p className="max-w-lg text-[13px] leading-relaxed text-[#687B91]">
            Every patient's experience matters to us.
            Explore more feedback from our patients.
          </p>

          <a
            href="https://www.google.com/search?q=Confident+Dental+Care+Bengaluru+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group inline-flex w-fit",
              "items-center gap-3",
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
            Read More Patient Experiences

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
    </section>
  );
}
