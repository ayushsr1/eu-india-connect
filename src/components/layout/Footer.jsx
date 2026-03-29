import { Link } from "react-router-dom";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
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
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: "Newsletter Subscriber" }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("Subscribed successfully!");
        setEmail("");
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        throw new Error(data.error || "Subscription failed");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Something went wrong");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* Column 1 — About */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            EU–India Connect
          </h3>
          <p className="text-sm leading-relaxed">
            A policy-focused platform analysing trade, digital cooperation,
            mobility, and strategic relations between the European Union and India.
          </p>
        </div>

        {/* Column 2 — Explore */}
        <div>
          <h4 className="text-white font-medium mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/trade-and-economy/eu-india-trade" className="hover:text-white">EU–India Partnership</Link></li>
            <li><Link to="/trade-and-economy/investment-flows" className="hover:text-white">Areas of Cooperation</Link></li>
            <li><Link to="/chambers" className="hover:text-white">Media & Resources</Link></li>
            <li><Link to="/opportunities/education" className="hover:text-white">Opportunities</Link></li>
          </ul>
        </div>

        {/* Column 3 — Resources */}
        <div>
          <h4 className="text-white font-medium mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/framework-and-policy/policy-briefs" className="hover:text-white">Policy Explained</Link></li>
            <li><Link to="/framework-and-policy/strategic-agenda" className="hover:text-white">Briefs & Readings</Link></li>
            <li><Link to="/Contact-Us" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Column 4 — Newsletter */}
        <div>
          <h4 className="text-white font-medium mb-4">Stay Updated</h4>
          <p className="text-sm mb-4">
            Subscribe for insights on EU–India cooperation.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            <div className="flex border border-gray-600 rounded-md overflow-hidden">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="bg-slate-800 px-3 py-2 text-sm outline-none flex-1"
                disabled={status === "loading"}
              />
              <button 
                type="submit"
                disabled={status === "loading"}
                className="bg-blue-600 px-4 text-sm hover:bg-blue-700 transition disabled:bg-blue-400"
              >
                {status === "loading" ? "..." : "Subscribe"}
              </button>
            </div>
            
            {message && (
              <p className={`text-xs ${status === "success" ? "text-green-400" : "text-red-400"}`}>
                {message}
              </p>
            )}
          </form>
        </div>

      </div>

      {/* Bottom Strip */}
      <div className="border-t border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} EU–India Connect. All rights reserved.</p>
          <div className="flex gap-6 mt-2 md:mt-0">
            <Link to="/About-Us" className="hover:text-white">About</Link>
            <Link to="/Contact-Us" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}