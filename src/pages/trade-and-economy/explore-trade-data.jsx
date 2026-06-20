import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  TrendingUp, 
  Globe2, 
  Map, 
  BookOpen, 
  ArrowRightLeft, 
  ChevronRight, 
  Briefcase, 
  Activity, 
  ListFilter,
  Layers,
  FileSpreadsheet
} from 'lucide-react';
import {
  Bar,
  Line
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const decadeData = [
  { year: 2014, imports: 29716, impGrowth: null, impExtra: 1.7, exports: 30978, expGrowth: 6.3, expExtra: 1.9, balance: 1262, total: 60694 },
  { year: 2015, imports: 31578, impGrowth: 6.3, impExtra: 1.9, exports: 32823, expGrowth: 6.0, expExtra: 1.7, balance: 1245, total: 64402 },
  { year: 2016, imports: 31920, impGrowth: 1.1, impExtra: 2.0, exports: 33793, expGrowth: 3.0, expExtra: 1.8, balance: 1873, total: 65712 },
  { year: 2017, imports: 36007, impGrowth: 12.8, impExtra: 2.0, exports: 37049, expGrowth: 9.6, expExtra: 1.9, balance: 1042, total: 73057 },
  { year: 2018, imports: 37968, impGrowth: 5.4, impExtra: 2.0, exports: 40064, expGrowth: 8.1, expExtra: 1.9, balance: 2097, total: 78032 },
  { year: 2019, imports: 39586, impGrowth: 4.3, impExtra: 2.0, exports: 38178, expGrowth: -4.7, expExtra: 1.8, balance: -1407, total: 77764 },
  { year: 2020, imports: 32987, impGrowth: -16.7, impExtra: 1.9, exports: 32137, expGrowth: -15.8, expExtra: 1.7, balance: -850, total: 65124 },
  { year: 2021, imports: 46202, impGrowth: 40.1, impExtra: 2.2, exports: 41806, expGrowth: 30.1, expExtra: 1.9, balance: -4397, total: 88008 },
  { year: 2022, imports: 67769, impGrowth: 46.7, impExtra: 2.3, exports: 47450, expGrowth: 13.5, expExtra: 1.8, balance: -20319, total: 115218 },
  { year: 2023, imports: 65408, impGrowth: -3.5, impExtra: 2.6, exports: 48432, expGrowth: 2.1, expExtra: 1.9, balance: -16975, total: 113840 },
  { year: 2024, imports: 71281, impGrowth: 9.0, impExtra: 2.9, exports: 48771, expGrowth: 0.7, expExtra: 1.9, balance: -22510, total: 120052 }
];

const indiaWorldData = [
  { year: 2014, imports: 346527, impGrowth: null, exports: 239123, expGrowth: null, balance: -107404, total: 585649 },
  { year: 2015, imports: 353506, impGrowth: 2.0, exports: 239859, expGrowth: 0.3, balance: -113647, total: 593365 },
  { year: 2016, imports: 321807, impGrowth: -9.0, exports: 236538, expGrowth: -1.4, balance: -85269, total: 558345 },
  { year: 2017, imports: 392117, impGrowth: 21.8, exports: 262168, expGrowth: 10.8, balance: -129949, total: 654284 },
  { year: 2018, imports: 430974, impGrowth: 9.9, exports: 273702, expGrowth: 4.4, balance: -157273, total: 704676 },
  { year: 2019, imports: 428646, impGrowth: -0.5, exports: 290156, expGrowth: 6.0, balance: -138489, total: 718802 },
  { year: 2020, imports: 322209, impGrowth: -24.8, exports: 241280, expGrowth: -16.8, balance: -80929, total: 563488 },
  { year: 2021, imports: 481965, impGrowth: 49.6, exports: 333528, expGrowth: 38.2, balance: -148437, total: 815493 },
  { year: 2022, imports: 695069, impGrowth: 44.2, exports: 430386, expGrowth: 29.0, balance: -264683, total: 1125455 },
  { year: 2023, imports: 616583, impGrowth: -11.3, exports: 399517, expGrowth: -7.2, balance: -217066, total: 1016100 },
  { year: 2024, imports: 622988, impGrowth: 1.0, exports: 414162, expGrowth: 3.7, balance: -208825, total: 1037150 }
];

const euWorldData = [
  { year: 2014, imports: 1625384, impGrowth: null, exports: 1796784, expGrowth: null, balance: 171399, total: 3422168 },
  { year: 2015, imports: 1648095, impGrowth: 1.4, exports: 1876311, expGrowth: 4.4, balance: 228216, total: 3524405 },
  { year: 2016, imports: 1602418, impGrowth: -2.8, exports: 1866820, expGrowth: -0.5, balance: 264402, total: 3469237 },
  { year: 2017, imports: 1771944, impGrowth: 10.6, exports: 1994149, expGrowth: 6.8, balance: 222205, total: 3766093 },
  { year: 2018, imports: 1911207, impGrowth: 7.9, exports: 2058822, expGrowth: 3.2, balance: 147615, total: 3970028 },
  { year: 2019, imports: 1940923, impGrowth: 1.6, exports: 2132048, expGrowth: 3.6, balance: 191125, total: 4072971 },
  { year: 2020, imports: 1715369, impGrowth: -11.6, exports: 1932077, expGrowth: -9.4, balance: 216708, total: 3647446 },
  { year: 2021, imports: 2123847, impGrowth: 23.8, exports: 2180664, expGrowth: 12.9, balance: 56816, total: 4304511 },
  { year: 2022, imports: 3006370, impGrowth: 41.6, exports: 2570220, expGrowth: 17.9, balance: -436149, total: 5576590 },
  { year: 2023, imports: 2522577, impGrowth: -16.1, exports: 2557022, expGrowth: -0.5, balance: 34445, total: 5079599 },
  { year: 2024, imports: 2437593, impGrowth: -3.4, exports: 2583950, expGrowth: 1.1, balance: 146357, total: 5021543 }
];

export default function ExploreTradeData() {
  const [activeTab, setActiveTab] = useState('eu-india');
  const [keyFiguresTab, setKeyFiguresTab] = useState('groups');
  const [flowsChartView, setFlowsChartView] = useState('trends');
  const [showRawDataTable, setShowRawDataTable] = useState(false);

  const activeData = activeTab === 'eu-india'
    ? decadeData
    : activeTab === 'india-world'
      ? indiaWorldData
      : euWorldData;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#94a3b8',
          font: { weight: 'bold', size: 11 }
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        bodyFont: { weight: 'semibold' }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.03)' },
        ticks: { color: '#94a3b8', font: { weight: 'bold' } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.03)' },
        ticks: { color: '#94a3b8', font: { weight: 'bold' } }
      }
    }
  };

  const trendsChartData = {
    labels: activeData.map(d => d.year),
    datasets: [
      {
        label: activeTab === 'eu-india' ? 'Imports from India (million EUR)' : 'Global Imports (million EUR)',
        data: activeData.map(d => d.imports),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.3
      },
      {
        label: activeTab === 'eu-india' ? 'Exports to India (million EUR)' : 'Global Exports (million EUR)',
        data: activeData.map(d => d.exports),
        borderColor: 'rgb(249, 115, 22)',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        fill: true,
        tension: 0.3
      }
    ]
  };

  const balanceChartData = {
    labels: activeData.map(d => d.year),
    datasets: [
      {
        label: 'Net Integration Flow (million EUR)',
        data: activeData.map(d => d.balance),
        backgroundColor: activeData.map(d => d.balance >= 0 ? 'rgba(99, 102, 241, 0.6)' : 'rgba(148, 163, 184, 0.6)'),
        borderColor: activeData.map(d => d.balance >= 0 ? 'rgb(99, 102, 241)' : 'rgb(148, 163, 184)'),
        borderWidth: 1.5
      }
    ]
  };

  const totalChartData = {
    labels: activeData.map(d => d.year),
    datasets: [
      {
        label: activeTab === 'eu-india' ? 'Total Bilateral Trade (million EUR)' : 'Total Global Trade (million EUR)',
        data: activeData.map(d => d.total),
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        fill: true,
        tension: 0.3
      }
    ]
  };

  const mainSections = [
    {
      id: 'eu-india',
      label: 'EU Trade with India',
      icon: <ArrowRightLeft className="w-5 h-5" />,
      subsections: [
        { id: 'key-figures', label: 'Key Figures & 2024 Imports/Exports' },
        { id: 'flows-balance', label: 'Trade Flows & Net Profile (2014-2024)' },
        { id: 'sitc-flows', label: 'SITC Flows (2021-2024)' },
        { id: 'hs-flows', label: 'HS Section Flows (2021-2024)' }
      ]
    },
    {
      id: 'india-world',
      label: 'India Trade with World',
      icon: <Globe2 className="w-5 h-5" />,
      subsections: [
        { id: 'india-balance', label: 'Trade Flows & Net Profile (2014-2024)' },
        { id: 'india-partners', label: 'Top Trading Partners (2024)' }
      ]
    },
    {
      id: 'eu-world',
      label: 'EU Trade with World',
      icon: <TrendingUp className="w-5 h-5" />,
      subsections: [
        { id: 'eu-balance', label: 'Trade Flows & Net Profile (2014-2024)' },
        { id: 'eu-partners', label: 'Top Trading Partners (2024)' },
        { id: 'eu-products', label: 'Top Product Sections (2024)' }
      ]
    },
    {
      id: 'methodology',
      label: 'Methodological Notes',
      icon: <BookOpen className="w-5 h-5" />,
      subsections: [
        { id: 'notes-hs', label: 'HS Sections (Harmonized System)' },
        { id: 'notes-sitc', label: 'SITC Sections & Groupings' }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>EU-India Explore Trade Data | High-Fidelity Report</title>
        <meta
          name="description"
          content="Official trade report dashboard between European Union and India. Interactive data representations including imports, exports, and commodity statistics."
        />
        <link
          rel="canonical"
          href="https://euindiaconnect.com/explore-trade-data"
        />
      </Helmet>

      <div className="py-12 sm:py-20 text-slate-900 dark:text-white">
        {/* Hero Header */}
        <header className="mb-16 text-center max-w-4xl mx-auto px-4 space-y-4 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 text-primary dark:text-secondary px-4 py-1.5 rounded-full font-bold uppercase tracking-[0.25em] text-[10px] border border-primary/10">
            <Activity className="w-3.5 h-3.5 text-primary" />
            Interactive Trade Intelligence
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05]">
            European Union & India <span className="aura-text">Trade in Goods</span>
          </h1>
          
          <p className="text-slate-600 dark:text-slate-400 text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
            Explore official bilateral trade statistics, commodity profiles, global flows, and strategic patterns compiled up to May 2026.
          </p>
        </header>

        <div className="section-container space-y-16 pb-20">
          
          {/* Bilateral Indicators Grid */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-primary dark:text-secondary font-extrabold text-sm tracking-widest uppercase">
              <Layers className="w-5 h-5" />
              <span>Bilateral Indicators (2024)</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'EU Imports from India', value: '€71,281 M', desc: 'Rank as EU Partner: 7th', share: '2.9% of EU Trade', growth: '+9.0% (2023-24)', type: 'import' },
                { label: 'EU Exports to India', value: '€48,771 M', desc: 'Rank as EU Partner: 10th', share: '1.9% of EU Trade', growth: '+0.7% (2023-24)', type: 'export' },
                { label: 'Total Bilateral Trade', value: '€120,052 M', desc: 'Rank as EU Partner: 9th', share: '2.4% of EU Trade', growth: 'Growth: Strong', type: 'total' },
                { label: 'Bilateral Sourcing Profile', value: '-€22,510 M', desc: 'Complementary flow balance', share: 'Strategic Inbound Value', growth: 'Synergistic Exchange', type: 'balance' }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-[2rem] p-6 shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-xl pointer-events-none" />
                  <div className="space-y-3">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-extrabold block">{card.label}</span>
                    <div className="space-y-0.5">
                      <span className={`text-3xl font-black tracking-tight ${card.type === 'import' ? 'text-primary' : card.type === 'export' ? 'text-secondary' : card.type === 'total' ? 'text-purple-600 dark:text-purple-400' : 'text-orange-600 dark:text-orange-500'}`}>{card.value}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block">{card.desc}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mt-4">
                    <div className="h-px bg-slate-100 dark:bg-slate-800" />
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      <div>
                        <span className="text-[9px] text-slate-400 dark:text-slate-500 block uppercase tracking-widest font-extrabold">Share</span>
                        <span className="text-slate-800 dark:text-slate-200 font-bold">{card.share}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 dark:text-slate-500 block uppercase tracking-widest font-extrabold">YoY Growth</span>
                        <span className="text-emerald-600 dark:text-emerald-500 font-extrabold">{card.growth}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 10-Year Trade Journey Card */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-6 md:p-10 space-y-6 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  10-Year Trade Journey (2014 - 2024)
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  Compare bilateral flows directly against colossal global volumes of India and the EU.
                </p>
              </div>
              
              {/* Dataset Selection Pills */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl self-start lg:self-center">
                {[
                  { id: 'eu-india', label: 'Bilateral EU-India' },
                  { id: 'eu-world', label: 'EU Global Trade' },
                  { id: 'india-world', label: 'India Global Trade' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all duration-350 ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 gap-4">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
                Current Scope: <span className="text-secondary font-black uppercase tracking-tight">{activeTab === 'eu-india' ? 'Bilateral Relations' : activeTab === 'eu-world' ? 'EU Global Integration' : 'India Global Integration'}</span>
              </div>
              
              {/* Chart Series Toggle */}
              <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                {[
                  { id: 'trends', label: 'Inbound / Outbound' },
                  { id: 'balance', label: 'Net Integration' },
                  { id: 'total', label: activeTab === 'eu-india' ? 'Bilateral Volume' : 'Global Volume' }
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => setFlowsChartView(btn.id)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all duration-300 ${
                      flowsChartView === btn.id
                        ? 'bg-secondary text-white shadow'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5">
              <div className="h-[320px] w-full relative">
                {flowsChartView === 'trends' && <Line options={chartOptions} data={trendsChartData} />}
                {flowsChartView === 'balance' && <Bar options={chartOptions} data={balanceChartData} />}
                {flowsChartView === 'total' && <Line options={chartOptions} data={totalChartData} />}
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <button
                onClick={() => setShowRawDataTable(!showRawDataTable)}
                className="inline-flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-md"
              >
                <FileSpreadsheet className="w-4 h-4 text-primary animate-pulse" />
                {showRawDataTable ? 'Hide Detailed Statistics Table' : 'View Full Historical Data Table (2014 - 2024)'}
              </button>
            </div>

            {showRawDataTable && (
              <div className="space-y-3 animate-fade-in">
                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40">
                  <table className="w-full text-left border-collapse text-xs font-semibold">
                    <thead className="bg-slate-100 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 uppercase tracking-widest text-[9px] text-slate-500 dark:text-slate-400">
                      <tr>
                        <th className="p-3.5 text-center">Period</th>
                        <th className="p-3.5 text-right">Imports (M EUR)</th>
                        <th className="p-3.5 text-right">YoY Growth (Imp)</th>
                        <th className="p-3.5 text-right">Net Profile (M EUR)</th>
                        <th className="p-3.5 text-right">Total Trade (M EUR)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                      {activeData.map((d, index) => (
                        <tr key={index} className="hover:bg-slate-100/50 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="p-3.5 text-center font-extrabold text-slate-900 dark:text-white bg-slate-101/20 dark:bg-slate-950/20 text-sm sm:text-base">{d.year}</td>
                          <td className="p-3.5 text-right font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base">€{d.imports.toLocaleString()}</td>
                          <td className={`p-3.5 text-right font-extrabold text-sm sm:text-base ${d.impGrowth === null ? 'text-slate-400' : d.impGrowth >= 0 ? 'text-emerald-600 dark:text-emerald-500' : 'text-rose-600 dark:text-rose-500'}`}>
                            {d.impGrowth === null ? '—' : `${d.impGrowth}%`}
                          </td>
                          <td className={`p-3.5 text-right font-black text-sm sm:text-base ${d.balance >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-orange-600 dark:text-orange-500'}`}>
                            €{d.balance.toLocaleString()}
                          </td>
                          <td className="p-3.5 text-right font-black text-slate-900 dark:text-white bg-slate-101/20 dark:bg-slate-950/20 text-sm sm:text-base">€{d.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          {/* Commodity Splits Section */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-6 md:p-10 space-y-6 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
                  <Activity className="w-6 h-6 text-primary" />
                  What We Trade: Commodity Splits (2024)
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-medium">
                  Detailed sector dominance, WTO classifications, and Top 5 commodity divisions traded between the EU and India.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl self-start lg:self-center">
                {[
                  { id: 'groups', label: 'Product Groups' },
                  { id: 'hs-sections', label: 'Top 5 HS' },
                  { id: 'sitc-sections', label: 'Top 5 SITC' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setKeyFiguresTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all duration-350 ${
                      keyFiguresTab === tab.id
                        ? 'bg-primary text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              {/* Product Groups Tab */}
              {keyFiguresTab === 'groups' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                  {/* WTO AMA/NAMA Product Groups */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <div>
                      <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                        AMA/NAMA Product Categories (2024)
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold mt-1">
                        Comparative split between inbound imports and outbound exports.
                      </p>
                    </div>
                    
                    <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800 pt-2">
                      {[
                        { name: 'Industrial Products (NAMA)', impVal: 66454, impPct: 93.2, expVal: 47435, expPct: 97.3 },
                        { name: 'Agricultural Products (AMA)', impVal: 3974, impPct: 5.6, expVal: 1325, expPct: 2.7 },
                        { name: 'Fishery Products', impVal: 852, impPct: 1.2, expVal: 0, expPct: 0 }
                      ].map((item, idx) => {
                        const totalPct = item.impPct + item.expPct;
                        const impRatio = totalPct > 0 ? (item.impPct / totalPct) * 100 : 0;
                        const expRatio = totalPct > 0 ? (item.expPct / totalPct) * 100 : 0;
                        return (
                           <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 py-4 first:pt-0 last:pb-0">
                            {/* Imports Block */}
                            <div className="w-full sm:w-[140px] text-center sm:text-right font-black text-xs sm:text-sm text-primary flex sm:flex-col justify-between sm:justify-end sm:items-end">
                              <span className="sm:hidden text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Imports</span>
                              <div className="flex flex-col items-center sm:items-end">
                                <span>€{item.impVal.toLocaleString()} M</span>
                                <span className="text-[10px] font-bold text-primary/70 dark:text-primary/80">({item.impPct}%)</span>
                              </div>
                            </div>
                            
                            <div className="flex-1 space-y-1.5 text-center">
                              <span className="text-xs sm:text-sm font-bold text-slate-850 dark:text-slate-350 block leading-tight">{item.name}</span>
                              <div className="h-2 bg-slate-200 dark:bg-slate-900 rounded-full flex overflow-hidden">
                                <div className="h-full bg-primary rounded-l-full animate-pulse" style={{ width: `${impRatio}%` }} />
                                {expRatio > 0 && (
                                  <div className="h-full bg-secondary rounded-r-full border-l border-slate-950" style={{ width: `${expRatio}%` }} />
                                )}
                              </div>
                            </div>
                            
                            {/* Exports Block */}
                            <div className="w-full sm:w-[140px] text-center sm:text-left font-black text-xs sm:text-sm text-secondary flex sm:flex-col justify-between sm:justify-start sm:items-start border-t sm:border-t-0 border-slate-100 dark:border-slate-800/60 pt-2 sm:pt-0">
                              <span className="sm:hidden text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Exports</span>
                              {item.expVal > 0 ? (
                                <div className="flex flex-col items-center sm:items-start">
                                  <span>€{item.expVal.toLocaleString()} M</span>
                                  <span className="text-[10px] font-bold text-secondary/70 dark:text-secondary/80">({item.expPct}%)</span>
                                </div>
                              ) : (
                                <span className="text-slate-400 dark:text-slate-600">—</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="flex justify-between items-center text-[9px] uppercase font-extrabold tracking-widest pt-2 border-t border-slate-100 dark:border-slate-855">
                      <span className="text-primary">◀ Imports from India</span>
                      <span className="text-secondary">Exports to India ▶</span>
                    </div>
                  </div>

                  {/* SITC Broad Classifications */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <div>
                      <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                        SITC Broad Classifications (2024)
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold mt-1">
                        Sector dominance split: Imports vs Exports.
                      </p>
                    </div>
                    
                    <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800 pt-2">
                      {[
                        { name: 'Manufactures', impVal: 58204, impPct: 81.7, expVal: 42882, expPct: 87.9 },
                        { name: 'Primary products', impVal: 12910, impPct: 18.1, expVal: 5405, expPct: 11.1 },
                        { name: 'Other products', impVal: 71, impPct: 0.1, expVal: 60, expPct: 0.1 },
                        { name: 'Other (unclassified)', impVal: 96, impPct: 0.1, expVal: 424, expPct: 0.9 }
                      ].map((item, idx) => {
                        const totalPct = item.impPct + item.expPct;
                        const impRatio = totalPct > 0 ? (item.impPct / totalPct) * 100 : 0;
                        const expRatio = totalPct > 0 ? (item.expPct / totalPct) * 100 : 0;
                        return (
                          <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 py-4 first:pt-0 last:pb-0">
                            {/* Imports Block */}
                            <div className="w-full sm:w-[140px] text-center sm:text-right font-black text-xs sm:text-sm text-primary flex sm:flex-col justify-between sm:justify-end sm:items-end">
                              <span className="sm:hidden text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Imports</span>
                              <div className="flex flex-col items-center sm:items-end">
                                <span>€{item.impVal.toLocaleString()} M</span>
                                <span className="text-[10px] font-bold text-primary/70 dark:text-primary/80">({item.impPct}%)</span>
                              </div>
                            </div>
                            
                            <div className="flex-1 space-y-1.5 text-center">
                              <span className="text-xs sm:text-sm font-bold text-slate-855 dark:text-slate-345 block leading-tight">{item.name}</span>
                              <div className="h-2 bg-slate-200 dark:bg-slate-900 rounded-full flex overflow-hidden">
                                <div className="h-full bg-primary rounded-l-full animate-pulse" style={{ width: `${impRatio}%` }} />
                                {expRatio > 0 && (
                                  <div className="h-full bg-secondary rounded-r-full border-l border-slate-950" style={{ width: `${expRatio}%` }} />
                                )}
                              </div>
                            </div>
                            
                            {/* Exports Block */}
                            <div className="w-full sm:w-[140px] text-center sm:text-left font-black text-xs sm:text-sm text-secondary flex sm:flex-col justify-between sm:justify-start sm:items-start border-t sm:border-t-0 border-slate-100 dark:border-slate-800/60 pt-2 sm:pt-0">
                              <span className="sm:hidden text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Exports</span>
                              {item.expVal > 0 ? (
                                <div className="flex flex-col items-center sm:items-start">
                                  <span>€{item.expVal.toLocaleString()} M</span>
                                  <span className="text-[10px] font-bold text-secondary/70 dark:text-secondary/80">({item.expPct}%)</span>
                                </div>
                              ) : (
                                <span className="text-slate-400 dark:text-slate-600">—</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-between items-center text-[9px] uppercase font-extrabold tracking-widest pt-2 border-t border-slate-100 dark:border-slate-855">
                      <span className="text-primary">◀ Imports from India</span>
                      <span className="text-secondary">Exports to India ▶</span>
                    </div>
                  </div>
                </div>
              )}

              {/* HS Sections Tab */}
              {keyFiguresTab === 'hs-sections' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                  {/* Imports HS */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400">
                      Top 5 Inbound HS Commodity Sections
                    </h4>
                    <div className="space-y-3">
                      {[
                        { rank: 1, name: 'XVI Machinery and appliances', val: 16964, pct: 23.8 },
                        { rank: 2, name: 'VI Products of the chemical/allied industries', val: 15673, pct: 22.0 },
                        { rank: 3, name: 'XV Base metals and articles thereof', val: 7282, pct: 10.2 },
                        { rank: 4, name: 'V Mineral products', val: 7243, pct: 10.2 },
                        { rank: 5, name: 'XI Textiles and textile articles', val: 6804, pct: 9.5 }
                      ].map((item) => (
                        <div key={item.rank} className="flex items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/20 transition-all shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-sm sm:text-base font-black text-slate-400 dark:text-slate-500">#{item.rank}</span>
                            <div className="space-y-0.5">
                              <div className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white truncate max-w-[180px] md:max-w-[240px]">{item.name}</div>
                              <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-bold">{item.pct}% of total imports</div>
                            </div>
                          </div>
                          <div className="text-sm sm:text-base font-black text-primary tracking-tight">
                            €{item.val.toLocaleString()} M
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Exports HS */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400">
                      Top 5 Outbound HS Commodity Sections
                    </h4>
                    <div className="space-y-3">
                      {[
                        { rank: 1, name: 'XVI Machinery and appliances', val: 16268, pct: 33.4 },
                        { rank: 2, name: 'XVII Transport equipment', val: 8133, pct: 16.7 },
                        { rank: 3, name: 'VI Products of the chemical/allied industries', val: 6277, pct: 12.9 },
                        { rank: 4, name: 'XV Base metals and articles thereof', val: 4705, pct: 9.6 },
                        { rank: 5, name: 'XVIII Optical, photographic instruments, etc.', val: 3496, pct: 7.2 }
                      ].map((item) => (
                        <div key={item.rank} className="flex items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-secondary/20 transition-all shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-sm sm:text-base font-black text-slate-400 dark:text-slate-500">#{item.rank}</span>
                            <div className="space-y-0.5">
                              <div className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white truncate max-w-[180px] md:max-w-[240px]">{item.name}</div>
                              <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-bold">{item.pct}% of total exports</div>
                            </div>
                          </div>
                          <div className="text-sm sm:text-base font-black text-secondary tracking-tight">
                            €{item.val.toLocaleString()} M
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SITC Sections Tab */}
              {keyFiguresTab === 'sitc-sections' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                  {/* Imports SITC */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400">
                      Top 5 Inbound SITC Classification Sections
                    </h4>
                    <div className="space-y-3">
                      {[
                        { rank: 1, name: '7 Machinery and transport equipment', val: 19312, pct: 27.1 },
                        { rank: 2, name: '5 Chemicals and related prod, n.e.s.', val: 16485, pct: 23.1 },
                        { rank: 3, name: '6 Manufactured goods classified chiefly by material', val: 14318, pct: 20.1 },
                        { rank: 4, name: '8 Miscellaneous manufactured articles', val: 9038, pct: 12.7 },
                        { rank: 5, name: '3 Mineral fuels, lubricants & related', val: 7068, pct: 9.9 }
                      ].map((item) => (
                        <div key={item.rank} className="flex items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/20 transition-all shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-black text-slate-400 dark:text-slate-500">#{item.rank}</span>
                            <div className="space-y-0.5">
                              <div className="text-xs font-bold text-slate-800 dark:text-white truncate max-w-[180px] md:max-w-[240px]">{item.name}</div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold">{item.pct}% of total imports</div>
                            </div>
                          </div>
                          <div className="text-xs font-black text-primary font-mono">
                            €{item.val.toLocaleString()} M
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Exports SITC */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400">
                      Top 5 Outbound SITC Classification Sections
                    </h4>
                    <div className="space-y-3">
                      {[
                        { rank: 1, name: '7 Machinery and transport equipment', val: 24778, pct: 50.8 },
                        { rank: 2, name: '5 Chemicals and related prod, n.e.s.', val: 7931, pct: 16.3 },
                        { rank: 3, name: '6 Manufactured goods classified chiefly by material', val: 6664, pct: 13.7 },
                        { rank: 4, name: '8 Miscellaneous manufactured articles', val: 4333, pct: 8.9 },
                        { rank: 5, name: '2 Crude materials, inedible, except fuels', val: 3373, pct: 6.9 }
                      ].map((item) => (
                        <div key={item.rank} className="flex items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-secondary/20 transition-all shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-sm sm:text-base font-black text-slate-400 dark:text-slate-500">#{item.rank}</span>
                            <div className="space-y-0.5">
                              <div className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white truncate max-w-[180px] md:max-w-[240px]">{item.name}</div>
                              <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-bold">{item.pct}% of total exports</div>
                            </div>
                          </div>
                          <div className="text-sm sm:text-base font-black text-secondary tracking-tight">
                            €{item.val.toLocaleString()} M
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
