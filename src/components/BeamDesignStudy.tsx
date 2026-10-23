import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath, BlockMath } from 'react-katex';
import { 
  Hash, 
  Activity, 
  Minimize2, 
  CheckCircle, 
  Layers, 
  ShieldCheck, 
  Ruler, 
  AlertTriangle, 
  BookOpen, 
  Scale, 
  Cpu 
} from 'lucide-react';

import FlangedBeamSection from './FlangedBeamSection';

type TabType = 'cracks' | 'sections' | 'stress' | 'doubly' | 'flanged';

const BeamDesignStudy = () => {
  const [activeTab, setActiveTab] = useState<TabType>('cracks');
  const [selectedCrack, setSelectedCrack] = useState<string | null>(null);

  const StressDiagram = () => (
    <svg viewBox="0 0 760 280" className="w-full bg-white rounded-lg border border-[#d8cebb] p-2">
      <defs>
        <marker id="a1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#3a2a1a"/></marker>
        <marker id="a2" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0 L0,3 L6,6 Z" fill="#3a2a1a"/></marker>
        <marker id="ac" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2870c8"/></marker>
        <marker id="at" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#c82020"/></marker>
      </defs>
      <text x="90" y="15" textAnchor="middle" fontSize="9.5" fill="#3a2a1a" fontWeight="bold">Section</text>
      <rect x="40" y="22" width="100" height="180" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1.5"/>
      <rect x="40" y="22" width="100" height="90" fill="#c0d8f0" fillOpacity="0.6"/>
      <line x1="35" y1="112" x2="145" y2="112" stroke="#28a040" strokeWidth="1.2" strokeDasharray="5,3"/>
      <text x="150" y="116" fontSize="8" fill="#28a040">xu</text>
      <circle cx="65" cy="190" r="6" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="90" cy="190" r="6" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="115" cy="190" r="6" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <line x1="40" y1="215" x2="140" y2="215" stroke="#3a2a1a" strokeWidth="0.8" markerStart="url(#a2)" markerEnd="url(#a1)"/>
      <text x="90" y="225" textAnchor="middle" fontSize="8" fill="#3a2a1a">b</text>
      <text x="280" y="15" textAnchor="middle" fontSize="9.5" fill="#3a2a1a" fontWeight="bold">Strain</text>
      <line x1="280" y1="22" x2="280" y2="202" stroke="#9a9080" strokeWidth="0.8" strokeDasharray="3,2"/>
      <line x1="240" y1="22" x2="316" y2="22" stroke="#2870c8" strokeWidth="1.2"/>
      <polygon points="240,22 316,22 240,112" fill="#c0d8f0" fillOpacity="0.5"/>
      <polygon points="240,112 240,202 316,202" fill="#ffe0e0" fillOpacity="0.6"/>
      <line x1="240" y1="202" x2="316" y2="202" stroke="#c82020" strokeWidth="1.5"/>
      <text x="318" y="26" fontSize="7.5" fill="#2870c8">0.0035</text>
      <text x="470" y="15" textAnchor="middle" fontSize="9.5" fill="#3a2a1a" fontWeight="bold">Stress Block</text>
      <path d="M 420,22 Q 440,22 452,30 Q 468,52 468,90 L 468,112 L 420,112 Z" fill="#2870c8" fillOpacity="0.35" stroke="#2870c8" strokeWidth="1"/>
      <line x1="444" y1="68" x2="530" y2="68" stroke="#2870c8" strokeWidth="1.5" markerEnd="url(#ac)"/>
      <text x="532" y="72" fontSize="8" fill="#2870c8">C</text>
      <line x1="444" y1="190" x2="530" y2="190" stroke="#c82020" strokeWidth="1.5" markerEnd="url(#at)"/>
      <text x="532" y="194" fontSize="8" fill="#c82020">T</text>
      <line x1="540" y1="68" x2="540" y2="190" stroke="#6a4020" strokeWidth="0.9" strokeDasharray="3,2" markerStart="url(#a2)" markerEnd="url(#a1)"/>
      <text x="545" y="132" fontSize="7.5" fill="#6a4020">z</text>
    </svg>
  );

  const SectionVisual = ({ type }: { type: 'bal' | 'under' | 'over' }) => (

    <svg viewBox="0 0 120 160" className="w-full h-24">
      <rect x="20" y="5" width="80" height="110" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1.2"/>
      <rect x="20" y="5" width="80" height={type === 'under' ? 40 : type === 'bal' ? 55 : 75} fill="#c0d8e8" fillOpacity="0.7"/>
      <line x1="18" y1={type === 'under' ? 45 : type === 'bal' ? 60 : 80} x2="102" y2={type === 'under' ? 45 : type === 'bal' ? 60 : 80} stroke={type === 'under' ? '#2870c8' : type === 'bal' ? '#28a040' : '#c82020'} strokeWidth="1.5" strokeDasharray="4,2"/>
      {type === 'over' && <text x="60" y="17" textAnchor="middle" fontSize="12" fill="#c82020">✕</text>}
      <circle cx="40" cy="106" r={type === 'under' ? 3 : type === 'over' ? 6 : 4} fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="60" cy="106" r={type === 'under' ? 3 : type === 'over' ? 6 : 4} fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="80" cy="106" r={type === 'under' ? 3 : type === 'over' ? 6 : 4} fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
    </svg>
  );

  const CRACK_DATA: Record<string, any> = {
    flexural: {
      title: 'Flexural Failure',
      color: '#c82020',
      desc: 'Vertical cracks in the tension zone at mid-span. Caused by bending moment exceeding concrete tensile strength.',
      details: 'Based on the provided text, flexural cracks occur in the tension zone specifically due to bending moments. Severity increases at the center where moment is peak.',
      is456: 'Cl. 43.1 — Max crack width ≤ 0.3mm for mild environment.'
    },
    shear: {
      title: 'Flexural-Shear',
      color: '#e05010',
      desc: 'Starts vertical then inclines toward supports from combined M and V.',
      details: 'A combination of flexural and shear stresses. Typically occurs in the transition zone.',
      is456: 'Cl. 40.1 — Stirrups required per calculation.'
    },
    tension: {
      title: 'Diagonal Tension',
      color: '#c85010',
      desc: '45° cracks near supports where shear dominates.',
      details: 'Occurs due to principal tensile stresses resulting from shear. These are dangerous and require specific reinforcement.',
      is456: 'Cl. 40.4 — Vertical Stirrup formulas apply.'
    },
    compression: {
      title: 'Diagonal Compression',
      color: '#907060',
      desc: 'Concrete web crushing. τv must not exceed τc,max.',
      details: 'Occur due to principal compressive stresses resulting from heavy shear forces near supports.',
      is456: 'Table 20 of IS 456 — If τv > τc,max, redesign section.'
    }
  };

  return (
    <div className="flex h-full bg-[#fdf8f2] rounded-xl border border-[#d8cebb] overflow-hidden">
      {/* Sidebar Navigation */}
      <div className="w-16 sm:w-48 bg-[#e8e0d0] border-r-2 border-[#d0c0a0] flex flex-col shrink-0">
        <div className="p-4 border-b border-[#d0c0a0] hidden sm:block">
          <h3 className="text-[10px] font-bold text-[#7a4820] uppercase tracking-widest">Study Sections</h3>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-1 sm:p-2 gap-1">
          {[
            { id: 'cracks', label: 'Failure Modes', icon: Activity },
            { id: 'sections', label: 'Types/Criteria', icon: Minimize2 },
            { id: 'stress', label: 'Design Methods', icon: Hash },
            { id: 'doubly', label: 'Doubly Reinforced', icon: Layers },
            { id: 'flanged', label: 'Flanged Sections', icon: Ruler },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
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

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar text-[#3a2a1a] bg-white/30">
        <AnimatePresence mode="wait">
          {activeTab === 'cracks' && (
            <motion.div
              key="cracks"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-sm font-bold text-[#3a2a1a]">2.3 Behavior of Beam Under Loading</h3>
                <p className="text-[10px] text-[#9a7a58]">Bending and shear produce distinct physical failure patterns.</p>
              </div>

              {/* Crack Pattern Visual */}
              <svg viewBox="0 0 400 100" className="w-full border border-[#d8cebb] rounded bg-white p-2 shadow-sm">
                 <rect x="10" y="20" width="380" height="50" fill="#f0ebe0" stroke="#3a2a1a"/>
                 <line x1="200" y1="70" x2="200" y2="30" stroke="#c82020" strokeWidth="2" />
                 <line x1="50" y1="70" x2="90" y2="40" stroke="#e05010" strokeWidth="1.5" />
                 <line x1="350" y1="70" x2="310" y2="40" stroke="#e05010" strokeWidth="1.5" />
                 <text x="200" y="15" textAnchor="middle" fontSize="8" fill="#c82020">Flexural Region</text>
                 <text x="50" y="15" textAnchor="middle" fontSize="8" fill="#e05010">Shear Zone</text>
              </svg>

              <div className="grid grid-cols-2 gap-2">
                {Object.entries(CRACK_DATA).map(([key, data]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCrack(key)}
                    className={`p-2 text-left rounded border transition-all ${
                      selectedCrack === key ? 'bg-white border-[#3a2a1a] shadow-sm' : 'bg-[#fdf8f2] border-[#d8cebb] opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold">
                       <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: data.color }} />
                       {data.title}
                    </div>
                  </button>
                ))}
              </div>

              {selectedCrack ? (
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-lg shadow-sm border-l-4" style={{ borderLeftColor: CRACK_DATA[selectedCrack].color }}>
                   <h4 className="text-[11px] font-bold mb-1" style={{ color: CRACK_DATA[selectedCrack].color }}>
                     {CRACK_DATA[selectedCrack].title} Investigation
                   </h4>
                   <p className="text-[10px] text-[#5a4030] leading-relaxed mb-2">
                     {CRACK_DATA[selectedCrack].details}
                   </p>
                   <div className="text-[9px] bg-[#f5f0e8] p-2 rounded text-[#8a6a50] italic">
                     <strong>IS 456 Principle:</strong> {CRACK_DATA[selectedCrack].is456}
                   </div>
                </div>
              ) : (
                <div className="p-8 text-center border-2 border-dashed border-[#d8cebb] rounded-lg">
                  <p className="text-[11px] text-[#9a7a58] italic">Click a failure type above to inspect mechanics</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'sections' && (
            <motion.div
              key="sections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-sm font-bold text-[#3a2a1a]">2.4 Types of RC Sections</h3>
                <p className="text-[10px] text-[#9a7a58]">Classification based on Limiting State of Collapse.</p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white p-1 border rounded-lg shadow-sm transition-all hover:border-[#2870c8] cursor-help"><SectionVisual type="under" /><p className="text-[8px] text-center font-bold mt-1 uppercase text-blue-700">Under</p></div>
                <div className="bg-white p-1 border rounded-lg border-[#28a040] shadow-md cursor-help"><SectionVisual type="bal" /><p className="text-[8px] text-center font-bold mt-1 text-green-700 uppercase">Balanced</p></div>
                <div className="bg-white p-1 border rounded-lg border-red-200 shadow-sm opacity-80 cursor-help"><SectionVisual type="over" /><p className="text-[8px] text-center font-bold mt-1 text-red-700 uppercase">Over</p></div>
              </div>

              <div className="space-y-3 px-1">
                <div className="p-3 bg-white border border-blue-200 rounded-xl shadow-sm border-l-4 border-l-blue-500">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold text-blue-900 flex items-center gap-2"><CheckCircle className="w-3 h-3"/> Balanced Section</span>
                    <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full font-mono font-bold">xu = xumax</span>
                  </div>
                  <div className="text-[10px] text-blue-800/80 space-y-1">
                    <p>Steel and concrete reach yield strain at exactly the same time.</p>
                    <div className="bg-blue-50 p-1.5 rounded text-center"><InlineMath math="P_t = P_{t,lim}" /></div>
                  </div>
                </div>

                <div className="p-3 bg-white border border-green-200 rounded-xl shadow-sm border-l-4 border-l-green-500">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold text-green-900 flex items-center gap-2"><Activity className="w-3 h-3"/> Under-reinforced</span>
                    <span className="text-[9px] px-2 py-0.5 bg-green-100 text-green-800 rounded-full font-mono font-bold">xu {"<"} xumax</span>
                  </div>
                  <div className="text-[10px] text-green-800/80 space-y-1">
                    <p>Steel yields before concrete. Provides ducticle warning before failure.</p>
                    <div className="bg-green-50 p-1.5 rounded text-center"><InlineMath math="P_t < P_{t,lim}" /></div>
                  </div>
                </div>

                <div className="p-3 bg-white border border-red-200 rounded-xl shadow-sm border-l-4 border-l-red-500">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold text-red-900 flex items-center gap-2 tracking-tight">Over-reinforced (FORBIDDEN)</span>
                    <span className="text-[9px] px-2 py-0.5 bg-red-100 text-red-800 rounded-full font-mono font-bold">xu {">"} xumax</span>
                  </div>
                  <p className="text-[10px] text-red-800/80 italic">Concrete crushes first without warning. IS 456 forbids these; must increase depth (d) or redesign.</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'stress' && (
            <motion.div
              key="stress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-sm font-bold text-[#3a2a1a]">Design Philosophical Basis</h3>
                <p className="text-[10px] text-[#9a7a58]">Comparing stress distributions in different modes.</p>
              </div>

              <StressDiagram />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-[#7a4820] border-b border-amber-100 pb-2">Working Stress (WSM)</h4>
                  <ul className="text-[10px] space-y-2 text-[#5a4030]">
                    <li className="flex items-start gap-2"><span>•</span> <span>Based on <strong>Elastic Theory</strong> (Hooke's Law).</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Stress block is purely <strong>Triangular</strong>.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Considers <strong>Service Loads</strong> only.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>High safety factors but less economical.</span></li>
                  </ul>
                </div>

                <div className="p-4 bg-[#3a2a1a] border border-[#3a2a1a] rounded-xl shadow-md text-white">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-amber-200 border-b border-white/10 pb-2">Limit State (LSM)</h4>
                  <ul className="text-[10px] space-y-2 opacity-90">
                    <li className="flex items-start gap-2"><span>•</span> <span><strong>Probabilistic</strong> approach to failure.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Stress block: <strong>Rectangle + Parabola</strong>.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>A_block = <InlineMath math="0.36 f_{ck} x_u" /></span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Outer Concrete ε = <strong>0.0035</strong>.</span></li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'doubly' && (
            <motion.div
              key="doubly"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6 pb-8"
            >
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-[#2c1d11] to-[#4a321e] text-white p-5 rounded-2xl shadow-md border border-[#3a2a1a] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      IS 456:2000 Cl. 38.1 & Annex G-1.2
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/40">
                      SP:16 Table F
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    Limit State of Collapse: Flexure — Doubly Reinforced Beams
                  </h3>
                  <p className="text-[11px] text-amber-100/75 mt-0.5">
                    Rigorous analysis, stress-strain distribution, design formulas, lateral restraint detailing, and live engineering calculator.
                  </p>
                </div>
              </div>

              {/* Subtopic Quick Links */}
              <div className="flex flex-wrap gap-1.5 p-2 bg-[#eae2d2] rounded-xl border border-[#d0c0a0]">
                {[
                  { hash: '#doubly-reasons', label: '1. Why Provided' },
                  { hash: '#doubly-stress-strain', label: '2. Stress & Strain Distribution' },
                  { hash: '#doubly-superposition', label: '3. Superposition Model' },
                  { hash: '#doubly-equations', label: '4. Governing Formulas' },
                  { hash: '#doubly-table-f', label: '5. SP:16 Table F & Steps' },
                  { hash: '#doubly-detailing', label: '6. Lateral Stirrups (Restraint)' },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.hash}
                    className="px-2.5 py-1 text-[10px] font-semibold bg-white text-[#5a3a1a] hover:bg-[#3a2a1a] hover:text-white rounded-lg transition-all shadow-xs border border-[#cdc0aa]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* SECTION 1: WHY DOUBLY REINFORCED SECTIONS ARE PROVIDED */}
              <div id="doubly-reasons" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-3">
                <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
                  <BookOpen className="w-4 h-4 text-[#7a4820]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
                    1. Fundamental Definition & Why Doubly Reinforced Beams Are Provided
                  </h4>
                </div>
                
                <p className="text-[11px] text-[#4a3525] leading-relaxed">
                  A <strong>Doubly Reinforced Concrete Beam</strong> is an RCC flexural member that contains longitudinal steel reinforcement in both the <strong>tension zone</strong> (bottom in sagging moment) and the <strong>compression zone</strong> (top in sagging moment). While concrete has high compressive strength, practical structural and architectural conditions frequently require compression steel (<InlineMath math="A_{sc}" />).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {[
                    {
                      num: '1',
                      title: 'Architectural & Clearance Restrictions',
                      desc: 'When headroom, aesthetics, or plumbing ducts restrict cross-sectional dimensions (b and D), preventing the increase of depth to take higher bending moments.',
                    },
                    {
                      num: '2',
                      title: 'Factored Moment Exceeds Limiting Capacity (Mu > Mu,lim)',
                      desc: 'If a singly reinforced beam cannot resist Mu without becoming over-reinforced (which IS 456 strictly forbids due to brittle, sudden crushing), compression steel is added to form an internal steel-steel resisting couple.',
                    },
                    {
                      num: '3',
                      title: 'Moment Reversal & Dynamic Actions',
                      desc: 'Continuous beams over supports, frames resisting lateral wind, seismic (earthquake) reversals, or blast vibrations where bending moments alternate between sagging and hogging.',
                    },
                    {
                      num: '4',
                      title: 'Long-Term Deflection & Creep Reduction',
                      desc: 'Compression steel significantly curbs time-dependent deflection caused by concrete creep and shrinkage (IS 456 Cl. 23.2.1 provides higher modification factors for compression steel).',
                    },
                    {
                      num: '5',
                      title: 'Dramatically Enhanced Section Ductility',
                      desc: 'Compression reinforcement increases curvature ductility and plastic rotation capacity at collapse, providing ample warning and energy dissipation prior to failure.',
                    },
                    {
                      num: '6',
                      title: 'Stirrup Anchoring & Rigidity',
                      desc: 'Top longitudinal bars firmly support and anchor transverse shear stirrups, holding the reinforcing cage rigid against displacement during vibration and concrete pouring.',
                    },
                  ].map((item, i) => (
                    <div key={i} className="p-3 bg-[#faf6f0] border border-[#e2d5c3] rounded-xl flex gap-3 items-start">
                      <span className="w-5 h-5 rounded-full bg-[#7a4820] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {item.num}
                      </span>
                      <div>
                        <h5 className="text-[11px] font-bold text-[#3a2a1a] mb-0.5">{item.title}</h5>
                        <p className="text-[10px] text-[#6b523e] leading-snug">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 2: STRAIN AND STRESS DISTRIBUTION */}
              <div id="doubly-stress-strain" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#e8ded0] pb-2 gap-2">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#7a4820]" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
                      2. Strain and Stress Distribution in Doubly Reinforced Beam (LSM)
                    </h4>
                  </div>
                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-amber-100 text-[#7a4820] rounded border border-amber-300">
                    IS 456 Cl. 38.1 & Annex G
                  </span>
                </div>

                <p className="text-[11px] text-[#5a4030]">
                  The fundamental strain and stress profiles across the cross-section under ultimate limit state conditions. Plane sections remain plane after bending, giving a linear strain distribution. The concrete compression zone consists of a parabolic curve up to strain 0.002 and a rectangular block up to ultimate concrete strain 0.0035.
                </p>

                {/* STRAIN AND STRESS DISTRIBUTION SVG VISUAL */}
                <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-3 shadow-inner">
                  <div className="text-center font-bold text-[11px] text-[#3a2a1a] mb-2 tracking-wide">
                    Strain and Stress Distribution in Doubly Reinforced Beam under Limit State Method
                  </div>
                  <svg viewBox="0 0 860 380" className="w-full h-auto bg-white rounded-lg border border-[#e4dcd0]">
                    <defs>
                      <marker id="arr-dark" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#3a2a1a"/></marker>
                      <marker id="arr-dark-rev" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0 L0,3 L6,6 Z" fill="#3a2a1a"/></marker>
                      <marker id="arr-blue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1d4ed8"/></marker>
                      <marker id="arr-teal" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0d9488"/></marker>
                      <marker id="arr-red" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
                    </defs>

                    {/* SUB-PANEL LABELS */}
                    <text x="110" y="24" textAnchor="middle" fontSize="11" fill="#3a2a1a" fontWeight="bold">Cross Section</text>
                    <text x="350" y="24" textAnchor="middle" fontSize="11" fill="#3a2a1a" fontWeight="bold">Strain Diagram (ε)</text>
                    <text x="660" y="24" textAnchor="middle" fontSize="11" fill="#3a2a1a" fontWeight="bold">Stress Block & Resultant Forces</text>

                    {/* ===================== PART 1: CROSS SECTION ===================== */}
                    {/* Beam Concrete Body */}
                    <rect x="50" y="45" width="120" height="240" fill="#f0ebe0" stroke="#3a2a1a" strokeWidth="1.8" rx="2" />
                    {/* Concrete compression zone fill */}
                    <rect x="50" y="45" width="120" height="110" fill="#dbeafe" fillOpacity="0.5" />
                    
                    {/* Transverse Stirrup Cage */}
                    <rect x="58" y="53" width="104" height="224" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4,2" rx="4" />

                    {/* Compression Steel (Asc) - 2 bars */}
                    <circle cx="78" cy="75" r="7" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1.2"/>
                    <circle cx="142" cy="75" r="7" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1.2"/>

                    {/* Tension Steel (Ast) - 3 bars */}
                    <circle cx="72" cy="255" r="8" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1.2"/>
                    <circle cx="110" cy="255" r="8" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1.2"/>
                    <circle cx="148" cy="255" r="8" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1.2"/>

                    {/* Neutral Axis across section */}
                    <line x1="42" y1="155" x2="178" y2="155" stroke="#16a34a" strokeWidth="1.8" strokeDasharray="6,3"/>
                    <text x="184" y="159" fontSize="9.5" fill="#16a34a" fontWeight="bold">N.A.</text>

                    {/* Dimensions for section */}
                    {/* Width b */}
                    <line x1="50" y1="300" x2="170" y2="300" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="110" y="315" textAnchor="middle" fontSize="10" fill="#3a2a1a" fontWeight="bold">b</text>

                    {/* d' (cover to Asc) */}
                    <line x1="28" y1="45" x2="28" y2="75" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="20" y="64" textAnchor="end" fontSize="9.5" fill="#3a2a1a" fontWeight="bold">d'</text>

                    {/* xu (Neutral axis depth) */}
                    <line x1="38" y1="45" x2="38" y2="155" stroke="#16a34a" strokeWidth="1" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="24" y="115" textAnchor="end" fontSize="9.5" fill="#16a34a" fontWeight="bold">xu</text>

                    {/* d (Effective depth) */}
                    <line x1="185" y1="45" x2="185" y2="255" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="193" y="155" fontSize="10" fill="#3a2a1a" fontWeight="bold">d</text>

                    {/* D (Overall depth) */}
                    <line x1="205" y1="45" x2="205" y2="285" stroke="#64748b" strokeWidth="1" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="213" y="170" fontSize="9.5" fill="#64748b" fontWeight="bold">D</text>

                    {/* Bar Callouts */}
                    <line x1="142" y1="75" x2="185" y2="92" stroke="#dc2626" strokeWidth="1"/>
                    <text x="188" y="96" fontSize="9" fill="#dc2626" fontWeight="bold">Asc (Comp. Steel)</text>

                    <line x1="148" y1="255" x2="185" y2="238" stroke="#dc2626" strokeWidth="1"/>
                    <text x="188" y="241" fontSize="9" fill="#dc2626" fontWeight="bold">Ast = Ast1 + Ast2</text>


                    {/* ===================== PART 2: STRAIN DIAGRAM ===================== */}
                    {/* Vertical zero line */}
                    <line x1="340" y1="45" x2="340" y2="285" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
                    
                    {/* Neutral axis projection line */}
                    <line x1="178" y1="155" x2="390" y2="155" stroke="#16a34a" strokeWidth="1" strokeDasharray="4,2"/>
                    <line x1="390" y1="155" x2="520" y2="155" stroke="#16a34a" strokeWidth="1" strokeDasharray="4,2"/>

                    {/* Strain triangle: Top compression */}
                    <polygon points="340,45 420,45 340,155" fill="#bfdbfe" fillOpacity="0.6"/>
                    <line x1="340" y1="45" x2="420" y2="45" stroke="#1d4ed8" strokeWidth="1.8"/>
                    <line x1="420" y1="45" x2="340" y2="155" stroke="#1d4ed8" strokeWidth="2"/>

                    {/* Strain triangle: Bottom tension */}
                    <polygon points="340,155 340,255 240,255" fill="#fecaca" fillOpacity="0.5"/>
                    <line x1="340" y1="155" x2="240" y2="255" stroke="#dc2626" strokeWidth="2"/>
                    <line x1="340" y1="255" x2="240" y2="255" stroke="#dc2626" strokeWidth="1.8"/>

                    {/* Strain labels */}
                    {/* Extreme concrete compression strain */}
                    <text x="425" y="49" fontSize="10" fill="#1d4ed8" fontWeight="bold">εcu = 0.0035</text>
                    <text x="425" y="62" fontSize="8" fill="#64748b">(Max concrete strain)</text>

                    {/* Strain at Asc level d' */}
                    <line x1="340" y1="75" x2="398" y2="75" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="3,2"/>
                    <circle cx="398" cy="75" r="3.5" fill="#0d9488"/>
                    <text x="404" y="78" fontSize="9.5" fill="#0d9488" fontWeight="bold">εsc = 0.0035 [1 - (d'/xu)]</text>
                    <text x="404" y="90" fontSize="8" fill="#64748b">(Strain in comp. steel)</text>

                    {/* Zero strain at NA */}
                    <circle cx="340" cy="155" r="3" fill="#16a34a"/>
                    <text x="312" y="159" fontSize="8.5" fill="#16a34a" fontWeight="bold">ε = 0</text>

                    {/* Tension steel strain at d */}
                    <circle cx="240" cy="255" r="3.5" fill="#dc2626"/>
                    <text x="235" y="270" textAnchor="end" fontSize="9.5" fill="#dc2626" fontWeight="bold">εst ≥ (0.87 fy / Es) + 0.002</text>
                    <text x="235" y="282" textAnchor="end" fontSize="8" fill="#64748b">(Tension steel yields)</text>


                    {/* ===================== PART 3: STRESS BLOCK & FORCES ===================== */}
                    {/* Vertical reference line */}
                    <line x1="530" y1="45" x2="530" y2="285" stroke="#94a3b8" strokeWidth="1"/>

                    {/* Stress Block Geometry: Top Rectangular (3/7 xu = 47px) + Bottom Parabolic (4/7 xu = 63px) */}
                    {/* NA is at y=155. Top is at y=45. xu = 110. 3/7 xu = 47.1 -> y=92.1. 4/7 xu = 62.9 -> y=155 */}
                    <path 
                      d="M 530,45 L 630,45 L 630,92 Q 630,135 530,155 Z" 
                      fill="#93c5fd" 
                      fillOpacity="0.4" 
                      stroke="#1d4ed8" 
                      strokeWidth="1.8"
                    />

                    {/* Annotate 0.446 fck */}
                    <text x="635" y="49" fontSize="9.5" fill="#1d4ed8" fontWeight="bold">0.446 fck</text>
                    <text x="635" y="60" fontSize="7.5" fill="#64748b">(Design concrete stress)</text>

                    {/* Breakdown depths: 3/7 xu & 4/7 xu */}
                    <line x1="640" y1="45" x2="640" y2="92" stroke="#64748b" strokeWidth="0.8" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="645" y="72" fontSize="8" fill="#64748b">3/7 xu (Rect.)</text>
                    
                    <line x1="640" y1="92" x2="640" y2="155" stroke="#64748b" strokeWidth="0.8" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="645" y="128" fontSize="8" fill="#64748b">4/7 xu (Parab.)</text>

                    {/* Concrete Resultant Force Cc */}
                    {/* Acts at 0.42 xu = 46.2px from top -> y = 45 + 46.2 = 91.2 */}
                    <line x1="540" y1="91" x2="720" y2="91" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#arr-blue)"/>
                    <text x="726" y="95" fontSize="10" fill="#1d4ed8" fontWeight="bold">Cc = 0.36 fck b xu</text>
                    
                    {/* Dimension: 0.42 xu from top */}
                    <line x1="515" y1="45" x2="515" y2="91" stroke="#1d4ed8" strokeWidth="0.8" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="510" y="70" textAnchor="end" fontSize="8" fill="#1d4ed8" fontWeight="bold">0.42 xu</text>

                    {/* Steel Resultant Compressive Force Cs */}
                    {/* Acts at d' -> y = 75 */}
                    <line x1="540" y1="75" x2="700" y2="75" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#arr-teal)"/>
                    <text x="706" y="79" fontSize="10" fill="#0d9488" fontWeight="bold">Cs = (fsc - fcc) Asc</text>
                    <text x="706" y="89" fontSize="7.5" fill="#64748b">[where fcc = 0.446 fck]</text>

                    {/* Tension Resultant Force T */}
                    {/* Acts at d -> y = 255 */}
                    <line x1="540" y1="255" x2="720" y2="255" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#arr-red)"/>
                    <text x="726" y="259" fontSize="10" fill="#dc2626" fontWeight="bold">T = 0.87 fy Ast</text>
                    <text x="726" y="270" fontSize="7.5" fill="#64748b">(T1 + T2 = 0.87 fy Ast1 + 0.87 fy Ast2)</text>

                    {/* Lever Arms Lines */}
                    {/* Lever arm z1 = d - 0.42 xu between Cc and T */}
                    <line x1="770" y1="91" x2="770" y2="255" stroke="#1d4ed8" strokeWidth="1" strokeDasharray="3,2" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="778" y="176" fontSize="9" fill="#1d4ed8" fontWeight="bold">z1 = d - 0.42 xu</text>

                    {/* Lever arm z2 = d - d' between Cs and T */}
                    <line x1="835" y1="75" x2="835" y2="255" stroke="#0d9488" strokeWidth="1" strokeDasharray="3,2" markerStart="url(#arr-dark-rev)" markerEnd="url(#arr-dark)"/>
                    <text x="840" y="165" fontSize="8.5" fill="#0d9488" fontWeight="bold">z2 = (d - d')</text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[10px] text-[#5a4030]">
                  <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl">
                    <span className="font-bold text-blue-900 block mb-1">Concrete Compression (Cc)</span>
                    <p className="leading-relaxed">
                      Resultant of parabolic-rectangular stress block: <InlineMath math="C_c = 0.36 f_{ck} b x_u" /> acting at distance <InlineMath math="\bar{x} = 0.42 x_u" /> from extreme top fiber.
                    </p>
                  </div>
                  <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-xl">
                    <span className="font-bold text-teal-900 block mb-1">Steel Compression (Cs)</span>
                    <p className="leading-relaxed">
                      Net steel force deducting concrete displaced: <InlineMath math="C_s = (f_{sc} - f_{cc}) A_{sc}" />, where <InlineMath math="f_{cc} = 0.446 f_{ck}" />. Acts at level <InlineMath math="d'" />.
                    </p>
                  </div>
                  <div className="p-3 bg-red-50/70 border border-red-200 rounded-xl">
                    <span className="font-bold text-red-900 block mb-1">Total Tension (T)</span>
                    <p className="leading-relaxed">
                      Total yield tension capacity: <InlineMath math="T = 0.87 f_y A_{st} = T_1 + T_2" /> where <InlineMath math="T_1" /> balances concrete and <InlineMath math="T_2" /> balances compression steel.
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 3: PRINCIPLE OF SUPERPOSITION / DECOMPOSITION */}
              <div id="doubly-superposition" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
                  <Scale className="w-4 h-4 text-[#7a4820]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
                    3. Principle of Superposition: Decomposition into Two Resisting Couples
                  </h4>
                </div>

                <p className="text-[11px] text-[#4a3525] leading-relaxed">
                  IS 456 Annex G (Clause G-1.2) conceptualizes a doubly reinforced beam as <strong>two equivalent beams acting in parallel</strong> sharing the identical curvature:
                </p>

                {/* SUPERPOSITION VISUAL DIAGRAM */}
                <div className="bg-[#faf7f2] border border-[#d8cebb] rounded-xl p-4">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center text-center">
                    {/* Beam 1 */}
                    <div className="md:col-span-2 p-3 bg-white border border-blue-200 rounded-xl shadow-xs">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-900 rounded text-[9px] font-bold uppercase">Section 1 (Balanced Singly Beam)</span>
                      <div className="my-2 flex justify-center">
                        <svg viewBox="0 0 100 120" className="w-20 h-24">
                          <rect x="15" y="10" width="70" height="100" fill="#f0ebe0" stroke="#3a2a1a" strokeWidth="1.2"/>
                          <rect x="15" y="10" width="70" height="45" fill="#bfdbfe" fillOpacity="0.7"/>
                          <line x1="12" y1="55" x2="88" y2="55" stroke="#16a34a" strokeWidth="1.2" strokeDasharray="3,2"/>
                          <circle cx="35" cy="95" r="4.5" fill="#dc2626"/>
                          <circle cx="65" cy="95" r="4.5" fill="#dc2626"/>
                        </svg>
                      </div>
                      <p className="text-[10px] font-bold text-blue-900">Concrete Cc + Tension Steel Ast1</p>
                      <div className="text-[9px] text-blue-800 font-mono mt-1 bg-blue-50/80 p-1 rounded">
                        Mu,lim = 0.36 fck b xu,max (d - 0.42 xu,max)
                      </div>
                    </div>

                    {/* PLUS SIGN */}
                    <div className="md:col-span-1 flex flex-col items-center justify-center py-2">
                      <span className="w-8 h-8 rounded-full bg-amber-200 text-amber-900 font-bold text-lg flex items-center justify-center shadow-xs">
                        +
                      </span>
                      <span className="text-[9px] font-bold text-amber-800 uppercase mt-1">Superposition</span>
                    </div>

                    {/* Beam 2 */}
                    <div className="md:col-span-2 p-3 bg-white border border-teal-200 rounded-xl shadow-xs">
                      <span className="px-2 py-0.5 bg-teal-100 text-teal-900 rounded text-[9px] font-bold uppercase">Section 2 (Steel Couple)</span>
                      <div className="my-2 flex justify-center">
                        <svg viewBox="0 0 100 120" className="w-20 h-24">
                          <rect x="15" y="10" width="70" height="100" fill="#f0ebe0" stroke="#3a2a1a" strokeWidth="1.2" strokeDasharray="2,2"/>
                          <circle cx="35" cy="25" r="4.5" fill="#0d9488"/>
                          <circle cx="65" cy="25" r="4.5" fill="#0d9488"/>
                          <circle cx="35" cy="95" r="4.5" fill="#dc2626"/>
                          <circle cx="65" cy="95" r="4.5" fill="#dc2626"/>
                          <line x1="88" y1="25" x2="88" y2="95" stroke="#0d9488" strokeWidth="1" strokeDasharray="2,2"/>
                        </svg>
                      </div>
                      <p className="text-[10px] font-bold text-teal-900">Compression Asc + Tension Ast2</p>
                      <div className="text-[9px] text-teal-800 font-mono mt-1 bg-teal-50/80 p-1 rounded">
                        Mu2 = (fsc - fcc) Asc (d - d')
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-center">
                    <span className="text-[11px] font-bold text-[#7a4820]">Total Factored Moment Capacity:</span>
                    <div className="text-[12px] font-bold font-mono text-[#3a2a1a] mt-0.5">
                      <InlineMath math="M_u = M_{u,\text{lim}} + M_{u2} = M_{u,\text{lim}} + (f_{sc} - f_{cc}) A_{sc} (d - d')" />
                    </div>
                    <div className="text-[10px] text-[#7a5a30] mt-1 font-mono">
                      <InlineMath math="A_{st} = A_{st1} + A_{st2} = \frac{M_{u,\text{lim}}}{0.87 f_y (d - 0.42 x_{u,\text{max}})} + \frac{(f_{sc} - f_{cc}) A_{sc}}{0.87 f_y}" />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 4: GOVERNING EQUATIONS & DERIVATIONS */}
              <div id="doubly-equations" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
                  <Ruler className="w-4 h-4 text-[#7a4820]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
                    4. Complete Derivations & Governing Equations (IS 456 Annex G)
                  </h4>
                </div>

                <div className="space-y-4 text-[11px] text-[#4a3525]">
                  {/* Derivation 1 */}
                  <div className="p-4 bg-[#fbf9f5] border border-[#e2d7c5] rounded-xl space-y-2">
                    <h5 className="font-bold text-[#7a4820] text-xs flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#7a4820] text-white flex items-center justify-center text-[9px]">A</span>
                      Strain in Compression Steel (<InlineMath math="\varepsilon_{sc}" />)
                    </h5>
                    <p>
                      From the linear strain diagram (plane sections remain plane), by similarity of triangles:
                    </p>
                    <div className="bg-white p-2.5 rounded-lg border border-[#d8cebb] text-center overflow-x-auto">
                      <BlockMath math="\frac{\varepsilon_{sc}}{x_u - d'} = \frac{\varepsilon_{cu}}{x_u} = \frac{0.0035}{x_u}" />
                      <div className="mt-1 font-bold text-teal-800">
                        <BlockMath math="\varepsilon_{sc} = 0.0035 \left(1 - \frac{d'}{x_u}\right)" />
                      </div>
                    </div>
                    <p className="text-[10px] text-[#7a5a30] italic">
                      Notice: As <InlineMath math="d'/x_u" /> increases, strain in compression steel decreases. At <InlineMath math="x_u = x_{u,\text{max}}" />, <InlineMath math="\varepsilon_{sc}" /> is determined directly from the ratio <InlineMath math="d'/d" />.
                    </p>
                  </div>

                  {/* Derivation 2 */}
                  <div className="p-4 bg-[#fbf9f5] border border-[#e2d7c5] rounded-xl space-y-2">
                    <h5 className="font-bold text-[#7a4820] text-xs flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#7a4820] text-white flex items-center justify-center text-[9px]">B</span>
                      Equilibrium of Internal Forces (<InlineMath math="C = T" />) & Neutral Axis Depth (<InlineMath math="x_u" />)
                    </h5>
                    <p>
                      Equating total internal compressive forces to total internal tensile force:
                    </p>
                    <div className="bg-white p-2.5 rounded-lg border border-[#d8cebb] text-center overflow-x-auto">
                      <BlockMath math="C_c + C_s = T" />
                      <BlockMath math="0.36 f_{ck} b x_u + (f_{sc} - f_{cc}) A_{sc} = 0.87 f_y A_{st}" />
                      <div className="mt-1 font-bold text-blue-900">
                        <BlockMath math="x_u = \frac{0.87 f_y A_{st} - (f_{sc} - f_{cc}) A_{sc}}{0.36 f_{ck} b}" />
                      </div>
                    </div>
                    <p className="text-[10px] text-[#7a5a30]">
                      Where <InlineMath math="f_{cc} = 0.446 f_{ck}" /> accounts for the concrete area replaced by compression steel bars. In approximate manual designs, <InlineMath math="f_{cc}" /> is occasionally neglected if <InlineMath math="f_{sc} \gg f_{cc}" />.
                    </p>
                  </div>

                  {/* Limiting Depth Table */}
                  <div className="p-4 bg-[#fbf9f5] border border-[#e2d7c5] rounded-xl space-y-2">
                    <h5 className="font-bold text-[#7a4820] text-xs flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#7a4820] text-white flex items-center justify-center text-[9px]">C</span>
                      Limiting Neutral Axis Depth (<InlineMath math="x_{u,\text{max}}" />) & Limiting Moment (<InlineMath math="M_{u,\text{lim}}" />)
                    </h5>
                    <p>
                      The maximum permissible depth of the neutral axis is identical to that of a singly reinforced beam, depending exclusively on the yield strength of the steel grade:
                    </p>
                    <div className="bg-white p-2.5 rounded-lg border border-[#d8cebb] text-center overflow-x-auto">
                      <BlockMath math="x_{u,\text{max}} = \left(\frac{700}{1100 + 0.87 f_y}\right) d" />
                    </div>

                    <div className="overflow-x-auto mt-2">
                      <table className="w-full text-center text-[10px] border border-[#d0c0a0] bg-white rounded-lg">
                        <thead className="bg-[#e8ded0] text-[#4a321e] font-bold">
                          <tr>
                            <th className="p-1.5 border border-[#d0c0a0]">Steel Grade</th>
                            <th className="p-1.5 border border-[#d0c0a0]">Yield Strength (<InlineMath math="f_y" />)</th>
                            <th className="p-1.5 border border-[#d0c0a0]"><InlineMath math="x_{u,\text{max}} / d" /></th>
                            <th className="p-1.5 border border-[#d0c0a0]"><InlineMath math="M_{u,\text{lim}}" /> Formula</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-t border-[#e2d7c5]">
                            <td className="p-1.5 font-bold">Fe 250</td>
                            <td className="p-1.5">250 MPa</td>
                            <td className="p-1.5 font-mono font-bold text-blue-900">0.53 d</td>
                            <td className="p-1.5 font-mono"><InlineMath math="0.148 f_{ck} b d^2" /></td>
                          </tr>
                          <tr className="border-t border-[#e2d7c5] bg-[#faf6f0]">
                            <td className="p-1.5 font-bold">Fe 415</td>
                            <td className="p-1.5">415 MPa</td>
                            <td className="p-1.5 font-mono font-bold text-blue-900">0.48 d</td>
                            <td className="p-1.5 font-mono"><InlineMath math="0.138 f_{ck} b d^2" /></td>
                          </tr>
                          <tr className="border-t border-[#e2d7c5]">
                            <td className="p-1.5 font-bold">Fe 500</td>
                            <td className="p-1.5">500 MPa</td>
                            <td className="p-1.5 font-mono font-bold text-blue-900">0.46 d</td>
                            <td className="p-1.5 font-mono"><InlineMath math="0.133 f_{ck} b d^2" /></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 5: SP:16 TABLE F & STEP-BY-STEP DESIGN ALGORITHM */}
              <div id="doubly-table-f" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
                  <Cpu className="w-4 h-4 text-[#7a4820]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
                    5. Stress in Compression Steel (<InlineMath math="f_{sc}" />) — SP:16 Table F & Design Algorithm
                  </h4>
                </div>

                <p className="text-[11px] text-[#4a3525] leading-relaxed">
                  For <strong>Mild Steel (Fe 250)</strong>, yield strain is <InlineMath math="\varepsilon_y = 250/(1.15 \times 2\times 10^5) = 0.00109" />. In all standard sections, <InlineMath math="\varepsilon_{sc} > 0.00109" />, so compression steel yields fully:
                  <br />
                  <span className="font-bold text-emerald-800">Fe 250: <InlineMath math="f_{sc} = 0.87 f_y = 217.5\text{ N/mm}^2" /></span>.
                  <br />
                  For <strong>HYSD Bars (Fe 415 & Fe 500)</strong>, there is no definite yield point. Stress is interpolated based on the effective cover ratio <InlineMath math="d'/d" /> from SP:16 Table F:
                </p>

                {/* TABLE F */}
                <div className="overflow-x-auto">
                  <table className="w-full text-center text-[10px] border border-[#d0c0a0] bg-white rounded-lg shadow-xs">
                    <thead className="bg-[#4a321e] text-white font-bold">
                      <tr>
                        <th className="p-2 border border-[#6b523e]">Steel Grade</th>
                        <th className="p-2 border border-[#6b523e]"><InlineMath math="d'/d = 0.05" /></th>
                        <th className="p-2 border border-[#6b523e]"><InlineMath math="d'/d = 0.10" /></th>
                        <th className="p-2 border border-[#6b523e]"><InlineMath math="d'/d = 0.15" /></th>
                        <th className="p-2 border border-[#6b523e]"><InlineMath math="d'/d = 0.20" /></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-[#d8cebb]">
                        <td className="p-2 font-bold bg-[#faf6f0]">Fe 250 (<InlineMath math="f_{sc}" /> in MPa)</td>
                        <td className="p-2 font-mono">217.5</td>
                        <td className="p-2 font-mono">217.5</td>
                        <td className="p-2 font-mono">217.5</td>
                        <td className="p-2 font-mono">217.5</td>
                      </tr>
                      <tr className="border-t border-[#d8cebb] bg-blue-50/40">
                        <td className="p-2 font-bold text-blue-900">Fe 415 (<InlineMath math="f_{sc}" /> in MPa)</td>
                        <td className="p-2 font-mono font-bold text-blue-800">355</td>
                        <td className="p-2 font-mono font-bold text-blue-800">353</td>
                        <td className="p-2 font-mono font-bold text-blue-800">342</td>
                        <td className="p-2 font-mono font-bold text-blue-800">329</td>
                      </tr>
                      <tr className="border-t border-[#d8cebb]">
                        <td className="p-2 font-bold text-purple-900 bg-[#faf6f0]">Fe 500 (<InlineMath math="f_{sc}" /> in MPa)</td>
                        <td className="p-2 font-mono font-bold text-purple-800">412</td>
                        <td className="p-2 font-mono font-bold text-purple-800">397</td>
                        <td className="p-2 font-mono font-bold text-purple-800">375</td>
                        <td className="p-2 font-mono font-bold text-purple-800">355</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Step-by-Step Design Workflow */}
                <div className="space-y-2 pt-2">
                  <h5 className="font-bold text-[#7a4820] text-xs uppercase tracking-wide">
                    Design Algorithm (Given b, D, d, d', fck, fy, and Factored Moment Mu):
                  </h5>
                  <div className="space-y-1.5">
                    {[
                      { step: 'Step 1', title: 'Compute Limiting Moment (Mu,lim)', formula: 'M_{u,\\text{lim}} = Q \\cdot f_{ck} \\cdot b \\cdot d^2' },
                      { step: 'Step 2', title: 'Compare Mu with Mu,lim', formula: '\\text{If } M_u > M_{u,\\text{lim}} \\implies \\text{Doubly Reinforced. Excess Moment } M_{u2} = M_u - M_{u,\\text{lim}}' },
                      { step: 'Step 3', title: 'Calculate Tension Steel for Balanced Singly Beam (Ast1)', formula: 'A_{st1} = \\frac{M_{u,\\text{lim}}}{0.87 f_y (d - 0.42 x_{u,\\text{max}})}' },
                      { step: 'Step 4', title: 'Determine fsc from Table F and Compute Asc', formula: 'A_{sc} = \\frac{M_{u2}}{(f_{sc} - 0.446 f_{ck})(d - d\')}' },
                      { step: 'Step 5', title: 'Calculate Additional Tension Steel (Ast2)', formula: 'A_{st2} = \\frac{(f_{sc} - 0.446 f_{ck}) A_{sc}}{0.87 f_y} = \\frac{M_{u2}}{0.87 f_y (d - d\')}' },
                      { step: 'Step 6', title: 'Total Longitudinal Tension Reinforcement (Ast)', formula: 'A_{st} = A_{st1} + A_{st2}' },
                      { step: 'Step 7', title: 'Mandatory Codal Reinforcement Checks', formula: 'A_{st,\\text{min}} = \\frac{0.85 b d}{f_y}, \\quad A_{st,\\text{max}} \\le 0.04 b D, \\quad A_{sc,\\text{max}} \\le 0.04 b D' },
                    ].map((st, i) => (
                      <div key={i} className="p-2.5 bg-[#fbf9f5] border border-[#e2d7c5] rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#3a2a1a] text-white rounded text-[9px] font-bold">{st.step}</span>
                          <span className="text-[11px] font-bold text-[#3a2a1a]">{st.title}</span>
                        </div>
                        <span className="text-[10px] font-mono bg-white px-2 py-1 rounded border border-[#d8cebb] text-[#7a4820]">
                          <InlineMath math={st.formula} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* SECTION 6: DETAILING & LATERAL STIRRUPS (IS 456 Cl. 26.5.3.1) */}
              <div id="doubly-detailing" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
                  <ShieldCheck className="w-4 h-4 text-[#7a4820]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
                    6. Critical Detailing: Lateral Restraint Against Compression Steel Buckling
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className="md:col-span-2 text-[11px] text-[#4a3525] space-y-2.5">
                    <p className="leading-relaxed">
                      <strong>IS 456:2000 Clause 26.5.3.1</strong> states that whenever longitudinal bars are subjected to compression (as in doubly reinforced beams or columns), they behave like slender miniature struts and <strong>tend to buckle prematurely outwards</strong> through the concrete cover.
                    </p>
                    <div className="p-3 bg-amber-50/80 border border-amber-300 rounded-xl space-y-1.5">
                      <h5 className="font-bold text-[#7a4820] text-xs flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                        Mandatory IS 456 Transverse Link Rules:
                      </h5>
                      <ul className="space-y-1 text-[10px] list-disc list-inside text-[#6b523e]">
                        <li>
                          <strong>Maximum Stirrup Pitch (Spacing <InlineMath math="s" />):</strong> Must not exceed the least of:
                          <br />
                          <span className="font-mono font-bold text-[#3a2a1a] pl-4">
                            <InlineMath math="s \le \min\left(d, \; 16\phi_{\text{min,long}}, \; 300\text{ mm}\right)" />
                          </span>
                        </li>
                        <li>
                          <strong>Minimum Stirrup Diameter (<InlineMath math="\phi_{\text{tie}}" />):</strong> Must not be less than:
                          <br />
                          <span className="font-mono font-bold text-[#3a2a1a] pl-4">
                            <InlineMath math="\phi_{\text{tie}} \ge \max\left(\frac{1}{4}\phi_{\text{max,long}}, \; 6\text{ mm}\right)" />
                          </span>
                        </li>
                        <li>
                          <strong>Hook Anchorage:</strong> Stirrups enclosing compression steel must be terminated with <InlineMath math="135^\circ" /> seismic bends with minimum extension of <InlineMath math="10\phi_{\text{tie}}" /> (or 75 mm) to prevent the cage opening under spalling.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Detailing Diagram */}
                  <div className="p-3 bg-[#faf7f2] border border-[#d8cebb] rounded-xl flex flex-col items-center">
                    <span className="text-[9px] font-bold text-[#7a4820] mb-2 uppercase">Stirrup Tie Enclosure</span>
                    <svg viewBox="0 0 160 180" className="w-36 h-40 bg-white rounded border border-[#d8cebb]">
                      {/* Concrete section */}
                      <rect x="20" y="15" width="120" height="150" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" rx="3"/>
                      {/* Closed stirrup with 135 deg hooks */}
                      <rect x="30" y="25" width="100" height="130" fill="none" stroke="#2563eb" strokeWidth="2" rx="4"/>
                      <path d="M 30,35 L 45,45" stroke="#2563eb" strokeWidth="2"/>
                      <path d="M 40,25 L 50,40" stroke="#2563eb" strokeWidth="2"/>
                      
                      {/* Top compression bars held in corner */}
                      <circle cx="42" cy="37" r="6" fill="#0d9488" stroke="#3a2a1a" strokeWidth="1"/>
                      <circle cx="118" cy="37" r="6" fill="#0d9488" stroke="#3a2a1a" strokeWidth="1"/>
                      
                      {/* Bottom tension bars */}
                      <circle cx="42" cy="143" r="7" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1"/>
                      <circle cx="80" cy="143" r="7" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1"/>
                      <circle cx="118" cy="143" r="7" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1"/>

                      <text x="80" y="32" textAnchor="middle" fontSize="7.5" fill="#0d9488" fontWeight="bold">Asc (Restrained)</text>
                      <text x="80" y="167" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="bold">Ast (Tension)</text>
                    </svg>
                    <span className="text-[8px] text-[#8a725e] mt-1 text-center italic">135° hooked links prevent outward buckling</span>
                  </div>
                </div>
              </div>



            </motion.div>
          )}

          {activeTab === 'flanged' && (
            <motion.div
              key="flanged"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <FlangedBeamSection />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};

export default BeamDesignStudy;
