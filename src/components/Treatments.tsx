
"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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

export default function Treatments() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const shouldReduceMotion = useReducedMotion();

  // Preload treatment images to minimise transition delays.
  useEffect(() => {
    const images = TREATMENTS.map((treatment) => {
      const image = new Image();
      image.src = treatment.image;
      return image;
    });

    return () => {
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

  // Desktop scroll tracking.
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

  const cardTransition = {
    duration: shouldReduceMotion ? 0 : 0.2,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  const headingTransition = {
    duration: shouldReduceMotion ? 0 : 0.75,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <>
      {/* ==========================================
          DESKTOP: SCROLL-DRIVEN SHOWCASE
      ========================================== */}

      <section
        ref={sectionRef}
        id="treatments"
        className="relative hidden lg:block"
        style={{ height: "320svh" }}
      >
        <div className="sticky top-0 flex h-svh items-center overflow-hidden bg-[#F8F8F6]">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 items-center gap-16 px-10 py-16 xl:gap-24 xl:px-16">

            {/* LEFT: HEADING AND DESCRIPTION */}

            <motion.div
              className="flex flex-col items-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: shouldReduceMotion ? 0 : 0.14,
                  },
                },
              }}
            >
              <motion.h2
                variants={{
                  hidden: {
                    opacity: shouldReduceMotion ? 1 : 0,
                    y: shouldReduceMotion ? 0 : 24,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={headingTransition}
                className="max-w-[580px] font-serif text-5xl font-normal leading-[1.13] tracking-[-0.035em] text-[#202B25] xl:text-[64px]"
              >
                The right care for every stage of your smile.
              </motion.h2>

              <motion.p
                variants={{
                  hidden: {
                    opacity: shouldReduceMotion ? 1 : 0,
                    y: shouldReduceMotion ? 0 : 18,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={headingTransition}
                className="mt-8 max-w-[450px] text-[15px] leading-[1.9] text-[#69736C]"
              >
                Every smile has different needs. Explore our range of dental
                specialities and find the care that suits your concerns.
              </motion.p>
            </motion.div>

            {/* RIGHT: TREATMENT CARD */}

            <div className="grid w-full">
              <AnimatePresence initial={false} mode="sync">
                <motion.article
                  key={activeTreatment.number}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={cardTransition}
                  className="col-start-1 row-start-1 overflow-hidden rounded-[20px] border border-[#E9EAE6] bg-white shadow-[0_12px_45px_rgba(30,45,35,0.045)]"
                >
                  {/* IMAGE */}

                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E9ECE8]">
                    <img
                      src={activeTreatment.image}
                      alt={activeTreatment.imageAlt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* CARD CONTENT */}

                  <div className="p-7 xl:p-9">
                    <h3 className="font-serif text-3xl font-normal leading-tight tracking-[-0.025em] text-[#202B25] xl:text-[38px]">
                      {activeTreatment.title}
                    </h3>

                    <p className="mt-4 max-w-[530px] text-[14px] leading-[1.9] text-[#69736C]">
                      {activeTreatment.description}
                    </p>

                    <a
                      href={activeTreatment.href}
                      className="group mt-7 inline-flex items-center gap-3 text-[13px] font-semibold text-[#263B30]"
                    >
                      {activeTreatment.cta}

                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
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
          MOBILE: STICKY STACKING CARDS
      ========================================== */}

      <section
        id="treatments-mobile"
        className="bg-[#F8F8F6] px-5 pt-12 pb-24 sm:px-8 lg:hidden"
      >
        {/* STICKY HEADING ONLY */}

        <div className="sticky top-0 z-30 -mx-5 bg-[#F8F8F6]/95 px-5 pt-6 pb-5 backdrop-blur-sm sm:-mx-8 sm:px-8">
          <motion.h2
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={headingTransition}
            className="max-w-[580px] font-serif text-4xl font-normal leading-[1.15] tracking-[-0.035em] text-[#202B25] sm:text-5xl"
          >
            The right care for every stage of your smile.
          </motion.h2>
        </div>

        {/* DESCRIPTION: NORMAL SCROLL */}

        <motion.p
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 16 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={headingTransition}
          className="mt-5 mb-10 max-w-[450px] text-sm leading-[1.85] text-[#69736C]"
        >
          Every smile has different needs. Explore our range of dental
          specialities and find the care that suits your concerns.
        </motion.p>

        {/* STACKING TREATMENT CARDS */}

        <div className="relative">
          {TREATMENTS.map((treatment, index) => {
            const isLast = index === TOTAL_TREATMENTS - 1;

            return (
              <article
                key={treatment.number}
                className={[
                  "mb-[38svh] overflow-hidden rounded-2xl border border-[#E9EAE6] bg-white shadow-[0_12px_35px_rgba(30,45,35,0.07)]",
                  isLast
                    ? "relative z-20 mt-[55svh] mb-0"
                    : "sticky",
                ].join(" ")}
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

                <div className="relative aspect-[16/10] overflow-hidden bg-[#E9ECE8]">
                  <img
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* CONTENT */}

                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-2xl font-normal leading-tight tracking-[-0.02em] text-[#202B25]">
                    {treatment.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.85] text-[#69736C]">
                    {treatment.description}
                  </p>

                  <a
                    href={treatment.href}
                    className="group mt-5 inline-flex items-center gap-3 text-[13px] font-semibold text-[#263B30]"
                  >
                    {treatment.cta}

                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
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
