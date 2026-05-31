// EU-India Bilateral Strategic Knowledge Database for Offline Cognitive Visualizer
// Covers five primary pillars: Trade, Talent/Mobility, Startups/VC, Green Transition, and Digital Regulations.

export const KNOWLEDGE_INDEX = [
  {
    id: "trade",
    title: "Bilateral Trade & Market Access",
    subtitle: "EU-India Strategic Commerce Dashboard",
    keywords: ["trade", "tariff", "export", "import", "cbam", "bilateral", "fta", "market", "commerce", "economy", "goods", "services"],
    summary: "Bilateral trade in goods and services between the EU and India has witnessed robust growth, exceeding €120 Billion annually. Key strategic developments include ongoing negotiations for a comprehensive Free Trade Agreement (FTA) and adaptation protocols for the EU's Carbon Border Adjustment Mechanism (CBAM).",
    alignment: {
      fit: 94,
      regulatory: 68,
      feasibility: 85
    },
    swot: {
      strengths: [
        "Complementary economies (EU high-tech goods & India's scalable services and manufacturing).",
        "Strong political momentum with high-level bilateral Trade & Technology Council engagement.",
        "Diversified supply chains away from single-source reliance."
      ],
      weaknesses: [
        "High tariff barriers on selective goods (e.g., automotive, wines, spirits).",
        "Varying standards compliance thresholds and bureaucratic operational procedures.",
        "Absence of an operational bilateral investment protection agreement."
      ],
      opportunities: [
        "Signing the pending comprehensive Free Trade Agreement (FTA) by 2026.",
        "Joint integration in clean supply chains and green procurement.",
        "Developing unified standard recognition for manufacturing items."
      ],
      threats: [
        "Carbon Border Adjustment Mechanism (CBAM) imposing transitional costs on Indian steel and aluminum exports.",
        "Global protectionist policy shifts delaying free-trade concessions.",
        "Unfavorable supply-chain shocks in global transit routes."
      ]
    },
    timeline: [
      { step: "Phase 1: FTA Concessions", label: "Tariff Moderation", detail: "Active bilateral rounds targeting 80% tariff line liberalization." },
      { step: "Phase 2: CBAM Transition", label: "Carbon Accountability", detail: "Setting up joint data-sharing frameworks for carbon emissions compliance." },
      { step: "Phase 3: Digital Customs", label: "Frictionless Customs", detail: "Implementing blockchain-backed supply chain customs clearance." }
    ],
    chartType: "bar",
    chartData: {
      labels: ["2021", "2022", "2023", "2024", "2025 (Proj)"],
      datasets: [
        {
          label: "India Exports to EU (€ Billions)",
          data: [42.5, 51.2, 53.8, 59.4, 64.2],
          backgroundColor: "rgba(29, 78, 216, 0.7)", // primary (Blue)
          borderColor: "rgba(29, 78, 216, 1)",
          borderWidth: 1,
        },
        {
          label: "EU Exports to India (€ Billions)",
          data: [37.2, 43.5, 42.1, 46.8, 51.5],
          backgroundColor: "rgba(249, 115, 22, 0.7)", // secondary (Orange)
          borderColor: "rgba(249, 115, 22, 1)",
          borderWidth: 1,
        }
      ]
    },
    recommendations: [
      "Expedite carbon-accounting infrastructure in Indian industrial hubs to comply with CBAM guidelines.",
      "Incorporate special agricultural and pharmaceutical fast-track channels in current trade dialogues.",
      "Launch a dedicated Trade Desk matching SME exporters in Frankfurt and Mumbai."
    ]
  },
  {
    id: "talent",
    title: "Talent Corridor & Professional Mobility",
    subtitle: "EU-India Migration and Mobility Partnership Agenda",
    keywords: ["talent", "mobility", "visa", "schengen", "blue card", "career", "jobs", "education", "student", "university", "exchange", "skills", "migration"],
    summary: "The EU-India Common Agenda on Migration and Mobility (CAMM) facilitates smooth talent corridors for tech workers, researchers, and students. By linking India's surplus skilled workforce with Europe's demographic labor deficits, both regions are building high-value, streamlined visa processes like the EU Blue Card.",
    alignment: {
      fit: 96,
      regulatory: 78,
      feasibility: 88
    },
    swot: {
      strengths: [
        "Vast pool of English-speaking STEM talent in India adapting quickly to European enterprises.",
        "Established bilateral mobility partnerships with key member states (e.g., Germany, France, Italy).",
        "High success rate of academic exchanges under the Erasmus+ scholarship program."
      ],
      weaknesses: [
        "Complex, long visa processing times and inconsistent residency guidelines across different EU member states.",
        "Non-standardized academic and vocational degree credit recognition protocols.",
        "Linguistic hurdles in non-English speaking European business hubs."
      ],
      opportunities: [
        "Deploying the 'Premium Career Corridor' digital credential verification portal for instant credential auditing.",
        "Mutual recognition agreements (MRAs) in engineering, medicine, and software architectures.",
        "Establishing special fast-track tech visas for early-stage startup founders."
      ],
      threats: [
        "Rising domestic protectionist sentiment in Europe slowing immigration processes.",
        "Brain drain concerns in Indian high-tech nodes without strategic repatriation policies.",
        "Stringent localization laws limiting temporary deployment of contractors."
      ]
    },
    timeline: [
      { step: "Phase 1: Academic Links", label: "Erasmus Expansion", detail: "Doubling STEM research fellowships between IITs and European institutions." },
      { step: "Phase 2: Unified Portal", label: "Credential Hub", detail: "Launching digital blockchain ledger for instantaneous certificate validation." },
      { step: "Phase 3: Fast Track", label: "Global Blue Card", detail: "Implementing 14-day visa processing for certified senior technical professionals." }
    ],
    chartType: "line",
    chartData: {
      labels: ["2021", "2022", "2023", "2024", "2025 (Proj)"],
      datasets: [
        {
          label: "STEM Visas Issued (Thousands)",
          data: [45, 62, 78, 95, 120],
          backgroundColor: "rgba(29, 78, 216, 0.2)",
          borderColor: "rgba(29, 78, 216, 1)",
          fill: true,
          tension: 0.4
        },
        {
          label: "Erasmus Students / Researchers Exchange",
          data: [8.5, 11.2, 14.8, 18.2, 23.0],
          backgroundColor: "rgba(249, 115, 22, 0.2)",
          borderColor: "rgba(249, 115, 22, 1)",
          fill: true,
          tension: 0.4
        }
      ]
    },
    recommendations: [
      "Establish language integration bootcamps across Indian tech colleges prior to European placement.",
      "Push for standardized skills equivalence matrix for major software and data engineering roles.",
      "Develop a dual-residency corridor matching collaborative academic labs."
    ]
  },
  {
    id: "startups",
    title: "Startup Inception & Venture Capital Flows",
    subtitle: "Bilateral Co-Investment & Innovation Sandbox Corridor",
    keywords: ["startup", "venture", "investment", "funding", "incubator", "accelerator", "capital", "fdi", "investor", "founders", "unicorn", "co-investment"],
    summary: "Linking the world's 3rd largest startup ecosystem (India) with Europe's sophisticated venture capital networks. Strategic initiatives focus on establishing co-investment sandboxes, bridging early-stage accelerators, and creating soft-landing setups for bilateral market entry.",
    alignment: {
      fit: 91,
      regulatory: 72,
      feasibility: 82
    },
    swot: {
      strengths: [
        "Unprecedented tech-scalability metrics in India with high volumes of mobile internet penetration.",
        "Significant dry powder in European sovereign funds looking for high-growth emerging tech assets.",
        "Shared startup innovation priorities in DeepTech, CleanTech, and SaaS."
      ],
      weaknesses: [
        "Capital control policies and complex foreign direct investment (FDI) reporting structures.",
        "Early-stage regulatory friction preventing frictionless dual-incorporation (e.g. Delaware, Singapore, Dublin).",
        "Limited secondary market exit options for European investors in Indian SME exchanges."
      ],
      opportunities: [
        "Launching an 'EU-India Venture Bridge' matching sovereign capital pools with vetted Series-A startups.",
        "Establishing reciprocal 'Soft Landing Hubs' in Paris, Munich, Bangalore, and Delhi.",
        "Joint accelerator programs in highly regulated sectors (MedTech, AgriTech, FinTech)."
      ],
      threats: [
        "Macroeconomic tightening reducing global venture liquidity.",
        "Tax litigation barriers (e.g., controversial Angel Tax interpretations in past frameworks).",
        "Talent acquisition costs rising in tier-1 Indian metros, reducing cost benefits."
      ]
    },
    timeline: [
      { step: "Phase 1: Fund Bridging", label: "VC Network Launch", detail: "Connecting 50 prominent EU venture houses with Indian angel syndicates." },
      { step: "Phase 2: Soft Landing", label: "Incubator Hubs", detail: "Providing complimentary office space and compliance consulting for bilateral founders." },
      { step: "Phase 3: Co-Investment", label: "Sovereign Sandbox", detail: "Pooling €200M matching fund targeting climate-resilient engineering startups." }
    ],
    chartType: "bar",
    chartData: {
      labels: ["2021", "2022", "2023", "2024", "2025 (Proj)"],
      datasets: [
        {
          label: "EU Venture Investment in India ($ Millions)",
          data: [850, 1200, 1100, 1650, 2100],
          backgroundColor: "rgba(249, 115, 22, 0.8)",
          borderColor: "rgba(249, 115, 22, 1)",
          borderWidth: 1
        },
        {
          label: "Indian VC Outflow into EU Startups ($ Millions)",
          data: [150, 280, 310, 480, 620],
          backgroundColor: "rgba(29, 78, 216, 0.8)",
          borderColor: "rgba(29, 78, 216, 1)",
          borderWidth: 1
        }
      ]
    },
    recommendations: [
      "Promote corporate venturing partnerships between European industrial conglomerates and Indian DeepTech incubators.",
      "Advocate for a simplified dual-company registry to streamline cross-border compliance.",
      "Host bi-annual Pitch Showcases revolving around climate technologies in Stockholm and Bangalore."
    ]
  },
  {
    id: "green",
    title: "Green Transition & Clean Energy Coalition",
    subtitle: "Global Solar Alliance & Renewable Tech Collaboration Strategy",
    keywords: ["green", "hydrogen", "solar", "energy", "clean", "renewable", "carbon", "climate", "sustainability", "wind", "electric", "battery", "ev"],
    summary: "The EU and India have a comprehensive Common Agenda on Clean Energy and Climate (CACEC). Initiatives span active technology transfers in offshore wind energy, smart grid architectures, green hydrogen production standards, and funding clean tech deployments under the International Solar Alliance.",
    alignment: {
      fit: 95,
      regulatory: 80,
      feasibility: 83
    },
    swot: {
      strengths: [
        "Strong political consensus on climate commitments under Paris Agreement targets.",
        "Europe's world-leading technology in offshore wind, hydrogen fuel cells, and grid control systems.",
        "India's massive scale of solar deployment, driving manufacturing costs down globally."
      ],
      weaknesses: [
        "Significant initial capital costs for deploying capital-intensive renewable infrastructures.",
        "Grid integration issues due to outdated distribution infrastructure in Indian provincial zones.",
        "Technological protectionism concerning patented battery storage intellectual properties."
      ],
      opportunities: [
        "Establishing an EU-India Green Hydrogen Corridor, aligning purity and certificate standards.",
        "Co-development of solid-state battery cells for heavy-duty electric commercial vehicles.",
        "Attracting European green bond investments into Indian sovereign renewable infrastructure."
      ],
      threats: [
        "Financing hurdles in emerging economies due to fluctuating currency risk parameters.",
        "Supply chain disruptions in core rare-earth minerals required for turbine magnets and battery cells.",
        "Phasing-down coal reliance occurring slower than forecasted due to skyrocketing baseline power demands."
      ]
    },
    timeline: [
      { step: "Phase 1: Solar Sharing", label: "ISA Funding", detail: "Deploying EU-backed sovereign funds to solarize rural Indian agrarian sectors." },
      { step: "Phase 2: Hydrogen Pact", label: "Hydrogen Alignment", detail: "Standardizing green hydrogen carbon intensity thresholds for global trade." },
      { step: "Phase 3: Battery Tech", label: "Storage Co-Dev", detail: "Building joint gigafactories for sodium-ion energy storage systems." }
    ],
    chartType: "line",
    chartData: {
      labels: ["2021", "2022", "2023", "2024", "2025 (Proj)"],
      datasets: [
        {
          label: "Co-funded Renewable Capacity (Gigawatts)",
          data: [4.2, 5.8, 8.5, 12.0, 16.5],
          backgroundColor: "rgba(29, 78, 216, 0.2)",
          borderColor: "rgba(29, 78, 216, 1)",
          fill: true,
          tension: 0.3
        },
        {
          label: "Green Technology Licensing Deals",
          data: [12, 19, 27, 42, 60],
          backgroundColor: "rgba(249, 115, 22, 0.2)",
          borderColor: "rgba(249, 115, 22, 1)",
          fill: true,
          tension: 0.3
        }
      ]
    },
    recommendations: [
      "Incorporate green energy projects as a key pillar in upcoming sovereign credit guarantee negotiations.",
      "Establish a joint institute for energy systems research located in Chennai, co-staffed by European researchers.",
      "Promote micro-grid technologies tailored to extreme weather and geographical rural zones."
    ]
  },
  {
    id: "digital",
    title: "Digital Regulation, AI & Tech Standard Accord",
    subtitle: "EU-India Trade & Technology Council (TTC) Tech Policy Agenda",
    keywords: ["digital", "regulation", "ai", "artificial intelligence", "tech", "data", "gdpr", "dpdp", "privacy", "ttc", "cyber", "semiconductor", "quantum", "standards"],
    summary: "Under the Trade & Technology Council (TTC), the EU and India align their regulatory approaches to secure 5G/6G systems, govern artificial intelligence ethically, support semiconductor supply chain resilience, and map data privacy protocols between Europe's GDPR and India's Digital Personal Data Privacy (DPDP) Act.",
    alignment: {
      fit: 88,
      regulatory: 62,
      feasibility: 76
    },
    swot: {
      strengths: [
        "Unifying commitment to democratic governance of technology platforms and cybersecurity defense.",
        "Extensive strategic collaboration in hardware research (semiconductors) and high-performance computing (supercomputers).",
        "Mutual desire to build trust-anchored, sovereign cloud and secure identity frameworks."
      ],
      weaknesses: [
        "Varying approaches to data localization laws (EU prioritizes privacy exportability; India balances national sovereignty).",
        "Different speeds in AI legislation: EU enforces strict risk-tiered restrictions; India seeks an innovation-friendly approach.",
        "Under-developed shared frameworks for cyber-threat attribution and joint maritime network protection."
      ],
      opportunities: [
        "Standardizing cybersecurity assessments for IoT and connected vehicle fleets.",
        "Creating an 'EU-India Digital Sandbox' for compliance validation of AI startups.",
        "Deepening semiconductor design alliances linking design labs in Bangalore with manufacturing nodes in Dresden."
      ],
      threats: [
        "Escalating state-backed ransomware attacks on critical power grids and banking hubs.",
        "Fragmented regional technology standards leading to duplicate compliance costs for cross-border software firms.",
        "Critical supply chain choke points in silicon ingot production and advanced lithography tools."
      ]
    },
    timeline: [
      { step: "Phase 1: TTC Launch", label: "Policy Working Groups", detail: "Formulating alignment blueprints for AI ethics and 5G supply security." },
      { step: "Phase 2: Data Bridge", label: "GDPR-DPDP Accord", detail: "Signing equivalence agreements to allow safe data flows without compliance delays." },
      { step: "Phase 3: Quantum Link", label: "Quantum Research Hub", detail: "Pooling supercomputing nodes for quantum cryptography and genomics simulations." }
    ],
    chartType: "bar",
    chartData: {
      labels: ["2021", "2022", "2023", "2024", "2025 (Proj)"],
      datasets: [
        {
          label: "Joint Semiconductor R&D Spending (€ Millions)",
          data: [18, 35, 62, 110, 175],
          backgroundColor: "rgba(29, 78, 216, 0.8)",
          borderColor: "rgba(29, 78, 216, 1)",
          borderWidth: 1
        },
        {
          label: "Cybersecurity Incidents Resolved Collaboratively",
          data: [4, 9, 15, 28, 45],
          backgroundColor: "rgba(249, 115, 22, 0.8)",
          borderColor: "rgba(249, 115, 22, 1)",
          borderWidth: 1
        }
      ]
    },
    recommendations: [
      "Launch a digital verification bridge allowing European companies to verify DPDP consent architecture seamlessly.",
      "Co-invest in secure open-source software dependencies to insulate critical public digital infrastructures.",
      "Establish a joint semiconductor workforce academy bridging Indian chip designers and European fab managers."
    ]
  }
];
