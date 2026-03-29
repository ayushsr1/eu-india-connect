import React from 'react';
import { Link } from 'react-router-dom';

const outcomes = [
  { stat: "Security", title: "Defense Cooperation", desc: "Deepening engagement on regional and maritime security", link: "/framework-policy/security" },
  { stat: "Research", title: "Artificial Intelligence", desc: "Trustworthy, sustainable, human-centric AI", link: "/trade-economy" },
  { stat: "Net Zero", title: "Clean Energy and Climate", desc: "Advancing the clean transition and resilience", link: "/trade-economy" },
  { stat: "Green Bonds", title: "Sustainable Finance", desc: "Collaboration under the EU's Global Green Bonds Initiative", link: "/trade-economy" },
  { stat: "Digital", title: "Collaborate on DPI", desc: "leveraging experience in e-Governance solutions", link: "/trade-economy" },
  { stat: "Resilient", title: "Blue Valleys", desc: "Strategic value chains for critical minerals", link: "/trade-economy" },
  { stat: "Agricultural exports", title: "Market Access", desc: "Strengthen rural incomes, women’s participation", link: "/trade-economy" },
  { stat: "TRIPS", title: "IP Rights", desc: "Contact points, transparency & regulatory help for small businesses", link: "/trade-economy" },
];

export default function ImpactSnapshot() {
  return (
    <section className="py-8 md:py-12 bg-gradient-to-b">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          FTA 2026: Areas of Cooperation
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {outcomes.map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className="group relative bg-white rounded-2xl border border-gray-200 p-6 md:p-8 transition-all duration-300 hover:shadow-2xl hover:border-orange-400 hover:-translate-y-2 hover:scale-[1.02] flex flex-col justify-between min-h-[180px]"
              aria-label={`Learn more about ${item.title}`}
            >
              {/* Subtle background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/0 to-orange-50/0 group-hover:from-orange-50/40 group-hover:to-transparent rounded-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />

              <div>
                <div className="text-3xl md:text-4xl font-extrabold text-orange-600 mb-3 group-hover:text-orange-700 transition-colors">
                  {item.stat}
                </div>
                <h3 className="font-bold text-gray-900 text-lg md:text-xl mb-2 group-hover:text-orange-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 line-clamp-2">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 text-sm font-medium text-blue-600 group-hover:text-orange-600 flex items-center gap-2 transition-colors">
                Learn more
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}