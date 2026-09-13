import { useState } from "react";

export default function CredentialVerifier() {
  const [vcJwt, setVcJwt] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function verifyCredential() {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/ebsi/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vcJwt,
        }),
      });

      const data = await response.json();

      setResult(data);
    } catch (error) {
      setResult({
        verified: false,
        error: "Unable to contact verification service",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>EBSI Credential Verifier</h1>

      <textarea
        value={vcJwt}
        onChange={(e) => setVcJwt(e.target.value)}
        placeholder="Paste EBSI VC JWT here..."
        rows={10}
        style={{ width: "100%" }}
      />

      <button
        onClick={verifyCredential}
        disabled={!vcJwt || loading}
      >
        {loading ? "Verifying..." : "Verify Credential"}
      </button>

      {result && (
        <pre>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}