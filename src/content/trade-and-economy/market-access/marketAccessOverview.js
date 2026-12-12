export const statusConfig = {
  implemented: {
    label: "Implemented",
    color: "emerald",
  },
  active: {
    label: "Active",
    color: "sky",
  },
  negotiating: {
    label: "Negotiating",
    color: "amber",
  },
  proposed: {
    label: "Proposed",
    color: "gray",
  },
};

export const marketAccessData = {
  headline: {
    title: "EU–India Market Access Transformation",
    subtitle:
      "The EU–India partnership is entering a new phase of economic integration driven by trade agreements, investment flows, and strategic cooperation across technology, supply chains and green industries.",
  },

  stats: [
    {
      value: 120,
      prefix: "€",
      suffix: "B",
      label: "Bilateral Trade",
      change: "Goods & services (approx. $136B USD)",
    },
    {
      value: 6000,
      prefix: "",
      suffix: "+",
      label: "EU companies in India",
      change: "Direct investment presence",
    },
    {
      value: 140,
      prefix: "€",
      suffix: "B",
      label: "EU FDI stock",
      change: "Among India's largest investors",
    },
    {
      value: 25,
      prefix: "",
      suffix: "%",
      label: "Share of global GDP & population",
      change: "Combined EU–India weight",
    },
  ],

  cards: [
    {
      id: "fta",
      title: "EU–India Free Trade Agreement",
      status: "negotiating",

      summary:
        "The EU–India FTA aims to significantly reduce tariffs and non-tariff barriers while strengthening regulatory transparency and supply chain integration.",

      metrics: [
        { value: "€120B", label: "Goods trade" },
        { value: "€60B", label: "Services trade" },
        { value: "90%", label: "EU firms expecting positive impact" },
      ],

      details:
        "The proposed FTA is expected to be one of the largest trade agreements globally, unlocking new trade flows while improving market access for manufacturing, technology, and services sectors.",

      highlights: [
        "Reduced tariffs across key industrial sectors",
        "Improved investment protection frameworks",
        "Enhanced regulatory transparency and market access",
      ],
    },

    {
      id: "investment",
      title: "Investment & Industrial Integration",
      status: "active",

      summary:
        "European investment continues to expand across manufacturing, clean energy, digital technologies, and advanced industrial sectors in India.",

      metrics: [
        { value: "€132.8B", label: "EU FDI stock (2024)" },
        { value: "3.7M", label: "Direct jobs supported" },
        { value: "35%", label: "Companies planning major investments" },
      ],

      details:
        "European firms are expanding production and research capabilities in India, increasingly integrating local manufacturing and supply chains into global production networks.",

      highlights: [
        "Growth of Global Capability Centres (GCCs)",
        "Expansion of advanced manufacturing capacity",
        "Increasing EU participation in India's digital ecosystem",
      ],
    },

    {
      id: "supplychains",
      title: "Resilient Supply Chains",
      status: "active",

      summary:
        "EU and India are deepening cooperation to strengthen strategic supply chains in semiconductors, pharmaceuticals, green technology, and advanced manufacturing.",

      metrics: [
        { value: "42%", label: "EU firms investing in AI & digital" },
        { value: "51%", label: "Investment in sustainability sectors" },
        { value: "45%", label: "R&D expansion plans" },
      ],

      details:
        "Supply chain resilience has become a central pillar of EU–India cooperation, particularly in emerging technologies and strategic industries.",

      highlights: [
        "Semiconductor cooperation initiatives",
        "Early-warning systems for pharmaceutical supply chains",
        "Joint investment in green industrial technologies",
      ],
    },

    {
      id: "green",
      title: "Green & Clean Energy Cooperation",
      status: "proposed",

      summary:
        "EU–India cooperation on climate and energy transition aims to accelerate renewable energy deployment, hydrogen development, and industrial decarbonisation.",

      metrics: [
        { value: "€15B+", label: "Global Gateway investments" },
        { value: "2070", label: "India net-zero target" },
        { value: "2050", label: "EU net-zero target" },
      ],

      details:
        "Joint initiatives focus on green hydrogen, renewable energy systems, sustainable aviation fuels, and climate-resilient infrastructure development.",

      highlights: [
        "EU–India Clean Energy Partnership",
        "Green hydrogen collaboration platform",
        "Joint research in sustainable industrial technologies",
      ],
    },
  ],

  timeline: [
    {
      year: "2004",
      event: "Strategic Partnership",
      desc: "EU–India strategic partnership established",
    },
    {
      year: "2023",
      event: "Trade & Tech Council",
      desc: "Launch of TTC cooperation framework",
    },
    {
      year: "2025",
      event: "Strategic Agenda",
      desc: "New EU–India cooperation roadmap",
    },
    {
      year: "2026",
      event: "FTA milestone",
      desc: "FTA negotiations nearing completion",
    },
  ],

  source: "EU–India Strategic Agenda · FEBI Business Sentiment Survey 2026",
};