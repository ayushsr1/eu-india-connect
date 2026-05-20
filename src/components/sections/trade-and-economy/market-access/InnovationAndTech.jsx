import { Cpu, Rocket, Sun, Network, Brain } from "lucide-react";

export default function InnovationAndTech() {
  const innovations = [
    {
      title: "EU-India Startup Partnership",
      desc: "Creating a seamless cross-border venture capital corridor, allowing European investors direct access to India's thriving startup ecosystem.",
      icon: Rocket,
      color: "orange"
    },
    {
      title: "Advanced Semiconductors",
      desc: "Joint ventures securing the supply chain for advanced AI semiconductors, reducing mutual reliance on East Asian manufacturing.",
      icon: Cpu,
      color: "blue"
    },
    {
      title: "Large Language Models & NLP",
      desc: "Collaborative research frameworks for developing privacy-compliant, multi-lingual LLMs tailored to both European and Indian regulatory standards.",
      icon: Network,
      color: "green"
    },
    {
      title: "AI for Public Goods",
      desc: "Deploying joint AI solutions specifically targeted at massive public infrastructure scaling in healthcare, agriculture, and climate adaptation.",
      icon: Brain,
      color: "orange"
    },
    {
      title: "Clean Energy & ISA",
      desc: "Deep integration with the International Solar Alliance, bringing European green-tech to scale in India's massive renewable energy push.",
      icon: Sun,
      color: "blue"
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            Future-Proofing
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Innovation & <span className="aura-text">Deep Tech</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Beyond traditional goods, the agreement establishes a powerful research and development corridor focusing on the technologies of tomorrow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {innovations.map((item, idx) => {
            const Icon = item.icon;
            const spanClass = idx === 0 ? "lg:col-span-2" : "";
            
            return (
              <div key={idx} className={`aura-card bg-slate-50 p-8 hover:bg-white transition-colors ${spanClass}`}>
                <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center ${
                  item.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  item.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
