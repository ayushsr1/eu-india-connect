import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BusinessChambersNetwork from '../home/chambers';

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
        { value: '+36%', label: 'Agri Tariff Reduction', description: 'Barriers lowered for EU agri-food exports to India' },
        { value: '€60B', label: 'Service Trade', description: '+243% growth over the last decade' },
        { value: '95%', label: 'Expansion Plans', description: 'EU companies plan to expand' },
      ],
      cards: [
        {
          icon: '🌍',
          title: 'Market Access',
          desc: '96.6% tariff elimination + streamlined customs for seamless EU-India trade.',
          highlight: 'Zero Tariff',
          stats: '€190B Trade Volume'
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
          stats: '6,000+ Companies'
        },
        {
          icon: '📈',
          title: 'Growth Projections',
          desc: 'Projected 2x growth in EU exports to India by 2032 with new market opportunities.',
          highlight: '+100% Growth',
          stats: '€4B Annual Savings'
        },
      ],
    },
    policy: {
      stats: [
        { value: '2030', label: 'Strategic Roadmap', description: 'Comprehensive 5-pillar agenda' },
        { value: '24', label: 'FTA Chapters', description: 'Comprehensive trade coverage' },
        { value: '5', label: 'Pillars', description: 'Prosperity, Security, Tech, Connectivity, People' },
      ],
      cards: [
        {
          icon: '📘',
          title: 'Strategic Agenda',
          desc: '2030 roadmap focusing on prosperity, security, sustainability, and global alignment.',
          highlight: 'Long-term Vision',
          stats: '5 Key Pillars'
        },
        {
          icon: '📑',
          title: 'Policy Briefs',
          desc: 'Concise analysis of FTA chapters, institutions, and implementation roadmap.',
          highlight: 'Downloadable',
          stats: '24 Chapters'
        },
        {
          icon: '🗓️',
          title: 'Partnership Timeline',
          desc: 'From 2004 foundations to 2026 launch and future milestones.',
          highlight: 'Interactive',
          stats: '22 Years Strong'
        },
        {
          icon: '⚖️',
          title: 'Regulatory Framework',
          desc: 'Harmonized standards, mutual recognition, and simplified compliance procedures.',
          highlight: 'Compliance Support',
          stats: '57% Cite Ease of Business'
        },
      ],
    },
    talent: {
      stats: [
        { value: '825K+', label: 'Indian Citizens in the EU', description: 'In 2023' },
        { value: '2,700+', label: 'Marie Curie Researchers', description: 'Since 2014' },
        { value: '1M+', label: 'Schengen Visas', description: 'Issued in 2024' },
      ],
      cards: [
        {
          icon: '✈️',
          title: 'Global Mobility',
          desc: 'Simplified visas, Blue Card pathways, and qualification recognition.',
          highlight: 'Fast-track Visas',
          stats: 'Highest Blue Card Issuance'
        },
        {
          icon: '🤝',
          title: 'People-to-People Ties',
          desc: 'Educational exchanges, cultural programs, and diaspora networks.',
          highlight: 'Cultural Bridge',
          stats: '1.7M+ Indian Diaspora'
        },
        {
          icon: '🔬',
          title: 'Research & Innovation',
          desc: 'Joint projects under Horizon Europe and collaborative tech initiatives.',
          highlight: 'Horizon Europe',
          stats: '€80B Horizon Europe Budget'
        },
        {
          icon: '🎓',
          title: 'Education & Skills',
          desc: 'Student exchanges, professional training, and qualification frameworks.',
          highlight: 'Talent Development',
          stats: '50K+ Indian Students'
        },
      ],
    },
  };

  const activeContent = content[displayTab];

  return (
    <section className="py-6 md:py-10 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">
            Who We Serve
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Your Gateway to EU-India Trade
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Tailored insights and opportunities for every stakeholder in the partnership
          </p>
        </div>

        {/* Tabs - With hover effects that change content */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-gray-100 rounded-3xl p-0.5 shadow-inner">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                onMouseEnter={() => setHoverTab(tab.id)}
                onMouseLeave={() => setHoverTab(null)}
                className={`
                  px-6 sm:px-8 py-3 rounded-3xl font-semibold transition-all duration-300
                  ${displayTab === tab.id
                    ? 'bg-orange-600 text-white shadow-lg scale-105'
                    : 'text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                <div className="text-sm sm:text-base">{tab.label}</div>
                <div className={`text-xs ${displayTab === tab.id ? 'text-orange-100' : 'text-gray-500'}`}>
                  {tab.badge}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Stats Row - With animation on change */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {activeContent.stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl border border-gray-200 p-5 text-center hover:shadow-md transition-all"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="text-3xl font-bold text-orange-600 mb-1">{stat.value}</div>
              <div className="text-sm font-semibold text-gray-700">{stat.label}</div>
              {stat.description && (
                <div className="text-xs text-gray-500 mt-1">{stat.description}</div>
              )}
            </div>
          ))}
        </div>

        {/* Main Content Grid - Equal height with flex */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Cards Section - 4 cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 h-full">
              {activeContent.cards.map((item, idx) => (
                <div
                  key={idx}
                  className="group bg-white rounded-xl border border-gray-200 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 flex flex-col h-full"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{item.icon}</div>
                    <span className="text-xs font-semibold bg-orange-50 text-orange-700 px-2 py-1 rounded-full">
                      {item.highlight}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                    {item.desc}
                  </p>
                  {item.stats && <div className="mt-auto pt-4 border-t text-xs text-gray-400">{item.stats}</div>}                 
                </div>
              ))}
            </div>
          </div>

          {/* Community Hub - Equal height with flex column */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl h-full flex flex-col overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-700 px-5 sm:px-6 py-4 rounded-t-2xl">
                <h3 className="text-lg sm:text-xl font-bold text-white">Community & Resources Hub</h3>
                <p className="text-orange-100 text-xs sm:text-sm mt-1">Connect, learn, and grow </p>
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
                      <span className="text-orange-600 font-medium text-sm group-hover:translate-x-1 transition-transform">Explore →</span>
                      </div>
                </Link>

                {/* Quick Links Grid */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
                  <div className="p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                    <div className="text-xl sm:text-2xl mb-1">🌐</div>
                    <div className="text-xs font-semibold">Global People Ties</div>
                    <div className="text-xs text-gray-600 hidden sm:block">Exchanges & culture</div>
                  </div>
                  <div className="p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                    <div className="text-xl sm:text-2xl mb-1">🔬</div>
                    <div className="text-xs font-semibold">R&I Collaboration</div>
                    <div className="text-xs text-gray-600 hidden sm:block">Horizon Europe</div>
                  </div>
                  <div className="p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                    <div className="text-xl sm:text-2xl mb-1">✈️</div>
                    <div className="text-xs font-semibold">Mobility Programs</div>
                    <div className="text-xs text-gray-600 hidden sm:block">Easier visas</div>
                  </div>
                  <div className="p-2 sm:p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-all cursor-pointer group">
                    <div className="text-xl sm:text-2xl mb-1">📅</div>
                    <div className="text-xs font-semibold">Events & Briefings</div>
                    <div className="text-xs text-gray-600 hidden sm:block">Webinars & summits</div>
                  </div>
                </div>

                {/* Live Dashboards */}
                <div className="border-t border-gray-200 pt-4 mb-4">
                  <div className="flex items-center justify-between p-2 sm:p-3 hover:bg-gray-50 rounded-lg transition-all cursor-pointer group">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="text-xl sm:text-2xl">📊</div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm sm:text-base">Live Trade Dashboards</div>
                        <div className="text-xs text-gray-500">Real-time tariffs, FDI & exports</div>
                      </div>
                    </div>
                    <span className="text-orange-600 text-sm group-hover:translate-x-1 transition-transform">Access →</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                to="/chambers"
                className="w-full mt-auto py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all shadow-md flex items-center justify-center gap-2 text-sm sm:text-base">
                  Connect with FEBI 
                  <span className="group-hover:translate-x-1 transition-transform">→</span> 
                </Link>              
                {/* Member Count Badge */}
                <div className="mt-3 text-center">
                  <span className="text-xs ">✨ 🏢 Federation of European Business in India (FEBI) </span>
                </div>
              </div>
            </div>
          </div>
        </div>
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
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}