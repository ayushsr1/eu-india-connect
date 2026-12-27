import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SEO from "../../components/common/SEO";
import EbsiNote from "../../components/ebsi/EbsiNote";
import { apiJson } from "../../utils/api";

// A test record on EBSI's pilot ledger, so the page can be tried without a stamped document.
const EXAMPLE = "c44c79e0e1f1f4a61a580d3146c13657a6622fcc2f586c63297c76722a6049ff";
const HEX = /^(0x)?[0-9a-fA-F]{64}$/;
const MAX_BYTES = 500 * 1024 * 1024;

const STEPS = [
  ["Fingerprint", "Your browser computes the file's SHA-256 fingerprint. The file is not uploaded."],
  ["Look up", "The fingerprint is looked up on EBSI's Timestamp ledger, run by EU member states."],
  ["Compare", "A record means this exact file existed on that date. One changed byte gives a different fingerprint."],
];

async function fingerprint(file) {
  const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const record = (hash) => apiJson(`/api/ebsi/timestamp?hash=${hash}`);

const when = (iso) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC", timeZoneName: "short" });

function Result({ state }) {
  if (state.phase === "loading") return <p className="meta" role="status">Looking it up on EBSI…</p>;
  if (state.phase === "error") return <p className="text-[16px] text-saffron-800" role="alert">{state.error}</p>;
  if (state.phase !== "done") return null;
  const { data, fileName } = state;
  if (!data.found) {
    return (
      <div className="border-l-4 border-ink-300 bg-ink-50 px-5 py-4" role="status">
        <p className="text-[20px] font-semibold text-ink">No timestamp on EBSI</p>
        <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-ink-700">
          {fileName ? `${fileName} has` : "This fingerprint has"} no record on the ledger. Either it was never timestamped, or this is not exactly the same file: a re-saved or re-scanned copy has a different fingerprint.
        </p>
      </div>
    );
  }
  return (
    <div className="border-l-4 border-emerald-600 bg-emerald-50 px-5 py-4" role="status">
      <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-emerald-800">Timestamped on EBSI</p>
      <p className="mt-1 text-[24px] font-semibold text-ink">{when(data.timestamp)}</p>
      <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-ink-700">
        {fileName ? `${fileName} existed` : "A file with this fingerprint existed"}, unchanged, at this time.
      </p>
      <dl className="mt-4 grid gap-x-8 gap-y-3 text-[14px] sm:grid-cols-2">
        {[
          ["Fingerprint (SHA-256)", data.hash],
          ["Recorded by account", data.recordedBy],
          ["Ledger block", data.blockNumber],
          ["Transaction", data.transactionHash],
        ]
          .filter(([, value]) => value != null && value !== "")
          .map(([label, value]) => (
            <div key={label}>
              <dt className="text-ink-500">{label}</dt>
              <dd className="break-all font-mono text-[12px] text-ink">{value}</dd>
            </div>
          ))}
        {data.note && (
          <div className="sm:col-span-2">
            <dt className="text-ink-500">Note recorded with it</dt>
            <dd className="break-all font-mono text-[12px] text-ink">{data.note}</dd>
          </div>
        )}
      </dl>
      <a href={data.source} target="_blank" rel="noopener noreferrer" className="link-u mt-4 inline-block text-[14px]">
        See the record on EBSI
      </a>
    </div>
  );
}

export default function DocumentTimestamp() {
  const [params, setParams] = useSearchParams();
  const [initial] = useState(() => (HEX.test(params.get("hash") || "") ? params.get("hash").toLowerCase().replace(/^0x/, "") : ""));
  const [hash, setHash] = useState(initial);
  const [state, setState] = useState(initial ? { phase: "loading" } : { phase: "idle" });
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);

  async function lookUp(value, fileName = null) {
    const clean = value.trim().toLowerCase().replace(/^0x/, "");
    if (!HEX.test(clean)) {
      setState({ phase: "error", error: "A SHA-256 fingerprint is 64 characters, 0–9 and a–f." });
      return;
    }
    setState({ phase: "loading" });
    setParams({ hash: clean }, { replace: true });
    try {
      const data = await record(clean);
      setState({ phase: "done", data, fileName });
    } catch (err) {
      setState({ phase: "error", error: err.message });
    }
  }

  async function checkFile(file) {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setState({ phase: "error", error: "That file is over 500 MB. Compute its SHA-256 fingerprint with your own tools and paste it below." });
      return;
    }
    setState({ phase: "loading" });
    try {
      const value = await fingerprint(file);
      setHash(value);
      await lookUp(value, file.name);
    } catch {
      setState({ phase: "error", error: "Your browser could not read that file." });
    }
  }

  // A shared link (?hash=…) shows its answer straight away.
  useEffect(() => {
    if (!initial) return undefined;
    let live = true;
    record(initial)
      .then((data) => live && setState({ phase: "done", data, fileName: null }))
      .catch((err) => live && setState({ phase: "error", error: err.message }));
    return () => {
      live = false;
    };
  }, [initial]);

  return (
    <>
      <SEO
        title="Check when a document was timestamped on EBSI | EU-India Connect"
        description="Prove a contract, invoice or certificate existed, unchanged, on a given date. Check its fingerprint against EBSI's timestamp ledger; the file never leaves your browser."
        canonical="https://euindiaconnect.com/tools/document-timestamp"
      />
      <div className="wrap py-12 lg:py-16">
        <p className="kicker">Data and tools</p>
        <h1 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">Prove a document existed on a date</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
          When a contract, invoice or certificate has been timestamped on EBSI, anyone can confirm the date and that the file has not changed since. Choose the file you were sent to check it.
        </p>
        <EbsiNote className="mt-3 text-ink-500" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                checkFile(e.dataTransfer.files?.[0]);
              }}
              className={`flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                dragging ? "border-eu-400 bg-eu-50" : "border-ink-200 bg-white hover:border-eu-300"
              }`}
            >
              <span className="text-[17px] font-semibold text-ink">Choose a file, or drop it here</span>
              <span className="meta mt-1">Any format. It stays on your device.</span>
            </button>
            <input ref={fileInput} type="file" className="sr-only" onChange={(e) => checkFile(e.target.files?.[0])} />

            <form
              className="mt-6"
              onSubmit={(e) => {
                e.preventDefault();
                lookUp(hash);
              }}
            >
              <label className="block">
                <span className="eyebrow mb-1.5 block">Or paste its SHA-256 fingerprint</span>
                <input value={hash} onChange={(e) => setHash(e.target.value)} className="field font-mono text-[13px]" placeholder="64 characters, 0–9 and a–f" spellCheck={false} autoComplete="off" />
              </label>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={state.phase === "loading"} className="btn-ink disabled:opacity-60">
                  Look it up
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHash(EXAMPLE);
                    lookUp(EXAMPLE);
                  }}
                  className="link-u text-[14px]"
                >
                  Try an example
                </button>
              </div>
            </form>

            <div className="mt-8">
              <Result state={state} />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <h2 className="border-t-2 border-ink pt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">How it works</h2>
            <dl className="mt-2">
              {STEPS.map(([name, text]) => (
                <div key={name} className="border-b border-rule py-4">
                  <dt className="text-[16px] font-semibold text-ink">{name}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="meta mt-4">
              Recording new timestamps needs an organisation onboarded to EBSI. Checking them is open to anyone.
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
