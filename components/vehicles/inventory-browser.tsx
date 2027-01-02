"use client";

import { useMemo, useState } from "react";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { VehicleDataSource } from "@/lib/data";
import { Vehicle } from "@/types";
import { translateSpecValue } from "@/lib/i18n";
import { useLang } from "@/lib/use-lang";

interface InventoryFilters {
  make: string;
  transmission: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
}

const initialFilters: InventoryFilters = {
  make: "",
  transmission: "",
  minPrice: "",
  maxPrice: "",
  minYear: "",
  maxYear: ""
};

function toNumber(value: string) {
  return value ? Number(value) : null;
}

function toNumericValue(value: string) {
  return value.replace(/\D+/g, "");
}

export function InventoryBrowser({ vehicles, source }: { vehicles: Vehicle[]; source: VehicleDataSource }) {
  const { lang, t } = useLang();
  const [filters, setFilters] = useState<InventoryFilters>(initialFilters);
  const [mobileFiltersExpanded, setMobileFiltersExpanded] = useState(false);

  const makeOptions = useMemo(
    () => Array.from(new Set(vehicles.map((vehicle) => vehicle.make).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
    [vehicles]
  );
  const transmissionOptions = useMemo(
    () =>
      Array.from(new Set(vehicles.map((vehicle) => vehicle.transmission).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
    [vehicles]
  );

  const filteredVehicles = useMemo(() => {
    const minPrice = toNumber(filters.minPrice);
    const maxPrice = toNumber(filters.maxPrice);
    const minYear = toNumber(filters.minYear);
    const maxYear = toNumber(filters.maxYear);

    return vehicles.filter((vehicle) => {
      if (filters.make && vehicle.make !== filters.make) return false;
      if (filters.transmission && vehicle.transmission !== filters.transmission) return false;
      if (minPrice !== null && vehicle.price < minPrice) return false;
      if (maxPrice !== null && vehicle.price > maxPrice) return false;
      if (minYear !== null && vehicle.year < minYear) return false;
      if (maxYear !== null && vehicle.year > maxYear) return false;
      return true;
    });
  }, [filters, vehicles]);

  function updateFilter<K extends keyof InventoryFilters>(key: K, value: InventoryFilters[K]) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  const activeFilterSummary = useMemo(() => {
    const parts = [
      filters.make || "",
      filters.transmission || "",
      filters.minPrice || filters.maxPrice ? `${t.filterPrice} ${filters.minPrice || t.filterAny}-${filters.maxPrice || t.filterAny}` : "",
      filters.minYear || filters.maxYear ? `${t.filterYear} ${filters.minYear || t.filterAny}-${filters.maxYear || t.filterAny}` : ""
    ].filter(Boolean);

    return parts.length ? parts.join(" · ") : t.filterNone;
  }, [filters, t]);

  return (
    <>
      <div className="sticky top-[86px] z-20 mb-6 rounded-[28px] border border-black/5 bg-white/95 p-4 shadow-panel backdrop-blur-sm sm:mb-8 sm:p-5 md:top-[96px]">
        <div className="md:hidden rounded-[22px] border border-black/5 bg-shell px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.filterKicker}</p>
              <p className="mt-1 text-sm text-ink/62">{activeFilterSummary}</p>
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersExpanded((current) => !current)}
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-white"
            >
              {mobileFiltersExpanded ? t.filterHide : t.filterShow}
            </button>
          </div>
        </div>

        <div className={`${mobileFiltersExpanded ? "mt-4 grid" : "hidden"} gap-3 md:mt-0 md:grid md:grid-cols-3 md:gap-3 xl:grid-cols-6`}>
          <label className="space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.filterMake}</span>
            <select
              value={filters.make}
              onChange={(event) => updateFilter("make", event.target.value)}
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
            >
              <option value="">{t.filterAllMakes}</option>
              {makeOptions.map((make) => (
                <option key={make} value={make}>
                  {make}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.specTransmission}</span>
            <select
              value={filters.transmission}
              onChange={(event) => updateFilter("transmission", event.target.value)}
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
            >
              <option value="">{t.filterAllTypes}</option>
              {transmissionOptions.map((transmission) => (
                <option key={transmission} value={transmission}>
                  {translateSpecValue(lang, transmission)}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.filterMinPrice}</span>
            <input
              value={filters.minPrice}
              onChange={(event) => updateFilter("minPrice", toNumericValue(event.target.value))}
              inputMode="numeric"
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
              placeholder={t.filterAny}
            />
          </label>
          <label className="space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.filterMaxPrice}</span>
            <input
              value={filters.maxPrice}
              onChange={(event) => updateFilter("maxPrice", toNumericValue(event.target.value))}
              inputMode="numeric"
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
              placeholder={t.filterAny}
            />
          </label>
          <label className="space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.filterMinYear}</span>
            <input
              value={filters.minYear}
              onChange={(event) => updateFilter("minYear", toNumericValue(event.target.value))}
              inputMode="numeric"
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
              placeholder={t.filterAny}
            />
          </label>
          <label className="space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-ink/45">{t.filterMaxYear}</span>
            <input
              value={filters.maxYear}
              onChange={(event) => updateFilter("maxYear", toNumericValue(event.target.value))}
              inputMode="numeric"
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
              placeholder={t.filterAny}
            />
          </label>
        </div>
        <div className={`${mobileFiltersExpanded ? "mt-4" : "mt-3 md:mt-4"} flex flex-wrap items-center justify-between gap-3 border-t border-black/5 pt-3 md:pt-4`}>
          <p className="text-sm text-ink/60">
            {t.filterShowing} {filteredVehicles.length} {t.filterOf} {vehicles.length} {t.filterVehicles}
          </p>
          <button
            type="button"
            onClick={() => setFilters(initialFilters)}
            className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-ink transition hover:bg-shell"
          >
            {t.filterReset}
          </button>
        </div>
      </div>

      {vehicles.length ? (
        filteredVehicles.length ? (
          <div className="grid gap-3 sm:gap-4 min-[520px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} compact showOfferActions />
            ))}
          </div>
        ) : (
          <div className="rounded-[32px] border border-dashed border-black/10 bg-white px-8 py-14 text-center shadow-panel">
            <p className="text-lg font-semibold text-ink">{t.filterNoMatch}</p>
            <p className="mt-3 text-sm leading-6 text-ink/60">{t.filterBroaden}</p>
          </div>
        )
      ) : (
        <div className="rounded-[32px] border border-dashed border-black/10 bg-white px-8 py-14 text-center shadow-panel">
          <p className="text-lg font-semibold text-ink">{t.filterNoneYet}</p>
          <p className="mt-3 text-sm leading-6 text-ink/60">{t.filterNewSoon}</p>
        </div>
      )}
    </>
  );
}
