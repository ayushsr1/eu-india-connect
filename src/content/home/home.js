import carousel1 from "../../assets/images/carousel1.png";
import carousel2 from "../../assets/images/carousel2.png";
import carousel3 from "../../assets/images/carousel3.png";
import carousel4 from "../../assets/images/carousel4.png";
import card1 from "../../assets/images/card1.jpg";
import card2 from "../../assets/images/card2.png";
import card3 from "../../assets/images/card3.png";

export const homeArticles = [
  {
    id: 1,
    title: "EU–India Trade Reset",
    image: card2,
    category: "Trade",
    featured: true,
  },
  {
    id: 2,
    title: "Digital Public Infrastructure",
    image: card2,
    category: "Digital",
    featured: false,
  },
  {
    id: 3,
    title: "Mobility Corridors",
    image: card3,
    category: "Mobility",
    featured: true,
  },
];

/* FEATURED ANALYSIS */
export const featuredAnalysis = {
  sectionHeading: "Featured analysis",
  sectionSubtext: "Latest EU policy news and official announcements",

  cards: [
    {
      image: carousel1,
      date: "30 January 2026",
      title:
        "New strategies on migration and EU visa make borders more secure and attract global talent",
      text:
        "A new EU strategy on migration will help guide the EU’s work on asylum and migration, sustaining the reduction in irregular arrivals while encouraging legal pathways.",
      meta: "1 min read",
    },
    {
      image: carousel2,
      date: "28 January 2026",
      title:
        "EU strengthens cooperation on digital borders and mobility",
      text:
        "New initiatives focus on secure digital systems and smoother legal travel across EU external borders.",
      meta: "1 min read",
    },
    {
      image: carousel3,
      date: "25 January 2026",
      title:
        "Visa policy reforms aim to attract global talent to Europe",
      text:
        "Updated visa rules seek to improve access for skilled professionals while maintaining border security.",
      meta: "1 min read",
    },
  ],
};

/* HERO */

export const heroSlides = [
  {
    image: carousel1,
    // Slide 1 — The FTA moment, dual audience
    title: "The Mother of all Deals",
    fact: "EU–India FTA concluded January 27, 2026 : The largest trade deal ever signed by either side",
    ctaText: "Read the deal",
    link: "/fta-2026",
    // EU angle: €4 Bn saved in duties yearly, double exports by 2032
    // India angle: 99.5% of trade value gets EU preferential access
  },
  {
    image: carousel2,
    // Slide 2 — The trade reality, India-side framing
    title: "Bilateral trade doubled over last decade",
    fact: "$136 billion in bilateral trade for 2024–25 : EU is India's largest trading partner",
    ctaText: "Explore trade data",
    link: "/tradeData",
    // India trade data: services $43.9 Bn Jan 2026, up 26% YoY
    // Engineering goods up 10.37%, Marine up 13.29%
  },
  {
    image: carousel3,
    // Slide 3 — The scale, both audiences
    title: "Rules Based Partnership",
    fact: "25% of global population and GDP : with $24 trillion combined market and 2 billion people",
    ctaText: "The strategic agenda",
    link: "/framework-and-policy/strategic-agenda",
    // $24 trillion combined market, 2 billion people, 4th + 2nd largest economies
  },
  {
    image: carousel4,
    // Slide 4 — The people story, talent/people audience
    title: "25% of Global Population",
    fact: "1 million Schengen visas in 2024 · Highest number of EU Blue Cards issued to Indians· 6000+ beneficiaries from erasmus+",
    ctaText: "People-to-people ties",
    link: "/people-to-people",
    // People angle: Blue Cards, Legal Gateway Office, Jean Monnet Network
  },
];


export const signals = [
  { id: 1, title: "FTA Negotiations Accelerate", meta: "Trade", desc: "After years of stalling, EU and India have agreed to accelerate free trade agreement negotiations, signaling a potential breakthrough in economic ties." },
  { id: 2, title: "EU–India Digital Council", meta: "Digital", desc: "A new digital council has been established to enhance cooperation in digital governance and innovation." },
  { id: 3, title: "Mobility Partnerships Expand", meta: "Mobility", desc: "New partnerships are being formed to improve cross-border mobility and transportation infrastructure." },
  { id: 4, title: "Green Energy Cooperation", meta: "Climate", desc: "Joint initiatives are underway to promote renewable energy and reduce carbon emissions in both regions." },
  { id: 5, title: "AI Governance Dialogue", meta: "Technology", desc: "Regular dialogues are being held to discuss AI ethics, regulation, and responsible development." },
  { id: 6, title: "Strategic Maritime Talks", meta: "Security", desc: "Strategic discussions are taking place on maritime security and regional stability in the Indo-Pacific." },
];
