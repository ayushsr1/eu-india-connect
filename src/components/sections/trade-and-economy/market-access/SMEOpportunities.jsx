"use client";
import { smeData } from "../../../../content/trade-and-economy/market-access/smeOpportunities";
import { TrendingUp, Briefcase, Users, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Grid } from "../../../ui/Grid";
import { Card, CardBody } from "../../../ui/Card";

export default function SMEOpportunities() {
  const { headline, stats, opportunities } = smeData;

  const statIcons = [TrendingUp, Briefcase, Users];

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 bg-white">
      
      {/* Header with Orange Accent */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          SME Export Opportunities
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          {headline.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {headline.subtitle}
        </p>
      </div>

      {/* Stats Row */}
      <Grid cols={1} sm={3} gap={5} className="mb-16">
        {stats.map((s, i) => {
          const Icon = statIcons[i];
          return (
            <Card 
              key={i} 
              className="text-center group bg-gray-50 border-transparent hover:border-orange-200 hover:bg-orange-50 transition-all duration-300 cursor-pointer"
            >
              <CardBody className="p-6">
                {Icon && <Icon className="w-6 h-6 text-orange-500 mx-auto mb-3" />}
                <div className="text-3xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors mb-1">
                  {s.value}
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  {s.label}
                </div>
              </CardBody>
            </Card>
          );
        })}
      </Grid>

      {/* Opportunity Cards */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-px bg-orange-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Key Opportunities
          </span>
        </div>
        <Grid cols={1} md={2} gap={4}>
          {opportunities.map((o, i) => (
            <Card 
              key={i} 
              className="group bg-gray-50 border-gray-100 hover:border-orange-200 hover:bg-orange-50/30 transition-all duration-300 cursor-pointer"
            >
              <CardBody className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm group-hover:bg-orange-200 transition-colors shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                    {o.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {o.desc}
                  </p>
                  <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs text-orange-600 font-medium inline-flex items-center gap-1">
                      Learn more <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </div>

      {/* Additional SME Support Note */}
      <Card className="mt-12 bg-gradient-to-r from-gray-50 to-orange-50 border-gray-100">
        <CardBody className="p-5 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-gray-800 mb-1">MSME Support Under FTA</h4>
            <p className="text-xs text-gray-500">
              Simplified rules of origin, self-certification, and dedicated MSME chapters to help small businesses integrate into EU-India value chains.
            </p>
          </div>
        </CardBody>
      </Card>

      {/* Footer */}
      <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
        <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
          Source: FEBI Survey 2026 · FTA MSME Chapter
        </span>
        <a href="#" className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors">
          Explore SME Resources
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

    </section>
  );
}