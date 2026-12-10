
// src/design/typography.ts

export const typography = {
  eyebrow:
    "font-sans text-sm font-semibold uppercase tracking-[0.12em] text-primary",

  // Headings: Lora
  h1:
    "font-serif text-4xl md:text-5xl xl:text-6xl font-medium tracking-tight leading-tight text-text-primary",

  h2:
    "font-serif text-3xl md:text-4xl xl:text-5xl font-semibold tracking-tight leading-tight text-text-primary",

  h3:
    "font-serif text-2xl md:text-3xl font-medium leading-snug text-text-primary",

  h4:
    "font-serif text-xl md:text-2xl font-medium text-text-primary",

  // Body: Geist Sans
  bodyLg:
    "font-sans text-lg md:text-xl leading-8 text-text-secondary",

  body:
    "font-sans text-base md:text-lg leading-8 text-text-secondary",

  small:
    "font-sans text-sm leading-6 text-text-muted",

  // UI: Geist Sans
  button:
    "font-sans text-base font-semibold",

  sectionDescription:
    "font-sans max-w-[700px] text-base md:text-lg leading-8 text-text-secondary",
} as const;
