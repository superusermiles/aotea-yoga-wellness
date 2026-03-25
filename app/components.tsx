import Link from "next/link";
import type { ReactNode } from "react";

export function SiteHeader() {
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/schedule", label: "Schedule" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="border-b border-[color:rgba(51,51,51,0.08)] bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link href="/" className="inline-flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--teal)]">
            Aotea Yoga & Wellness
          </span>
          <span className="text-lg font-semibold text-[var(--charcoal)]">
            Grounded movement on Great Barrier Island
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-[color:rgba(51,51,51,0.72)]">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 transition-colors duration-200 hover:bg-[var(--teal-soft)] hover:text-[var(--teal)]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-[var(--coral)] px-5 py-2.5 text-white transition-opacity duration-200 hover:opacity-90"
          >
            Book now
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[color:rgba(51,51,51,0.08)] bg-[var(--charcoal)] text-[var(--sand)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--coral)]">
            Aotea Yoga & Wellness
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[color:rgba(245,230,211,0.84)]">
            Thoughtful yoga classes, private wellbeing sessions, and island-paced retreats inspired by the natural rhythm of Aotea Great Barrier Island.
          </p>
        </div>
        <div className="grid gap-5 text-sm leading-7 text-[color:rgba(245,230,211,0.84)] sm:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-[0.14em] text-white">Visit</p>
            <p className="mt-2">Claris & Medlands, Aotea Great Barrier Island</p>
            <p>By appointment and published class timetable</p>
          </div>
          <div>
            <p className="font-semibold uppercase tracking-[0.14em] text-white">Connect</p>
            <p className="mt-2">hello@aoteayoga.nz</p>
            <p>+64 21 245 9021</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageSection({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl">{title}</h1>
        {intro ? (
          <p className="mt-5 text-lg leading-8 text-[color:rgba(51,51,51,0.78)]">{intro}</p>
        ) : null}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}
