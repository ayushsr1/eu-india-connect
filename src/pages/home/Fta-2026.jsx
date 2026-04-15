import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function FTA2026() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'tariffs', label: 'Tariffs & Market Access' },
    { id: 'agri', label: 'Agri-Food Breakthrough' },
    { id: 'services', label: 'Services & IP' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'agenda', label: '2030 Strategic Agenda' },
    { id: 'downloads', label: 'Downloads' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur px-6 py-2 rounded-full mb-6">
            🇪🇺 🇮🇳 OFFICIAL • 27 JANUARY 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            EU-India Free Trade Agreement<br />2026
          </h1>
          <p className="text-2xl text-orange-300 max-w-3xl mx-auto">
            The largest trade deal ever signed by either side — unlocking a free trade zone of 2 billion people
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex overflow-x-auto gap-2 py-4 no-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-3 whitespace-nowrap font-semibold rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-700 text-white shadow-lg'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {activeTab === 'overview' && (
          <div className="prose max-w-none text-lg">
            <p className="text-2xl font-light italic text-gray-700 mb-8">
              "The EU and India make history today... We have created a free trade zone of 2 billion people."
            </p>
            <p className="text-right mb-12">— Ursula von der Leyen, President of the European Commission</p>
            
            <h3 className="text-3xl font-bold mb-6">Key Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg">
              <div>96.6% of EU exports get tariff reductions</div>
              <div>€4 billion annual duty savings for businesses</div>
              <div>EU goods exports to India expected to <strong>double by 2032</strong></div>
              <div>99% of India's export value gets preferential access to EU</div>
            </div>
          </div>
        )}

        {activeTab === 'tariffs' && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Tariff Revolution</h2>
            <ul className="space-y-6 text-lg">
              <li>Cars: 110% → 10% over 5–10 years</li>
              <li>Machinery & Chemicals: up to 44% → mostly eliminated</li>
              <li>Pharmaceuticals: 11% → largely zero</li>
              <li>India offers 92.1% tariff lines covering 97.5% of EU exports</li>
            </ul>
          </div>
        )}

        {activeTab === 'agri' && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Agri-Food Breakthrough</h2>
            <p className="text-xl">Wine: 150% → 20% • Olive oil: 45% → 0% • Tea, coffee, spices, marine products get zero duty</p>
          </div>
        )}

        {activeTab === 'services' && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Services & Intellectual Property</h2>
            <p className="text-xl">Most ambitious commitments by India on financial services and maritime transport ever given to any partner.</p>
          </div>
        )}

        {activeTab === 'sustainability' && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Sustainability & Green Transition</h2>
            <p className="text-xl">Dedicated Trade & Sustainable Development chapter + €500 million EU support for India's green industrial transformation.</p>
          </div>
        )}

        {activeTab === 'agenda' && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Towards 2030 Strategic Agenda</h2>
            <p className="text-xl">5 Pillars: Prosperity • Technology & Innovation • Security • Connectivity • People-to-People</p>
          </div>
        )}

        {activeTab === 'downloads' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a href="/documents/NEW_FTA_IND-EU.pdf" target="_blank" className="block bg-white p-8 rounded-2xl border hover:border-orange-400 transition">
              <div className="font-bold text-xl">EU Official Press Release</div>
              <div className="text-sm text-gray-600">27 Jan 2026 • Full announcement</div>
            </a>
            <a href="/documents/FTA-2026-imp.pdf" target="_blank" className="block bg-white p-8 rounded-2xl border hover:border-orange-400 transition">
              <div className="font-bold text-xl">India Factsheet (Mother of All Deals)</div>
              <div className="text-sm text-gray-600">Detailed Indian perspective</div>
            </a>
            {/* Add other PDFs similarly */}
          </div>
        )}
      </div>
    </div>
  );
}