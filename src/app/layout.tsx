
import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Confident Dental Care | Multispeciality Dental Clinic Bengaluru",
    template: "%s | Confident Dental Care",
  },
  description:
    "Explore multispeciality dental care at Confident Dental Care. Visit our dental clinics in Rajajinagar and HSR Layout, Bengaluru.",
  metadataBase: new URL("https://www.confidentdentalcare.in"),
  openGraph: {
    title: "Confident Dental Care | Bengaluru",
    description:
      "Experienced dental care across multiple specialities in Bengaluru.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
