// content/research-innovation/researchInnovation.js

export const riMeta = {
  kicker: "Research & Innovation · EU–India Knowledge Partnership",
  title: "The Lab",
  subtitle: "where two continents think together",
  footerSource: "EU Factsheet 2025 & 2026 · Towards 2030 Strategic Agenda · Roadmap 2025",
  footerCta: "Explore the research partnership",
};

export const riHeadlineStats = [
  { value: "2,700+", label: "Indian MSCA researchers funded", sub: "Since 2014 · #1 globally" },
  { value: "€500MN+", label: "Horizon Europe consortia value", sub: "India-EU joint projects" },
  { value: "#3", label: "India's ERC global ranking", sub: "European Research Council grantees" },
];

// Entry 01 — MSCA
export const mscaEntry = {
  num: "01",
  title: "Marie Skłodowska-Curie Actions — India at the Top",
  desc: "Since 2014, India has funded more MSCA researchers than any other country in the world. Not a developing-world partnership — a peer relationship at the frontier of global science.",
  badge: "MSCA · Since 2014",
  badgeClass: "badge-msca",
  facts: [
    { num: "#1", label: "Global rank\nMSCA funded" },
    { num: "2,700+", label: "Researchers\nsince 2014" },
    { num: "#3", label: "ERC grantees\nglobally" },
  ],
  dotsTotal: 54, // each dot = ~50 researchers
  dotsLabel: "each dot = ~50 researchers · 2,700+ total",
  counterTarget: 2700,
};

// Entry 02 — Horizon Europe
export const horizonEntry = {
  num: "02",
  title: "Horizon Europe — €500 Million and Counting",
  desc: "India participates in EU research consortia worth over €500 Mn under Horizon Europe. Association — which would give Indian researchers equal footing with EU partners — is now being actively explored.",
  badge: "Horizon Europe · 2021–2027",
  badgeClass: "badge-horizon",
  instrumentLabel: "Collaboration areas by activity intensity",
  bars: [
    { label: "Digital & AI", pct: 88, color: "#3730A3" },
    { label: "Energy & climate", pct: 82, color: "#166534" },
    { label: "Health & bioeconomy", pct: 75, color: "#7c2d12" },
    { label: "Advanced materials", pct: 68, color: "#0f766e" },
    { label: "Semiconductors", pct: 61, color: "#4C1D95" },
    { label: "Agrifood & water", pct: 54, color: "#854d0e" },
  ],
  programmes: [
    "Horizon Europe co-funding",
    "Coordinated calls",
    "Reciprocal access HPC",
    "Horizon association (exploring)",
    "VAJRA programme",
    "Marie Curie incoming",
  ],
};

// Entry 03 — Joint R&D
export const jointRDEntry = {
  num: "03",
  title: "Joint R&D — Co-funding, Co-creation, Co-ownership",
  desc: "The Towards 2030 Agenda commits to coordinated calls, co-funding mechanisms, and reciprocal talent exchanges. From quantum computing to agrifood — joint research is now structurally embedded.",
  badge: "Towards 2030 · Section 2.3",
  badgeClass: "badge-joint",
  instrumentLabel: "Research domain coverage under joint agenda",
  bars: [
    { label: "Artificial intelligence", pct: 92, color: "#4C1D95" },
    { label: "Quantum computing", pct: 78, color: "#1e3a8a" },
    { label: "Clean tech & biotech", pct: 85, color: "#166534" },
    { label: "Nuclear fusion (ITER)", pct: 70, color: "#7c2d12" },
    { label: "Earth system sciences", pct: 65, color: "#0f766e" },
    { label: "Social sciences", pct: 48, color: "#854d0e" },
  ],
};

// Entry 04 — Critical Tech
export const criticalTechEntry = {
  num: "04",
  title: "AI, Quantum & Semiconductors — The Frontier Programmes",
  desc: "A new tier of cooperation on critical emerging technologies — EU–India Innovation Hubs, the Semiconductor MoU, joint AI safety evaluation, and High Performance Computing reciprocal access.",
  badge: "Critical Tech · 2026 onwards",
  badgeClass: "badge-ai",
  instrumentLabel: "Technology programmes — commitment status",
  bars: [
    { label: "Innovation Hubs", pct: 100, color: "#4C1D95", valueLabel: "Live" },
    { label: "Semiconductor MoU", pct: 100, color: "#1e3a8a", valueLabel: "Live" },
    { label: "6G MoU (industry)", pct: 100, color: "#0f766e", valueLabel: "Live" },
    { label: "Startup Partnership", pct: 100, color: "#166534", valueLabel: "Live" },
    { label: "HPC reciprocal access", pct: 75, color: "#854d0e", valueLabel: "75%" },
    { label: "Horizon association", pct: 40, color: "#9ca3af", valueLabel: "Exploring" },
  ],
  facts: [
    { num: "EU–India", label: "Innovation\nHubs launched" },
    { num: "MoU", label: "Semiconductor\nsigned 2026" },
    { num: "6G", label: "Industry MoU\nactive" },
  ],
};
