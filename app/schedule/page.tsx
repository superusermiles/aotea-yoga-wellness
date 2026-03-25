import type { Metadata } from "next";
import Link from "next/link";

const weeklySchedule = [
  {
    day: "Monday",
    sessions: [
      {
        time: "7:00 AM",
        name: "Sunrise Flow",
        detail: "A gently energising all-levels class to begin the week with breath, mobility, and steady strength.",
        location: "Claris Studio",
      },
      {
        time: "6:00 PM",
        name: "Evening Unwind",
        detail: "Slow movement, longer holds, and grounding practices to release the day.",
        location: "Claris Studio",
      },
    ],
  },
  {
    day: "Wednesday",
    sessions: [
      {
        time: "8:30 AM",
        name: "Island Mobility + Core",
        detail: "A steady practice blending mindful mobility, balance, and core support for locals and visitors.",
        location: "Tryphena Hall",
      },
      {
        time: "5:30 PM",
        name: "Restorative Candlelight",
        detail: "Supported poses, breathwork, and nervous-system care in a deeply calming setting.",
        location: "Claris Studio",
      },
    ],
  },
  {
    day: "Friday",
    sessions: [
      {
        time: "7:30 AM",
        name: "Coastal Morning Practice",
        detail: "An uplifting flow for visitors planning a full day of exploring Aotea Great Barrier Island.",
        location: "Medlands Beach deck weather permitting",
      },
    ],
  },
  {
    day: "Saturday",
    sessions: [
      {
        time: "9:00 AM",
        name: "Community Weekend Flow",
        detail: "A welcoming mixed-level class focused on connection, confidence, and ease.",
        location: "Claris Studio",
      },
      {
        time: "2:00 PM",
        name: "Private Bookings Window",
        detail: "Reserved times for couples, small groups, accommodation guests, and bespoke wellbeing sessions.",
        location: "By arrangement",
      },
    ],
  },
];

const scheduleNotes = [
  "Private one-to-one sessions can be arranged outside the public timetable.",
  "Retreat weekends and teacher development intensives run seasonally and are announced separately.",
  "Outdoor classes may shift indoors depending on weather and group size.",
];

const whatToExpect = [
  {
    title: "All-levels friendly",
    description:
      "Classes are guided with options so you can move gently, build confidence, or deepen your practice without pressure.",
  },
  {
    title: "Small group atmosphere",
    description:
      "Sessions are intentionally intimate, allowing for clear guidance, relaxed pacing, and a grounded island feel.",
  },
  {
    title: "Easy booking support",
    description:
      "If you are visiting the island, we can help match you with the best class time, private session, or retreat enquiry.",
  },
];

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "View the Aotea Yoga & Wellness weekly schedule, including class times, session styles, locations, and booking guidance for Great Barrier Island.",
  alternates: {
    canonical: "/schedule",
  },
  openGraph: {
    title: "Aotea Yoga & Wellness Schedule",
    description:
      "A clear weekly schedule of yoga and wellness sessions on Aotea Great Barrier Island, with booking support for private sessions and retreats.",
    url: "/schedule",
  },
};

export default function SchedulePage() {
  return (
    <main className="min-h-screen bg-[var(--sand)] text-[var(--charcoal)]">
      <section className="border-b border-[color:rgba(51,51,51,0.08)] bg-[linear-gradient(180deg,rgba(26,138,125,0.12),rgba(245,230,211,0.98))]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-4xl space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
              Weekly schedule
            </p>
            <h1 className="text-5xl leading-tight md:text-6xl">
              A calm, practical schedule for regular classes, restorative evenings, and private bookings.
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-[color:rgba(51,51,51,0.82)]">
              Explore the current Aotea Yoga & Wellness weekly rhythm below. If you are planning around ferry times,
              accommodation check-in, or a retreat stay, we can help you choose the best option for your time on the island.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                Book your place
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--teal)] transition-colors duration-200 hover:bg-[var(--teal)] hover:text-white"
              >
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="space-y-6">
            {weeklySchedule.map((entry) => (
              <section
                key={entry.day}
                className="rounded-[2rem] border border-[color:rgba(26,138,125,0.14)] bg-white p-8 shadow-sm"
              >
                <div className="flex flex-col gap-2 border-b border-[color:rgba(51,51,51,0.08)] pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <h2 className="text-3xl">{entry.day}</h2>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--teal)]">
                    {entry.sessions.length} session{entry.sessions.length > 1 ? "s" : ""}
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  {entry.sessions.map((session) => (
                    <article
                      key={`${entry.day}-${session.time}-${session.name}`}
                      className="rounded-[1.5rem] bg-[var(--teal)]/6 p-5"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--coral)]">
                            {session.time}
                          </p>
                          <h3 className="mt-2 text-2xl">{session.name}</h3>
                        </div>
                        <p className="text-sm leading-6 text-[color:rgba(51,51,51,0.72)] md:max-w-xs md:text-right">
                          {session.location}
                        </p>
                      </div>
                      <p className="mt-4 text-base leading-7 text-[color:rgba(51,51,51,0.82)]">
                        {session.detail}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-[var(--charcoal)] p-8 text-[var(--sand)] shadow-[0_18px_40px_rgba(51,51,51,0.16)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--coral)]">
                Helpful notes
              </p>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[color:rgba(245,230,211,0.9)]">
                {scheduleNotes.map((note) => (
                  <li key={note} className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-[color:rgba(51,51,51,0.08)] bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
                Before you arrive
              </p>
              <div className="mt-5 space-y-5">
                {whatToExpect.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-xl">{item.title}</h3>
                    <p className="mt-2 text-base leading-7 text-[color:rgba(51,51,51,0.76)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[var(--teal)]/8">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <div className="rounded-[2.25rem] bg-white p-8 shadow-[0_16px_40px_rgba(51,51,51,0.08)] md:p-10">
            <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
                  Need help choosing?
                </p>
                <h2 className="mt-3 text-4xl">We can match you to the right class, private session, or retreat-style experience.</h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[color:rgba(51,51,51,0.76)]">
                  Share your dates, experience level, and whether you are travelling solo, as a couple, or with a group.
                  We will point you toward the best fit and current availability.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition-opacity duration-200 hover:opacity-90"
                >
                  Contact Aotea
                </Link>
                <a
                  href="mailto:hello@aoteayoga.nz"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--coral)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--coral)] transition-colors duration-200 hover:bg-[var(--coral)] hover:text-white"
                >
                  Email to book
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
