import { useSearchParams } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { VAT_COUNTRIES } from "../../components/consultants/vatCountries";
import CompanyCheck from "../../components/consultants/CompanyCheck";
import { useIndiaRegisters } from "../../utils/indiaRegisters";

const SOURCES = [
  ["VIES", "European Commission register of EU VAT numbers. Confirms that a VAT number is valid and, for most member states, the registered name and address."],
  ["GLEIF", "Global register of legal entity identifiers (LEI). Confirms the legal name, jurisdiction and whether the registration is current."],
];

const INDIA_SOURCES = [
  ["GSTN", "India's GST taxpayer register, reached through the Government of India's API Setu. Confirms the legal and trade name, whether the GST registration is active, and the type of business."],
  ["DGFT", "India's register of importer-exporter codes (IEC). Confirms that a company may import and export goods."],
];

const COUNTRIES = new Set(VAT_COUNTRIES.map(([code]) => code));

export default function CompanyLookup() {
  // ?country=IE&vat=6388047V, ?lei=…, ?gstin=… or ?iec=… fill the form; a complete number runs at once.
  const [params] = useSearchParams();
  const indiaConnected = useIndiaRegisters();
  const country = COUNTRIES.has(params.get("country")) ? params.get("country") : "";
  const vat = (params.get("vat") || "").slice(0, 20);
  const lei = (params.get("lei") || "").slice(0, 20);
  const gstin = (params.get("gstin") || "").slice(0, 15);
  const iec = (params.get("iec") || "").slice(0, 10);
  const autoRun = Boolean((country && vat) || lei.length === 20 || gstin.length === 15 || iec.length === 10);
  const sources = indiaConnected ? [...SOURCES, ...INDIA_SOURCES] : SOURCES;

  return (
    <>
      <SEO
        title="Company register lookup | EU-India Connect"
        description="Look up a European VAT number in the EU VIES register or a legal entity identifier in GLEIF."
        canonical="https://euindiaconnect.com/tools/company-lookup"
      />
      <div className="wrap py-12 lg:py-16">
        <p className="kicker">Data and tools</p>
        <h1 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">Company register lookup</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
          {indiaConnected
            ? "Enter a European VAT number or legal entity identifier, or an Indian GSTIN or import-export code."
            : "Enter a European VAT number, a legal entity identifier, or both."}{" "}
          The public registers are queried live and their answers are shown as returned.
        </p>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7" data-guide="company-check">
            <CompanyCheck
              key={`${country}|${vat}|${lei}|${gstin}|${iec}`}
              defaultCountry={country || "NL"}
              defaultVat={vat}
              defaultLei={lei}
              defaultGstin={gstin}
              defaultIec={iec}
              autoRun={autoRun}
            />
          </div>
          <aside className="lg:col-span-5">
            <h2 className="border-t-2 border-ink pt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Sources</h2>
            <dl className="mt-2">
              {sources.map(([name, text]) => (
                <div key={name} className="border-b border-rule py-4">
                  <dt className="text-[16px] font-semibold text-ink">{name}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="meta mt-4">
              A register entry shows that a company exists and is registered. It does not say anything about its reliability or financial health.
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
