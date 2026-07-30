import React from 'react';
import SEO from '../../components/common/SEO';
import { Globe, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';

// Sections
import MobilityOverview from '../../components/sections/talent-and-innovation/talent-and-mobility/MobilityOverview';
import RoadmapWizard from '../../components/sections/talent-and-innovation/talent-and-mobility/RoadmapWizard';
import TalentOpportunitiesBoard from '../../components/sections/talent-and-innovation/talent-and-mobility/TalentOpportunitiesBoard';
import FrameworkCooperation from '../../components/sections/talent-and-innovation/talent-and-mobility/FrameworkCooperation';
import FocusAreas from '../../components/sections/talent-and-innovation/talent-and-mobility/FocusAreas';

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
  return (
    <>
      <SEO
        title="EU-India Professional Mobility, Talent Flows & Visa Policy"
        description="Navigate legal pathways under the EU-India Mobility Framework. Explore skills benchmarking, Blue Card rules, and immigration pipelines for global talent"
        canonical="https://euindiaconnect.com/"
        image="https://euindiaconnect.com/images/social/og-image.webp"
      >
        <link rel="preload" as="image" href="https://euindiaconnect.com/images/social/og-image.webp" fetchpriority="high" />
      </SEO>

      {/* Hero & Overview */}
      <MobilityOverview stats={stats} />

      {/* Interactive Planner Wizard */}
      <RoadmapWizard profilesData={profilesData} />

      {/* Bilateral Opportunity Portal */}
      <TalentOpportunitiesBoard />

      {/* Strategic Framework tab selector */}
      <FrameworkCooperation frameworkSections={frameworkSections} />

      {/* Focus Areas: Opportunity & Tourism */}
      <FocusAreas />
    </>
  );
}