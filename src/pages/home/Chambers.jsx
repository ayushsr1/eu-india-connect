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
    <div className="w-full bg-surface">
      
      {/* Hero Header */}
      <header className="relative bg-slate-900 overflow-hidden rounded-[2.5rem] mb-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none" />
        
        <div className="relative z-10 px-8 md:px-16 py-16 md:py-24">
          <div className="flex items-center gap-3 mb-8">
            <Building2 className="w-6 h-6 text-secondary" />
            <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em]">
              EU-India Business Network
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter leading-[1.1]">
            Business Chambers & <br />
            <span className="text-secondary italic">Trade Associations</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-12 font-medium leading-relaxed">
            Connect with the definitive network of EU and Indian trade leaders. Access intelligence, 
            networking, and advocacy across 6,000+ companies.
          </p>
          <div className="flex flex-wrap gap-5">
            <button className="btn btn-primary px-10 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all shadow-xl hover:-translate-y-1">
              Find a Chamber <ArrowRight className="w-4 h-4 ml-2 inline" />
            </button>
            <button className="btn border-2 border-white/20 text-white hover:bg-white/10 px-10 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all">
              <Download className="w-4 h-4 mr-2 inline" />
              Download Directory
            </button>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <section aria-label="Key Statistics" className="bg-white dark:bg-slate-900 border border-border rounded-3xl p-10 mb-16 shadow-xl">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { val: "30+", label: "Bilateral Chambers" },
            { val: "6,000+", label: "EU Companies" },
            { val: "27", label: "EU Member States" },
            { val: "50+", label: "Annual Events" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <dt className="text-4xl font-black text-primary mb-2 tracking-tight">{stat.val}</dt>
              <dd className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <main>
        {/* Search & Filter Bar */}
        <section aria-label="Search and Filter" className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex-1 relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors w-5 h-5" />
            <input
              type="search"
              placeholder="Search by chamber name, country, or industry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-5 rounded-2xl bg-white dark:bg-slate-900 border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium text-slate-700 dark:text-white"
            />
          </div>
          <nav aria-label="Chamber Categories" className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            {chamberCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-primary text-white shadow-xl scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-border'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </nav>
        </section>

        {/* Results Info */}
        <div className="mb-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] whitespace-nowrap">
            Found <span className="text-primary">{filteredChambers.length}</span> verified chambers
          </p>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Chambers Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredChambers.map((chamber) => (
            <li key={chamber.id}>
              <article
                className="group bg-white dark:bg-slate-900 rounded-[2rem] border border-border p-8 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 cursor-pointer h-full flex flex-col relative overflow-hidden"
                onClick={() => setSelectedChamber(chamber)}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] group-hover:bg-primary/10 transition-colors" />
                
                <div className="flex items-start justify-between mb-8 relative z-10">
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-500">{chamber.flag}</div>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary px-3 py-1.5 rounded-lg">
                    {chamber.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 leading-tight tracking-tight group-hover:text-primary transition-colors">
                  {chamber.name}
                </h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{chamber.country}</p>
                
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-8 line-clamp-3 flex-grow">
                  {chamber.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {chamber.services.slice(0, 2).map((service, i) => (
                    <span key={i} className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg border border-border">
                      {service}
                    </span>
                  ))}
                  {chamber.services.length > 2 && (
                    <span className="text-[10px] font-bold bg-slate-50 dark:bg-slate-800/50 text-slate-400 px-3 py-1.5 rounded-lg border border-border/50">
                      +{chamber.services.length - 2} more
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-border mt-auto relative z-10">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Users className="w-3.5 h-3.5" /> {chamber.members}
                  </div>
                  <button className="text-primary text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 group-hover:translate-x-1 transition-all">
                    Connect <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Resources Section */}
        <section aria-labelledby="resources-title" className="bg-surface border border-border rounded-[2.5rem] p-12 mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="flex items-center gap-4 mb-12 relative z-10">
            <div className="p-3 bg-primary text-white rounded-xl shadow-lg"><BookOpen className="w-6 h-6" /></div>
            <h2 id="resources-title" className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">EU-India Trade Resources</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.link}
                className="group flex items-start gap-6 p-8 bg-white dark:bg-slate-900 border border-border rounded-3xl hover:shadow-2xl hover:border-primary/30 transition-all duration-500"
              >
                <div className="text-primary group-hover:scale-110 transition-transform duration-500">
                  {resource.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight mb-2 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{resource.description}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </div>
        </section>

        {/* Member States Embassies */}
        <section aria-labelledby="embassies-title" className="bg-slate-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-secondary/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-secondary text-white rounded-xl shadow-lg"><Flag className="w-6 h-6" /></div>
              <h2 id="embassies-title" className="text-3xl font-black tracking-tighter">EU Member States Embassies</h2>
            </div>
            
            <p className="text-lg text-slate-300 mb-12 max-w-3xl font-medium leading-relaxed">
              Member State embassies provide strategic support, market research, 
              and institutional connections for their national operators in the Indian market.
            </p>
            
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", "Denmark",
                "Finland", "France", "Germany", "Greece", "Hungary", "Ireland",
                "Italy", "Luxembourg", "Netherlands", "Poland", "Sweden", "United Kingdom"
              ].map((country, idx) => (
                <li key={idx} className="group text-center p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/10 transition-all cursor-default">
                  <span className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors uppercase tracking-widest">{country}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* Modal for Chamber Details */}
      {selectedChamber && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-6" onClick={() => setSelectedChamber(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_30px_100px_rgba(0,0,0,0.4)] border border-border" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-border p-10 flex justify-between items-center z-20">
              <div className="flex items-center gap-6">
                <div className="text-6xl">{selectedChamber.flag}</div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{selectedChamber.name}</h3>
                  <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">{selectedChamber.country}</p>
                </div>
              </div>
              <button onClick={() => setSelectedChamber(null)} className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors">
                <ChevronRight className="w-6 h-6 rotate-90 text-slate-400" />
              </button>
            </div>
            
            <div className="p-10 space-y-10">
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{selectedChamber.description}</p>
              
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Expertise & Services</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedChamber.services.map((service, i) => (
                    <span key={i} className="bg-primary/5 text-primary border border-primary/10 px-4 py-2 rounded-xl text-xs font-bold">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-10">
                {[
                  { label: "Founded", val: selectedChamber.founded },
                  { label: "Members", val: selectedChamber.members },
                  { label: "Location", val: selectedChamber.location, icon: <MapPin className="w-3 h-3" /> },
                  { label: "Contact", val: selectedChamber.email }
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{item.label}</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      {item.icon}{item.val}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-10 border-t border-border">
                <a href={selectedChamber.website} target="_blank" rel="noopener noreferrer" className="flex-1 btn btn-primary py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center gap-3">
                  Visit Global Website <ExternalLink className="w-4 h-4" />
                </a>
                <button className="p-5 border border-border rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                  <Mail className="w-5 h-5 text-slate-500" />
                </button>
                <button className="p-5 border border-border rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                  <Linkedin className="w-5 h-5 text-slate-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}