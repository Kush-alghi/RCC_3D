import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Layers,
  Ruler,
  ShieldCheck,
  X,
  Grid,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

export const SlabDesignStudy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'procedures' | 'detailing'>('theory');
  const [procedureSubTab, setProcedureSubTab] = useState<'oneway' | 'twoway'>('oneway');
  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
    caption: string;
    notes?: string[];
  } | null>(null);

  // SVG Visual: One-Way vs Two-Way Slab Behavior
  const SlabTypesVisual = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
      <div className="bg-white rounded-xl border border-blue-200 p-3 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-blue-900 uppercase">One-Way Slab (Cylindrical)</span>
          <span className="text-[10px] font-mono bg-blue-100 text-blue-900 px-2 py-0.5 rounded font-bold">
            <InlineMath math="L_y/L_x \ge 2" />
          </span>
        </div>
        <svg viewBox="0 0 200 110" className="w-full bg-[#f8fbff] rounded-lg border border-blue-100 p-2">
          <rect x="25" y="25" width="150" height="50" rx="3" fill="#e0edff" stroke="#2563eb" strokeWidth="1.5" />
          <path d="M 25,50 Q 100,75 175,50" fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
          <line x1="25" y1="20" x2="25" y2="80" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="3,2" />
          <line x1="175" y1="20" x2="175" y2="80" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="3,2" />
          <text x="100" y="42" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">Main Curvature Along Shorter Span (Lx)</text>
          <text x="100" y="98" textAnchor="middle" fontSize="7" fill="#475569">Single Cylindrical Deflection Profile</text>
        </svg>
        <p className="text-[11px] text-[#5a4030] leading-relaxed">
          Bending occurs overwhelmingly across shorter span <InlineMath math="L_x" />. Main tension steel is placed along <InlineMath math="L_x" />; secondary distribution steel across <InlineMath math="L_y" />.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-indigo-200 p-3 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-900 uppercase">Two-Way Slab (Saucer/Dish)</span>
          <span className="text-[10px] font-mono bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded font-bold">
            <InlineMath math="L_y/L_x < 2" />
          </span>
        </div>
        <svg viewBox="0 0 200 110" className="w-full bg-[#faf9ff] rounded-lg border border-indigo-100 p-2">
          <rect x="35" y="20" width="130" height="65" rx="3" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.5" />
          <ellipse cx="100" cy="52" rx="45" ry="20" fill="#4338ca15" stroke="#4338ca" strokeWidth="1.5" strokeDasharray="3,2" />
          <path d="M 35,52 Q 100,74 165,52" fill="none" stroke="#4338ca" strokeWidth="2" />
          <path d="M 100,20 Q 112,52 100,85" fill="none" stroke="#6366f1" strokeWidth="2" />
          <text x="100" y="45" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#3730a3">Biaxial Curvature (Lx &amp; Ly)</text>
          <text x="100" y="100" textAnchor="middle" fontSize="7" fill="#475569">Dished / Saucer-Shaped Deflection Basin</text>
        </svg>
        <p className="text-[11px] text-[#5a4030] leading-relaxed">
          Supported on all 4 perimeter edges. Surface loads transfer simultaneously along both orthogonal directions, requiring main reinforcement in both axes.
        </p>
      </div>
    </div>
  );

  // SVG Visual: Middle vs Edge Strips Zoning
  const TwoWayStripsVisual = () => (
    <div className="bg-white rounded-xl border border-indigo-100 p-3.5 shadow-xs space-y-2 my-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-indigo-950 uppercase">IS 456 Middle &amp; Edge Strip Zoning</span>
        <span className="text-[10px] font-mono text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded">Clause D-1.2</span>
      </div>
      <svg viewBox="0 0 400 180" className="w-full bg-[#fafafa] rounded-lg border border-indigo-100 p-2">
        {/* Outer Bounds */}
        <rect x="50" y="20" width="300" height="140" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
        {/* Edge Strips */}
        <rect x="50" y="20" width="40" height="140" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
        <rect x="310" y="20" width="40" height="140" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
        <rect x="90" y="20" width="220" height="25" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
        <rect x="90" y="135" width="220" height="25" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
        {/* Middle Strip */}
        <rect x="90" y="45" width="220" height="90" fill="#4338ca18" stroke="#4338ca" strokeWidth="1.5" strokeDasharray="4,2" />
        <text x="200" y="85" textAnchor="middle" fontSize="10" fill="#312e81" fontWeight="bold">MIDDLE STRIP (3/4 Lx × 3/4 Ly)</text>
        <text x="200" y="100" textAnchor="middle" fontSize="8" fill="#4338ca">Designed for Maximum Bending Moments Mux &amp; Muy</text>
        {/* Edge strip labels */}
        <text x="70" y="95" textAnchor="middle" fontSize="7" fill="#475569" transform="rotate(-90, 70, 95)">Edge Strip (1/8 Lx)</text>
        <text x="330" y="95" textAnchor="middle" fontSize="7" fill="#475569" transform="rotate(90, 330, 95)">Edge Strip (1/8 Lx)</text>
        <text x="200" y="36" textAnchor="middle" fontSize="7" fill="#475569">Edge Strip (1/8 Ly) • Min Steel 0.12%</text>
        <text x="200" y="152" textAnchor="middle" fontSize="7" fill="#475569">Edge Strip (1/8 Ly) • Min Steel 0.12%</text>
      </svg>
      <p className="text-[11px] text-[#5a4030] leading-relaxed">
        <strong>IS 456 Annex D Rule:</strong> Middle strip spans the central three-quarters (<InlineMath math="3/4" />) of the width in each direction. 
        Edge strips occupy the outer one-eighth (<InlineMath math="1/8" />) on each side and are reinforced with nominal minimum temperature steel (<InlineMath math="0.12\% \, bD" />).
      </p>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row h-full min-h-[580px] bg-[#fdfaf5] rounded-2xl border border-[#d8cebb] overflow-hidden text-[#3a2a1a] shadow-sm">
      {/* SIDEBAR NAVIGATION */}
      <div className="w-full md:w-56 bg-[#f3ede1] border-b md:border-b-0 md:border-r border-[#d8cebb] flex md:flex-col shrink-0 p-3 sm:p-4 gap-2">
        <div className="hidden md:block pb-3 border-b border-[#ddcdb8]">
          <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold block">
            IS 456:2000 &bull; Chapter 5
          </span>
          <h3 className="text-xs font-black text-[#2c1d11] tracking-tight uppercase mt-0.5">
            Slab Design Study
          </h3>
        </div>

        <div className="flex md:flex-col gap-1.5 w-full">
          {[
            { id: 'theory', label: 'Theory & Types', icon: Layers, desc: 'Classifications & Grashoff' },
            { id: 'procedures', label: 'Procedures', icon: Ruler, desc: '1-Way & 2-Way Steps' },
            { id: 'detailing', label: 'Detailing & Torsion', icon: ShieldCheck, desc: 'Annex D Mesh & Bends' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 md:flex-none flex items-center justify-between p-2.5 sm:p-3 rounded-xl transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-amber-950 font-bold shadow-xs border border-[#cdbfab]'
                  : 'text-[#6a5038] hover:bg-white/50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <tab.icon className={`w-4 h-4 shrink-0 ${activeTab === tab.id ? 'text-amber-800' : 'text-[#8a7058]'}`} />
                <div className="text-left">
                  <span className="text-xs uppercase tracking-wide block">{tab.label}</span>
                  <span className="hidden sm:block text-[10px] font-normal text-[#8a7058]">{tab.desc}</span>
                </div>
              </div>
              <ChevronRight className={`hidden md:block w-3.5 h-3.5 ${activeTab === tab.id ? 'opacity-100 text-amber-800' : 'opacity-20'}`} />
            </button>
          ))}
        </div>

        <div className="hidden md:block mt-auto pt-3 border-t border-[#ddcdb8] text-[10px] text-[#7a5a3a] space-y-1">
          <p className="font-bold text-[#3a2a1a]">IS 456 Codal Scope:</p>
          <p>&bull; Clause 22 (Analysis &amp; Spans)</p>
          <p>&bull; Clause 24 (Slabs)</p>
          <p>&bull; Clause 26 (Detailing &amp; Spacing)</p>
          <p>&bull; Annex D (Restrained Two-Way)</p>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 bg-transparent space-y-6">
        <AnimatePresence mode="wait">
          {/* ========================================================================= */}
          {/* TAB 1: THEORY & CLASSIFICATIONS */}
          {/* ========================================================================= */}
          {activeTab === 'theory' && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="border-b border-[#ddcdb8] pb-3">
                <span className="text-[10px] font-mono uppercase text-amber-800 font-bold">Chapter 5 Fundamentals</span>
                <h3 className="text-base sm:text-lg font-black text-[#2c1d11]">
                  Slab Classification, Load Sharing Mechanics &amp; Types
                </h3>
              </div>

              {/* General Definition */}
              <div className="bg-white rounded-xl border border-[#d8cebb] p-4 shadow-xs space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  1. Fundamental Definition of Slabs
                </h4>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  A <strong>slab</strong> is a 2D planar structural member subjected to transverse flexure, wherein its 
                  in-plane dimensions (length <InlineMath math="l" /> and width <InlineMath math="b" />) are vastly larger 
                  than its overall structural thickness (<InlineMath math="D" />), i.e., <InlineMath math="l, b \gg D" />.
                </p>
                <div className="p-2.5 bg-amber-50/70 rounded-lg border border-amber-200/60 text-xs text-amber-950">
                  <strong>Load Path:</strong> Transverse surface gravity loads (dead load, floor finishes, live occupancy loads) 
                  transfer to perimeter supporting beams, structural walls, or directly into columns primarily via plate bending and twisting moments.
                </div>
              </div>

              {/* One-Way vs Two-Way Visual Comparison */}
              <SlabTypesVisual />

              {/* Grashoff-Rankine's Theory */}
              <div className="bg-white rounded-xl border border-[#d8cebb] p-4 shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-amber-700" />
                    2. Grashoff-Rankine Load Sharing Theory
                  </h4>
                  <span className="text-[10px] font-mono text-amber-900 bg-amber-100 px-2 py-0.5 rounded font-bold">
                    Elastic Deflection Compatibility
                  </span>
                </div>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  For a two-way slab simply supported along all four perimeter edges, central orthogonal strips must undergo identical vertical deflections at their intersection:
                </p>
                <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center font-mono text-xs space-y-1">
                  <BlockMath math="\Delta_c = \frac{5 w_x L_x^4}{384 E I} = \frac{5 w_y L_y^4}{384 E I} \implies w_x L_x^4 = w_y L_y^4" />
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1 text-amber-300">
                    <InlineMath math="w_x = w \left( \frac{L_y^4}{L_x^4 + L_y^4} \right)" />
                    <span className="text-stone-400">and</span>
                    <InlineMath math="w_y = w \left( \frac{L_x^4}{L_x^4 + L_y^4} \right)" />
                  </div>
                </div>
                <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-[#5a4030]">
                  <strong>Physical Meaning:</strong> For <InlineMath math="L_y/L_x = 2" />, <InlineMath math="w_x = \frac{16}{17} w \approx 94\%" /> and <InlineMath math="w_y = \frac{1}{17} w \approx 6\%" />. 
                  Because over 94% of the load travels across the shorter span, slabs with <InlineMath math="L_y/L_x \ge 2" /> are safely designed as <strong>one-way slabs</strong> spanning solely in the <InlineMath math="L_x" /> direction!
                </div>
              </div>

              {/* 7 Types of Structural Slabs */}
              <div className="bg-white rounded-xl border border-[#d8cebb] p-4 shadow-xs space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  3. The 7 Structural Slab Types (Chapter 5 Classifications)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">1. One-Way Slab</strong>
                    <p className="text-[11px] text-[#6a5040]">Aspect ratio <InlineMath math="L_y/L_x \ge 2" /> or supported on 2 opposite edges. Bends in single cylindrical curvature.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">2. Two-Way Slab</strong>
                    <p className="text-[11px] text-[#6a5040]">Supported on all 4 edges with <InlineMath math="L_y/L_x < 2" />. Biaxial dished bending carrying load in both directions.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">3. Waffle Slab</strong>
                    <p className="text-[11px] text-[#6a5040]">Two-way joist system formed with square dome void formers; tremendous stiffness with low self-weight for large spans.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">4. Ribbed / Grid Slab</strong>
                    <p className="text-[11px] text-[#6a5040]">Closely spaced RC ribs in one or two directions topped by thin structural topping slab (50-100 mm).</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">5. Flat Slab</strong>
                    <p className="text-[11px] text-[#6a5040]">Beamless slab resting directly on columns, incorporating thickened drop panels and column capitals to resist punching shear.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">6. Flat Plate Slab</strong>
                    <p className="text-[11px] text-[#6a5040]">Uniform thickness beamless slab without drop panels or capitals. Clean ceiling soffit, requiring shear stud rails at columns.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1 sm:col-span-2 lg:col-span-3">
                    <strong className="text-amber-950 block text-[11px]">7. Composite Profiled Deck Slab</strong>
                    <p className="text-[11px] text-[#6a5040]">Concrete cast in-situ over corrugated steel decking acting as tensile steel and permanent formwork locked by embossments.</p>
                  </div>
                </div>
              </div>

              {/* Materials & Rebar Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-[#d8cebb] space-y-1">
                  <span className="font-bold text-amber-950 block text-[11px] uppercase">Concrete Grades</span>
                  <p className="text-[11px] text-[#5a4030]">Standard RCC slabs: <strong>M20, M25, M30</strong> (IS 456 Cl. 6.1).</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#d8cebb] space-y-1">
                  <span className="font-bold text-amber-950 block text-[11px] uppercase">Max Bar Diameter</span>
                  <div className="p-1 bg-amber-50 rounded text-center font-bold text-amber-950">
                    <InlineMath math="\phi_{\max} \le \frac{D}{8}" />
                  </div>
                  <p className="text-[10px] text-[#7a5a3a]">Clause 26.5.2.2 (e.g. D=120 mm &rarr; &le; 15 mm).</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#d8cebb] space-y-1">
                  <span className="font-bold text-amber-950 block text-[11px] uppercase">Nominal Clear Cover</span>
                  <p className="text-[11px] text-[#5a4030]">Minimum <strong>15 mm</strong> or rebar diameter <InlineMath math="\phi" /> (Clause 26.4.2).</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: PROCEDURES (STEP-BY-STEP WORKFLOWS) */}
          {/* ========================================================================= */}
          {activeTab === 'procedures' && (
            <motion.div
              key="procedures"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              {/* Header & Sub-tab switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ddcdb8] pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase text-amber-800 font-bold">IS 456 Limit State Design</span>
                  <h3 className="text-base sm:text-lg font-black text-[#2c1d11]">
                    Complete Slab Design Procedures
                  </h3>
                </div>
                {/* Switcher pills */}
                <div className="flex items-center gap-1.5 bg-[#e8decd] p-1 rounded-xl self-start sm:self-auto text-xs">
                  <button
                    onClick={() => setProcedureSubTab('oneway')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      procedureSubTab === 'oneway' ? 'bg-white text-amber-950 shadow-xs' : 'text-[#6a5038]'
                    }`}
                  >
                    One-Way Slab
                  </button>
                  <button
                    onClick={() => setProcedureSubTab('twoway')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      procedureSubTab === 'twoway' ? 'bg-white text-amber-950 shadow-xs' : 'text-[#6a5038]'
                    }`}
                  >
                    Two-Way Slab (Annex D)
                  </button>
                </div>
              </div>

              {/* SUBTAB A: ONE-WAY SLAB PROCEDURE */}
              {procedureSubTab === 'oneway' && (
                <div className="space-y-3.5">
                  <p className="text-xs text-[#5a4030] leading-relaxed">
                    One-way slabs are designed by analyzing a representative strip of unit width (<InlineMath math="b = 1000\text{ mm}" />) 
                    spanning across shorter supports as a shallow flexural beam:
                  </p>

                  {/* Step 1 & 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 1: Effective Span (<InlineMath math="L_e" />) [Cl. 22.2]
                      </span>
                      <p className="text-[11px] text-[#6a5040]">Smaller of:</p>
                      <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px] font-bold">
                        <InlineMath math="L_e = \min(\text{c/c supports}, \text{clear span} + d)" />
                      </div>
                    </div>

                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 2: Trial Depth (<InlineMath math="d" />) [Cl. 23.2]
                      </span>
                      <p className="text-[11px] text-[#6a5040]">From span-to-depth deflection ratio:</p>
                      <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px] font-bold">
                        <InlineMath math="d \ge \frac{L_e}{\alpha \times \beta \times \gamma \times \delta} \qquad (L/d \approx 20\text{--}25)" />
                      </div>
                      <p className="text-[10px] text-[#7a5a3a]">Overall depth: <InlineMath math="D = d + 15\text{ mm cover} + \phi/2" />.</p>
                    </div>
                  </div>

                  {/* Step 3 & 4 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 3: Load Calculations (<InlineMath math="b = 1\text{ m}" />)
                      </span>
                      <div className="space-y-1 text-[11px] text-[#5a4030]">
                        <p>&bull; Self Weight: <InlineMath math="w_{DL} = 25 \times D \times 1.0\text{ kN/m}" /></p>
                        <p>&bull; Floor Finish: <InlineMath math="w_{FF} \approx 1.0\text{--}1.5\text{ kN/m}" /></p>
                        <p>&bull; Live Load: <InlineMath math="w_{LL}" /> (IS 875 Part 2)</p>
                        <p className="font-bold pt-1 text-amber-900">&bull; Factored Load: <InlineMath math="w_u = 1.5(w_{DL} + w_{FF} + w_{LL})" /></p>
                      </div>
                    </div>

                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 4: Factored Moments &amp; Shear
                      </span>
                      <p className="text-[11px] text-[#6a5040]">For simply supported spans:</p>
                      <div className="p-2 bg-[#3a2a1a] text-[#f5f0e8] rounded text-center font-mono text-[11px]">
                        <BlockMath math="M_u = \frac{w_u \cdot L_e^2}{8} \qquad V_u = \frac{w_u \cdot L_e}{2}" />
                      </div>
                    </div>
                  </div>

                  {/* Step 5 & 6 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 5: Limiting Depth Check (<InlineMath math="d_{\text{req}}" />)
                      </span>
                      <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px]">
                        <InlineMath math="d_{\text{req}} = \sqrt{\frac{M_u}{Q \cdot f_{ck} \cdot b}} \le d_{\text{provided}}" />
                      </div>
                      <p className="text-[10px] text-[#7a5a3a]">where <InlineMath math="Q = 0.138" /> (Fe 415), <InlineMath math="Q = 0.133" /> (Fe 500).</p>
                    </div>

                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 6: Main Tensile Steel (<InlineMath math="A_{st}" />)
                      </span>
                      <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px]">
                        <InlineMath math="M_u = 0.87 f_y A_{st} d \left(1 - \frac{f_y A_{st}}{f_{ck} b d}\right)" />
                      </div>
                      <p className="text-[10px] text-[#7a5a3a]">Spacing: <InlineMath math="s = \frac{1000 a_\phi}{A_{st}} \le \min(3d, 300\text{ mm})" />.</p>
                    </div>
                  </div>

                  {/* Step 7 & 8 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 7: Distribution Steel (<InlineMath math="A_{st,\text{dist}}" />)
                      </span>
                      <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px]">
                        <InlineMath math="A_{st,\text{dist}} \ge 0.12\% \cdot b \cdot D \quad (\text{HYSD / Fe 415/500})" />
                      </div>
                      <p className="text-[10px] text-[#7a5a3a]">Max spacing: <InlineMath math="s_{\max} \le \min(5d, 450\text{ mm})" />.</p>
                    </div>

                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        Step 8: Check for Shear [Cl. 40]
                      </span>
                      <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px]">
                        <InlineMath math="\tau_v = \frac{V_u}{b \cdot d} \le k \cdot \tau_c" />
                      </div>
                      <p className="text-[10px] text-[#7a5a3a]">where <InlineMath math="k = 1.30 \text{ to } 1.00" /> (slab depth enhancement factor).</p>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBTAB B: TWO-WAY SLAB PROCEDURE */}
              {procedureSubTab === 'twoway' && (
                <div className="space-y-3.5">
                  <p className="text-xs text-[#5a4030] leading-relaxed">
                    Designed in accordance with <strong>IS 456:2000 Annex D</strong> using moment coefficients based on support conditions:
                  </p>

                  <div className="p-4 bg-white rounded-xl border border-[#d8cebb] space-y-2.5 shadow-xs text-xs">
                    <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                      1. Annex D Moment Equations (Clause D-1.1)
                    </span>
                    <p className="text-[11px] text-[#5a4030]">
                      For restrained rectangular slab panels whose corners are prevented from lifting:
                    </p>
                    <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center font-mono text-xs space-y-1">
                      <BlockMath math="M_{ux} = \alpha_x \cdot w_u \cdot L_x^2 \qquad M_{uy} = \alpha_y \cdot w_u \cdot L_x^2" />
                    </div>
                    <p className="text-[10px] text-[#7a5a3a]">
                      where <InlineMath math="\alpha_x, \alpha_y" /> are bending moment coefficients obtained from IS 456 Table 26 based on aspect ratio <InlineMath math="L_y/L_x" /> and edge boundary conditions (9 standard codal cases). Notice both moments use <InlineMath math="L_x^2" />!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        2. Effective Depths in Both Directions
                      </span>
                      <p className="text-[11px] text-[#6a5040]">Short span bars placed in bottom layer:</p>
                      <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px] space-y-1">
                        <div><InlineMath math="d_x = D - \text{cover} - \frac{\phi}{2}" /></div>
                        <div><InlineMath math="d_y = d_x - \phi" /> (resting on short bars)</div>
                      </div>
                    </div>

                    <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                      <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                        3. Middle vs. Edge Strip Reinforcement
                      </span>
                      <p className="text-[11px] text-[#6a5040]">
                        &bull; <strong>Middle Strip (<InlineMath math="3/4" /> width):</strong> Fully reinforced for calculated <InlineMath math="M_{ux}, M_{uy}" />.<br />
                        &bull; <strong>Edge Strip (<InlineMath math="1/8" /> width):</strong> Minimum code steel (<InlineMath math="0.12\% \, bD" />).
                      </p>
                    </div>
                  </div>

                  <TwoWayStripsVisual />
                </div>
              )}
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: DETAILING & TORSION RULES */}
          {/* ========================================================================= */}
          {activeTab === 'detailing' && (
            <motion.div
              key="detailing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="border-b border-[#ddcdb8] pb-3">
                <span className="text-[10px] font-mono uppercase text-amber-800 font-bold">SP 34 &amp; IS 456 Annex D</span>
                <h3 className="text-base sm:text-lg font-black text-[#2c1d11]">
                  Slab Detailing Standards, Curtailment &amp; Corner Torsion Mesh
                </h3>
              </div>

              {/* TORSION REINFORCEMENT RULES (IS 456 D-1.8 to D-1.10) */}
              <div className="bg-white rounded-xl border border-amber-200/80 p-4 shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-amber-100 pb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                    <Grid className="w-4 h-4 text-amber-700" />
                    Corner Torsion Reinforcement Rules (IS 456 Annex D Clauses D-1.8 to D-1.10)
                  </h4>
                  <span className="text-[10px] font-mono text-amber-900 bg-amber-100 px-2 py-0.5 rounded font-bold">
                    Anti-Uplift Mesh
                  </span>
                </div>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  When a restrained slab is loaded, the corners tend to lift off the supports due to torsional twisting moments. 
                  To prevent corner diagonal cracking and restrain uplift, dedicated orthogonal torsion meshes must be installed:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {/* Case 1 */}
                  <div className="p-3 bg-red-50/70 border border-red-200 rounded-xl space-y-1.5">
                    <span className="font-bold text-red-950 block text-[11px] uppercase">
                      Case 1: Both Edges Discontinuous
                    </span>
                    <p className="text-[11px] text-red-900 leading-relaxed">
                      At corners where both intersecting boundary edges are discontinuous (e.g. corner of building):
                    </p>
                    <div className="p-2 bg-white rounded border border-red-100 text-center font-mono font-bold text-red-950 text-xs">
                      <InlineMath math="A_{\text{torsion}} = \frac{3}{4} A_{st,x}^{(+)}" />
                    </div>
                    <p className="text-[10px] text-red-800 leading-tight">
                      Provided in <strong>4 layers</strong> (2 top, 2 bottom) over a square area of size <InlineMath math="L_x / 5 \times L_x / 5" />.
                    </p>
                  </div>

                  {/* Case 2 */}
                  <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5">
                    <span className="font-bold text-amber-950 block text-[11px] uppercase">
                      Case 2: One Edge Continuous
                    </span>
                    <p className="text-[11px] text-amber-900 leading-relaxed">
                      At corners where one edge is continuous over a beam and the other is discontinuous:
                    </p>
                    <div className="p-2 bg-white rounded border border-amber-100 text-center font-mono font-bold text-amber-950 text-xs">
                      <InlineMath math="A_{\text{torsion}} = \frac{3}{8} A_{st,x}^{(+)}" />
                    </div>
                    <p className="text-[10px] text-amber-800 leading-tight">
                      Provided in <strong>4 layers</strong> over a square area of size <InlineMath math="L_x / 5 \times L_x / 5" /> (half of Case 1).
                    </p>
                  </div>

                  {/* Case 3 */}
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1.5">
                    <span className="font-bold text-emerald-950 block text-[11px] uppercase">
                      Case 3: Both Edges Continuous
                    </span>
                    <p className="text-[11px] text-emerald-900 leading-relaxed">
                      At interior corners where both adjacent boundary edges continue into adjacent slab panels:
                    </p>
                    <div className="p-2 bg-white rounded border border-emerald-100 text-center font-mono font-bold text-emerald-950 text-xs">
                      Zero Torsion Steel Required
                    </div>
                    <p className="text-[10px] text-emerald-800 leading-tight">
                      Corner uplift is prevented naturally by continuity of adjacent spans.
                    </p>
                  </div>
                </div>
              </div>

              {/* CURTAILMENT & BENT-UP STANDARDS */}
              <div className="bg-white rounded-xl border border-[#d8cebb] p-4 shadow-xs space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  Curtailment &amp; Bent-Up Detailing Rules (IS 456 &amp; SP 34)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">Continuous Interior Supports:</strong>
                    <p className="text-[11px] text-[#6a5040] leading-relaxed">
                      &bull; 50% of bottom positive bars cranked / bent up at <InlineMath math="0.25 L_x" /> from support face.<br />
                      &bull; Top negative steel <InlineMath math="\ge 0.5 A_{st}^{(-)}" /> extended at least <InlineMath math="0.3 L_x" /> into adjacent span.
                    </p>
                  </div>

                  <div className="p-3 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">Discontinuous End Supports:</strong>
                    <p className="text-[11px] text-[#6a5040] leading-relaxed">
                      &bull; Alternating bars bent up at <InlineMath math="0.15 L_x" /> towards top face.<br />
                      &bull; At least 50% of positive steel (or <InlineMath math="0.12\% \, bD" />) extended straight into support bearing.
                    </p>
                  </div>
                </div>
              </div>

              {/* CHAPTER 5 HIGH-RESOLUTION DETAILING DRAWINGS CAROUSEL */}
              <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-700/80 pb-3">
                  <div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Chapter 5 Detailing Blueprints
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white mt-1">
                      Reinforcement Layout Plans &amp; Cross-Sections (IS 456)
                    </h4>
                  </div>
                  <span className="text-xs text-stone-400">Click any figure to inspect high-res modal</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {/* Figure 1 Card */}
                  <div
                    onClick={() =>
                      setActiveModalImage({
                        src: '/assets/aistudio/image_3bb3eee3.png',
                        title: 'Figure 1: Standard Two-Way Slab Reinforcement Layout Plan (Lx × Ly)',
                        caption: 'Plan arrangement of bottom tensile steel, cranked/bent-up transition zones at 0.25Lx / 0.15Lx, top negative rebar at continuous edges, and wall anchorage.',
                        notes: [
                          'Continuous Edges: Bottom bars bent up at 0.25Lx and 0.25Ly from support center.',
                          'Top Negative Steel: Provided over beams and extended at least 0.3Lx into span.',
                          'Discontinuous Edges: Alternating bars cranked at 0.15Lx with standard hooks.'
                        ]
                      })
                    }
                    className="p-2.5 bg-black/40 rounded-xl border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all group flex flex-col items-center"
                  >
                    <div className="h-28 w-full flex items-center justify-center bg-black/50 rounded overflow-hidden">
                      <img src="/assets/aistudio/image_3bb3eee3.png" alt="Figure 1" className="max-h-full object-contain group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-300 mt-2 text-center">Fig 1: 2-Way Plan Layout</span>
                  </div>

                  {/* Figure 2 Card */}
                  <div
                    onClick={() =>
                      setActiveModalImage({
                        src: '/assets/aistudio/image_846186d9.png',
                        title: 'Figure 2: Longitudinal Section Detailing Along Shorter Span (Lx)',
                        caption: 'Main flexural tension reinforcement, cranked/bent-up bars, and continuous negative rebar across intermediate beam and wall supports.',
                        notes: [
                          'Interior Continuous Beam: Bent up at 0.25Lx, top rebar extends 0.3Lx.',
                          'Discontinuous Wall Support: Cranked at 0.15Lx.',
                          'Cover: 15 mm clear cover maintained to outermost rebar.'
                        ]
                      })
                    }
                    className="p-2.5 bg-black/40 rounded-xl border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all group flex flex-col items-center"
                  >
                    <div className="h-28 w-full flex items-center justify-center bg-black/50 rounded overflow-hidden">
                      <img src="/assets/aistudio/image_846186d9.png" alt="Figure 2" className="max-h-full object-contain group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-300 mt-2 text-center">Fig 2: Section Along Lx</span>
                  </div>

                  {/* Figure 3 Card */}
                  <div
                    onClick={() =>
                      setActiveModalImage({
                        src: '/assets/aistudio/image_5ac88869.png',
                        title: 'Figure 3: Transverse Section Detailing Along Longer Span (Ly)',
                        caption: 'Long-span flexural steel, slab continuation over interior beams, and transverse distribution bars.',
                        notes: [
                          'Interior Beam: Alternating bars cranked at 0.25Ly.',
                          'Exterior Wall End: Bars bent up at 0.15Ly with 90° hooks.',
                          'Orthogonal Tie: Main and distribution steel tied at every intersection node.'
                        ]
                      })
                    }
                    className="p-2.5 bg-black/40 rounded-xl border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all group flex flex-col items-center"
                  >
                    <div className="h-28 w-full flex items-center justify-center bg-black/50 rounded overflow-hidden">
                      <img src="/assets/aistudio/image_5ac88869.png" alt="Figure 3" className="max-h-full object-contain group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-300 mt-2 text-center">Fig 3: Section Along Ly</span>
                  </div>

                  {/* Figure 4 Card */}
                  <div
                    onClick={() =>
                      setActiveModalImage({
                        src: '/assets/aistudio/image_30d970e8.png',
                        title: 'Figure 4: Plan Detailing — Top & Bottom Reinforcement Meshes',
                        caption: 'Plan placement of top negative curtailment rebars and orthogonal bottom continuous tensile mesh.',
                        notes: [
                          'Top Rebars: Placed at slab peripheries and continuous support edges to arrest negative moments.',
                          'Bottom Mesh: Continuous orthogonal grid carrying positive sagging moments.'
                        ]
                      })
                    }
                    className="p-2.5 bg-black/40 rounded-xl border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all group flex flex-col items-center"
                  >
                    <div className="h-28 w-full flex items-center justify-center bg-black/50 rounded overflow-hidden">
                      <img src="/assets/aistudio/image_30d970e8.png" alt="Figure 4" className="max-h-full object-contain group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-300 mt-2 text-center">Fig 4: Top &amp; Bottom Mesh</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FULL-SCREEN IMAGE / DIAGRAM LIGHTBOX MODAL */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="bg-[#1c1b18] text-[#f5f0e8] border border-amber-900/40 rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto custom-scrollbar flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#1c1b18]/95 backdrop-blur-md z-10">
              <div>
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                  IS 456 Chapter 5 Blueprint
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {activeModalImage.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalImage(null)}
                className="p-2 hover:bg-white/10 rounded-full text-stone-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-4 flex-1">
              <div className="bg-[#0f1115] p-2 sm:p-4 rounded-xl border border-white/5 flex items-center justify-center overflow-auto max-h-[60vh] custom-scrollbar">
                <img
                  src={activeModalImage.src}
                  alt={activeModalImage.title}
                  className="max-h-[56vh] w-auto object-contain rounded"
                />
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2 text-xs">
                <p className="text-stone-300 leading-relaxed font-serif italic">
                  {activeModalImage.caption}
                </p>
                {activeModalImage.notes && activeModalImage.notes.length > 0 && (
                  <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] text-amber-200/90 font-mono">
                    {activeModalImage.notes.map((note, idx) => (
                      <p key={idx}>&bull; {note}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-white/10 bg-black/40 flex justify-end">
              <button
                onClick={() => setActiveModalImage(null)}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Done Inspecting
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SlabDesignStudy;
