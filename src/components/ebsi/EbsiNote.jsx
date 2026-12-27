// One line on what EBSI is, for pages that rely on it.
const EBSI_IN_A_LINE =
  "EBSI is a network run by EU member states. It publishes which organisations may issue which credentials, so anyone can check that one is genuine. The credentials themselves stay with the people who hold them.";

export default function EbsiNote({ className = "" }) {
  return (
    <p className={`max-w-2xl text-sm leading-relaxed ${className}`}>
      <span className="font-semibold">What is EBSI? </span>
      {EBSI_IN_A_LINE}
    </p>
  );
}
