import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Facebook, Linkedin, Youtube, Mail, Instagram } from "lucide-react";

const XIcon = ({ size = 18, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const BlueskyIcon = ({ size = 18, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.375 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.81 9.497 7.823 4.308 4.557-5.073 1.082-6.498-2.83-7.078-.139-.016-.277-.034-.415-.056.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.249-.83.624-5.789.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.3-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>
  </svg>
);

// Balanced footer navigation columns
const FOOTER_SECTIONS = [
  {
    title: "Explore",
    links: [
      { name: "EU–India Trade", path: "/trade-and-economy/eu-india-trade" },
      { name: "Investment Flows", path: "/trade-and-economy/investment-flows" },
      { name: "Explore Trade Data", path: "/explore-trade-data" },
      { name: "Strategic Agenda", path: "/framework-and-policy/strategic-agenda" },
      { name: "Business Chambers", path: "/chambers" },
    ],
  },
  {
    title: "Talent & Tech",
    links: [
      { name: "Talent & Mobility", path: "/talent-and-innovation/talent-and-mobility" },
      { name: "Premium Career Corridor", path: "/talent-and-innovation/premium-career-corridor" },
      { name: "Industrial Tech & Innovation", path: "/talent-and-innovation/industrial-tech-innovation" },
      { name: "Policy Briefs", path: "/framework-and-policy/policy-briefs" },
    ],
  },
  {
    title: "Resources & Legal",
    links: [
      { name: "About Us", path: "/about-us" },
      { name: "Contact Us", path: "/contact-us" },
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Legal Disclaimers", path: "/legal" },
      { name: "Terms & Rules", path: "/rules" },
    ],
  },
];

// LinkedIn Follow Company component
function LinkedInFollowButton({ companyId }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let script = document.querySelector('script[src="https://platform.linkedin.com/in.js"]');
    
    const initializeWidget = () => {
      if (window.IN && window.IN.parse) {
        window.IN.parse(containerRef.current);
      }
    };

    if (!script) {
      script = document.createElement("script");
      script.src = "https://platform.linkedin.com/in.js";
      script.type = "text/javascript";
      script.async = true;
      script.defer = true;
      script.text = "lang: en_US";
      script.onload = initializeWidget;
      document.head.appendChild(script);
    } else {
      if (window.IN) {
        initializeWidget();
      } else {
        script.addEventListener("load", initializeWidget);
      }
    }

    const intervalId = setInterval(() => {
      if (window.IN && window.IN.parse) {
        window.IN.parse(containerRef.current);
        clearInterval(intervalId);
      }
    }, 1000);

    return () => {
      clearInterval(intervalId);
      if (script) {
        script.removeEventListener("load", initializeWidget);
      }
    };
  }, [companyId]);

  return (
    <div ref={containerRef} className="min-h-[36px] flex items-center scale-110 origin-left">
      <script type="IN/FollowCompany" data-id={companyId} data-counter="right"></script>
    </div>
  );
}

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
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus("success");
        setMessage(data.message || "Subscribed successfully!");
        setEmail("");
      } else {
        throw new Error(data.error || "Subscription failed");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <footer className="relative bg-[#06080F] text-slate-300 border-t border-white/5 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-orange-500/70 to-transparent opacity-70"></div>
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-600/20 to-orange-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <section className="container mx-auto px-6 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Socials */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <span className="aura-text">
                EU–India
              </span>
              Connect
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              A policy-focused platform analysing trade, digital cooperation,
              mobility, and strategic relations between the EU and India.
            </p>

            <div className="pt-2">
              <p className="text-sm font-medium text-slate-300 mb-5 flex items-center gap-2.5">
                <Mail size={16} className="text-orange-400" />
                <a href="mailto:info@euindiaconnect.com" className="hover:text-orange-400 transition-colors">
                  info@euindiaconnect.com
                </a>
              </p>
              
              <div className="flex flex-wrap gap-3">
                <a href="https://www.youtube.com/@EUIndiaConnect" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400 transition-all text-slate-400 group" aria-label="YouTube">
                  <Youtube size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://www.linkedin.com/company/eu-india-connect/" className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400 transition-all text-slate-400 group" aria-label="LinkedIn">
                  <Linkedin size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://www.facebook.com/euindiaconnect" className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400 transition-all text-slate-400 group" aria-label="Facebook">
                  <Facebook size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://www.instagram.com/euindiaconnect/" className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400 transition-all text-slate-400 group" aria-label="Instagram">
                  <Instagram size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://x.com/EUIndiaConnect" className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400 transition-all text-slate-400 group" aria-label="X (Twitter)">
                  <XIcon size={16} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://bsky.app/profile/euindiaconnect.bsky.social" className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400 transition-all text-slate-400 group" aria-label="Bluesky">
                  <BlueskyIcon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Links Sections - Expanded to Grid Layout */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title} className="space-y-6">
                <h4 className="text-slate-100 font-semibold text-sm uppercase tracking-wider">
                  {section.title}
                </h4>
                <ul className="space-y-3 text-sm">
                  {section.links.map((link) => (
                    <li key={link.path}>
                      <Link 
                        to={link.path} 
                        className="text-slate-400 hover:text-orange-400 hover:translate-x-1 inline-flex items-center gap-1.5 transition-all duration-300"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h4 className="text-slate-100 font-semibold text-sm uppercase tracking-wider mb-2">Stay Updated</h4>
              <p className="text-sm text-slate-400">Subscribe for insights on EU–India cooperation.</p>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-orange-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative flex rounded-lg overflow-hidden bg-slate-900 border border-slate-800 focus-within:border-orange-500/50 transition-all">
                  <div className="pl-3 flex items-center justify-center text-slate-500">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email..."
                    className="bg-transparent px-3 py-2.5 text-sm outline-none flex-1 text-white placeholder:text-slate-600"
                    disabled={status === "loading"}
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-aura-gradient text-white font-bold py-3 px-6 text-sm hover:shadow-lg transition-all active:bg-blue-600"
                  >
                    {status === "loading" ? "..." : "Join"}
                  </button>
                </div>
              </div>
              {message && (
                <p className={`text-[11px] font-medium uppercase tracking-wider ${status === "success" ? "text-green-400" : "text-red-400"}`}>
                  {message}
                </p>
              )}
            </form>

            {/* LinkedIn Follow Company Widget */}
            <div className="pt-4 border-t border-slate-800/80 mt-6 space-y-2">
              <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Follow Us
              </span>
              <LinkedInFollowButton companyId="118084012" />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 bg-black/40 backdrop-blur-md relative z-10">
        <div className="container mx-auto px-6 py-6 text-xs flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
          <p>© {new Date().getFullYear()} EU–India Connect. Operated by DIALEKTIKA (GSTIN: 09GBKPS8993F1ZL). All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">
            <span className="text-slate-600">Deepening cooperation through analysis</span>
          </div>
        </div>
      </div>
    </footer>
  );
}