import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath, BlockMath } from 'react-katex';
import { Hash, Activity, Minimize2, ShieldCheck, Zap, GitBranch, Maximize2, X } from 'lucide-react';

const ColumnDesignStudy = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'slenderness' | 'interaction' | 'detailing' | 'shear' | 'flowchart'>('theory');
  const [modalImg, setModalImg] = useState<{ src: string; title: string } | null>(null);

  const InteractionDiagramVisual = () => (
    <svg viewBox="0 0 400 300" className="w-full bg-white rounded-xl border border-indigo-100 p-6 my-2 shadow-sm">
      {/* Axes */}
      <line x1="60" y1="20" x2="60" y2="260" stroke="#3a2a1a" strokeWidth="1.5" markerEnd="url(#arrow-head)" />
      <line x1="60" y1="260" x2="360" y2="260" stroke="#3a2a1a" strokeWidth="1.5" markerEnd="url(#arrow-head)" />
      <text x="35" y="140" transform="rotate(-90, 35, 140)" fontSize="10" fontWeight="bold">Axial Load (Pu)</text>
      <text x="210" y="280" textAnchor="middle" fontSize="10" fontWeight="bold">Moment (Mu)</text>

      {/* The Interaction Curve */}
      <path 
        d="M 60,40 C 180,40 280,120 220,190 C 180,240 60,260 60,260" 
        fill="#4338ca10" 
        stroke="#4338ca" 
        strokeWidth="2.5" 
      />

      {/* Balanced Point */}
      <circle cx="230" cy="175" r="5" fill="#ef4444" />
      <text x="240" y="178" fontSize="9" fontWeight="bold" fill="#ef4444">Balanced Failure</text>

      {/* Zones */}
      <text x="130" y="100" fontSize="9" fill="#4338ca" fontWeight="bold">Compression Controlled</text>
      <text x="110" y="230" fontSize="9" fill="#4338ca" fontWeight="bold">Tension Controlled</text>

      {/* External Point (Unsafe) */}
      <circle cx="300" cy="80" r="4" fill="#666" />
      <text x="310" y="83" fontSize="8" fill="#666">Unsafe Zone</text>
      
      <text x="200" y="20" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3a2a1a">P-M Interaction Diagram (Failure Envelope)</text>
      <defs>
        <marker id="arrow-head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#3a2a1a"/></marker>
      </defs>
    </svg>
  );

  const BucklingVisual = () => (
    <svg viewBox="0 0 400 180" className="w-full bg-[#fdf8f2] rounded-xl border border-[#cdc0aa] p-4 my-2">
      {/* Fixed-Fixed */}
      <g transform="translate(60, 20)">
        <rect x="-10" y="0" width="20" height="4" fill="#3a2a1a" />
        <rect x="-10" y="140" width="20" height="4" fill="#3a2a1a" />
        <line x1="0" y1="4" x2="0" y2="140" stroke="#9a7a58" strokeWidth="2" />
        <path d="M 0,20 Q 20,72 0,124" fill="none" stroke="#2870c8" strokeWidth="1.5" strokeDasharray="4,2" />
        <text x="0" y="155" textAnchor="middle" fontSize="8" fontWeight="bold">le = 0.65L</text>
        <text x="0" y="-5" textAnchor="middle" fontSize="7" fill="#6a5040">Fixed-Fixed</text>
      </g>
      {/* Pin-Pin */}
      <g transform="translate(200, 20)">
        <circle cx="0" cy="0" r="3" fill="#3a2a1a" />
        <circle cx="0" cy="140" r="3" fill="#3a2a1a" />
        <line x1="0" y1="0" x2="0" y2="140" stroke="#9a7a58" strokeWidth="2" />
        <path d="M 0,0 Q 30,70 0,140" fill="none" stroke="#2870c8" strokeWidth="1.5" strokeDasharray="4,2" />
        <text x="0" y="155" textAnchor="middle" fontSize="8" fontWeight="bold">le = 1.0L</text>
        <text x="0" y="-5" textAnchor="middle" fontSize="7" fill="#6a5040">Pinned-Pinned</text>
      </g>
      {/* Cantilever */}
      <g transform="translate(340, 20)">
        <rect x="-10" y="140" width="20" height="4" fill="#3a2a1a" />
        <line x1="0" y1="0" x2="0" y2="140" stroke="#9a7a58" strokeWidth="2" />
        <path d="M 0,0 Q 40,70 0,140" fill="none" stroke="#2870c8" strokeWidth="1.5" strokeDasharray="4,2" />
        <text x="0" y="155" textAnchor="middle" fontSize="8" fontWeight="bold">le = 2.0L</text>
        <text x="0" y="-5" textAnchor="middle" fontSize="7" fill="#6a5040">Cantilever</text>
      </g>
    </svg>
  );

  const TieArrangementVisual = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-4">
       {[
         { title: "Standard 4-Bar", svg: (
           <g transform="translate(40, 40)">
             <rect x="-30" y="-30" width="60" height="60" fill="#fdfcfb" stroke="#3a2a1a" strokeWidth="1.5" />
             <rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#28a050" strokeWidth="1" />
             {[-26, 26].map(x => [-26, 26].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#cc2828" />))}
           </g>
         )},
         { title: "8-Bar Linked", svg: (
           <g transform="translate(40, 40)">
             <rect x="-30" y="-30" width="60" height="60" fill="#fdfcfb" stroke="#3a2a1a" strokeWidth="1.5" />
             <rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#28a050" strokeWidth="1" />
             <line x1="-26" y1="0" x2="26" y2="0" stroke="#28a050" strokeWidth="0.8" />
             {[-26, 0, 26].map(x => [-26, 26].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#cc2828" />))}
             {[-26, 26].map(x => <circle key={`${x}-0`} cx={0} cy={x} r="3" fill="#cc2828" />)}
           </g>
         )},
         { title: "Rect with Cross-tie", svg: (
           <g transform="translate(40, 40)">
             <rect x="-35" y="-25" width="70" height="50" fill="#fdfcfb" stroke="#3a2a1a" strokeWidth="1.5" />
             <rect x="-31" y="-21" width="62" height="42" fill="none" stroke="#28a050" strokeWidth="1" />
             <line x1="0" y1="-21" x2="0" y2="21" stroke="#28a050" strokeWidth="1" />
             {[-31, 0, 31].map(x => [-21, 21].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#cc2828" />))}
           </g>
         )},
         { title: "Circular Tied", svg: (
           <g transform="translate(40, 40)">
             <circle cx="0" cy="0" r="32" fill="#fdfcfb" stroke="#3a2a1a" strokeWidth="1.5" />
             <circle cx="0" cy="0" r="28" fill="none" stroke="#28a050" strokeWidth="1" />
             {[0, 60, 120, 180, 240, 300].map(a => <circle key={a} cx={28*Math.cos(a*Math.PI/180)} cy={28*Math.sin(a*Math.PI/180)} r="2.5" fill="#cc2828" />)}
           </g>
         )},
         { title: "Circular Spiral", svg: (
           <g transform="translate(40, 40)">
             <circle cx="0" cy="0" r="32" fill="#fdfcfb" stroke="#3a2a1a" strokeWidth="1.5" />
             <circle cx="0" cy="0" r="28" fill="none" stroke="#4338ca" strokeWidth="1.2" strokeDasharray="2,1" />
             {[0, 45, 90, 135, 180, 225, 270, 315].map(a => <circle key={a} cx={28*Math.cos(a*Math.PI/180)} cy={28*Math.sin(a*Math.PI/180)} r="2.5" fill="#cc2828" />)}
           </g>
         )},
         { title: "Diamond Tie", svg: (
           <g transform="translate(40, 40)">
             <rect x="-30" y="-30" width="60" height="60" fill="#fdfcfb" stroke="#3a2a1a" strokeWidth="1.5" />
             <rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#28a050" strokeWidth="0.8" />
             <path d="M 0,-26 L 26,0 L 0,26 L -26,0 Z" fill="none" stroke="#28a050" strokeWidth="1" />
             {[-26, 0, 26].map(x => [-26, 0, 26].map(y => (x!==0 || y!==0) && <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#cc2828" />))}
           </g>
         )}
       ].map((item, idx) => (
         <div key={idx} className="flex flex-col items-center p-2 bg-stone-50 rounded-lg border border-stone-100 shadow-sm">
           <svg viewBox="0 0 80 80" className="w-16 h-16">{item.svg}</svg>
           <span className="text-[7px] font-bold text-stone-600 mt-1 uppercase text-center">{item.title}</span>
         </div>
       ))}
    </div>
  );

  const DuctileDetailingVisual = () => (
    <svg viewBox="0 0 400 320" className="w-full bg-white rounded-xl border border-blue-100 p-4 my-2 shadow-sm">
      {/* Column Outline */}
      <rect x="180" y="20" width="40" height="280" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
      
      {/* Beams */}
      <rect x="40" y="80" width="140" height="40" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1" />
      <rect x="220" y="80" width="140" height="40" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1" />
      <rect x="40" y="240" width="140" height="40" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1" />
      <rect x="220" y="240" width="140" height="40" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1" />

      {/* Main Bar (Longitudinal) */}
      <line x1="188" y1="20" x2="188" y2="300" stroke="#cc2828" strokeWidth="1.5" />
      <line x1="212" y1="20" x2="212" y2="300" stroke="#cc2828" strokeWidth="1.5" />

      {/* L-Anchorage at top beam */}
      <path d="M 188,80 L 188,40 L 120,40" fill="none" stroke="#2870c8" strokeWidth="1.5" />
      <path d="M 212,80 L 212,40 L 280,40" fill="none" stroke="#2870c8" strokeWidth="1.5" />
      <text x="140" y="35" fontSize="8" fill="#2870c8" fontWeight="bold">6φ or 65mm min</text>

      {/* Confining Zones (lo) */}
      <rect x="180" y="40" width="40" height="40" fill="#28a05015" stroke="none" />
      <rect x="180" y="120" width="40" height="40" fill="#28a05015" stroke="none" />
      
      {/* Ties in Confining Zone (Denser) */}
      {[50, 60, 70, 130, 140, 150].map(y => (
        <line key={y} x1="180" y1={y} x2="220" y2={y} stroke="#28a050" strokeWidth="0.8" />
      ))}
      {/* Ties in Middle Zone (Wider) */}
      {[175, 205].map(y => (
        <line key={y} x1="180" y1={y} x2="220" y2={y} stroke="#28a050" strokeWidth="0.8" strokeDasharray="2,1" />
      ))}

      {/* Labels */}
      <g transform="translate(230, 60)">
        <text x="0" y="0" fontSize="8" fontWeight="bold" fill="#28a050">lo Zone (Confined)</text>
        <path d="M -5,0 L -20,0" stroke="#28a050" strokeWidth="0.5" fill="none" />
      </g>
      <g transform="translate(260, 140)">
        <text x="0" y="0" fontSize="7" fill="#666">Spacing ≤ hc/4 or 100mm</text>
      </g>
      
      <text x="310" y="115" fontSize="8" textAnchor="middle" fill="#3a2a1a">hc (Clear ht)</text>
      <line x1="290" y1="120" x2="330" y2="120" stroke="#3a2a1a" strokeWidth="0.5" />

      {/* Constraints text */}
      <rect x="250" y="190" width="120" height="50" rx="4" fill="#fff" stroke="#d8cebb" />
      <text x="255" y="202" fontSize="7" fontWeight="bold">lo exists at:</text>
      <text x="255" y="212" fontSize="6">• Lat. dimension of member</text>
      <text x="255" y="222" fontSize="6">• 1/6th of clear height (hc)</text>
      <text x="255" y="232" fontSize="6">• 450 mm</text>

      <text x="200" y="315" textAnchor="middle" fontSize="10" fontStyle="italic" fill="#555">Column-Beam Joint Ductile Detailing (IS 13920)</text>
    </svg>
  );

  return (
    <div className="flex h-full bg-[#fdf8f2] rounded-xl border border-[#d8cebb] overflow-hidden">
      <div className="w-16 sm:w-48 bg-[#e8e0d0] border-r-2 border-[#d0c0a0] flex flex-col shrink-0">
        <div className="p-4 border-b border-[#d0c0a0] hidden sm:block">
          <h3 className="text-[10px] font-bold text-[#7a4820] uppercase tracking-widest">Column Research</h3>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-1 sm:p-2 gap-1">
          {[
            { id: 'theory', label: 'Theory', icon: Hash },
            { id: 'slenderness', label: 'Slenderness', icon: Minimize2 },
            { id: 'interaction', label: 'Interaction', icon: Activity },
            { id: 'detailing', label: 'Detailing', icon: ShieldCheck },
            { id: 'shear', label: 'Shear/Ties', icon: Zap },
            { id: 'flowchart', label: 'Flowchart', icon: GitBranch },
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
              <h3 className="text-sm font-bold text-[#3a2a1a]">Section 9.1: Axial Compression Theory</h3>
              <p className="text-[10px] text-[#5a4030] leading-relaxed italic border-l-4 border-indigo-200 pl-3">
                Compression members are elements where the primary stress is axial compression. A "column" has an effective length {'>'} 3x its least lateral dimension.
              </p>
              
              <TieArrangementVisual />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-indigo-900 mb-2 uppercase flex items-center gap-2 italic">Design Capacity (Axial)</p>
                   <div className="bg-indigo-50 p-2 rounded mb-2">
                     <InlineMath math="P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}" />
                   </div>
                   <p className="text-[9px] text-indigo-800 leading-tight">
                     Valid for short columns where eccentricity <InlineMath math="e \le 0.05D" />. Note: Spiral columns enjoy a <strong>5% increase</strong> in capacity due to better confinement.
                   </p>
                </div>
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                   <p className="text-[10px] font-bold text-amber-900 mb-2 uppercase italic flex items-center gap-2">Minimum Eccentricity</p>
                   <div className="bg-amber-50 p-2 rounded mb-2">
                     <InlineMath math="e_{min} = \frac{L}{500} + \frac{D}{30} \ge 20mm" />
                   </div>
                   <p className="text-[9px] text-amber-800 leading-tight">
                     Covers accidental misalignment during construction. Every column must be designed for this minimum offset.
                   </p>
                </div>
              </div>

              <div className="p-4 bg-[#fdf8f2] border border-[#d8cebb] rounded-xl">
                <h4 className="text-[10px] font-bold uppercase text-[#7a4820] mb-2">Basic Assumptions (IS 456: Cl 39.1)</h4>
                <ul className="text-[9px] text-[#5a4030] space-y-2">
                  <li className="flex gap-2">
                    <span className="font-bold text-red-700">01.</span>
                    <span>Max compressive strain in concrete for axial load is taken as <strong>0.002</strong>.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-red-700">02.</span>
                    <span>Concrete in tension of eccentrically loaded column is assumed to share <strong>no load</strong>.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-red-700">03.</span>
                    <span>Max strain in extreme compression fiber for eccentricity: 
                      <span className="block mt-1 pl-2 border-l border-red-200 italic font-medium">
                        • 0.0035 (if NA is within section)<br/>
                        • 0.0035 - 0.75εc' (if NA is outside section)
                      </span>
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-[#fdf8f2] border border-[#d8cebb] rounded-xl">
                <h4 className="text-[10px] font-bold uppercase text-[#7a4820] mb-2">Member Classification</h4>
                <div className="grid grid-cols-2 gap-4 text-[9px]">
                  <div>
                    <span className="font-bold">Pedestal:</span> <InlineMath math="l_e / b \le 3" />
                  </div>
                  <div>
                    <span className="font-bold">Short Column:</span> <InlineMath math="l_e / b < 12" />
                  </div>
                  <div className="col-span-2 text-stone-500 italic border-t border-stone-200 pt-1 mt-1">
                    Columns fail by material crushing (Short) or lateral buckling (Slender/Long).
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'slenderness' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
               <h3 className="text-sm font-bold text-[#3a2a1a]">Slenderness & Buckling Control</h3>
               <BucklingVisual />
               
               <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                  <h4 className="text-[10px] font-bold uppercase text-indigo-900 mb-3">Effective Length (le) Determination</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[9px] font-bold text-indigo-800">Method 1: Standard Support Conditions</p>
                      <p className="text-[8px] text-indigo-700 leading-normal pl-2">
                        Idealized boundary conditions (Fixed, Pinned). Theoretical k for Fixed-Fixed is 0.5, but IS code recommends <strong>0.65</strong> for safety.
                      </p>
                    </div>
                    <div className="border-t border-indigo-50 pt-2">
                      <p className="text-[9px] font-bold text-indigo-800">Method 2: Frame Analysis (Wood's Charts)</p>
                      <p className="text-[8px] text-indigo-700 leading-normal pl-2">
                        Based on stiffness ratios <InlineMath math="\beta_1, \beta_2" /> at joints. Different curves exist for <strong>Braced frames</strong> (sway prevented) and <strong>Unbraced frames</strong> (free to sway).
                      </p>
                    </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-lg">
                    <p className="text-[10px] font-bold text-emerald-900 uppercase mb-1">Short Column</p>
                    <p className="text-[9px]"><InlineMath math="l_e/D < 12" />. Fails by material <strong>crushing</strong>.</p>
                  </div>
                  <div className="p-3 bg-red-50/50 border border-red-100 rounded-lg">
                    <p className="text-[10px] font-bold text-red-900 uppercase mb-1">Slender Column</p>
                    <p className="text-[9px]"><InlineMath math="l_e/D \ge 12" />. Fails by <strong>buckling</strong> (P-Delta effect).</p>
                  </div>
               </div>

               <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl">
                  <p className="text-[10px] font-bold text-gray-700 mb-2 uppercase italic flex items-center gap-2">
                    <Activity className="w-4 h-4 text-red-600" /> Additional Moment (Ma) for Slender Columns
                  </p>
                  <BlockMath math="M_{a} = \frac{P_u \cdot D}{2000} \left( \frac{l_{e}}{D} \right)^2 \cdot k" />
                  <p className="text-[9px] text-gray-600 italic mb-2">Reduction factor k prevents unrealistic moment values as P approaches Puz capacity:</p>
                  <div className="bg-white p-2 rounded border border-gray-100 flex justify-center">
                    <InlineMath math="k = \frac{P_{uz} - P_u}{P_{uz} - P_b} \le 1" />
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'interaction' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-[#3a2a1a]">Axial-Moment Interaction (P-M)</h3>
              <InteractionDiagramVisual />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                  <p className="text-[10px] font-bold text-red-900 uppercase mb-1 underline">Compression Controlled</p>
                  <p className="text-[8px] text-red-800 leading-relaxed">
                    Region above the balanced point. Failure is brittle, initiated by <strong>concrete crushing</strong> before steel yielding.
                  </p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <p className="text-[10px] font-bold text-blue-900 uppercase mb-1 underline">Tension Controlled</p>
                  <p className="text-[8px] text-blue-800 leading-relaxed">
                    Region below the balanced point. Failure is ductile, initiated by <strong>steel yielding</strong> followed by concrete crushing.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                 <div className="p-3 bg-white border border-indigo-100 rounded-lg shadow-sm">
                    <p className="text-[10px] font-bold text-[#3a2a1a] mb-1">Key Interaction Points</p>
                    <ul className="text-[8px] text-[#5a4030] space-y-1 pl-2">
                      <li>• <strong>Pure Axial:</strong> Top of curve (zero moment).</li>
                      <li>• <strong>Balanced Point:</strong> Peak moment capacity.</li>
                      <li>• <strong>Pure Flexure:</strong> Bottom of curve (zero axial load). Behavior like a beam.</li>
                    </ul>
                 </div>
                 <div className="p-3 bg-white border border-indigo-100 rounded-lg shadow-sm">
                    <p className="text-[10px] font-bold text-[#3a2a1a] mb-1">Biaxial Bending (Bresler's)</p>
                    <div className="text-[9px] text-[#5a4030] leading-relaxed">
                      For simultaneous X and Y bending, the load contour interaction is used. Designers use <strong>SP: 16</strong> pre-calculated charts based on <InlineMath math="d'/D" />.
                      <BlockMath math="\left( \frac{M_{ux}}{M_{ux1}} \right)^{\alpha_n} + \left( \frac{M_{uy}}{M_{uy1}} \right)^{\alpha_n} \le 1.0" />
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'detailing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-[#3a2a1a]">Detailing & Confinement Rules</h3>
              
              <div className="p-4 bg-[#fdfcfb] border border-stone-200 rounded-xl shadow-sm">
                <p className="text-[10px] font-bold text-stone-700 mb-2 uppercase italic flex items-center gap-2 underline underline-offset-4">
                  Ductile Reinforcement (IS 13920)
                </p>
                <DuctileDetailingVisual />
              </div>

              <div className="p-4 bg-white border border-stone-100 rounded-xl">
                 <p className="text-[10px] font-bold text-stone-700 mb-1 uppercase italic">Arrangement of Lateral Ties</p>
                 <TieArrangementVisual />
                 <p className="text-[8px] text-stone-500 italic border-l-2 border-stone-200 pl-2 mt-2">
                   Cross-ties must be provided if column size <InlineMath math="\ge 300mm" />. Internal ties provide lateral support to intermediate longitudinal bars when corner distance exceeds 75mm.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="p-3 bg-emerald-50/30 border border-emerald-100 rounded-xl">
                    <p className="text-[10px] font-bold text-emerald-900 mb-2 uppercase border-b border-emerald-100 pb-1 italic">Column Minimum Sizing</p>
                    <ul className="text-[9px] space-y-2 text-emerald-800">
                      <li>• <strong>General Min:</strong> 300 mm.</li>
                      <li>• <strong>Intermediate:</strong> ≥ 20 × φ_long_beam.</li>
                      <li>• <strong>Exterior:</strong> ≥ 15 × φ_long_beam.</li>
                      <li className="text-[8px] text-emerald-600 font-medium bg-emerald-100/50 p-1 rounded">Ensures proper development of beam-column joint bars.</li>
                    </ul>
                 </div>
                 <div className="p-3 bg-emerald-50/30 border border-emerald-100 rounded-xl">
                    <p className="text-[10px] font-bold text-emerald-900 mb-2 uppercase border-b border-emerald-100 pb-1 italic">Reinforcement Limits</p>
                    <ul className="text-[9px] space-y-1 text-emerald-800">
                      <li>• <strong>Steel Area:</strong> 0.8% - 6% of gross area.</li>
                      <li>• <strong>Min Diameter:</strong> 12mm bars.</li>
                      <li>• <strong>Pitch (sv):</strong> Least of (b, 16φ, 300mm).</li>
                      <li>• <strong>Anchorage:</strong> 6φ_v or 65mm min.</li>
                    </ul>
                 </div>
              </div>
              
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-lg">
                <p className="text-[10px] font-bold text-stone-700 mb-1 flex items-center gap-2 italic">
                  <ShieldCheck className="w-3.5 h-3.5" /> Confining Zones Information
                </p>
                <p className="text-[9px] text-stone-600 leading-relaxed pl-5 relative">
                  <span className="absolute left-0 top-0 text-stone-400 font-serif text-lg">“</span>
                  In high-seismic zones, confining reinforcement is required at the joint and up to distance <InlineMath math="l_0" /> from both faces of the beam to ensure energy dissipation.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'shear' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <h3 className="text-sm font-bold text-[#3a2a1a]">Design for Shear in Columns</h3>
              <div className="p-4 bg-white border border-rose-100 rounded-xl shadow-sm">
                <p className="text-[10px] font-bold text-rose-900 mb-2 uppercase italic">When is shear reinforcement required?</p>
                <p className="text-[9px] text-[#5a4030] leading-relaxed">
                  When nominal shear stress <InlineMath math="\tau_v" /> exceeds corrected shear strength <InlineMath math="\tau_c'" />, lateral ties must be designed as horizontal stirrups.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-[9px]">
                   <div className="bg-rose-50 p-3 rounded-lg flex flex-col items-center justify-center">
                     <p className="font-bold mb-1">Nominal Shear</p>
                     <InlineMath math="\tau_v = V_u / bD" />
                   </div>
                   <div className="bg-rose-50 p-3 rounded-lg flex flex-col items-center justify-center">
                     <p className="font-bold mb-1">Corrected Capacity</p>
                     <InlineMath math="\tau_c' = \delta \times \tau_c" />
                   </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                 <p className="text-[10px] font-bold text-slate-700 mb-2 uppercase flex items-center gap-2">
                   <Zap className="w-4 h-4 text-amber-500" /> Correction Factor (δ)
                 </p>
                 <p className="text-[9px] text-slate-600 mb-2 italic">Accounts for improved shear capacity due to axial compression:</p>
                 <div className="bg-white p-2 rounded border border-slate-100 flex flex-col items-center gap-2">
                    <InlineMath math="\delta = 1 + \left( \frac{3P_u}{A_g f_{ck}} \right) \le 1.5" />
                    <p className="text-[8px] text-slate-400">(Ref: IS 456, Cl. 40.2.2)</p>
                 </div>
              </div>

              <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                 <p className="text-[10px] font-bold text-emerald-900 mb-2 uppercase">Spacing of Horizontal Stirrups (sv)</p>
                 <div className="bg-white/80 p-3 rounded-lg mb-2">
                    <BlockMath math="s_v = \frac{0.87 f_y A_{sv} d}{V_{u,net}}" />
                 </div>
                 <p className="text-[9px] text-emerald-800 italic">
                    Where <InlineMath math="V_{u,net} = H_u - V_c" />. Note that spacing <InlineMath math="s_v" /> must also satisfy detailing limits (≤ 300mm or 0.75d).
                 </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'flowchart' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#d8cebb] pb-2">
                <div>
                  <h3 className="text-sm font-bold text-[#3a2a1a] flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-amber-700" />
                    Master Column Design Tree &amp; Codal Schematics
                  </h3>
                  <p className="text-[10px] text-[#7a5a3a]">
                    Official IS 456:2000 &amp; SP:16 Design Decision Algorithm and Curvature Models
                  </p>
                </div>
              </div>

              {/* Master Flowchart Card */}
              <div className="p-4 bg-stone-900 text-stone-100 rounded-xl border border-stone-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wide">
                    Column Design Tree — Revision 3 (Full Flowchart)
                  </span>
                  <button
                    onClick={() => setModalImg({ src: '/assets/aistudio/image_6d75cd5a.png', title: 'Column Design Tree — Revision 3' })}
                    className="px-2 py-1 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded text-[10px] flex items-center gap-1 cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" /> Zoom
                  </button>
                </div>
                <div 
                  className="cursor-pointer overflow-hidden rounded-lg border border-stone-800"
                  onClick={() => setModalImg({ src: '/assets/aistudio/image_6d75cd5a.png', title: 'Column Design Tree — Revision 3' })}
                >
                  <img
                    src="/assets/aistudio/image_6d75cd5a.png"
                    alt="Column Design Tree Flowchart"
                    className="w-full h-auto object-contain hover:scale-[1.01] transition-transform"
                  />
                </div>
                <p className="text-[9px] text-stone-400 italic">
                  Routes through Slenderness Ratio (SR), Minimum Eccentricity (emin), Axial vs Uniaxial vs Biaxial paths, and Braced vs Unbraced additional moments.
                </p>
              </div>

              {/* Grid of Other 2 Figures */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Curvature */}
                <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#3a2a1a] uppercase">1. Curvature Denotation</span>
                    <button
                      onClick={() => setModalImg({ src: '/assets/aistudio/image_446896ac.png', title: '1. Single and Double Curvature Denotation' })}
                      className="text-amber-800 hover:text-black text-[9px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Maximize2 className="w-2.5 h-2.5" /> Expand
                    </button>
                  </div>
                  <img
                    src="/assets/aistudio/image_446896ac.png"
                    alt="Curvature Denotation"
                    className="w-full h-auto object-contain rounded border border-stone-100 cursor-pointer"
                    onClick={() => setModalImg({ src: '/assets/aistudio/image_446896ac.png', title: '1. Single and Double Curvature Denotation' })}
                  />
                  <p className="text-[8px] text-[#7a5a3a]">Single Curvature (Mi = 0.6 M2 + 0.4 M1) vs Double Curvature (Mi = 0.6 M2 - 0.4 M1).</p>
                </div>

                {/* Interaction Diagram */}
                <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#3a2a1a] uppercase">2. P-M Interaction Diagram</span>
                    <button
                      onClick={() => setModalImg({ src: '/assets/aistudio/image_8b3fb5cb.png', title: '2. Interaction Diagram Concept (Pu - Mu Chart)' })}
                      className="text-amber-800 hover:text-black text-[9px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Maximize2 className="w-2.5 h-2.5" /> Expand
                    </button>
                  </div>
                  <img
                    src="/assets/aistudio/image_8b3fb5cb.png"
                    alt="Interaction Diagram Concept"
                    className="w-full h-auto object-contain rounded border border-stone-100 cursor-pointer"
                    onClick={() => setModalImg({ src: '/assets/aistudio/image_8b3fb5cb.png', title: '2. Interaction Diagram Concept (Pu - Mu Chart)' })}
                  />
                  <p className="text-[8px] text-[#7a5a3a]">Shows Compression Controlled Zone, Balanced Point (εc = 0.0035 + steel yields), and Tension Zone.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      {modalImg && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalImg(null)}
        >
          <div 
            className="bg-stone-900 text-white rounded-xl max-w-4xl w-full p-4 space-y-3 border border-stone-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-700 pb-2">
              <h4 className="text-xs font-bold text-amber-300">{modalImg.title}</h4>
              <button 
                onClick={() => setModalImg(null)}
                className="p-1 hover:bg-stone-800 rounded text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto flex items-center justify-center p-2 bg-stone-950 rounded">
              <img src={modalImg.src} alt={modalImg.title} className="max-h-[70vh] w-auto object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColumnDesignStudy;
