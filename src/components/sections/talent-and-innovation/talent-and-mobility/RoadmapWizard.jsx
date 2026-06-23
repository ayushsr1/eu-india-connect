import React, { useState } from 'react';
import { 
  Briefcase, 
  Users, 
  GraduationCap, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  ClipboardList, 
  CheckCircle2 
} from 'lucide-react';

export default function RoadmapWizard({ profilesData }) {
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
          btnActive: "bg-gradient-to-r from-emerald-600 to-teal-600 border-transparent text-white",
          btnHover: "hover:border-emerald-500 hover:text-emerald-400",
          text: "text-emerald-400",
          progressBg: "bg-emerald-500",
          ring: "ring-emerald-500/20",
          badgeBg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
        };
      case "orange":
        return {
          btnActive: "bg-gradient-to-r from-orange-600 to-amber-600 border-transparent text-white",
          btnHover: "hover:border-orange-500 hover:text-orange-400",
          text: "text-orange-400",
          progressBg: "bg-orange-500",
          ring: "ring-orange-500/20",
          badgeBg: "bg-orange-500/10 border-orange-500/30 text-orange-400"
        };
      default: // blue
        return {
          btnActive: "bg-gradient-to-r from-blue-600 to-indigo-600 border-transparent text-white",
          btnHover: "hover:border-blue-500 hover:text-blue-400",
          text: "text-blue-400",
          progressBg: "bg-blue-500",
          ring: "ring-blue-500/20",
          badgeBg: "bg-blue-500/10 border-blue-500/30 text-blue-400"
        };
    }
  };

  const colors = getProfileColors(profile.color);

  return (
    <section className="py-20 bg-slate-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-950/20 via-transparent to-slate-900 pointer-events-none" />
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Planning Tool
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Mobility Roadmap Wizard
          </h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto text-sm md:text-base font-semibold text-slate-400">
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
                className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 ${
                  isActive 
                    ? `${pColors.btnActive} shadow-xl shadow-slate-950/50 ring-4 ${pColors.ring}` 
                    : `border-slate-800 bg-slate-950/60 text-slate-400 hover:bg-slate-800 hover:text-white ${pColors.btnHover}`
                }`}
              >
                <div className={`p-3 rounded-xl mb-3 ${isActive ? 'bg-white/10 text-white' : 'bg-slate-900 text-slate-400'} transition-colors`}>
                  {key === "professional" && <Briefcase className="w-6 h-6" />}
                  {key === "researcher" && <Users className="w-6 h-6" />}
                  {key === "student" && <GraduationCap className="w-6 h-6" />}
                </div>
                <span className="font-black text-xs md:text-sm uppercase tracking-wider block">{data.title}</span>
                <span className={`text-[10px] uppercase font-bold mt-1.5 px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : pColors.badgeBg}`}>
                  {data.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Wizard Card */}
        <div className="bg-slate-950/80 backdrop-blur-md border border-slate-800/80 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-[440px] flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6 mb-8">
              <div>
                <span className={`text-xs font-black uppercase tracking-widest font-mono ${colors.text}`}>
                  Step {currentStep + 1} of 3: {step.title}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                  {profile.title}
                </h3>
              </div>
              {/* Step indicators */}
              <div className="flex gap-2">
                {[0, 1, 2].map((idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentStep(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === currentStep 
                        ? `${colors.progressBg} w-8` 
                        : idx < currentStep 
                          ? `${colors.progressBg} opacity-50 w-2.5` 
                          : 'bg-slate-800 w-2.5'
                    }`}
                    aria-label={`Go to step ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Step Content */}
            <div className="min-h-[160px] flex flex-col justify-center">
              {currentStep < 2 ? (
                <p className="text-slate-300 text-sm md:text-base font-semibold leading-relaxed">
                  {step.content}
                </p>
              ) : (
                <div className="w-full">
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
                          className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer select-none transition-all duration-350 ${
                            isChecked 
                              ? 'bg-slate-900/60 border-slate-700/80 text-white' 
                              : 'bg-slate-900/20 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40'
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
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-400 hover:bg-slate-900 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none text-xs md:text-sm font-extrabold uppercase tracking-wider"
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
  );
}
