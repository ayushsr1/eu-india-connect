
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Users, 
  Briefcase, 
  GraduationCap, 
  ShieldCheck, 
  Scale,
  Sun,
  MapPin,
  CheckCircle2,
  Plane,
  Globe,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ClipboardList
} from 'lucide-react';

const stats = [
  {
    value: "825,000+",
    label: "Indian Citizens in EU",
    sub: "Largest group receiving EU Blue Cards & ICT permits (2023)",
  },
  {
    value: "~1 Million",
    label: "Schengen Visas",
    sub: "Issued in India in 2024, facilitating short-stay mobility",
  },
  {
    value: "Top Tier",
    label: "Global Talent",
    sub: "Largest groups of students, researchers & Erasmus scholars",
  }
];

const profilesData = {
  professional: {
    title: "Indian Tech Professional",
    subtitle: "Highly-skilled tech specialists, software engineers, and IT architects.",
    badge: "Fast-Track Pathways",
    color: "blue",
    steps: [
      {
        title: "Visa Pathways",
        content: "Apply for the EU Blue Card or an Intra-Company Transfer (ICT) permit. EU Blue Cards offer streamlined residency, family reunification, and fast-track long-term status. Target areas include AI, Cloud Computing, and Biotech.",
      },
      {
        title: "Active Grants & Incentives",
        content: "Access local country incentives, corporate relocation grants, and the upcoming EU Talent Pool system, which matches qualified applicants directly to verified European employers with expedited processing.",
      },
      {
        title: "Pre-departure Checklist",
        checklist: [
          "Secure an employment contract with min. salary threshold",
          "Register with the EU Legal Gateway Office in India",
          "Request degree equivalency verification",
          "Submit biometric data for visa processing"
        ]
      }
    ]
  },
  researcher: {
    title: "Academic Researcher",
    subtitle: "Post-docs, PhD scholars, and scientific collaborators.",
    badge: "Horizon Europe Funded",
    color: "emerald",
    steps: [
      {
        title: "Visa Pathways",
        content: "Utilize the Scientific Visa (Directive 2016/801) or the Marie Skłodowska-Curie Actions (MSCA) fast-track entry. Researchers can travel freely between EU member states for collaborative projects.",
      },
      {
        title: "Active Grants & Incentives",
        content: "Apply for MSCA Individual Fellowships, European Research Council (ERC) grants, or the 'Choose Europe for Science' pilot co-funded by India's CSIR.",
      },
      {
        title: "Pre-departure Checklist",
        checklist: [
          "Sign a Hosting Agreement with a European research host",
          "Submit Marie Skłodowska-Curie funding validation",
          "Translate and apostille academic transcripts",
          "Purchase comprehensive travel health insurance"
        ]
      }
    ]
  },
  student: {
    title: "University Student",
    subtitle: "Undergraduate and postgraduate students seeking European degrees.",
    badge: "Erasmus+ & Scholarships",
    color: "orange",
    steps: [
      {
        title: "Visa Pathways",
        content: "Apply for a national Student Visa. Under EU rules, students can work part-time (min 15 hrs/week) and remain for at least 9 months post-graduation to seek employment.",
      },
      {
        title: "Active Grants & Incentives",
        content: "Explore Erasmus Mundus Joint Masters scholarships (fully funded), national government scholarships (e.g. DAAD, Eiffel), and India's SPARC program.",
      },
      {
        title: "Pre-departure Checklist",
        checklist: [
          "Receive official Admission Letter from an EU university",
          "Provide proof of sufficient financial means (~€850-1000/month)",
          "Verify language proficiency test scores (IELTS/TOEFL/CEFR)",
          "Arrange university or private student housing"
        ]
      }
    ]
  }
};

const frameworkSections = [
  {
    title: "Gateway & Access",
    icon: <Globe className="w-8 h-8 text-blue-500" />,
    color: "blue",
    points: [
      "Launch the first pilot European Legal Gateway Office in India — a one-stop hub for workers moving to the EU, starting with the ICT sector, with potential expansion to AI, data, quantum, and supercomputing",
      "Modernise and simplify Schengen visa procedures through upcoming digitalisation while jointly addressing visa fraud and document verification",
      "EU's upcoming visa strategy will present actions to facilitate mobility of top students, researchers, and skilled workers",
      "Organise Study in Europe fairs in India to make European education more attractive to top Indian students"
    ]
  },
  {
    title: "Skills & Talent Mobility",
    icon: <Briefcase className="w-8 h-8 text-orange-500" />,
    color: "orange",
    points: [
      "Develop a comprehensive EU-India Framework of Cooperation on Mobility — streamlining legal migration, supporting skills development, comparing qualification frameworks, and easing movement of skilled workers, young professionals, and seasonal workers in shortage sectors",
      "Use the EU Talent Pool IT platform to facilitate recruitment in shortage occupations",
      "Support skills development and technical qualifications in critical tech areas with mobility schemes under Horizon Europe and Indian fellowship programmes",
      "New 'Choose Europe for Science' pilot and co-funding with India's Council for Scientific and Industrial Research (CSIR)"
    ]
  },
  {
    title: "Education Mobility",
    icon: <GraduationCap className="w-8 h-8 text-blue-500" />,
    color: "blue",
    points: [
      "Strengthen mobility of students, academics, and researchers through Erasmus+, Erasmus Mundus Joint Master Programmes, Marie Skłodowska-Curie Actions (MSCA), and India's SPARC programme",
      "Facilitate recognition of qualifications and learning periods abroad — enabling joint programmes, satellite campuses, and language training in India",
      "Facilitate Indian institutions joining Erasmus+ Centres of Vocational Excellence as associated partners",
      "Share EU experience with the European Alliance for Apprenticeships to promote high-quality apprenticeship standards in India",
      "Launch high-level Education and Skills Dialogue bringing together policymakers, quality assurance authorities, education institutions, and training providers",
      "Explore common EU legislation for recognition of third-country qualifications and skills"
    ]
  },
  {
    title: "Migration Management",
    icon: <ShieldCheck className="w-8 h-8 text-orange-500" />,
    color: "orange",
    points: [
      "Manage migration sensibly — tackling irregular flows while supporting balanced talent mobility that serves India's development priorities and EU economic needs",
      "Better data, information sharing, skills matching, and newcomer support to build a durable talent network",
      "Cooperate on effective return and readmission of irregular migrants under CAMM",
      "Counter migrant smuggling and trafficking in human beings"
    ]
  }
];

export default function TalentMobility() {
  const [activeProfile, setActiveProfile] = useState("professional");
  const [currentStep, setCurrentStep] = useState(0);
  const [checkedItems, setCheckedItems] = useState({});

  const profile = profilesData[activeProfile];
  const step = profile.steps[currentStep];

  const handleProfileChange = (pKey) => {
    setActiveProfile(pKey);
    setCurrentStep(0);
  };

  const toggleCheck = (idx) => {
    const key = `${activeProfile}_${idx}`;
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Calculate progress for step 3 checklist
  const totalChecklistItems = profile.steps[2].checklist.length;
  const checkedCount = profile.steps[2].checklist.filter((_, idx) => checkedItems[`${activeProfile}_${idx}`]).length;
  const progressPercent = Math.round((checkedCount / totalChecklistItems) * 100);

  const getProfileColors = (color) => {
    switch (color) {
      case "emerald":
        return {
          btnActive: "bg-emerald-600 border-emerald-600 text-white",
          btnHover: "hover:border-emerald-500 hover:text-emerald-500 dark:hover:text-emerald-400",
          text: "text-emerald-600 dark:text-emerald-400",
          progressBg: "bg-emerald-600",
          ring: "ring-emerald-500/20"
        };
      case "orange":
        return {
          btnActive: "bg-orange-600 border-orange-600 text-white",
          btnHover: "hover:border-orange-500 hover:text-orange-500 dark:hover:text-orange-400",
          text: "text-orange-500 dark:text-orange-400",
          progressBg: "bg-orange-500",
          ring: "ring-orange-500/20"
        };
      default:
        return {
          btnActive: "bg-blue-600 border-blue-600 text-white",
          btnHover: "hover:border-blue-500 hover:text-blue-500 dark:hover:text-blue-400",
          text: "text-blue-600 dark:text-blue-400",
          progressBg: "bg-blue-600",
          ring: "ring-blue-500/20"
        };
    }
  };

  const colors = getProfileColors(profile.color);

  return (
    <>
      <Helmet>
        <title>Talent & Mobility | EU-India Connect</title>
        <meta
          name="description"
          content="Explore the EU-India Talent & Mobility framework, encompassing talent corridors, education, visa access, and skills mobility."
        />
      </Helmet>

      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-24 bg-slate-950 overflow-hidden">
        {/* Dynamic Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-orange-900/20" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <Plane className="w-4 h-4" />
            Talent Corridors
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Talent & Mobility</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-medium leading-relaxed mb-12">
            Building the most consequential people-to-people infrastructure in the world. Empowering students, researchers, and professionals to cross borders, share knowledge, and drive joint prosperity.
          </p>

          {/* Hero Stats Block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-slate-800 hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300"
              >
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-400 font-medium leading-relaxed">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Mobility Roadmap Wizard */}
      <section className="py-20 bg-slate-900 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-950/40 via-transparent to-slate-900 pointer-events-none" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Planning Tool
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              Mobility Roadmap Wizard
            </h2>
            <p className="text-slate-450 mt-3 max-w-xl mx-auto text-sm md:text-base font-semibold">
              Select your profile to explore custom Schengen/Blue Card visa pathways, active grants, and plan your journey to the EU.
            </p>
          </div>

          {/* Profile Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {Object.entries(profilesData).map(([key, data]) => {
              const isActive = activeProfile === key;
              const pColors = getProfileColors(data.color);
              return (
                <button
                  key={key}
                  onClick={() => handleProfileChange(key)}
                  className={`flex flex-col items-center justify-center p-5 rounded-2xl border text-center transition-all duration-300 ${
                    isActive 
                      ? `${pColors.btnActive} shadow-lg ring-4 ${pColors.ring}` 
                      : `border-slate-800 bg-slate-905 text-slate-400 hover:bg-slate-850 hover:text-white ${pColors.btnHover}`
                  }`}
                >
                  {key === "professional" && <Briefcase className="w-6 h-6 mb-2" />}
                  {key === "researcher" && <Users className="w-6 h-6 mb-2" />}
                  {key === "student" && <GraduationCap className="w-6 h-6 mb-2" />}
                  <span className="font-extrabold text-sm uppercase tracking-wider">{data.title}</span>
                  <span className="text-[10px] opacity-80 mt-1 font-medium">{data.badge}</span>
                </button>
              );
            })}
          </div>

          {/* Wizard Card */}
          <div className="bg-slate-950 border border-slate-800 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-[420px] flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6 mb-8">
                <div>
                  <span className={`text-xs font-extrabold uppercase tracking-widest font-mono ${colors.text}`}>
                    Step {currentStep + 1} of 3: {step.title}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                    {profile.title}
                  </h3>
                </div>
                {/* Step indicators */}
                <div className="flex gap-2">
                  {[0, 1, 2].map((idx) => (
                    <div 
                      key={idx} 
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        idx === currentStep 
                          ? `${colors.progressBg} w-8` 
                          : idx < currentStep 
                            ? `${colors.progressBg} opacity-50 w-2.5` 
                            : 'bg-slate-800 w-2.5'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Step Content */}
              <div className="min-h-[160px]">
                {currentStep < 2 ? (
                  <p className="text-slate-355 text-sm md:text-base font-semibold leading-relaxed">
                    {step.content}
                  </p>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs uppercase font-extrabold font-mono text-slate-400 flex items-center gap-1.5">
                        <ClipboardList className="w-4 h-4 text-orange-500" />
                        Completion Progress
                      </span>
                      <span className="text-xs font-black text-white">{progressPercent}%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-6">
                      <div 
                        className={`h-full transition-all duration-500 ${colors.progressBg}`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {step.checklist.map((item, idx) => {
                        const isChecked = !!checkedItems[`${activeProfile}_${idx}`];
                        return (
                          <label 
                            key={idx}
                            className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer select-none transition-all duration-300 ${
                              isChecked 
                                ? 'bg-slate-900 border-slate-700 text-white' 
                                : 'bg-slate-905 border-slate-800/80 text-slate-400 hover:border-slate-800 hover:bg-slate-850'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleCheck(idx)}
                              className="hidden"
                            />
                            <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                              isChecked 
                                ? `${colors.progressBg} border-transparent text-white` 
                                : 'border-slate-700 bg-slate-950'
                            }`}>
                              {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                            </div>
                            <span className="text-xs md:text-sm font-semibold">{item}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center mt-10 pt-6 border-t border-slate-800">
              <button
                onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                disabled={currentStep === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-450 hover:bg-slate-900 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none text-xs md:text-sm font-extrabold uppercase tracking-wider"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              {currentStep < 2 ? (
                <button
                  onClick={() => setCurrentStep((prev) => Math.min(2, prev + 1))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 text-white hover:bg-orange-500 hover:shadow-lg transition-all text-xs md:text-sm font-extrabold uppercase tracking-wider"
                >
                  Next Step
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="text-xs font-mono font-bold text-slate-500">
                  Ready to apply? Contact the EU Gateway office.
                </div>
              )}
            </div>

          </div>

        </div>
      </section>
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-12">
            {frameworkSections.map((section, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-xl hover:shadow-2xl transition-shadow duration-500"
              >
                <div className="flex items-center gap-6 mb-8 border-b border-slate-100 pb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 bg-${section.color}-50 border border-${section.color}-100`}>
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                </div>
                
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {section.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex gap-4 group">
                      <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-orange-400 group-hover:bg-orange-50 transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-slate-400 group-hover:text-orange-500" />
                      </div>
                      <p className="text-slate-600 font-medium leading-relaxed">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Additional Focus Areas - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-lg hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                    <Scale className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Equal Opportunity</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-blue-500 font-bold">•</span>
                    Promote equal opportunities for women and men across all mobility pillars
                  </li>
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-blue-500 font-bold">•</span>
                    Ensure women have equal access to research, innovation, and skills programmes
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-lg hover:border-orange-200 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                    <Sun className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Sustainable Tourism</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-orange-500 font-bold">•</span>
                    Strengthen two-way sustainable tourism cooperation
                  </li>
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-orange-500 font-bold">•</span>
                    Share best practices in tourism management and sustainability
                  </li>
                </ul>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}