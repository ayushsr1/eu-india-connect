import React, { useState } from 'react';
import { Link } from 'react-router-dom';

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
          stats: '€132B FDI Stock'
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
          title: 'Global Mobility',
          desc: 'A one-stop hub in India to streamline worker movement',
          highlight: 'European Legal Gateway Office',
          stats: 'Digital Talent Bridge'
        },
        {
          icon: '🤝',
          title: 'Research & Career Growth',
          desc: 'Supporting doctoral training and staff exchanges via the EU-CSIR co-funding mechanism',
          highlight: 'Scientific Excellence',
          stats: '2,800+ Indian MSCA Fellows'
        },
        {
          icon: '🔬',
          title: 'Research & Innovation',
          desc: 'Deepening ties through Erasmus Mundus Joint Masters and Jean Monnet networks.',
          highlight: 'Horizon Europe',
          stats: '5,000+ Indian Erasmus Students' 
        },
        {
          icon: '🎓',
          title: 'Education & Skills',
          desc: '70% of Indian students studying abroad pursue STEM fields',
          highlight: 'Talent Development',
          stats: '1.7M+ Indian Diaspora'
        },
      ],
    },
  };

  const activeContent = content[displayTab];

  return (
    <section>
      {/* Header */}
      <header className="text-center mb-6">
        <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500 uppercase tracking-wider">
          Empowering Global Growth
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
          Your Gateway to EU-India Trade
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Tailored insights and opportunities for every stakeholder in the partnership
        </p>
      </header>

      {/* Tabs - With hover effects that change content */}
      <nav aria-label="Audience Segments" className="flex justify-center mb-12 w-full px-2">
        <div className="flex flex-col sm:flex-row bg-gray-200 rounded-3xl shadow-inner w-full sm:w-auto gap-1.5 sm:gap-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              onMouseEnter={() => setHoverTab(tab.id)}
              onMouseLeave={() => setHoverTab(null)}
              className={`
                  flex-1 sm:flex-none px-4 sm:px-8 py-3 rounded-3xl font-bold transition-all duration-300
                  ${displayTab === tab.id
                  ? 'bg-gradient-to-r from-primary to-orange-500 text-white shadow-lg sm:scale-105'
                  : 'text-gray-600 hover:bg-gray-200'
                }
                `}
            >
              <div className="text-sm sm:text-base">{tab.label}</div>
              <div className={`text-xs ${displayTab === tab.id ? 'text-blue-100' : 'text-gray-500'}`}>
                {tab.badge}
              </div>
            </button>
          ))}
        </div>
      </nav>

      {/* Stats Row - With animation on change */}
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {activeContent.stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-gray-200 p-5 text-center hover:shadow-md transition-all flex flex-col"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <dt className="order-1 text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-orange-500 mb-1">{stat.value}</dt>
            <dd className="order-2">
              <div className="text-sm font-semibold text-gray-700">{stat.label}</div>
              {stat.description && (
                <div className="text-xs text-gray-500 mt-1">{stat.description}</div>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {/* Main Content Grid - Equal height with flex */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Cards Section - 4 cards */}
        <div className="lg:col-span-7">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 h-full">
            {activeContent.cards.map((item, idx) => (
              <li key={idx}>
                <article
                  className="group bg-white rounded-xl border border-gray-200 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:border-orange-400 hover:-translate-y-1 flex flex-col h-full"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{item.icon}</div>
                    <span className="text-xs font-semibold bg-orange-50 text-orange-600 border border-orange-100 px-2 py-1 rounded-full">
                      {item.highlight}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                    {item.desc}
                  </p>
                  {item.stats && <div className="mt-auto pt-4 border-t text-xs text-gray-400">{item.stats}</div>}
                </article>
              </li>
            ))}
          </ul>
        </div>

        {/* Community Hub - Equal height with flex column */}
        <aside className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl h-full flex flex-col overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-orange-500 px-5 sm:px-6 py-4 rounded-t-2xl">
              <h3 className="text-lg sm:text-xl font-bold text-white">Community & Resources Hub</h3>
              <p className="text-blue-100 text-xs sm:text-sm mt-1">Connect, learn, and grow </p>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-grow">
              {/* Business Chambers */}
              <Link
                to="/chambers"
                className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all cursor-pointer group mb-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-2xl sm:text-3xl">🏢</div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm sm:text-base">Business Chambers Network</h5>
                    <p className="text-xs text-gray-600">Connect with EU & Indian trade associations</p>
                  </div>
                  <span className="text-orange-500 font-medium text-sm group-hover:translate-x-1 transition-transform">Explore →</span>
                </div>
              </Link>

              {/* Quick Links Grid */}
              <nav aria-label="Community Quick Links" className="mb-4">
                <ul className="grid grid-cols-2 gap-2 sm:gap-3">
                  <li>
                    <a href="#" className="block p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                      <div className="text-xl sm:text-2xl mb-1">🌐</div>
                      <div className="text-xs font-semibold text-gray-900">Global People Ties</div>
                      <div className="text-xs text-gray-600 hidden sm:block">Exchanges & culture</div>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                      <div className="text-xl sm:text-2xl mb-1">🔬</div>
                      <div className="text-xs font-semibold text-gray-900">R&I Collaboration</div>
                      <div className="text-xs text-gray-600 hidden sm:block">Horizon Europe</div>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                      <div className="text-xl sm:text-2xl mb-1">✈️</div>
                      <div className="text-xs font-semibold text-gray-900">Mobility Programs</div>
                      <div className="text-xs text-gray-600 hidden sm:block">Easier visas</div>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                      <div className="text-xl sm:text-2xl mb-1">📅</div>
                      <div className="text-xs font-semibold text-gray-900">Events & Briefings</div>
                      <div className="text-xs text-gray-600 hidden sm:block">Webinars & summits</div>
                    </a>
                  </li>
                </ul>
              </nav>

              {/* Live Dashboards */}
              <section aria-label="Live Dashboards" className="border-t border-gray-200 pt-4 mb-4">
                <a href="#" className="flex items-center justify-between p-2 sm:p-3 hover:bg-gray-50 rounded-lg transition-all cursor-pointer group">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="text-xl sm:text-2xl">📊</div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">Live Trade Dashboards</div>
                      <div className="text-xs text-gray-500">Real-time tariffs, FDI & exports</div>
                    </div>
                  </div>
                  <span className="text-orange-500 text-sm group-hover:translate-x-1 transition-transform">Access →</span>
                </a>
              </section>

              {/* CTA Button */}
              <Link
                to="/chambers"
                className="mt-auto py-3 bg-gradient-to-r from-primary to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white font-semibold rounded-lg transition-all shadow-md flex items-center justify-center gap-2 text-sm sm:text-base border-none">
                Connect with FEBI
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              {/* Member Count Badge */}
              <div className="mt-3 text-center">
                <span className="text-xs ">✨ 🏢 Federation of European Business in India (FEBI) </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}