import { Link } from "react-router-dom";
import { KIND_LABEL, regionLabel, serviceLabel } from "../../content/consultants/consultants";

export function Monogram({ initials, size = "md", className = "" }) {
  const dims = size === "lg" ? "h-28 w-28 text-5xl" : "h-16 w-16 text-3xl";
  return (
    <div
      className={`grid shrink-0 place-items-center border border-ink bg-paper-2 font-display text-ink ${dims} ${className}`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

/** Photo when the adviser has uploaded one, initials otherwise. */
export function Portrait({ consultant: c, size = "md" }) {
  if (!c.photo) return <Monogram initials={c.initials} size={size} />;
  const dims = size === "lg" ? "h-28 w-28" : "h-16 w-16";
  return <img src={c.photo} alt="" loading="lazy" className={`${dims} shrink-0 border border-ink object-cover grayscale-[15%]`} />;
}

export function VerificationStamps({ verification }) {
  const company = verification?.company ?? {};
  const hasCompanyIds = Boolean(company.vatId || company.lei);
  return (
    <div className="flex flex-wrap gap-2">
      <span className={verification?.identity === "verified" ? "stamp-verified" : "stamp-pending"}>
        {verification?.identity === "verified" ? "✓ Identity verified" : "Identity: pending"}
      </span>
      <span className={hasCompanyIds ? "stamp-verified" : "stamp-pending"}>
        {hasCompanyIds ? "Company registered" : "Company: not yet checked"}
      </span>
    </div>
  );
}

export default function ConsultantCard({ consultant: c }) {
  const regions = [...c.regions, ...c.indiaRegions].map(regionLabel);

  return (
    <article className="group border border-ink bg-paper-3 transition-colors hover:bg-paper-2">
      <Link to={`/consultants/${c.slug}`} className="grid gap-6 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-start">
        <Portrait consultant={c} />

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {c.isPlaceholder && <span className="chip">{c.isDraft ? "Draft" : "Sample profile"}</span>}
            {KIND_LABEL[c.kind] && <span className="chip-eu">{KIND_LABEL[c.kind]}</span>}
            <span className="eyebrow">
              {c.base.countryName}
              {c.languages?.length ? ` · ${c.languages.join(", ")}` : ""}
            </span>
          </div>
          <h3 className="mt-2 font-display text-[32px] leading-[1.05] text-ink">{c.name}</h3>
          <p className="mt-1 text-[15px] text-ink-700">{c.headline}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {c.serviceMap.map((m) => (
              <li key={m.service} className="chip-soft">
                {serviceLabel(m.service)}
              </li>
            ))}
          </ul>
          {regions.length > 0 && (
            <p className="mt-3 text-[13px] text-ink-600">
              <span className="eyebrow mr-2">Covers</span>
              {regions.join(" · ")}
            </p>
          )}
          <div className="mt-4">
            <VerificationStamps verification={c.verification} />
          </div>
        </div>

        <span className="hidden self-center font-mono text-[11px] uppercase tracking-wider text-ink-500 transition-transform group-hover:translate-x-1 sm:block">
          Profile →
        </span>
      </Link>
    </article>
  );
}
