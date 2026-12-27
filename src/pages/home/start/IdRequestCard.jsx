import { Link } from "react-router-dom";
import { ArrowRight, HardHat, Stethoscope, Wallet } from "lucide-react";
import schemasData from "../../../../api/ebsi/services/schemas.json";
import { FREE_ID_REQUESTS } from "../../../utils/membership";

const REQUEST_PATH = "/tools/id-request";
const ASKS = [
  { id: "doctor_id", label: "Ask for a Doctor ID", hint: "Physician identity", Icon: Stethoscope },
  { id: "engineer_id", label: "Ask for an Engineer ID", hint: "Engineer identity", Icon: HardHat },
];
const OTHER_TYPES = Object.keys(schemasData).filter((id) => !ASKS.some((a) => a.id === id)).length;
const STEPS = ["Create a link here", "They open it and share from their wallet", "You check who issued it on EBSI"];

// Credential requests across a whole row of the services grid: the use case, the two common asks, and what is free.
export default function IdRequestCard() {
  return (
    <li className="group relative isolate overflow-hidden rounded-3xl bg-dark-mesh p-6 text-white shadow-xl ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:col-span-2 sm:p-8 lg:col-span-3">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <Link to={REQUEST_PATH} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-0" />

      <div className="pointer-events-none relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center [&_a]:pointer-events-auto">
        <div>
          <div className="flex items-start justify-between gap-3 lg:justify-start">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-saffron-300 ring-1 ring-white/15 transition duration-300 group-hover:scale-105" aria-hidden="true">
              <Wallet size={22} />
            </span>
            <span className="rounded-full bg-verified px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white shadow-sm lg:ml-3 lg:mt-3">Free to try</span>
          </div>
          <h3 className="mt-5 text-balance text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold leading-snug">Ask a doctor or engineer for their EU wallet ID</h3>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75">
            Hiring across India and Europe? Send one link. They share their Doctor ID or Engineer ID from their digital identity wallet, and you see who issued it, checked on EBSI. A
            scanned certificate can be edited; a wallet credential carries its issuer&apos;s signature.
          </p>
          <ol className="mt-5 grid gap-2 text-[13px] text-white/80 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-2 rounded-xl bg-white/[0.06] px-3 py-2.5 ring-1 ring-white/10">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-saffron-400 text-[11px] font-bold text-ink">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {ASKS.map((ask) => (
              <li key={ask.id}>
                <Link
                  to={`${REQUEST_PATH}?type=${ask.id}`}
                  className="flex h-full flex-col gap-3 rounded-2xl bg-white p-4 text-ink shadow-lg ring-2 ring-transparent transition hover:-translate-y-0.5 hover:ring-saffron-300"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-saffron-50 text-saffron-700" aria-hidden="true">
                    <ask.Icon size={20} />
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold leading-snug">{ask.label}</span>
                    <span className="block text-[13px] text-ink-500">{ask.hint}</span>
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 text-[14px] font-semibold text-eu-700">
                    Create the link
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] text-white/80">
            <strong className="font-semibold text-saffron-300">{FREE_ID_REQUESTS} requests a month free</strong> with an account. Unlimited for members.{" "}
            <Link to={REQUEST_PATH} className="link-u font-medium text-white">
              Or one of {OTHER_TYPES} other credentials
            </Link>
          </p>
          <p className="mt-2 text-[12px] text-white/55">The person needs the credential in a wallet that supports OpenID4VP and EBSI.</p>
        </div>
      </div>
    </li>
  );
}
