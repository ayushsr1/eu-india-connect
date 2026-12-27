import { Link } from "react-router-dom";
import { ArrowRight, Building2, FileSignature, Link2, ShieldCheck, Truck, Wallet } from "lucide-react";

const REQUEST_PATH = "/tools/id-request";

// What a business most often needs a new supplier, buyer or agent to prove. Each opens the request page with that credential chosen.
const ASKS = [
  { id: "lpid", label: "Company identity", hint: "Registered name and number", Icon: Building2 },
  { id: "power_of_attorney", label: "Authority to sign", hint: "A power of attorney for the company", Icon: FileSignature },
  { id: "customs_clearance_poa", label: "Customs representative", hint: "May clear goods for the company", Icon: Truck },
];

const FLOW = [
  { Icon: Link2, text: "You send a link" },
  { Icon: Wallet, text: "They share from their wallet" },
  { Icon: ShieldCheck, text: "We check the issuer on EBSI" },
];

// Checking a company or contact you have not dealt with before, across a whole row of the services grid.
export default function IdRequestCard() {
  return (
    <li className="group relative isolate overflow-hidden rounded-3xl bg-dark-mesh p-6 text-white shadow-xl ring-1 ring-white/10 transition duration-300 hover:shadow-2xl sm:col-span-2 sm:p-8 lg:col-span-3">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-saffron-300">
            <ShieldCheck size={15} aria-hidden="true" />
            Verification with EBSI
          </p>
          <h3 className="mt-4 text-balance text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold leading-snug">Dealing with a company or person you have not met?</h3>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75">
            Ask them to prove it before you pay or sign. A scan can be edited; a credential from their EU digital wallet carries the issuer's signature, and EBSI, the trust network run by EU member states, shows whether that issuer is accredited.
          </p>
          <ol className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3 text-[13px] text-white/80">
            {FLOW.map((step, i) => (
              <li key={step.text} className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-saffron-300 ring-1 ring-white/15" aria-hidden="true">
                  <step.Icon size={15} />
                </span>
                {step.text}
                {i < FLOW.length - 1 && <ArrowRight size={14} className="mx-1 text-white/35" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <p className="text-[14px] font-medium text-white/85">What do you need them to prove?</p>
          <ul className="mt-3 space-y-2.5">
            {ASKS.map((ask) => (
              <li key={ask.id}>
                <Link
                  to={`${REQUEST_PATH}?type=${ask.id}`}
                  className="flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5 text-ink shadow-lg ring-2 ring-transparent transition hover:-translate-y-0.5 hover:ring-saffron-300"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-saffron-50 text-saffron-700" aria-hidden="true">
                    <ask.Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] font-semibold leading-snug">{ask.label}</span>
                    <span className="block text-[13px] text-ink-500">{ask.hint}</span>
                  </span>
                  <ArrowRight size={18} className="shrink-0 text-eu-700" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/tools/credential-check" className="link-u mt-4 inline-block text-[14px] font-medium text-white/85 hover:text-white">
            Already have a credential? Check it
          </Link>
        </div>
      </div>
    </li>
  );
}
