import React, { useState, useEffect, useRef } from 'react';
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
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  ExternalLink,
  Shield,
  Factory,
  Lightbulb,
  GraduationCap,
  Leaf,
  Rocket
} from 'lucide-react';

export default function TradeDataInsights() {
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const carouselRef = useRef(null);

  // Survey data extracted from FEBI 2026 report
  const keyStats = [
    {
      id: 1,
      value: "€190 Bn",
      label: "EU-India Bilateral Trade",
      change: "+60%",
      changeType: "positive",
      description: "Goods & services combined, up 60% over last decade",
      icon: <Globe2 className="w-6 h-6" />,
      bgGradient: "from-blue-500 to-blue-600",
      source: "FEBI Survey 2026"
    },
    {
      id: 2,
      value: "€140 Bn",
      label: "EU FDI Stock in India",
      change: "+100%",
      changeType: "positive",
      description: "Over 100% surge in FDI over the last decade",
      icon: <Euro className="w-6 h-6" />,
      bgGradient: "from-emerald-500 to-emerald-600",
      source: "FEBI Survey 2026"
    },
    {
      id: 3,
      value: "3.7 Mn",
      label: "Direct Employment",
      change: "Millions more",
      changeType: "positive",
      description: "European companies directly employ 3.7M+ Indians",
      icon: <Users className="w-6 h-6" />,
      bgGradient: "from-purple-500 to-purple-600",
      source: "FEBI Survey 2026"
    },
    {
      id: 4,
      value: "6,000+",
      label: "European Companies",
      change: "Active in India",
      changeType: "neutral",
      description: "Long-term commitment across all sectors",
      icon: <Building2 className="w-6 h-6" />,
      bgGradient: "from-orange-500 to-orange-600",
      source: "FEBI Survey 2026"
    },
    {
      id: 5,
      value: "95%",
      label: "Plan to Expand",
      change: "Next 5 years",
      changeType: "positive",
      description: "Overwhelming confidence in India's growth",
      icon: <TrendingUp className="w-6 h-6" />,
      bgGradient: "from-rose-500 to-rose-600",
      source: "FEBI Survey 2026"
    },
    {
      id: 6,
      value: "35%",
      label: "Will Invest €50M+",
      change: "Each in next 5 years",
      changeType: "positive",
      description: "Significant capital commitments",
      icon: <DollarSign className="w-6 h-6" />,
      bgGradient: "from-cyan-500 to-cyan-600",
      source: "FEBI Survey 2026"
    }
  ];

  // Carousel slides - Deep insights from survey
  const carouselSlides = [
    {
      id: 1,
      title: "Manufacturing at the Core",
      stat: "69%",
      description: "of EU companies plan to expand production/manufacturing in India",
      insight: "India is becoming the manufacturing hub for European supply chains, driven by cost competitiveness (70% cite cost advantage) and supply chain diversification needs.",
      icon: <Factory className="w-8 h-8" />,
      color: "blue",
      detail: "75% see increasing opportunities in manufacturing and supply chain cooperation"
    },
    {
      id: 2,
      title: "Sustainability Leadership",
      stat: "51%",
      description: "prioritize sustainability & green transition as key collaboration area",
      insight: "European companies are undisputed global leaders in sustainability, bringing cutting-edge green technologies to India's energy transition.",
      icon: <Leaf className="w-8 h-8" />,
      color: "green",
      detail: "63% invest CSR funds in environmental sustainability"
    },
    {
      id: 3,
      title: "R&D & Innovation Hub",
      stat: "45%",
      description: "prioritize R&D and talent development for EU-India collaboration",
      insight: "India's deep talent pool (54% cite skilled manpower) is driving a shift from cost-based to capability-driven engagement.",
      icon: <Lightbulb className="w-8 h-8" />,
      color: "amber",
      detail: "54% conduct in-house R&D, 22% plan to initiate R&D operations"
    },
    {
      id: 4,
      title: "Digital & AI Investment",
      stat: "42%",
      description: "plan investments in AI and digital innovation",
      insight: "European companies are betting big on India's digital economy, with 37% expanding Global Capability Centres (GCCs) for high-value functions.",
      icon: <Rocket className="w-8 h-8" />,
      color: "purple",
      detail: "40% have funds earmarked for GCC investments"
    },
    {
      id: 5,
      title: "FTA Confidence",
      stat: "90%",
      description: "expect positive impact from EU-India FTA",
      insight: "The 'mother of all deals' is inspiring unprecedented confidence - 78% expect increased employment, 75% plan to increase investments post-FTA.",
      icon: <Shield className="w-8 h-8" />,
      color: "indigo",
      detail: "Market access, investment conditions, and supply chain integration are top expected gains"
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveCarouselIndex((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, carouselSlides.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setActiveCarouselIndex((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setActiveCarouselIndex((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  const currentSlide = carouselSlides[activeCarouselIndex];

  // Color mapping for carousel
  const colorStyles = {
    blue: "from-blue-50 to-blue-100 border-blue-200",
    green: "from-emerald-50 to-emerald-100 border-emerald-200",
    amber: "from-amber-50 to-amber-100 border-amber-200",
    purple: "from-purple-50 to-purple-100 border-purple-200",
    indigo: "from-indigo-50 to-indigo-100 border-indigo-200"
  };

  const iconColors = {
    blue: "text-blue-600 bg-blue-100",
    green: "text-emerald-600 bg-emerald-100",
    amber: "text-amber-600 bg-amber-100",
    purple: "text-purple-600 bg-purple-100",
    indigo: "text-indigo-600 bg-indigo-100"
  };

  // Investment drivers data
  const investmentDrivers = [
    { label: "Domestic Demand", percentage: 70, color: "bg-blue-600" },
    { label: "Political Stability", percentage: 64, color: "bg-emerald-600" },
    { label: "Ease of Doing Business", percentage: 57, color: "bg-purple-600" },
    { label: "Government Policy", percentage: 56, color: "bg-amber-600" },
    { label: "Skilled Manpower", percentage: 54, color: "bg-rose-600" },
    { label: "Cost Competitiveness", percentage: 70, color: "bg-cyan-600" }
  ];

  // Sectoral presence data
  const sectors = [
    { name: "Machinery & Capital Goods", percentage: 30 },
    { name: "Automotive & Mobility", percentage: 28 },
    { name: "Energy & Renewables", percentage: 28 },
    { name: "Services", percentage: 24 },
    { name: "Electronics & Electrical", percentage: 19 },
    { name: "Aerospace & Defence", percentage: 18 }
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl overflow-hidden">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl text-white">
        <div className="section section-container">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-700/50 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
              <BarChart3 className="w-4 h-4" />
              <span className="text-sm font-medium">FEBI Business Sentiment Survey 2026</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              EU-India Trade & <span className="text-blue-300">Investment Insights</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Data-driven intelligence from 6000+ European companies operating in India
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="inline-flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all">
                <Download className="w-5 h-5" />
                Download Full Report
              </button>
              <button className="inline-flex items-center gap-2 border border-blue-400 px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all">
                <Share2 className="w-5 h-5" />
                Share Insights
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid - 3x2 */}
      <div className="section-container -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {keyStats.map((stat) => (
            <div
              key={stat.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${stat.bgGradient} p-4`}>
                <div className="flex items-center justify-between text-white">
                  <div className="bg-white/20 rounded-xl p-2">{stat.icon}</div>
                  <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">
                    {stat.source}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 mb-2">{stat.label}</div>
                <div className="flex items-center gap-2 mb-3">
                  {stat.changeType === "positive" ? (
                    <span className="inline-flex items-center gap-1 text-green-600 text-sm font-medium">
                      <TrendingUp className="w-3 h-3" /> ↑ {stat.change}
                    </span>
                  ) : stat.changeType === "negative" ? (
                    <span className="inline-flex items-center gap-1 text-red-600 text-sm font-medium">
                      <TrendingDown className="w-3 h-3" /> ↓ {stat.change}
                    </span>
                  ) : (
                    <span className="text-gray-500 text-sm">{stat.change}</span>
                  )}
                </div>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Carousel Section */}
      <div className="section section-container">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Deep Dive into the Survey
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Key findings that define the future of EU-India economic partnership
          </p>
        </div>

        {/* Carousel */}
        <div className="relative" ref={carouselRef}>
          <div className={`bg-gradient-to-r ${colorStyles[currentSlide.color]} rounded-3xl border shadow-xl overflow-hidden`}>
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                {/* Left side - Content */}
                <div className="flex-1">
                  <div className={`inline-flex items-center gap-3 ${iconColors[currentSlide.color]} rounded-2xl p-3 mb-6`}>
                    {currentSlide.icon}
                    <span className="font-semibold text-sm">Key Insight #{activeCarouselIndex + 1}</span>
                  </div>
                  <div className="text-6xl md:text-7xl font-bold text-gray-900 mb-4">
                    {currentSlide.stat}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                    {currentSlide.title}
                  </h3>
                  <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                    {currentSlide.description}
                  </p>
                  <div className="bg-white/60 rounded-xl p-4 mb-6">
                    <p className="text-gray-700 italic">
                      💡 {currentSlide.insight}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="font-medium">🔍 Detail:</span>
                    <span>{currentSlide.detail}</span>
                  </div>
                </div>

                {/* Right side - Visual */}
                <div className="flex-1 flex justify-center">
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-8xl md:text-9xl">{currentSlide.stat === "69%" ? "🏭" : currentSlide.stat === "51%" ? "🌿" : currentSlide.stat === "45%" ? "🔬" : currentSlide.stat === "42%" ? "🤖" : "📜"}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200/50 bg-white/30">
              <div className="flex gap-3">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-all"
                >
                  {isAutoPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex gap-2">
                {carouselSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveCarouselIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all ${activeCarouselIndex === idx ? "w-8 bg-blue-600" : "w-2 bg-gray-400"
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Investment Drivers & Sector Presence - Two Column */}
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Investment Drivers */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-xl">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">What Drives Investment?</h3>
            </div>
            <div className="space-y-5">
              {investmentDrivers.map((driver, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-700">{driver.label}</span>
                    <span className="text-primary font-bold">{driver.percentage}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${driver.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${driver.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-6 pt-4 border-t border-gray-100">
              Source: FEBI Business Sentiment Survey 2026 (n=500+ EU companies)
            </p>
          </div>

          {/* Sectoral Presence */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-100 rounded-xl">
                <PieChart className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Sectoral Presence</h3>
            </div>
            <div className="space-y-4">
              {sectors.map((sector, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-48 text-sm font-medium text-gray-700">{sector.name}</div>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${sector.percentage}%` }}
                    />
                  </div>
                  <div className="w-12 text-right font-bold text-primary">{sector.percentage}%</div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-gray-50 rounded-xl">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Key Takeaway:</span> European companies are deeply embedded across India's economy - from traditional manufacturing to cutting-edge renewable energy and digital technologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FTA Impact Section */}
      <div className="section section-container">
        <div className="bg-gradient-to-r from-indigo-900 to-blue-900 text-white rounded-2xl section">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="ml-7">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-6">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-medium">EU-India Free Trade Agreement</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                The "Mother of All Deals"
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                One of the most consequential trade agreements in the world, covering a combined market of 2 billion people.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 bg-white/10 rounded-2xl">
                  <div className="text-3xl font-bold">90%</div>
                  <div className="text-sm text-indigo-200">expect positive FTA impact</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-2xl">
                  <div className="text-3xl font-bold">78%</div>
                  <div className="text-sm text-indigo-200">expect increased employment</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-2xl">
                  <div className="text-3xl font-bold">75%</div>
                  <div className="text-sm text-indigo-200">will increase investments</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-2xl">
                  <div className="text-3xl font-bold">96.6%</div>
                  <div className="text-sm text-indigo-200">tariff elimination</div>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 bg-white text-indigo-900 px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all">
                Explore FTA Benefits
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
            <div className="relative mr-7">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-3xl blur-2xl opacity-30"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="text-7xl mb-4 text-center">🇪🇺🤝🇮🇳</div>
                <h3 className="text-2xl font-bold text-center mb-4">What Businesses Expect</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-indigo-300 flex-shrink-0 mt-0.5" />
                    <span>Enhanced market access and reduced tariffs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-indigo-300 flex-shrink-0 mt-0.5" />
                    <span>Simplified compliance and regulatory procedures</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-indigo-300 flex-shrink-0 mt-0.5" />
                    <span>Stronger supply chain integration</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-indigo-300 flex-shrink-0 mt-0.5" />
                    <span>Improved investment protection and IPR framework</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="section-container mb-7 text-center">
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Join FEBI's Network
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Be part of the definitive voice of European businesses in India. 6,000+ companies already shaping the future.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl">
              Become a Member →
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all">
              Download Survey Report
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            FEBI Business Sentiment Survey 2026 | Data as of March 2026
          </p>
        </div>
      </div>
    </div>
  );
}