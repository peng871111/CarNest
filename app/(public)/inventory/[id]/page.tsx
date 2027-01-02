import Link from "next/link";
import { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, permanentRedirect } from "next/navigation";
import ReactDOM from "react-dom";
import { getSellerTrustInfo, listPublishedVehicles } from "@/lib/data";
import { getPublicVehicleById } from "@/lib/public-vehicle-data-server";
import { formatCalendarDate, formatCurrency, formatMonthYear, getVehicleDisplayReference } from "@/lib/utils";
import { getVehicleDetailImage, getVehicleGallery, getVehicleGalleryThumbnails } from "@/lib/permissions";
import { buildAbsoluteUrl, extractVehicleIdFromSlug, getVehiclePath, getVehicleSeoDescription, getVehicleSeoTitle, getVehicleSlug } from "@/lib/seo";
import { VehicleViewTracker } from "@/components/analytics/vehicle-view-tracker";
import { ListingBadge } from "@/components/vehicles/listing-badge";
import { ListingSummary } from "@/components/vehicles/listing-summary";
import { FinanceCalculator } from "@/components/vehicles/finance-calculator";
import { MobileVehicleQuickActions } from "@/components/vehicles/mobile-vehicle-quick-actions";
import { SellerVehicleStatusBadge } from "@/components/vehicles/seller-vehicle-status-badge";
import { VehicleGallery } from "@/components/vehicles/vehicle-gallery";
import { VehicleReportAccess } from "@/components/vehicles/vehicle-report-access";
import { SaveVehicleButton } from "@/components/vehicles/save-vehicle-button";
import { TakeActionPanel } from "@/components/vehicles/take-action-panel";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { translateSpecValue } from "@/lib/i18n";
import { getServerDict } from "@/lib/i18n-server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;

  try {
    const vehicle = await getPublicVehicleById(extractVehicleIdFromSlug(id));
    if (!vehicle || vehicle.deleted) {
      return {
        title: "Vehicle for sale",
        description: "Browse vehicle details, images, and next steps on CarNest.",
        robots: {
          index: false,
          follow: false
        }
      };
    }

    return {
      title: {
        absolute: getVehicleSeoTitle(vehicle)
      },
      description: getVehicleSeoDescription(vehicle),
      alternates: {
        canonical: buildAbsoluteUrl(getVehiclePath(vehicle))
      },
      openGraph: {
        title: getVehicleSeoTitle(vehicle),
        description: getVehicleSeoDescription(vehicle),
        url: buildAbsoluteUrl(getVehiclePath(vehicle)),
        siteName: "CarNest",
        type: "website",
        images: [
          {
            url: getVehicleDetailImage(vehicle),
            alt: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.variant} exterior photo on CarNest`.replace(/\s+/g, " ").trim()
          }
        ]
      },
      twitter: {
        card: "summary_large_image",
        title: getVehicleSeoTitle(vehicle),
        description: getVehicleSeoDescription(vehicle),
        images: [getVehicleDetailImage(vehicle)]
      }
    };
  } catch {
    return {
      title: "Vehicle for sale",
      description: "Browse vehicle details, images, and next steps on CarNest."
    };
  }
}

export default async function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let vehicle = null;
  let headerStore: Awaited<ReturnType<typeof headers>> | null = null;

  try {
    vehicle = await getPublicVehicleById(extractVehicleIdFromSlug(id));
    headerStore = await headers();
  } catch {
    return (
      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="rounded-[32px] border border-black/5 bg-white p-8 shadow-panel">
          <Link href="/inventory" className="inline-flex text-sm font-medium text-ink/55 transition hover:text-bronze">
            ← Back to inventory
          </Link>
          <h1 className="mt-6 font-display text-4xl text-ink">Live data is temporarily unavailable</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/65">
            We’re having trouble loading live data right now. Please check your connection and try again.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/inventory/${id}`} className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white">
              Retry
            </Link>
            <Link
              href="/inventory"
              className="rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-ink transition hover:border-bronze hover:text-bronze"
            >
              Browse inventory
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!vehicle || vehicle.deleted || vehicle.status !== "approved" || (vehicle.sellerStatus !== "ACTIVE" && vehicle.sellerStatus !== "UNDER_OFFER")) notFound();
  if (id !== getVehicleSlug(vehicle)) {
    permanentRedirect(getVehiclePath(vehicle));
  }

  const { lang, t } = await getServerDict();
  const sellerTrust = await getSellerTrustInfo(vehicle.ownerUid);
  const vehicleImages = getVehicleGallery(vehicle);
  const vehicleThumbnails = getVehicleGalleryThumbnails(vehicle);
  const primaryImage = vehicleImages[0];
  if (primaryImage) {
    ReactDOM.preload(primaryImage, { as: "image" });
  }
  const isCarnestManaged = Boolean(vehicle.isManagedByCarnest);
  const { vehicles: publishedVehicles } = await listPublishedVehicles();
  const moreVehicles = publishedVehicles
    .filter((candidate) => candidate.id !== vehicle.id)
    .sort((left, right) => {
      const leftScore = Number(left.make === vehicle.make) + Number(left.bodyType === vehicle.bodyType);
      const rightScore = Number(right.make === vehicle.make) + Number(right.bodyType === vehicle.bodyType);
      return rightScore - leftScore;
    })
    .slice(0, 3);
  const trustSignals =
    vehicle.listingType === "warehouse"
      ? [t.trustWarehouse, t.trustInspection, t.trustPresented]
      : [t.trustPrivateSeller, t.trustSellerManaged];
  const locationSummary = vehicle.sellerLocationSuburb || vehicle.sellerLocationState || "Australia";
  const summaryFields = [
    [t.specListingMode, vehicle.listingType === "warehouse" ? t.warehouseVehicle : t.onlineListing],
    [t.specYear, String(vehicle.year)],
    [t.specMake, vehicle.make],
    [t.specModel, vehicle.model],
    [t.specVariant, vehicle.variant],
    [t.specPrice, formatCurrency(vehicle.price)],
    [t.specMileage, `${vehicle.mileage.toLocaleString()} km`]
  ];
  const listingDetails = [
    [t.specRegistration, vehicle.rego],
    [t.specVin, vehicle.vin],
    [t.specTransmission, translateSpecValue(lang, vehicle.transmission)],
    [t.specFuel, translateSpecValue(lang, vehicle.fuelType)],
    [t.specDrivetrain, translateSpecValue(lang, vehicle.drivetrain)],
    [t.specBody, translateSpecValue(lang, vehicle.bodyType)],
    [t.specColour, translateSpecValue(lang, vehicle.colour)],
    [t.specServiceHistory, translateSpecValue(lang, vehicle.serviceHistory)],
    [t.specKeys, translateSpecValue(lang, vehicle.keyCount)],
    [t.specRegoExpiry, vehicle.regoExpiry ? formatCalendarDate(vehicle.regoExpiry) : ""],
    [t.specSellerSuburb, vehicle.sellerLocationSuburb ?? ""],
    [t.specPostcode, vehicle.sellerLocationPostcode ?? ""],
    [t.specSellerState, vehicle.sellerLocationState ?? ""],
    [t.specVehicleId, getVehicleDisplayReference(vehicle)]
  ].filter(([, value]) => Boolean(value));
  const publicLocation = vehicle.sellerLocationSuburb || vehicle.sellerLocationState || "";
  const vehicleVideoTitle = [vehicle.year, vehicle.make, vehicle.model, vehicle.variant].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  const vehicleVideoUrl = vehicle.videoUrl?.trim() ?? "";
  const vehicleSummaryCard = (
    <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
      <div className="flex flex-wrap gap-2">
        <ListingBadge vehicle={vehicle} />
        {vehicle.sellerStatus === "UNDER_OFFER" ? <SellerVehicleStatusBadge status={vehicle.sellerStatus} /> : null}
      </div>
      <h1 className="mt-2 font-display text-4xl text-ink">
        {vehicle.year} {vehicle.make} {vehicle.model}
      </h1>
      <p className="mt-2 text-lg text-ink/60">{vehicle.variant}</p>
      <p className="mt-3 text-sm leading-6 text-ink/52">
        {t.privateSale}
        <br />
        {t.privateSaleLine1}
        <br />
        {t.privateSaleLine2}
      </p>
      <div className="mt-6">
        <p className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.askingPrice}</p>
        <p className="mt-2 text-3xl font-semibold text-ink">{formatCurrency(vehicle.price)}</p>
      </div>
      <VehicleReportAccess
        vehicleId={vehicle.id}
        reportAvailable={vehicle.vehicleReportAvailable}
        generatedAt={vehicle.vehicleReportGeneratedAt}
        reportSummary={vehicle.vehicleReportSummary}
        compact
      />
      <div className="mt-6">
        <ListingSummary vehicle={vehicle} lang={lang} />
      </div>
    </div>
  );
  const vehicleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: [vehicle.year, vehicle.make, vehicle.model, vehicle.variant].filter(Boolean).join(" "),
    brand: {
      "@type": "Brand",
      name: vehicle.make
    },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: vehicle.mileage,
      unitCode: "KMT"
    },
    fuelType: vehicle.fuelType,
    vehicleTransmission: vehicle.transmission,
    color: vehicle.colour,
    bodyType: vehicle.bodyType,
    image: vehicleImages,
    url: buildAbsoluteUrl(getVehiclePath(vehicle)),
    description: getVehicleSeoDescription(vehicle),
    ...(publicLocation ? { areaServed: publicLocation } : {}),
    offers: {
      "@type": "Offer",
      price: vehicle.price,
      priceCurrency: "AUD",
      availability: vehicle.sellerStatus === "UNDER_OFFER" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
      url: buildAbsoluteUrl(getVehiclePath(vehicle))
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleStructuredData) }}
      />
      <VehicleViewTracker
        vehicleId={vehicle.id}
        sellerOwnerUid={vehicle.ownerUid}
        listingType={vehicle.listingType}
        country={headerStore?.get("x-vercel-ip-country") ?? ""}
        state={headerStore?.get("x-vercel-ip-country-region") ?? ""}
        city={headerStore?.get("x-vercel-ip-city") ?? ""}
      />
      <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/inventory" className="inline-flex text-sm font-medium text-ink/55 transition hover:text-bronze">
              ← {t.backToInventory}
            </Link>
            {vehicleVideoUrl ? (
              <a
                href={vehicleVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-sm font-semibold text-bronze transition hover:text-bronze/80"
              >
                Watch {vehicleVideoTitle} video clip here
              </a>
            ) : null}
          </div>
          <MobileVehicleQuickActions
            vehicleId={vehicle.id}
            price={vehicle.price}
            canBookInspection={vehicle.listingType === "warehouse"}
          />
          <VehicleGallery
            images={vehicleImages}
            thumbnails={vehicleThumbnails}
            altBase={`${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.variant}`.replace(/\s+/g, " ").trim()}
            showMainImageArrows
          />
          <div className="lg:hidden">
            {vehicleSummaryCard}
          </div>
          <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {summaryFields.map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs uppercase tracking-[0.25em] text-ink/45">{label}</p>
                  <p className="mt-2 text-base text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.25em] text-bronze">{t.listingDetails}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {listingDetails.map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs uppercase tracking-[0.22em] text-ink/45">{label}</p>
                  <p className="mt-2 text-sm text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.25em] text-bronze">{t.sellerMgmtStatus}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {vehicle.sellerStatus === "UNDER_OFFER" ? <SellerVehicleStatusBadge status={vehicle.sellerStatus} /> : null}
              <span className="rounded-full border border-black/10 bg-shell px-3 py-2 text-xs font-medium text-ink/72">
                {vehicle.listingType === "warehouse" ? t.warehouseManaged : t.privateSellerManaged}
              </span>
              {trustSignals.map((signal) => (
                <span
                  key={signal}
                  className="rounded-full border border-black/10 bg-shell px-3 py-2 text-xs font-medium text-ink/72"
                >
                  {signal}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
            <h2 className="text-xl font-semibold text-ink">{t.descriptionHeading}</h2>
            <p className="mt-4 whitespace-pre-line text-ink/70">{vehicle.description}</p>
          </div>
          {isCarnestManaged ? (
            <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
              <p className="text-xs uppercase tracking-[0.25em] text-bronze">{t.managementStatus}</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">{t.carnestManagedVehicle}</h2>
              <p className="mt-5 text-sm leading-6 text-ink/65">
                {t.carnestManagedText}
              </p>
            </div>
          ) : (
            <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
              <p className="text-xs uppercase tracking-[0.25em] text-bronze">{t.sellerTrust}</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">{t.sellerInfo}</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.sellerType}</p>
                  <p className="mt-2 text-base text-ink">{translateSpecValue(lang, sellerTrust.sellerType)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.memberSince}</p>
                  <p className="mt-2 text-base text-ink">{formatMonthYear(sellerTrust.memberSince)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.vehiclesSoldThrough}</p>
                  <p className="mt-2 text-base text-ink">{sellerTrust.vehiclesSoldCount}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-ink/65">
                {t.sellerPrivacy} {locationSummary}.
              </p>
            </div>
          )}
        </section>
        <aside className="space-y-6">
          <div className="hidden lg:block">
            {vehicleSummaryCard}
          </div>
          <SaveVehicleButton vehicleId={vehicle.id} />
          <TakeActionPanel vehicle={vehicle} />
          <p className="px-2 text-xs leading-5 text-ink/50">
            {t.noPressure}
          </p>
          <FinanceCalculator defaultVehiclePrice={vehicle.price} />
        </aside>
      </div>

      <section className="mt-16 rounded-[28px] border border-black/5 bg-white p-6 shadow-panel">
        <p className="text-xs uppercase tracking-[0.25em] text-bronze">{t.whyCarnest}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[t.why1, t.why2, t.why3, t.why4].map((item) => (
            <p key={item} className="text-sm leading-6 text-ink/72">
              <span className="mr-2 text-ink/72">✔</span>
              {item}
            </p>
          ))}
        </div>
      </section>

      {moreVehicles.length ? (
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-bronze">{t.moreKicker}</p>
              <h2 className="mt-2 text-3xl font-semibold text-ink">{t.moreTitle}</h2>
            </div>
            <Link href="/inventory" className="text-sm font-medium text-ink/65 transition hover:text-bronze">
              {t.browseAllVehicles}
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {moreVehicles.map((candidate) => (
              <VehicleCard key={candidate.id} vehicle={candidate} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
