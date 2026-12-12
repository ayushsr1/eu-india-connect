import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import SEO from "../../components/common/SEO";
import CompanyCheck from "../../components/consultants/CompanyCheck";
import MemberGate from "../../components/membership/MemberGate";
import { useMembership } from "../../utils/membership";
import { Portrait } from "../../components/consultants/ConsultantCard";
import { EU_REGIONS, KIND_LABEL, SERVICES, regionLabel, serviceLabel } from "../../content/consultants/consultants";
import { useCms, useConsultant } from "../../content/consultants/fromCms";
import { formatColumnDate } from "../columns/columnFormat";

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-ink py-12" aria-labelledby={`${id}-h`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-h`} className="display mt-2 text-4xl text-ink md:text-[44px]">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function ServiceMap({ consultant: c }) {
  const euIds = new Set(EU_REGIONS.map((r) => r.id));
  return (
    <ul className="divide-y divide-rule border border-ink bg-paper-3">
      {c.serviceMap.map((m) => {
        const eu = m.regions.filter((r) => euIds.has(r));
        const india = m.regions.filter((r) => !euIds.has(r));
        const blurb = SERVICES.find((s) => s.id === m.service)?.blurb;
        return (
          <li key={m.service} className="grid gap-4 p-5 md:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <p className="text-[16px] font-medium text-ink">{serviceLabel(m.service)}</p>
              {blurb && <p className="mt-1 text-[13px] text-ink-600">{blurb}</p>}
            </div>
            <div>
              <p className="eyebrow mb-2">In the EU</p>
              <div className="flex flex-wrap gap-1.5">
                {eu.length ? eu.map((r) => <span key={r} className="chip-soft">{regionLabel(r)}</span>) : <span className="text-[13px] text-ink-400">—</span>}
              </div>
            </div>
            <div>
              <p className="eyebrow mb-2">In India</p>
              <div className="flex flex-wrap gap-1.5">
                {india.length ? india.map((r) => <span key={r} className="chip-soft">{regionLabel(r)}</span>) : <span className="text-[13px] text-ink-400">—</span>}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function IntroForm({ consultant: c }) {
  const [form, setForm] = useState({ name: "", email: "", organisation: "", service: "", message: "", consent: false });
  const [status, setStatus] = useState({ phase: "idle", text: "" });
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.consent) {
      setStatus({ phase: "error", text: "Please agree to share your details so we can make the introduction." });
      return;
    }
    setStatus({ phase: "loading", text: "" });

    const header = `[Introduction request] Consultant: ${c.name} (${c.slug})${c.isPlaceholder ? " [SAMPLE PROFILE]" : ""}`;
    const service = form.service ? `\nService: ${serviceLabel(form.service)}` : "";
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: form.name,
          email: form.email,
          organisation: form.organisation,
          message: `${header}${service}\n\n${form.message}`,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "We could not send that. Please try again.");
      setStatus({ phase: "done", text: "Request received. We will introduce you, usually within two working days." });
      setForm({ name: "", email: "", organisation: "", service: "", message: "", consent: false });
    } catch (err) {
      setStatus({ phase: "error", text: err.message });
    }
  };

  if (status.phase === "done") {
    return (
      <div className="border border-verified bg-verified-soft p-6 text-verified">
        <p className="display text-3xl">Thank you.</p>
        <p className="mt-2 text-[15px]">{status.text}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="eyebrow mb-1.5 block">Your name</span>
        <input required value={form.name} onChange={(e) => set({ name: e.target.value })} className="field" autoComplete="name" />
      </label>
      <label className="block">
        <span className="eyebrow mb-1.5 block">Work email</span>
        <input required type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} className="field" autoComplete="email" />
      </label>
      <label className="block">
        <span className="eyebrow mb-1.5 block">Organisation</span>
        <input value={form.organisation} onChange={(e) => set({ organisation: e.target.value })} className="field" autoComplete="organization" />
      </label>
      <label className="block">
        <span className="eyebrow mb-1.5 block">What do you need?</span>
        <select value={form.service} onChange={(e) => set({ service: e.target.value })} className="field">
          <option value="">Not sure yet</option>
          {c.serviceMap.map((m) => <option key={m.service} value={m.service}>{serviceLabel(m.service)}</option>)}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="eyebrow mb-1.5 block">Tell us about your situation</span>
        <textarea required rows={5} value={form.message} onChange={(e) => set({ message: e.target.value })} className="field" placeholder="What you make or fund, which market you want to enter, and by when." />
      </label>
      <label className="flex items-start gap-3 text-[13px] text-ink-700 sm:col-span-2">
        <input type="checkbox" checked={form.consent} onChange={(e) => set({ consent: e.target.checked })} className="mt-0.5 h-4 w-4 accent-[#15130F]" />
        <span>
          I agree that EU-India Connect stores these details and shares them with this consultant so they can reply. See the{" "}
          <Link to="/privacy-policy" className="link-u">privacy policy</Link>.
        </span>
      </label>
      {status.phase === "error" && <p className="border border-saffron-700 bg-saffron-50 px-4 py-3 text-sm text-saffron-800 sm:col-span-2">{status.text}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status.phase === "loading"} className="btn-saffron disabled:opacity-60">
          {status.phase === "loading" ? "Sending…" : "Request an introduction"}
        </button>
      </div>
    </form>
  );
}

function ProfileColumns({ slug }) {
  const { data } = useCms({ type: "columns", author: slug, limit: 6 });
  if (!Array.isArray(data) || data.length === 0) return null;
  return (
    <Section id="columns" eyebrow="Columns" title="Writing">
      <ul className="divide-y divide-rule border-y border-ink">
        {data.map((col) => (
          <li key={col.slug}>
            <Link to={`/columns/${col.slug}`} className="group grid gap-2 py-5 md:grid-cols-[10rem_1fr_auto] md:items-baseline">
              <span className="eyebrow">{formatColumnDate(col.publishedAt)}</span>
              <span>
                <span className="font-display text-[26px] leading-tight text-ink group-hover:text-saffron-700">{col.title}</span>
                {col.description && <span className="mt-1 block text-[15px] text-ink-700">{col.description}</span>}
              </span>
              <span className="hidden font-mono text-[11px] uppercase tracking-wider text-ink-500 md:block" aria-hidden="true">Read →</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function ConsultantProfile() {
  const { slug } = useParams();
  const { consultant: c, loading } = useConsultant(slug);
  const membership = useMembership();
  if (!c && loading) {
    return (
      <div className="wrap py-24" aria-busy="true">
        <p className="eyebrow">Loading profile…</p>
      </div>
    );
  }
  if (!c) return <Navigate to="/consultants" replace />;

  const company = c.verification?.company ?? {};
  const hasCompanyIds = Boolean(company.vatId || company.lei);
  const checks = [
    {
      label: "Identity and documents",
      source: "DigiLocker (India) · EBSI (EU)",
      done: c.verification.identity === "verified",
      note: c.verification.identity === "verified" ? "Identity confirmed from government-issued records." : "Not yet connected. Verification opens as members are onboarded.",
    },
    {
      label: "Company registration",
      source: "EU VIES · GLEIF",
      done: hasCompanyIds,
      note: hasCompanyIds ? "Registration identifiers supplied. Run the live check." : "No VAT number or LEI on file yet.",
    },
    {
      label: "Client testimonials",
      source: "Written consent",
      done: c.testimonials.length > 0,
      note: c.testimonials.length ? `${c.testimonials.length} published with consent.` : "None published yet.",
    },
  ];
  const doneCount = checks.filter((x) => x.done).length;

  return (
    <>
      <SEO
        title={c.isDraft ? `${c.name} (draft)` : c.isPlaceholder ? "Sample consultant profile" : `${c.name}, ${c.headline}`}
        description={c.bio[0] || c.headline}
        canonical={`https://euindiaconnect.com/consultants/${c.slug}`}
        noindex={c.isPlaceholder}
      />

      {c.isPlaceholder && (
        <div className="border-b border-ink bg-saffron-100">
          <div className="wrap flex flex-wrap items-center gap-x-4 gap-y-1 py-3 text-[13px] text-ink-800">
            {c.isDraft ? (
              <>
                <span className="chip">Draft for review</span>
                <span>A private preview prepared for {c.name}. Not published. Anything marked “to be confirmed” is filled in only with her approval.</span>
              </>
            ) : (
              <>
                <span className="chip">Sample profile</span>
                <span>The details below are placeholders until the consultant confirms their own. Nothing here is a claim about a real person.</span>
              </>
            )}
          </div>
        </div>
      )}

      <header>
        <div className="wrap py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="eyebrow mb-8">
            <Link to="/consultants" className="hover:text-ink">Advisers</Link> <span className="mx-1">/</span> Profile
          </nav>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end lg:col-span-8">
              <Portrait consultant={c} size="lg" />
              <div>
                {KIND_LABEL[c.kind] && <span className="chip-eu mb-3">{KIND_LABEL[c.kind]}</span>}
                <p className="eyebrow">{c.base.countryName}{c.languages?.length ? ` · ${c.languages.join(", ")}` : ""}</p>
                <h1 className="display mt-2 text-[clamp(2.5rem,6vw,4.75rem)] text-ink">{c.name}</h1>
                <p className="mt-3 max-w-2xl text-[18px] text-ink-700">{c.headline}</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4">
              <a href="#verification" className="block border border-ink bg-paper-3 p-4 transition-colors hover:bg-paper-2" aria-label="Verification record, jump to details">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow !text-ink">Verification record</span>
                  <span className="font-mono text-[11px] tabular text-ink-600">{doneCount} of {checks.length} complete</span>
                </div>
                <div className="mt-3 grid gap-1" style={{ gridTemplateColumns: `repeat(${checks.length}, 1fr)` }} aria-hidden="true">
                  {checks.map((x) => <span key={x.label} className={`h-1.5 ${x.done ? "bg-verified" : "bg-rule"}`} />)}
                </div>
                <ul className="mt-3 space-y-1 text-[13px]">
                  {checks.map((x) => (
                    <li key={x.label} className={`flex items-center gap-2 ${x.done ? "text-ink" : "text-ink-500"}`}>
                      <span className={`font-mono ${x.done ? "text-verified" : ""}`} aria-hidden="true">{x.done ? "✓" : "○"}</span>
                      {x.label}
                    </li>
                  ))}
                </ul>
              </a>
              <a href="#intro" className="btn-ink w-full justify-center">Request an introduction ↓</a>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap">
        <nav aria-label="On this page" className="sticky top-[68px] z-30 -mx-5 flex gap-6 overflow-x-auto border-y border-ink bg-paper px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] sm:-mx-8 sm:px-8">
          {[["verification", "Verification"], ["services", "Services & regions"], ["experience", "Experience"], ["testimonials", "Testimonials"], ["about", "About"], ...(c.fromCms ? [["columns", "Writing"]] : []), ["intro", "Contact"]].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 text-ink-600 hover:text-ink">{label}</a>
          ))}
        </nav>

        <Section id="verification" eyebrow="01 · Verification" title="What has been checked">
          <div className="grid gap-8 lg:grid-cols-12">
            <ul className="divide-y divide-rule border border-ink bg-paper-3 lg:col-span-6">
              {checks.map((row) => (
                <li key={row.label} className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-[15px] font-medium text-ink">{row.label}</p>
                    <p className="eyebrow mt-1">{row.source}</p>
                    <p className="mt-2 text-[13px] text-ink-600">{row.note}</p>
                  </div>
                  <span className={row.done ? "stamp-verified shrink-0" : "stamp-pending shrink-0"}>
                    {row.done ? "✓ Done" : "Pending"}
                  </span>
                </li>
              ))}
            </ul>
            <div className="border border-ink bg-paper-3 p-6 lg:col-span-6">
              <p className="eyebrow">Check any company, live</p>
              <p className="mb-5 mt-2 text-[14px] text-ink-700">
                {hasCompanyIds ? "Run the registers against this adviser's company." : "Ask a consultant for their VAT number or LEI, then confirm it here."}
              </p>
              <CompanyCheck defaultVat={company.vatId ?? ""} defaultLei={company.lei ?? ""} defaultCountry={c.base.country} />
            </div>
          </div>
        </Section>

        <Section id="services" eyebrow="02 · Services & regions" title="What they do, and where">
          {c.serviceMap.length ? (
            <ServiceMap consultant={c} />
          ) : (
            <p className="max-w-prose text-ink-700">Services and regions to be confirmed.</p>
          )}
        </Section>

        <Section id="experience" eyebrow="03 · Experience" title="Track record">
          {c.experience.length === 0 && <p className="max-w-prose text-ink-700">Track record to be added.</p>}
          <ol className="border-l border-ink">
            {c.experience.map((x, i) => (
              <li key={i} className="relative grid gap-2 pb-10 pl-8 last:pb-0 md:grid-cols-[11rem_1fr]">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 bg-saffron" aria-hidden="true" />
                <p className="eyebrow pt-1">{x.period}</p>
                <div>
                  <h3 className="font-display text-[28px] leading-tight text-ink">{x.role}</h3>
                  <p className="mt-0.5 text-[15px] font-medium text-ink-700">{x.org}</p>
                  <p className="mt-3 max-w-2xl text-[15px] text-ink-700">{x.summary}</p>
                  {x.tags?.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{x.tags.map((t) => <span key={t} className="chip-soft">{t}</span>)}</div>}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="testimonials" eyebrow="04 · Testimonials" title="What clients say">
          {c.testimonials.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {c.testimonials.map((t, i) => (
                <figure key={i} className="flex flex-col justify-between border border-ink bg-paper-3 p-7">
                  <blockquote className="font-display text-[26px] leading-snug text-ink">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-rule pt-4">
                    <div>
                      <p className="text-[15px] font-medium text-ink">{t.author}</p>
                      <p className="text-[13px] text-ink-600">{[t.role, t.org, t.country].filter(Boolean).join(" · ")}</p>
                    </div>
                    {t.verified ? <span className="stamp-verified">Client verified</span> : <span className="stamp-pending">Unverified</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-ink-400 bg-paper-3 p-8">
              <p className="display text-3xl text-ink">No public testimonials yet.</p>
              <p className="mt-3 max-w-2xl text-[15px] text-ink-700">
                We only publish a testimonial with the client's written consent, and we show whether the client has been verified. An empty section is better than an invented one.
              </p>
            </div>
          )}
        </Section>

        <Section id="about" eyebrow="05 · About" title="In their own words">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 text-[17px] leading-relaxed text-ink-800 lg:col-span-7">
              {c.bio.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <dl className="grid h-fit gap-5 border border-ink bg-paper-3 p-6 lg:col-span-5">
              <div><dt className="eyebrow">Based in</dt><dd className="mt-1 text-[16px]">{c.base.city}</dd></div>
              <div><dt className="eyebrow">Sectors</dt><dd className="mt-2 flex flex-wrap gap-1.5">{c.sectors.length ? c.sectors.map((s) => <span key={s} className="chip-soft">{s}</span>) : <span className="text-ink-700">To be confirmed</span>}</dd></div>
              <div><dt className="eyebrow">Languages</dt><dd className="mt-1 text-[16px]">{c.languages.join(", ")}</dd></div>
              {c.since && <div><dt className="eyebrow">Working on this corridor since</dt><dd className="mt-1 text-[16px]">{c.since}</dd></div>}
              {(c.links?.linkedin || c.links?.website) && (
                <div>
                  <dt className="eyebrow">Elsewhere</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4 text-[16px]">
                    {c.links.linkedin && <a href={c.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-u">LinkedIn ↗</a>}
                    {c.links.website && <a href={c.links.website} target="_blank" rel="noopener noreferrer" className="link-u">Website ↗</a>}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </Section>

        {c.fromCms && <ProfileColumns slug={c.slug} />}

        <Section id="intro" eyebrow="06 · Contact" title="Request an introduction">
          <div className="grid gap-10 lg:grid-cols-12">
            <p className="text-[16px] leading-relaxed text-ink-700 lg:col-span-4">
              We pass your request to the consultant with the context you give us, and reply to you by email. Your details are stored in our contact list, as described in the privacy policy.
            </p>
            <div className="lg:col-span-8">
              {membership.isMember ? (
                <IntroForm consultant={c} />
              ) : (
                <MemberGate
                  membership={membership}
                  title={`Members are introduced to ${c.name} directly.`}
                  detail="Tell us what you need and we pass it on with your context, usually within two working days. The profile, verification and writing stay open to everyone."
                  benefits={["Direct introductions to advisers", "Every EU funding call, with daily alerts", "Unlimited company checks", "Every column in full"]}
                />
              )}
            </div>
          </div>
        </Section>
      </div>
    </>
  );
}
