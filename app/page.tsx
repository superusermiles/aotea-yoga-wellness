import Link from "next/link";

const testimonials = [
  {
    quote:
      "The classes helped me slow down, breathe deeper, and feel like myself again within one weekend on the island.",
    name: "Mereana, retreat guest",
  },
  {
    quote:
      "Aotea brings together gentle challenge, warmth, and a truly restorative setting that you can feel the moment you arrive.",
    name: "Hannah, private client",
  },
  {
    quote:
      "The sessions are beautifully paced and welcoming for all levels, whether you are returning to practice or starting fresh.",
    name: "Tom, morning flow regular",
  },
];

const pricingPreview = [
  "Community class passes from $25",
  "Private 1:1 sessions from $120",
  "Retreat and training packages available seasonally",
];

const schedulePreview = [
  "Sunrise Flow — Monday, Wednesday, Friday at 7:00am",
  "Island Reset — Tuesday and Thursday at 6:00pm",
  "Slow Sunday Grounding — Sunday at 9:30am",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--sand)] text-[var(--charcoal)]">
      <section className="relative overflow-hidden border-b border-[color:rgba(51,51,51,0.08)] bg-[linear-gradient(180deg,rgba(26,138,125,0.12),rgba(245,230,211,0.96))]">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-10 lg:px-8 lg:py-16">
          <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--teal)]">
                Aotea Yoga & Wellness
              </p>
              <h1 className="mt-3 max-w-3xl text-5xl leading-tight md:text-6xl">
                Ground into island rhythm with yoga, retreat, and wellbeing experiences that feel deeply restorative.
              </h1>
            </div>
            <Link
              href="/schedule"
              className="inline-flex items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              Book a class
            </Link>
          </header>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="space-y-6">
              <p className="max-w-2xl text-lg leading-8 text-[color:rgba(51,51,51,0.82)]">
                From sunrise movement to immersive retreat weekends, Aotea offers welcoming practices for visitors and locals seeking calm, strength, and connection on Great Barrier Island.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--teal)] transition-colors duration-200 hover:bg-[var(--teal)] hover:text-white"
                >
                  View pricing
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[color:rgba(51,51,51,0.16)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--charcoal)] transition-colors duration-200 hover:border-[var(--coral)] hover:text-[var(--coral)]"
                >
                  Contact Aotea
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white/80 p-8 shadow-[0_20px_60px_rgba(26,138,125,0.12)] backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                What you can book
              </p>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[color:rgba(51,51,51,0.82)]">
                <li>Small-group yoga classes for all levels</li>
                <li>Private sessions for visitors, couples, and events</li>
                <li>Seasonal retreats and teacher development offerings</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--coral)]">
              Testimonials
            </p>
            <h2 className="mt-3 text-4xl">A preview of the experience</h2>
          </div>
          <p className="hidden max-w-xl text-right text-sm leading-6 text-[color:rgba(51,51,51,0.72)] md:block">
            Quiet confidence, inclusive teaching, and an unmistakable sense of place shape every Aotea session.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-[1.75rem] border border-[color:rgba(26,138,125,0.14)] bg-white p-6 shadow-sm"
            >
              <p className="text-lg leading-8 text-[color:rgba(51,51,51,0.84)]">
                “{testimonial.quote}”
              </p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--teal)]">
                {testimonial.name}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--teal)]/8">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
              Schedule preview
            </p>
            <h2 className="mt-3 text-4xl">Find a class rhythm that matches your stay, season, or local routine.</h2>
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-[0_16px_40px_rgba(51,51,51,0.08)]">
            <ul className="space-y-4 text-lg leading-8">
              {schedulePreview.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/schedule"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition-opacity duration-200 hover:opacity-90"
            >
              View full schedule
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
              Pricing teaser
            </p>
            <h2 className="mt-3 text-4xl">Simple ways to begin, deepen, or gift a restorative practice.</h2>
          </div>
          <div className="rounded-[2rem] bg-[var(--teal)]/5 p-8 shadow-[0_16px_40px_rgba(51,51,51,0.08)]">
            <ul className="space-y-4 text-lg leading-8">
              {pricingPreview.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition-opacity duration-200 hover:opacity-90"
              >
                Explore pricing
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--teal)] transition-colors duration-200 hover:bg-[var(--teal)] hover:text-white"
              >
                Ask about availability
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="rounded-[2.5rem] bg-[var(--charcoal)] px-8 py-12 text-[var(--sand)] md:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--coral)]">
            Booking CTA
          </p>
          <h2 className="mt-3 max-w-3xl text-4xl text-white">
            Ready to reserve your class, private session, or retreat enquiry?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[color:rgba(245,230,211,0.86)]">
            Start with a simple enquiry and we will guide you to the best class, package, or bespoke wellness experience for your stay on Aotea.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:hello@aoteayoga.nz"
              className="inline-flex items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
            >
              Email to book
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[color:rgba(245,230,211,0.28)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--sand)]"
            >
              Enquire now
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[color:rgba(51,51,51,0.08)] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
              Contact CTA
            </p>
            <h2 className="mt-3 text-4xl">Let’s plan your next practice on Aotea.</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[color:rgba(51,51,51,0.76)]">
              Reach out for upcoming class times, retreat dates, private bookings, or collaborations with accommodation hosts and event organisers.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:hello@aoteayoga.nz"
              className="inline-flex items-center justify-center rounded-full border border-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--coral)] transition-colors duration-200 hover:bg-[var(--coral)] hover:text-white"
            >
              hello@aoteayoga.nz
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
            >
              View contact page
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
