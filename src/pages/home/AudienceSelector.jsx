import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function AudienceSelector() {
  const [activeTab, setActiveTab] = useState('business');
  const [hoverTab, setHoverTab] = useState(null);

  // Use hoverTab if hovering, otherwise use activeTab
  const displayTab = hoverTab || activeTab;

  const tabs = [
    { id: 'business', label: 'Businesses', badge: 'For Companies' },
    { id: 'policy', label: 'Policy Experts', badge: 'Government & Institutions' },
    { id: 'talent', label: 'Talent & Mobility', badge: 'People & Innovation' },
  ];

  const content = {
    business: {
      stats: [
        { value: '+90%', label: 'EU goods exports', description: 'Will be eliminated or reduced' },
        { value: '€37B', label: 'India services exports', description: '94.74% growth from 2019 to 2024' },
        { value: '95%', label: 'Expansion Plans', description: 'EU companies plan to expand' },
      ],
      cards: [
        {
          icon: '🌍',
          title: 'Market Access',
          desc: '96.6% tariff elimination + streamlined customs for seamless EU-India trade.',
          highlight: 'Zero Tariff',
          stats: '0% Tarrif on Olive Oil over 5 years'
        },
        {
          icon: '💼',
          title: 'Investment Opportunities',
          desc: 'New FDI channels, joint ventures in manufacturing, renewables, and tech sectors.',
          highlight: 'FDI Simplified',
          stats: '€132.8B FDI Stock (2024)'
        },
        {
          icon: '🔗',
          title: 'Supply Chain Resilience',
          desc: 'Regulatory cooperation and faster clearance for secure, efficient global chains.',
          highlight: 'Faster Clearance',
          stats: 'Cutting the Red Tape'
        },
        {
          icon: '📈',
          title: 'Growth Projections',
          desc: 'Projected 2x growth in EU exports to India by 2032 with new market opportunities.',
          highlight: '+100% Growth',
          stats: 'EU is India\'s largest trading partner '
        },
      ],
    },
    policy: {
      stats: [
        { value: '2030', label: 'Strategic Roadmap', description: 'Comprehensive 5-pillar agenda' },
        { value: '20', label: 'FTA Chapters', description: 'Comprehensive trade coverage' },
        { value: '3.7M', label: 'Jobs Supported', description: 'by 6000+ EU companies in India' },
      ],
      cards: [
        {
          icon: '👩‍💼',
          title: 'Women Economic Empowerment',
          desc: 'Binding commitments on gender equality and labour rights promoting women’s participation in global trade',
          highlight: 'Inclusive Growth',
          stats: 'ILO-backed Standards'
        },
        {
          icon: '🌱',
          title: 'Climate & Carbon Transition',
          desc: 'Jointly advancing carbon markets, green hydrogen, and industrial decarbonisation to meet net-zero targets economies',
          highlight: 'Net Zero Alignment',
          stats: 'Carbon Markets + Hydrogen'
        },
        {
          icon: '🧠',
          title: 'Digital Governance & Disinformation',
          desc: 'Promoting secure digital ecosystems and ensuring fair, transparent and human-centric digital platforms',
          highlight: 'Trusted Digital Space',
          stats: 'AI + Data Governance'
        },
        {
          icon: '🛡️',
          title: 'Security & Hybrid Threats',
          desc: 'Strengthening cooperation to counter cyber threats and hybrid risks, ensuring stability in a complex geopolitical environment',
          highlight: 'Strategic Security',
          stats: 'Cyber + Defence'
        },
      ],
    },
    talent: {
      stats: [
        { value: '825K+', label: 'Indian Citizens in the EU', description: 'In 2023' },
        { value: '2,700+', label: 'Marie Curie Researchers', description: 'Since 2014' },
        { value: '€1 billion', label: 'funding opportunities', description: 'Under the Choose Europe initiative' },
      ],
      cards: [
        {
          icon: '✈️',
          title: 'Talent & Mobility',
          desc: 'A comprehensive guide to streamlining professional, research, and skilled worker movement between the EU and India.',
          highlight: 'Visa & Blue Cards',
          stats: 'Legal Mobility Pathways'
        },
        {
          icon: '💼',
          title: 'Premium Career Corridor',
          desc: 'Connecting top Indian tech leaders and engineers with major European employers in India.',
          highlight: 'Corporate Talent Pipelines',
          stats: '3.7M Local Jobs Created'
        },
        {
          icon: '🔬',
          title: 'Industrial Tech & Innovation',
          desc: 'Shaping next-generation R&D, TTC sovereign tech, and joint semiconductor initiatives.',
          highlight: 'Tech & R&D Initiatives',
          stats: 'Horizon Europe Grants'
        },
       {
          icon: '📅',
          title: 'Strategic Forum & Briefings',
          desc: 'Curated policy roundtables, digital business webinars, and high-level corporate event networking opportunities.',
          highlight: 'Events & Briefings',
          stats: 'Exclusive Partner Forums'
        },
      ],
    },
  };

  const activeContent = content[displayTab];

  const renderTabContent = (content) => (
    <div className="w-full animate-fade-in mt-6 sm:mt-0">
      {/* Stats Row */}
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {content.stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-border p-6 text-center hover:shadow-lg transition-all duration-300 hover:border-primary/50 group"
          >
            <dt className="text-4xl font-extrabold text-primary group-hover:text-secondary transition-colors mb-2">{stat.value}</dt>
            <dd>
              <div className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">{stat.label}</div>
              {stat.description && (
                <div className="text-xs text-slate-500 font-medium">{stat.description}</div>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {content.cards.map((item, idx) => {
          const cardContent = (
            <article
              className="group bg-white dark:bg-slate-900 rounded-3xl border border-border p-6 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] hover:border-primary/30 hover:-translate-y-2 flex flex-col h-full relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="text-4xl filter drop-shadow-sm group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
              </div>
              
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-3 block">
                {item.highlight}
              </span>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors tracking-tight leading-tight">
                {item.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium flex-grow mb-6">
                {item.desc}
              </p>

              {item.stats && (
                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest line-clamp-1">
                    {item.stats}
                  </span>
                  <div className="w-6 h-6 shrink-0 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              )}
            </article>
          );

          return (
            <li key={idx} className="h-full">
              {item.path ? (
                <Link to={item.path} className="block h-full cursor-pointer focus:outline-none">
                  {cardContent}
                </Link>
              ) : (
                cardContent
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="w-full">
      {/* Header */}
      <header className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-bold tracking-wide uppercase mb-6 shadow-sm">
          Empowering Global Growth
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
          Your Gateway to <span className="aura-text">EU-India Trade</span>
        </h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium">
          Tailored insights and opportunities for every stakeholder in the partnership
        </p>
      </header>

      {/* Tabs */}
      <nav aria-label="Audience Segments" className="flex justify-center mb-12 w-full px-2">
        <div className="flex flex-col sm:flex-row bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-3xl sm:rounded-[2rem] w-full sm:w-auto gap-1.5">
          {tabs.map((tab) => {
            const isActive = displayTab === tab.id;
            return (
              <React.Fragment key={tab.id}>
                <button
                  id={`tab-btn-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (typeof window !== 'undefined' && window.innerWidth < 640) {
                      // 150ms delay ensures React has fully updated the DOM and heights have settled
                      setTimeout(() => {
                        const el = document.getElementById(`tab-btn-${tab.id}`);
                        if (el) {
                          // Scroll exactly to the button with 20px breathing room at the top
                          const y = el.getBoundingClientRect().top + window.scrollY - 80;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                        }
                      }, 150);
                    }
                  }}
                  onMouseEnter={() => setHoverTab(tab.id)}
                  onMouseLeave={() => setHoverTab(null)}
                  className={`
                    w-full sm:w-auto transition-all duration-300 rounded-[1.5rem] sm:rounded-[1.75rem] px-6 py-4 sm:px-8 sm:py-3.5 flex flex-col items-center justify-center border text-center
                    ${isActive
                      ? 'bg-aura-gradient text-white border-transparent shadow-xl scale-[1.02] sm:scale-105'
                      : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-sm hover:shadow-md hover:border-orange-500/50 hover:bg-slate-50 mt-3 sm:mt-0 sm:bg-transparent sm:dark:bg-transparent sm:border-transparent sm:dark:border-transparent sm:shadow-none sm:hover:shadow-none sm:hover:border-transparent sm:hover:bg-white/80'
                    }
                  `}
                >
                  <div className="flex flex-col items-center text-center w-full">
                    {/* Title with cute pulsing beacon */}
                    <div className="flex items-center gap-1.5 justify-center">
                      <span className="font-extrabold text-sm sm:text-base tracking-tight">{tab.label}</span>
                      {!isActive && (
                        <span className="relative flex h-1.5 w-1.5 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
                        </span>
                      )}
                    </div>
                    
                    {/* Subtitle with cute micro-badge */}
                    <div className="flex items-center gap-2 mt-1 justify-center">
                      <span className={`text-[9px] uppercase tracking-widest ${isActive ? 'text-white/85' : 'text-slate-500 font-extrabold'}`}>
                        {tab.badge}
                      </span>
                      <span className={`text-[8px] font-mono uppercase tracking-wider font-black px-1.5 py-0.5 rounded border leading-none ${
                        isActive 
                          ? 'bg-white/20 border-white/30 text-white' 
                          : 'bg-orange-50 dark:bg-orange-950/20 border-orange-100 dark:border-orange-900/40 text-orange-600 dark:text-orange-400'
                      }`}>
                        {isActive ? 'Active' : 'Open'}
                      </span>
                    </div>
                  </div>
                </button>
                {isActive && (
                  <div className="sm:hidden w-full px-2 pb-4 mt-4">
                    {renderTabContent(content[tab.id])}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="hidden sm:block mb-16">
        {renderTabContent(activeContent)}
      </div>

      {/* Community Hub - Converted to Horizontal Banner */}
      <div className="bg-gradient-to-br from-blue-500 via-blue-900 to-orange-700 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden text-white w-full relative group/card">
      {/* Continuous Ambient Background Glows (Pulsing Animation) */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none animate-pulse duration-1000" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl pointer-events-none animate-pulse duration-700 delay-500" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Banner Title */}
        <div className="lg:col-span-4 bg-aura-gradient p-8 md:p-10 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-[2px] pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2 drop-shadow-sm">
              Community &<br/>Resources Hub
            </h3>
            <p className="text-white/90 text-sm font-semibold tracking-widest uppercase mb-6 animate-pulse">
              Connect, learn, and grow
            </p>
            <Link
              to="misc/hs-codes"
              className="inline-flex items-center justify-center bg-white text-slate-900 hover:bg-orange-500 hover:text-white py-3.5 px-7 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 group/btn border border-white/40 animate-bounce duration-1000">
              <span>Discover HS Code 2026</span>
              <span className="ml-2 inline-block transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
            </Link> 
          </div>
        </div>

        {/* Links Grid */}
        <div className="lg:col-span-8 p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Quick Links Grid with Staggered Floating Animations */}
          <ul className="grid grid-cols-2 gap-4">
            {[
              { icon: '💶', label: 'EU Funding & Tenders', sub: 'Grants & Tenders', path: '/misc/eu-funding-and-tenders', anim: 'animate-[bounce_3s_infinite]' },
              { icon: '🔬', label: 'EU Data Explorer', sub: 'EU Datasets', path: '/misc/eu-stats', anim: 'animate-[pulse_2s_infinite]' },
              { icon: '✈️', label: 'EU Culture & Heritage', sub: 'Historical Artifacts', path: '/misc/european-culture-and-heritage', anim: 'animate-[bounce_4s_infinite]' },
              { icon: '📅', label: 'Strategic Forum', sub: 'Roundtables', path: '/framework-and-policy/strategic-agenda', anim: 'animate-[pulse_3s_infinite]' }
            ].map((link, i) => (
              <li key={i}>
                <Link 
                  to={link.path} 
                  className="block p-4 bg-white/5 rounded-2xl border border-white/10 text-center hover:border-orange-500/60 hover:bg-white/[0.08] transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/10"
                >
                  {/* Icon has active non-hover motion built in */}
                  <div className={`text-3xl mb-1.5 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6 inline-block ${link.anim}`}>
                    {link.icon}
                  </div>
                  <div className="text-[11px] font-bold text-white uppercase tracking-tight group-hover:text-orange-300 transition-colors">
                    {link.label}
                  </div>
                  <div className="text-[9px] text-slate-400 font-semibold group-hover:text-white transition-colors mt-0.5">
                    {link.sub}
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* High-Impact Feature Cards */}
          <div className="space-y-4">
            {/* Business Chambers */}
            <Link
              to="/chambers"
              className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-orange-500/30 hover:border-orange-500 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer group hover:-translate-y-0.5 shadow-[0_0_15px_rgba(249,115,22,0.15)] hover:shadow-[0_0_25px_rgba(249,115,22,0.3)]"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl p-2 bg-orange-500/10 rounded-xl border border-orange-500/20 group-hover:scale-110 group-hover:bg-orange-500/20 transition-all duration-300">
                  🏢
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base group-hover:text-orange-300 transition-colors flex items-center gap-2">
                    Business Chambers
                    <span className="inline-block w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                  </h4>
                  <p className="text-xs text-slate-400 font-medium group-hover:text-slate-300">
                    EU & Indian associations
                  </p>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/40 group-hover:bg-orange-500 group-hover:border-orange-500 transition-all duration-300">
                <ArrowRight className="text-orange-400 w-4 h-4 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>

            {/* Live Dashboards */}
            <Link 
              to="/explore-trade-data" 
              className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-orange-500/30 hover:border-orange-500 hover:bg-white/[0.08] transition-all duration-300 group hover:-translate-y-0.5 shadow-[0_0_15px_rgba(249,115,22,0.15)] hover:shadow-[0_0_25px_rgba(249,115,22,0.3)]"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl p-2 bg-orange-500/10 rounded-xl border border-orange-500/20 group-hover:scale-110 group-hover:bg-orange-500/20 transition-all duration-300">
                  📊
                </div>
                <div>
                  <div className="font-bold text-white text-sm md:text-base group-hover:text-orange-300 transition-colors flex items-center gap-2">
                    Trade Dashboards
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <div className="text-xs text-slate-400 font-medium group-hover:text-slate-300">
                    Tariffs, FDI & exports
                  </div>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/40 group-hover:bg-orange-500 group-hover:border-orange-500 transition-all duration-300">
                <ArrowRight className="text-orange-400 w-4 h-4 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>
          </div>

        </div>
      </div>
    </div>
      
    </div>
  );
}