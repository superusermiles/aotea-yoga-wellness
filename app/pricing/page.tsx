import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Aotea Yoga & Wellness pricing for community classes, private sessions, retreat add-ons, and tailored island wellbeing experiences.",
  alternates: {
    canonical: "/pricing",
  },
};

const pricingTiers = [
  {
    name: "Community classes",
    price: "From $25",
    description:
      "Welcoming group sessions designed for locals and visitors wanting a steady, grounded practice.",
    inclusions: [
      "Single class pass from $25",
      "3-class island pass from $65",
      "Morning flow, gentle reset, and seasonal specialty sessions",
    ],
  },
  {
    name: "Private sessions",
    price: "From $120",
    description:
      "Personalised one-to-one or small-group sessions for recovery, confidence-building, or a meaningful island ritual.",
    inclusions: [
      "1:1 private yoga session from $120",
      "Couples or shared private session from $180",
      "Beach, accommodation, or hosted venue options by arrangement",
    ],
  },
  {
    name: "Retreat & wellness experiences",
    price: "Seasonal pricing",
    description:
      "Immersive packages for weekend retreats, accommodation partners, and intimate group gatherings on Aotea.",
    inclusions: [
      "Retreat day add-ons and guided movement sessions",
      "Custom pricing for host venues and visiting groups",
      "Training and deeper-study offers released seasonally",
    ],
  },
];

const notes = [
  "All pricing is in NZD and may vary slightly by venue, travel distance, and group size.",
  "Private bookings and retreat experiences are confirmed after an enquiry conversation.",
  "Gift bookings and accommodation-partner packages are available on request.",
];

const faqs = [
  {
    question: "Do I need to pre-book classes?",
    answer:
      "Yes — advance booking is recommended, especially during holiday periods and retreat weekends, so we can confirm venue details and availability.",
  },
  {
    question: "Can you create a package for accommodation guests or small groups?",
    answer:
      "Absolutely. Aotea offers tailored private sessions, hosted group experiences, and island-stay wellness add-ons for accommodation partners and visiting groups.",
  },
  {
    question: "Are mats and props provided?",
    answer:
      "Essential mats and props can be provided for most classes and private sessions. We will confirm what is included when your booking is arranged.",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[var(--sand)] text-[var(--charcoal)]">
      <section className="border-b border-[color:rgba(51,51,51,0.08)] bg-[linear-gradient(180deg,rgba(26,138,125,0.10),rgba(245,230,211,0.96))]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
            Pricing
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-tight md:text-6xl">
            Clear pricing for classes, private bookings, and restorative island experiences.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[color:rgba(51,51,51,0.8)]">
            Choose a simple starting point for your practice, or enquire about a bespoke
            package for your stay, retreat, or special event on Great Barrier Island.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
            >
              Enquire about availability
            </Link>
            <Link
              href="/schedule"
              className="inline-flex items-center justify-center rounded-full border border-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--teal)]"
            >
              View schedule
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <article
              key={tier.name}
              className="rounded-[2rem] bg-white p-8 shadow-[0_16px_40px_rgba(51,51,51,0.08)]"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--teal)]">
                {tier.name}
              </p>
              <h2 className="mt-4 text-3xl">{tier.price}</h2>
              <p className="mt-4 text-base leading-7 text-[color:rgba(51,51,51,0.78)]">
                {tier.description}
              </p>
              <ul className="mt-6 space-y-3 text-base leading-7 text-[color:rgba(51,51,51,0.84)]">
                {tier.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--coral)]">
              Good to know
            </p>
            <h2 className="mt-3 text-4xl">Helpful details before you book</h2>
            <ul className="mt-6 space-y-4 text-base leading-7 text-[color:rgba(51,51,51,0.78)]">
              {notes.map((note) => (
                <li key={note} className="flex items-start gap-3">
                  <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--teal)]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] bg-[var(--charcoal)] p-8 text-[var(--sand)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--coral)]">
              Booking CTA
            </p>
            <h2 className="mt-3 text-3xl text-white">Need a tailored quote?</h2>
            <p className="mt-4 text-base leading-7 text-[color:rgba(245,230,211,0.86)]">
              If you are booking for a hosted group, accommodation partnership, retreat
              weekend, or special gathering, we can shape a package around your timing and
              location.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:hello@aoteayoga.nz"
                className="inline-flex items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
              >
                Email for a quote
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[color:rgba(245,230,211,0.24)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--sand)]"
              >
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-[color:rgba(26,138,125,0.14)] bg-[var(--teal)]/6 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
              Frequently asked questions
            </p>
            <div className="mt-6 space-y-5">
              {faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-[1.5rem] bg-white/80 p-6 shadow-[0_10px_24px_rgba(51,51,51,0.04)]"
                >
                  <h3 className="text-2xl">{faq.question}</h3>
                  <p className="mt-3 text-base leading-7 text-[color:rgba(51,51,51,0.78)]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-[0_16px_40px_rgba(51,51,51,0.08)]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--coral)]">
              Next step
            </p>
            <h2 className="mt-3 text-4xl">Ready to book or ask a question?</h2>
            <p className="mt-4 text-base leading-7 text-[color:rgba(51,51,51,0.78)]">
              Visit the contact page to send an enquiry about current class times, private
              bookings, hosted sessions, or seasonal retreat offerings.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
              >
                Go to contact page
              </Link>
              <a
                href="mailto:hello@aoteayoga.nz"
                className="inline-flex items-center justify-center rounded-full border border-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--teal)]"
              >
                Email Aotea
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
