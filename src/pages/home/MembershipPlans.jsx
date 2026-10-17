import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function MembershipPlans() {
  const navigate = useNavigate();

  // features: { label, highlight } — highlight = primary relevance for this type
  const plans = [
    {
      id: 'academic',
      name: 'Academic & Policy Researcher',
      badge: 'Research Corridor',
      emoji: '🎓',
      color: 'border-slate-700 bg-slate-900/60',
      buttonBg: 'bg-slate-700 hover:bg-slate-600 text-white',
      features: [
        { label: 'Strategic Policy Briefs & FTA 2026 Timelines',       highlight: true  },
        { label: 'Bilateral Trade Datasets & Eurostat Intelligence',    highlight: true  },
        { label: 'EBSI Verifiable Credential & Document Notarization',  highlight: true  },
        { label: 'Schengen Tech Visa & Talent Mobility Corridors',      highlight: false },
        { label: 'Full HS-Code Tariff Engine & Market Access Data',     highlight: false },
        { label: 'Supply Chain Track & Trace Audit Streams',            highlight: false },
        { label: 'Priority EU-India Business Chamber Networking',       highlight: false },
        { label: 'Unlimited Community Forum Access',                    highlight: false },
      ],
    },
    {
      id: 'professional',
      name: 'Trade Specialist & Consultant',
      badge: 'Most Popular 🌟',
      emoji: '💼',
      popular: true,
      color: 'border-blue-500 bg-gradient-to-b from-blue-950/80 to-slate-900 shadow-2xl scale-105',
      buttonBg: 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold',
      features: [
        { label: 'Full HS-Code Tariff Engine & Market Access Data',     highlight: true  },
        { label: 'Bilateral Trade Datasets & Eurostat Intelligence',    highlight: true  },
        { label: 'Schengen Tech Visa & Talent Mobility Corridors',      highlight: true  },
        { label: 'Priority EU-India Business Chamber Networking',       highlight: false },
        { label: 'Supply Chain Track & Trace Audit Streams',            highlight: false },
        { label: 'EBSI Verifiable Credential & Document Notarization',  highlight: false },
        { label: 'Strategic Policy Briefs & FTA 2026 Timelines',        highlight: false },
        { label: 'Unlimited Community Forum Access',                    highlight: false },
      ],
    },
    {
      id: 'corporate',
      name: 'Corporate & Enterprise Network',
      badge: 'Enterprise Institutional',
      emoji: '🏢',
      color: 'border-amber-500/50 bg-slate-900/80',
      buttonBg: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
      features: [
        { label: 'Priority EU-India Business Chamber Networking',       highlight: true  },
        { label: 'Supply Chain Track & Trace Audit Streams',            highlight: true  },
        { label: 'EBSI Verifiable Credential & Document Notarization',  highlight: true  },
        { label: 'Full HS-Code Tariff Engine & Market Access Data',     highlight: false },
        { label: 'Bilateral Trade Datasets & Eurostat Intelligence',    highlight: false },
        { label: 'Schengen Tech Visa & Talent Mobility Corridors',      highlight: false },
        { label: 'Strategic Policy Briefs & FTA 2026 Timelines',        highlight: false },
        { label: 'Unlimited Community Forum Access',                    highlight: false },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans py-16 px-4 sm:px-6 lg:px-8">
      {/* 🏛️ Top Header */}
      <div className="max-w-3xl mx-auto text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">
          <span>● Connect EU-India Trade with EBSI Mainnet</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Unlock EU-India Connect Membership
        </h1>

        {/* Free Trial Banner */}
        <div className="mt-8 inline-flex flex-col items-center gap-2 px-8 py-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/30 shadow-lg shadow-emerald-900/20">
          <span className="text-3xl">🎁</span>
          <p className="text-xl font-extrabold text-white tracking-tight">
            Enjoy 1 month of the subscription for free
          </p>
          <p className="text-sm text-slate-400 font-medium">
            No credit card needed &nbsp;·&nbsp; All features included &nbsp;·&nbsp; Cancel anytime
          </p>
        </div>

        <div className="mt-6 flex justify-center items-center">
          <div className="flex items-center gap-3 px-5 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 backdrop-blur-sm text-sm shadow-sm shadow-black/10">
            <span className="text-slate-400 font-medium">Already a member?</span>
            <button
              onClick={() => {
                const token = localStorage.getItem('token');
                if (token) {
                  navigate('/member-space');
                } else {
                  navigate('/auth?mode=login', { state: { mode: 'login' } });
                }
              }}
              className="group flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-all duration-200 cursor-pointer select-none transform hover:scale-[1.02]"
            >
              <span>Sign In</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1 text-xl leading-none">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* 💳 Plans Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16 px-4">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-3xl p-8 border transition-all duration-300 relative flex flex-col justify-between backdrop-blur-md hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/30 group ${plan.color}`}
          >
            {/* Badge */}
            {plan.badge && (
              <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-black uppercase tracking-widest shadow-md shadow-orange-500/20 border border-orange-400/30 whitespace-nowrap">
                {plan.badge}
              </div>
            )}

            {/* Plan identity */}
            <div className="mb-8">
              <div className="text-4xl mb-3">{plan.emoji}</div>
              <h3 className="text-xl font-bold text-white mb-1 tracking-tight group-hover:text-amber-400 transition-colors duration-200">
                {plan.name}
              </h3>

              {/* Free trial pill */}
              <div className="inline-flex items-center gap-1.5 mt-3 mb-5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-bold tracking-wide">
                <span>✦</span> 1 month free — no credit card
              </div>

              <ul className="space-y-2.5 text-sm text-slate-300">
                {/* Highlighted / primary features */}
                {plan.features.filter(f => f.highlight).map((feat, idx) => (
                  <li key={`h-${idx}`} className="flex items-start gap-3 leading-relaxed">
                    <span className="flex-shrink-0 mt-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500/15 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                      ★
                    </span>
                    <span className="text-white font-semibold">{feat.label}</span>
                  </li>
                ))}

                {/* Divider */}
                <li className="pt-1 pb-0.5">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-px bg-slate-800/70" />
                    <span className="text-[10px] text-slate-600 font-semibold uppercase tracking-widest">also included</span>
                    <div className="flex-1 h-px bg-slate-800/70" />
                  </div>
                </li>

                {/* Standard / secondary features */}
                {plan.features.filter(f => !f.highlight).map((feat, idx) => (
                  <li key={`s-${idx}`} className="flex items-start gap-3 leading-relaxed">
                    <span className="flex-shrink-0 mt-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                      <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-slate-400 font-medium">{feat.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => {
                const token = localStorage.getItem('token');
                if (token) {
                  navigate('/member-space');
                } else {
                  navigate(`/auth?mode=signup&plan=${plan.id}`, {
                    state: { mode: 'signup', plan: plan.id, planName: plan.name }
                  });
                }
              }}
              className={`w-full py-4 px-5 rounded-xl text-sm font-bold transition-all duration-200 shadow-lg cursor-pointer transform active:scale-[0.98] flex items-center justify-center gap-1.5 ${plan.buttonBg}`}
            >
              <span>Start Free — {plan.name.split(' ')[0]}</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>
          </div>
        ))}
      </div>

      {/* Bottom reassurance bar */}
      <div className="max-w-2xl mx-auto text-center text-slate-500 text-xs space-y-1 pb-4">
        <p>🔒 No payment details required during your free month</p>
        <p>All three membership types receive identical access to every platform feature.</p>
      </div>
    </div>
  );
}
