
export default function Home() {
  return (
    <main className="container-width section-padding">
      <div className="max-w-3xl space-y-8">
        <div className="space-y-3">
          <p className="font-body text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Confident Dental Care
          </p>

          <h1 className="text-balance text-5xl font-medium md:text-7xl">
            A healthier smile begins with the right care.
          </h1>

          <p className="max-w-xl font-body text-base leading-8 text-muted md:text-lg">
            Experienced dental professionals, comprehensive
            treatments and thoughtful care for your smile.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <button className="rounded-full bg-primary px-7 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-primary-hover">
            Book an Appointment
          </button>

          <button className="rounded-full border border-border px-7 py-3.5 font-body text-sm font-semibold transition-colors hover:bg-primary-light">
            Explore Treatments
          </button>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-8">
          <h2 className="mb-3 text-3xl">
            Experience dental care with confidence.
          </h2>

          <p className="font-body text-muted">
            This is a preview of your typography, colours,
            spacing and reusable design foundation.
          </p>
        </div>
      </div>
    </main>
  );
}
