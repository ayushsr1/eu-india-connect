import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Lock,
  LogOut,
  ShieldCheck,
  FileKey,
  BarChart3,
  FileText,
  Users,
  ArrowRight,
} from "lucide-react";

export default function MemberSpace() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth?mode=login");
  };

  const features = [
    {
      id: "ebsi-verifier",
      title: "EBSI Credential Verifier",
      description:
        "Validate Verifiable Credentials issued on the EBSI network. Paste a JWT and instantly verify authenticity.",
      icon: ShieldCheck,
      color: "from-blue-500 to-indigo-600",
      border: "border-blue-500/30",
      bg: "bg-blue-500/10",
      path: "/member-space/credential-verifier",
      badge: "Available",
    },
    {
      id: "trade-intel",
      title: "Trade Intelligence",
      description:
        "Access bilateral trade datasets, HS-code insights, and market access intelligence.",
      icon: BarChart3,
      color: "from-amber-500 to-orange-600",
      border: "border-amber-500/20",
      bg: "bg-amber-500/5",
      path: null,
      badge: "Coming Soon",
    },
    {
      id: "policy-briefs",
      title: "Policy Briefs",
      description:
        "Strategic policy notes, FTA timelines, and regulatory updates for EU-India corridors.",
      icon: FileText,
      color: "from-emerald-500 to-teal-600",
      border: "border-emerald-500/20",
      bg: "bg-emerald-500/5",
      path: null,
      badge: "Coming Soon",
    },
    {
      id: "network",
      title: "Network Directory",
      description:
        "Connect with verified trade specialists, chambers, and institutional members.",
      icon: Users,
      color: "from-violet-500 to-purple-600",
      border: "border-violet-500/20",
      bg: "bg-violet-500/5",
      path: null,
      badge: "Coming Soon",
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

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <Lock className="w-3.5 h-3.5" />
              EBSI Verified Session
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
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
            Choose a tool below to continue. EBSI credential verification is available now.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isAvailable = !!feature.path;

            return (
              <div
                key={feature.id}
                className={`relative rounded-3xl border p-6 transition-all ${
                  isAvailable
                    ? `${feature.border} bg-slate-900/80 hover:bg-slate-900 cursor-pointer hover:shadow-lg hover:shadow-blue-900/20`
                    : "border-slate-800 bg-slate-900/40 opacity-80"
                }`}
                onClick={() => {
                  if (feature.path) navigate(feature.path);
                }}
              >
                {/* Badge */}
                <div className="absolute top-5 right-5">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      isAvailable
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                        : "bg-slate-700/50 text-slate-500 border border-slate-700"
                    }`}
                  >
                    {feature.badge}
                  </span>
                </div>

                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-5">
                  {feature.description}
                </p>

                {isAvailable ? (
                  <div className="flex items-center gap-2 text-sm font-semibold text-blue-400">
                    Open Tool
                    <ArrowRight className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="text-sm text-slate-600 font-medium">Not available yet</div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}