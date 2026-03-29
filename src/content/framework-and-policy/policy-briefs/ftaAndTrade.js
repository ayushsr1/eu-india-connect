// content/insights/fta-trade.js (Main content file)
export const ftaTrade = {
  kicker: "FTA & Trade // Implementation Briefs",
  title: "Trade Execution",
  description: "Bridging the gap between signed FTAs and actual business utilization, while navigating carbon border compliance for Indian exporters.",
  
  segments: [
    {
      id: "01",
      title: "FTA Utilization Gap",
      tag: "25%",
      summary: "Indian exporters utilize only ~25% of available FTA preferences vs 70-80% in developed economies, missing billions in tariff savings[web:6][web:1].",
      stats: [
        { val: "25%", label: "Utilization Rate", sub: "India vs 70-80% Global [web:6]" },
        { val: "€4 Bn", label: "Annual Savings", sub: "EU Companies Potential [web:15]" }
      ],
      bullets: [
        "Weak institutional monitoring & grievance mechanisms [web:1]",
        "Low awareness of Rules of Origin (RoO) certification [web:6]",
        "Complex documentation & verification processes [web:1]"
      ]
    },
    {
      id: "02",
      title: "Post-Signing Reality",
      tag: "Business",
      summary: "Even after 2026 EU-India FTA signing, structural barriers persist: MSME capacity gaps, sector-specific mismatches, and delayed corrective actions[web:5][web:11].",
      stats: [
        { val: "Jan 27", label: "FTA Signed", sub: "2026 Modi Announcement [web:5]" },
        { val: "90%", label: "Tariff Elimination", sub: "EU Commitment on Entry [web:15]" }
      ],
      bullets: [
        "India-South Korea CEPA: Steel imports surged without export gains [web:1]",
        "Textiles faced 9-12% duties vs Bangladesh zero-duty access [web:11]",
        "Limited timely renegotiations for problematic sectors [web:1]"
      ]
    },
    {
      id: "03",
      title: "CBAM Exporter Impact",
      tag: "Carbon",
      summary: "From Jan 2026, Indian steel/aluminium faces 15-22% price cuts to absorb CBAM carbon costs, hitting MSMEs hardest with compliance burdens[web:12][web:16].",
      stats: [
        { val: "15-22%", label: "Price Impact", sub: "Steel/Aluminium Exports [web:12]" },
        { val: "Jan 1", label: "CBAM Full Effect", sub: "2026 Mandatory [web:12]" }
      ],
      bullets: [
        "High verification & data collection costs for MSMEs [web:12]",
        "Blast furnace processes lose competitiveness [web:16]",
        "EU importers factor embedded carbon in pricing [web:16]"
      ]
    },
    {
      id: "04",
      title: "CCTS Alignment Path",
      tag: "Compliance",
      summary: "India's CCTS seeks EU recognition for carbon price deductions, transitioning from intensity-based to absolute tonne-for-tonne accounting[web:4][web:13].",
      stats: [
        { val: "Mid-2026", label: "CCTS Launch", sub: "Compliance Cap System [web:17]" },
        { val: "€60-80", label: "EU Benchmark", sub: "Per Tonne Carbon Price [web:4]" }
      ],
      bullets: [
        "Technical assistance needed for MRV & registry design [web:4]",
        "Sectoral pilots: Steel, cement, aluminium first [web:4]",
        "Phased linkage builds trust before full recognition [web:4]"
      ]
    },
    {
      id: "05",
      title: "Strategic Fixes",
      tag: "Action",
      summary: "Data-driven carbon tax + CCTS implementation, exporter capacity building, and EU technical support corridors to operationalize alignment[web:9][web:17].",
      stats: [
        { val: "$152 Bn", label: "EU FDI Stock", sub: "India 2024 [web:11]" },
        { val: "2 Bn", label: "Consumers", sub: "Combined Market Reach [web:5]" }
      ],
      bullets: [
        "RoO digitalization & exporter training programs [web:6]",
        "Sector-specific FTA review mechanisms [web:1]",
        "CBAM-CCTS pilot corridors with transition finance [web:4]"
      ]
    }
  ]
};
