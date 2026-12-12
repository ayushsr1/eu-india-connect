"use client"
import { useState, useMemo, useEffect } from "react"
import SEO from "../../../src/components/common/SEO"
import cnData from "../../content/CN_Table.json"

const placeholders = [
  "Try: basmati rice 100630...",
  "Try: pharma tablets 300490...",
  "Try: auto components 870899...",
  "Try: cotton t-shirts 610910...",
  "Try: spices 090411 black pepper...",
  "Try: machinery parts 8483...",
  "Try: EV batteries 850760...",
  "Try: GPU 847180 processing units..."
]

export default function HSCodeFinder() {
  const [q, setQ] = useState("")
  const [toast, setToast] = useState("")

  const [phIndex, setPhIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setPhIndex((i) => (i + 1) % placeholders.length), 2500)
    return ()=>clearInterval(id)
  }, [])

  const results = useMemo(() => {
    if(!q || q.length < 2) return []
    const s = q.toLowerCase().replace(/\s/g,'')
    return cnData
    .filter(i => {
       const code = (i.c || "").replace(/\s/g,'').toLowerCase()
       const desc = (i.t || "").toLowerCase()
       return code.includes(s) || desc.includes(s)
     })
    .slice(0, 80)
  }, [q])

  const copy = (text, label) => {
    const clean = (text || "").replace(/\s/g,'')
    if(!clean) return
    navigator.clipboard.writeText(clean)
    setToast(`${label} ${clean} copied!`)
    setTimeout(() => setToast(""), 2500)
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <SEO
              title="EU-India HS Code Finder 2026 | CN8 & HS6 for FTA Trade"
              description="Search 15,000+ EU CN 2026 codes & India HS6 codes. Instant CN8 to HS6 converter for EU-India FTA 2026. Basmati, pharma, auto parts, textiles."
              canonical="https://euindiaconnect.com/misc/hs-codes"
            >
      </SEO>
            
      <div className="bg-gradient-to-r from-[#1a365d] to-[#2b6cb0] rounded-2xl p-6 md:p-8 text-white mb-6">
        <h1 className="text-3xl md:text-4xl font-bold">EU-India HS & CN Code Finder 2026</h1>
        <p className="opacity-90 mt-2">Search 15,000+ CN 2026 codes • HS6 for India FTA • Instant copy</p>
        <div className="relative mt-6">
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder={placeholders[phIndex]}

            className="w-full rounded-xl px-5 py-4 text-black text-lg outline-none shadow-xl"
          />
        </div>
        <p className="text-xs opacity-70 mt-3">{cnData.length} codes loaded</p>
      </div>

      <div className="grid gap-3">
        {q.length < 2 && (
          <div className="text-center py-16 text-gray-500">
            <p className="text-5xl mb-3">🔍</p>
            <p>Type product name or code to start</p>
          </div>
        )}

        {results.map(item => {
          const cnRaw = item.c || ""
          const cn = cnRaw.replace(/\s/g,'')
          const hs6 = cn.slice(0,6)
          return (
            <div key={cnRaw+item.t} className="group bg-white border rounded-xl p-4 hover:shadow-lg hover:border-blue-300 transition flex justify-between items-start">
              <div>
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="bg-blue-900 text-white px-2.5 py-1 rounded-md text-xs font-mono">CN8 {cn}</span>
                  <span className="bg-orange-100 text-orange-800 px-2.5 py-1 rounded-md text-xs font-mono">HS6 {hs6}</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-md text-">2026 ACTIVE</span>
                </div>
                <p className="mt-2 text-gray-800 font-medium">{item.t}</p>
                <p className="text-xs text-gray-500 mt-1">HS Chapter {hs6.slice(0,2)} • Use HS6 {hs6} for India, CN8 {cn} for EU</p>
              </div>
              <div className="flex gap-2 shrink-0 ml-4">
                <button onClick={()=>copy(cn, "CN")} className="text-xs px-3 py-2 bg-gray-900 text-white rounded-lg">Copy CN</button>
                <button onClick={()=>copy(hs6, "HS")} className="text-xs px-3 py-2 border rounded-lg hover:bg-gray-50">Copy HS</button>
              </div>
            </div>
          )
        })}
      </div>

      {q && results.length===0 && <p className="text-center py-10 text-gray-500">No code found for "{q}"</p>}

      {/* TOAST OUTSIDE MAP - FIX */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black text-white px-5 py-3 rounded-full text-sm shadow-2xl z-50">
          ✅ {toast}
        </div>
      )}
    </div>
  )
}