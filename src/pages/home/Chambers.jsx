"use client";
import React, { useState } from 'react';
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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-center gap-3 mb-6">
            <Building2 className="w-8 h-8 text-orange-400" />
            <span className="text-sm font-medium text-orange-300 uppercase tracking-wider">
              EU-India Business Network
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Business Chambers & <br />
            <span className="text-orange-400">Trade Associations</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mb-8">
            Connect with EU and Indian business networks. Access market intelligence, 
            networking opportunities, and policy advocacy across 6,000+ European companies in India.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2">
              Find a Chamber <ArrowRight className="w-4 h-4" />
            </button>
            <button className="border border-blue-400 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Directory
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">30+</div>
              <div className="text-sm text-gray-500">Bilateral Chambers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">6,000+</div>
              <div className="text-sm text-gray-500">EU Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">27</div>
              <div className="text-sm text-gray-500">EU Member States</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <div className="text-sm text-gray-500">Events Yearly</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by chamber name, country, or industry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {chamberCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-500">
            Found <span className="font-semibold text-blue-600">{filteredChambers.length}</span> chambers
          </p>
        </div>

        {/* Chambers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredChambers.map((chamber) => (
            <div
              key={chamber.id}
              className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedChamber(chamber)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl">{chamber.flag}</div>
                <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                  {chamber.category === 'bilateral' ? 'Bilateral' : chamber.category === 'council' ? 'Council' : 'Joint Council'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                {chamber.name}
              </h3>
              <p className="text-sm text-gray-500 mb-2">{chamber.country}</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {chamber.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {chamber.services.slice(0, 2).map((service, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {service}
                  </span>
                ))}
                {chamber.services.length > 2 && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    +{chamber.services.length - 2} more
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-xs text-gray-400">
                  {chamber.members} members
                </div>
                <button className="text-blue-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Connect <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Resources Section */}
        <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-3xl p-8 mb-16">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">EU-India Trade Resources</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.link}
                className="flex items-start gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-all group"
              >
                <div className="text-blue-600 group-hover:text-orange-500 transition-colors">
                  {resource.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{resource.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 ml-auto flex-shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* Member States Embassies */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <Flag className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">EU Member States Embassies in New Delhi</h2>
          </div>
          <p className="text-gray-600 mb-6">
            Member States embassies offer a wide range of services to their national operators, including market research, 
            local contacts, trade fairs, and business opportunities.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", "Denmark",
              "Finland", "France", "Germany", "Greece", "Hungary", "Ireland",
              "Italy", "Luxembourg", "Netherlands", "Poland", "Sweden", "United Kingdom"
            ].map((country, idx) => (
              <div key={idx} className="text-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <span className="text-sm text-gray-700">{country}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Modal for Chamber Details */}
      {selectedChamber && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedChamber(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{selectedChamber.flag}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedChamber.name}</h3>
                  <p className="text-gray-500 text-sm">{selectedChamber.country}</p>
                </div>
              </div>
              <button onClick={() => setSelectedChamber(null)} className="text-gray-400 hover:text-gray-600 text-2xl">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-gray-700 leading-relaxed">{selectedChamber.description}</p>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Services</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedChamber.services.map((service, i) => (
                    <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Founded</p>
                  <p className="font-medium text-gray-900">{selectedChamber.founded}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Members</p>
                  <p className="font-medium text-gray-900">{selectedChamber.members}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Location</p>
                  <p className="font-medium text-gray-900 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {selectedChamber.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Contact</p>
                  <p className="font-medium text-gray-900 text-sm">{selectedChamber.email}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <a href={selectedChamber.website} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                  Visit Website <ExternalLink className="w-4 h-4" />
                </a>
                <button className="px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <Mail className="w-5 h-5 text-gray-600" />
                </button>
                <button className="px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <Linkedin className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}