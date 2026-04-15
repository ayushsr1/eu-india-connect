import { useState } from "react";
import { ChevronRight } from "lucide-react";

export function Accordion({ items, className = "", defaultOpenIndex = null, openIndex: controlledOpenIndex, onChange }) {
  const [internalOpen, setInternalOpen] = useState(defaultOpenIndex);
  
  const isControlled = controlledOpenIndex !== undefined;
  const open = isControlled ? controlledOpenIndex : internalOpen;

  const handleToggle = (index) => {
    const newVal = open === index ? null : index;
    if (!isControlled) {
      setInternalOpen(newVal);
    }
    if (onChange) {
      onChange(newVal);
    }
  };

  return (
    <div className={`flex flex-col border border-border rounded-xl overflow-hidden bg-white ${className}`}>
      {items.map((item, i) => (
        <div key={i} className={`border-b last:border-b-0 border-border ${open === i ? "bg-orange-50/50" : ""}`}>
          <button
            onClick={() => handleToggle(i)}
            className={`w-full text-left flex items-center justify-between transition-all duration-200 ${
              open === i ? "bg-orange-50" : "hover:bg-slate-50"
            }`}
            style={{ minHeight: "68px" }}
          >
            <div className="px-6 py-4 flex flex-col justify-center flex-1">
              <div className="flex items-center gap-3">
                {item.number && (
                  <span className={`font-mono text-xs ${open === i ? "text-orange-600 font-semibold" : "text-gray-400"}`}>
                    {String(item.number).padStart(2, "0")}
                  </span>
                )}
                {item.number && <div className="w-px h-6 bg-border mx-2 hidden sm:block" />}
                <span className={`text-base font-semibold tracking-tight transition-colors ${
                  open === i ? "text-orange-600" : "text-gray-900"
                }`}>
                  {item.title}
                </span>
              </div>
              {item.subtitle && (
                <span className="text-xs font-mono tracking-widest uppercase text-gray-400 mt-1 sm:ml-[4.5rem]">
                  {item.subtitle}
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-4 px-5">
              {item.badge && (
                <span className={`hidden sm:inline-block font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-full border ${item.badgeStyle || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
                  {item.badge}
                </span>
              )}
              <ChevronRight
                className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${
                  open === i ? "rotate-90 text-orange-500" : ""
                }`}
              />
            </div>
          </button>
          
          {/* Expanded Content */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              open === i ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="p-6 border-t border-border bg-slate-50/50">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordion;
