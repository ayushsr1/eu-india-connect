/**
 * Profiles written by advisers in the CMS (Strapi), mapped to the same shape as
 * the static `CONSULTANTS` list. A CMS profile replaces a static entry with the
 * same slug. If the CMS cannot be reached, the static list is used on its own.
 */
import { useEffect, useState } from "react";
import { CONSULTANTS, SECTORS } from "./consultants";

const SECTOR_LABELS = {
  "agri-food": "Agri-food",
  automotive: "Automotive",
  chemicals: "Chemicals",
  "clean-energy": "Clean energy",
  "digital-software": "Digital & software",
  "healthcare-pharma": "Healthcare & pharma",
  "machinery-industrial": "Machinery & industrial",
  "maritime-logistics": "Maritime & logistics",
  "water-environment": "Water & environment",
};

const EU_FLAGS = {
  benelux: "benelux",
  dach: "dach",
  nordics: "nordics",
  franceIberia: "france-iberia",
  italyMed: "italy-med",
  cee: "cee",
};
const INDIA_FLAGS = { indiaNorth: "north", indiaWest: "west", indiaSouth: "south", indiaEast: "east" };

const initialsOf = (name = "") =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join("") || "·";

const safeUrl = (u) => (typeof u === "string" && /^https?:\/\//i.test(u.trim()) ? u.trim() : null);

const flagsToIds = (offer, flags) => Object.entries(flags).filter(([k]) => offer[k]).map(([, id]) => id);

export function profileToConsultant(p) {
  const serviceMap = (p.services ?? [])
    .filter((s) => s.service)
    .map((s) => ({ service: s.service, regions: [...flagsToIds(s, EU_FLAGS), ...flagsToIds(s, INDIA_FLAGS)] }));
  const unique = (xs) => [...new Set(xs)];

  return {
    slug: p.slug,
    fromCms: true,
    kind: p.kind ?? "adviser",
    name: p.name,
    initials: initialsOf(p.name),
    photo: safeUrl(p.photo),
    headline: p.headline ?? "",
    base: {
      city: [p.city, p.countryName].filter(Boolean).join(", ") || "—",
      country: p.countryCode ?? "",
      countryName: p.countryName ?? "",
    },
    languages: (p.languages ?? "").split(",").map((l) => l.trim()).filter(Boolean),
    since: p.since ?? null,
    bio: (p.bio ?? "").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
    sectors: (p.sectors ?? []).map((s) => SECTOR_LABELS[s]).filter((s) => SECTORS.includes(s)),
    regions: unique((p.services ?? []).flatMap((s) => flagsToIds(s, EU_FLAGS))),
    indiaRegions: unique((p.services ?? []).flatMap((s) => flagsToIds(s, INDIA_FLAGS))),
    serviceMap,
    experience: (p.experience ?? []).map((x) => ({
      period: x.period ?? "",
      role: x.role ?? "",
      org: x.organisation ?? "",
      summary: x.summary ?? "",
      tags: (x.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
    })),
    testimonials: (p.testimonials ?? []).map((t) => ({
      quote: t.quote,
      author: t.clientName,
      role: t.clientRole,
      org: t.clientOrganisation,
      verified: t.clientVerified,
    })),
    verification: {
      identity: p.identityStatus === "verified" ? "verified" : "pending",
      identityMethod: p.identityVerificationMethod ?? null,
      identityVerifiedAt: p.identityVerifiedAt ?? null,
      company: { vatId: p.vatId ?? null, lei: p.lei ?? null },
    },
    links: { linkedin: safeUrl(p.linkedin), website: safeUrl(p.website) },
    updatedAt: p.updatedAt ?? null,
  };
}

export function mergeConsultants(cmsProfiles) {
  const fromCms = cmsProfiles.map(profileToConsultant);
  const taken = new Set(fromCms.map((c) => c.slug));
  return [...fromCms, ...CONSULTANTS.filter((c) => !taken.has(c.slug))];
}

const cache = new Map();

/** GET /api/cms with a per-page-load cache. Resolves to null when the CMS is unavailable. */
export function cmsGet(params) {
  const key = new URLSearchParams(params).toString();
  if (!cache.has(key)) {
    cache.set(
      key,
      fetch(`/api/cms?${key}`)
        .then((r) => (r.ok ? r.json() : r.status === 404 ? { data: null } : Promise.reject(new Error(r.status))))
        .then((j) => j.data)
        .catch(() => {
          cache.delete(key);
          return undefined;
        })
    );
  }
  return cache.get(key);
}

/** Generic hook: `{ data, loading, failed }`. `failed` means the CMS could not be reached. */
export function useCms(params) {
  const key = new URLSearchParams(params).toString();
  const [state, setState] = useState({ key: null, data: undefined });
  useEffect(() => {
    let alive = true;
    cmsGet(params).then((data) => alive && setState({ key, data }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const ready = state.key === key;
  return { data: ready ? state.data : undefined, loading: !ready, failed: ready && state.data === undefined };
}

export function useConsultants() {
  const { data, loading } = useCms({ type: "profiles" });
  return { consultants: Array.isArray(data) ? mergeConsultants(data) : CONSULTANTS, loading };
}

export function useConsultant(slug) {
  const { data, loading } = useCms({ type: "profile", slug });
  const fallback = CONSULTANTS.find((c) => c.slug === slug) ?? null;
  return { consultant: data ? profileToConsultant(data) : fallback, loading };
}
