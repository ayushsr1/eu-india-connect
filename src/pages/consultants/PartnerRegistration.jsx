import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { apiJson, getToken } from "../../utils/api";
import { useHydrated } from "../../utils/hydration";
import { EU_REGIONS, INDIA_REGIONS } from "../../content/consultants/consultants";
import {
  LIMITS,
  PARTNER_COUNTRIES,
  PARTNER_SECTORS,
  PARTNER_SERVICES,
  validatePartnerRegistration,
} from "../../../api/_lib/partner-registration.js";

const HERE = "/consultants/register";
const emptyRole = () => ({ period: "", role: "", organisation: "", summary: "" });

function accountEmail() {
  try {
    const token = getToken();
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.email === "string" ? payload.email : "";
  } catch {
    return "";
  }
}

const initialForm = () => ({
  name: "",
  headline: "",
  city: "",
  countryCode: "",
  languages: "",
  since: "",
  bio: "",
  sectors: [],
  services: {},
  experience: [emptyRole()],
  linkedin: "",
  website: "",
  vatId: "",
  lei: "",
  contactEmail: accountEmail(),
  contactPhone: "",
  consentAccuracy: false,
  consentPublish: false,
});

const toPayload = (form) => ({
  ...form,
  services: PARTNER_SERVICES.filter(([id]) => form.services[id]).map(([service]) => ({ service, regions: form.services[service] })),
});

function Field({ name, label, hint, error, required, children }) {
  return (
    <label className="block" data-field={name}>
      <span className="eyebrow mb-1.5 block">
        {label}
        {required ? <span className="text-saffron-700"> *</span> : <span className="font-normal normal-case tracking-normal text-ink-500"> (optional)</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[13px] text-ink-500">{hint}</span>}
      {error && <span className="mt-1 block text-[13px] text-saffron-800" role="alert">{error}</span>}
    </label>
  );
}

function Group({ name, legend, hint, error, children }) {
  return (
    <fieldset data-field={name}>
      <legend className="eyebrow mb-1.5">
        {legend}
        <span className="text-saffron-700"> *</span>
      </legend>
      {hint && <p className="mb-3 text-[13px] text-ink-500">{hint}</p>}
      {children}
      {error && <p className="mt-2 text-[13px] text-saffron-800" role="alert">{error}</p>}
    </fieldset>
  );
}

function Step({ number, title, children }) {
  return (
    <section className="border-t border-ink py-10">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">{number}</p>
          <h2 className="display mt-1 text-3xl text-ink">{title}</h2>
        </div>
        <div className="grid gap-5 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function Notice({ title, children }) {
  return (
    <div className="wrap py-16">
      <div className="max-w-2xl border border-ink bg-paper-3 p-8">
        <h2 className="display text-4xl text-ink">{title}</h2>
        <div className="mt-4 grid gap-4 text-[16px] text-ink-700">{children}</div>
      </div>
    </div>
  );
}

export default function PartnerRegistration() {
  const hydrated = useHydrated();
  const [phaseState, setPhase] = useState(() => (getToken() ? "checking" : "signed-out"));
  // The page is prerendered signed out; a signed-in visitor's state shows once it has hydrated.
  const phase = hydrated ? phaseState : "signed-out";
  const [registration, setRegistration] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const loadStatus = () =>
    apiJson("/api/partners/registration", { auth: true })
      .then((data) => {
        setRegistration(data);
        setPhase(data.status === "in_review" || data.status === "published" ? data.status : "form");
      })
      .catch((err) => setPhase(err.status === 401 ? "signed-out" : "unavailable"));

  useEffect(() => {
    if (getToken()) loadStatus();
  }, []);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const toggleSector = (id) =>
    set("sectors", form.sectors.includes(id) ? form.sectors.filter((s) => s !== id) : [...form.sectors, id]);
  const toggleService = (id) => {
    const services = { ...form.services };
    if (services[id]) delete services[id];
    else services[id] = [];
    set("services", services);
  };
  const toggleRegion = (service, region) => {
    const regions = form.services[service];
    set("services", {
      ...form.services,
      [service]: regions.includes(region) ? regions.filter((r) => r !== region) : [...regions, region],
    });
  };
  const setRole = (i, key, value) => set("experience", form.experience.map((x, j) => (j === i ? { ...x, [key]: value } : x)));

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    const payload = toPayload(form);
    const { errors: found } = validatePartnerRegistration(payload);
    if (found) {
      setErrors(found);
      setMessage("Some details are missing or need correcting. They are marked below.");
      document.querySelector(`[data-field="${Object.keys(found)[0]}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});
    setPhase("sending");
    try {
      await apiJson("/api/partners/register", { method: "POST", body: payload, auth: true });
      setRegistration({ status: "in_review", submittedAt: new Date().toISOString() });
      setPhase("in_review");
      window.scrollTo(0, 0);
    } catch (err) {
      if (err.status === 409) {
        await loadStatus();
        return;
      }
      setPhase("form");
      setErrors(err.data?.fields ?? {});
      setMessage(
        err.status === 401
          ? "Your sign-in has expired. Sign in again in a new tab, then press Submit again. Your answers are kept here."
          : err.message
      );
    }
  };

  const regionChoices = (service) => (
    <div className="mt-3 grid gap-3 border-l-2 border-eu-200 pl-4 sm:grid-cols-2">
      {[["Europe", EU_REGIONS], ["India", INDIA_REGIONS]].map(([title, regions]) => (
        <div key={title}>
          <p className="text-[12px] font-semibold uppercase tracking-wider text-ink-500">{title}</p>
          <div className="mt-1.5 grid gap-1">
            {regions.map((r) => (
              <label key={r.id} className="flex items-center gap-2 text-[14px] text-ink-800">
                <input type="checkbox" checked={form.services[service].includes(r.id)} onChange={() => toggleRegion(service, r.id)} />
                {r.label} <span className="text-ink-500">{r.note}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <SEO
        title="Register as a partner"
        description="Advisers working between Europe and India can register for a free EU–India Connect profile. Every profile is reviewed before it is published."
        canonical={`https://euindiaconnect.com${HERE}`}
      />

      <header className="border-b border-ink">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">For advisers · Free</p>
            <h1 className="display mt-2 text-5xl text-ink md:text-6xl">Register as a partner</h1>
            <p className="mt-5 max-w-2xl text-[17px] text-ink-700">
              Tell clients what you do, where you do it, and what you have done before. Registration is free.
              Your profile stays private until our editors have reviewed and published it.
            </p>
          </div>
          <ol className="grid gap-3 text-[15px] text-ink-700 lg:col-span-5">
            {[
              ["1", "You fill in your profile.", "It takes about 15 minutes."],
              ["2", "We review it.", "We may contact you to confirm your identity, your company and your experience."],
              ["3", "We publish it.", "Only then does it appear in the directory. You will hear from us either way."],
            ].map(([n, title, text]) => (
              <li key={n} className="flex gap-3 border border-rule bg-white p-4">
                <span className="font-mono text-eu-700">{n}</span>
                <span><strong className="text-ink">{title}</strong> {text}</span>
              </li>
            ))}
          </ol>
        </div>
      </header>

      {phase === "checking" && (
        <div className="wrap py-16" aria-busy="true"><p className="eyebrow">Checking your account…</p></div>
      )}

      {phase === "signed-out" && (
        <Notice title="Start with a free account">
          <p>
            Registrations are linked to an EU–India Connect account, so that only you can send one in your name and we
            can reach you about it. The account is free.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={`/auth?mode=signup&persona=consultant&next=${encodeURIComponent(HERE)}`} className="btn-ink">Create a free account</Link>
            <Link to={`/auth?mode=login&next=${encodeURIComponent(HERE)}`} className="btn-line">Sign in</Link>
          </div>
        </Notice>
      )}

      {phase === "unavailable" && (
        <Notice title="Registration is not available right now">
          <p>We could not reach the registration service. Try again later, or write to us and we will set up your profile with you.</p>
          <div><Link to="/contact-us" className="btn-line">Contact us</Link></div>
        </Notice>
      )}

      {phase === "in_review" && (
        <Notice title="Thank you. Your registration is with our editors.">
          {registration?.submittedAt && (
            <p className="eyebrow">Received {new Date(registration.submittedAt).toLocaleDateString("en-GB")}</p>
          )}
          <p>
            We will check the details you gave us and may ask for documents that confirm your identity and company.
            Nothing is public until we publish your profile, and we will tell you when we do.
          </p>
          <div><Link to="/consultants" className="btn-line">Back to the directory</Link></div>
        </Notice>
      )}

      {phase === "published" && (
        <Notice title="Your profile is live">
          <p>To change anything on it, write to us and an editor will update it.</p>
          <div className="flex flex-wrap gap-3">
            {registration?.slug && <Link to={`/consultants/${registration.slug}`} className="btn-ink">View your profile</Link>}
            <Link to="/contact-us" className="btn-line">Ask for a change</Link>
          </div>
        </Notice>
      )}

      {(phase === "form" || phase === "sending") && (
        <form onSubmit={submit} noValidate className="wrap pb-16">
          <Step number="01" title="About you">
            <Field name="name" label="Full name" required error={errors.name}>
              <input className="field" value={form.name} onChange={(e) => set("name", e.target.value)} maxLength={120} autoComplete="name" />
            </Field>
            <Field name="headline" label="Headline" required hint="One line a client reads first, e.g. “Market entry for Indian engineering firms in Germany”." error={errors.headline}>
              <input className="field" value={form.headline} onChange={(e) => set("headline", e.target.value)} maxLength={140} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="city" label="City" required error={errors.city}>
                <input className="field" value={form.city} onChange={(e) => set("city", e.target.value)} maxLength={80} autoComplete="address-level2" />
              </Field>
              <Field name="countryCode" label="Country" required error={errors.countryCode}>
                <select className="field" value={form.countryCode} onChange={(e) => set("countryCode", e.target.value)}>
                  <option value="">Choose a country</option>
                  {PARTNER_COUNTRIES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
                </select>
              </Field>
              <Field name="languages" label="Working languages" required hint="Separate with commas." error={errors.languages}>
                <input className="field" value={form.languages} onChange={(e) => set("languages", e.target.value)} maxLength={160} placeholder="English, Hindi, German" />
              </Field>
              <Field name="since" label="Working on Europe–India business since" required error={errors.since}>
                <input className="field" type="number" inputMode="numeric" min={LIMITS.sinceMin} max={new Date().getFullYear()} value={form.since} onChange={(e) => set("since", e.target.value)} placeholder="2015" />
              </Field>
            </div>
          </Step>

          <Step number="02" title="Your work">
            <Field
              name="bio"
              label="About your work"
              required
              hint={`${form.bio.trim().length} of at least ${LIMITS.bioMin} characters (up to ${LIMITS.bioMax}). Say whom you help, with what, and what results clients can check.`}
              error={errors.bio}
            >
              <textarea className="field min-h-[200px]" value={form.bio} onChange={(e) => set("bio", e.target.value)} maxLength={LIMITS.bioMax} />
            </Field>
            <Group name="sectors" legend="Sectors" hint={`Choose up to ${LIMITS.maxSectors}.`} error={errors.sectors}>
              <div className="flex flex-wrap gap-2">
                {PARTNER_SECTORS.map(([id, label]) => (
                  <label key={id} className={`cursor-pointer rounded-full border px-3 py-1.5 text-[14px] ${form.sectors.includes(id) ? "border-eu-700 bg-eu-50 text-eu-800" : "border-ink-200 bg-white text-ink-700"}`}>
                    <input type="checkbox" className="sr-only" checked={form.sectors.includes(id)} onChange={() => toggleSector(id)} />
                    {form.sectors.includes(id) ? "✓ " : ""}{label}
                  </label>
                ))}
              </div>
            </Group>
            <Group name="services" legend="Services and regions" hint="Tick each service you offer, then the regions where you offer it." error={errors.services}>
              <div className="grid gap-3">
                {PARTNER_SERVICES.map(([id, label]) => (
                  <div key={id} className="border border-rule bg-white p-4">
                    <label className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                      <input type="checkbox" checked={Boolean(form.services[id])} onChange={() => toggleService(id)} />
                      {label}
                    </label>
                    {form.services[id] && regionChoices(id)}
                  </div>
                ))}
              </div>
            </Group>
          </Step>

          <Step number="03" title="Experience">
            <Group name="experience" legend="Roles and engagements" hint="List up to five that a client could confirm. The most recent first." error={errors.experience}>
              <div className="grid gap-4">
                {form.experience.map((x, i) => (
                  <div key={i} className="grid gap-3 border border-rule bg-white p-4 sm:grid-cols-2">
                    <Field label="Period" required>
                      <input className="field" value={x.period} onChange={(e) => setRole(i, "period", e.target.value)} maxLength={40} placeholder="2019 – present" />
                    </Field>
                    <Field label="Role" required>
                      <input className="field" value={x.role} onChange={(e) => setRole(i, "role", e.target.value)} maxLength={120} placeholder="Managing partner" />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Organisation" required>
                        <input className="field" value={x.organisation} onChange={(e) => setRole(i, "organisation", e.target.value)} maxLength={120} />
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="What you did" hint={`${x.summary.length} of 400 characters.`}>
                        <textarea className="field min-h-[80px]" value={x.summary} onChange={(e) => setRole(i, "summary", e.target.value)} maxLength={400} />
                      </Field>
                    </div>
                    {form.experience.length > 1 && (
                      <div className="sm:col-span-2">
                        <button type="button" className="text-[13px] text-ink-600 underline" onClick={() => set("experience", form.experience.filter((_, j) => j !== i))}>
                          Remove this role
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {form.experience.length < LIMITS.maxExperience && (
                  <div>
                    <button type="button" className="btn-line" onClick={() => set("experience", [...form.experience, emptyRole()])}>Add another role</button>
                  </div>
                )}
              </div>
            </Group>
          </Step>

          <Step number="04" title="Where clients can check you">
            <p className="text-[14px] text-ink-600">Give your LinkedIn profile, your website, or both. We use them to confirm who you are.</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="linkedin" label="LinkedIn profile" error={errors.linkedin}>
                <input className="field" type="url" value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} maxLength={200} placeholder="https://www.linkedin.com/in/your-name" />
              </Field>
              <Field name="website" label="Website" error={errors.website}>
                <input className="field" type="url" value={form.website} onChange={(e) => set("website", e.target.value)} maxLength={200} placeholder="https://" />
              </Field>
              <Field name="vatId" label="Company VAT number" hint="With the country prefix. Shown on your profile so clients can check it." error={errors.vatId}>
                <input className="field font-mono" value={form.vatId} onChange={(e) => set("vatId", e.target.value)} maxLength={24} placeholder="DE123456789" />
              </Field>
              <Field name="lei" label="Company LEI" hint="20 characters, if your company has one." error={errors.lei}>
                <input className="field font-mono" value={form.lei} onChange={(e) => set("lei", e.target.value)} maxLength={20} />
              </Field>
            </div>
          </Step>

          <Step number="05" title="How we reach you">
            <p className="text-[14px] text-ink-600">Only our editors see these. They are not shown on your profile.</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="contactEmail" label="Email" required error={errors.contactEmail}>
                <input className="field" type="email" value={form.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} maxLength={254} autoComplete="email" />
              </Field>
              <Field name="contactPhone" label="Phone" error={errors.contactPhone}>
                <input className="field" type="tel" value={form.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} maxLength={40} autoComplete="tel" placeholder="+91 …" />
              </Field>
            </div>
          </Step>

          <Step number="06" title="Confirm and send">
            <label className="flex gap-3 text-[15px] text-ink-800" data-field="consentAccuracy">
              <input type="checkbox" className="mt-1" checked={form.consentAccuracy} onChange={(e) => set("consentAccuracy", e.target.checked)} />
              <span>
                The information is accurate, and I can show evidence for it if asked.
                {errors.consentAccuracy && <span className="mt-1 block text-[13px] text-saffron-800" role="alert">{errors.consentAccuracy}</span>}
              </span>
            </label>
            <label className="flex gap-3 text-[15px] text-ink-800" data-field="consentPublish">
              <input type="checkbox" className="mt-1" checked={form.consentPublish} onChange={(e) => set("consentPublish", e.target.checked)} />
              <span>
                EU–India Connect may store these details, contact me about them, and publish my profile (without my email
                and phone) once its editors approve it. Editors may shorten or correct the text, and may decline to publish
                it. See the <Link to="/privacy-policy" className="link-u">privacy policy</Link>.
                {errors.consentPublish && <span className="mt-1 block text-[13px] text-saffron-800" role="alert">{errors.consentPublish}</span>}
              </span>
            </label>
            {message && <p className="border-l-2 border-saffron pl-3 text-[15px] text-ink" role="alert">{message}</p>}
            <div>
              <button type="submit" className="btn-ink disabled:opacity-60" disabled={phase === "sending"}>
                {phase === "sending" ? "Sending…" : "Submit for review"}
              </button>
            </div>
          </Step>
        </form>
      )}
    </>
  );
}
