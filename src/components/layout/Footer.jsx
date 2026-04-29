import { Link } from "react-router-dom";
import { useState } from "react";

// This data can eventually move to its own file (e.g., src/data/navigation.js)
const FOOTER_SECTIONS = [
  {
    title: "Explore",
    links: [
      { name: "EU–India Partnership", path: "/trade-and-economy/eu-india-trade" },
      { name: "Areas of Cooperation", path: "/trade-and-economy/investment-flows" },
      { name: "Media & Resources", path: "/chambers" },
      { name: "Opportunities", path: "/talent-and-innovation/global-mobility" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Policy Explained", path: "/framework-and-policy/policy-briefs" },
      { name: "Briefs & Readings", path: "/framework-and-policy/strategic-agenda" },
      { name: "Contact", path: "/contact-us" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      setStatus("error");
      setMessage("Please enter your email");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setStatus("success");
        setMessage("Subscribed successfully!");
        setEmail("");
      } else {
        throw new Error("Subscription failed");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <footer className="bg-slate-900 text-gray-300 border-t-4 border-orange-500">
      <section className="section">
        <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 text-lg font-bold tracking-tight">
              EU–India Connect
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              A policy-focused platform analysing trade, digital cooperation,
              mobility, and strategic relations between the EU and India.
            </p>
          </div>

          {/* Columns 2 & 3: Dynamic Links */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-3 text-sm">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="hover:text-orange-400 hover:translate-x-1 inline-block transition-all duration-300">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Newsletter (Your Logic + My Styling) */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Stay Updated</h4>
            <p className="text-sm text-gray-400">Subscribe for insights on EU–India cooperation.</p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex rounded-gov overflow-hidden border border-border focus-within:border-orange-500 focus-within:ring-1 focus-within:ring-orange-500/50 transition-all">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Policy updates..."
                  className="bg-white/5 px-4 py-2 text-sm outline-none flex-1 text-white"
                  disabled={status === "loading"}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn bg-gradient-to-r from-primary to-orange-500 hover:from-blue-700 hover:to-orange-600 px-4 py-2 text-sm font-bold text-white transition disabled:opacity-50"
                >
                  {status === "loading" ? "..." : "Join"}
                </button>
              </div>
              {message && (
                <p className={`text-[10px] font-medium uppercase tracking-tighter ${status === "success" ? "text-green-400" : "text-red-400"
                  }`}>
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar: Scalable Date */}
        <div className="border-t border-white/10 bg-slate-800/50">
          <div className="container mx-auto py-6 text-[12px] flex flex-col md:flex-row justify-between items-center opacity-70">
            <p>© {new Date().getFullYear()} EU–India Connect. Institutional Repository.</p>
            <div className="flex gap-8 mt-4 md:mt-0 uppercase tracking-widest font-bold">
              <Link to="/about-us" className="hover:text-orange-400 transition-colors">About</Link>
              <Link to="/contact-us" className="hover:text-orange-400 transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}