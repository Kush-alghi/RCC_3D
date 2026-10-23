import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath } from 'react-katex';
import {
  Layers,
  Ruler,
  ShieldCheck,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  X
} from 'lucide-react';

export const StaircaseDesignStudy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'geometry' | 'procedures' | 'detailing'>('geometry');
  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
    caption: string;
    notes?: string[];
  } | null>(null);

  return (
    <div className="flex flex-col md:flex-row h-full min-h-[580px] bg-[#fdfaf5] rounded-2xl border border-[#d8cebb] overflow-hidden text-[#3a2a1a] shadow-sm">
      {/* SIDEBAR NAVIGATION */}
      <div className="w-full md:w-56 bg-[#f3ede1] border-b md:border-b-0 md:border-r border-[#d8cebb] flex md:flex-col shrink-0 p-3 sm:p-4 gap-2">
        <div className="hidden md:block pb-3 border-b border-[#ddcdb8]">
          <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold block">
            IS 456:2000 &bull; Chapter 8
          </span>
          <h3 className="text-xs font-black text-[#2c1d11] tracking-tight uppercase mt-0.5">
            Staircase Design Study
          </h3>
        </div>

        <div className="flex md:flex-col gap-1.5 w-full">
          {[
            { id: 'geometry', label: 'Geometry & Types', icon: Layers, desc: 'Plans & Ergonomics' },
            { id: 'procedures', label: 'Design Procedures', icon: Ruler, desc: '8-Step IS 456 Workflow' },
            { id: 'detailing', label: 'Detailing & SP 34', icon: ShieldCheck, desc: 'Re-entrant Crossing' },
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
          <p>&bull; Clause 33.1 (Effective Span)</p>
          <p>&bull; Clause 33.2 (Landing Loads)</p>
          <p>&bull; Clause 23.2 (L/d Deflection)</p>
          <p>&bull; SP 34 (Re-entrant Detailing)</p>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 bg-transparent space-y-6">
        <AnimatePresence mode="wait">
          {/* ========================================================================= */}
          {/* TAB 1: GEOMETRY & CLASSIFICATIONS */}
          {/* ========================================================================= */}
          {activeTab === 'geometry' && (
            <motion.div
              key="geometry"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              <div className="border-b border-[#ddcdb8] pb-3">
                <span className="text-[10px] font-mono uppercase text-amber-800 font-bold">Chapter 8 Fundamentals</span>
                <h3 className="text-base sm:text-lg font-black text-[#2c1d11]">
                  Staircase Classifications, Geometry &amp; Ergonomic Proportions
                </h3>
              </div>

              {/* General Definition */}
              <div className="bg-white rounded-xl border border-[#d8cebb] p-4 shadow-xs space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  1. Fundamental Definition
                </h4>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  A <strong>staircase</strong> is a series of stepped treads and vertical risers supported on an inclined 
                  reinforced concrete waist slab or cantilever beam, designed to provide safe, comfortable, and continuous vertical pedestrian access between floor levels.
                </p>
              </div>

              {/* Architectural Classifications */}
              <div className="bg-white rounded-xl border border-[#d8cebb] p-4 shadow-xs space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  2. Architectural Classifications (By Plan Configuration)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">1. Straight Staircase</strong>
                    <p className="text-[11px] text-[#6a5040]">Runs straight in a single direction without any turns between levels.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">2. Quarter-Turn Staircase</strong>
                    <p className="text-[11px] text-[#6a5040]">Turns at an L-shaped <InlineMath math="90^\circ" /> angle via an intermediate landing.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">3. Dog-Legged Staircase</strong>
                    <p className="text-[11px] text-[#6a5040]">Reverses direction by <InlineMath math="180^\circ" /> via a landing with <strong>zero open space</strong> between flights.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1">
                    <strong className="text-amber-950 block text-[11px]">4. Open-Well Staircase</strong>
                    <p className="text-[11px] text-[#6a5040]">Reverses by <InlineMath math="180^\circ" /> with an open central vertical well between flights.</p>
                  </div>
                  <div className="p-2.5 bg-[#fdfaf7] border border-[#e2d8c3] rounded-lg space-y-1 sm:col-span-2">
                    <strong className="text-amber-950 block text-[11px]">5. Circular / Spiral Staircase</strong>
                    <p className="text-[11px] text-[#6a5040]">Steps radiate symmetrically around a central circular shaft/newel, minimizing floor footprint.</p>
                  </div>
                </div>
              </div>

              {/* Structural Spanning Action */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-2 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Longitudinally Spanning
                  </span>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    Waist slab spans parallel to the direction of pedestrian travel, resting on transverse landing beams, 
                    load-bearing walls, or floor slabs at top and bottom ends. Designed as an inclined <strong>one-way slab</strong>.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-2 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Transversely Spanning (Cantilever)
                  </span>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    Steps span laterally perpendicular to pedestrian travel, cantilevered from a central spine wall or supported between side wall stringers. Each individual step acts as a small beam.
                  </p>
                </div>
              </div>

              {/* Ergonomics & Proportions Card */}
              <div className="bg-white rounded-xl border border-[#d8cebb] p-4 shadow-xs space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  Codal Ergonomics &amp; Geometric Proportions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                  <div className="p-2.5 bg-amber-50/70 rounded-lg border border-amber-200/70 text-center space-y-1">
                    <span className="font-bold text-amber-950 text-[10px] uppercase block">Tread-Riser Formula</span>
                    <div className="font-mono font-bold text-xs text-amber-900">
                      <InlineMath math="T + 2R = 550\text{ to }700\text{ mm}" />
                    </div>
                    <span className="text-[10px] text-[#7a5a3a]">Stride rule: <InlineMath math="2R + T \approx 600\text{ mm}" /></span>
                  </div>

                  <div className="p-2.5 bg-amber-50/70 rounded-lg border border-amber-200/70 text-center space-y-1">
                    <span className="font-bold text-amber-950 text-[10px] uppercase block">Riser Height (R)</span>
                    <div className="font-mono font-bold text-xs text-amber-900">
                      <InlineMath math="R \le 200\text{ mm}" />
                    </div>
                    <span className="text-[10px] text-[#7a5a3a]">Residential: 150-175 mm | Public: 150 mm</span>
                  </div>

                  <div className="p-2.5 bg-amber-50/70 rounded-lg border border-amber-200/70 text-center space-y-1">
                    <span className="font-bold text-amber-950 text-[10px] uppercase block">Tread Width (T)</span>
                    <div className="font-mono font-bold text-xs text-amber-900">
                      <InlineMath math="T \ge 250\text{ mm}" />
                    </div>
                    <span className="text-[10px] text-[#7a5a3a]">Residential: 250-275 mm | Public: 300 mm</span>
                  </div>

                  <div className="p-2.5 bg-amber-50/70 rounded-lg border border-amber-200/70 text-center space-y-1">
                    <span className="font-bold text-amber-950 text-[10px] uppercase block">Pitch &amp; Headroom</span>
                    <div className="font-mono font-bold text-xs text-amber-900">
                      Slope &le; 38&deg; &bull; &ge; 2.0 m
                    </div>
                    <span className="text-[10px] text-[#7a5a3a]">Clear headroom &ge; 2.0 m; Width &gt; 1.0 m</span>
                  </div>
                </div>
              </div>

              {/* FIGURE 1 CARD */}
              <div
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/image_d8833859.png',
                    title: 'Figure 1: Staircase Types, Waist Slab Profile & Step Detail',
                    caption: 'Top: Architectural plan types including Straight flight, Quarter-turn, and Dog-legged. Bottom: Longitudinal waist slab section showing landings and waist slab depth; Step detail showing Rise (R), Going (G), and nosing.',
                    notes: [
                      'Straight: Single run from floor to floor.',
                      'Quarter-turn: L-shaped configuration with 90° turn.',
                      'Dog-legged: Flights run in opposite directions connected by a half-turn landing with zero well.',
                      'Waist slab depth: Structural slab thickness perpendicular to the inclined soffit.',
                      'Step detail: Concrete step formed with Rise (R) and Going (G).'
                    ]
                  })
                }
                className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-xl p-3.5 shadow-md flex items-center justify-between gap-3 cursor-pointer hover:border-amber-500/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 bg-black/60 rounded flex items-center justify-center overflow-hidden shrink-0">
                    <img src="/assets/aistudio/image_d8833859.png" alt="Figure 1" className="max-h-full object-contain group-hover:scale-105 transition-transform" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">Chapter 8 Figure 1</span>
                    <h4 className="text-xs font-bold text-white">Staircase Types, Waist Slab Profile &amp; Step Detail</h4>
                  </div>
                </div>
                <span className="text-xs text-amber-400 font-bold flex items-center gap-1 shrink-0">
                  Inspect <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: DESIGN PROCEDURES (8 STEPS) */}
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
              <div className="border-b border-[#ddcdb8] pb-3">
                <span className="text-[10px] font-mono uppercase text-amber-800 font-bold">IS 456 Clause 33</span>
                <h3 className="text-base sm:text-lg font-black text-[#2c1d11]">
                  8-Step Design Procedure for Longitudinally Spanning Staircases
                </h3>
              </div>

              {/* Step 1 & 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-2 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Step 1: Waist Slab Thickness (<InlineMath math="d" />)
                  </span>
                  <p className="text-[11px] text-[#6a5040]">Based on span-to-depth deflection control:</p>
                  <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px] font-bold">
                    <InlineMath math="\frac{L}{d} \le \alpha \times \beta \times \gamma \times \delta \implies \frac{L}{d} \approx 20 \text{ to } 25" />
                  </div>
                  <p className="text-[10px] text-[#7a5a3a]">Overall thickness: <InlineMath math="D = d + 20\text{ mm cover} + \phi/2" />.</p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-2 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Step 2: Slope-to-Plan Load Conversion
                  </span>
                  <div className="space-y-1 text-[11px] text-[#5a4030]">
                    <div className="p-1.5 bg-amber-50 rounded font-mono text-[10.5px]">
                      <InlineMath math="w_{\text{slab, plan}} = \frac{25 \cdot D \cdot \sqrt{R^2 + T^2}}{T}" />
                    </div>
                    <div className="p-1.5 bg-amber-50 rounded font-mono text-[10.5px]">
                      <InlineMath math="w_{\text{step}} = 0.5 \times R \times 25 = 12.5 R \text{ (kN/m}^2\text{)}" />
                    </div>
                  </div>
                </div>
              </div>

              {/* FIGURE 2 PREVIEW */}
              <div
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/image_c732dca4.png',
                    title: 'Figure 2: Step Load on Slope & Conversion to Horizontal Span',
                    caption: 'Conversion of step gravity loads along inclined slant length l_s into an equivalent uniformly distributed load (UDL) w acting over horizontal projected span l.',
                    notes: [
                      'Slant Length l_s: True inclined slope length of the waist slab flight.',
                      'Horizontal Span l: Plan projection over which bending moments are structurally computed.',
                      'Equivalent UDL conversion ensures accurate mid-span moment calculation.'
                    ]
                  })
                }
                className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-xl p-3 shadow-md flex items-center justify-between gap-3 cursor-pointer hover:border-amber-500/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 bg-black/60 rounded flex items-center justify-center overflow-hidden shrink-0">
                    <img src="/assets/aistudio/image_c732dca4.png" alt="Figure 2" className="max-h-full object-contain group-hover:scale-105 transition-transform" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">Chapter 8 Figure 2</span>
                    <h4 className="text-xs font-bold text-white">Step Gravity Load Transformation into Plan UDL</h4>
                  </div>
                </div>
                <span className="text-xs text-amber-400 font-bold flex items-center gap-1 shrink-0">
                  Inspect <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Step 3 & 4 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-2 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Step 3: Effective Design Span (<InlineMath math="L_e" />) [Cl. 33.1]
                  </span>
                  <div className="space-y-1 text-[11px] text-[#5a4030]">
                    <p><strong>Case 1 (Ends of Landings):</strong> <InlineMath math="L_e = L" /> (c/c of supports).</p>
                    <p><strong>Case 2 (Landing Beams):</strong> <InlineMath math="L_e = G + x + y" /></p>
                    <p className="text-[10px] text-[#7a5a3a]">where <InlineMath math="x, y \le \min(\text{landing width}/2, 1.0\text{ m})" />.</p>
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-2 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Step 4: Factored Load &amp; Moment (<InlineMath math="M_u" />)
                  </span>
                  <div className="p-2 bg-[#3a2a1a] text-[#f5f0e8] rounded text-center font-mono text-[11px] space-y-1">
                    <div><InlineMath math="w_u = 1.5(w_{\text{slab,plan}} + w_{\text{step}} + FF + LL)" /></div>
                    <div><InlineMath math="M_u = \frac{w_u \cdot L_e^2}{8} \qquad V_u = \frac{w_u \cdot L_e}{2}" /></div>
                  </div>
                </div>
              </div>

              {/* FIGURE 3 PREVIEW */}
              <div
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/image_5c5027cc.png',
                    title: 'Figure 3: Effective Span Determination (IS 456 Clause 33.1)',
                    caption: 'Case 1: Stair flight supported at the outer ends of landings on Beam A and Beam B (effective span L between beam centers). Case 2: Supported on landing beams spanning in flight direction where effective span Le = G + x + y.',
                    notes: [
                      'Case 1: Full landing slab spans together with the inclined waist slab.',
                      'Case 2: Intermediate landing beams carry the flights directly.',
                      'Codal Limit: x and y must not exceed half the landing width or 1.0 m, whichever is smaller.'
                    ]
                  })
                }
                className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-xl p-3 shadow-md flex items-center justify-between gap-3 cursor-pointer hover:border-amber-500/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 bg-black/60 rounded flex items-center justify-center overflow-hidden shrink-0">
                    <img src="/assets/aistudio/image_5c5027cc.png" alt="Figure 3" className="max-h-full object-contain group-hover:scale-105 transition-transform" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">Chapter 8 Figure 3</span>
                    <h4 className="text-xs font-bold text-white">Effective Span Configurations: Case 1 vs. Case 2</h4>
                  </div>
                </div>
                <span className="text-xs text-amber-400 font-bold flex items-center gap-1 shrink-0">
                  Inspect <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Step 5, 6, 7, 8 */}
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

                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Step 7: Distribution Steel (<InlineMath math="A_{st,\text{dist}}" />)
                  </span>
                  <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px]">
                    <InlineMath math="A_{st,\text{dist}} \ge 0.12\% \cdot b \cdot D \quad (\text{HYSD})" />
                  </div>
                  <p className="text-[10px] text-[#7a5a3a]">Spacing: <InlineMath math="\le \min(5d, 450\text{ mm})" />.</p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 shadow-xs">
                  <span className="font-bold text-amber-950 uppercase text-[11px] block border-b border-amber-100 pb-1">
                    Step 8: Anchorage &amp; Development (<InlineMath math="L_d" />)
                  </span>
                  <div className="p-2 bg-amber-50 rounded text-center font-mono text-[11px]">
                    <InlineMath math="L_d = \frac{0.87 \cdot f_y \cdot \phi}{4 \cdot \tau_{bd}}" />
                  </div>
                  <p className="text-[10px] text-[#7a5a3a]">Extend main rebars across joints by full <InlineMath math="L_d" />.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: DETAILING & SP 34 RE-ENTRANT JUNCTION */}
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
              <div className="border-b border-[#ddcdb8] pb-3">
                <span className="text-[10px] font-mono uppercase text-amber-800 font-bold">SP 34 &amp; IS 456 Detailing</span>
                <h3 className="text-base sm:text-lg font-black text-[#2c1d11]">
                  Staircase Reinforcement Detailing &amp; Re-entrant Corner Crossing
                </h3>
              </div>

              {/* Re-entrant Corner Crack Prevention Principle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-4 bg-red-50/80 border border-red-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-red-950 uppercase text-xs">
                    <AlertTriangle className="w-4 h-4 text-red-700" />
                    <span>⚠️ The Re-entrant Corner Hazard</span>
                  </div>
                  <p className="text-[11px] text-red-900 leading-relaxed">
                    Where an inclined flight meets a horizontal landing, a re-entrant angle is formed. 
                    If bottom tension steel is bent around the inside corner, tensile tension forces create an 
                    <strong> outward resultant vector</strong> that spalls the cover and bursts the concrete, causing catastrophic brittle failure.
                  </p>
                </div>

                <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-950 uppercase text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>✅ The SP 34 Crossing Solution</span>
                  </div>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    Tensile reinforcement must <strong>NEVER</strong> bend around the inside corner. Instead, bottom flight rebars 
                    continue straight through the knuckle into the top compression zone of the landing for at least development length <InlineMath math="L_d" />. 
                    Landing bottom steel similarly crosses into the top of the waist slab.
                  </p>
                </div>
              </div>

              {/* FIGURE 4: REVISED STAIRCASE DETAILING BLUEPRINT */}
              <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-700/80 pb-3">
                  <div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Chapter 8 Figure 4 Blueprint
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white mt-1">
                      Revised Staircase Reinforcement Layout &amp; Landing Beam Detailing
                    </h4>
                  </div>
                  <button
                    onClick={() =>
                      setActiveModalImage({
                        src: '/assets/aistudio/image_7535c471.png',
                        title: 'Figure 4: Detailed Staircase Reinforcement Layout & Re-entrant Anchorage (SP 34)',
                        caption: 'Revised reinforcement detailing at the flight-landing junction showing main bottom steel crossing cleanly through the re-entrant corner, development length Ld extension into the waist slab compression zone and landing beam, transverse distribution rebars, and closed beam stirrups.',
                        notes: [
                          'Re-entrant Corner Crossing Rule: Tensile reinforcement must NEVER be bent continuously around the interior re-entrant corner. Bottom bars from the flight cross straight through and anchor into the landing compression zone, while landing bottom bars cross and anchor into the flight slab.',
                          'Development Length (Ld): The blue arc denotes development length Ld anchored securely into the waist slab compression zone. The bottom rebar extends horizontally across the landing beam by at least full Ld.',
                          'Landing Beam Integration: Closed stirrups encircle longitudinal bars in the landing beam, safely resisting vertical reaction forces.',
                          'Transverse Distribution Bars: Circular red dots designate distribution rebars across the flight width (spacing ≤ min(5d, 450 mm)).',
                          'Break Line: Indicates continuous slab continuation into the upper flight or intermediate floor level.'
                        ]
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs transition-all shadow-xs shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    <span>Inspect High-Res Modal</span>
                  </button>
                </div>

                <div
                  onClick={() =>
                    setActiveModalImage({
                      src: '/assets/aistudio/image_7535c471.png',
                      title: 'Figure 4: Detailed Staircase Reinforcement Layout & Re-entrant Anchorage (SP 34)',
                      caption: 'Revised reinforcement detailing at the flight-landing junction showing main bottom steel crossing cleanly through the re-entrant corner, development length Ld extension into the waist slab compression zone and landing beam, transverse distribution rebars, and closed beam stirrups.',
                      notes: [
                        'Re-entrant Corner Crossing Rule: Tensile reinforcement must NEVER be bent continuously around the interior re-entrant corner. Bottom bars from the flight cross straight through and anchor into the landing compression zone, while landing bottom bars cross and anchor into the flight slab.',
                        'Development Length (Ld): The blue arc denotes development length Ld anchored securely into the waist slab compression zone. The bottom rebar extends horizontally across the landing beam by at least full Ld.',
                        'Landing Beam Integration: Closed stirrups encircle longitudinal bars in the landing beam, safely resisting vertical reaction forces.',
                        'Transverse Distribution Bars: Circular red dots designate distribution rebars across the flight width (spacing ≤ min(5d, 450 mm)).',
                        'Break Line: Indicates continuous slab continuation into the upper flight or intermediate floor level.'
                      ]
                    })
                  }
                  className="relative group cursor-pointer overflow-hidden rounded-xl bg-[#0f1115] border border-stone-800 p-2 sm:p-3 flex flex-col items-center"
                >
                  <img
                    src="/assets/aistudio/image_7535c471.png"
                    alt="Figure 4: Revised Staircase Detailing"
                    className="w-full max-w-2xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
                    Click to view high-resolution diagram lightbox
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs text-stone-300 space-y-1">
                  <strong className="text-amber-300 block text-[11px] uppercase">
                    Detailing Blueprint Features:
                  </strong>
                  <p>&bull; <strong>Blue Arc (<InlineMath math="L_d" />):</strong> Denotes required development length anchorage extended into the waist slab compression zone.</p>
                  <p>&bull; <strong>Landing Beam (<InlineMath math="L_d" />):</strong> Bottom tensile reinforcement extends horizontally across the landing beam by full development length <InlineMath math="L_d" />.</p>
                  <p>&bull; <strong>Red Circular Dots:</strong> Transverse secondary distribution steel tied across every step.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FULL-SCREEN IMAGE LIGHTBOX MODAL */}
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
                  IS 456 &amp; SP 34 Staircase Detailing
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

export default StaircaseDesignStudy;
