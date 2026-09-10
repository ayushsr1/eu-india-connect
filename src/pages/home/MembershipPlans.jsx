import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MembershipPlans() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribedResult, setSubscribedResult] = useState(null);
  const [error, setError] = useState('');

  const plans = [
    {
      id: 'academic',
      name: 'Academic & Policy Researcher',
      price: 49,
      period: 'month',
      badge: 'Research Corridor',
      color: 'border-slate-800 bg-slate-900/60',
      buttonBg: 'bg-slate-800 hover:bg-slate-700 text-white',
      features: [
        'Access to Bilateral Trade Datasets & Eurostat Teasers',
        'Strategic Policy Briefs & FTA 2026 Timelines',
        'Academic EBSI Verifiable Credential',
        'Standard Community Forum Network'
      ]
    },
    {
      id: 'professional',
      name: 'Trade Specialist & Consultant',
      price: 199,
      period: 'month',
      badge: 'MOST POPULAR 🌟',
      popular: true,
      color: 'border-blue-500 bg-gradient-to-b from-blue-950/80 to-slate-900 shadow-2xl scale-105',
      buttonBg: 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold',
      features: [
        'Full HS-Code Tariff Engine & Market Access Data',
        'Schengen Tech Visa & Talent Mobility Corridors',
        'EBSI Timestamp Document Notarization',
        'Verified Trade Specialist Badge & Listing',
        'Priority Business Chamber Networking'
      ]
    },
    {
      id: 'corporate',
      name: 'Corporate & Enterprise Network',
      price: 599,
      period: 'month',
      badge: 'Enterprise Institutional',
      color: 'border-amber-500/50 bg-slate-900/80',
      buttonBg: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
      features: [
        'Dedicated EBSI DID Node & Verifiable Credential',
        'Full Supply Chain Track & Trace Audit Streams',
        'Direct Concierge to EU-India Chamber Heads',
        'Custom Regulatory Briefing & Policy Advisory',
        'Unlimited Team Seats & Corporate Portal Access'
      ]
    }
  ];

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!email || !selectedPlan) {
      setError('Please provide a valid email address.');
      return;
    }
    setLoading(true);
    setError('');

    const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:1337';

    try {
      const response = await fetch(`${API_BASE}/v1/membership/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, planTier: selectedPlan.id })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to complete transaction.');

      setSubscribedResult(data);
    } catch (err) {
      setError(err.message || 'Payment system error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans py-16 px-4 sm:px-6 lg:px-8">
      {/* 🏛️ Top Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">
          <span>● EBSI Mainnet Verified Accreditation</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Unlock EU-India Bilateral Membership
        </h1>
        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
          Obtain official EBSI Verifiable Credentials, trade intelligence, policy corridors, and bilateral business networks.
        </p>

        <div className="mt-6 flex justify-center items-center gap-3 text-sm">
          <span className="text-slate-400">Already hold an active membership?</span>
          <button
            onClick={() => navigate('/auth?mode=login', { state: { mode: 'login' } })}
            className="text-amber-400 hover:text-amber-300 font-bold underline transition-colors cursor-pointer"
          >
            Sign In Here →
          </button>
        </div>
      </div>

      {/* 💳 Plans Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-16">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-3xl p-8 border transition-all relative flex flex-col justify-between h-full ${plan.color}`}
          >
            {plan.badge && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-orange-500 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-lg">
                {plan.badge}
              </div>
            )}

            <div>
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 my-4">
                <span className="text-4xl font-extrabold text-white">€{plan.price}</span>
                <span className="text-sm font-medium text-slate-400">/{plan.period}</span>
              </div>

              <ul className="space-y-3.5 my-6 text-sm text-slate-300">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => {
                const token = localStorage.getItem('token');
                if (token) {
                  // Existing member, open instant verification modal or redirect
                  setSelectedPlan(plan);
                } else {
                  // New user selecting a tier -> Sign Up UI comes first!
                  navigate(`/auth?mode=signup&plan=${plan.id}`, {
                    state: { mode: 'signup', plan: plan.id, planName: plan.name, price: plan.price }
                  });
                }
              }}
              className={`w-full py-3.5 px-4 rounded-2xl text-sm transition-all shadow-lg cursor-pointer ${plan.buttonBg}`}
            >
              Select {plan.name.split(' ')[0]} Plan →
            </button>
          </div>
        ))}
      </div>

      {/* 🔐 Instant EBSI Verification / Subscribe Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl p-8 relative shadow-2xl">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>

            {!subscribedResult ? (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-lg font-bold">
                    🏛️
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Confirm {selectedPlan.name}</h3>
                    <p className="text-xs text-slate-400">Total: €{selectedPlan.price}/month • EBSI Notarized</p>
                  </div>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4 my-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Corporate / Member Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@organization.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  {error && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-xl">
                      ⚠️ {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-sm shadow-xl transition-all disabled:opacity-50"
                  >
                    {loading ? 'Processing EBSI Notarization...' : `Pay €${selectedPlan.price} & Issue Verifiable Credential ⚡`}
                  </button>
                </form>

                <p className="text-[11px] text-center text-slate-500">
                  🔒 Secured by European Blockchain Services Infrastructure (EBSI v4 Token Endpoint)
                </p>
              </div>
            ) : (
              /* 🎉 Instant EBSI Credential Issuance Certificate */
              <div className="text-center space-y-4 animate-scale-up">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-2xl mx-auto">
                  ✓
                </div>

                <h3 className="text-xl font-bold text-white">Membership Activated!</h3>
                <p className="text-xs text-slate-300">
                  An EBSI Verifiable Credential has been notarized for <strong className="text-white">{subscribedResult.credentialSubject?.email}</strong>.
                </p>

                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-left font-mono text-[11px] text-emerald-400 space-y-1.5 overflow-x-auto">
                  <div className="text-slate-400 font-bold">📜 EBSI VERIFIABLE CREDENTIAL (VC):</div>
                  <div>ID: {subscribedResult.verifiableCredential?.id}</div>
                  <div>Issuer: {subscribedResult.verifiableCredential?.issuer}</div>
                  <div>Holder DID: {subscribedResult.verifiableCredential?.credentialSubject?.id}</div>
                  <div>Tier: <span className="text-amber-400 font-bold">{subscribedResult.planTier?.toUpperCase()}</span></div>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlan(null);
                    navigate('/');
                  }}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
                >
                  Return to EU-India Connect Portal →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
