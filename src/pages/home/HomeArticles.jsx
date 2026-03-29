import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const stories = [
  {
    company: "Siemens Energy",
    location: "Germany → Gujarat",
    quote: "The FTA's simplified rules helped us expand our renewable hub 40% faster. Now supplying across ASEAN from India.",
    impact: "340 new jobs • €50M investment"
  },
  {
    company: "Zerodha Tech",
    location: "Bangalore → Frankfurt",
    quote: "Mutual recognition of certifications let our team deploy in the EU within weeks. The digital trade chapter was game-changing.",
    impact: "First Indian fintech with EU banking license"
  },
  {
    company: "Dr. Priya Sharma",
    location: "IIT Delhi → TU Munich",
    quote: "The new visa pathway allowed me to move in 12 days. My EU-funded climate project now has seamless collaboration.",
    impact: "Horizon Europe grant recipient"
  }
];

export default function HomeArticles() {
  const [currentStory, setCurrentStory] = useState(0);

  // Auto-rotate stories
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % stories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-blue-950 to-indigo-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Success Stories */}
          <div>
            <span className="uppercase tracking-widest text-orange-400 text-sm font-medium">Real Momentum</span>
            <h2 className="text-4xl font-bold mt-3 mb-10">Stories from the FTA Frontier</h2>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 min-h-[340px] relative border border-white/10">
              {stories.map((story, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 p-10 transition-all duration-700 flex flex-col justify-center ${
                    idx === currentStory ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <h3 className="text-2xl font-semibold mb-2">{story.company}</h3>
                  <p className="text-orange-300 mb-6">{story.location}</p>
                  <p className="text-lg text-white/90 italic mb-8">"{story.quote}"</p>
                  <div className="text-emerald-400 font-medium flex items-center gap-2">
                    ↑ {story.impact}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Impact Stats */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold">FTA Impact Live</h3>
            
            <div className="space-y-10">
              <div>
                <div className="flex justify-between mb-3 text-sm">
                  <span>Bilateral Trade Growth</span>
                  <span className="font-bold text-orange-400">+23%</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full">
                  <div className="h-2 bg-orange-500 rounded-full w-[78%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-3 text-sm">
                  <span>New Sectors Unlocked</span>
                  <span className="font-bold text-orange-400">47</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full">
                  <div className="h-2 bg-orange-500 rounded-full w-[94%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-3 text-sm">
                  <span>Professionals Moving</span>
                  <span className="font-bold text-orange-400">18,432</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full">
                  <div className="h-2 bg-orange-500 rounded-full w-[62%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-20">
          <h3 className="text-3xl font-bold mb-4">Be part of the momentum</h3>
          <p className="text-white/70 mb-8">Join thousands already using this platform to navigate the FTA</p>
          <Link 
            to="/networks-tools" 
            className="inline-block bg-orange-600 hover:bg-orange-700 px-12 py-5 rounded-2xl text-lg font-medium transition"
          >
            Explore Networks & Tools →
          </Link>
        </div>
      </div>
    </section>
  );
}