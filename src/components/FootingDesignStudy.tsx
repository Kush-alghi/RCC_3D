import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath } from 'react-katex';
import { Layout, Maximize2, Activity, Layers, ShieldCheck, X, Zap } from 'lucide-react';

const FootingDesignStudy = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'isolated' | 'combined' | 'raft' | 'pile'>('theory');
  const [show3D, setShow3D] = useState(false);

  const FoundationVisual = () => (
    <svg viewBox="0 0 400 240" className="w-full bg-white rounded-xl border border-blue-100 p-6 my-2 shadow-sm">
      {/* Column */}
      <rect x="185" y="20" width="30" height="100" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
      
      {/* Footing Slab */}
      <rect x="100" y="120" width="200" height="40" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
      
      {/* Soil Pressure Arrows */}
      <g stroke="#2870c8" strokeWidth="1.5" markerEnd="url(#arrow-blue)">
        {[115, 140, 165, 190, 215, 240, 265, 285].map(x => (
          <line key={x} x1={x} y1="200" x2={x} y2="165" />
        ))}
      </g>
      <text x="200" y="220" textAnchor="middle" fontSize="10" fill="#2870c8" fontWeight="bold">Soil Reaction Pressure</text>

      {/* Critical Sections */}
      <line x1="185" y1="120" x2="185" y2="160" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,2" />
      <text x="135" y="105" fontSize="8" fill="#ef4444" fontWeight="bold">Critical B.M.</text>
      
      <line x1="215" y1="120" x2="215" y2="160" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4,2" />
      <text x="220" y="115" fontSize="8" fill="#a855f7" fontWeight="bold">1-Way Shear (at d)</text>

      <defs>
        <marker id="arrow-blue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2870c8"/></marker>
      </defs>
    </svg>
  );

  const PileCapVisual = () => (
    <svg viewBox="0 0 400 200" className="w-full bg-white rounded-xl border border-orange-100 p-4 my-2 shadow-sm">
      {/* Column */}
      <rect x="185" y="20" width="30" height="60" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
      {/* Cap */}
      <rect x="120" y="80" width="160" height="40" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
      {/* Piles */}
      {[140, 200, 260].map(x => (
        <rect key={x} x={x-8} y="120" width="16" height="60" fill="#d0c0a0" stroke="#3a2a1a" strokeWidth="1" />
      ))}
      <text x="200" y="195" textAnchor="middle" fontSize="9" fill="#9a7a58" fontWeight="bold">Pile Cap Detail (Min 300mm Tick)</text>
    </svg>
  );

  const ReinforcementVisual = () => (
    <svg viewBox="0 0 400 160" className="w-full bg-white rounded-lg border border-emerald-100 p-4 my-2 shadow-sm">
      {/* Footing Slab Side View */}
      <rect x="80" y="40" width="240" height="60" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
      {/* Bottom Rebars */}
      <line x1="90" y1="85" x2="310" y2="85" stroke="#cc2828" strokeWidth="2.5" />
      {[100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300].map(x => (
        <circle key={x} cx={x} cy="85" r="2.5" fill="#cc2828" stroke="#fff" strokeWidth="0.5" />
      ))}
      {/* Dowels */}
      <path d="M 188,20 L 188,92 L 150,92" fill="none" stroke="#4338ca" strokeWidth="2" />
      <path d="M 212,20 L 212,92 L 250,92" fill="none" stroke="#4338ca" strokeWidth="2" />
      
      <text x="200" y="125" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2a1a">Reinforcement Detailing (Slab & Dowels)</text>
      <text x="150" y="105" fontSize="7" fill="#4338ca" fontWeight="bold">Dowel Bars for Force Transfer</text>
      <text x="250" y="75" fontSize="7" fill="#cc2828" fontWeight="bold">Main Mesh</text>
    </svg>
  );

  return (
    <div className="flex h-full bg-[#fdf8f2] rounded-xl border border-[#d8cebb] overflow-hidden">
      <div className="w-16 sm:w-48 bg-[#e8e0d0] border-r-2 border-[#d0c0a0] flex flex-col shrink-0">
        <div className="p-4 border-b border-[#d0c0a0] hidden sm:block">
          <h3 className="text-[10px] font-bold text-[#7a4820] uppercase tracking-widest">Foundation Study</h3>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-1 sm:p-2 gap-1">
          {[
            { id: 'theory', label: 'Theory', icon: Layout },
            { id: 'isolated', label: 'Isolated/Spread', icon: Maximize2 },
            { id: 'combined', label: 'Combined', icon: Activity },
            { id: 'raft', label: 'Mat / Raft', icon: Layers },
            { id: 'pile', label: 'Pile Caps', icon: ShieldCheck },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-[#3a2a1a] shadow-sm font-bold border-l-4 border-amber-600'
                  : 'text-[#7a5a30] hover:bg-white/30'
              }`}
            >
              <tab.icon className={`w-4 h-4 shrink-0 ${activeTab === tab.id ? 'text-amber-600' : 'opacity-60'}`} />
              <span className="hidden sm:inline text-[9px] uppercase tracking-wider text-left">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar text-[#3a2a1a] bg-white/30">
        <AnimatePresence mode="wait">
          {activeTab === 'theory' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#3a2a1a]">Introduction to RC Foundations</h3>
                <span className="px-2 py-1 bg-blue-50 text-[8px] font-bold text-blue-700 rounded border border-blue-100 uppercase tracking-tighter italic">Sub-Structure Core</span>
              </div>
              
              <p className="text-[10px] text-[#5a4030] leading-relaxed italic border-l-4 border-blue-200 pl-3 bg-blue-50/20 p-3 rounded-r-lg">
                The foundation is the substructure whose primary purpose is to safely transmit the applied load effects (vertical forces, horizontal forces, and moments) from the superstructure to the underlying soil without exceeding the <strong>Safe Bearing Capacity (SBC)</strong>.
              </p>
              
              <FoundationVisual />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-blue-900 mb-2 uppercase flex items-center gap-2 italic">Essential Design Goals</p>
                   <ul className="text-[9px] text-[#5a4030] space-y-2">
                     <li className="flex gap-2"><span>•</span> <span>Ensure total and <strong>differential settlement</strong> remains within tolerable limits.</span></li>
                     <li className="flex gap-2"><span>•</span> <span>Maintain structural integrity against bending and shear stresses.</span></li>
                     <li className="flex gap-2"><span>•</span> <span>Provide stability against sliding, overturning, and uplift.</span></li>
                   </ul>
                </div>
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm text-[9px] text-[#5a4030] space-y-2">
                   <p className="text-[10px] font-bold text-blue-900 mb-1 uppercase italic">Foundation Classification</p>
                   <div className="bg-slate-50 p-2 rounded">
                     <p className="font-bold mb-1">1. Shallow Foundations</p>
                     <p className="text-[8px] opacity-80">(e.g., Isolated, Combined, Raft) where depth ≤ width.</p>
                   </div>
                   <div className="bg-slate-50 p-2 rounded">
                     <p className="font-bold mb-1">2. Deep Foundations</p>
                     <p className="text-[8px] opacity-80">(e.g., Piles, Wells) for weak surface strata.</p>
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-blue-900 mb-2 uppercase flex items-center gap-2 italic">Thickness Requirement</p>
                   <p className="text-[9px] text-blue-800 leading-tight italic">
                     Ref <strong>IS 456 Cl. 34.1.2</strong>: The thickness at the edge of the footing on soil shall not be less than <strong>150 mm</strong>. For foundations on piles, it is <strong>300 mm</strong>.
                   </p>
                </div>
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-amber-900 mb-2 uppercase italic">Soil Upward Pressure (pu)</p>
                   <div className="bg-amber-50 p-2 rounded mb-1 border border-amber-100 flex justify-center">
                     <InlineMath math="p_u = \frac{1.5 \times P}{L \times B}" />
                   </div>
                   <p className="text-[9px] text-amber-800 leading-tight italic">
                     Net soil pressure used for factored structural design of the concrete pad.
                   </p>
                </div>
              </div>
            </motion.div>
          )}
           {activeTab === 'isolated' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#3a2a1a]">Isolated & Spread Footing Design</h3>
                <span className="px-2 py-1 bg-amber-50 text-[8px] font-bold text-amber-700 rounded border border-amber-100 uppercase tracking-tighter italic">Common Foundation Types</span>
              </div>

              <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Zap className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-amber-900 uppercase italic">Structural Interactive Detail</p>
                    <p className="text-[9px] text-amber-800 italic">Inspect rebars, sloped concrete, and L-shoe anchorage in 3D.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShow3D(true)}
                  className="px-4 py-2 bg-amber-600 text-white text-[10px] font-bold uppercase rounded-lg shadow-md hover:bg-amber-700 transition-all active:scale-95"
                >
                  See Interactive Footing
                </button>
              </div>

              <div className="p-4 bg-white border border-red-100 rounded-xl shadow-sm">
                <p className="text-[10px] font-bold text-red-900 mb-2 uppercase">Core Classification & Behavior</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[9px] text-[#5a4030]">
                  <div className="p-3 bg-red-50/50 rounded border border-red-100">
                    <p className="font-bold mb-1 italic tracking-tight flex items-center gap-2">
                       <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span> 
                       Spread (Wall) Footing:
                    </p>
                    <p className="leading-relaxed">Used to support walls. Analyzed considering a <strong>1-meter longitudinal strip</strong>. Bends as a cantilever perpendicular to the wall face.</p>
                  </div>
                  <div className="p-3 bg-red-50/50 rounded border border-red-100">
                    <p className="font-bold mb-1 italic tracking-tight flex items-center gap-2">
                       <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span> 
                       Isolated Footing:
                    </p>
                    <p className="leading-relaxed">Provided for a <strong>single column</strong>. Analyzed as a cantilever slab sticking out in both directions. Proportioned such that <strong>overhangs beyond column faces are equal</strong>.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                 <div className="p-2 bg-red-50 border border-red-100 rounded-lg text-center">
                    <p className="text-[9px] font-bold text-red-900 mb-1">Bending Moment</p>
                    <p className="text-[8px] text-red-800 font-medium">Critical section at the <strong>face</strong> of the column or wall.</p>
                 </div>
                 <div className="p-2 bg-purple-50 border border-purple-100 rounded-lg text-center">
                    <p className="text-[9px] font-bold text-purple-900 mb-1">One-Way Shear</p>
                    <p className="text-[8px] text-purple-800 font-medium">Critical section at distance <strong>d</strong> from the column face.</p>
                 </div>
                 <div className="p-2 bg-indigo-50 border border-indigo-100 rounded-lg text-center">
                    <p className="text-[9px] font-bold text-indigo-900 mb-1">Two-Way (Punching)</p>
                    <p className="text-[8px] text-indigo-800 font-medium">Periphery at <strong>d/2</strong> from the column face (IS 456 Cl. 31.6).</p>
                 </div>
              </div>

              <div className="p-4 bg-[#fdf8f2] border border-[#d8cebb] rounded-xl">
                <h4 className="text-[10px] font-bold uppercase text-[#7a4820] mb-3 flex items-center gap-2 italic underline decoration-[#d8cebb] tracking-tight">Step-by-Step Design Procedure</h4>
                <ol className="text-[9px] text-[#5a4830] space-y-3 list-decimal pl-5 italic font-medium leading-relaxed">
                  <li><strong>Size Calculation:</strong> Area <InlineMath math="A = (P + W_{\text{footing}}) / SBC" />. <InlineMath math="W_{\text{footing}}" /> is assumed ≈ 10% of axial load $P$.</li>
                  <li><strong>Net Pressure (<InlineMath math="p_u" />):</strong> pu = Factored load / Provided area.</li>
                  <li><strong>Moment Analysis:</strong> Calculate <InlineMath math="M_u" /> at face. Solve depth using <InlineMath math="d = \sqrt{M_u / (Q \cdot b)}" />. <br/><span className="text-amber-800 bg-amber-50 px-1 rounded">(Note: Q = 0.138 <InlineMath math="f_{ck}" /> for Fe415)</span>.</li>
                  <li><strong>Shear Verification:</strong> Nominal shear <InlineMath math="\tau_v < \tau_c" />. For punching, <InlineMath math="\tau_{c,max} = 0.25 \sqrt{f_{ck}}" />.</li>
                  <li><strong>Force Transfer:</strong> Check bearing stress at column base (&asymp; 0.45 <InlineMath math="f_{ck}" />). Use reinforcement dowels for deficit.</li>
                </ol>
              </div>
            </motion.div>
          )}

          {activeTab === 'combined' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#3a2a1a]">Combined & Strap Footings</h3>
                <span className="px-2 py-1 bg-indigo-50 text-[8px] font-bold text-indigo-700 rounded border border-indigo-100 uppercase tracking-tighter italic">Proximity Solutions</span>
              </div>

              <p className="text-[10px] text-[#5a4030] leading-relaxed italic border-l-4 border-indigo-200 pl-3">
                Combined footings are provided when two or more columns are close together such that their individual footings overlap, or an exterior column is at the property line. 
              </p>
              
              <div className="p-4 bg-indigo-50/30 border border-indigo-100 rounded-xl">
                 <p className="text-[10px] font-bold text-indigo-900 mb-2 uppercase border-b border-indigo-100 pb-1 italic flex items-center gap-2 underline underline-offset-4 tracking-tight font-mono">Centroid Rule (Core Requirement)</p>
                 <p className="text-[9px] text-indigo-800 italic font-medium leading-relaxed">
                    The plan dimensions must be proportioned such that the <strong>centroid of the footing area coincides with the line of action of the resultant column loads</strong>. This ensures uniform soil pressure distribution.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="p-4 bg-white border border-indigo-100 rounded-xl shadow-sm">
                    <p className="text-[10px] font-bold text-indigo-900 mb-2 uppercase italic tracking-tighter">1. Longitudinal Behavior</p>
                    <p className="text-[9px] text-slate-600 leading-relaxed italic border-l-2 border-indigo-200 pl-2">
                       Acts as an <strong>inverted continuous beam</strong> supported by column reactions. Design considers sagging moment under columns and hogging (negative) moment between them.
                    </p>
                 </div>
                 <div className="p-4 bg-white border border-indigo-100 rounded-xl shadow-sm">
                    <p className="text-[10px] font-bold text-indigo-900 mb-2 uppercase italic tracking-tighter">2. Transverse Behavior</p>
                    <p className="text-[9px] text-slate-600 leading-relaxed italic border-l-2 border-indigo-200 pl-2">
                       The footing slab acts as a <strong>cantilever</strong> projecting out laterally from the main longitudinal beam/column strip.
                    </p>
                 </div>
              </div>

              <div className="p-4 bg-amber-50/20 border border-amber-200 rounded-xl">
                 <p className="text-[10px] font-bold text-amber-900 mb-2 uppercase italic tracking-widest text-center">Shape Selection Logic</p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[9px] italic font-medium text-amber-800">
                    <div className="p-2 bg-white rounded border border-amber-100 shadow-sm">
                      <strong>Rectangular:</strong> Preferred if heavily loaded column is internal or plenty of space exists on both ends.
                    </div>
                    <div className="p-2 bg-white rounded border border-amber-100 shadow-sm">
                      <strong>Trapezoidal:</strong> Used if outer column load is higher and boundary limits width at that end.
                    </div>
                 </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col items-center">
                 <p className="text-[9px] font-bold mb-2">Proportioning Rule (Rectangular)</p>
                 <InlineMath math="L = 2(x' + \bar{x})" />
                 <p className="text-[8px] mt-1 text-slate-500 italic">where <InlineMath math="x'" /> = boundary distance; <InlineMath math="\bar{x}" /> = resultant distance from the outer load.</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'raft' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#3a2a1a]">Mat (Raft) Foundation</h3>
                <span className="px-2 py-1 bg-emerald-50 text-[8px] font-bold text-emerald-700 rounded border border-emerald-100 uppercase tracking-tighter italic">Large Footprint Load</span>
              </div>

              <div className="p-4 bg-emerald-50/30 border border-emerald-100 rounded-xl">
                <p className="text-[10px] font-bold text-emerald-900 mb-2 uppercase italic flex items-center gap-2 underline underline-offset-4 tracking-tight"><Layers className="w-4 h-4" /> Structural Applicability</p>
                <p className="text-[9px] text-[#5a4030] leading-relaxed italic font-medium">
                  Used when soil has very low bearing capacity or when total required area for isolated footings exceeds <strong>50% of the building footprint</strong>. Acts as a single structural element that bridges soft pockets in soil.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-white border border-emerald-100 rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-emerald-900 mb-3 uppercase italic tracking-tighter underline">Conventional Rigid Method Procedure</p>
                   <ol className="text-[8px] text-[#5a4030] space-y-3 list-decimal pl-5 italic font-medium">
                      <li>Calculate total column load <InlineMath math="P_u" /> and find location of Resultant <InlineMath math="(X_R, Y_R)" />.</li>
                      <li>Compare with geometric CG <InlineMath math="(X_C, Y_C)" /> to find eccentricities <InlineMath math="e_x, e_y" />.</li>
                      <li>Determine base pressures at all corners:
                        <div className="my-3 bg-emerald-50 p-3 rounded flex justify-center border border-emerald-100 shadow-inner">
                          <InlineMath math="\sigma = \frac{P_u}{A} \pm \frac{M_y}{I_y}x \pm \frac{M_x}{I_x}y" />
                        </div>
                      </li>
                      <li>Check that maximum corner pressure <InlineMath math="\sigma_{max}" /> does not exceed SBC.</li>
                      <li>Design slab thickness to resist <strong>Punching Shear</strong> at heaviest column and Beam Shear.</li>
                   </ol>
                </div>
                
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl italic">
                   <p className="text-[9px] leading-relaxed text-slate-700">
                     <strong>Rigid vs Flexible Method:</strong> Rigid assumes infinite slab stiffness and linear pressure. The <strong>Flexible Model</strong> treats soil as individual springs (Winkler Foundation) for realistic structure behavior.
                   </p>
                </div>
              </div>

              <ReinforcementVisual />
            </motion.div>
          )}

          {activeTab === 'pile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#3a2a1a]">Pile Caps (Deep Foundation)</h3>
                <span className="px-2 py-1 bg-orange-50 text-[8px] font-bold text-orange-700 rounded border border-orange-100 uppercase tracking-tighter italic">Deep Strata Load Transfer</span>
              </div>

              <p className="text-[10px] text-[#5a4030] leading-relaxed italic border-l-4 border-orange-200 pl-3">
                Deep foundations (piles) are used when the top soil layers are weak. The <strong>Pile Cap</strong> is a structural concrete mat that transfers superstructure loads to the piles.
              </p>

              <PileCapVisual />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                 <div className="p-4 bg-orange-50/30 border border-orange-100 rounded-xl">
                    <p className="text-[10px] font-bold text-orange-900 mb-2 uppercase tracking-tight italic flex items-center gap-2"><Maximize2 className="w-4 h-4" /> Thickness Rule</p>
                    <p className="text-[9px] text-[#5a4030] font-medium leading-relaxed italic">
                      Ref <strong>IS 456 Cl. 34.1.2</strong>: The thickness at the edge above the tops of the piles shall <strong>not be less than 300 mm</strong>.
                    </p>
                 </div>
                 <div className="p-4 bg-orange-50/30 border border-orange-100 rounded-xl">
                    <p className="text-[10px] font-bold text-orange-900 mb-2 uppercase tracking-tight italic flex items-center gap-2"><Activity className="w-4 h-4" /> Structural Behavior</p>
                    <p className="text-[9px] text-[#5a4030] font-medium leading-relaxed italic">
                       Deep pile caps are analyzed using the <strong>Strut-and-Tie Model</strong> (D-regions). Shallow caps can be designed using Beam Theory.
                    </p>
                 </div>
              </div>

              <div className="p-4 bg-white border border-stone-200 rounded-xl shadow-sm">
                 <p className="text-[10px] font-bold text-stone-700 mb-3 uppercase italic flex items-center gap-2 underline decoration-stone-200 underline-offset-4">Performance Check Checklist</p>
                 <ul className="text-[9px] text-[#5a4030] space-y-3 italic font-medium">
                    <li className="flex gap-2"><span>•</span> <span><strong>Punching Shear (Column):</strong> Critical perimeter at <strong>d/2</strong> from the column face.</span></li>
                    <li className="flex gap-2"><span>•</span> <span><strong>Punching Shear (Pile):</strong> Critical perimeter around individual piles must be verified for concentrated reaction.</span></li>
                    <li className="flex gap-2"><span>•</span> <span><strong>Beam Shear & Flexure:</strong> Investigated similar to heavy thick slabs with piles as point supports.</span></li>
                 </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {show3D && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full h-full max-w-7xl bg-white rounded-2xl overflow-hidden relative shadow-2xl flex flex-col"
            >
              <div className="p-4 bg-[#241406] text-[#f5f0e8] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <Maximize2 className="w-5 h-5 text-amber-500" />
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-tight">Isolated Sloped Footing — Structural 3D Explorer</h2>
                    <p className="text-[8px] opacity-60 uppercase tracking-widest">Interactive Detailing Environment (IS 456-2000)</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShow3D(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 w-full bg-[#f0ebe0]">
                <iframe 
                  src="/outputs/rcc_isolated_footing_3d.html" 
                  className="w-full h-full border-none"
                  title="3D Footing Interaction"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

  );
};

export default FootingDesignStudy;
