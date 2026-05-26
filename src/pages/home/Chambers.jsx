"use client";
import { useState } from 'react';
import { 
  Building2, 
  Globe2, 
  Users, 
  Calendar, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Search,
  Filter,
  Briefcase,
  Award,
  Network,
  Flag,
  ArrowRight,
  Download,
  Share2,
  BookOpen,
  FileText,
  Link2,
  Linkedin,
  Twitter,
  Globe
} from 'lucide-react';

// Chamber data based on EU Member States and bilateral organizations
const chamberCategories = [
  {
    id: "all",
    label: "All Chambers",
    icon: <Globe2 className="w-4 h-4" />
  },
  {
    id: "bilateral",
    label: "Bilateral Chambers",
    icon: <Flag className="w-4 h-4" />
  },
  {
    id: "council",
    label: "Business Councils",
    icon: <Building2 className="w-4 h-4" />
  },
  {
    id: "joint",
    label: "Joint Business Councils",
    icon: <Network className="w-4 h-4" />
  }
];

// Chamber data from the PDF
const chambers = [
  {
    id: 1,
    name: "Council of EU Chambers of Commerce in India",
    shortName: "EU Chambers Council",
    category: "council",
    country: "EU",
    flag: "🇪🇺",
    description: "The focal point for European Business in India, providing a common platform where European Business comes together to discuss matters of common interest and represents in a broader way.",
    services: ["Policy Advocacy", "Networking Events", "Market Intelligence", "Business Matching"],
    website: "https://www.euchambers.in",
    email: "info@euchambers.in",
    location: "New Delhi, India",
    founded: "2004",
    members: "6000+ European companies",
    icon: "🏢"
  },
  {
    id: 2,
    name: "Indo-German Chamber of Commerce",
    shortName: "IGCC",
    category: "bilateral",
    country: "Germany",
    flag: "🇩🇪",
    description: "The largest bilateral chamber in India, promoting Indo-German business relations with over 7,000 member companies.",
    services: ["Trade Fairs", "Business Delegations", "Legal Advisory", "Skill Development"],
    website: "https://www.indogerman.com",
    email: "info@indogerman.com",
    location: "Mumbai, India",
    founded: "1956",
    members: "7,000+",
    icon: "🇩🇪"
  },
  {
    id: 3,
    name: "Indo-French Chamber of Commerce & Industry",
    shortName: "IFCCI",
    category: "bilateral",
    country: "France",
    flag: "🇫🇷",
    description: "The premier organization for French businesses in India, fostering bilateral trade and investment since 1977.",
    services: ["Business Networking", "Market Entry Support", "Policy Advocacy", "Events & Conferences"],
    website: "https://www.ifcci.org.in",
    email: "contact@ifcci.org.in",
    location: "Mumbai, India",
    founded: "1977",
    members: "600+",
    icon: "🇫🇷"
  },
  {
    id: 4,
    name: "Indo-Italian Chamber of Commerce and Industry",
    shortName: "IICCI",
    category: "bilateral",
    country: "Italy",
    flag: "🇮🇹",
    description: "Promoting business relations between Italy and India across manufacturing, design, and technology sectors.",
    services: ["Trade Promotion", "Investment Facilitation", "B2B Meetings", "Sectoral Events"],
    website: "https://www.iicci.in",
    email: "info@iicci.in",
    location: "Mumbai, India",
    founded: "1969",
    members: "400+",
    icon: "🇮🇹"
  },
  {
    id: 5,
    name: "Netherlands-India Chamber of Commerce & Trade",
    shortName: "NICCT",
    category: "bilateral",
    country: "Netherlands",
    flag: "🇳🇱",
    description: "Bridging Dutch and Indian businesses, with a focus on agriculture, water management, and technology.",
    services: ["Trade Missions", "Business Seminars", "Networking", "Advisory Services"],
    website: "https://www.nicct.in",
    email: "info@nicct.in",
    location: "New Delhi, India",
    founded: "1992",
    members: "300+",
    icon: "🇳🇱"
  },
  {
    id: 6,
    name: "UK India Business Council",
    shortName: "UKIBC",
    category: "council",
    country: "United Kingdom",
    flag: "🇬🇧",
    description: "The premier organization for UK businesses in India, helping companies navigate the Indian market and grow.",
    services: ["Market Entry", "Policy Advocacy", "Sector Expertise", "Business Support"],
    website: "https://www.ukibc.com",
    email: "contact@ukibc.com",
    location: "New Delhi, India",
    founded: "2007",
    members: "300+",
    icon: "🇬🇧"
  },
  {
    id: 7,
    name: "Swedish Chamber of Commerce India",
    shortName: "SCCI",
    category: "bilateral",
    country: "Sweden",
    flag: "🇸🇪",
    description: "Promoting Swedish-Indian business collaboration with focus on sustainability, innovation, and design.",
    services: ["Business Networking", "Knowledge Sharing", "Policy Dialogue", "Events"],
    website: "https://www.swedishchamber.in",
    email: "info@swedishchamber.in",
    location: "New Delhi, India",
    founded: "2004",
    members: "150+",
    icon: "🇸🇪"
  },
  {
    id: 8,
    name: "Indo-Belgian-Luxembourg Chamber of Commerce",
    shortName: "IBLCCI",
    category: "bilateral",
    country: "Belgium-Luxembourg",
    flag: "🇧🇪🇱🇺",
    description: "Facilitating trade and investment between India and the Benelux region.",
    services: ["Trade Promotion", "Investment Advisory", "Networking", "Market Intelligence"],
    website: "https://www.iblcci.org",
    email: "info@iblcci.org",
    location: "Mumbai, India",
    founded: "1996",
    members: "200+",
    icon: "🇧🇪"
  },
  {
    id: 9,
    name: "Indo-Polish Chamber of Commerce & Industry",
    shortName: "IPCCI",
    category: "bilateral",
    country: "Poland",
    flag: "🇵🇱",
    description: "Strengthening economic ties between India and Poland across manufacturing, IT, and infrastructure.",
    services: ["B2B Meetings", "Trade Delegations", "Market Research", "Events"],
    website: "https://www.ipcci.org",
    email: "contact@ipcci.org",
    location: "Mumbai, India",
    founded: "2012",
    members: "100+",
    icon: "🇵🇱"
  },
  {
    id: 10,
    name: "Joint Business Council - Nordic Countries",
    shortName: "JBC Nordic",
    category: "joint",
    country: "Denmark, Finland, Sweden",
    flag: "🇩🇰🇫🇮🇸🇪",
    description: "Joint initiative promoting business collaboration between India and Nordic countries.",
    services: ["Trade Promotion", "Sustainability Initiatives", "Innovation Partnerships", "Networking"],
    website: "#",
    email: "info@jbc-nordic.com",
    location: "New Delhi, India",
    founded: "2015",
    members: "300+",
    icon: "🌍"
  },
  {
    id: 11,
    name: "Indo-Spanish Joint Business Council",
    shortName: "ISJBC",
    category: "joint",
    country: "Spain",
    flag: "🇪🇸",
    description: "Promoting trade and investment between India and Spain across infrastructure, renewable energy, and automotive sectors.",
    services: ["Trade Missions", "Business Matching", "Sector Events", "Advisory"],
    website: "#",
    email: "info@isjbc.in",
    location: "New Delhi, India",
    founded: "2010",
    members: "150+",
    icon: "🇪🇸"
  },
  {
    id: 12,
    name: "Indo-Czech, Hungarian, Slovak, Slovenian Chambers",
    shortName: "V4 Chambers",
    category: "joint",
    country: "Czechia, Hungary, Slovakia, Slovenia",
    flag: "🇨🇿🇭🇺🇸🇰🇸🇮",
    description: "Joint platform for Visegrad Group countries to enhance business cooperation with India.",
    services: ["Trade Facilitation", "Investment Promotion", "Cultural Exchange", "Business Forums"],
    website: "#",
    email: "info@v4chambers.in",
    location: "New Delhi, India",
    founded: "2012",
    members: "200+",
    icon: "🌐"
  }
];

// Resources from PDF
const resources = [
  {
    title: "Exporting to and Investing in India",
    description: "Sectoral barriers, market access studies, and trade information",
    icon: <FileText className="w-5 h-5" />,
    link: "#"
  },
  {
    title: "Applied Tariffs Database",
    description: "Search by HS code for duties and taxes applicable to your products",
    icon: <BookOpen className="w-5 h-5" />,
    link: "#"
  },
  {
    title: "SPS Database",
    description: "Sanitary and Phytosanitary export requirements for India",
    icon: <FileText className="w-5 h-5" />,
    link: "#"
  },
  {
    title: "Statistical Database",
    description: "EU-India trade flows by HS code or product description",
    icon: <FileText className="w-5 h-5" />,
    link: "#"
  },
  {
    title: "EU Trade Portal",
    description: "EU-India initiative providing trade information for operators",
    icon: <Globe className="w-5 h-5" />,
    link: "#"
  },
  {
    title: "Complaints Register",
    description: "Notify difficulties faced on the Indian market",
    icon: <FileText className="w-5 h-5" />,
    link: "#"
  }
];

export default function BusinessChambersNetwork() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedChamber, setSelectedChamber] = useState(null);

  const filteredChambers = chambers.filter(chamber => {
    const matchesSearch = chamber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          chamber.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          chamber.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || chamber.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-300 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Hero Header */}
        <header className="relative bg-slate-900/30 border border-white/5 backdrop-blur-md overflow-hidden rounded-[2.5rem] shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 px-6 md:px-12 py-12 md:py-20 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-950/60 border border-white/5 rounded-full text-xs font-bold text-slate-400">
              <Building2 className="w-3.5 h-3.5 text-secondary" />
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                EU-India Business Network
              </span>
            </div>
            
            <h1 className="text-3xl md:text-6xl font-black text-white tracking-tighter leading-none">
              Business Chambers & <br />
              <span className="aura-text">Trade Associations</span>
            </h1>
            
            <p className="text-sm md:text-base text-slate-400 max-w-2xl font-medium leading-relaxed">
              Connect with the definitive network of EU and Indian trade leaders. Access intelligence, 
              networking, and advocacy across 6,000+ companies.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#chambers-explore"
                className="inline-flex items-center justify-center bg-aura-gradient hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
              >
                Find a Chamber <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </a>
              <button 
                className="inline-flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all"
                onClick={() => {
                  alert("Directory download started. Mapped with 12 bilateral & joint business councils.");
                }}
              >
                <Download className="w-3.5 h-3.5 mr-2" />
                Download Directory
              </button>
            </div>
          </div>
        </header>

        {/* Stats Bar */}
        <section aria-label="Key Statistics" className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { val: "30+", label: "Bilateral Chambers" },
            { val: "6,000+", label: "EU Companies" },
            { val: "27", label: "EU Member States" },
            { val: "50+", label: "Annual Events" }
          ].map((stat, i) => (
            <div key={i} className="bg-slate-950/40 border border-white/5 backdrop-blur-md rounded-2xl p-6 text-center hover:border-blue-500/20 transition-all duration-300">
              <div className="text-3xl font-black text-white tracking-tight bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">{stat.val}</div>
              <div className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest mt-1.5">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Search & Filter Bar */}
        <section id="chambers-explore" aria-label="Search and Filter" className="flex flex-col lg:flex-row gap-4 items-center justify-between border-t border-white/5 pt-8">
          <div className="relative group w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors w-4 h-4" />
            <input
              type="search"
              placeholder="Search chamber, country, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-950/50 border border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all text-xs font-semibold"
            />
          </div>
          
          <nav aria-label="Chamber Categories" className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
            {chamberCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all whitespace-nowrap border ${
                  activeCategory === cat.id
                    ? 'bg-aura-gradient text-white border-white/10 shadow-lg scale-105'
                    : 'bg-slate-950/40 text-slate-400 hover:text-white border-white/5'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </nav>
        </section>

        {/* Results Info */}
        <div className="flex items-center gap-4 py-2">
          <div className="h-px flex-1 bg-white/5" />
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.25em] whitespace-nowrap">
            Found <span className="text-secondary">{filteredChambers.length}</span> verified chambers
          </p>
          <div className="h-px flex-1 bg-white/5" />
        </div>

        {/* Chambers Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChambers.map((chamber) => (
            <li key={chamber.id} className="h-full">
              <article
                className="group bg-slate-900/30 border border-white/5 rounded-3xl p-6 hover:border-blue-500/20 hover:shadow-2xl transition-all duration-300 cursor-pointer h-full flex flex-col justify-between relative overflow-hidden backdrop-blur-sm"
                onClick={() => setSelectedChamber(chamber)}
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/[0.01] rounded-bl-[3rem] group-hover:bg-blue-500/[0.03] transition-colors" />
                
                <div>
                  <div className="flex items-start justify-between mb-6 relative z-10">
                    <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{chamber.flag}</div>
                    <span className="text-[8px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-400 border border-blue-500/25 px-2 py-1 rounded">
                      {chamber.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-blue-400 transition-colors">
                    {chamber.name}
                  </h3>
                  <p className="text-[9px] font-extrabold text-slate-500 uppercase tracking-wider mt-1">{chamber.country}</p>
                  
                  <p className="text-slate-400 text-xs font-medium leading-relaxed my-4 line-clamp-3">
                    {chamber.description}
                  </p>
                </div>
                
                <div className="space-y-4 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {chamber.services.slice(0, 2).map((service, i) => (
                      <span key={i} className="text-[9px] font-bold bg-slate-950/60 text-slate-400 border border-white/5 px-2 py-1 rounded">
                        {service}
                      </span>
                    ))}
                    {chamber.services.length > 2 && (
                      <span className="text-[9px] font-bold bg-slate-950/20 text-slate-500 border border-white/5/50 px-2 py-1 rounded">
                        +{chamber.services.length - 2} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[9px] font-extrabold text-slate-500 uppercase tracking-widest">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-slate-600" /> {chamber.members}
                    </span>
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Connect <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Resources Section */}
        <section aria-labelledby="resources-title" className="bg-slate-900/20 border border-white/5 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-10 relative z-10">
            <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 id="resources-title" className="text-2xl font-black text-white tracking-tighter">EU-India Trade Resources</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.link}
                className="group flex items-start gap-4 p-5 bg-slate-950/40 border border-white/5 rounded-2xl hover:border-blue-500/20 hover:shadow-2xl transition-all duration-300"
              >
                <div className="text-blue-400 p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  {resource.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-white text-sm tracking-tight mb-1 group-hover:text-blue-400 transition-colors truncate">
                    {resource.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-normal">{resource.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all mt-1 flex-shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Member States Embassies */}
        <section aria-labelledby="embassies-title" className="bg-slate-900/30 border border-white/5 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-secondary/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-xl">
                <Flag className="w-5 h-5" />
              </div>
              <h2 id="embassies-title" className="text-2xl font-black tracking-tighter">EU Member States Embassies</h2>
            </div>
            
            <p className="text-sm text-slate-400 max-w-3xl font-medium leading-relaxed">
              Member State embassies provide strategic support, market research, and institutional connections for national operators in the Indian market.
            </p>
            
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {[
                "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", "Denmark",
                "Finland", "France", "Germany", "Greece", "Hungary", "Ireland",
                "Italy", "Luxembourg", "Netherlands", "Poland", "Sweden", "United Kingdom"
              ].map((country, idx) => (
                <li key={idx} className="group text-center p-3 bg-slate-950/40 border border-white/5 rounded-xl hover:bg-slate-900/60 hover:border-white/10 transition-all cursor-default">
                  <span className="text-[10px] font-extrabold text-slate-500 group-hover:text-white transition-colors uppercase tracking-widest">{country}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Modal for Chamber Details */}
      {selectedChamber && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center z-50 p-4 sm:p-6" onClick={() => setSelectedChamber(null)}>
          <div className="bg-[#080b11] border border-white/10 rounded-[2rem] max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-[#080b11]/95 backdrop-blur-md border-b border-white/5 p-6 flex justify-between items-center z-20">
              <div className="flex items-center gap-4">
                <div className="text-5xl">{selectedChamber.flag}</div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight leading-snug">{selectedChamber.name}</h3>
                  <p className="text-slate-500 font-extrabold uppercase tracking-widest text-[9px] mt-0.5">{selectedChamber.country}</p>
                </div>
              </div>
              <button onClick={() => setSelectedChamber(null)} className="p-2 hover:bg-white/5 rounded-xl transition-colors border border-white/5 text-slate-400 hover:text-white">
                <ChevronRight className="w-5 h-5 rotate-90" />
              </button>
            </div>
            
            <div className="p-6 space-y-8">
              <p className="text-xs text-slate-400 font-medium leading-relaxed">{selectedChamber.description}</p>
              
              <div className="space-y-3">
                <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Expertise & Services</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedChamber.services.map((service, i) => (
                    <span key={i} className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-lg text-[10px] font-bold">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-b border-white/5 py-6">
                {[
                  { label: "Founded", val: selectedChamber.founded },
                  { label: "Members", val: selectedChamber.members },
                  { label: "Location", val: selectedChamber.location, icon: <MapPin className="w-3.5 h-3.5 text-blue-400" /> },
                  { label: "Contact", val: selectedChamber.email }
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest">{item.label}</p>
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      {item.icon}{item.val}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <a href={selectedChamber.website} target="_blank" rel="noopener noreferrer" className="flex-1 bg-aura-gradient hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white text-[10px] font-bold uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                  Visit Global Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href={`mailto:${selectedChamber.email}`} className="p-4 border border-white/10 hover:border-white/20 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </a>
                <button className="p-4 border border-white/10 hover:border-white/20 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all flex items-center justify-center">
                  <Linkedin className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}