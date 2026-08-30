"use client";
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, FileText, Globe, Zap, Shield, TrendingUp } from 'lucide-react';
import { Helmet } from "react-helmet-async";

export default function FTA2026() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'tariffs', label: 'Tariffs' },
    { id: 'agri', label: 'Agri-Food' },
    { id: 'services', label: 'Services' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'agenda', label: '2030 Agenda' },
    { id: 'downloads', label: 'Downloads' },
  ];

  return (
    <>
      <Helmet>
        <title>Historic FTA 2026 | EU-India Connect</title>
        <meta
          name="description"
          content="Explore the historic free trade agreement of 2026 between the EU and India. Access official releases, tariff schedules, sustainability commitments, and downloads."
        />
        <meta property="og:title" content="Historic Free Trade Agreement 2026 | EU-India Connect" />
        <meta
          property="og:description"
          content="Official updates, tariff schedules, agri-food frameworks, and download links for the EU-India FTA 2026."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://euindiaconnect.com/fta-2026" />
        <link rel="canonical" href="https://euindiaconnect.com/fta-2026" />
      </Helmet>

      <article className="w-full bg-surface">
        {/* Hero Header */}
        <header className="relative bg-slate-900 overflow-hidden rounded-[2.5rem] mb-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/10 pointer-events-none" />
        
        <div className="relative z-10 px-8 md:px-16 py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-xl px-6 py-2 rounded-full mb-10 text-[10px] font-black tracking-[0.2em] text-secondary uppercase">
            🇪🇺 🇮🇳 Official Release • January 2026
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.95] tracking-tighter mb-10">
            The <span className="text-secondary italic">Historic</span> FTA 2026
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto font-medium leading-relaxed">
            Unlocking a new era of prosperity for 2 billion people. The most ambitious trade agreement in the history of the EU and India.
          </p>
        </div>
      </header>

      {/* Tabs Navigation */}
      <nav className="sticky top-20 z-40 bg-white dark:bg-slate-900/80 backdrop-blur-xl border border-border rounded-3xl p-3 mb-16 shadow-xl max-w-6xl mx-auto">
        <div className="flex overflow-x-auto gap-2 no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-4 whitespace-nowrap font-black text-[10px] uppercase tracking-widest rounded-2xl transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-lg scale-105'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content Area */}
      <section className="section-container min-h-[500px]">
        {activeTab === 'overview' && (
          <div className="animate-fade-in space-y-16">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-[2.5rem] p-12 border border-border relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10"><Globe className="w-32 h-32" /></div>
              <blockquote className="relative z-10">
                <p className="text-2xl md:text-4xl font-medium italic text-slate-700 dark:text-slate-300 mb-8 leading-tight tracking-tight">
                  "The EU and India make history today... We have created a free trade zone of 2 billion people, built on mutual trust and shared prosperity."
                </p>
                <cite className="text-right block font-black text-primary uppercase tracking-widest text-xs">
                  — Ursula von der Leyen, President of the European Commission
                </cite>
              </blockquote>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { val: "96.6%", label: "EU Export Reductions", icon: <TrendingUp /> },
                { val: "€4BN", label: "Annual Duty Savings", icon: <Zap /> },
                { val: "2X", label: "EU Exports by 2032", icon: <TrendingUp /> },
                { val: "99%", label: "India Export Access", icon: <Shield /> }
              ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-border shadow-xl hover:border-primary/30 transition-all group">
                  <div className="text-primary mb-6 group-hover:scale-110 transition-transform">{stat.icon}</div>
                  <div className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">{stat.val}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tariffs' && (
          <div className="animate-fade-in grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Tariff Revolution</h2>
              <p className="text-lg text-slate-500 font-medium leading-relaxed">
                Aggressive reduction of trade barriers across critical industrial sectors.
              </p>
              <ul className="space-y-6">
                {[
                  { label: "Automotive", desc: "110% → 10% reduction over 5-10 years" },
                  { label: "Industrial Machinery", desc: "Up to 44% → complete elimination" },
                  { label: "Pharmaceuticals", desc: "11% → zero-duty across major lines" },
                  { label: "Technical Textiles", desc: "Zero-duty access for Indian exports" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-6 items-start">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2.5" />
                    <div>
                      <div className="font-black text-slate-900 dark:text-white uppercase tracking-tight">{item.label}</div>
                      <div className="text-sm text-slate-500 font-medium">{item.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary/5 rounded-[2.5rem] p-10 border border-primary/10 flex items-center justify-center">
               <div className="text-center">
                 <div className="text-6xl font-black text-primary mb-4 tracking-tighter">92.1%</div>
                 <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Of Indian Tariff Lines Covered</p>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'downloads' && (
          <div className="animate-fade-in grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "EU Official Press Release", date: "27 Jan 2026", type: "Full Announcement" },
              { title: "India Strategic Factsheet", date: "Jan 2026", type: "Economic Impact" },
              { title: "Tariff Reduction Schedule", date: "2026-2032", type: "Technical Data" }
            ].map((doc, i) => (
              <a key={i} href="#" className="group bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-border shadow-xl hover:shadow-2xl hover:border-primary/30 transition-all">
                <div className="p-4 bg-primary/5 text-primary rounded-2xl w-fit mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 leading-tight tracking-tight">{doc.title}</h3>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">{doc.date} • {doc.type}</div>
                <div className="flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-widest">
                  Download PDF <Download className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        )}
        
        {/* Placeholder for other tabs to maintain layout */}
        {!['overview', 'tariffs', 'downloads'].includes(activeTab) && (
          <div className="animate-fade-in flex flex-col items-center justify-center py-20 text-center">
            <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-full mb-8"><Zap className="w-12 h-12 text-slate-400" /></div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter mb-4">Section Under Review</h2>
            <p className="text-slate-500 font-medium max-w-md">The detailed technical specifications for this {activeTab} chapter are being updated for the 2026 protocol.</p>
          </div>
        )}
      </section>
    </article>
  </>
  );
}