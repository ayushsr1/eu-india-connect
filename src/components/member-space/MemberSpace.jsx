import {
  BadgeCheck,
  Lock,
  ShieldCheck,
  Search,
  FileKey,
  ArrowRight,
  BarChart3,
  Zap,
  Languages,
  Stamp
} from "lucide-react";
import { Link } from "react-router-dom";

export default function MemberSpace() {
  const features = [
    {
      id: "market-dashboard",
      title: "Market Analytics Engine",
      description:
        "14-endpoint institutional financial aggregator with real-time WebSocket price streams, SEC audits & macro data.",
      icon: BarChart3,
      color: "from-amber-500 to-orange-600",
      path: "/member-space/market-dashboard",
      badge: "PAID MEMBER PRO 🌟",
    },
    {
      id: "request-credential",
      title: "Request Credential",
      description:
        "Request Credentials for EU citizens and residents",
      icon: ShieldCheck,
      color: "from-blue-500 to-indigo-600",
      path: "/member-space/request-credential",
      badge: "Available",
    },
    {
      id: "resolve-did",
      title: "DID Resolver",
      description:
        "Resolve any did:ebsi identifier and fetch its DID Document from the EBSI network.",
      icon: Search,
      color: "from-emerald-500 to-teal-600",
      path: "/member-space/did-resolver",
      badge: "Available",
    },
    {
      id: "credential-verifier",
      title: "Credential Verifier",
      description:
        "Paste a Verifiable Credential JWT and instantly verify its authenticity on the EBSI network.",
      icon: FileKey,
      color: "from-violet-500 to-purple-600",
      path: "/member-space/credential-verifier",
      badge: "Available",
    },
    {
      id: "attestations",
      title: "Attestations",
      description:
        "Signed, shareable records of company register lookups and verified EBSI credentials. Revoke them at any time.",
      icon: Stamp,
      color: "from-slate-500 to-slate-700",
      path: "/member-space/attestations",
      badge: "Available",
    },
    {
      id: "translate",
      title: "Translation Tool",
      description:
        "Translate English text into multiple European languages.",
      icon: Languages,
      color: "from-cyan-500 to-blue-600",
      path: "/member-space/translate",
      badge: "Available",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navigation */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center">
              <BadgeCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white leading-none">Member Space</h1>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide">
                EU-India Connect
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <Lock className="w-3.5 h-3.5" />
            EBSI Tools Active
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Welcome */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">
            ● Member Dashboard
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Welcome to your Bilateral Workspace
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl">
            Access EBSI tools for DID validation, resolution, and credential verification.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Link
                key={feature.id}
                to={feature.path}
                className="relative block rounded-3xl border border-blue-500/30 bg-slate-900/80 hover:bg-slate-900 p-6 transition-all hover:shadow-lg hover:shadow-blue-900/20"
              >
                <div className="absolute top-5 right-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    {feature.badge}
                  </span>
                </div>

                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-5">
                  {feature.description}
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold text-blue-400">
                  Open Tool
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}