
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
} from "lucide-react";

import { layout } from "@/design/layout";
import { cn } from "@/lib/utils";

// ----------------------------------------------------------
// Constants
// ----------------------------------------------------------

const EASE = [0.22, 1, 0.36, 1] as const;

// ----------------------------------------------------------
// Location data
// ----------------------------------------------------------

type Location = {
  id: string;
  name: string;
  designation: string;
  address: string[];
  hours: string;
  phones: {
    number: string;
    href: string;
  }[];
  image: string;
  imageAlt: string;
  mapQuery: string;
  callLabel: string;
};

const locations: Location[] = [
  {
    id: "rajajinagar",
    name: "Rajajinagar",
    designation: "Head Office",

    address: [
      "117, West of Chord,",
      "Mahalakshmipuram, Bengaluru – 560 086.",
    ],

    hours: "9:30 AM – 7:00 PM",

    phones: [
      {
        number: "+91 80 2301 1500",
        href: "tel:+918023011500",
      },
      {
        number: "+91 94835 23368",
        href: "tel:+919483523368",
      },
    ],

    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",

    imageAlt: "Modern dental clinic interior",

    mapQuery:
      "117 West of Chord, Mahalakshmipuram, Bengaluru 560086",

    callLabel: "Call Rajajinagar",
  },

  {
    id: "hsr-layout",
    name: "HSR Layout",
    designation: "Branch Office",

    address: [
      "#2573, 13th Cross Road,",
      "Sector 1, HSR Layout, Bengaluru – 560 102.",
    ],

    hours: "10:00 AM – 7:00 PM",

    phones: [
      {
        number: "+91 80 2258 7700",
        href: "tel:+918022587700",
      },
      {
        number: "+91 91082 87126",
        href: "tel:+919108287126",
      },
    ],

    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",

    imageAlt: "Dental clinic treatment room",

    mapQuery:
      "#2573, 13th Cross Road, Sector 1, HSR Layout, Bengaluru 560102",

    callLabel: "Call HSR Layout",
  },
];

// ----------------------------------------------------------
// Location card
// ----------------------------------------------------------

function LocationCard({
  location,
  index,
  shouldReduceMotion,
}: {
  location: Location;
  index: number;
  shouldReduceMotion: boolean;
}) {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.mapQuery
  )}`;

  return (
    <motion.article
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 24 }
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
        delay: shouldReduceMotion ? 0 : index * 0.12,
        ease: EASE,
      }}
      className={cn(
        "group flex h-full flex-col overflow-hidden",
        "rounded-[20px]",
        "border border-[#DCE5F0]",
        "bg-white",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(23,43,70,0.07)]"
      )}
    >
      {/* Image */}
      <div className="
        relative aspect-[16/6]
        max-h-[210px] min-h-[155px]
        overflow-hidden bg-[#EEF4FB]
      ">
        <Image
          src={location.image}
          alt={location.imageAlt}
          fill
          priority={index === 0}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="
            object-cover
            transition-transform duration-700 ease-out
            group-hover:scale-[1.035]
          "
        />

        {/* Office designation */}
        <div className="absolute bottom-4 left-5">
          <span className="
            inline-flex items-center
            rounded-sm bg-white/95
            px-3 py-1.5
            font-sans text-[10px] font-semibold
            uppercase tracking-[0.12em]
            text-[#172B46]
          ">
            {location.designation}
          </span>
        </div>
      </div>

      {/* Card content */}
      <div className="
        flex flex-1 flex-col
        p-5 sm:p-6 lg:p-7
      ">

        {/* Heading */}
        <div className="mb-5">
          <h3 className="
            font-sans text-[25px] font-bold
            tracking-[-0.035em]
            text-[#172B46]
          ">
            {location.name}
          </h3>
        </div>

        {/* Information grid */}
        <div className="
          grid grid-cols-1 gap-x-5 gap-y-5
          sm:grid-cols-2
        ">

          {/* Address */}
          <div className="flex items-start gap-3">
            <MapPin
              size={18}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-[#2864C8]"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="
                mb-1.5 font-sans text-[10px]
                font-semibold uppercase
                tracking-[0.12em]
                text-[#8996A8]
              ">
                Address
              </p>

              <address className="
                font-sans text-[13px]
                font-medium not-italic
                leading-[1.75]
                text-[#536276]
              ">
                {location.address.map((line, index) => (
                  <span key={index} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>

          {/* Working hours */}
          <div className="flex items-start gap-3">
            <Clock3
              size={18}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-[#2864C8]"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="
                mb-1.5 font-sans text-[10px]
                font-semibold uppercase
                tracking-[0.12em]
                text-[#8996A8]
              ">
                Working Hours
              </p>

              <p className="
                font-sans text-[13px]
                font-medium leading-[1.75]
                text-[#536276]
              ">
                Monday – Saturday

                <span className="
                  block font-semibold
                  text-[#172B46]
                ">
                  {location.hours}
                </span>
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="
            flex items-start gap-3
            sm:col-span-2
          ">
            <Phone
              size={18}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-[#2864C8]"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="
                mb-1.5 font-sans text-[10px]
                font-semibold uppercase
                tracking-[0.12em]
                text-[#8996A8]
              ">
                Contact
              </p>

              <div className="
                flex flex-wrap gap-x-5 gap-y-1
              ">
                {location.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="
                      font-sans text-[13px]
                      font-semibold tracking-tight
                      text-[#172B46]
                      transition-colors duration-200
                      hover:text-[#2864C8]
                    "
                  >
                    {phone.number}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="
          mt-auto flex flex-col gap-3
          border-t border-[#E7EDF4]
          pt-5 mt-6
          sm:flex-row
        ">

          {/* Primary CTA */}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group/cta inline-flex min-h-11
              flex-1 items-center justify-center
              gap-2 rounded-lg
              bg-[#2864C8]
              px-4 py-3
              font-sans text-[13px]
              font-semibold text-white
              transition-colors duration-300
              hover:bg-[#1D52AD]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#2864C8]
              focus-visible:ring-offset-2
            "
          >
            Get Directions

            <ArrowUpRight
              size={16}
              strokeWidth={1.8}
              className="
                transition-transform duration-300
                group-hover/cta:translate-x-0.5
                group-hover/cta:-translate-y-0.5
              "
            />
          </a>

          {/* Secondary CTA */}
          <a
            href={location.phones[0].href}
            className="
              inline-flex min-h-11
              flex-1 items-center justify-center
              gap-2 rounded-lg
              border border-[#DCE5F0]
              bg-white px-4 py-3
              font-sans text-[13px]
              font-semibold text-[#172B46]
              transition-all duration-300
              hover:border-[#2864C8]
              hover:bg-[#EEF4FB]
              hover:text-[#2864C8]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#2864C8]
              focus-visible:ring-offset-2
            "
          >
            <Phone size={15} strokeWidth={1.8} />
            {location.callLabel}
          </a>
        </div>
      </div>
    </motion.article>
  );
}

// ----------------------------------------------------------
// Locations section
// ----------------------------------------------------------

export function Locations() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="
        relative overflow-hidden
        bg-[#F4F8FC]
        py-16 md:py-20 lg:py-24
      "
    >
      <div className={layout.container}>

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
            "mb-8 flex flex-col",
            "justify-between gap-5",
            "md:mb-10 md:flex-row md:items-end"
          )}
        >

          {/* Heading */}
          <div className="max-w-2xl">
            <h2
              id="locations-heading"
              className="
                font-sans font-bold
                text-[clamp(2rem,4vw,3.25rem)]
                leading-[1.12]
                tracking-[-0.045em]
                text-[#172B46]
                text-balance
              "
            >
              Quality dental care, closer to you.
            </h2>
          </div>

          {/* Supporting copy */}
          <p className="
            w-full max-w-lg
            font-sans text-[14px]
            leading-[1.85]
            text-[#536276]
            md:w-[42%] md:pb-1
            sm:text-[15px]
          ">
            With two locations in Bengaluru, you can choose
            the Confident Dental Care clinic that's most
            convenient for you.
          </p>
        </motion.div>

        {/* Location cards */}
        <div className="
          grid grid-cols-1
          gap-5 lg:grid-cols-2
        ">
          {locations.map((location, index) => (
            <LocationCard
              key={location.id}
              location={location}
              index={index}
              shouldReduceMotion={!!shouldReduceMotion}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Locations;
