
"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { layout } from "@/design/layout";
import { cn } from "@/lib/utils";

const TREATMENTS = [
  {
    number: "01",
    title: "Cosmetic Dentistry",
    description:
      "Explore dental treatments focused on improving the appearance of your teeth and smile.",
    cta: "Explore Cosmetic Dentistry",
    href: "/treatments/cosmetic-dentistry",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cosmetic dentistry and smile enhancement",
  },
  {
    number: "02",
    title: "Dental Implants",
    description:
      "Explore options for replacing missing teeth with dental implant treatment. Permanent, natural-looking tooth replacements tailored to your dental health and smile goals.",
    cta: "Explore Dental Implants",
    href: "/treatments/dental-implants",
    image:
      "https://texasperiodontal.com/thedentalsitecontent/1002308/blog/dental-implants-vs-dentures.jpg",
    imageAlt: "Dental implant treatment",
  },
  {
    number: "03",
    title: "Root Canal Treatment",
    description:
      "Treatment options for teeth affected by infection or damage, with care guided by your dental assessment.",
    cta: "Explore Root Canal Treatment",
    href: "/treatments/root-canal-treatment",
    image:
      "https://www.lynwooddental.co.uk/cdn/shop/files/Rootcanal_900x.jpg?v=1701693304",
    imageAlt: "Root canal treatment",
  },
  {
    number: "04",
    title: "Oral Surgery",
    description:
      "Specialist surgical care for a range of oral and dental conditions.",
    cta: "Explore Oral Surgery",
    href: "/treatments/oral-surgery",
    image:
      "https://imzvalencia.com/Media/imzvalencia/dayvo/odontologia/cirugia-dental.jpg",
    imageAlt: "Specialist oral surgery",
  },
  {
    number: "05",
    title: "Braces & Orthodontics",
    description:
      "Dental care focused on correcting tooth alignment and bite-related concerns.",
    cta: "Explore Orthodontics",
    href: "/treatments/orthodontics",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Orthodontic dental treatment",
  },
  {
    number: "06",
    title: "Children's Dentistry",
    description:
      "Specialised dental care that supports children's oral health as they grow.",
    cta: "Explore Children's Dentistry",
    href: "/treatments/childrens-dentistry",
    image:
      "https://images.newtalk.tw/resize_action2/800/album/news/1028/69cc8b73919f6.jpg",
    imageAlt: "Children's dental care",
  },
  {
    number: "07",
    title: "Gum Care",
    description:
      "Assessment and treatment options for gum-related concerns and periodontal health.",
    cta: "Explore Gum Care",
    href: "/treatments/gum-care",
    image:
      "https://www.westondentalspecialistsgroup.com/assets/images/gum-disease-treatment-3.webp",
    imageAlt: "Periodontal and gum treatment",
  },
  {
    number: "08",
    title: "Prosthodontics & Dentures",
    description:
      "Restorative dental solutions for missing or damaged teeth, including dentures and other prosthetic treatments.",
    cta: "Explore Prosthodontics",
    href: "/treatments/prosthodontics",
    image:
      "https://redwoodnapaweb.blob.core.windows.net/media/uploads/Dental_Implants_Dentures_and_More_Napa_s_Prosthodontic_Treatments_Explained_a8681b44e5.webp",
    imageAlt: "Prosthodontic and restorative dental treatment",
  },
];

const TOTAL_TREATMENTS = TREATMENTS.length;

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Treatments() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const shouldReduceMotion = useReducedMotion();

  // Desktop scroll tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.min(
      TOTAL_TREATMENTS - 1,
      Math.floor(progress * TOTAL_TREATMENTS)
    );

    setActiveIndex((current) =>
      current === nextIndex ? current : nextIndex
    );
  });

  const activeTreatment = TREATMENTS[activeIndex];

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: EASE,
      },
    },
  };

  return (
    <>
      {/* ==========================================
          DESKTOP: SCROLL-DRIVEN SHOWCASE
      ========================================== */}

      <section
        ref={sectionRef}
        id="treatments"
        aria-labelledby="treatments-heading"
        className="relative hidden lg:block"
        style={{
          height: `${TOTAL_TREATMENTS * 85}svh`,
        }}
      >
        <div className="sticky top-0 flex h-svh items-center overflow-hidden bg-[#F4F8FC]">

          <div
            className={cn(
              layout.container,
              "grid w-full grid-cols-2",
              "items-center gap-14 xl:gap-20",
              "py-16"
            )}
          >

            {/* LEFT: INTRODUCTION */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.3,
              }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: shouldReduceMotion ? 0 : 0.12,
                  },
                },
              }}
              className="flex flex-col items-start"
            >

              {/* Heading */}
              <motion.h2
                id="treatments-heading"
                variants={revealVariants}
                className={cn(
                  "max-w-[560px]",
                  "font-sans font-bold",
                  "text-[clamp(2.5rem,4vw,3.6rem)]",
                  "leading-[1.1]",
                  "tracking-[-0.045em]",
                  "text-[#172B46]",
                  "text-balance"
                )}
              >
                The right care for every stage of your smile.
              </motion.h2>

              {/* Description */}
              <motion.p
                variants={revealVariants}
                className="mt-6 max-w-[440px] font-sans text-[14px] leading-[1.9] text-[#536276] xl:text-[15px]"
              >
                Every smile has different needs. Explore our range of dental
                specialities and find the care that suits your concerns.
              </motion.p>

              {/* Treatment progress */}
              <motion.div
                variants={revealVariants}
                className="mt-12 w-full max-w-[350px]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#536276]">
                    EXPLORE TREATMENTS
                  </span>

                  <span
                    className="font-sans text-[12px] font-semibold tabular-nums text-[#2864C8]"
                    aria-live="polite"
                  >
                    {activeTreatment.number}
                    <span className="text-[#9AA9BA]">
                      {" "}/ 08
                    </span>
                  </span>
                </div>

                <div
                  className="flex gap-1.5"
                  role="progressbar"
                  aria-label="Treatment showcase progress"
                  aria-valuemin={1}
                  aria-valuemax={TOTAL_TREATMENTS}
                  aria-valuenow={activeIndex + 1}
                >
                  {TREATMENTS.map((treatment, index) => (
                    <div
                      key={treatment.number}
                      className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#DCE5F0]"
                    >
                      <motion.div
                        className="h-full rounded-full bg-[#2864C8]"
                        initial={false}
                        animate={{
                          width: index <= activeIndex ? "100%" : "0%",
                        }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.3,
                          ease: EASE,
                        }}
                      />
                    </div>
                  ))}
                </div>
              </motion.div>

            </motion.div>

            {/* RIGHT: ACTIVE TREATMENT */}

            <div className="grid min-w-0">

              <AnimatePresence initial={false} mode="wait">
                <motion.article
                  key={activeTreatment.number}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    ease: EASE,
                  }}
                  className={cn(
                    "col-start-1 row-start-1",
                    "overflow-hidden rounded-[20px]",
                    "border border-[#DCE5F0]",
                    "bg-white",
                    "shadow-[0_12px_40px_rgba(23,43,70,0.045)]"
                  )}
                >

                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E3EAF2]">
                    <img
                      src={activeTreatment.image}
                      alt={activeTreatment.imageAlt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />

                    {/* Treatment number */}
                    <div className="absolute left-5 top-5 flex h-10 min-w-10 items-center justify-center rounded-full border border-white/60 bg-white/90 px-3 font-sans text-[11px] font-semibold tracking-wide text-[#2864C8] backdrop-blur-sm">
                      {activeTreatment.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 xl:p-8">

                    <h3 className="font-sans text-[25px] font-bold leading-tight tracking-[-0.035em] text-[#172B46] xl:text-[30px]">
                      {activeTreatment.title}
                    </h3>

                    <p className="mt-3 max-w-[530px] font-sans text-[13px] leading-[1.85] text-[#536276] xl:text-[14px]">
                      {activeTreatment.description}
                    </p>

                    <a
                      href={activeTreatment.href}
                      className={cn(
                        "group mt-6 inline-flex items-center gap-3",
                        "text-[13px] font-semibold",
                        "text-[#2864C8]",
                        "transition-colors duration-300",
                        "hover:text-[#1D52AD]",
                        "focus-visible:outline-none",
                        "focus-visible:ring-2",
                        "focus-visible:ring-[#2864C8]",
                        "focus-visible:ring-offset-4"
                      )}
                    >
                      {activeTreatment.cta}

                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>

                  </div>
                </motion.article>
              </AnimatePresence>

            </div>
          </div>
        </div>
      </section>

{/* ==========================================
    MOBILE: STAGGERED STACKING CARDS
========================================== */}

<section
  id="treatments-mobile"
  aria-labelledby="treatments-mobile-heading"
  className="bg-[#F4F8FC] px-5 pt-12 pb-24 sm:px-8 lg:hidden"
>
  {/* STICKY HEADING */}

  <div className="sticky top-0 z-30 -mx-5 bg-[#F4F8FC]/95 px-5 pt-6 pb-5 backdrop-blur-sm sm:-mx-8 sm:px-8">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.12,
          },
        },
      }}
    >

      {/* Heading */}
      <motion.h2
        id="treatments-mobile-heading"
        variants={revealVariants}
        className={cn(
          "max-w-[580px]",
          "font-sans font-bold",
          "text-[clamp(2.25rem,7vw,3.25rem)]",
          "leading-[1.12]",
          "tracking-[-0.045em]",
          "text-[#172B46]",
          "text-balance"
        )}
      >
        The right care for every stage of your smile.
      </motion.h2>
    </motion.div>
  </div>

  {/* DESCRIPTION */}

  <motion.p
    initial={{
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 16,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{ once: true }}
    transition={{
      duration: shouldReduceMotion ? 0 : 0.65,
      ease: EASE,
    }}
    className="mt-5 mb-10 max-w-[450px] font-sans text-[14px] leading-[1.85] text-[#536276]"
  >
    Every smile has different needs. Explore our range of dental
    specialities and find the care that suits your concerns.
  </motion.p>

  {/* STAGGERED STACKING CARDS */}

  <div className="relative">
    {TREATMENTS.map((treatment, index) => {
      const isLast = index === TOTAL_TREATMENTS - 1;

      return (
        <article
          key={treatment.number}
          className={cn(
            "overflow-hidden rounded-[18px]",
            "border border-[#DCE5F0]",
            "bg-white",
            "shadow-[0_12px_35px_rgba(23,43,70,0.07)]",
            isLast
              ? "relative z-20 mt-[55svh]"
              : "sticky mb-[38svh]"
          )}
          style={
            isLast
              ? undefined
              : {
                  top: `calc(clamp(170px, 23svh, 210px) + ${index * 9}px)`,
                  zIndex: index + 1,
                }
          }
        >
          {/* IMAGE */}

          <div className="relative aspect-[16/10] overflow-hidden bg-[#E3EAF2]">
            <img
              src={treatment.image}
              alt={treatment.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />

            <span className="absolute left-4 top-4 flex h-9 min-w-9 items-center justify-center rounded-full border border-white/60 bg-white/90 px-2.5 font-sans text-[10px] font-semibold text-[#2864C8] backdrop-blur-sm">
              {treatment.number}
            </span>
          </div>

          {/* CONTENT */}

          <div className="p-5 sm:p-6">
            <h3 className="font-sans text-[19px] font-bold leading-snug tracking-[-0.03em] text-[#172B46]">
              {treatment.title}
            </h3>

            <p className="mt-3 font-sans text-[13px] leading-[1.8] text-[#536276]">
              {treatment.description}
            </p>

            <a
              href={treatment.href}
              className={cn(
                "group mt-5 inline-flex items-center gap-2",
                "text-[12px] font-semibold",
                "text-[#2864C8]",
                "transition-colors duration-300",
                "hover:text-[#1D52AD]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-[#2864C8]",
                "focus-visible:ring-offset-4"
              )}
            >
              {treatment.cta}

              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </article>
      );
    })}
  </div>
</section>

    </>
  );
}
