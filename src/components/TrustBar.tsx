"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const trustSignals = [
  {
    value: 35,
    label: "Years of Experience",
    isStatic: false,
  },
  {
    value: 2,
    label: "Convenient Locations",
    isStatic: false,
  },
  {
    value: 25000,
    suffix: "+",
    label: "Confident Smiles",
    isStatic: false,
  },
  {
    value: "NABH Accredited",
    label: "Patient Safety & Quality of Care",
    isStatic: true,
  },
] as const;

/* -------------------------------------------------------------------------- */
/*                              Animated Number                               */
/* -------------------------------------------------------------------------- */

function AnimatedNumber({
  value,
  start,
  reducedMotion,
}: {
  value: number;
  start: boolean;
  reducedMotion: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    if (reducedMotion) {
      setCount(value);
      return;
    }

    let animationFrame: number;
    let startTime: number | null = null;

    const duration = 1400;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(value * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, value, reducedMotion]);

  return <>{count}</>;
}

/* -------------------------------------------------------------------------- */
/*                                  Trust Bar                                 */
/* -------------------------------------------------------------------------- */

export default function TrustBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Why patients choose Confident Dental Care"
      className={cn(
        "relative z-20",
        "px-5 sm:px-8 lg:px-10",
        "-mt-8 sm:-mt-10"
      )}
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          className={cn(
            "grid grid-cols-2 lg:grid-cols-4",
            "overflow-hidden",
            "rounded-2xl",
            "border border-[#DCE5F0]",
            "bg-white",
            "shadow-[0_12px_40px_rgba(23,43,70,0.06)]"
          )}
        >
          {trustSignals.map((item, index) => (
            <div
              key={item.label}
              className={cn(
                "flex min-h-[116px] sm:min-h-[132px]",
                "flex-col items-center justify-center",
                "px-3 py-6 text-center",
                "sm:px-5",
                // Mobile dividers
                index % 2 === 0 &&
                  "border-r border-[#E3EAF2]",
                index < 2 &&
                  "border-b border-[#E3EAF2]",
                // Desktop dividers
                index < 3 &&
                  "lg:border-b-0 lg:border-r lg:border-[#E3EAF2]",
                index === 2 &&
                  "lg:border-r",
                index === 1 &&
                  "lg:border-r"
              )}
            >
              {/* Primary value */}
<div
  className={cn(
    "flex min-h-[34px] items-center justify-center",
    "text-[#172B46]",
    "font-semibold tracking-[-0.045em]",
    item.isStatic
      ? "text-[16px] sm:text-[18px]"
      : "text-[27px] sm:text-[32px]"
  )}
>
  {item.isStatic ? (
    item.value
  ) : (
    <AnimatedNumber
      value={item.value}
      start={isVisible}
      reducedMotion={Boolean(shouldReduceMotion)}
    />
  )}
</div>

              {/* Supporting label */}
              <p
                className={cn(
                  "mt-2",
                  "text-[10px] sm:text-[11px]",
                  "font-medium uppercase",
                  "tracking-[0.09em]",
                  "leading-relaxed",
                  "text-[#64748B]"
                )}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
