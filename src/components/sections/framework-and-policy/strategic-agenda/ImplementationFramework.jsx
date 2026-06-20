import React, { useState } from "react";
import { 
  Cpu, 
  Handshake, 
  Eye, 
  ChevronDown, 
  ChevronUp, 
  RefreshCw, 
  CheckCircle2, 
  Calendar, 
  Activity, 
  Database,
  ShieldCheck,
  TrendingUp
} from "lucide-react";

export default function ImplementationFramework() {
  // Individual card audit states: 'idle' | 'loading' | 'completed'
  const [auditStates, setAuditStates] = useState({
    ttc: 'idle',
    strategic: 'idle',
    partnership: 'idle'
  });
  
  const [auditProgress, setAuditProgress] = useState({
    ttc: 0,
    strategic: 0,
    partnership: 0
  });

  const [auditLogs, setAuditLogs] = useState({
    ttc: "",
    strategic: "",
    partnership: ""
  });

  const [expandedCards, setExpandedCards] = useState({
    ttc: false,
    strategic: false,
    partnership: false
  });

  const runAudit = (cardKey) => {
    if (auditStates[cardKey] === 'loading') return;
    
    setAuditStates(prev => ({ ...prev, [cardKey]: 'loading' }));
    setAuditProgress(prev => ({ ...prev, [cardKey]: 0 }));
    
    const logs = {
      ttc: [
        "Initializing TTC security handshake...",
        "Evaluating semiconductor MoU milestones...",
        "Measuring clean energy tech standards (WG2)...",
        "Auditing green supply chain resiliency...",
        "TTC Governance audit complete."
      ],
      strategic: [
        "Opening Indo-Pacific naval dialogue sync...",
        "Analyzing defense hardware co-production KPIs...",
        "Checking cyber threat intelligence relays...",
        "Verifying space-based domain awareness data...",
        "Strategic Dialogue audit complete."
      ],
      partnership: [
        "Connecting to Joint JIC Secretariat...",
        "Scanning all 50+ Roadmap 2030 benchmarks...",
        "Verifying annual Summit draft declarations...",
        "Compiling ministerial review matrices...",
        "Partnership Review audit complete."
      ]
    };

    let step = 0;
    const interval = setInterval(() => {
      if (step < logs[cardKey].length) {
        setAuditLogs(prev => ({ ...prev, [cardKey]: logs[cardKey][step] }));
        setAuditProgress(prev => ({ 
          ...prev, 
          [cardKey]: Math.min(Math.round(((step + 1) / logs[cardKey].length) * 100), 100) 
        }));
        step++;
      } else {
        clearInterval(interval);
        setAuditStates(prev => ({ ...prev, [cardKey]: 'completed' }));
      }
    }, 450);
  };

  const toggleExpand = (cardKey) => {
    setExpandedCards(prev => ({ ...prev, [cardKey]: !prev[cardKey] }));
  };

  const mechanisms = [
    {
      key: "ttc",
      title: "Trade & Technology Council (TTC)",
      scope: "Prosperity, Sustainability, Tech & Innovation",
      desc: "High-level forum driving critical emerging technologies, trade security, and secure digital infrastructure.",
      icon: Cpu,
      color: "blue",
      workgroups: [
        { name: "WG1: Strategic Tech & 6G Standards", status: "Highly Active" },
        { name: "WG2: Green & Clean Energy Supply Chains", status: "Active Integration" },
        { name: "WG3: Trade, Investment & Tech Barriers", status: "Under Review" }
      ],
      metrics: {
        score: "94% Alignment",
        nextEvent: "Ministerial Session: Oct 2026",
        activeTrackers: "14 Projects Tracker"
      }
    },
    {
      key: "strategic",
      title: "Strategic Dialogue",
      scope: "Security, Defence, Connectivity",
      desc: "Ministerial-level mechanism guiding maritime domain cooperation, cyber defenses, and military co-production.",
      icon: Handshake,
      color: "orange",
      workgroups: [
        { name: "Maritime Domain Security (Indian Ocean)", status: "Active Exercises" },
        { name: "Defense Industrial Roadmap Technology", status: "MoU Signed" },
        { name: "Cyber & Counter-Terrorism Intelligence", status: "Daily Relays" }
      ],
      metrics: {
        score: "88% Alignment",
        nextEvent: "Ministerial Dialogue: Dec 2026",
        activeTrackers: "9 Core Operations"
      }
    },
    {
      key: "partnership",
      title: "Strategic Partnership Review",
      scope: "Joint Implementation Committee",
      desc: "Overarching senior officials' monitoring body tracking quantitative Roadmap 2030 objectives.",
      icon: Eye,
      color: "green",
      workgroups: [
        { name: "Annual Summit Drafting Committees", status: "Preparing Draft" },
        { name: "Roadmap 2030 Metric Auditing Taskforce", status: "42/50 Goals Met" },
        { name: "Joint Commission Oversight Committee", status: "Quarterly Audits" }
      ],
      metrics: {
        score: "96% Complete",
        nextEvent: "JIC Steering Summit: Sep 2026",
        activeTrackers: "50 Benchmarks Tracked"
      }
    }
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-blue-700 to-orange-500 bg-clip-text text-transparent mb-3 block font-mono">
            Bilateral Governance Channels
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Implementation <span className="aura-text">Framework</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto font-semibold leading-relaxed">
            How the 2030 vision is executed: a tri-level governance structure designed to ensure accountability, active tracking, and strategic momentum.
          </p>
        </div>

        {/* 3 Interactive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {mechanisms.map((mech) => {
            const Icon = mech.icon;
            const key = mech.key;
            const isExpanded = expandedCards[key];
            const auditState = auditStates[key];
            const progress = auditProgress[key];
            const logMsg = auditLogs[key];

            return (
              <div 
                key={key} 
                className={`aura-card bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 flex flex-col transition-all duration-500 hover:shadow-2xl relative overflow-hidden group ${
                  isExpanded ? "ring-2 ring-orange-500/20 border-orange-500/30" : ""
                }`}
              >
                
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300 ${
                    mech.color === 'blue' ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400' :
                    mech.color === 'orange' ? 'bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400' :
                    'bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400'
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  {/* Pulsing Status Badge */}
                  <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-bold font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Active
                    </span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                  {mech.title}
                </h3>
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 font-mono">
                  {mech.scope}
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                  {mech.desc}
                </p>

                {/* Action Buttons Container */}
                <div className="space-y-3 border-t border-slate-100 dark:border-slate-900 pt-6 mt-auto">
                  
                  {/* Audit Simulator Button */}
                  {auditState === 'idle' && (
                    <button
                      onClick={() => runAudit(key)}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 transition-colors"
                    >
                      <RefreshCw className="w-4 h-4 text-orange-500" />
                      Run Progress Audit
                    </button>
                  )}

                  {auditState === 'loading' && (
                    <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-850 p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold font-mono text-orange-500 flex items-center gap-1.5 animate-pulse">
                          <Activity className="w-3.5 h-3.5 animate-spin" />
                          Auditing...
                        </span>
                        <span className="text-[10px] font-bold font-mono text-slate-500">
                          {progress}%
                        </span>
                      </div>
                      <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-2">
                        <div 
                          className="h-full bg-orange-500 transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {logMsg}
                      </p>
                    </div>
                  )}

                  {auditState === 'completed' && (
                    <div className="bg-emerald-500/10 dark:bg-emerald-950/20 border border-emerald-500/20 dark:border-emerald-500/30 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-3">
                        <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                        <span className="text-xs font-bold text-slate-900 dark:text-emerald-300">
                          Governance Audit Verified
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-2.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-500 dark:text-slate-400 font-medium">Bilateral Score:</span>
                          <span className="text-slate-900 dark:text-white font-extrabold flex items-center gap-1 font-mono">
                            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                            {mech.metrics.score}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-500 dark:text-slate-400 font-medium">Active Trackers:</span>
                          <span className="text-slate-900 dark:text-white font-bold font-mono">
                            {mech.metrics.activeTrackers}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] border-t border-slate-200/50 dark:border-slate-800/50 pt-2 mt-1">
                          <span className="text-slate-500 dark:text-slate-400 font-medium">Next Milestone:</span>
                          <span className="text-slate-900 dark:text-white font-bold flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-orange-500" />
                            {mech.metrics.nextEvent}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => runAudit(key)}
                        className="mt-3 w-full text-center text-[10px] font-bold text-orange-600 dark:text-orange-400 hover:underline"
                      >
                        Re-run Audit
                      </button>
                    </div>
                  )}

                  {/* Toggle Workgroups Expand Details */}
                  <button
                    onClick={() => toggleExpand(key)}
                    className="w-full flex items-center justify-between py-2 px-3 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors"
                  >
                    <span>{isExpanded ? "Hide Working Groups" : "Show Working Groups"}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {/* Expanded Working Groups list */}
                  {isExpanded && (
                    <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-900 animate-fade-in">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-1.5">
                        <Database className="w-3 h-3" />
                        Constituent Working Groups
                      </div>
                      {mech.workgroups.map((wg, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center justify-between bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-2.5 rounded-lg text-xs"
                        >
                          <span className="text-slate-700 dark:text-slate-300 font-semibold truncate max-w-[190px]">
                            {wg.name}
                          </span>
                          <span className="text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 shrink-0">
                            {wg.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

