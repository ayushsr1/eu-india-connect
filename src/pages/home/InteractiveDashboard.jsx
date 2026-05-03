import React, { useState, useEffect } from 'react';
import {
  Bar,
  Doughnut,
  Line,
  Pie
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Globe2,
  Building2,
  Users,
  Euro,
  DollarSign,
  ArrowRight,
  Download,
  Share2,
  Shield,
  Factory,
  Lightbulb,
  GraduationCap,
  Leaf,
  Rocket,
  Ship,
  Car,
  Wine,
  Apple,
  Gem,
  Package,
  ChevronRight,
  Clock,
  CheckCircle2,
  Target,
  Sparkles,
  Zap,
  Layers,
  ChartLine,
  Briefcase,
  Award,
  Flame
} from 'lucide-react';
import { Grid } from '../../components/ui/Grid';
import { Card, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function InteractiveDashboard() {
  const [activeTab, setActiveTab] = useState(
    typeof window !== 'undefined' && window.innerWidth >= 768 ? 'overview' : null
  );
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // ============ REAL DATA FROM FEBI SURVEY 2026 ============

  // FEBI Survey Key Stats
  const febiStats = [
    {
      id: 1,
      value: "€15B",
      label: "Europe Global Gateway",
      subtitle: "Renewables, Digital & Transport",
      change: "of €300B Global",
      changeType: "positive",
      icon: <Globe2 className="w-6 h-6" />,
      color: "from-blue-600 to-orange-500",  // ✅ Blue
      detail: "Supporting India's green and digital transition"
    },
    {
      id: 2,
      value: "€140 Bn",
      label: "EU FDI Stock in India",
      subtitle: "Cumulative investment",
      change: "+100%",
      changeType: "positive",
      icon: <Euro className="w-6 h-6" />,
      color: "from-blue-600 to-orange-500",  // ✅ Blue (was emerald)
      detail: "Over 100% surge in last decade"
    },
    {
      id: 3,
      value: "€50M",
      label: "35% of EU companies ",
      subtitle: "intend to invest in India",
      change: "in next 5 years",
      changeType: "positive",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-600 to-orange-500",  // ✅ Blue (was purple)
      detail: "Broad-based investment surge"
    },
    {
      id: 4,
      value: "6,000+",
      label: "European Companies",
      subtitle: "Operating in India",
      change: "Active presence",
      changeType: "neutral",
      icon: <Building2 className="w-6 h-6" />,
      color: "from-blue-600 to-orange-500",  // ✅ Keep Orange (accent card)
      detail: "Long-term commitment across all sectors"
    },
    {
      id: 5,
      value: "60+",
      label: "Years of Diplomacy",
      subtitle: "Established 1962",
      change: "Strategic Priority",
      changeType: "positive",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-blue-600 to-orange-500",  // ✅ Blue (was rose)
      detail: "20 years of Strategic Partnership"
    },
    {
      id: 6,
      value: "78%",
      label: "increased employment expected ",
      subtitle: "Businesses expecting growth",
      change: "Historic confidence",
      changeType: "positive",
      icon: <Shield className="w-6 h-6" />,
      color: "from-blue-600 to-orange-500",  // ✅ Blue (was indigo)
      detail: "90% EU businesses project positive FTA Impact"
    }
  ];

  // FTA Tariff Elimination Data (from FTA PDF)
  const tariffEliminationData = {
    immediate: {
      percentage: 70.4,
      value: "90.7% of India's exports",
      sectors: ["Textiles", "Leather", "Footwear", "Tea", "Coffee", "Spices", "Gems & Jewellery", "Marine Products", "Sports Goods", "Toys"]
    },
    phased3_5years: {
      percentage: 20.3,
      value: "2.9% of exports",
      sectors: ["Marine Products", "Processed Food", "Arms & Ammunition"]
    },
    preferential: {
      percentage: 6.1,
      value: "6% of exports",
      sectors: ["Poultry", "Preserved Vegetables", "Bakery Products"]
    }
  };

  // Sector-wise tariff reduction (from FTA PDF)
  const sectorTariffs = [
    { name: "Processed food", before: 30, after: 0, euMarketSize: "€263.5B", employment: "High" },
    { name: "Motor vehicles", before: 110, after: 10, euMarketSize: "€100B", employment: "High" },
    { name: "Machinery", before: 44, after: 0, euMarketSize: "€53.6B", employment: "Medium" },
    { name: "Wines", before: 150, after: 25, euMarketSize: "€79.2B", employment: "High" },
    { name: "Olive Oil", before: 40, after: 0, euMarketSize: "€500B", employment: "Medium" },
    { name: "Plastics & Rubber", before: 12, after: 0, euMarketSize: "€317.5B", employment: "Medium" },
    { name: "Pharmaceuticals", before: 11, after: 0, euMarketSize: "€2T", employment: "High" }
  ];

  // Investment Drivers from FEBI Survey
  const investmentDrivers = [
    { label: "Domestic Demand", percentage: 70, icon: "📈", color: "bg-orange-500" },
    { label: "Cost Competitiveness", percentage: 70, icon: "💰", color: "bg-blue-600" },
    { label: "Political Stability", percentage: 64, icon: "🏛️", color: "bg-orange-400" },
    { label: "Ease of Doing Business", percentage: 57, icon: "✅", color: "bg-blue-500" },
    { label: "Government Policy", percentage: 56, icon: "📜", color: "bg-orange-400" },
    { label: "Skilled Manpower", percentage: 54, icon: "🎓", color: "bg-blue-400" }
  ];

  // Future Collaboration Areas
  const collaborationAreas = [
    { name: "Manufacturing & Supply Chain", percentage: 75, color: "#f97316" },
    { name: "Sustainability & Green Transition", percentage: 51, color: "#2563eb" },
    { name: "R&D & Talent Development", percentage: 45, color: "#fb923c" },
    { name: "Technology & Digital Innovation", percentage: 42, color: "#3b82f6" },
    { name: "Market Expansion and trade", percentage: 38, color: "#fdba74" }
  ];

  // EU Exports to India
  const euExportsComposition = {
    labels: ["Machinery & electrical equipment", "Aircraft", "medical equipment", "Plastics", "Precious stones & metals", "Chemicals"],
    values: [21.7, 8.5, 4.5, 4.5, 2.9, 2.8],
    colors: ["#1e40af", "#f97316", "#2563eb", "#fb923c", "#3b82f6", "#fdba74"]
  };

  // India Exports to EU
  const indiaExportsComposition = {
    labels: ["Mineral Fuels", "Electrical Machinery", "Boilers & Mechanical appliance", "Organic Chemicals", "Iron & Steel", "Pearls & Stones"],
    values: [24, 20.4, 10.9, 10.3, 9.7, 5.6],
    colors: ["#ea580c", "#1d4ed8", "#f97316", "#2563eb", "#fb923c", "#3b82f6"]
  };

  // Investment Plans
  const investmentPlans = [
    { range: "€100M+", percentage: 26, color: "bg-orange-600", description: "Large-scale expansion" },
    { range: "€50-100M", percentage: 24, color: "bg-blue-600", description: "Major investments" },
    { range: "€20-50M", percentage: 28, color: "bg-orange-500", description: "Mid-tier expansion" },
    { range: "€10-20M", percentage: 22, color: "bg-blue-500", description: "Steady growth" }
  ];

  // Employment Impact
  const employmentImpact = [
    { range: "1,000+ jobs", percentage: 21, color: "bg-blue-800" },
    { range: "500-1,000 jobs", percentage: 28, color: "bg-orange-600" },
    { range: "100-500 jobs", percentage: 35, color: "bg-blue-600" },
    { range: "Under 100 jobs", percentage: 16, color: "bg-orange-500" }
  ];

  // Strategic Agenda Pillars
  const strategicPillars = [
    { name: "Prosperity & Sustainability", icon: <Leaf className="w-5 h-5" />, color: "orange" },
    { name: "Technology & Innovation", icon: <Rocket className="w-5 h-5" />, color: "blue" },
    { name: "Security & Defence", icon: <Shield className="w-5 h-5" />, color: "orange" },
    { name: "Connectivity", icon: <Globe2 className="w-5 h-5" />, color: "blue" },
    { name: "People-to-People Ties", icon: <Users className="w-5 h-5" />, color: "orange" }
  ];

  // Chart Options
  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { font: { size: 12, weight: 'bold' } } },
      tooltip: { mode: 'index', intersect: false, backgroundColor: '#1f2937' }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#e5e7eb' }, title: { display: true, text: 'Tariff Rate (%)' } },
      x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 11 } } },
      tooltip: { backgroundColor: '#1f2937' }
    },
    cutout: '60%'
  };

  return (
    <>

      {/* Hero Section */}
      <header className="relative bg-gradient-to-r from-blue-900 via-blue-700 to-orange-600 text-white overflow-hidden rounded-2xl">
        {/* </div> */}
        <div className="section-container relative z-10 px-16 py-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-3xl text-sm font-medium flex items-center gap-2">
              <Flame className="w-4 h-4" />
              FEBI Business Sentiment Survey 2026
            </span>
            <span className="bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-3xl text-sm font-medium border border-white/10">
              EU–India: Partnership of the World’s Largest Democracies
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            EU-India Trade &<br />
            <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
              FTA Impact Dashboard
            </span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mb-8">
            A defining partnership in global trade, innovation, and economic security
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-white/20 text-white border border-white/20 hover:bg-white hover:text-orange-600 shadow-md gap-2" size="lg">
              <Download className="w-5 h-5" />
              Download Full Report
            </Button>
            <Button variant="outline" className="border-blue-400 text-white hover:bg-blue-800 border gap-2" size="lg">
              <Share2 className="w-5 h-5" />
              Share Insights
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Grid - 6 Cards */}
      <div className="section-container -mt-8">
        <Grid cols={1} md={2} lg={3} gap={12}>
          {febiStats.map((stat, idx) => (
            <Card
              key={stat.id}
              className="group shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1 !rounded-2xl border-none"
              onMouseEnter={() => setSelectedMetric(stat.id)}
              onMouseLeave={() => setSelectedMetric(null)}
            >
              <div className={`bg-gradient-to-r ${stat.color} p-4 relative overflow-hidden`}>
                <div className="absolute right-0 top-0 opacity-10">
                  {stat.icon}
                </div>
                <div className="flex items-center justify-between text-white">
                  <div className="bg-white/20 rounded-xl p-2">{stat.icon}</div>
                  <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">
                    FEBI 2026
                  </span>
                </div>
              </div>
              <CardBody className="p-6">
                <div className="text-4xl font-bold text-blue-700 mb-1">{stat.value}</div>
                <div className="text-lg font-semibold text-gray-800 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500 mb-3">{stat.subtitle}</div>
                <div className="flex items-center gap-2 mb-3">
                  {stat.changeType === "positive" ? (
                    <span className="inline-flex items-center gap-1 text-sky-800 text-sm font-medium bg-sky-50 px-2 py-1 rounded-full">
                      <TrendingUp className="w-3 h-3" /> ↑ {stat.change}
                    </span>
                  ) : (
                    <span className="text-gray-500 text-sm bg-gray-100 px-2 py-1 rounded-full">{stat.change}</span>
                  )}
                </div>
                <p className="text-gray-600 text-sm">{stat.detail}</p>
                <div className={`mt-4 text-orange-500 text-sm font-medium opacity-0 group-hover:opacity-100`}>
                  Learn more <ChevronRight className="w-3 h-3" />
                </div>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </div>

      {/* Navigation Tabs - Desktop (Hidden on Mobile) */}
      <nav aria-label="Dashboard Tabs" className="hidden md:block section-container mt-12">
        <div className="flex flex-wrap justify-center gap-3 mb-4 px-4 sm:px-6">
          {[
            { id: 'overview', label: '📊 Overview', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'tariffs', label: '🎯 Tariff Elimination', icon: <Target className="w-4 h-4" /> },
            { id: 'investment', label: '💼 Investment Outlook', icon: <TrendingUp className="w-4 h-4" /> },
            { id: 'sectors', label: '🏭 Sector Wins', icon: <Factory className="w-4 h-4" /> },
            { id: 'strategy', label: '🎯 Strategic Agenda', icon: <Shield className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setIsAnimating(true);
                setActiveTab(tab.id);
                setTimeout(() => setIsAnimating(false), 500);
              }}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeTab === tab.id
                ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white shadow-lg scale-105 border-0'
                : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-md'
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Dynamic Content Area */}
      <section aria-label="Dashboard Interactive Content" className={`section-container py-6 transition-all duration-500 ${isAnimating ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>

        {/* MOBILE TAB: OVERVIEW */}
        <div className="md:hidden mb-4 scroll-mt-24" id="mobile-tab-overview">
          <button onClick={() => {
            const isClosing = activeTab === 'overview';
            setIsAnimating(true);
            setActiveTab(isClosing ? null : 'overview');
            setTimeout(() => { setIsAnimating(false); if (!isClosing) document.getElementById('mobile-tab-overview')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
          }} className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-bold transition-all shadow-sm border ${activeTab === 'overview' ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white border-0' : 'bg-white text-gray-700 border-gray-100'}`}>
            <span className="flex items-center gap-3"><BarChart3 className="w-5 h-5" /> 📊 Overview</span>
          </button>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Trade Composition Row */}
            <Grid cols={1} lg={2} gap={8}>
              <Card className="shadow-xl border-gray-100 !rounded-2xl">
                <CardBody className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-200 rounded-xl">
                      <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">EU Exports to India</h3>
                  </div>
                  <div className="h-64">
                    <Pie
                      data={{
                        labels: euExportsComposition.labels,
                        datasets: [{
                          data: euExportsComposition.values,
                          backgroundColor: euExportsComposition.colors,
                          borderWidth: 0
                        }]
                      }}
                      options={doughnutOptions}
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-4 text-center">Machinery & Equipment dominate EU exports to India</p>
                </CardBody>
              </Card>

              <Card className="shadow-xl border-gray-100 !rounded-2xl">
                <CardBody className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-200 rounded-xl">
                      <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">India Exports to EU</h3>
                  </div>
                  <div className="h-64">
                    <Pie
                      data={{
                        labels: indiaExportsComposition.labels,
                        datasets: [{
                          data: indiaExportsComposition.values,
                          backgroundColor: indiaExportsComposition.colors,
                          borderWidth: 0
                        }]
                      }}
                      options={doughnutOptions}
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-4 text-center">Textiles & Chemicals lead India's exports to EU</p>
                </CardBody>
              </Card>
            </Grid>

            {/* Collaboration Areas */}
            <Card className="shadow-xl border-gray-100 !rounded-2xl">
              <CardBody className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-100 rounded-xl">
                    <Sparkles className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Future Collaboration Areas</h3>
                  <span className="text-sm text-gray-400 ml-auto">FEBI Survey 2026</span>
                </div>
                <div className="space-y-6">
                  {collaborationAreas.map((area, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-gray-700">{area.name}</span>
                        <span className="text-blue-600 font-bold">{area.percentage}%</span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${area.percentage}%`, backgroundColor: area.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-100 to-indigo-50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Key Insight:</span> Manufacturing remains the core of EU-India collaboration, but sustainability and innovation are rapidly gaining ground. European companies see India as a strategic manufacturing hub, not just a market.
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {/* MOBILE TAB: TARIFFS */}
        <div className="md:hidden mt-2 mb-4 scroll-mt-24" id="mobile-tab-tariffs">
          <button onClick={() => {
            const isClosing = activeTab === 'tariffs';
            setIsAnimating(true);
            setActiveTab(isClosing ? null : 'tariffs');
            setTimeout(() => { setIsAnimating(false); if (!isClosing) document.getElementById('mobile-tab-tariffs')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
          }} className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-bold transition-all shadow-sm border ${activeTab === 'tariffs' ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white border-0' : 'bg-white text-gray-700 border-gray-100'}`}>
            <span className="flex items-center gap-3"><Target className="w-5 h-5" /> 🎯 Tariff Elimination</span>
          </button>
        </div>

        {/* TARIFF ELIMINATION TAB */}
        {activeTab === 'tariffs' && (
          <div className="space-y-8">
            {/* Tariff Reduction Chart */}
            <Card className="shadow-xl border-gray-100 !rounded-2xl">
              <CardBody className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-sky-100 rounded-xl">
                      <Target className="w-6 h-6 text-sky-800" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Tariff Elimination by Sector</h3>
                  </div>
                  <div className="text-sm text-gray-500">Before vs After FTA</div>
                </div>
                <div className="h-96">
                  <Bar
                    data={{
                      labels: sectorTariffs.map(s => s.name),
                      datasets: [
                        { label: 'Current Tariff (%)', data: sectorTariffs.map(s => s.before), backgroundColor: '#ea580c', borderRadius: 8 },
                        { label: 'Post-FTA Tariff (%)', data: sectorTariffs.map(s => s.after), backgroundColor: '#2563eb', borderRadius: 8 }
                      ]
                    }}
                    options={barOptions}
                  />
                </div>
              </CardBody>
            </Card>

            {/* Tariff Breakdown Cards */}
            <Grid cols={1} md={3} gap={6}>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                <div className="text-4xl mb-3">⚡</div>
                <div className="text-3xl font-bold text-blue-800">{tariffEliminationData.immediate.percentage}%</div>
                <div className="font-semibold text-blue-800 mt-1">Immediate Zero Duty</div>
                <div className="text-sm text-blue-700 mt-2">{tariffEliminationData.immediate.value}</div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {tariffEliminationData.immediate.sectors.slice(0, 5).map((s, i) => (
                    <span key={i} className="text-xs bg-white/70 px-2 py-0.5 rounded-full text-blue-800">#{s}</span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200">
                <div className="text-4xl mb-3">⏳</div>
                <div className="text-3xl font-bold text-orange-800">{tariffEliminationData.phased3_5years.percentage}%</div>
                <div className="font-semibold text-orange-800 mt-1">Phased over 3-5 Years</div>
                <div className="text-sm text-orange-700 mt-2">{tariffEliminationData.phased3_5years.value}</div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {tariffEliminationData.phased3_5years.sectors.map((s, i) => (
                    <span key={i} className="text-xs bg-white/70 px-2 py-0.5 rounded-full text-orange-800">#{s}</span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 border border-slate-200">
                <div className="text-4xl mb-3">🎯</div>
                <div className="text-3xl font-bold text-slate-800">{tariffEliminationData.preferential.percentage}%</div>
                <div className="font-semibold text-slate-800 mt-1">Preferential Access</div>
                <div className="text-sm text-slate-700 mt-2">{tariffEliminationData.preferential.value}</div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {tariffEliminationData.preferential.sectors.map((s, i) => (
                    <span key={i} className="text-xs bg-white/70 px-2 py-0.5 rounded-full text-slate-800">#{s}</span>
                  ))}
                </div>
              </div>
            </Grid>

            {/* EU Market Size Opportunity */}
            <div className="bg-gradient-to-r from-blue-900 to-orange-700 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">🚀 Massive Market Opportunity</h3>
              <Grid cols={2} md={4} gap={4}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-sky-500">7.3% GDP</div>
                  <div className="text-xs text-black-400">India's Growth Rate predited by IMF</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-sky-500">$ 7.3 T</div>
                  <div className="text-xs text-black-400">India to become 3rd Largest economy by 2030</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-sky-500">100%</div>
                  <div className="text-xs text-black-400">Surge in FDI from EU</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-sky-500">60%</div>
                  <div className="text-xs text-black-400">Bilateral Trade grown</div>
                </div>
              </Grid>
            </div>
          </div>
        )}

        {/* MOBILE TAB: INVESTMENT */}
        <div className="md:hidden mt-2 mb-4 scroll-mt-24" id="mobile-tab-investment">
          <button onClick={() => {
            const isClosing = activeTab === 'investment';
            setIsAnimating(true);
            setActiveTab(isClosing ? null : 'investment');
            setTimeout(() => { setIsAnimating(false); if (!isClosing) document.getElementById('mobile-tab-investment')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
          }} className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-bold transition-all shadow-sm border ${activeTab === 'investment' ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white border-0' : 'bg-white text-gray-700 border-gray-100'}`}>
            <span className="flex items-center gap-3"><TrendingUp className="w-5 h-5" /> 💼 Investment Outlook</span>
          </button>
        </div>

        {/* INVESTMENT OUTLOOK TAB */}
        {activeTab === 'investment' && (
          <div className="space-y-8">
            {/* Investment Drivers */}
            <Card className="shadow-xl border-gray-100 !rounded-2xl">
              <CardBody className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-sky-100 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-sky-800" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">What Drives Investment?</h3>
                  <span className="text-sm text-gray-400 ml-auto">FEBI Survey 2026</span>
                </div>
                <Grid cols={1} md={2} gap={6}>
                  {investmentDrivers.map((driver, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-gray-700 flex items-center gap-2">
                          <span>{driver.icon}</span> {driver.label}
                        </span>
                        <span className="text-blue-600 font-bold">{driver.percentage}%</span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${driver.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${driver.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </Grid>
              </CardBody>
            </Card>

            {/* Investment Plans */}
            <Grid cols={1} lg={2} gap={8}>
              <Card className="shadow-xl border-gray-100 !rounded-2xl">
                <CardBody className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-100 rounded-xl">
                      <Euro className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Planned Investment Scale</h3>
                  </div>
                  <div className="space-y-4">
                    {investmentPlans.map((plan, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between mb-2">
                          <span className="font-medium text-gray-700">{plan.range}</span>
                          <span className="text-blue-600 font-bold">{plan.percentage}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${plan.color} rounded-full`}
                            style={{ width: `${plan.percentage}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{plan.description}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-3 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-800">📊 35% of EU companies plan to invest €50M+ in next 5 years</p>
                  </div>
                </CardBody>
              </Card>

              <Card className="shadow-xl border-gray-100 !rounded-2xl">
                <CardBody className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-100 rounded-xl">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Employment Impact</h3>
                  </div>
                  <div className="h-64">
                    <Doughnut
                      data={{
                        labels: employmentImpact.map(e => e.range),
                        datasets: [{
                          data: employmentImpact.map(e => e.percentage),
                          backgroundColor: ['#1e40af', '#ea580c', '#3b82f6', '#f97316'],
                          borderWidth: 0
                        }]
                      }}
                      options={doughnutOptions}
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-4 text-center">21% of companies will create 1,000+ new jobs</p>
                  <div className="mt-4 p-3 bg-sky-50 rounded-xl">
                    <p className="text-sm text-sky-800">💼 78% of EU businesses expect FTA to increase employment in India</p>
                  </div>
                </CardBody>
              </Card>
            </Grid>
          </div>
        )}

        {/* MOBILE TAB: SECTORS */}
        <div className="md:hidden mt-2 mb-4 scroll-mt-24" id="mobile-tab-sectors">
          <button onClick={() => {
            const isClosing = activeTab === 'sectors';
            setIsAnimating(true);
            setActiveTab(isClosing ? null : 'sectors');
            setTimeout(() => { setIsAnimating(false); if (!isClosing) document.getElementById('mobile-tab-sectors')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
          }} className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-bold transition-all shadow-sm border ${activeTab === 'sectors' ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white border-0' : 'bg-white text-gray-700 border-gray-100'}`}>
            <span className="flex items-center gap-3"><Factory className="w-5 h-5" /> 🏭 Sector Wins</span>
          </button>
        </div>

        {/* SECTOR WINS TAB */}
        {activeTab === 'sectors' && (
          <div className="space-y-8">
            {/* Sector Cards */}
            <Grid cols={1} md={2} lg={3} gap={6}>
              {sectorTariffs.map((sector, idx) => (
                <Card key={idx} className="shadow-xl border-gray-100 hover:shadow-2xl transition-all group !rounded-2xl">
                  <CardBody className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-3xl">
                        {sector.name === "Textiles & Apparel" && "👕"}
                        {sector.name === "Leather & Footwear" && "👞"}
                        {sector.name === "Marine Products" && "🐟"}
                        {sector.name === "Gems & Jewellery" && "💎"}
                        {sector.name === "Chemicals" && "🧪"}
                        {sector.name === "Plastics & Rubber" && "🧴"}
                        {sector.name === "Machinery" && "⚙️"}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-orange-800">{sector.before}% → {sector.after}%</div>
                        <div className="text-xs text-gray-500">Tariff reduction</div>
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{sector.name}</h4>
                    <div className="text-sm text-gray-600 mb-3">EU Market: {sector.euMarketSize}</div>
                    <div className="inline-flex items-center gap-1 text-blue-600 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      Zero-duty access
                    </div>
                  </CardBody>
                </Card>
              ))}
            </Grid>

            {/* India Export Growth Projection */}
            <div className="bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl p-8 border border-orange-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">📈 Projected Export Growth by 2030</h3>
              <Grid cols={2} md={4} gap={6}>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-800">+35%</div>
                  <div className="text-sm text-gray-600">Textiles & Apparel</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-800">+40%</div>
                  <div className="text-sm text-gray-600">Leather & Footwear</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-800">+50%</div>
                  <div className="text-sm text-gray-600">Marine Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-800">+25%</div>
                  <div className="text-sm text-gray-600">Chemicals</div>
                </div>
              </Grid>
            </div>
          </div>
        )}

        {/* MOBILE TAB: STRATEGY */}
        <div className="md:hidden mt-2 mb-4 scroll-mt-24" id="mobile-tab-strategy">
          <button onClick={() => {
            const isClosing = activeTab === 'strategy';
            setIsAnimating(true);
            setActiveTab(isClosing ? null : 'strategy');
            setTimeout(() => { setIsAnimating(false); if (!isClosing) document.getElementById('mobile-tab-strategy')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
          }} className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-bold transition-all shadow-sm border ${activeTab === 'strategy' ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white border-0' : 'bg-white text-gray-700 border-gray-100'}`}>
            <span className="flex items-center gap-3"><Shield className="w-5 h-5" /> 🎯 Strategic Agenda</span>
          </button>
        </div>

        {/* STRATEGIC AGENDA TAB */}
        {activeTab === 'strategy' && (
          <div className="space-y-8">
            {/* Strategic Pillars */}
            <Card className="shadow-xl border-gray-100 !rounded-2xl">
              <CardBody className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">EU-India Strategic Agenda 2030</h3>
                <Grid cols={1} md={2} lg={5} gap={4}>
                  {strategicPillars.map((pillar, idx) => (
                    <div key={idx} className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                      <div className={`w-12 h-12 mx-auto mb-3 rounded-full bg-${pillar.color}-100 flex items-center justify-center text-${pillar.color}-600`}>
                        {pillar.icon}
                      </div>
                      <div className="font-semibold text-gray-800 text-sm">{pillar.name}</div>
                    </div>
                  ))}
                </Grid>
              </CardBody>
            </Card>

            {/* FTA Impact Stats */}
            <Grid cols={1} md={3} gap={6}>
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white text-center">
                <div className="text-5xl font-bold mb-2">90%</div>
                <div className="font-semibold">Expect Positive FTA Impact</div>
                <div className="text-sm text-blue-200 mt-2">Overwhelming business confidence</div>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white text-center">
                <div className="text-5xl font-bold mb-2">78%</div>
                <div className="font-semibold">Expect Employment Growth</div>
                <div className="text-sm text-orange-200 mt-2">Jobs across sectors</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white text-center">
                <div className="text-5xl font-bold mb-2">75%</div>
                <div className="font-semibold">Will Increase Investments</div>
                <div className="text-sm text-blue-200 mt-2">Post-FTA commitment</div>
              </div>
            </Grid>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-900 to-orange-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">🇪🇺🤝🇮🇳 Join FEBI's Network</h3>
              <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
                Be part of the definitive voice of European businesses in India. 6,000+ companies already shaping the future of EU-India trade.
              </p>
              <Button className="bg-white/20 border border-white/30 hover:bg-white hover:text-orange-600 text-white shadow-lg items-center gap-2" size="lg">
                Become a Member <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}