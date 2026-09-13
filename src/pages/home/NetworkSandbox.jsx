// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function NetworkSandbox() {
//   const navigate = useNavigate();
//   const [selectedService, setSelectedService] = useState('authorisation');
//   const [terminalOutput, setTerminalOutput] = useState(null);
//   const [pingTime, setPingTime] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       navigate('/auth', { replace: true });
//     }
//   }, [navigate]);

//   // Grouped operational endpoints mirroring your ledger & gateway framework
//   const services = {
//     authorisation: [
//       { name: "OpenID Provider Metadata", method: "GET", path: "/.well-known/openid-configuration" },
//       { name: "OpenID Provider Public Keys (JWKS)", method: "GET", path: "/v1/auth/jwks" },
//       { name: "Presentation Definition Requirements", method: "POST", path: "/v1/auth/presentation-definitions" },
//       { name: "Token Endpoint", method: "POST", path: "/v1/auth/token" }
//     ],
//     registries: [
//       { name: "DID Registry", method: "POST", path: "/v1/did/register" },
//       { name: "Ledger Broadcast", method: "POST", path: "/v1/ledger/block" },
//       { name: "Timestamp Notarisation", method: "PUT", path: "/v1/timestamp/seal" },
//       { name: "Trusted Contracts Registry", method: "GET", path: "/v1/registry/contracts" },
//       { name: "Trusted Issuers Registry", method: "GET", path: "/v1/registry/issuers" },
//       { name: "Trusted Policies Registry", method: "POST", path: "/v1/registry/policies" },
//       { name: "Trusted Schemas Registry", method: "GET", path: "/v1/registry/schemas" }
//     ],
//     tracking: [
//       { name: "Track & Trace Event", method: "POST", path: "/v1/tracking/events" },
//       { name: "Verifiable Audit Trail", method: "GET", path: "/v1/tracking/audit/mock-asset-101" }
//     ]
//   };

//   const handleExecute = async (endpoint) => {
//     setLoading(true);
//     setTerminalOutput("// Connecting to remote core gateway infrastructure...");
    
//     const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:1337';
//     const token = localStorage.getItem('token');
//     const startTime = performance.now();

//     try {
//       const response = await fetch(`${API_BASE}${endpoint.path}`, {
//         method: endpoint.method,
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       const data = await response.json();
//       const endTime = performance.now();
      
//       setPingTime((endTime - startTime).toFixed(0));
//       setTerminalOutput(JSON.stringify({
//         status: response.status,
//         statusText: response.statusText,
//         headers: { "content-type": "application/json" },
//         payload: data
//       }, null, 2));
//     } catch (err) {
//       setPingTime(null);
//       setTerminalOutput(JSON.stringify({
//         error: "GATEWAY_TIMEOUT",
//         message: "Failed to establish a handshake connection with the infrastructure node.",
//         target: `${API_BASE}${endpoint.path}`
//       }, null, 2));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
//       {/* 🧭 Top Context Header Bar */}
//       <header className="bg-slate-900 border-b border-slate-800 px-8 py-4 flex justify-between items-center">
//         <div>
//           <h1 className="text-lg font-bold tracking-wide text-white">EU-India Bilateral Member Corridor</h1>
//           <p className="text-xs text-slate-400">Verified Portal for Trade Infrastructure, Registries & Track-and-Trace Systems</p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
//             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
//             <span className="text-xs font-mono text-slate-300">Institutional Node Active</span>
//           </div>
//           <button
//             onClick={() => navigate('/')}
//             className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
//           >
//             ← Main Forum
//           </button>
//           <button
//             onClick={() => {
//               localStorage.clear();
//               navigate('/auth');
//             }}
//             className="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-900/40 hover:bg-rose-800/60 text-rose-300 border border-rose-700/50 transition-colors"
//           >
//             Log Out
//           </button>
//         </div>
//       </header>

//       {/* 🖥️ Main Console Split Layout Container */}
//       <div className="flex-1 flex overflow-hidden">
        
//         {/* 📑 Left Sidebar Endpoint Controls Selector */}
//         <div className="w-96 bg-slate-900/50 border-r border-slate-800 p-6 flex flex-col gap-6 overflow-y-auto">
//           <div>
//             <label className="text-xs font-bold text-slate-400 tracking-wider uppercase block mb-2">Bilateral Service Corridor</label>
//             <select 
//               value={selectedService} 
//               onChange={(e) => { setSelectedService(e.target.value); setTerminalOutput(null); setPingTime(null); }}
//               className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-500"
//             >
//               <option value="authorisation">🔑 Authorisation (OIDC & Credentials)</option>
//               <option value="registries">🗂️ Trusted Registries & Ledger</option>
//               <option value="tracking">📦 Track & Trace Systems</option>
//             </select>
//           </div>

//           <div className="flex-1 space-y-3">
//             <label className="text-xs font-bold text-slate-400 tracking-wider uppercase block">Verified Operations & Services</label>
//             {services[selectedService].map((ep, idx) => (
//               <div key={idx} className="bg-slate-900 border border-slate-800/80 p-3.5 rounded-lg flex flex-col gap-2.5 hover:border-slate-700 transition-colors">
//                 <div>
//                   <h4 className="text-sm font-semibold text-white truncate">{ep.name}</h4>
//                   <div className="flex items-center gap-1.5 font-mono text-[11px] mt-1 text-slate-400">
//                     <span className={`font-bold px-1.5 py-0.5 rounded ${ep.method === 'GET' ? 'bg-sky-500/10 text-sky-400' : ep.method === 'POST' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
//                       {ep.method}
//                     </span>
//                     <span className="truncate">{ep.path}</span>
//                   </div>
//                 </div>
//                 <button
//                   disabled={loading}
//                   onClick={() => handleExecute(ep)}
//                   className="w-full text-center bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 text-white font-mono text-xs font-bold py-1.5 rounded transition-all shadow-sm"
//                 >
//                   {loading ? 'Transmitting...' : 'Dispatch Request ⚡'}
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* 💻 Right Side Full-Window Live Code Stream Buffer */}
//         <div className="flex-1 bg-black p-6 flex flex-col gap-4 relative overflow-hidden">
//           <div className="flex justify-between items-center text-xs font-mono text-slate-500 border-b border-slate-900 pb-3">
//             <span>🏛️ LIVE BILATERAL DATA & AUDIT STREAM LOGS</span>
//             {pingTime && <span className="text-emerald-500 font-bold">Latency: {pingTime}ms</span>}
//           </div>
//             {pingTime && <span className="text-emerald-500 font-bold">Latency: {pingTime}ms</span>}
//           </div>

//           <div className="flex-1 overflow-auto font-mono text-xs leading-relaxed text-emerald-400 whitespace-pre">
//             {terminalOutput ? (
//               <pre className="whitespace-pre-wrap">{terminalOutput}</pre>
//             ) : (
//               <span className="text-slate-700 italic"> Awaiting call execution sequence maps... Select a gateway to begin network streams.</span>
//             )}
//           </div>
          
//           {terminalOutput && (
//             <button 
//               onClick={() => { setTerminalOutput(null); setPingTime(null); }}
//               className="absolute bottom-6 right-6 bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-mono font-bold px-3 py-1.5 rounded border border-slate-800"
//             >
//               Clear Console
//             </button>
//           )}
//         </div>

//       </div>
//   );
// }
