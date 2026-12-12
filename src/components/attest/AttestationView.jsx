import { useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE } from "../../utils/api";
import { formatDate } from "./formatDate";

const TYPE_LABEL = {
  CompanyRegisterAttestation: "Company register record",
  AdviserVerificationAttestation: "Adviser verification",
  MemberCredentialAttestation: "Verified EBSI credential",
};

const REGISTER_RESULT = {
  valid: "VAT number valid",
  invalid: "VAT number not found",
  active: "Legal entity active",
  inactive: "LEI found, not active",
  not_found: "LEI not found",
};

function Banner({ view }) {
  const vc = view.credential;
  const styles = {
    valid: "border-verified bg-verified-soft",
    revoked: "border-saffron-700 bg-saffron-50",
    expired: "border-ink-400 bg-paper-2",
    invalid: "border-saffron-700 bg-saffron-50",
  };
  const content = {
    valid: ["Valid", `The signature checks out. Issued by EU–India Connect on ${formatDate(vc?.issuanceDate)}.`],
    revoked: ["Revoked", `Withdrawn on ${formatDate(view.revokedAt)}.${view.revocationReason ? ` Reason: ${view.revocationReason}` : ""}`],
    expired: ["Expired", `The signature is genuine, but this attestation was valid only until ${formatDate(vc?.expirationDate)}.`],
    invalid: ["Not valid", "This was not signed by EU–India Connect, or it was changed after signing. Do not rely on it."],
  }[view.status];

  return (
    <div className={`border-l-4 px-5 py-4 ${styles[view.status]}`} role="status">
      <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-600">Status</p>
      <p className="display mt-1 text-[32px] leading-none text-ink">{content[0]}</p>
      <p className="mt-2 text-[16px] leading-relaxed text-ink-700">{content[1]}</p>
      {view.status !== "invalid" && !view.revocationChecked && (
        <p className="meta mt-2">This copy is not in our records, so revocation could not be checked.</p>
      )}
    </div>
  );
}

function Rows({ rows }) {
  return (
    <dl className="divide-y divide-rule border-y border-rule">
      {rows.filter(([, v]) => v != null && v !== "").map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
          <dt className="text-[14px] font-semibold text-ink-600">{k}</dt>
          <dd className="min-w-0 break-words text-[15px] text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const Mono = ({ children }) => <span className="font-mono text-[13px]">{children}</span>;

function CompanyDetails({ s }) {
  return (
    <>
      <Rows rows={[
        ["VAT number", s.query?.vatNumber && <Mono>{s.query.vatNumber}</Mono>],
        ["LEI", s.query?.lei && <Mono>{s.query.lei}</Mono>],
        ["Looked up", formatDate(s.checkedAt)],
      ]} />
      <h3 className="mt-8 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Register answers</h3>
      <ul className="mt-3 space-y-4">
        {(s.registers ?? []).map((r) => (
          <li key={r.register} className="border border-rule bg-paper-3 p-4">
            <p className="text-[14px] text-ink-600">{r.register}</p>
            <p className="mt-1 text-[18px] font-medium text-ink">{REGISTER_RESULT[r.result] ?? r.result}</p>
            <div className="mt-3">
              <Rows rows={[
                ["Name", r.name],
                ["Legal name", r.legalName],
                ["Address", r.address],
                ["Jurisdiction", r.jurisdiction],
                ["Registration", r.registrationStatus],
                ["Register date", r.registerResponseDate && formatDate(r.registerResponseDate)],
                ["Record last updated", r.lastUpdate && formatDate(r.lastUpdate, false)],
              ]} />
            </div>
            {r.source && (
              <a href={r.source} target="_blank" rel="noopener noreferrer" className="link-u mt-3 inline-block text-[14px]">
                Look it up yourself at the source ↗
              </a>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

function AdviserDetails({ s, vc }) {
  return (
    <>
      <Rows rows={[
        ["Adviser", s.name],
        ["Profile", s.profileUrl && <a href={s.profileUrl} className="link-u">{s.profileUrl.replace(/^https:\/\//, "")}</a>],
        ["Reviewed", formatDate(s.reviewedAt)],
        ["Valid until", formatDate(vc.expirationDate, false)],
      ]} />
      <h3 className="mt-8 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">What was checked</h3>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b-2 border-ink text-[13px] text-ink-600">
              <th className="py-2 pr-4 font-semibold">Item</th>
              <th className="py-2 pr-4 font-semibold">How</th>
              <th className="py-2 pr-4 font-semibold">Result</th>
            </tr>
          </thead>
          <tbody>
            {(s.checks ?? []).map((c, i) => (
              <tr key={i} className="border-b border-rule align-top">
                <td className="py-3 pr-4 font-medium text-ink">{c.item}</td>
                <td className="py-3 pr-4 text-ink-700">{c.method}{c.note && <span className="meta block">{c.note}</span>}</td>
                <td className="py-3 pr-4">{c.result === "confirmed" ? "Confirmed" : "Not confirmed"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function CredentialDetails({ s }) {
  const c = s.credential ?? {};
  const types = (c.types ?? []).filter((t) => t !== "VerifiableCredential");
  return (
    <Rows rows={[
      ["Credential type", types.join(", ")],
      ["Issued by", c.issuer && <Mono>{c.issuer}</Mono>],
      ["Schema", c.schema && <Mono>{[].concat(c.schema).join(", ")}</Mono>],
      ["Subject", c.subjectDid && <Mono>{c.subjectDid}</Mono>],
      ["Credential valid", [c.validFrom && `from ${formatDate(c.validFrom, false)}`, c.validUntil && `until ${formatDate(c.validUntil, false)}`].filter(Boolean).join(" ")],
      ["Holder", s.holderBinding],
      ["Checked on", `${s.network ?? "EBSI"}, ${formatDate(s.verifiedAt)}`],
      ["Credential fingerprint", c.sha256 && <Mono>SHA-256 {c.sha256}</Mono>],
    ]} />
  );
}

export default function AttestationView({ view }) {
  const [copied, setCopied] = useState("");
  const vc = view.credential;
  const vcType = vc?.type?.find((t) => TYPE_LABEL[t]);
  const s = vc?.credentialSubject ?? {};
  const pageUrl = view.id ? `${window.location.origin}/verify/${view.id}` : null;

  const copy = async (text, what) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-8">
        <Banner view={view} />

        {vc && (
          <article className="mt-10">
            <p className="kicker">{TYPE_LABEL[vcType] ?? "Attestation"}</p>
            {s.statement && <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-700">{s.statement}</p>}
            <div className="mt-6">
              {vcType === "CompanyRegisterAttestation" && <CompanyDetails s={s} />}
              {vcType === "AdviserVerificationAttestation" && <AdviserDetails s={s} vc={vc} />}
              {vcType === "MemberCredentialAttestation" && <CredentialDetails s={s} />}
            </div>
          </article>
        )}
      </div>

      <aside className="min-w-0 lg:col-span-4">
        <h2 className="border-t-2 border-ink pt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Record</h2>
        <dl className="mt-2 text-[15px]">
          {[
            ["Reference", view.id && <Mono>{view.id}</Mono>],
            ["Issuer", "EU–India Connect (DIALEKTIKA)"],
            ["Issued", vc && formatDate(vc.issuanceDate)],
            ["Expires", vc && (vc.expirationDate ? formatDate(vc.expirationDate, false) : "Does not expire; it records a point in time")],
            ["Signed by key", <Mono key="k">{view.keyId}</Mono>],
          ].filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="border-b border-rule py-3">
              <dt className="text-[13px] font-semibold text-ink-600">{k}</dt>
              <dd className="mt-0.5 break-words text-ink">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-2">
          {pageUrl && view.status !== "invalid" && (
            <button type="button" onClick={() => copy(pageUrl, "link")} className="btn-line">
              {copied === "link" ? "Link copied" : "Copy link"}
            </button>
          )}
          {view.jwt && (
            <button type="button" onClick={() => copy(view.jwt, "token")} className="btn-line">
              {copied === "token" ? "Token copied" : "Copy signed token"}
            </button>
          )}
        </div>

        <h2 className="mt-10 border-t-2 border-ink pt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Check it without us</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-ink-700">
          <li>Copy the signed token. It is a standard W3C verifiable credential in JWT form (ES256).</li>
          <li>
            Fetch our public key from{" "}
            <a href={`${API_BASE}/.well-known/did.json`} target="_blank" rel="noopener noreferrer" className="link-u break-all">/.well-known/did.json</a>{" "}
            (<Mono>{view.issuer}</Mono>).
          </li>
          <li>Verify the signature with any JWT or DID library.</li>
        </ol>
        <p className="meta mt-4">
          An attestation records what was checked, how and when. It is not an endorsement. <Link to="/verify" className="link-u">Verify another</Link>
        </p>
      </aside>
    </div>
  );
}
