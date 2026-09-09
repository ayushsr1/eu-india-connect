import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  Doughnut,
  Line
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
  Database,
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
  ChevronDown,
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
import Login from './Auth'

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
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState('collaboration');
  const [metricDetails, setMetricDetails] = useState({});

  // Deep-dive detail mappings for the 6 stats cards
  // const metricDetails = {
  //   1: {
  //     category: "Investment & Expansion",
  //     description: "European companies are signaling a major surge in investments as confidence in India’s high-growth economy peaks. 35% of surveyed European enterprises plan new investments exceeding €50 million over the next 5 years. This capital injection will primarily power advanced manufacturing plants, green tech R&D, and engineering centers, showing a massive commitment to localization and strategic partnership.",
  //   },
  //   2: {
  //     category: "Human Capital & Employment",
  //     description: "The prospective EU-India Free Trade Agreement (FTA) is widely recognized as a major catalyst for human capital development. 78% of surveyed firms project that tariff reductions, simplified customs, and standardized regulatory environments will immediately lead to significant job creation inside their Indian operations.",
  //   },
  //   3: {
  //     category: "Job Localization",
  //     description: "High-volume direct employment is a central pillar of EU-India corporate collaboration. 21% of major European MNCs are preparing to recruit over 1,000 additional workers in India, driven by local product assembly facilities, global capability centers, and deep-tech engineering integrations.",
  //   },
  //   4: {
  //     category: "Bilateral Trade & Capital",
  //     description: "The European Union remains one of India's largest and most consistent sources of Foreign Direct Investment. The current FDI stock stands at a monumental €140 Billion, representing a massive 100% increase over the past decade, heavily concentrated in critical engineering, chemicals, transport, and service sectors.",
  //   },
  //   5: {
  //     category: "Corporate Integration",
  //     description: "Over 6,000 European companies are fully integrated into India's economic fabric. These enterprises employ over 1.5 million people directly and 5 million indirectly, demonstrating a robust, long-term commitment to localization, skills transfer, and local community development.",
  //   },
  //   6: {
  //     category: "Sustainable Development",
  //     description: "Under the EU's Global Gateway framework, €15 Billion is mobilized specifically for India's clean energy grid, sustainable transport systems (such as high-speed metropolitan metro networks), and digital connectivity infrastructure to power a greener future.",
  //   }
  // };

  // ============ REAL DATA FROM FEBI SURVEY 2026 ============

  // FEBI Survey Key Stats
  const febiStats = [
    {
      id: 1,
      value: "35%",
      label: "Investment Surge",
      subtitle: "EU companies plan €50M+ investment",
      change: "Next 5 Years",
      changeType: "positive",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-blue-600 to-blue-800",
      detail: "Based on FEBI Survey 2026"
    },
    {
      id: 2,
      value: "78%",
      label: "Employment Growth",
      subtitle: "Expect FTA to increase jobs in India",
      change: "Strategic Impact",
      changeType: "positive",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-600 to-blue-800",
      detail: "Historic high in business confidence"
    },
    {
      id: 3,
      value: "21%",
      label: "Massive Hiring",
      subtitle: "Companies creating 1,000+ jobs each",
      change: "Employment Impact",
      changeType: "positive",
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-blue-600 to-blue-800",
      detail: "Direct contribution to India's workforce"
    },
    {
      id: 4,
      value: "€140B",
      label: "EU FDI Stock",
      subtitle: "Cumulative investment in India",
      change: "+100% Decade",
      changeType: "positive",
      icon: <Euro className="w-6 h-6" />,
      color: "from-blue-600 to-blue-800",
      detail: "Europe is India's largest source of FDI"
    },
    {
      id: 5,
      value: "6,000+",
      label: "EU Companies",
      subtitle: "Currently operating in India",
      change: "Active Presence",
      changeType: "neutral",
      icon: <Building2 className="w-6 h-6" />,
      color: "from-blue-600 to-blue-800",
      detail: "Long-term commitment across sectors"
    },
    {
      id: 6,
      value: "€15B",
      label: "Global Gateway",
      subtitle: "Dedicated to India's green growth",
      change: "Strategic Priority",
      changeType: "positive",
      icon: <Globe2 className="w-6 h-6" />,
      color: "from-blue-600 to-blue-800",
      detail: "Supporting sustainable infrastructure"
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

  // Expected FTA Benefits
  const expectedFtaBenefits = [
    { name: "Enhanced Investment Opportunities", percentage: 75 },
    { name: "Improved Market Access", percentage: 68 },
    { name: "Improved Sourcing/Supply Chain Integration", percentage: 60 },
    { name: "Greater Ease of Compliance", percentage: 52 },
    { name: "Increased Export Opportunities", percentage: 48 }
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

  // Center text plugin for doughnut charts
  const centerTextPlugin = {
    id: 'centerText',
    beforeDraw(chart) {
      const { ctx, width, height } = chart;
      const meta = chart.getDatasetMeta(0);
      if (!meta.data[0]) return;
      const centerX = (chart.chartArea.left + chart.chartArea.right) / 2;
      const centerY = (chart.chartArea.top + chart.chartArea.bottom) / 2;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
      ctx.font = 'bold 28px Inter, system-ui, sans-serif';
      ctx.fillStyle = '#0f172a';
      ctx.fillText(`${total.toFixed(1)}%`, centerX, centerY - 8);
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('TOTAL SHARE', centerX, centerY + 16);
      ctx.restore();
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: { size: 12, weight: '600', family: 'Inter, system-ui, sans-serif' },
          color: '#475569',
          padding: 16,
          usePointStyle: true,
          pointStyle: 'rectRounded',
          pointStyleWidth: 14,
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleColor: '#f8fafc',
        bodyColor: '#e2e8f0',
        titleFont: { size: 13, weight: 'bold' },
        bodyFont: { size: 12 },
        padding: 14,
        cornerRadius: 12,
        displayColors: true,
        boxWidth: 10,
        boxHeight: 10,
        boxPadding: 4,
        callbacks: {
          label: function (context) {
            return ` ${context.label}: ${context.parsed}%`;
          }
        }
      }
    },
    elements: {
      arc: {
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverBorderColor: '#ffffff',
        hoverBorderWidth: 4,
      }
    }
  };

  console.log("InteractiveDashboard component mounted. Active tab:", activeTab);

  useEffect(() => {
    const fetchMetricsFromStrapi = async () => {
      console.log("Attempting to fetch metrics from Strapi API...");
      try {
        const baseUrl = import.meta.env.VITE_STRAPI_URL;
        const apiToken = import.meta.env.VITE_STRAPI_TOKEN;
        console.log("Fetching metrics from Strapi API:", baseUrl, apiToken);

        if (!baseUrl || !apiToken) {
          console.warn("Missing environment variables inside production/local config!");
          return;
        }

        const response = await fetch(
          `${baseUrl}/api/metrics`,
          {
            headers: {
              Authorization: `Bearer ${apiToken}`,
              "Content-Type": "application/json",
            },
          }
        );
        console.log("Strapi API response status:", response.status);
        const json = await response.json();

        if (json && json.data) {
          const formattedMetrics = {};

          json.data.forEach((item, index) => {
            const category = item.category;
            const description = item.description;
            const positionKey = index + 1;

            formattedMetrics[positionKey] = {
              category: category,
              description: description,
            };
          });

          console.log("SUCCESSFULLY FORMATTED OBJECT:", formattedMetrics);
          setMetricDetails(formattedMetrics);
        }
      } catch (error) {
        console.error("Failed to connect to Strapi API:", error);
      }
    };

    fetchMetricsFromStrapi();
  }, []);


  console.log("Metric details state updated:", metricDetails);




  return (
    <div className="w-full h-full">
      {/* Hero Header */}
      <header className="relative bg-aura-dark bg-slate-950 overflow-hidden rounded-[2.5rem] mb-0 shadow-2xl pb-16 border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-orange-900/20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-secondary/5 to-transparent pointer-events-none" />

        <div className="relative z-10 px-8 md:px-16 py-16 md:py-24">
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="bg-primary text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
              EU-India Strategic Agenda 2025
            </span>
            <span className="bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full text-white/80 text-xs font-bold uppercase tracking-widest border border-white/10">
              Strategic Insights
            </span>
          </div>

          <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-tight">
            EU-India Trade &
            <br />
            <span className="text-secondary">FTA Impact</span> Dashboard
          </h2>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-12 font-medium leading-relaxed opacity-90">
            Analysing the definitive partnership in global trade, green innovation, and long-term economic security.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {/* Eurostat Teaser with an idle entrance pulse */}
            <Link
              to="/misc/eu-datasets"
              className="group relative bg-white text-slate-900 hover:bg-secondary hover:text-white px-8 py-3.5 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(var(--secondary-rgb),0.5)] inline-flex items-center hover:scale-105 active:scale-95 animate-pulse"
            >
              {/* Subtle light shimmer sweep effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />

              <Database className="w-4 h-6 mr-2 transition-transform duration-500 group-hover:rotate-180 animate-bounce duration-1000" />
              <span className="relative z-10">Explore Official Datasets</span>
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {/* Eurostat Teaser with an idle entrance pulse */}
            <Login />
          </div>
        </div>
      </header>


      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 relative z-20 -mt-12 px-4 md:px-8">
        {febiStats.map((stat) => (
          <article
            key={stat.id}
            onClick={() => setSelectedMetric(stat)}
            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-2xl hover:border-primary cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {stat.icon}
              </div>
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800/80 px-2 py-1 rounded-md">
                FEBI Survey Data
              </span>
            </div>

            <div className="text-4xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">
              {stat.value}
            </div>
            <div className="text-base font-extrabold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
              {stat.label}
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse group-hover:scale-125 transition-transform" />
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-6">
              {stat.subtitle}
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-emerald-600 text-[10px] uppercase tracking-wider font-extrabold bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-full">
                {stat.change}
              </span>
              <div className="flex items-center gap-1 text-primary text-xs font-black uppercase tracking-wider opacity-60 group-hover:opacity-100 group-hover:text-secondary transition-all">
                <span>Explore Insights</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Navigation Tabs */}
      <nav aria-label="Dashboard Tabs" className="mb-12 px-4 md:px-8">
        <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-white dark:bg-slate-900 rounded-[1.5rem] sm:rounded-full max-w-4xl mx-auto border border-border shadow-sm">
          {[
            { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'tariffs', label: 'Tariffs', icon: <Target className="w-4 h-4" /> },
            { id: 'investment', label: 'Investment', icon: <TrendingUp className="w-4 h-4" /> },
            { id: 'sectors', label: 'Sectors', icon: <Factory className="w-4 h-4" /> },
            { id: 'strategy', label: 'Strategy', icon: <Shield className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setIsAnimating(true);
                setActiveTab(tab.id);
                setTimeout(() => setIsAnimating(false), 300);
              }}
              className={`flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold text-sm sm:text-[15px] transition-all duration-300 tracking-tight whitespace-nowrap ${activeTab === tab.id
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 scale-[1.03] sm:scale-105'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Dynamic Content Area */}
      <div className={`transition-all duration-500 min-h-[600px] ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-12 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <article className="group bg-white dark:bg-slate-900 border border-border rounded-[2.5rem] p-6 sm:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-300" />
                <header className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <Package className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">EU Exports to India</h3>
                      <p className="text-xs text-slate-400 font-semibold mt-0.5">Composition by Product Category</p>
                    </div>
                  </div>
                  {/* <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/5 px-3 py-1.5 rounded-lg">2024</span> */}
                </header>
                <div className="h-80">
                  <Doughnut
                    data={{
                      labels: euExportsComposition.labels,
                      datasets: [{
                        data: euExportsComposition.values,
                        backgroundColor: ['#1e3a8a', '#ea580c', '#2563eb', '#f97316', '#60a5fa', '#fdba74'],
                        hoverBackgroundColor: ['#1e40af', '#dc2626', '#3b82f6', '#fb923c', '#93c5fd', '#fed7aa'],
                        borderWidth: 3,
                        borderColor: '#ffffff',
                        hoverOffset: 18,
                        borderRadius: 4,
                        spacing: 2
                      }]
                    }}
                    options={doughnutOptions}
                    plugins={[centerTextPlugin]}
                  />
                </div>
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs font-bold text-slate-500">Top: Machinery & Electrical</span>
                  </div>
                  <span className="text-lg font-black text-primary tracking-tight">21.7%</span>
                </div>
              </article>

              <article className="group bg-white dark:bg-slate-900 border border-border rounded-[2.5rem] p-6 sm:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-700 via-orange-500 to-orange-300" />
                <header className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                      <Package className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">India Exports to EU</h3>
                      <p className="text-xs text-slate-400 font-semibold mt-0.5">Composition by Product Category</p>
                    </div>
                  </div>
                  {/* <span className="text-[10px] font-bold text-secondary uppercase tracking-widest bg-secondary/5 px-3 py-1.5 rounded-lg">2024</span> */}
                </header>
                <div className="h-80">
                  <Doughnut
                    data={{
                      labels: indiaExportsComposition.labels,
                      datasets: [{
                        data: indiaExportsComposition.values,
                        backgroundColor: ['#9a3412', '#1e3a8a', '#ea580c', '#2563eb', '#fb923c', '#60a5fa'],
                        hoverBackgroundColor: ['#c2410c', '#1e40af', '#f97316', '#3b82f6', '#fdba74', '#93c5fd'],
                        borderWidth: 3,
                        borderColor: '#ffffff',
                        hoverOffset: 18,
                        borderRadius: 4,
                        spacing: 2
                      }]
                    }}
                    options={doughnutOptions}
                    plugins={[centerTextPlugin]}
                  />
                </div>
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    <span className="text-xs font-bold text-slate-500">Top: Mineral Fuels</span>
                  </div>
                  <span className="text-lg font-black text-secondary tracking-tight">24.0%</span>
                </div>
              </article>
            </div>

            <article className="bg-white dark:bg-slate-900 border border-border rounded-[2.5rem] p-6 sm:p-10 shadow-xl">
              {/* Accordion Toggle Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <button
                  onClick={() => setActiveAccordion('collaboration')}
                  className={`flex-1 flex items-center justify-between gap-3 px-6 py-4 rounded-2xl font-bold text-base transition-all duration-300 border ${activeAccordion === 'collaboration'
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                    : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-border hover:border-primary/30 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5" />
                    Future Collaboration Areas
                  </span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${activeAccordion === 'collaboration' ? 'rotate-180' : ''}`} />
                </button>
                <button
                  onClick={() => setActiveAccordion('ftaBenefits')}
                  className={`flex-1 flex items-center justify-between gap-3 px-6 py-4 rounded-2xl font-bold text-base transition-all duration-300 border ${activeAccordion === 'ftaBenefits'
                    ? 'bg-secondary text-white border-secondary shadow-lg shadow-secondary/20'
                    : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-border hover:border-secondary/30 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <Target className="w-5 h-5" />
                    Expected FTA Benefits
                  </span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${activeAccordion === 'ftaBenefits' ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Future Collaboration Areas Panel */}
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${activeAccordion === 'collaboration' ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">FEBI Analysis</span>
                </div>
                <div className="space-y-8">
                  {collaborationAreas.map((area, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-base font-bold text-slate-700 dark:text-slate-300">{area.name}</span>
                        <span className="text-lg font-bold text-primary">{area.percentage}%</span>
                      </div>
                      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-blue-400 group-hover:from-secondary group-hover:to-orange-400 transition-all duration-1000 ease-out"
                          style={{ width: `${area.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expected FTA Benefits Panel */}
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${activeAccordion === 'ftaBenefits' ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 px-3 py-1.5 rounded-lg">FEBI Survey Data</span>
                </div>
                <div className="space-y-8">
                  {expectedFtaBenefits.map((benefit, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-base font-bold text-slate-700 dark:text-slate-300">{benefit.name}</span>
                        <span className="text-lg font-bold text-secondary">{benefit.percentage}%</span>
                      </div>
                      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-secondary to-orange-400 group-hover:from-primary group-hover:to-blue-400 transition-all duration-1000 ease-out"
                          style={{ width: `${benefit.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Critical Insight */}
              <div className="mt-10 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-primary/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 text-primary/10"><Lightbulb className="w-16 h-16" /></div>
                <div className="relative z-10 flex items-start gap-6">
                  <div className="p-3 bg-primary text-white rounded-xl shadow-lg"><Zap className="w-5 h-5" /></div>
                  <p className="text-base text-slate-600 dark:text-slate-400 font-semibold leading-relaxed">
                    <span className="text-slate-900 dark:text-white font-bold block mb-1">Critical Insight:</span>
                    Manufacturing remains the strategic core of EU-India ties. However, the shift towards green hydrogen, circular economy models, and AI governance is accelerating, creating new high-value investment corridors for 2026.
                  </p>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* INVESTMENT TAB */}
        {activeTab === 'investment' && (
          <div className="space-y-12 animate-fade-in">
            <article className="bg-white dark:bg-slate-900 border border-border rounded-[2.5rem] p-6 sm:p-10 shadow-xl">
              <header className="flex items-center gap-4 mb-12">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Key Investment Drivers</h3>
                <span className="ml-auto text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg">FEBI Sentiment</span>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {investmentDrivers.map((driver, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-base font-bold text-slate-700 dark:text-slate-300 flex items-center gap-3">
                        <span className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg group-hover:scale-110 transition-transform">{driver.icon}</span>
                        {driver.label}
                      </span>
                      <span className="text-lg font-bold text-primary">{driver.percentage}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary group-hover:bg-secondary transition-all duration-1000 ease-out"
                        style={{ width: `${driver.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <article className="bg-white dark:bg-slate-900 border border-border rounded-[2.5rem] p-6 sm:p-10 shadow-xl">
                <header className="flex items-center gap-4 mb-10">
                  <div className="p-3 bg-secondary/10 rounded-2xl text-secondary"><Euro className="w-6 h-6" /></div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Planned Investment Scale</h3>
                </header>
                <div className="space-y-8">
                  {investmentPlans.map((plan, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{plan.range}</span>
                        <span className="text-base font-bold text-secondary">{plan.percentage}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                        <div className="h-full bg-secondary rounded-full" style={{ width: `${plan.percentage}%` }} />
                      </div>
                      <div className="text-[10px] text-slate-600 dark:text-slate-400 font-bold uppercase tracking-widest mt-2">{plan.description}</div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="bg-white dark:bg-slate-900 border border-border rounded-[2.5rem] p-6 sm:p-10 shadow-xl">
                <header className="flex items-center gap-4 mb-10">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary"><Users className="w-6 h-6" /></div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Employment Impact</h3>
                </header>
                <div className="h-72">
                  <Doughnut
                    data={{
                      labels: employmentImpact.map(e => e.range),
                      datasets: [{
                        data: employmentImpact.map(e => e.percentage),
                        backgroundColor: ['#1e40af', '#ea580c', '#3b82f6', '#f97316'],
                        borderWidth: 0,
                        hoverOffset: 20
                      }]
                    }}
                    options={doughnutOptions}
                  />
                </div>
              </article>
            </div>
          </div>
        )}

        {/* TARIFFS TAB */}
        {activeTab === 'tariffs' && (
          <div className="space-y-12 animate-fade-in">
            <article className="bg-white dark:bg-slate-900 border border-border rounded-[2.5rem] p-6 sm:p-10 shadow-xl">
              <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 sm:mb-12">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-secondary/10 rounded-2xl text-secondary">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Sector Tariff Elimination</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <div className="w-3 h-3 bg-secondary rounded-full" /> Current
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <div className="w-3 h-3 bg-primary rounded-full" /> Post-FTA
                  </div>
                </div>
              </header>
              <div className="h-[300px] sm:h-[450px]">
                <Bar
                  data={{
                    labels: sectorTariffs.map(s => s.name),
                    datasets: [
                      { label: 'Current (%)', data: sectorTariffs.map(s => s.before), backgroundColor: '#ea580c', borderRadius: 12, barThickness: 24 },
                      { label: 'Post-FTA (%)', data: sectorTariffs.map(s => s.after), backgroundColor: '#2563eb', borderRadius: 12, barThickness: 24 }
                    ]
                  }}
                  options={barOptions}
                />
              </div>
            </article>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  percentage: tariffEliminationData.immediate.percentage,
                  label: 'Immediate Zero Duty',
                  desc: tariffEliminationData.immediate.value,
                  color: 'primary',
                  icon: '⚡',
                  tags: tariffEliminationData.immediate.sectors.map(s => `#${s}`).join('')
                },
                {
                  percentage: tariffEliminationData.phased3_5years.percentage,
                  label: 'Phased over 3-5 Years',
                  desc: tariffEliminationData.phased3_5years.value,
                  color: 'secondary',
                  icon: '⏳',
                  tags: tariffEliminationData.phased3_5years.sectors.map(s => `#${s}`).join('')
                },
                {
                  percentage: tariffEliminationData.preferential.percentage,
                  label: 'Preferential Access',
                  desc: tariffEliminationData.preferential.value,
                  color: 'slate-900',
                  icon: '🎯',
                  tags: tariffEliminationData.preferential.sectors.map(s => `#${s}`).join('')
                }
              ].map((item, i) => (
                <article key={i} className={`bg-white dark:bg-slate-900 border border-border rounded-[2rem] p-6 sm:p-8 shadow-lg hover:-translate-y-2 transition-all duration-300 flex flex-col h-full`}>
                  <div className="text-4xl mb-6">{item.icon}</div>
                  <div className={`text-5xl font-bold text-${item.color === 'slate-900' ? 'slate-900 dark:text-white' : item.color} mb-2 tracking-tighter`}>{item.percentage}%</div>
                  <div className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">{item.label}</div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{item.desc}</div>
                  <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-primary dark:text-primary/80 leading-relaxed break-words">
                    {item.tags}
                  </div>
                </article>
              ))}
            </div>

            <section className="bg-slate-900 rounded-[2.5rem] p-6 sm:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
              <h3 className="text-2xl font-bold mb-10 tracking-tight flex items-center gap-3">
                <Rocket className="text-secondary w-6 h-6" /> Massive Market Opportunity 2030
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12">
                {[
                  { val: '7.3% GDP', label: 'Projected Growth' },
                  { val: '$7.3 T', label: 'Economy by 2030' },
                  { val: '2x FDI', label: 'Stock Surge' },
                  { val: '+60%', label: 'Trade Growth' }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-4xl font-bold text-secondary mb-2">{stat.val}</div>
                    <div className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* SECTORS TAB */}
        {activeTab === 'sectors' && (
          <div className="space-y-12 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sectorTariffs.map((sector, idx) => (
                <article key={idx} className="bg-white dark:bg-slate-900 border border-border rounded-3xl p-6 sm:p-8 shadow-xl hover:border-primary/30 transition-all group">
                  <header className="flex justify-between items-start mb-6">
                    <div className="text-4xl filter drop-shadow-sm group-hover:scale-110 transition-transform duration-500">
                      {sector.name === "Processed food" && "🍱"}
                      {sector.name === "Motor vehicles" && "🚗"}
                      {sector.name === "Machinery" && "⚙️"}
                      {sector.name === "Wines" && "🍷"}
                      {sector.name === "Olive Oil" && "🫒"}
                      {sector.name === "Plastics & Rubber" && "🧪"}
                      {sector.name === "Pharmaceuticals" && "💊"}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-secondary tracking-tighter">
                        {sector.before}% → {sector.after}%
                      </div>
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Tariff Reduction</div>
                    </div>
                  </header>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">{sector.name}</h4>
                  <div className="text-sm text-slate-500 font-medium mb-6">Market Potential: <span className="text-primary">{sector.euMarketSize}</span></div>
                  <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest bg-primary/5 px-3 py-1.5 rounded-lg w-fit">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Zero-Duty Target
                  </div>
                </article>
              ))}
            </div>

            <article className="bg-slate-900 rounded-[2.5rem] p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none" />
              <h3 className="text-2xl font-bold mb-10 tracking-tight flex items-center gap-3">
                <TrendingUp className="text-secondary w-6 h-6" /> Projected Export Growth by 2030
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                {[
                  { label: "Processed Food", val: "+45%", color: "text-secondary" },
                  { label: "Auto Parts", val: "+60%", color: "text-primary" },
                  { label: "Machinery", val: "+50%", color: "text-secondary" },
                  { label: "Pharma", val: "+40%", color: "text-primary" }
                ].map((stat, i) => (
                  <div key={i} className="text-center md:text-left">
                    <div className={`text-4xl font-bold ${stat.color} mb-1 tracking-tighter`}>{stat.val}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        )}

        {/* STRATEGY TAB */}
        {activeTab === 'strategy' && (
          <div className="space-y-12 animate-fade-in">
            <article className="bg-white dark:bg-slate-900 border border-border rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12 shadow-2xl">
              <header className="mb-12">
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-4 text-center">EU-India Strategic Agenda 2030</h3>
                <p className="text-slate-500 text-center max-w-2xl mx-auto font-medium">The comprehensive roadmap for deepening ties across five critical pillars of cooperation.</p>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {strategicPillars.map((pillar, idx) => (
                  <div key={idx} className="group p-6 sm:p-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-border hover:border-primary/50 transition-all text-center">
                    <div className={`w-14 h-14 mx-auto mb-6 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3 ${pillar.color === 'orange' ? 'bg-secondary text-white' : 'bg-primary text-white'
                      }`}>
                      {pillar.icon}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-tight leading-tight">{pillar.name}</div>
                  </div>
                ))}
              </div>
            </article>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                { val: "90%", label: "Positive Impact", desc: "EU businesses projecting success post-FTA", color: "from-blue-600 to-blue-800" },
                { val: "78%", label: "Job Creation", desc: "Companies planning significant hiring surge", color: "from-orange-500 to-orange-700" },
                { val: "75%", label: "Investment", desc: "Increase in capital allocation after deal", color: "from-blue-500 to-blue-700" }
              ].map((card, i) => (
                <article key={i} className={`bg-gradient-to-br ${card.color} rounded-[2rem] p-6 sm:p-8 text-white shadow-xl hover:-translate-y-2 transition-all duration-500`}>
                  <div className="text-5xl font-bold mb-4 tracking-tighter">{card.val}</div>
                  <div className="text-lg font-bold mb-2">{card.label}</div>
                  <p className="text-white/70 text-sm font-medium leading-relaxed">{card.desc}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Deep-Dive Interactive Insights Modal Overlay */}
      {selectedMetric && (
        <div
          onClick={() => setSelectedMetric(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
        >
          {/* Modal Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl md:rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl p-5 sm:p-8 flex flex-col justify-between max-h-[90vh] md:max-h-[85vh] animate-scale-up"
          >
            {/* Subtle Blue-Orange Aura Backdrops */}
            <div className="absolute inset-0 bg-aura-soft opacity-[0.15] dark:opacity-[0.08] pointer-events-none" />
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button Capsule */}
            <button
              onClick={() => setSelectedMetric(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-slate-100 hover:bg-secondary hover:text-white dark:bg-slate-800 dark:hover:bg-secondary text-slate-500 dark:text-slate-400 transition-all shadow-sm z-[50]"
              aria-label="Close details"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="space-y-5 overflow-y-auto pr-1 flex-1 relative z-10">
              {/* Header category badge */}
              <div className="flex items-center gap-2">
                <span className="p-2 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-lg text-primary dark:text-accent">
                  {selectedMetric.icon}
                </span>
                <span className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">
                  {metricDetails[selectedMetric.id]?.category}
                </span>
              </div>

              {/* Stat callout */}
              <div className="space-y-1">
                <div className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500 tracking-tight">
                  {selectedMetric.value}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                  {selectedMetric.label}
                </h3>
              </div>

              {/* Explanatory summary */}
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {metricDetails[selectedMetric.id]?.description}
              </p>

              {/* Dynamic visual statistics panel */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/80">
                <h4 className="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest mb-3">
                  Supporting Projections & Metrics
                </h4>

                {selectedMetric.id === 1 && (
                  <div className="space-y-2.5">
                    {investmentPlans.map((plan, i) => (
                      <div key={i} className="space-y-0.5">
                        <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                          <span>{plan.range} <span className="text-[9px] font-normal text-slate-400">({plan.description})</span></span>
                          <span className="text-primary font-black">{plan.percentage}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full ${plan.color} rounded-full`} style={{ width: `${plan.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {selectedMetric.id === 2 && (
                  <div className="space-y-2.5">
                    {employmentImpact.map((plan, i) => (
                      <div key={i} className="space-y-0.5">
                        <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                          <span>{plan.range}</span>
                          <span className="text-secondary font-black">{plan.percentage}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full ${plan.color} rounded-full`} style={{ width: `${plan.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {selectedMetric.id === 3 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                      <span>Strategic High-Volume Hiring</span>
                      <span className="text-primary font-black">21% of MNCs</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full" style={{ width: '21%' }} />
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold leading-normal pt-1">
                      This represents massive local capacity development, engineering recruitment, and localized business process operations scaling in major metros.
                    </p>
                  </div>
                )}

                {selectedMetric.id === 4 && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
                        <div className="text-[9px] font-black text-slate-400 uppercase">2014</div>
                        <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">€70 Billion</div>
                      </div>
                      <div className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
                        <div className="text-[9px] font-black text-slate-400 uppercase">2020</div>
                        <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">€108 Billion</div>
                      </div>
                      <div className="p-2.5 bg-white dark:bg-slate-900 border border-secondary dark:border-secondary/80 rounded-xl bg-secondary/5 shadow-sm">
                        <div className="text-[9px] font-black text-secondary uppercase">2026</div>
                        <div className="text-sm font-black text-secondary">€140 Billion</div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedMetric.id === 5 && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-0.5">
                        <div className="text-[9px] text-slate-400 uppercase font-black">Direct Employment</div>
                        <div className="text-sm font-black text-slate-800 dark:text-white">1.5 Million+ Jobs</div>
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-[9px] text-slate-400 uppercase font-black">Indirect Employment</div>
                        <div className="text-sm font-black text-slate-800 dark:text-white">5.0 Million+ Jobs</div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedMetric.id === 6 && (
                  <div className="space-y-2.5">
                    {[
                      { area: 'Green Transition & Power Grids', share: 45, color: 'bg-emerald-500' },
                      { area: 'Metropolitan Metro Networks', share: 30, color: 'bg-blue-600' },
                      { area: 'Digital Systems & Connectivity', share: 25, color: 'bg-orange-500' }
                    ].map((item, i) => (
                      <div key={i} className="space-y-0.5">
                        <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                          <span>{item.area}</span>
                          <span className="font-black text-slate-800 dark:text-white">{item.share}%</span>
                        </div>
                        <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.share}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 relative z-10">
              <a
                href="https://febi.co.in/assets/febi-image/Febi_Business_Sentiments_Survey_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-aura-gradient text-white py-3 rounded-xl font-bold uppercase tracking-widest text-[11px] hover:shadow-[0_10px_25px_rgba(29,78,216,0.25)] transition-all shadow-md text-center inline-flex items-center justify-center gap-2 active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                Download Sentiment Survey
              </a>
              <button
                onClick={() => setSelectedMetric(null)}
                className="flex-1 sm:flex-none border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 py-3 px-6 rounded-xl font-bold uppercase tracking-widest text-xs transition-all"
              >
                Close Insights
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}