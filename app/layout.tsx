import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Karla } from "next/font/google";
import "../styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://aotea-yoga.vercel.app";
const siteTitle = "Aotea Yoga & Wellness | Grounded movement, calm rituals, island-paced care";
const siteDescription =
  "Aotea Yoga & Wellness offers nourishing yoga classes, retreats, private sessions, and holistic wellbeing experiences inspired by the natural rhythm of Aotea Great Barrier Island.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Aotea Yoga & Wellness",
  },
  description: siteDescription,
  keywords: [
    "Aotea yoga",
    "Great Barrier Island yoga",
    "yoga and wellness retreats NZ",
    "private yoga sessions",
    "wellness classes Aotea",
    "mindful movement New Zealand",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Aotea Yoga & Wellness",
    locale: "en_NZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  alternates: {
    canonical: siteUrl,
  },
};

const navigation = [
  { href: "/", label: "Home" },
  { href: "/schedule", label: "Schedule" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ">
      <body
        className={`${cormorant.variable} ${karla.variable} bg-[var(--sand)] text-[var(--charcoal)]`}
      >
        <div className="min-h-screen bg-[var(--sand)] text-[var(--charcoal)]">
          <header className="sticky top-0 z-30 border-b border-[color:rgba(51,51,51,0.08)] bg-[rgba(245,230,211,0.92)] backdrop-blur">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <Link href="/" className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--teal)]">
                  Aotea Yoga & Wellness
                </span>
                <span className="mt-1 text-lg text-[var(--charcoal)]">
                  Grounded movement on Great Barrier Island
                </span>
              </Link>
              <nav aria-label="Primary" className="flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-[0.16em]">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-[color:rgba(51,51,51,0.12)] px-4 py-2 text-[var(--charcoal)] transition-colors duration-200 hover:border-[var(--teal)] hover:text-[var(--teal)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          {children}
          <footer className="border-t border-[color:rgba(51,51,51,0.08)] bg-white">
            <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--teal)]">
                  Aotea Yoga & Wellness
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:rgba(51,51,51,0.74)]">
                  Yoga classes, private sessions, and restorative wellbeing experiences shaped by the pace and landscape of Aotea Great Barrier Island.
                </p>
              </div>
              <div className="text-sm leading-7 text-[color:rgba(51,51,51,0.74)] lg:text-right">
                <p>hello@aoteayoga.nz</p>
                <p>+64 21 456 278</p>
                <p>Claris &amp; Medlands, Aotea Great Barrier Island</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
