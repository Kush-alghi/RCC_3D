import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath } from 'react-katex';
import { Hash, Minimize2, ShieldCheck } from 'lucide-react';

const SlabDesignStudy = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'procedures' | 'detailing'>('theory');

  const SlabTypesVisual = () => (
    <div className="grid grid-cols-2 gap-4 my-2">
      <svg viewBox="0 0 200 120" className="bg-white rounded border border-blue-100 p-2">
        <text x="100" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#2870c8">One-Way Slab</text>
        <path d="M 40,40 Q 100,50 160,40" fill="none" stroke="#2870c8" strokeWidth="2" />
        <path d="M 40,80 Q 100,90 160,80" fill="none" stroke="#2870c8" strokeWidth="2" />
        <line x1="40" y1="40" x2="40" y2="80" stroke="#3a2a1a" strokeWidth="1" />
        <line x1="160" y1="40" x2="160" y2="80" stroke="#3a2a1a" strokeWidth="1" />
        <text x="100" y="105" textAnchor="middle" fontSize="7" fill="#5a4030">ly/lx {'>'} 2 | Cylindrical Deflection</text>
      </svg>
      <svg viewBox="0 0 200 120" className="bg-white rounded border border-indigo-100 p-2">
        <text x="100" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4338ca">Two-Way Slab</text>
        <path d="M 40,40 Q 100,60 160,40 M 40,80 Q 100,100 160,80 M 40,40 Q 20,60 40,80 M 160,40 Q 180,60 160,80" fill="#4338ca10" stroke="#4338ca" strokeWidth="1" strokeDasharray="2,1" />
        <path d="M 50,50 Q 100,70 150,50" fill="none" stroke="#4338ca" strokeWidth="1.5" />
        <path d="M 100,50 Q 110,65 100,75" fill="none" stroke="#4338ca" strokeWidth="1.5" />
        <text x="100" y="105" textAnchor="middle" fontSize="7" fill="#5a4030">ly/lx ≤ 2 | Dish/Saucer Deflection</text>
      </svg>
    </div>
  );

  const SlabReinforcementVisual = () => (
    <svg viewBox="0 0 400 140" className="w-full bg-[#fdf8f2] rounded-lg border border-[#cdc0aa] p-2 my-2 shadow-inner">
       <rect x="50" y="40" width="300" height="40" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1.2" />
       <line x1="60" y1="72" x2="340" y2="72" stroke="#cc2828" strokeWidth="2" />
       {[70, 100, 130, 160, 190, 220, 250, 280, 310, 330].map(cx => <circle key={cx} cx={cx} cy={72} r="2.5" fill="#cc2828" />)}
       {[65, 95, 125, 155, 185, 215, 245, 275, 305, 335].map(cx => <circle key={cx} cx={cx} cy={65} r="3" fill="#2870c8" />)}
       <g transform="translate(60, 100)">
         <line x1="0" y1="0" x2="15" y2="0" stroke="#cc2828" strokeWidth="2" />
         <text x="20" y="3" fontSize="7.5" fill="#3a2a1a">Main Tension Steel (Shorter Span)</text>
         <circle cx="150" cy="0" r="3" fill="#2870c8" />
         <text x="158" y="3" fontSize="7.5" fill="#3a2a1a">Distribution Bars (Longer Span)</text>
       </g>
       <text x="200" y="25" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#7a4820">Typical Reinforcement Detailing (IS 456)</text>
    </svg>
  );

  const TwoWayStripsVisual = () => (
    <svg viewBox="0 0 400 220" className="w-full bg-white rounded-lg border border-indigo-100 p-4 my-2 shadow-sm">
       <rect x="80" y="40" width="240" height="140" fill="#4338ca08" stroke="#4338ca" strokeWidth="1" strokeDasharray="4,2" />
       <text x="200" y="115" textAnchor="middle" fontSize="9" fill="#4338ca" fontWeight="bold">Middle Strip (3/4 lx or 3/4 ly)</text>
       <rect x="40" y="40" width="40" height="140" fill="#94a3b810" stroke="#64748b" strokeWidth="0.8" />
       <rect x="320" y="40" width="40" height="140" fill="#94a3b810" stroke="#64748b" strokeWidth="0.8" />
       <rect x="80" y="10" width="240" height="30" fill="#94a3b810" stroke="#64748b" strokeWidth="0.8" />
       <rect x="80" y="180" width="240" height="30" fill="#94a3b810" stroke="#64748b" strokeWidth="0.8" />
       <text x="60" y="110" textAnchor="middle" fontSize="7" fill="#64748b" transform="rotate(-90, 60, 110)">Edge Strip (1/8 lx)</text>
       <text x="340" y="110" textAnchor="middle" fontSize="7" fill="#64748b" transform="rotate(90, 340, 110)">Edge Strip (1/8 lx)</text>
       <text x="200" y="30" textAnchor="middle" fontSize="7" fill="#64748b">Edge Strip (1/8 ly)</text>
       <text x="200" y="200" textAnchor="middle" fontSize="7" fill="#64748b">Edge Strip (1/8 ly)</text>
       <text x="200" y="10" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2a1a">Two-Way Slab Mesh Zoning</text>
    </svg>
  );

  const TorsionCornerVisual = () => (
    <svg viewBox="0 0 400 160" className="w-full bg-white rounded-lg border border-amber-100 p-2 my-2 shadow-sm">
       <rect x="150" y="30" width="100" height="100" fill="#fdf8f2" stroke="#3a2a1a" strokeWidth="1.5" />
       {[50, 70, 90, 110].map(y => <line key={y} x1="150" y1={y} x2="250" y2={y} stroke="#cc2828" strokeWidth="1.2" />)}
       {[170, 190, 210, 230].map(x => <line key={x} x1={x} y1="30" x2={x} y2="130" stroke="#cc2828" strokeWidth="1.2" />)}
       <path d="M 160,40 Q 200,60 240,40" fill="none" stroke="orange" strokeWidth="2" strokeDasharray="3,2" />
       <text x="200" y="85" textAnchor="middle" fontSize="8" fill="#7a4820" fontWeight="bold">Torsion Mesh (lx/5)</text>
       <text x="200" y="20" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2a1a">Restrained Corner Torsion Steel (3/4 Ast)</text>
       <text x="200" y="150" textAnchor="middle" fontSize="7" fill="#5a4030" fontStyle="italic">Prevents Uplift at Discontinuous Edges</text>
    </svg>
  );

  return (
    <div className="flex h-full bg-[#fdf8f2] rounded-xl border border-[#d8cebb] overflow-hidden">
      <div className="w-16 sm:w-48 bg-[#e8e0d0] border-r-2 border-[#d0c0a0] flex flex-col shrink-0">
        <div className="p-4 border-b border-[#d0c0a0] hidden sm:block">
          <h3 className="text-[10px] font-bold text-[#7a4820] uppercase tracking-widest">Slab Sections</h3>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-1 sm:p-2 gap-1">
          {[
            { id: 'theory', label: 'Theory', icon: Hash },
            { id: 'procedures', label: 'Procedures', icon: Minimize2 },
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
          {activeTab === 'theory' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-[#3a2a1a]">7.1 Classification & Theory</h3>
              <SlabTypesVisual />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
                  <p className="text-[10px] font-bold text-blue-900 mb-2 uppercase">One-Way Slab (<InlineMath math="l_y/l_x > 2" />)</p>
                  <ul className="text-[9px] text-blue-800 space-y-1.5 leading-tight">
                    <li>• Load shared primarily by shorter direction.</li>
                    <li>• Bending forms a <strong>cylindrical</strong> surface.</li>
                    <li>• Main steel along shorter span; distribution perpendicular.</li>
                  </ul>
                </div>
                <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl">
                  <p className="text-[10px] font-bold text-indigo-900 mb-2 uppercase">Two-Way Slab (<InlineMath math="l_y/l_x \le 2" />)</p>
                  <ul className="text-[9px] text-indigo-800 space-y-1.5 leading-tight">
                    <li>• Load shared by both directions.</li>
                    <li>• Bending forms a <strong>dish/saucer</strong> shape.</li>
                    <li>• Main steel in both directions.</li>
                  </ul>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-[9.5px] font-bold text-gray-700 mb-1">Grashoff-Rankine's Theory</p>
                <div className="flex gap-4 items-center justify-center bg-white p-2 rounded">
                  <InlineMath math="w_x = w \left( \frac{l_y^4}{l_x^4 + l_y^4} \right)" />
                  <InlineMath math="w_y = w \left( \frac{l_x^4}{l_x^4 + l_y^4} \right)" />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'procedures' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
               <h3 className="text-sm font-bold text-[#3a2a1a]">Design Procedures</h3>
               <div className="space-y-4">
                  <div className="p-3 bg-amber-50/30 border border-amber-100 rounded-lg">
                    <p className="text-[10px] font-bold text-amber-900 mb-2 uppercase border-b border-amber-100 pb-1">1. Effective Depth (d)</p>
                    <div className="grid grid-cols-3 gap-2 text-center text-[9px]">
                       <div className="p-1.5 bg-white border rounded">Cantilever: 7</div>
                       <div className="p-1.5 bg-white border rounded">Supported: 20-25</div>
                       <div className="p-1.5 bg-white border rounded">Continuous: 26-30</div>
                    </div>
                  </div>
                  <div className="p-3 bg-amber-50/30 border border-amber-100 rounded-lg">
                    <p className="text-[10px] font-bold text-amber-900 mb-2 uppercase border-b border-amber-100 pb-1">2. Moments</p>
                    <div className="grid grid-cols-2 gap-2 text-[8.5px]">
                       <div className="p-2 bg-white border rounded">One-Way: Rect. Strip (1m width)</div>
                       <div className="p-2 bg-white border rounded">Two-Way: αx, αy Coefficients</div>
                    </div>
                  </div>
                  <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-lg">
                     <p className="text-[10px] font-bold text-emerald-900 uppercase">3. Min Reinforcement</p>
                     <p className="text-[9px] text-emerald-800">0.12% of Gross Area (HYSD) or 0.15% (Mild Steel).</p>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'detailing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-[#3a2a1a]">7.2 Slab Detailing Standards</h3>
              <SlabReinforcementVisual />
              <div className="grid grid-cols-2 gap-2">
                 <div className="p-3 bg-gray-50 border rounded-lg">
                    <p className="text-[9.5px] font-bold mb-1 uppercase">Spacing</p>
                    <p className="text-[8.5px]">Main: min(3d, 300mm). Dist: min(5d, 450mm).</p>
                 </div>
                 <div className="p-3 bg-gray-50 border rounded-lg">
                    <p className="text-[9.5px] font-bold mb-1 uppercase">Curtailment</p>
                    <p className="text-[8.5px]">50% extended to support, remainder curtailed at 0.1lx.</p>
                 </div>
              </div>
              <TwoWayStripsVisual />
              <TorsionCornerVisual />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SlabDesignStudy;
