"use client";
import React, { useState } from 'react';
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
        <meta name="description" content="Explore the historic free trade agreement of 2026 between the EU and India. Access official releases, tariff schedules, sustainability commitments, and downloads." />
        <meta property="og:title" content="Historic Free Trade Agreement 2026 | EU-India Connect" />
        <meta property="og:description" content="Official updates, tariff schedules, agri-food frameworks, and download links for the EU-India FTA 2026." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://euindiaconnect.com/fta-2026" />
        <link rel="canonical" href="https://euindiaconnect.com/fta-2026" />
      </Helmet>

      <article className="w-full bg-surface">
        <header className="relative bg-slate-900 overflow-hidden rounded-[2.5rem] mb-12 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/10 pointer-events-none" />
          <div className="relative z-10 px-8 md:px-16 py-20 md:py-28 text-center">
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-xl px-6 py-2 rounded-full mb-10 text- font-black tracking-[0.2em] text-secondary uppercase">
              🇪🇺 🇮🇳 Official Release • 04 SEP 2026 • PIB Delhi
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.95] tracking-tighter mb-10">
              The <span className="text-secondary italic">Historic</span> FTA 2026
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto font-medium leading-relaxed">
              Unlocking a new era for 2 billion people, a quarter of global GDP, a third of world trade and a USD 24 trillion market.
            </p>
          </div>
        </header>

        <nav className="sticky top-20 z-40 bg-white dark:bg-slate-900/80 backdrop-blur-xl border border-border rounded-3xl p-3 mb-16 shadow-xl max-w-6xl mx-auto">
          <div className="flex overflow-x-auto gap-2 no-scrollbar">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-8 py-4 whitespace-nowrap font-black text- uppercase tracking-widest rounded-2xl transition-all duration-300 ${activeTab === tab.id? 'bg-primary text-white shadow-lg scale-105' : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500'}`}>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        <section className="section-container min-h- pb-32 mb-12 max-w-6xl mx-auto px-6">
          {activeTab === 'overview' && (
            <div className="animate-fade-in space-y-16">
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-[2.5rem] p-12 border border-border relative overflow-hidden">
                <blockquote className="relative z-10">
                  <p className="text-2xl md:text-4xl font-medium italic text-slate-700 dark:text-slate-300 mb-8 leading-tight tracking-tight">
                    "India-EU FTA opens huge opportunities for farmers, MSMEs, innovators, startups and businesses in India and Europe."
                  </p>
                  <cite className="text-right block font-black text-primary uppercase tracking-widest text-xs">— Shri Piyush Goyal, Commerce and Industry Minister - 04 SEP 2026 Mumbai</cite>
                </blockquote>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { val: "2BN", label: "People Covered" },
                  { val: "$140BN", label: "Trade Doubled in Last Decade" },
                  { val: ">95%", label: "Goods Tariffs Scrapped/Reduced" },
                  { val: "USD 24T", label: "Combined Market" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-border shadow-xl">
                    <div className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">{stat.val}</div>
                    <div className="text- font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tariffs' && (
            <div className="animate-fade-in py-12 space-y-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-black tracking-tighter mb-6">Tariff Revolution</h2>
                <div className="bg-white p-8 md:p-10 rounded- border shadow-sm">
                  <p className="text-slate-600 leading-relaxed">
                    Per PIB 04 SEP 2026, Belgian PM Bart De Wever noted tariffs on more than 95% of Indian and European goods exports would be scrapped or reduced. FTA was deftly negotiated while protecting sensitive sectors on both sides.
                  </p>
                </div>
              </div>
              <h2 className="text-4xl font-black tracking-tighter mb-6">Tariff Revolution</h2>
              <p className="text-slate-500">Per PIB 04 SEP 2026, Belgian PM Bart De Wever noted tariffs on more than 95% of Indian and European goods exports would be scrapped or reduced. FTA was deftly negotiated while protecting sensitive sectors on both sides.</p>
            </div>
          )}

          {activeTab === 'agri' && (
            <div className="animate-fade-in space-y-8">
              <h2 className="text-4xl font-black tracking-tighter">Agri-Food</h2>
              <div className="bg-white p-10 rounded- border shadow-sm">
                <p className="text-lg font-medium text-slate-800 leading-relaxed">
                  India-EU FTA opens huge opportunities for farmers, fishermen, MSMEs and small industries - as stated by Shri Piyush Goyal at India-Belgium High-Level Dialogue in Mumbai in presence of Belgian PM Bart De Wever and Maharashtra CM Shri Fadnavis.
                </p>
                <ul className="mt-8 space-y-4">
                  <li className="flex gap-3"><span className="w-2 h-2 bg-green-500 rounded-full mt-2"></span><span><b>Agriculture & Food Processing:</b> Opportunities highlighted from potato processing and cold chains to other areas of food processing. Technology and sustainable agri-value chains could serve the whole world through Belgium and India.</span></li>
                  <li className="flex gap-3"><span className="w-2 h-2 bg-green-500 rounded-full mt-2"></span><span><b>Food Processing & Marine:</b> Per Belgian PM, FTA opportunities in areas including diamonds, food processing, pharmaceuticals, marine services.</span></li>
                  <li className="flex gap-3"><span className="w-2 h-2 bg-green-500 rounded-full mt-2"></span><span><b>Gateway:</b> Port of Antwerp-Bruges as key India-Europe link - Europe's second-largest seaport. By seamlessly combining Antwerp's inland barge, rail and road networks with Bruges' deepwater, roll-on/roll-off strengths, offers Indian exporters unmatched route into industrial and consumer heartlands of Europe.</span></li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="animate-fade-in space-y-8">
              <h2 className="text-4xl font-black tracking-tighter">Services</h2>
              <div className="bg-white p-10 rounded- border shadow-sm">
                <p className="text-lg font-medium text-slate-800">
                  FTA opens huge opportunities for innovators, startups, women entrepreneurs, manufacturers and service providers in India and Europe.
                </p>
                <ul className="mt-8 space-y-4">
                  <li className="flex gap-3"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span><span><b>Gems & Jewellery:</b> India and Belgium can deepen cooperation in gems and jewellery, including lab-grown diamonds as new area. Calls for greater cooperation in technology and certification for mutual recognition, anchored around Antwerp, Mumbai and Surat.</span></li>
                  <li className="flex gap-3"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span><span><b>Workforce Mobility:</b> Underpinning opportunities are people, including Indian community, students and researchers. Call for strengthening workforce mobility, mutual recognition of qualifications, joint skills development and dual-degree education programs, especially in sectors where Belgium faces shortage of talent and youth.</span></li>
                  <li className="flex gap-3"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span><span><b>Diamonds, Pharma, Marine Services:</b> Belgian PM highlighted FTA opportunities in diamonds, pharmaceuticals, marine services, infrastructure.</span></li>
                  <li className="flex gap-3"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span><span><b>India-Belgium Complementarity:</b> economies complement each other, 25 years negotiation concluded under leadership of PM Shri Narendra Modi. All 27 EU countries on board.</span></li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'sustainability' && (
            <div className="animate-fade-in space-y-8">
              <h2 className="text-4xl font-black tracking-tighter">Sustainability & Advanced Tech</h2>
              <div className="bg-white p-10 rounded- border shadow-sm">
                <ul className="space-y-4">
                  <li className="flex gap-3"><span className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></span><span><b>Green Hydrogen:</b> India's Green Hydrogen Mission could power Europe through Antwerp-Bruges' bunkering and green shipping infrastructure. Deeper collaboration called for. Green hydrogen listed as opportunity area.</span></li>
                  <li className="flex gap-3"><span className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></span><span><b>Semiconductors:</b> Belgium's world-class micro-electronics research paired with India's scale, skills and talent to create design-to-fabrication ecosystem in semiconductors.</span></li>
                  <li className="flex gap-3"><span className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></span><span><b>Defense & Advanced Manufacturing:</b> MoUs with John Cockerill. Potential in counter-drone systems, electronic precision, munitions and Western export corridors for India-designed BrahMos and Pinaka missiles. John Cockerill makes ammunition for India's Bofors guns. Significant potential given increased spending in Europe and India's security environment.</span></li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'agenda' && (
            <div className="animate-fade-in space-y-8">
              <h2 className="text-4xl font-black tracking-tighter">2030 Agenda & Growth Roadmap</h2>
              <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] space-y-6">
                <p className="text-xl leading-relaxed font-medium">"We choose to build, we choose to connect, we choose to work together." — Shri Goyal quoting Belgian Nobel laureate Ilya Prigogine - "order emerging out of chaos"</p>
                <div className="grid md:grid-cols-2 gap-6 pt-6">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div className="text-secondary font-black text-xs uppercase tracking-widest mb-2">Economy Vision</div>
                    <p>India is USD 4 trillion economy today on PPP basis world's third-largest with USD 20 trillion GDP on PPP. Goal collective commitment of 1.4 billion Indians to take USD 4T to USD 30T by 2047 when India celebrates 100 years independence. Roadmap: social upliftment, infrastructure creation, manufacturing at scale, destination for global companies to design, co-design and co-manufacture.</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div className="text-secondary font-black text-xs uppercase tracking-widest mb-2">Semicon & Tech</div>
                    <p>Semicon India 1st edition fully subscribed, Semicon India 2.0 launched with outlay of USD 14 billion. Collectively mission would catalyze almost USD 70 billion investments. AI Mission up and running serving startups. Critical Minerals Mission active.</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div className="text-secondary font-black text-xs uppercase tracking-widest mb-2">Energy & Space</div>
                    <p>Nuclear energy program through Shanti Act now open to private sector after 60 years, plan 100 GW nuclear over 20 years as baseload to replace fossil fuel. Space tech USD 8.5B expected to grow to USD 44B over next 8 years, driven by private initiatives. India 3rd country where private company launched rocket into space, 1st where private initiative successful on very first attempt.</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div className="text-secondary font-black text-xs uppercase tracking-widest mb-2">Innovation Fund</div>
                    <p>Recently launched USD 12B R&D fund for innovation. With PPP strength, Govt contribution + private + academia could deliver equal of USD 150B innovation vs Europe at fraction of cost and best in world. Belgium tech, innovation and capital can find nest in India with scale, talent, youthful energy, decisive leadership.</p>
                  </div>
                </div>
                <p className="text-sm opacity-70 pt-6">Maharashtra described as India's financial and commercial capital, industrial capital and fastest-growing economy. Belgium stands at Gateway of FTA opportunity. Choice in face of protectionism, broken supply chains, problems in food and fuel delivery, two wars, uncertainty - either be swept by chaos or build islands of trust and prosperity. Diamond analogy: Like diamond formed under tremendous pressure, India-Belgium can form something enduring, beautiful precious as diamond for world.</p>
                
              </div>
            </div>
          )}

          {activeTab === 'downloads' && (
            <div className="animate-fade-in grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "PIB Release 04 SEP 2026", date: "04 Sep 2026 7:03PM", type: "Official" },
                { title: "India-Belgium Dialogue Mumbai", date: "Presence of Bart De Wever & Fadnavis", type: "High-Level" },
              ].map((doc, i) => (
                <div key={i} className="bg-white p-8 rounded- border shadow-xl">
                  <FileText className="w-6 h-6 text-primary mb-6" />
                  <h3 className="text-xl font-black mb-2">{doc.title}</h3>
                  <div className="text- font-black text-slate-400 uppercase">{doc.date} • {doc.type}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </article>
    </>
  );
}