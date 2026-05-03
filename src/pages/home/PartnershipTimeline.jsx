import React from 'react';

const timelineEvents = [
  {
    year: "1993",
    title: "Foundation Laid",
    desc: "EU-India Cooperation Agreement signed — first broad legal framework for political, economic and development cooperation.",
    side: "left",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2004–2005",
    title: "Strategic Partnership Begins",
    desc: "EU-India Strategic Partnership declared + Political Declaration and Action Plan adopted.",
    side: "right",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2007",
    title: "FTA Negotiations Launched",
    desc: "Formal talks for Broad-based Trade and Investment Agreement begin.",
    side: "left",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2013",
    title: "Negotiations Suspended",
    desc: "Talks put on hold due to differences on tariffs, market access and regulations.",
    side: "right",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2020",
    title: "Roadmap to 2025",
    desc: "India–EU Strategic Partnership: A Roadmap to 2025 adopted — clear blueprint for deeper cooperation.",
    side: "left",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2021",
    title: "Restart of FTA Talks",
    desc: "Negotiations formally resumed along with Investment Protection Agreement.",
    side: "right",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2022",
    title: "Trade & Technology Council (TTC)",
    desc: "EU-India TTC launched to boost trade, tech leadership and resilient supply chains.",
    side: "left",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2023",
    title: "IMEC Corridor Vision",
    desc: "India–Middle East–Europe Economic Corridor announced — long-term connectivity vision.",
    side: "right",
    flag: "🇪🇺🇮🇳",
  },
  {
    year: "2026",
    title: "Historic FTA Signed",
    desc: "27 January 2026 — Landmark Free Trade Agreement concluded in New Delhi. \"Mother of all deals\" creating free trade zone of 2 billion people.",
    side: "left",
    flag: "🇪🇺🇮🇳",
    highlight: true,
  },
];

export default function PartnershipsTimeline() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            EU-India Partnership Timeline
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From 1993 Cooperation Agreement to the historic 2026 Free Trade Agreement — 33 years of deepening strategic partnership
          </p>
        </div>

        <div className="relative border-l-4 border-orange-400 pl-8 ml-8">
          {timelineEvents.map((event, index) => (
            <div
              key={index}
              className={`mb-16 relative ${event.highlight ? 'scale-105' : ''}`}
            >
              {/* Dot */}
              <div className="absolute -left-[11px] w-6 h-6 bg-orange-500 rounded-full border-4 border-white shadow-xl" />

              <div className={`flex flex-col ${event.side === 'right' ? 'items-end text-right' : ''}`}>
                <div className="inline-block bg-white shadow-md px-6 py-2 rounded-full text-sm font-bold text-orange-600 mb-3">
                  {event.year}
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg">
                  <div className="text-4xl mb-4">{event.flag}</div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{event.title}</h2>
                  <p className="text-gray-700 leading-relaxed">{event.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 text-sm text-gray-500">
          Sources: Official EU Press Releases, Indian Ministry of Commerce & Industry, Joint Strategic Agenda 2030
        </div>
      </div>
    </div>
  );
}