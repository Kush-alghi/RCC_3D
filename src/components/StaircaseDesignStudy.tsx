import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath } from 'react-katex';
import { Minimize2, Calculator, ShieldCheck, Hash } from 'lucide-react';

const StaircaseDesignStudy = () => {
  const [activeTab, setActiveTab] = useState<'proportioning' | 'loading' | 'detailing'>('proportioning');

  const StaircaseVisual = () => (
    <svg viewBox="0 0 400 240" className="w-full bg-[#fdf8f2] rounded-xl border border-[#cdc0aa] p-4 my-2 shadow-inner">
      <defs>
        <marker id="arrow-head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#3a2a1a"/></marker>
      </defs>
      {/* Landing 1 */}
      <rect x="20" y="160" width="80" height="15" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1" />
      {/* Waist Slab */}
      <path d="M 100,160 L 260,60 L 270,76 L 110,176 Z" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1" />
      {/* Steps */}
      <g fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="0.8">
        <path d="M 100,160 H 120 V 147.5 H 100 Z" />
        <path d="M 120,147.5 H 140 V 135 H 120 Z" />
        <path d="M 140,135 H 160 V 122.5 H 140 Z" />
        <path d="M 160,122.5 H 180 V 110 H 160 Z" />
        <path d="M 180,110 H 200 V 97.5 H 180 Z" />
        <path d="M 200,97.5 H 220 V 85 H 200 Z" />
        <path d="M 220,85 H 240 V 72.5 H 220 Z" />
        <path d="M 240,72.5 H 260 V 60 H 240 Z" />
      </g>
      {/* Landing 2 */}
      <rect x="260" y="45" width="100" height="15" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1" />
      
      {/* Labels */}
      <text x="130" y="145" fontSize="7" fill="#c82020" transform="rotate(-32, 130, 145)">Waist Slab (D)</text>
      <line x1="50" y1="185" x2="50" y2="210" stroke="#3a2a1a" strokeWidth="0.8" strokeDasharray="2,2" />
      <line x1="330" y1="70" x2="330" y2="210" stroke="#3a2a1a" strokeWidth="0.8" strokeDasharray="2,2" />
      <line x1="50" y1="200" x2="330" y2="200" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arrow-head)" markerEnd="url(#arrow-head)" />
      <text x="190" y="212" textAnchor="middle" fontSize="8" fill="#3a2a1a" fontWeight="bold">Effective Span (E.S.)</text>
      
      {/* Detail highlight circle */}
      <circle cx="260" cy="65" r="25" fill="none" stroke="orange" strokeWidth="1.5" strokeDasharray="4,2" />
      <text x="290" y="85" fontSize="7.5" fill="orange" fontWeight="bold">Criticial Junction Detail</text>
    </svg>
  );

  const ReinforcementDetailVisual = () => (
    <svg viewBox="0 0 400 180" className="w-full bg-white rounded-lg border border-indigo-100 p-2 my-2 shadow-sm">
      {/* Landing to Flight Junction */}
      <path d="M 20,40 H 150 L 320,140" fill="none" stroke="#e0dcd0" strokeWidth="12" />
      
      {/* Landing bottom bars crossing to flight top */}
      <path d="M 20,45 H 120 L 280,140" fill="none" stroke="#2870c8" strokeWidth="1.5" />
      
      {/* Flight bottom bars crossing to landing top */}
      <path d="M 50,35 H 180 L 320,120" fill="none" stroke="#cc2828" strokeWidth="2" />
      
      <circle cx="150" cy="40" r="15" fill="none" stroke="#6a4020" strokeWidth="1" strokeDasharray="2,2" />
      <text x="120" y="25" fontSize="7" fill="#6a4020" fontWeight="bold">Re-entrant Corner (Crossing Pattern)</text>
      
      <text x="50" y="160" fontSize="7" fill="#cc2828" fontWeight="bold">Main Bottom Steel</text>
      <text x="250" y="25" fontSize="7" fill="#2870c8" fontWeight="bold">Landing Top Extension</text>
      <text x="200" y="175" textAnchor="middle" fontSize="8" fill="#3a2a1a" fontWeight="bold">Prevention of Concrete Spalling (IS 456 Annex D style)</text>
    </svg>
  );

  return (
    <div className="flex h-full bg-[#fdf8f2] rounded-xl border border-[#d8cebb] overflow-hidden">
      <div className="w-16 sm:w-48 bg-[#e8e0d0] border-r-2 border-[#d0c0a0] flex flex-col shrink-0">
        <div className="p-4 border-b border-[#d0c0a0] hidden sm:block">
          <h3 className="text-[10px] font-bold text-[#7a4820] uppercase tracking-widest">Staircase Study</h3>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-1 sm:p-2 gap-1">
          {[
            { id: 'proportioning', label: 'Proportioning', icon: Minimize2 },
            { id: 'loading', label: 'Load & E.S.', icon: Calculator },
            { id: 'detailing', label: 'Detailing', icon: ShieldCheck },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-[#3a2a1a] shadow-sm font-bold'
                  : 'text-[#7a5a30] hover:bg-white/30'
              }`}
            >
              <tab.icon className={`w-4 h-4 shrink-0 ${activeTab === tab.id ? 'text-[#3a2a1a]' : 'opacity-60'}`} />
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider text-left">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar text-[#3a2a1a] bg-white/30">
        <AnimatePresence mode="wait">
          {activeTab === 'proportioning' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-[#3a2a1a]">8.1 Geometrical Design (Proportioning)</h3>
                <p className="text-[10px] text-[#9a7a58]">Defining the physical dimensions for user safety and structural trial.</p>
              </div>
              
              <StaircaseVisual />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-[#7a4820] mb-2 uppercase border-b pb-1">Flight Geometrics</p>
                   <ul className="text-[9px] space-y-1.5 leading-tight text-[#5a4030]">
                     <li>• <strong>Level Diff:</strong> Floor Height / 2 (per flight)</li>
                     <li>• <strong>Risers (R):</strong> NR = flight height / R</li>
                     <li>• <strong>Treads (T):</strong> NT = NR - 1</li>
                     <li>• <strong>Safety Rule:</strong> <InlineMath math="T + 2R \approx 600" /> mm</li>
                   </ul>
                </div>
                <div className="p-3 bg-blue-50/30 border border-blue-100 rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-blue-900 mb-2 uppercase border-b border-blue-100 pb-1">Waist Slab Depth (d)</p>
                   <p className="text-[9px] text-blue-800 leading-relaxed mb-2">Based on Deflection Control:</p>
                   <div className="grid grid-cols-2 gap-2 text-center text-[8.5px]">
                      <div className="p-1.5 bg-white border rounded">Span/d = 20</div>
                      <div className="p-1.5 bg-white border rounded">50 mm / 1m Span</div>
                   </div>
                   <p className="text-[8px] mt-2 italic text-blue-700">Min D: 100mm (Normal) / 125mm (Earthquake).</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'loading' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-[#3a2a1a]">8.2 Load Calculation & Effective Span</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                  <p className="text-[10px] font-bold text-[#3a2a1a] mb-2 uppercase tracking-tight flex items-center gap-2">
                    <Hash className="w-4 h-4 text-blue-600" /> Effective Span (E.S.)
                  </p>
                  <p className="text-[9px] text-[#5a4030] leading-relaxed mb-3 italic">
                    Taken as center-to-center of supports. If landing length X or Y ≥ 1m, they are capped at 1m.
                  </p>
                  <div className="bg-[#f5f0e8] p-3 rounded-lg border border-[#cdc0aa] text-center">
                    <InlineMath math="E.S. = G + X_{limit} + Y_{limit}" />
                    <p className="text-[8px] mt-1 opacity-60">G: Going of flight | X, Y: Landing bearing/length</p>
                  </div>
                </div>

                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-amber-500">
                  <p className="text-[10px] font-bold text-[#7a4820] mb-3 uppercase">Dead Load Calculation (wDL)</p>
                  <div className="space-y-3">
                    <div className="bg-amber-50/50 p-2 rounded border border-amber-100 flex justify-between items-center">
                      <span className="text-[9px] font-bold">Waist Slab weight:</span>
                      <InlineMath math="w_v = \gamma_D \cdot D \cdot \frac{\sqrt{T^2 + R^2}}{T}" />
                    </div>
                    <div className="bg-amber-50/50 p-2 rounded border border-amber-100 flex justify-between items-center">
                      <span className="text-[9px] font-bold">Step Weight:</span>
                      <InlineMath math="w_{step} = \frac{1}{2} R \cdot T \cdot \gamma \cdot \frac{1}{T}" />
                    </div>
                  </div>
                  <div className="mt-3 p-2 bg-gray-50 rounded text-[10px] font-mono text-center">
                    w_total = w_slab + w_steps + w_finishes + w_live
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'detailing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-[#3a2a1a]">8.3 Reinforcement Detailing</h3>
              
              <ReinforcementDetailVisual />

              <div className="space-y-4">
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                  <p className="text-[10px] font-bold text-red-900 mb-2 uppercase flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" /> The Re-entrant Corner Rule
                  </p>
                  <p className="text-[9px] text-red-800 leading-relaxed italic">
                    Tension bars must <strong>not</strong> be bent around the inside corner. This results in outward resultant forces that cause concrete spalling (bursting failure).
                  </p>
                </div>

                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                  <p className="text-[10px] font-bold text-[#3a2a1a] mb-2 uppercase">Detailing Requirements</p>
                  <ul className="text-[9px] space-y-2 text-[#5a4030]">
                    <li className="flex gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#3a2a1a] mt-1 shrink-0" />
                      <span>Main reinforcement provided at the soffit (bottom) of waist slab.</span>
                    </li>
                    <li className="flex gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#3a2a1a] mt-1 shrink-0" />
                      <span>Bars from landing extend straight into top of flight (Crossing Pattern).</span>
                    </li>
                    <li className="flex gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#3a2a1a] mt-1 shrink-0" />
                      <span>Development length (Ld) must be ensured for all bar crossings.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StaircaseDesignStudy;
