import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import EbsiNote from "../../components/ebsi/EbsiNote";
import registry from "../../content/ebsiSchemas.json";

// Business uses first; the credentials EBSI uses to run itself last, folded away.
const SECTIONS = [
  { id: "company", title: "Companies and trade", note: "Who a company is, who may act for it, and the papers that move goods." },
  { id: "work", title: "Work and professions", note: "Licences, qualifications and the right to work in another member state." },
  { id: "person", title: "Personal identity", note: "The identity data an EU Digital Identity wallet carries." },
  { id: "education", title: "Education and skills", note: "Diplomas, transcripts and short courses from European institutions." },
  { id: "other", title: "Other", note: "" },
];
const FIELDS_SHOWN = 8;

const matches = (schema, words) => {
  if (!words.length) return true;
  const text = `${schema.title} ${schema.description} ${schema.fields.join(" ")}`.toLowerCase();
  return words.every((w) => text.includes(w));
};

function Entry({ schema }) {
  const extra = schema.fields.length - FIELDS_SHOWN;
  return (
    <li className="border-b border-rule py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="text-[18px] font-semibold text-ink">{schema.title}</h3>
        {schema.requestable && (
          <Link to={`/tools/id-request?type=${schema.requestable}`} className="link-u shrink-0 text-[15px]">
            Ask someone for this →
          </Link>
        )}
      </div>
      {schema.description && <p className="mt-1 max-w-3xl text-[15px] leading-relaxed text-ink-700">{schema.description}</p>}
      {schema.fields.length > 0 && (
        <p className="mt-2 flex flex-wrap gap-1.5" aria-label="What it contains">
          {schema.fields.slice(0, FIELDS_SHOWN).map((f) => (
            <span key={f} className="rounded bg-ink-50 px-1.5 py-0.5 font-mono text-[12px] text-ink-700">
              {f}
            </span>
          ))}
          {extra > 0 && <span className="px-1 text-[12px] text-ink-500">and {extra} more</span>}
        </p>
      )}
    </li>
  );
}

export default function EbsiCredentials() {
  const [query, setQuery] = useState("");
  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const found = registry.schemas.filter((s) => matches(s, words));
  const plumbing = found.filter((s) => s.category === "trust");
  const fetched = new Date(registry.fetchedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <SEO
        title="Credentials you can check with EBSI | EU-India Connect"
        description="Credential types registered on EBSI, the EU’s blockchain for verifiable documents: company identity, powers of attorney, professional licences and diplomas."
        canonical="https://euindiaconnect.com/tools/ebsi-credentials"
      />
      <div className="wrap py-12 lg:py-16">
        <p className="kicker">Data and tools</p>
        <h1 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">Credentials you can check with EBSI</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
          Every kind of credential registered on EBSI, grouped by what it proves. When you need one from a supplier, buyer or candidate, ask for it in one link.
        </p>
        <EbsiNote className="mt-3 text-ink-500" />

        <label className="mt-8 block max-w-xl">
          <span className="eyebrow mb-1.5 block">Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="field"
            placeholder="e.g. power of attorney, invoice, diploma"
            autoComplete="off"
          />
        </label>

        {SECTIONS.map((section) => {
          const list = found.filter((s) => s.category === section.id);
          if (!list.length) return null;
          return (
            <section key={section.id} aria-labelledby={`h-${section.id}`} className="mt-12">
              <h2 id={`h-${section.id}`} className="border-t-2 border-ink pt-4 text-[22px] font-semibold text-ink">
                {section.title}
              </h2>
              {section.note && <p className="meta mt-1">{section.note}</p>}
              <ul className="mt-2">
                {list.map((s) => (
                  <Entry key={s.schemaId} schema={s} />
                ))}
              </ul>
            </section>
          );
        })}

        {plumbing.length > 0 && (
          <details className="mt-12 border-t-2 border-ink pt-4" open={words.length > 0}>
            <summary className="cursor-pointer text-[18px] font-semibold text-ink">How EBSI itself works ({plumbing.length})</summary>
            <p className="meta mt-1">Credentials EBSI uses to accredit issuers, revoke credentials and run the network. You will rarely ask for these.</p>
            <ul className="mt-2">
              {plumbing.map((s) => (
                <Entry key={s.schemaId} schema={s} />
              ))}
            </ul>
          </details>
        )}

        {found.length === 0 && <p className="mt-10 text-[16px] text-ink-700">Nothing matches “{query}”. Try a shorter word.</p>}

        <p className="meta mt-12">
          From EBSI's{" "}
          <a href={registry.source} target="_blank" rel="noopener noreferrer" className="link-u">
            Trusted Schemas Registry
          </a>
          , as of {fetched}.
        </p>
      </div>
    </>
  );
}
