"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion,} from "framer-motion";
import { ArrowUpRight, Minus, Phone, Plus,} from "lucide-react";
import { layout } from "@/design/layout";
import { cn } from "@/lib/utils";

// ----------------------------------------------------------
// Constants
// ----------------------------------------------------------

const EASE = [0.22, 1, 0.36, 1] as const;

// ----------------------------------------------------------
// FAQ data
// ----------------------------------------------------------

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question:
      "What dental treatments are available at Confident Dental Care?",
    answer:
      "We offer a range of dental specialities, including cosmetic dentistry, dental implants, root canal treatment, oral surgery, orthodontics, children's dentistry, gum care and prosthodontics.",
  },
  {
    question:
      "Where are your dental clinics located?",
    answer:
      "We have two locations in Bengaluru: Rajajinagar and HSR Layout. You can visit the location that's most convenient for you.",
  },
  {
    question:
      "Do you provide dental care for children?",
    answer:
      "Yes. Paediatric dentistry is one of our listed specialities, with dental professionals specialising in children's oral health.",
  },
  {
    question:
      "How can I book an appointment?",
    answer:
      "You can book an appointment through our website or contact either of our clinics directly by phone.",
  },
  {
    question:
      "How do I know which treatment is right for me?",
    answer:
      "The appropriate treatment depends on your dental condition and individual needs. Our dental professionals can assess your concerns and explain suitable treatment options during a consultation.",
  },
  {
    question:
      "Are your dental centres NABH accredited?",
    answer:
      "Yes, both our Rajajinagar and HSR Layout centres are NABH accredited, ensuring strict adherence to national standards for patient safety, hygiene, and clinical care.",
  },
];

// ----------------------------------------------------------
// Contact information
// ----------------------------------------------------------

const clinicContacts = [
  {
    name: "Rajajinagar",
    number: "+91 80 2301 1500",
    href: "tel:+918023011500",
  },
  {
    name: "HSR Layout",
    number: "+91 80 2258 7700",
    href: "tel:+918022587700",
  },
];

// ----------------------------------------------------------
// FAQ accordion item
// ----------------------------------------------------------

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
  shouldReduceMotion,
}: {
  faq: FAQ;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  shouldReduceMotion: boolean;
}) {
  const answerId = `faq-answer-${index}`;
  const questionId = `faq-question-${index}`;

  return (
    <article
      className={cn(
        "overflow-hidden rounded-[16px]",
        "border border-[#DCE5F0]",
        "bg-white",
        "transition-colors duration-300",
        isOpen && "border-[#C9D9ED]"
      )}
    >
      {/* Question */}
      <button
        id={questionId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
        className={cn(
          "flex w-full items-center justify-between",
          "gap-5 px-5 py-5 text-left",
          "sm:px-6 sm:py-5",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-inset",
          "focus-visible:ring-[#2864C8]"
        )}
      >
        <span className="
          font-sans text-[14px] font-semibold
          leading-[1.6] tracking-[-0.02em]
          text-[#172B46]
          sm:text-[15px]
        ">
          {faq.question}
        </span>

        {/* Toggle icon */}
        <span
          aria-hidden="true"
          className={cn(
            "flex h-8 w-8 shrink-0 items-center",
            "justify-center rounded-full",
            "transition-colors duration-300",
            isOpen
              ? "bg-[#EEF4FB] text-[#2864C8]"
              : "bg-transparent text-[#536276]"
          )}
        >
          {isOpen ? (
            <Minus size={17} strokeWidth={1.8} />
          ) : (
            <Plus size={17} strokeWidth={1.8} />
          )}
        </span>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={answerId}
            key="answer"
            role="region"
            aria-labelledby={questionId}
            initial={
              shouldReduceMotion
                ? false
                : { height: 0, opacity: 0 }
            }
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: shouldReduceMotion ? "auto" : 0,
              opacity: shouldReduceMotion ? 1 : 0,
            }}
            transition={{
              height: {
                duration: shouldReduceMotion ? 0 : 0.35,
                ease: EASE,
              },
              opacity: {
                duration: shouldReduceMotion ? 0 : 0.25,
                ease: EASE,
              },
            }}
            className="overflow-hidden"
          >
            <div className="
              px-5 pb-5 sm:px-6 sm:pb-6
            ">
              <div className="
                border-t border-[#E7EDF4]
                pt-4
              ">
                <p className="
                  font-sans text-[13px]
                  leading-[1.85] text-[#536276]
                  sm:text-[14px]
                ">
                  {faq.answer}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

// ----------------------------------------------------------
// Clinic assistance card
// ----------------------------------------------------------

function AssistanceCard() {
  return (
    <div className="
      rounded-[20px]
      border border-[#DCE5F0]
      bg-white
      p-6 sm:p-7
    ">

      {/* Heading */}
      <h3 className="
        font-sans text-[23px] font-bold
        tracking-[-0.035em]
        text-[#172B46]
        sm:text-[26px]
      ">
        Still have questions?
      </h3>

      <p className="
        mt-3 font-sans text-[13px]
        leading-[1.85] text-[#536276]
        sm:text-[14px]
      ">
        Our team is happy to help you with appointment
        enquiries and information about our dental services.
      </p>

      {/* Clinic contacts */}
      <div className="
        mt-6 space-y-5
        border-t border-[#E7EDF4]
        pt-5
      ">
        <p className="
          font-sans text-[10px] font-semibold
          uppercase tracking-[0.12em]
          text-[#8996A8]
        ">
          Speak with our clinics
        </p>

        {clinicContacts.map((clinic) => (
          <div
            key={clinic.name}
            className="
              flex items-center justify-between
              gap-3
            "
          >
            <div className="min-w-0">
              <p className="
                font-sans text-[13px]
                font-semibold text-[#172B46]
              ">
                {clinic.name}
              </p>

              <a
                href={clinic.href}
                className="
                  mt-1 inline-block
                  font-sans text-[13px]
                  text-[#536276]
                  transition-colors duration-200
                  hover:text-[#2864C8]
                "
              >
                {clinic.number}
              </a>
            </div>

            <a
              href={clinic.href}
              aria-label={`Call ${clinic.name}`}
              className="
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-full border border-[#DCE5F0]
                text-[#2864C8]
                transition-all duration-300
                hover:border-[#2864C8]
                hover:bg-[#2864C8]
                hover:text-white
              "
            >
              <Phone size={15} strokeWidth={1.8} />
            </a>
          </div>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#locations"
className="group mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2864C8] px-5 py-3 font-sans text-[13px] font-semibold !text-white transition-colors duration-300 hover:bg-[#1D52AD]"
    >
        Explore Our Locations

        <ArrowUpRight
          size={16}
          className="
            transition-transform duration-300
            group-hover:translate-x-0.5
            group-hover:-translate-y-0.5
          "
        />
      </a>
    </div>
  );
}

// ----------------------------------------------------------
// FAQs section
// ----------------------------------------------------------

export function FAQs() {
  const shouldReduceMotion = useReducedMotion();

  // First question expanded by default.
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="
        relative overflow-hidden
        bg-[#F4F8FC]
        py-20 md:py-24 lg:py-28
      "
    >
      <div className={layout.container}>


{/* Main grid */}
<div className="
  grid grid-cols-1
  gap-8
  lg:grid-cols-[0.78fr_1.22fr]
  lg:grid-rows-[auto_1fr]
  lg:gap-x-14 lg:gap-y-6
  xl:gap-x-20
">

  {/* 1. Section heading */}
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
    className="
      lg:col-start-1 lg:row-start-1
    "
  >
    <h2
      id="faqs-heading"
      className="
        max-w-[520px]
        font-sans font-bold
        text-[clamp(2rem,4vw,3.25rem)]
        leading-[1.12]
        tracking-[-0.045em]
        text-[#172B46]
        text-balance
      "
    >
      Here are some answers to help you get started.
    </h2>
  </motion.div>

  {/* 2. FAQ accordion */}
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
      delay: shouldReduceMotion ? 0 : 0.12,
      ease: EASE,
    }}
    className="
      flex flex-col gap-3
      lg:col-start-2
      lg:row-span-2
      lg:row-start-1
    "
  >
    {faqs.map((faq, index) => (
      <FAQItem
        key={faq.question}
        faq={faq}
        index={index}
        isOpen={activeIndex === index}
        onToggle={() => toggleFAQ(index)}
        shouldReduceMotion={!!shouldReduceMotion}
      />
    ))}
  </motion.div>

  {/* 3. Assistance card */}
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
      delay: shouldReduceMotion ? 0 : 0.12,
      ease: EASE,
    }}
    className="
      lg:col-start-1
      lg:row-start-2
    "
  >
    <AssistanceCard />
  </motion.div>

</div>

      </div>
    </section>
  );
}

export default FAQs;
