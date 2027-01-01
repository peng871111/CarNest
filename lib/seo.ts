import type { MetadataRoute } from "next";
import type { Vehicle } from "@/types";

export const PUBLIC_SITE_ORIGIN = "https://www.carnest.au";
const LOCAL_SITE_ORIGIN = "http://localhost:3000";

function normalizeOrigin(value?: string) {
  const rawUrl = value?.trim() ?? "";
  if (!rawUrl) return "";

  const urlWithProtocol = rawUrl.startsWith("http://") || rawUrl.startsWith("https://")
    ? rawUrl
    : `https://${rawUrl}`;

  try {
    return new URL(urlWithProtocol).origin;
  } catch {
    return "";
  }
}

function isLocalDevelopmentOrigin(origin: string) {
  try {
    const { hostname } = new URL(origin);
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
  } catch {
    return false;
  }
}

export function getSiteUrl() {
  const configuredOrigin = normalizeOrigin(
    process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL
  );

  if (process.env.NODE_ENV !== "production") {
    if (configuredOrigin && isLocalDevelopmentOrigin(configuredOrigin)) {
      return configuredOrigin;
    }
    return LOCAL_SITE_ORIGIN;
  }

  return PUBLIC_SITE_ORIGIN;
}

export function buildAbsoluteUrl(pathname: string) {
  return new URL(pathname, getSiteUrl()).toString();
}

export function getVehicleSeoLocation(vehicle: Pick<Vehicle, "sellerLocationSuburb" | "sellerLocationState">) {
  return vehicle.sellerLocationSuburb || vehicle.sellerLocationState || "";
}

export function getVehicleSlug(
  vehicle: Pick<Vehicle, "id" | "year" | "make" | "model" | "variant">
) {
  const parts = [vehicle.year, vehicle.make, vehicle.model, vehicle.variant]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return parts ? `${parts}-${vehicle.id}` : vehicle.id;
}

export function getVehiclePath(
  vehicle: Pick<Vehicle, "id" | "year" | "make" | "model" | "variant">
) {
  return `/inventory/${getVehicleSlug(vehicle)}`;
}

export function extractVehicleIdFromSlug(slug: string) {
  const decoded = decodeURIComponent(slug);
  const index = decoded.lastIndexOf("-");
  return index >= 0 ? decoded.slice(index + 1) : decoded;
}

export function getVehicleSeoTitle(
  vehicle: Pick<
    Vehicle,
    "year" | "make" | "model" | "variant" | "price" | "sellerLocationSuburb" | "sellerLocationState"
  >
) {
  const baseTitle = [vehicle.year, vehicle.make, vehicle.model, vehicle.variant].filter(Boolean).join(" ");
  const location = getVehicleSeoLocation(vehicle) || "Melbourne VIC";
  const price = vehicle.price ? ` | $${vehicle.price.toLocaleString("en-AU")}` : "";
  return `${baseTitle} for sale in ${location}${price} | CarNest`;
}

export function getVehicleSeoDescription(
  vehicle: Pick<
    Vehicle,
    | "year"
    | "make"
    | "model"
    | "variant"
    | "bodyType"
    | "fuelType"
    | "transmission"
    | "mileage"    | "price"
    | "sellerLocationSuburb"
    | "sellerLocationState"
  >
) {
  const location = getVehicleSeoLocation(vehicle);
  const summary = [
    vehicle.year,
    vehicle.make,
    vehicle.model,
    vehicle.variant,
    vehicle.bodyType,
    vehicle.fuelType,
    vehicle.transmission,
    `${vehicle.mileage.toLocaleString()} km`,
    vehicle.price ? `$${vehicle.price.toLocaleString("en-AU")}` : ""
  ]
    .filter(Boolean)
    .join(", ");

  return location
    ? `${summary}. Located in ${location}. View photos, vehicle details, and next steps on CarNest.`
    : `${summary}. View photos, vehicle details, and next steps on CarNest.`;
}

export function getRobotsRules(): MetadataRoute.Robots["rules"] {
  return {
    userAgent: "*",
    allow: ["/", "/inventory", "/sold", "/about", "/contact", "/faq", "/how-it-works", "/warehouse", "/sell", "/pricing-advice"],
    disallow: ["/admin", "/seller", "/dashboard", "/login", "/register"]
  };
}
