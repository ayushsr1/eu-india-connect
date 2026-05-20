"use client";

import { useState, useEffect, useRef } from "react";
import { marketAccessData, statusConfig } from "../../../../content/trade-and-economy/market-access/marketAccessOverview";
import { ChevronRight, CheckCircle2, Zap, Clock, ArrowUpRight, TrendingUp } from "lucide-react";

// Status icon mapping
const statusIcons = {
  implemented: CheckCircle2,
  active: Zap,
  negotiating: Clock,
  proposed: Clock,
};

// Animated counter hook
function useAnimatedCounter(end, duration = 1500) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(end * easeOut * 10) / 10);

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [end, duration]);

  return count;
}

// Stat counter component
function StatCounter({ value, suffix, prefix }) {
  const count = useAnimatedCounter(value);

  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// Expandable card component
function ExpandableCard({ card, isExpanded, onToggle }) {
  const status = statusConfig[card.status];
  const StatusIcon = statusIcons[card.status];

  const colorMap = {
    emerald: "bg-green-50 text-green-700 border-green-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    sky: "bg-sky-50 text-sky-800 border-sky-100",
    gray: "bg-gray-50 text-gray-700 border-gray-100",
  };

  const accentColors = {
    emerald: "bg-green-500",
    amber: "bg-amber-500",
    sky: "bg-orange-500",
    gray: "bg-gray-500",
  };

  return (
    <div
      onClick={onToggle}
      className={`relative overflow-hidden rounded-xl border cursor-pointer transition-all duration-300 bg-white
        ${
          isExpanded
            ? "border-orange-200 shadow-lg shadow-orange-100/50"
            : "border-gray-100 hover:border-orange-200 hover:shadow-md"
        }`}
    >
      {/* Status accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${accentColors[status.color]}`} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className={`font-semibold text-base mb-1 transition-colors ${
              isExpanded ? "text-orange-600" : "text-gray-900"
            }`}>
              {card.title}
            </h3>

            <div
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full border ${
                colorMap[status.color]
              }`}
            >
              <StatusIcon className="w-3 h-3" />
              {status.label}
            </div>
          </div>

          <ChevronRight
            className={`w-5 h-5 text-gray-400 transition-all duration-300 ${
              isExpanded ? "rotate-90 text-orange-500" : ""
            }`}
          />
        </div>

        {/* Summary */}
        <p className="text-sm text-gray-500">
          {card.summary}
        </p>

        {/* Expanded content */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isExpanded ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {card.metrics.map((m, i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-gray-50 hover:bg-orange-50 transition-colors"
              >
                <div className="font-bold text-blue-700">
                  {m.value}
                </div>
                <div className="text-xs text-gray-500">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Details */}
          <p className="text-sm text-gray-600 mb-4">
            {card.details}
          </p>

          {/* Highlights */}
          <ul className="space-y-1.5">
            {card.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <ArrowUpRight className="w-4 h-4 text-orange-400 shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function MarketAccess() {
  const { stats, headline, cards, timeline, source } = marketAccessData;
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 bg-white">
      
      {/* Header with Orange Accent */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          Trade Intelligence Hub
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          {headline.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {headline.subtitle}
        </p>
        <div className="mt-6 inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
          <Zap className="w-4 h-4 text-orange-500" />
          Strategic Context: Benchmarked against recent EFTA & UK-India FTA frameworks
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
        {stats.map((s, i) => (
          <div
            key={i}
            className="p-5 bg-gray-50 rounded-xl text-center hover:bg-orange-50 hover:border-orange-200 transition-all duration-300 border border-transparent hover:border cursor-pointer group"
          >
            <div className="text-2xl md:text-3xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors mb-1">
              <StatCounter value={s.value} suffix={s.suffix} prefix={s.prefix} />
            </div>
            <div className="text-xs text-gray-500 font-medium">
              {s.label}
            </div>
            <div className="text-[10px] text-gray-400 mt-1">
              {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 gap-5 mb-12">
        {cards.map((card) => (
          <ExpandableCard
            key={card.id}
            card={card}
            isExpanded={expandedId === card.id}
            onToggle={() =>
              setExpandedId(expandedId === card.id ? null : card.id)
            }
          />
        ))}
      </div>

      {/* Timeline Section */}
      <div className="bg-gray-50 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-orange-500" />
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Implementation Timeline
          </span>
        </div>
        <div className="flex flex-wrap justify-between gap-4">
          {timeline.map((item, i) => (
            <div key={i} className="flex-1 min-w-[100px] text-center">
              <div className="text-sm font-semibold text-blue-700">{item.year}</div>
              <div className="text-xs text-gray-500 mt-1">{item.event}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{item.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 opacity-70 group-hover:opacity-100 transition" />
          <span className="text-xs text-gray-500">Source: {source}</span>
        </div>

        <a
          href="#"
          className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors"
        >
          Explore full market report
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </section>
  );
}