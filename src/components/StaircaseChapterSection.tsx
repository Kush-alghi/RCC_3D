import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Bookmark,
  Layers,
  Maximize2,
  X
} from 'lucide-react';

export const StaircaseChapterSection: React.FC = () => {
  // Lightbox modal state for full-screen figure inspection
  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
    caption: string;
    notes?: string[];
  } | null>(null);

  return (
    <div className="space-y-12 text-[#3a2a1a]">
      {/* ========================================================================= */}
      {/* CHAPTER HEADER */}
      {/* ========================================================================= */}
      <div className="border-b-2 border-[#b89a68] pb-5">
        <div className="flex items-center gap-2 text-amber-800 text-xs font-mono uppercase tracking-widest mb-1.5">
          <Bookmark className="w-4 h-4 text-amber-700" />
          <span>IS 456:2000 • Chapter 8 Structural Design of Staircases</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-[#2c1d11] tracking-tight flex items-center gap-3">
          <Layers className="w-7 h-7 text-amber-700 shrink-0" />
          Chapter 8: Design of Staircases (IS 456 Clause 33)
        </h1>
        <p className="text-xs md:text-sm text-[#7a5a3a] mt-2 italic font-serif leading-relaxed">
          Architectural and Structural Classifications, Tread-Riser Ergonomic Proportions, 
          Waist Slab Load Conversions, Effective Span Criteria (Clause 33.1), Moment Formulations, 
          and SP 34 Re-entrant Junction Detailing.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 1. ARCHITECTURAL & STRUCTURAL CLASSIFICATIONS & GENERAL PROPORTIONS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            1
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Staircase Classifications, Geometry &amp; Ergonomic Proportions
          </h2>
        </div>

        {/* Intro */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            A <strong>staircase</strong> consists of an inclined flight of stepped treads and vertical risers (supported on an underlying inclined 
            waist slab or cantilever stringer) designed to provide safe, comfortable, and continuous vertical pedestrian access between different 
            building floor levels.
          </p>
        </div>

        {/* 1.A Architectural Classification */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. Architectural Classification (By Plan Geometry)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <strong className="text-[#3a2a1a] block text-xs">1. Straight Staircase</strong>
              <p className="text-[11px] text-[#6a5040]">
                Runs straight in a single direction without any turn or change of orientation between floors.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <strong className="text-[#3a2a1a] block text-xs">2. Quarter-Turn Staircase</strong>
              <p className="text-[11px] text-[#6a5040]">
                Turns at an L-shaped <InlineMath math="90^\circ" /> angle via an intermediate square or rectangular landing.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <strong className="text-[#3a2a1a] block text-xs">3. Dog-Legged Staircase</strong>
              <p className="text-[11px] text-[#6a5040]">
                Reverses direction by <InlineMath math="180^\circ" /> via a landing with <strong>no open space / well</strong> between parallel flights. 
                Most common for residential and commercial multi-story buildings.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <strong className="text-[#3a2a1a] block text-xs">4. Open-Well (Newel) Staircase</strong>
              <p className="text-[11px] text-[#6a5040]">
                Reverses direction by <InlineMath math="180^\circ" /> with an open central vertical shaft/well between flights, accommodating elevators or natural illumination.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1 sm:col-span-2">
              <strong className="text-[#3a2a1a] block text-xs">5. Circular / Helical / Spiral Staircase</strong>
              <p className="text-[11px] text-[#6a5040]">
                Steps radiate symmetrically around a central vertical post or circular newel shaft, minimizing footprint for fire escapes or architectural focal points.
              </p>
            </div>
          </div>
        </div>

        {/* 1.B Structural Classification */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Structural Classification (By Spanning Action)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                1. Staircase Spanning Longitudinally
              </span>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                The waist slab spans parallel to the direction of pedestrian travel, supported at its ends on transverse landing beams, 
                walls, or edge floor slabs. Designed as an inclined <strong>one-way slab</strong> carrying stepped dead loads and live loads.
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                2. Staircase Spanning Transversely (Cantilever / Waist Slab)
              </span>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                Steps span perpendicular to the direction of travel, cantilevered from a central spine wall/beam or supported laterally 
                between side wall stringers. Each individual step acts as a small transverse cantilever or simply supported beam.
              </p>
            </div>
          </div>
        </div>

        {/* 1.C General Proportions & Guidelines */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            C. General Ergonomic Proportions &amp; Codal Guidelines
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-amber-950 block text-[11px] uppercase">Tread-Riser Formula</span>
              <div className="bg-amber-50 p-2 rounded text-center font-mono font-bold text-xs">
                <InlineMath math="T + 2R = 550 \text{ to } 700\text{ mm}" />
              </div>
              <span className="text-[10px] text-[#7a5a3a] block">Standard pedestrian stride rule: <InlineMath math="2R + T \approx 600\text{ mm}" />.</span>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-amber-950 block text-[11px] uppercase">Riser Height (<InlineMath math="R" />)</span>
              <p className="text-[11px] text-[#5a4030]">
                • Max Riser: <InlineMath math="R \le 200\text{ mm}" /><br />
                • Residential: <InlineMath math="150\text{--}175\text{ mm}" /> (<InlineMath math="6''\text{--}7''" />)<br />
                • Public/Commercial: <InlineMath math="\approx 150\text{ mm}" /> (<InlineMath math="6''" />)
              </p>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-amber-950 block text-[11px] uppercase">Tread Width (<InlineMath math="T" /> / Going)</span>
              <p className="text-[11px] text-[#5a4030]">
                • Residential: <InlineMath math="225\text{--}275\text{ mm}" /> (<InlineMath math="9''\text{--}11''" />)<br />
                • Public/Commercial: <InlineMath math="300\text{ mm}" /> (<InlineMath math="12''" />)
              </p>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-amber-950 block text-[11px] uppercase">Pitch &amp; Headroom</span>
              <p className="text-[11px] text-[#5a4030]">
                • Max Pitch / Slope: <InlineMath math="\le 38^\circ" /> (ideally <InlineMath math="25^\circ\text{--}35^\circ" />)<br />
                • Min Headroom: <InlineMath math="\ge 2.0\text{ m}" /><br />
                • Min Flight Width: <InlineMath math="> 1.0\text{ m}" />
              </p>
            </div>
          </div>
        </div>

        {/* FIGURE 1: Architectural Classification & Step Detail */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Figure 1 • Architectural Geometry
                </span>
                <span className="text-xs text-stone-400">Flight Configurations &amp; Cross-Section</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Staircase Types, Waist Slab Profile &amp; Step Detail
              </h3>
            </div>
            <button
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/image_d8833859.png',
                  title: 'Figure 1: Staircase Types, Waist Slab Profile & Step Detail',
                  caption: 'Top: Architectural plan types including Straight flight (single run), Quarter-turn (L-shaped, 90° turn), and Dog-legged (180° turn with no open well). Bottom: Longitudinal waist slab section showing landings and waist slab depth; Step detail showing Rise (R), Going (G), nosing projection, and screed finish.',
                  notes: [
                    'Straight flight: Single uninterrupted run from floor to floor.',
                    'Quarter-turn: L-shaped configuration with 90° turn at intermediate landing.',
                    'Dog-legged: Flights run in opposite directions connected by a half-turn landing with zero well width.',
                    'Waist slab depth: Structural slab thickness measured perpendicular to the inclined soffit.',
                    'Step detail: Concrete step formed with Rise (R) and Going (G), covered with decorative protective screed.'
                  ]
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs transition-all shadow-xs shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Inspect High-Res Figure</span>
            </button>
          </div>

          <div 
            className="relative group cursor-pointer overflow-hidden rounded-xl bg-[#0f1115] border border-stone-800 p-2 sm:p-4 flex flex-col items-center"
            onClick={() =>
              setActiveModalImage({
                src: '/assets/aistudio/image_d8833859.png',
                title: 'Figure 1: Staircase Types, Waist Slab Profile & Step Detail',
                caption: 'Top: Architectural plan types including Straight flight (single run), Quarter-turn (L-shaped, 90° turn), and Dog-legged (180° turn with no open well). Bottom: Longitudinal waist slab section showing landings and waist slab depth; Step detail showing Rise (R), Going (G), nosing projection, and screed finish.',
                notes: [
                  'Straight flight: Single uninterrupted run from floor to floor.',
                  'Quarter-turn: L-shaped configuration with 90° turn at intermediate landing.',
                  'Dog-legged: Flights run in opposite directions connected by a half-turn landing with zero well width.',
                  'Waist slab depth: Structural slab thickness measured perpendicular to the inclined soffit.',
                  'Step detail: Concrete step formed with Rise (R) and Going (G), covered with decorative protective screed.'
                ]
              })
            }
          >
            <img
              src="/assets/aistudio/image_d8833859.png"
              alt="Figure 1: Staircase Types, Waist Slab Profile & Step Detail"
              className="w-full max-w-3xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
              <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
            </div>
          </div>
          <p className="text-xs text-stone-400 italic text-center">
            Figure 1: Geometric flight plans (Straight, Quarter-turn, Dog-legged) and step cross-section detailing Going (G), Rise (R), and waist slab depth
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. DESIGN PROCEDURE FOR LONGITUDINALLY SPANNING STAIRCASES */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            2
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Design Procedure for Longitudinally Spanning Staircases (IS 456)
          </h2>
        </div>

        <div className="space-y-4">
          {/* STEP 1: Preliminary Thickness */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 1
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Preliminary Thickness of Waist Slab (<InlineMath math="d" />)
              </h3>
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              Effective depth <InlineMath math="d" /> is estimated based on the IS 456 Clause 23.2 span-to-effective-depth deflection control limit:
            </p>
            <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center font-mono text-sm">
              <BlockMath math="\frac{L}{d} \le \alpha \times \beta \times \gamma \times \delta \qquad \implies \quad \frac{L}{d} \approx 20 \text{ to } 25" />
            </div>
            <p className="text-[11px] text-[#7a5a3a]">
              For simply supported flights, a trial ratio of <InlineMath math="L/d \approx 20" /> to <InlineMath math="25" /> is standardly assumed, 
              with overall depth <InlineMath math="D = d + \text{cover} + \phi/2" /> (nominal clear cover <InlineMath math="\ge 20\text{ mm}" />).
            </p>
          </div>

          {/* STEP 2: Load Calculations & FIGURE 2 */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 2
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Load Calculations &amp; Conversion to Horizontal Plan Span
              </h3>
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              Loads acting on the inclined slope must be converted to an equivalent uniformly distributed load acting over the horizontal projected span:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  1. Self-Weight of Inclined Waist Slab
                </span>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Slab thickness <InlineMath math="D" /> acts normal to the slope. Converted to horizontal plan area:
                </p>
                <div className="bg-amber-50/70 p-2.5 rounded text-center font-mono text-[11px]">
                  <BlockMath math="w_{\text{slab, plan}} = \frac{w \cdot \sqrt{R^2 + T^2}}{T} = w \cdot \frac{l_s}{l}" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  where <InlineMath math="w = 25 \times D \text{ kN/m}^2" /> (unit weight of RCC = <InlineMath math="25\text{ kN/m}^3" />).
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  2. Self-Weight of Concrete Steps
                </span>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Assuming each triangular step has rise <InlineMath math="R" /> and tread <InlineMath math="T" />:
                </p>
                <div className="bg-amber-50/70 p-2.5 rounded text-center font-mono text-[11px]">
                  <BlockMath math="\text{Vol} = 0.5 \times R \times T \times 1\text{ m}" />
                  <BlockMath math="w_{\text{step}} = 0.5 \times R \times 25 = 12.5 \times R \text{ (kN/m}^2\text{ plan)}" />
                </div>
              </div>
            </div>

            {/* Total Factored Load */}
            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5 text-xs">
              <span className="font-bold block text-xs text-[#3a2a1a]">3. Total Factored Design Load (<InlineMath math="w_u" />):</span>
              <div className="p-2.5 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg text-center font-mono text-xs">
                <BlockMath math="w_u = 1.5 \times \left(w_{\text{slab, plan}} + w_{\text{step}} + \text{Floor Finish} + \text{Live Load}\right)" />
              </div>
              <p className="text-[10px] text-[#7a5a3a]">
                Live load per IS 875 (Part 2): typically <InlineMath math="3.0\text{ kN/m}^2" /> for residential and <InlineMath math="5.0\text{ kN/m}^2" /> for commercial/public buildings.
              </p>
            </div>

            {/* FIGURE 2: Step Load on Slope & Equivalent Horizontal Span */}
            <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Figure 2 • Loading Transformation
                    </span>
                    <span className="text-xs text-stone-400">Slant Length vs. Horizontal Plan Span</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                    Step Load on the Slope &amp; Conversion to Horizontal Span
                  </h3>
                </div>
                <button
                  onClick={() =>
                    setActiveModalImage({
                      src: '/assets/aistudio/image_c732dca4.png',
                      title: 'Figure 2: Step Load on the Slope & Conversion to Horizontal Span',
                      caption: 'Conversion of step gravity loads along inclined slant length l_s into an equivalent uniformly distributed load (UDL) w acting over horizontal projected span l. Volume = 1/2 · R · T, Wt = Volume · 25 kN/m³, Intensity = Wt / T, Horizontal UDL w = intensity · (l_s / l).',
                      notes: [
                        'Slant Length l_s: True inclined slope length of the waist slab flight.',
                        'Horizontal Span l: Plan projection over which bending moments are structurally computed.',
                        'Triangular step volume = 0.5 · R · T per unit width.',
                        'Equivalent UDL conversion ensures accurate static equilibrium and mid-span moment calculation.'
                      ]
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs transition-all shadow-xs shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect High-Res Figure</span>
                </button>
              </div>

              <div 
                className="relative group cursor-pointer overflow-hidden rounded-xl bg-[#0f1115] border border-stone-800 p-2 sm:p-4 flex flex-col items-center"
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/image_c732dca4.png',
                    title: 'Figure 2: Step Load on the Slope & Conversion to Horizontal Span',
                    caption: 'Conversion of step gravity loads along inclined slant length l_s into an equivalent uniformly distributed load (UDL) w acting over horizontal projected span l. Volume = 1/2 · R · T, Wt = Volume · 25 kN/m³, Intensity = Wt / T, Horizontal UDL w = intensity · (l_s / l).',
                    notes: [
                      'Slant Length l_s: True inclined slope length of the waist slab flight.',
                      'Horizontal Span l: Plan projection over which bending moments are structurally computed.',
                      'Triangular step volume = 0.5 · R · T per unit width.',
                      'Equivalent UDL conversion ensures accurate static equilibrium and mid-span moment calculation.'
                    ]
                  })
                }
              >
                <img
                  src="/assets/aistudio/image_c732dca4.png"
                  alt="Figure 2: Step Load on the Slope & Conversion to Horizontal Span"
                  className="w-full max-w-3xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
                  <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
                </div>
              </div>
              <p className="text-xs text-stone-400 italic text-center">
                Figure 2: Step gravity load integration along the inclined flight and transformation to equivalent horizontal UDL over span l
              </p>
            </div>
          </div>

          {/* STEP 3: Effective Span Determination & FIGURE 3 */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 3
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Effective Span Determination (<InlineMath math="L_e" />) [IS 456 Clause 33.1]
              </h3>
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              In accordance with IS 456:2000 Clause 33.1, the effective design span <InlineMath math="L_e" /> depends on the structural support boundaries:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  Case 1: Supported at Ends of Landings
                </span>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  When the flight is supported at the outer ends of the landings on beams or walls:
                </p>
                <div className="bg-amber-50/70 p-2 rounded text-center font-mono text-[11px]">
                  <BlockMath math="L_e = L \quad (\text{center-to-center of supports})" />
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  Case 2: Supported on Landing Beams (IS 456 Fig. 17)
                </span>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  When landing spans in the direction of the flight and is supported at the edges:
                </p>
                <div className="bg-amber-50/70 p-2 rounded text-center font-mono text-[11px]">
                  <BlockMath math="L_e = G + x + y" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  where <InlineMath math="G" /> is total Going of steps, and <InlineMath math="x, y" /> are effective landing extensions (<InlineMath math="x = \min(\text{landing width}/2, \, 1.0\text{ m})" />).
                </p>
              </div>
            </div>

            {/* FIGURE 3: Effective Span Determination */}
            <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Figure 3 • Codal Span Definitions
                    </span>
                    <span className="text-xs text-stone-400">IS 456 Clause 33.1 &amp; Figure 17</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                    Effective Span Configurations: Case 1 vs. Case 2
                  </h3>
                </div>
                <button
                  onClick={() =>
                    setActiveModalImage({
                      src: '/assets/aistudio/image_5c5027cc.png',
                      title: 'Figure 3: Effective Span Determination (IS 456 Clause 33.1)',
                      caption: 'Case 1: Stair flight supported at the outer ends of landings on Beam A and Beam B (effective span L between beam centers). Case 2: Stair flight supported on landing beams spanning in flight direction where effective span Le = G + x + y (where x and y are each less than 1 m).',
                      notes: [
                        'Case 1: Full landing slab spans together with the inclined waist slab between end supporting beams.',
                        'Case 2: Intermediate landing beams carry the flights directly; effective extensions x and y add to Going G.',
                        'Codal Limit: x and y must not exceed half the landing width or 1.0 m, whichever is smaller.'
                      ]
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs transition-all shadow-xs shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect High-Res Figure</span>
                </button>
              </div>

              <div 
                className="relative group cursor-pointer overflow-hidden rounded-xl bg-[#0f1115] border border-stone-800 p-2 sm:p-4 flex flex-col items-center"
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/image_5c5027cc.png',
                    title: 'Figure 3: Effective Span Determination (IS 456 Clause 33.1)',
                    caption: 'Case 1: Stair flight supported at the outer ends of landings on Beam A and Beam B (effective span L between beam centers). Case 2: Stair flight supported on landing beams spanning in flight direction where effective span Le = G + x + y (where x and y are each less than 1 m).',
                    notes: [
                      'Case 1: Full landing slab spans together with the inclined waist slab between end supporting beams.',
                      'Case 2: Intermediate landing beams carry the flights directly; effective extensions x and y add to Going G.',
                      'Codal Limit: x and y must not exceed half the landing width or 1.0 m, whichever is smaller.'
                    ]
                  })
                }
              >
                <img
                  src="/assets/aistudio/image_5c5027cc.png"
                  alt="Figure 3: Effective Span Determination"
                  className="w-full max-w-3xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
                  <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
                </div>
              </div>
              <p className="text-xs text-stone-400 italic text-center">
                Figure 3: Codal effective span definitions for staircases supported at landing extremities (Case 1) vs. landing edge beams (Case 2)
              </p>
            </div>
          </div>

          {/* STEP 4 & 5: Structural Analysis & Section Depth Check */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Steps 4 &amp; 5
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Structural Analysis, Factored Moments &amp; Depth Verification
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  Step 4: Mid-Span Bending Moment (<InlineMath math="M_u" />)
                </span>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Assuming a simply supported idealized one-way slab under factored uniform load <InlineMath math="w_u" />:
                </p>
                <div className="bg-amber-50/70 p-2.5 rounded text-center font-mono text-[11px]">
                  <BlockMath math="M_u = \frac{w_u \cdot L_e^2}{8} \qquad R_A = R_B = \frac{w_u \cdot L_e}{2}" />
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  Step 5: Limiting Depth Check (<InlineMath math="d_{\text{req}}" />)
                </span>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Checking that concrete does not crush in compression under balanced limiting moment:
                </p>
                <div className="bg-amber-50/70 p-2.5 rounded text-center font-mono text-[11px]">
                  <BlockMath math="d_{\text{req}} = \sqrt{\frac{M_u}{Q \cdot f_{ck} \cdot b}} \le d_{\text{provided}}" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  where <InlineMath math="Q = 0.138" /> (Fe 415), <InlineMath math="Q = 0.133" /> (Fe 500), and <InlineMath math="b = 1000\text{ mm}" /> unit width.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 6 & 7: Reinforcement Calculations */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Steps 6 &amp; 7
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Main Tensile &amp; Secondary Distribution Reinforcement
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  Step 6: Main Tensile Steel (<InlineMath math="A_{st}" />)
                </span>
                <p className="text-[11px] text-[#6a5040]">
                  Longitudinal main bars placed along the bottom of the inclined waist slab:
                </p>
                <div className="bg-amber-50/70 p-2 rounded text-center font-mono text-[11px]">
                  <BlockMath math="M_u = 0.87 f_y A_{st} d \left(1 - \frac{f_y A_{st}}{f_{ck} b d}\right)" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  Typically 10 mm or 12 mm bars spaced at <InlineMath math="\le \min(3d, 300\text{ mm})" />.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  Step 7: Distribution Steel (<InlineMath math="A_{st,\text{dist}}" />)
                </span>
                <p className="text-[11px] text-[#6a5040]">
                  Transverse distribution bars tied perpendicular to main rebars across each step:
                </p>
                <div className="bg-amber-50/70 p-2 rounded text-center font-mono text-[11px]">
                  <BlockMath math="A_{st,\text{dist}} \ge 0.12\% \, b D \quad (\text{HYSD / TMT Fe 415/500})" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  Typically 8 mm bars spaced at <InlineMath math="\le \min(5d, 450\text{ mm})" />.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 8: Development Length Check */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 8
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Development Length &amp; Anchorage Check (<InlineMath math="L_d" />) [IS 456 Clause 26.2.1]
              </h3>
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              Main longitudinal tension bars must extend into the supporting landing beams or slabs by at least full development length <InlineMath math="L_d" />:
            </p>
            <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center font-mono text-xs">
              <BlockMath math="L_d = \frac{0.87 \cdot f_y \cdot \phi}{4 \cdot \tau_{bd}} \qquad (\tau_{bd} \text{ increased by } 60\% \text{ for deformed bars in tension})" />
            </div>
            <p className="text-[11px] text-[#7a5a3a]">
              For Fe 415 in M20 concrete, <InlineMath math="L_d \approx 47 \phi" />; for Fe 500 in M25 concrete, <InlineMath math="L_d \approx 49 \phi" />.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. DETAILED STAIRCASE REINFORCEMENT LAYOUT (SP 34) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            3
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Detailed Staircase Reinforcement Layout (SP 34 &amp; IS 456)
          </h2>
        </div>

        {/* FIGURE 4: Detailed Staircase Reinforcement Layout */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Figure 4 • Detailing Blueprint
                </span>
                <span className="text-xs text-stone-400">SP 34 / IS 456 Rebar Splicing Standard</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Detailed Staircase Reinforcement Layout &amp; Re-entrant Anchorage
              </h3>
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
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Inspect High-Res Figure</span>
            </button>
          </div>

          <div 
            className="relative group cursor-pointer overflow-hidden rounded-xl bg-[#0f1115] border border-stone-800 p-2 sm:p-4 flex flex-col items-center"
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
          >
            <img
              src="/assets/aistudio/image_7535c471.png"
              alt="Figure 4: Detailed Staircase Reinforcement Layout & Re-entrant Anchorage (SP 34)"
              className="w-full max-w-4xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
              <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
            </div>
          </div>
          <p className="text-xs text-stone-400 italic text-center">
            Figure 4: SP 34 standard reinforcement detailing at landing beam junction highlighting development length Ld, crossing rebar paths, and re-entrant corner crack prevention
          </p>
        </div>

        {/* Codal Detailing Rules & Re-entrant Corner Warning */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            Key Detailing Principles &amp; Re-entrant Corner Crack Prevention
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-red-50/70 border border-red-200 rounded-xl space-y-2">
              <span className="font-bold text-red-950 uppercase text-xs block border-b border-red-200 pb-1">
                ⚠️ The Re-entrant Corner Failure Mode
              </span>
              <p className="text-red-900 leading-relaxed text-[11px]">
                When an inclined flight meets a horizontal landing, a re-entrant angle is formed. 
                If the bottom tensile reinforcement is simply bent around the inside corner, tensile tension forces will create an 
                <strong> outward resultant force</strong> that splits and spalls the concrete cover, causing brittle tearing failure.
              </p>
            </div>

            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
              <span className="font-bold text-emerald-950 uppercase text-xs block border-b border-emerald-200 pb-1">
                ✅ Correct Crossing &amp; Anchorage Solution (SP 34)
              </span>
              <p className="text-emerald-900 leading-relaxed text-[11px]">
                The bottom tensile reinforcement of the flight must continue straight through the junction into the <strong>top compression zone</strong> of 
                the landing slab for a full development length <InlineMath math="L_d" />. 
                Similarly, the bottom reinforcement of the landing continues into the top of the waist slab, crossing cleanly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FULL-SCREEN IMAGE / DIAGRAM LIGHTBOX MODAL */}
      {/* ========================================================================= */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="bg-[#1c1b18] text-[#f5f0e8] border border-amber-900/40 rounded-2xl max-w-5xl w-full max-h-[94vh] overflow-y-auto custom-scrollbar flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#1c1b18]/95 backdrop-blur-md z-10">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                  IS 456 Structural Staircase Blueprint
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
              <div className="bg-[#0f1115] p-2 sm:p-4 rounded-xl border border-white/5 flex items-center justify-center overflow-auto max-h-[68vh] custom-scrollbar">
                <img
                  src={activeModalImage.src}
                  alt={activeModalImage.title}
                  className="max-h-[65vh] w-auto object-contain rounded"
                />
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2 text-xs">
                <p className="text-stone-300 leading-relaxed font-serif italic">
                  {activeModalImage.caption}
                </p>
                {activeModalImage.notes && activeModalImage.notes.length > 0 && (
                  <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] text-amber-200/90 font-mono">
                    {activeModalImage.notes.map((note, idx) => (
                      <p key={idx}>• {note}</p>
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

export default StaircaseChapterSection;
