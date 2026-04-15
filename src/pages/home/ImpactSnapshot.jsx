// import React from 'react';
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
      <div className="section-container bg-indigo-200 rounded-xl shadow-lg p-8 md:p-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          FTA 2026: Areas of Cooperation
        </h2>
 
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {outcomes.map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className="group relative bg-white rounded-xl border border-gray-200 p-5 md:p-6 transition-all duration-300 hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 hover:scale-[1.02] flex flex-col h-full"
              aria-label={`Learn more about ${item.title}`}
            >
              {/* Subtle background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 group-hover:from-primary group-hover:to-transparent rounded-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />

              <div>
                <div className="text-3xl md:text-4xl font-extrabold text-primary mb-3 group-hover:text-primary transition-colors">
                  {item.stat}
                </div>
                <h3 className="font-bold   text-lg md:text-xl mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 line-clamp-2">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 text-sm font-medium text-blue-600 group-hover:text-primary flex items-center gap-2 transition-colors">
                Learn more
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
  );
}