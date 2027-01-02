import Link from "next/link";
import { Metadata } from "next";
import { CommunityHomepageSection } from "@/components/community/community-homepage-section";
import { ImageWatermark } from "@/components/vehicles/image-watermark";
import { PublicVehicleImage } from "@/components/vehicles/public-vehicle-image";
import { getPublicSoldVehicles, listPublishedVehicles } from "@/lib/data";
import { getPublicVehicleLocation, getVehicleImage } from "@/lib/permissions";
import { buildAbsoluteUrl, getVehiclePath } from "@/lib/seo";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "CarNest | Buy and sell cars with confidence"
  },
  description:
    "Helping sellers save time and buyers find cars they can trust. Browse quality vehicles, make offers, and request inspections on CarNest.",
  alternates: {
    canonical: buildAbsoluteUrl("/")
  },
  openGraph: {
    title: "CarNest | Buy and sell cars with confidence",
    description:
      "Helping sellers save time and buyers find cars they can trust. Browse quality vehicles, make offers, and request inspections on CarNest.",
    url: buildAbsoluteUrl("/"),
    siteName: "CarNest",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "CarNest | Buy and sell cars with confidence",
    description:
      "Helping sellers save time and buyers find cars they can trust. Browse quality vehicles, make offers, and request inspections on CarNest."
  }
};

const QUICK_CHIPS = [
  { label: "All cars", href: "/inventory" },
  { label: "SUVs", href: "/inventory" },
  { label: "Electric & hybrid", href: "/inventory" },
  { label: "Under $40,000", href: "/inventory" },
  { label: "Recently sold", href: "/sold" }
] as const;

const TRUST_FEATURES = [
  "CarNest Verified",
  "Vehicle Condition Summary",
  "Direct Owner Transactions",
  "No Hidden Costs"
] as const;

// Real Google reviews for CarNest, fetched 2 Jan 2027. Short quotes only.
// Business address is intentionally not shown anywhere in this section.
const GOOGLE_REVIEWS_URL = "https://www.google.com/search?q=CarNest+Pty+Ltd+reviews";
const GOOGLE_REVIEWS = [
  {
    name: "Sean Petrie",
    quote: "Leon was nothing but exceptional throughout the entire process."
  },
  {
    name: "Mike Day",
    quote: "Highly recommend Leon from Carnest!"
  },
  {
    name: "Jia Liu",
    quote: "Our first time buying a car from another state. Carnest really stepped up to help us out."
  },
  {
    name: "Chao Liang",
    quote: "We sold our Mazda CX-5 at Carnest, and we couldn't be more pleased with the entire experience."
  },
  {
    name: "Jenny Zhou",
    quote: "We sold our LC300 on Carnest. It took only two weeks, and we got a great result!"
  },
  {
    name: "Kate He",
    quote: "The car storage service is top-notch. Two months later my car was clean and shiny when I picked it up."
  },
  {
    name: "Christine Savvy",
    quote: "I had an absolutely fantastic experience dealing with Leon at Carnest."
  }
] as const;

function Stars() {
  return (
    <span aria-label="5 out of 5 stars" className="tracking-[0.18em] text-[#A98455]">
      ★★★★★
    </span>
  );
}

export default async function HomePage() {
  const { vehicles: soldVehicles } = await getPublicSoldVehicles();
  const { vehicles: recentVehicles } = await listPublishedVehicles();
  const featuredVehicles = recentVehicles.slice(0, 6);
  const recentlySold = [...soldVehicles]
    .sort((left, right) => (right.soldAt ?? right.updatedAt ?? right.createdAt ?? "").localeCompare(left.soldAt ?? left.updatedAt ?? left.createdAt ?? ""))
    .slice(0, 4);
  const heroVehicle = featuredVehicles[0] ?? recentlySold[0];
  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CarNest",
    url: buildAbsoluteUrl("/")
  };

  return (
    <main className="-mx-6 -mt-10 overflow-hidden bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
      />

      <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 bg-[#F8F6F1]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-14 pt-14 md:pt-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-bronze">
              Melbourne&apos;s trusted car marketplace
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
              Buy and sell cars with confidence
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/65">
              Verified listings, condition summaries and direct owner transactions. No fuss, no hidden costs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/inventory"
                className="rounded-full bg-ink px-8 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-black"
              >
                Browse cars
              </Link>
              <Link
                href="/sell"
                className="rounded-full border border-ink/20 bg-white px-8 py-4 text-base font-semibold text-ink transition hover:-translate-y-0.5 hover:border-bronze hover:text-bronze"
              >
                Sell your car
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {QUICK_CHIPS.map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className="rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-ink/70 transition hover:border-bronze hover:text-bronze"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink/70 transition hover:text-bronze"
            >
              <Stars />
              <span>
                <strong className="text-ink">5.0 on Google</strong> · 52 reviews
              </span>
            </a>
          </div>

          {heroVehicle ? (
            <Link
              href={getVehiclePath(heroVehicle)}
              className="group relative block overflow-hidden rounded-[28px] shadow-[0_24px_64px_rgba(10,15,20,0.16)]"
            >
              <div className="relative aspect-[4/3]">
                <PublicVehicleImage
                  src={getVehicleImage(heroVehicle)}
                  alt={`${heroVehicle.year} ${heroVehicle.make} ${heroVehicle.model} on CarNest`}
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                />
                <ImageWatermark />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[linear-gradient(180deg,transparent,rgba(10,15,20,0.72))] p-6 text-white">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/75">Featured listing</p>
                  <p className="mt-1 text-xl font-semibold">
                    {heroVehicle.year} {heroVehicle.make} {heroVehicle.model}
                  </p>
                </div>
                <p className="text-2xl font-semibold">{formatCurrency(heroVehicle.price)}</p>
              </div>
            </Link>
          ) : null}
        </div>

        <div className="border-y border-ink/5 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5">
            {TRUST_FEATURES.map((feature) => (
              <p key={feature} className="flex items-center gap-2 text-sm font-medium text-ink/75">
                <span className="text-bronze">✓</span>
                {feature}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-bronze">For sale now</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em]">Featured listings</h2>
            </div>
            <Link href="/inventory" className="text-sm font-semibold text-bronze transition hover:text-ink">
              View all cars →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((vehicle) => (
              <Link
                key={vehicle.id}
                href={getVehiclePath(vehicle)}
                className="group overflow-hidden rounded-[24px] border border-ink/5 bg-white shadow-[0_10px_36px_rgba(10,15,20,0.07)] transition hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(10,15,20,0.12)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4DB]">
                  <PublicVehicleImage
                    src={getVehicleImage(vehicle)}
                    alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.variant} exterior photo on CarNest`.replace(/\s+/g, " ").trim()}
                    loading="lazy"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
                  />
                  <ImageWatermark />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">
                    {vehicle.mileage.toLocaleString()} km · {getPublicVehicleLocation(vehicle)}
                  </p>
                  <p className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{formatCurrency(vehicle.price)}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-bronze">Sold with CarNest</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em]">Recently sold</h2>
            </div>
            <Link href="/sold" className="text-sm font-semibold text-bronze transition hover:text-ink">
              View sold cars →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recentlySold.map((vehicle) => (
              <div
                key={vehicle.id}
                className="group overflow-hidden rounded-[24px] border border-ink/5 bg-white shadow-[0_10px_36px_rgba(10,15,20,0.07)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4DB]">
                  <PublicVehicleImage
                    src={getVehicleImage(vehicle)}
                    alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.variant} sold on CarNest`.replace(/\s+/g, " ").trim()}
                    loading="lazy"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
                    Sold
                  </span>
                  <ImageWatermark />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">{vehicle.mileage.toLocaleString()} km</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#F8F6F1] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-bronze">Google reviews</p>
              <h2 className="mt-3 flex flex-wrap items-center gap-3 text-4xl font-semibold tracking-[-0.03em]">
                5.0 <Stars />
              </h2>
              <p className="mt-2 text-ink/60">From 52 reviews on Google</p>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-bronze transition hover:text-ink"
            >
              Read all reviews on Google →
            </a>
          </div>
        </div>

        <div className="reviews-marquee mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <div className="reviews-marquee-track flex w-max gap-5 px-6">
            {[...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS].map((review, index) => (
              <figure
                key={`${review.name}-${index}`}
                aria-hidden={index >= GOOGLE_REVIEWS.length}
                className="w-[20rem] shrink-0 rounded-[24px] border border-ink/5 bg-white p-6 shadow-[0_10px_36px_rgba(10,15,20,0.06)]"
              >
                <Stars />
                <blockquote className="mt-4 leading-7 text-ink/80">“{review.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center justify-between text-sm">
                  <span className="font-semibold">{review.name}</span>
                  <span className="text-ink/45">via Google</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <CommunityHomepageSection />

          <section className="mt-16 overflow-hidden rounded-[32px] bg-ink text-white">
            <div className="grid gap-8 px-6 py-10 md:grid-cols-[minmax(0,1.1fr)_auto] md:items-center md:px-12 md:py-14">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#D8C4AA]">Ready to sell your car?</p>
                <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                  List your car for free today
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-white/65">
                  Reach serious buyers with a listing experience built for trust, speed and direct owner conversations.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-center">
                <Link
                  href="/sell"
                  className="rounded-full bg-white px-8 py-4 text-base font-semibold text-ink transition hover:-translate-y-0.5"
                >
                  List my car
                </Link>
                <p className="text-sm text-white/55">Quick. Easy. Effective.</p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
