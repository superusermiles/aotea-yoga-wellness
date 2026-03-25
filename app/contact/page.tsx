import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Aotea Yoga & Wellness for class bookings, private sessions, retreat enquiries, collaborations, and island wellbeing experiences.",
  alternates: {
    canonical: "/contact",
  },
};

const contactMethods = [
  {
    label: "Email",
    value: "hello@aoteayoga.nz",
    href: "mailto:hello@aoteayoga.nz",
    note: "Best for bookings, retreat enquiries, and private session requests.",
  },
  {
    label: "Phone",
    value: "+64 21 845 230",
    href: "tel:+6421845230",
    note: "Available for urgent booking questions between 8am and 5pm.",
  },
  {
    label: "Studio area",
    value: "Claris & Medlands, Aotea Great Barrier Island",
    href: "#location-hours",
    note: "Classes and private sessions are offered across welcoming island venues.",
  },
];

const enquiryTopics = [
  "Weekly class bookings and current timetable questions",
  "Private one-to-one, couple, and small group sessions",
  "Retreat, training, and seasonal programme enquiries",
  "Accommodation, event, and collaboration partnerships",
];

const visitNotes = [
  "Bookings are confirmed by email with venue details and arrival guidance.",
  "Private sessions can be arranged at select accommodation venues by request.",
  "Please allow a little extra time for island travel and weather-related changes.",
];

const hours = [
  "Monday to Friday — 8:00am to 5:00pm for enquiries",
  "Saturday — 9:00am to 1:00pm for scheduled bookings",
  "Sunday — Retreat and private sessions by arrangement",
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[var(--sand)] text-[var(--charcoal)]">
      <section className="border-b border-[color:rgba(51,51,51,0.08)] bg-[linear-gradient(180deg,rgba(232,131,107,0.12),rgba(245,230,211,0.96))]">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--coral)]">
            Contact Aotea
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-tight md:text-6xl">
            Let’s plan your next practice, island stay, or restorative wellbeing experience.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[color:rgba(51,51,51,0.8)]">
            Reach out for bookings, private sessions, retreat questions, collaboration ideas,
            or guidance on the best class option for your time on Aotea Great Barrier Island.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:hello@aoteayoga.nz"
              className="inline-flex items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
            >
              Email Aotea
            </a>
            <Link
              href="/schedule"
              className="inline-flex items-center justify-center rounded-full border border-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--teal)]"
            >
              View current schedule
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-[0_16px_40px_rgba(51,51,51,0.08)]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                Contact details
              </p>
              <div className="mt-6 space-y-5">
                {contactMethods.map((method) => (
                  <div
                    key={method.label}
                    className="border-b border-[color:rgba(51,51,51,0.08)] pb-5 last:border-b-0 last:pb-0"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--coral)]">
                      {method.label}
                    </p>
                    <a
                      href={method.href}
                      className="mt-2 block text-xl font-semibold leading-8 transition-colors duration-200 hover:text-[var(--teal)]"
                    >
                      {method.value}
                    </a>
                    <p className="mt-2 text-sm leading-6 text-[color:rgba(51,51,51,0.74)]">
                      {method.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="location-hours"
              className="rounded-[2rem] border border-[color:rgba(26,138,125,0.14)] bg-[var(--teal)]/6 p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                Studio & location
              </p>
              <h2 className="mt-3 text-3xl">Island-based, flexible, and easy to reach</h2>
              <p className="mt-4 text-base leading-7 text-[color:rgba(51,51,51,0.8)]">
                Aotea Yoga & Wellness works across Claris, Medlands, and partner accommodation
                settings depending on the class, retreat, or private session format. Your booking
                confirmation will always include the exact venue, arrival notes, and any weather or
                travel updates relevant to your session.
              </p>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                Hours
              </p>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[color:rgba(51,51,51,0.8)]">
                {hours.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                Good to know
              </p>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[color:rgba(51,51,51,0.8)]">
                {visitNotes.map((note) => (
                  <li key={note} className="flex gap-3">
                    <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-[var(--charcoal)] p-8 text-[var(--sand)] shadow-[0_18px_48px_rgba(51,51,51,0.16)] md:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--coral)]">
                Enquiry form block
              </p>
              <h2 className="mt-4 text-3xl text-white">Send a booking or contact request</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[color:rgba(245,230,211,0.82)]">
                Use this simple form layout as the primary contact CTA. It gives visitors a clear
                next step even before backend form handling is connected.
              </p>

              <form className="mt-8 grid gap-5 md:grid-cols-2">
                <label className="flex flex-col gap-2 md:col-span-1">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sand)]/80">
                    Name
                  </span>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="rounded-2xl border border-[color:rgba(245,230,211,0.22)] bg-white/8 px-4 py-3 text-sm text-white placeholder:text-[color:rgba(245,230,211,0.55)] outline-none transition-colors duration-200 focus:border-[var(--coral)]"
                  />
                </label>
                <label className="flex flex-col gap-2 md:col-span-1">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sand)]/80">
                    Email
                  </span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="rounded-2xl border border-[color:rgba(245,230,211,0.22)] bg-white/8 px-4 py-3 text-sm text-white placeholder:text-[color:rgba(245,230,211,0.55)] outline-none transition-colors duration-200 focus:border-[var(--coral)]"
                  />
                </label>
                <label className="flex flex-col gap-2 md:col-span-1">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sand)]/80">
                    Phone
                  </span>
                  <input
                    type="tel"
                    placeholder="Optional phone number"
                    className="rounded-2xl border border-[color:rgba(245,230,211,0.22)] bg-white/8 px-4 py-3 text-sm text-white placeholder:text-[color:rgba(245,230,211,0.55)] outline-none transition-colors duration-200 focus:border-[var(--coral)]"
                  />
                </label>
                <label className="flex flex-col gap-2 md:col-span-1">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sand)]/80">
                    Enquiry type
                  </span>
                  <select className="rounded-2xl border border-[color:rgba(245,230,211,0.22)] bg-white/8 px-4 py-3 text-sm text-white outline-none transition-colors duration-200 focus:border-[var(--coral)]">
                    <option className="text-[var(--charcoal)]">Class booking</option>
                    <option className="text-[var(--charcoal)]">Private session</option>
                    <option className="text-[var(--charcoal)]">Retreat or training</option>
                    <option className="text-[var(--charcoal)]">Partnership or event</option>
                  </select>
                </label>
                <label className="flex flex-col gap-2 md:col-span-2">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sand)]/80">
                    Message
                  </span>
                  <textarea
                    rows={6}
                    placeholder="Tell us what you are looking for, your dates, and how we can help."
                    className="rounded-[1.5rem] border border-[color:rgba(245,230,211,0.22)] bg-white/8 px-4 py-3 text-sm text-white placeholder:text-[color:rgba(245,230,211,0.55)] outline-none transition-colors duration-200 focus:border-[var(--coral)]"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-4 md:col-span-2">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white"
                  >
                    Send enquiry
                  </button>
                  <a
                    href="mailto:hello@aoteayoga.nz"
                    className="inline-flex items-center justify-center rounded-full border border-[color:rgba(245,230,211,0.24)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--sand)]"
                  >
                    Email instead
                  </a>
                </div>
              </form>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-[0_16px_40px_rgba(51,51,51,0.08)]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                Popular enquiry topics
              </p>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[color:rgba(51,51,51,0.8)]">
                {enquiryTopics.map((topic) => (
                  <li key={topic} className="flex gap-3">
                    <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--teal)]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--teal)] transition-colors duration-200 hover:bg-[var(--teal)] hover:text-white"
                >
                  View pricing
                </Link>
                <Link
                  href="/schedule"
                  className="inline-flex items-center justify-center rounded-full border border-[color:rgba(51,51,51,0.14)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--charcoal)] transition-colors duration-200 hover:border-[var(--coral)] hover:text-[var(--coral)]"
                >
                  Browse schedule
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
