import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Bookmark,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Maximize2,
  X,
  Compass
} from 'lucide-react';

export const FootingsChapterSection: React.FC = () => {
  // Lightbox modal state for inspecting figures in full screen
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
          <span>IS 456:2000 • Chapter 7 Structural Foundations</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-[#2c1d11] tracking-tight flex items-center gap-3">
          <Layers className="w-7 h-7 text-amber-700 shrink-0" />
          Chapter 7: Limit State Design of Footings &amp; Foundations
        </h1>
        <p className="text-xs md:text-sm text-[#7a5a3a] mt-2 italic font-serif leading-relaxed">
          Sub-Structure Mechanics, Soil Reactions, Codal Edge Thicknesses, Critical Sections for Shear &amp; Moment, 
          Isolated Footing Design Procedure, Eccentric Loading &amp; Middle-Third Rule, Combined Footings, 
          Strap Footings, and Rigid Mat Foundations (IS 456 Clauses 31.6, 34 &amp; SP:16).
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 1. SUB-STRUCTURE DEFINITION & SOIL MECHANICS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            1
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Sub-Structure Definition, Soil Reactions &amp; Foundation Types
          </h2>
        </div>

        {/* 1.A Definition */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. Sub-Structure Definition &amp; Primary Design Criteria
          </h3>
          <p className="text-xs md:text-sm leading-relaxed text-[#5a4030]">
            The <strong>foundation</strong> is that structural part of the sub-structure located below ground level that 
            safely transmits all dead, live, wind, and seismic loads acting on the superstructure to the underlying soil strata.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-2">
              <div className="flex items-center gap-2 text-emerald-950 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Criterion 1: Ultimate Bearing Capacity Safety</span>
              </div>
              <p className="text-emerald-900 leading-relaxed text-[11px]">
                Safe load transmission to the ground without experiencing shear failure or rupture of the supporting soil mass. 
                Factored soil pressure must not exceed the ultimate bearing capacity divided by safety factor (Safe Bearing Capacity <InlineMath math="q_a" />).
              </p>
            </div>

            <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-950 font-bold">
                <CheckCircle2 className="w-4 h-4 text-blue-700" />
                <span>Criterion 2: Serviceability Settlement Limits</span>
              </div>
              <p className="text-blue-900 leading-relaxed text-[11px]">
                Total settlement and differential settlement between adjacent columns must remain strictly within permissible codal limits 
                (IS 1904) to prevent structural cracking, frame distortion, and secondary tilting.
              </p>
            </div>
          </div>
        </div>

        {/* 1.B Soil Reaction & Pressure Distribution */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Soil Reaction &amp; Real vs. Assumed Pressure Distribution
          </h3>
          <p className="text-xs text-[#5a4030] leading-relaxed">
            The actual contact soil reaction beneath a rigid footing is not completely uniform; it depends on the elastic and plastic nature of the soil strata:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <span className="font-bold text-[#3a2a1a] block text-[11px] uppercase text-amber-900">
                1. Cohesive Soils (Clay)
              </span>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Soil pressure is <strong>maximum at the outer edges</strong> and <strong>minimum at the center</strong>. 
                Shear resistance along footing boundaries restrains soil displacement, elevating edge stresses.
              </p>
            </div>

            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <span className="font-bold text-[#3a2a1a] block text-[11px] uppercase text-blue-900">
                2. Cohesionless Soils (Sand)
              </span>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Soil pressure is <strong>maximum at the center</strong> and <strong>minimum at the edges</strong>. 
                Because sand lacks cohesion, edge soil easily yields outward, shifting the bulk of resistance inward.
              </p>
            </div>

            <div className="p-3.5 bg-amber-50/70 border border-amber-300 rounded-xl shadow-xs space-y-1.5">
              <span className="font-bold text-amber-950 block text-[11px] uppercase">
                3. Practical Design Assumption
              </span>
              <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
                For structural reinforced concrete design calculations (IS 456), footings are assumed to be <strong>completely rigid</strong>, 
                producing a <strong>uniform average upward stress distribution</strong> across the entire base.
              </p>
            </div>
          </div>
        </div>

        {/* 1.C Types of Foundations */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            C. Classification &amp; Types of Foundations
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-[#3a2a1a] block text-xs">1. Isolated Footing</span>
              <p className="text-[11px] text-[#6a5040]">
                Supports an individual single column. Most economical and widely used for framed building columns on competent soil.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-[#3a2a1a] block text-xs">2. Wall / Strip Footing</span>
              <p className="text-[11px] text-[#6a5040]">
                Continuous strip footing supporting continuous load-bearing brick masonry or reinforced concrete walls.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-[#3a2a1a] block text-xs">3. Combined Footing</span>
              <p className="text-[11px] text-[#6a5040]">
                Supports two or more columns when they are closely spaced (preventing overlapping pads) or near property boundary lines.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-[#3a2a1a] block text-xs">4. Strap (Cantilever) Footing</span>
              <p className="text-[11px] text-[#6a5040]">
                Connects two isolated footings via a rigid non-soil-supported strap beam to equilibrate heavy eccentric boundary moments.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1 sm:col-span-2">
              <span className="font-bold text-[#3a2a1a] block text-xs">5. Mat / Raft Foundation</span>
              <p className="text-[11px] text-[#6a5040]">
                A large continuous reinforced concrete slab supporting all structural columns and walls over the entire building footprint, 
                selected when soil bearing capacity is weak or column footprints exceed 50% of the site.
              </p>
            </div>
          </div>
        </div>

        {/* FIGURE 01: Base Soil Pressure Diagrams */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Figure 01 • Soil Mechanics Schematic
                </span>
                <span className="text-xs text-stone-400">IS 456 Structural Soil-Structure Interaction</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Description of Base Soil Pressure Diagrams
              </h3>
            </div>
            <button
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/image_f6a26192.png',
                  title: 'Figure 01 & 02: Base Soil Pressure & Critical Sections Diagram',
                  caption: 'Figure 01: Actual soil reaction distributions for Cohesive Soils (higher edge stress, lower central stress) and Cohesionless Soils (peak central stress, lower edge stress). Figure 02: Critical sections for One-Way Shear at distance d and Two-Way Punching Shear at d/2 from column face.',
                  notes: [
                    'Cohesive Soil (Clay): Stress arrows point upward with higher magnitude at the outer boundary edges of the footing base.',
                    'Cohesionless Soil (Sand): Stress arrows point upward with peak magnitude under the central region, tapering off near the edges.',
                    'Rigid Design Assumption: A uniform planar average upward stress qu is adopted for all practical RC footing design calculations.',
                    'Critical Section (One-Way Shear): Failure plane located at distance d from column face.',
                    'Critical Section (Two-Way Shear): Concentric perimeter located at distance d/2 all around the column.'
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
            className="relative group cursor-pointer overflow-hidden rounded-xl bg-stone-950/80 border border-stone-800 p-2 sm:p-4 flex flex-col items-center"
            onClick={() =>
              setActiveModalImage({
                src: '/assets/aistudio/image_f6a26192.png',
                title: 'Figure 01 & 02: Base Soil Pressure & Critical Sections Diagram',
                caption: 'Figure 01: Actual soil reaction distributions for Cohesive Soils (higher edge stress, lower central stress) and Cohesionless Soils (peak central stress, lower edge stress). Figure 02: Critical sections for One-Way Shear at distance d and Two-Way Punching Shear at d/2 from column face.',
                notes: [
                  'Cohesive Soil (Clay): Higher stress at edges, lower stress at center.',
                  'Cohesionless Soil (Sand): Highest stress at center, lower stress at edges.',
                  'IS 456 adopts uniform upward stress for design.'
                ]
              })
            }
          >
            <img
              src="/assets/aistudio/image_f6a26192.png"
              alt="Figure 01: Description of Base Soil Pressure Diagrams and Figure 02: Critical Sections"
              className="w-full max-w-3xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
              <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
            </div>
          </div>
          <p className="text-xs text-stone-400 italic text-center">
            Figure 01 &amp; 02: Base soil pressure distributions under cohesive/cohesionless soil and codal critical shear sections (IS 456 Clause 34)
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CODAL PROVISIONS FOR FOOTINGS (IS 456 CLAUSE 34) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            2
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Codal Provisions for Footings (IS 456 Clause 34)
          </h2>
        </div>

        {/* 2.A Thickness Requirements */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. Minimum Edge Thickness Requirements (IS 456 Clause 34.1.2)
          </h3>
          <p className="text-xs text-[#5a4030] leading-relaxed">
            In sloped or stepped footings, the effective thickness at the outer peripheral edge must satisfy minimum stiffness limits:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <div className="flex items-center justify-between border-b border-amber-100 pb-1">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs">1. Footing on Soil</span>
                <span className="font-mono text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Cl. 34.1.2
                </span>
              </div>
              <div className="p-3 bg-amber-50/70 rounded-lg text-center font-mono text-sm font-bold text-amber-950">
                <InlineMath math="D_{\text{edge}} \ge 150\text{ mm}" />
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                The thickness at the edge of sloped or stepped footings resting directly on soil subgrade must not be less than <strong>150 mm</strong>.
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <div className="flex items-center justify-between border-b border-amber-100 pb-1">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs">2. Footing on Piles</span>
                <span className="font-mono text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Cl. 34.1.2
                </span>
              </div>
              <div className="p-3 bg-blue-50/70 rounded-lg text-center font-mono text-sm font-bold text-blue-950">
                <InlineMath math="D_{\text{edge}} \ge 300\text{ mm}" />
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                For footings or pile caps resting on piles, the thickness at the edge above the top of the piles must not be less than <strong>300 mm</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* 2.B Critical Sections */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Critical Sections for Bending Moment &amp; Shear (IS 456 Clause 34.2)
          </h3>
          <p className="text-xs text-[#5a4030] leading-relaxed">
            Structural design checks for flexure and shear must be conducted at specific statutory critical locations:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {/* Flexure */}
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <div className="flex items-center gap-2 text-amber-950 font-bold border-b border-amber-100 pb-1">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-[10px] font-bold">1</span>
                <span>Bending Moment (<InlineMath math="M_u" />)</span>
              </div>
              <span className="text-[10px] font-mono text-amber-800 block font-bold">IS 456 Clause 34.2.3.1</span>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                Located directly at the <strong>face of the column, pedestal, or wall</strong>. For masonry walls, at halfway between center and edge of wall.
              </p>
            </div>

            {/* One-way shear */}
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <div className="flex items-center gap-2 text-amber-950 font-bold border-b border-amber-100 pb-1">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center text-[10px] font-bold">2</span>
                <span>One-Way Shear (<InlineMath math="V_{u1}" />)</span>
              </div>
              <span className="text-[10px] font-mono text-blue-800 block font-bold">IS 456 Clause 34.2.4.1(a)</span>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                Located at a distance <strong><InlineMath math="d" /> (effective depth)</strong> away from the face of the column across the full footing width.
              </p>
            </div>

            {/* Two-way shear */}
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <div className="flex items-center gap-2 text-amber-950 font-bold border-b border-amber-100 pb-1">
                <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-900 flex items-center justify-center text-[10px] font-bold">3</span>
                <span>Two-Way (Punching) Shear (<InlineMath math="V_{up}" />)</span>
              </div>
              <span className="text-[10px] font-mono text-purple-800 block font-bold">IS 456 Clause 34.2.4.1(b)</span>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                Located at a distance <strong><InlineMath math="d/2" /></strong> all around the perimeter surrounding the column or pedestal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. STEP-BY-STEP DESIGN PROCEDURE FOR ISOLATED FOOTINGS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            3
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Step-by-Step Design Procedure for Isolated Footings
          </h2>
        </div>

        <div className="space-y-4">
          {/* STEP 1: Load Calculations */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 1
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Service &amp; Factored Load Calculations
              </h3>
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              Column delivers an unfactored working axial load <InlineMath math="P" /> to the footing base. 
              To account for footing self-weight and soil overburden backfill, a <strong>10% surcharge</strong> is standardly added:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] text-center font-mono">
                <span className="text-[10px] text-[#7a5a3a] block uppercase mb-1 font-sans font-bold">Total Service Base Load (For Area Sizing):</span>
                <BlockMath math="W = P + 0.10 P = 1.10 P" />
              </div>
              <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] text-center font-mono">
                <span className="text-[10px] text-[#7a5a3a] block uppercase mb-1 font-sans font-bold">Factored Ultimate Column Load:</span>
                <BlockMath math="P_u = 1.5 \times P" />
              </div>
            </div>
          </div>

          {/* STEP 2: Footing Area Calculation */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 2
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Footing Plan Area Calculation (<InlineMath math="A_{\text{req}}" />)
              </h3>
            </div>
            <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center font-mono text-sm">
              <BlockMath math="A_{\text{req}} = \frac{W}{q_a} = \frac{1.10 P}{q_a}" />
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              where <InlineMath math="q_a" /> is the Safe Bearing Capacity (SBC) of the supporting soil.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] space-y-1">
                <strong>Square Footing:</strong>
                <p className="font-mono text-[11px]"><InlineMath math="B = L = \sqrt{A_{\text{req}}}" /></p>
                <span className="text-[10px] text-[#7a5a3a]">Rounded up to nearest practical 50 mm dimension.</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] space-y-1">
                <strong>Rectangular Footing:</strong>
                <p className="font-mono text-[11px]"><InlineMath math="L \times B \ge A_{\text{req}}" /></p>
                <span className="text-[10px] text-[#7a5a3a]">Proportioned such that projections on both sides are equal: <InlineMath math="(L-a) = (B-b)" />.</span>
              </div>
            </div>
          </div>

          {/* STEP 3: Upward Factored Net Soil Pressure */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 3
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Upward Factored Net Soil Pressure (<InlineMath math="q_u" />)
              </h3>
            </div>
            <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center font-mono text-sm">
              <BlockMath math="q_u = \frac{P_u}{\text{Area Provided}} = \frac{1.5 P}{L \times B} \quad (\text{N/mm}^2 \text{ or kN/m}^2)" />
            </div>
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-950 font-medium">
              💡 <strong>Critical Distinction:</strong> Footing self-weight and soil surcharge act directly downwards, opposing the soil reaction directly under gravity. 
              Hence, self-weight is completely <strong>omitted</strong> when computing upward net pressure (<InlineMath math="q_u" />) responsible for bending moments and shear forces.
            </div>
          </div>

          {/* STEP 4: Depth Determination & Checks */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 4
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Footing Depth Determination &amp; Shear Verifications
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              In footing design, the overall depth is almost always governed by <strong>shear considerations</strong> (punching or one-way shear) 
              rather than bending moment.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* 1. One-way shear */}
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2.5">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  1. One-Way Shear (Beam Action Shear)
                </span>
                <p className="text-[11px] text-[#6a5040]">
                  Evaluated at a distance <InlineMath math="d" /> from the column face across width <InlineMath math="B" />:
                </p>
                <div className="bg-amber-50/70 p-2.5 rounded text-center font-mono text-[11px]">
                  <BlockMath math="V_{u1} = q_u \times B \times \left(\frac{L - a}{2} - d\right)" />
                </div>
                <div className="bg-white p-2 rounded border border-amber-200 text-center font-mono text-[11px]">
                  <BlockMath math="\tau_v = \frac{V_{u1}}{B \cdot d} \le \tau_c" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  where <InlineMath math="\tau_c" /> is permissible shear stress from IS 456 Table 19 based on concrete grade and assumed initial steel ratio (<InlineMath math="p_t \approx 0.15\%\text{--}0.20\%" />).
                </p>
              </div>

              {/* 2. Two-way punching shear */}
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2.5">
                <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                  2. Two-Way / Punching Shear (IS 456 Cl. 31.6.3)
                </span>
                <p className="text-[11px] text-[#6a5040]">
                  Evaluated on critical perimeter <InlineMath math="b_0 = 2(a+d) + 2(b+d)" /> at distance <InlineMath math="d/2" />:
                </p>
                <div className="bg-amber-50/70 p-2.5 rounded text-center font-mono text-[11px]">
                  <BlockMath math="V_{up} = P_u - q_u (a + d)(b + d)" />
                </div>
                <div className="bg-white p-2 rounded border border-amber-200 text-center font-mono text-[11px]">
                  <BlockMath math="\tau_{vp} = \frac{V_{up}}{b_0 \cdot d} \le \tau_c'" />
                </div>
                <div className="bg-purple-50 p-2 rounded border border-purple-200 text-center font-mono text-[11px] text-purple-950">
                  <BlockMath math="\tau_c' = k_s \times 0.25 \sqrt{f_{ck}}" />
                  <span className="text-[10px] block font-sans">
                    where <InlineMath math="k_s = \min(0.5 + \beta_c, 1.0)" /> and <InlineMath math="\beta_c = \frac{\text{short side}}{\text{long side}}" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 5: Reinforcement Design */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 5
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Reinforcement Design &amp; Codal Distribution Rules (IS 456 Clause 34.3)
              </h3>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-xs uppercase text-[#3a2a1a]">1. Bending Moment at Column Face:</span>
              <div className="p-2.5 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg text-center font-mono text-xs">
                <BlockMath math="M_u = q_u \times B \times \frac{\left(\frac{L - a}{2}\right)^2}{2} = \frac{q_u B (L - a)^2}{8}" />
              </div>
              <p className="text-[11px] text-[#5a4030]">
                Tensile steel area <InlineMath math="A_{st}" /> is computed via standard LSM quadratic formulation:
              </p>
              <div className="p-2 bg-amber-50 rounded border border-amber-200 text-center font-mono text-[11px]">
                <BlockMath math="A_{st} = \frac{0.5 f_{ck}}{f_y} \left[1 - \sqrt{1 - \frac{4.6 M_u}{f_{ck} B d^2}}\right] B d" />
              </div>
              <p className="text-[10px] text-[#7a5a3a]">
                Minimum steel requirement = <InlineMath math="0.12\% \, B D" /> (for Fe 415/Fe 500) and <InlineMath math="0.15\% \, B D" /> (for Fe 250).
              </p>
            </div>

            {/* Steel Distribution in Rectangular Footings */}
            <div className="p-4 bg-amber-50/80 border-2 border-amber-300 rounded-xl space-y-3 text-xs">
              <div className="flex items-center gap-2 text-amber-950 font-bold uppercase text-[11px]">
                <Compass className="w-4 h-4 text-amber-700" />
                <span>2. Steel Distribution Rules for Rectangular Footings (IS 456 Clause 34.3.1)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 bg-white rounded-lg border border-amber-200 space-y-1">
                  <strong>Longer Direction (<InlineMath math="L" />):</strong>
                  <p className="text-[11px] text-[#6a5040] leading-relaxed">
                    Longitudinal steel is <strong>distributed uniformly</strong> across the full width <InlineMath math="B" /> of the footing.
                  </p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-amber-200 space-y-1">
                  <strong>Shorter Direction (<InlineMath math="B" />) Central Band Rule:</strong>
                  <p className="text-[11px] text-[#6a5040] leading-relaxed">
                    A heavy concentration of steel must be placed in a <strong>central band of width <InlineMath math="B" /></strong>:
                  </p>
                  <div className="bg-amber-100/70 p-2 rounded text-center font-mono text-[11px] font-bold text-amber-950">
                    <BlockMath math="\frac{\text{Reinforcement in Central Band}}{\text{Total Reinforcement in Short Direction}} = \frac{2}{\beta + 1}" />
                  </div>
                  <span className="text-[10px] text-amber-900 block">
                    where <InlineMath math="\beta = L / B" /> (footing aspect ratio). Remainder is placed equally in outer edge bands.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 6: Load Transfer at Column Base */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-800 text-white font-mono font-bold text-xs">
                Step 6
              </span>
              <h3 className="font-bold text-[#3a2a1a] text-sm sm:text-base">
                Load Transfer at Column Base &amp; Dowel Bars (IS 456 Clause 34.4)
              </h3>
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              Compressive axial stress at the column base is transferred to the footing pad via direct concrete bearing and reinforcement dowels:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
                <span className="font-bold block text-xs text-[#3a2a1a]">Permissible Bearing Stress:</span>
                <div className="bg-amber-50 p-2 rounded text-center font-mono text-[11px]">
                  <BlockMath math="\sigma_{br} = 0.45 f_{ck} \sqrt{\frac{A_1}{A_2}} \le 0.90 f_{ck}" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  where <InlineMath math="A_1" /> is supporting base area and <InlineMath math="A_2" /> is column loaded area (<InlineMath math="\sqrt{A_1/A_2} \le 2.0" />).
                </p>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
                <span className="font-bold block text-xs text-[#3a2a1a]">Dowel Bars &amp; Anchorage:</span>
                <p className="text-[11px] text-[#5a4030] leading-relaxed">
                  • Minimum dowel steel area <InlineMath math="\ge 0.5\% \times A_c" /> of column cross-section.<br />
                  • Minimum of <strong>4 dowel bars</strong> must extend into the footing.<br />
                  • Must satisfy full development length <InlineMath math="L_d = \frac{\phi \sigma_s}{4 \tau_{bd}}" /> in both column and footing pad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FOOTINGS SUBJECTED TO ECCENTRIC AXIAL LOAD & MOMENT */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            4
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Footings Subjected to Eccentric Axial Load &amp; Moment (Middle-Third Rule)
          </h2>
        </div>

        {/* FIGURE 03: Eccentric Loading Cases */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Figure 03 • Middle-Third Rule
                </span>
                <span className="text-xs text-stone-400">IS 456 Clause 34.1.2 Eccentric Pressure Regimes</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Footings Subjected to Eccentric Axial Load &amp; Moment
              </h3>
            </div>
            <button
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/image_b79ebbd0.png',
                  title: 'Figure 03: Footings Subjected to Eccentric Axial Load & Moment',
                  caption: 'Three distinct soil pressure distribution cases based on eccentricity e = M / P relative to the core boundary L/6. Case I: e < L/6 (Trapezoidal), Case II: e = L/6 (Triangular), Case III: e > L/6 (Tension Zone Void / Partial Base Separation).',
                  notes: [
                    'Case I (e < L/6): Resultant acts within Middle Third. Compressive stress throughout footing base.',
                    'Case II (e = L/6): Resultant acts exactly at the edge of the Middle Third. Zero stress at heel, maximum stress at toe.',
                    'Case III (e > L/6): Resultant falls outside Middle Third. Soil separation occurs; tensile zone forms a void as soil cannot resist tension.'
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
            className="relative group cursor-pointer overflow-hidden rounded-xl bg-stone-950/80 border border-stone-800 p-2 sm:p-4 flex flex-col items-center"
            onClick={() =>
              setActiveModalImage({
                src: '/assets/aistudio/image_b79ebbd0.png',
                title: 'Figure 03: Footings Subjected to Eccentric Axial Load & Moment',
                caption: 'Three distinct soil pressure distribution cases based on eccentricity e = M / P relative to the core boundary L/6. Case I: e < L/6 (Trapezoidal), Case II: e = L/6 (Triangular), Case III: e > L/6 (Tension Zone Void / Partial Base Separation).',
                notes: [
                  'Case I (e < L/6): Resultant acts within Middle Third. Compressive stress throughout footing base.',
                  'Case II (e = L/6): Resultant acts exactly at the edge of the Middle Third. Zero stress at heel, maximum stress at toe.',
                  'Case III (e > L/6): Resultant falls outside Middle Third. Soil separation occurs; tensile zone forms a void as soil cannot resist tension.'
                ]
              })
            }
          >
            <img
              src="/assets/aistudio/image_b79ebbd0.png"
              alt="Figure 03: Footings Subjected to Eccentric Axial Load & Moment"
              className="w-full max-w-4xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
              <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
            </div>
          </div>
          <p className="text-xs text-stone-400 italic text-center">
            Figure 03: Pressure distribution regimes under eccentric axial force P and moment M: Case I (Trapezoidal), Case II (Triangular), Case III (Partial Separation)
          </p>
        </div>

        {/* 3 Pressure Distribution Cases Detailed Cards */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            Soil Pressure Formulations Under Eccentricity (<InlineMath math="e = M / P" />)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Case I */}
            <div className="p-4 bg-white rounded-xl border border-emerald-200 space-y-2 shadow-xs">
              <div className="flex items-center justify-between border-b border-emerald-100 pb-1">
                <span className="font-bold text-emerald-950 uppercase text-[11px]">Case I: <InlineMath math="e < L/6" /></span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-50 text-emerald-900 rounded font-bold">Trapezoidal</span>
              </div>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                Resultant falls inside the <strong>middle third</strong>. Soil pressure remains compressive across the entire base:
              </p>
              <div className="bg-emerald-50/70 p-2 rounded text-center font-mono text-[11px] text-emerald-950">
                <BlockMath math="q_{\max, \min} = \frac{P}{L \cdot B} \left(1 \pm \frac{6e}{L}\right)" />
              </div>
              <p className="text-[10px] text-emerald-800">
                ✅ Full contact maintained (<InlineMath math="q_{\min} > 0" />). Maximum pressure <InlineMath math="q_{\max} \le q_a" />.
              </p>
            </div>

            {/* Case II */}
            <div className="p-4 bg-white rounded-xl border border-amber-300 space-y-2 shadow-xs">
              <div className="flex items-center justify-between border-b border-amber-100 pb-1">
                <span className="font-bold text-amber-950 uppercase text-[11px]">Case II: <InlineMath math="e = L/6" /></span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-50 text-amber-900 rounded font-bold">Triangular</span>
              </div>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                Resultant hits the exact boundary of the middle third. Stress at heel reaches zero:
              </p>
              <div className="bg-amber-50/70 p-2 rounded text-center font-mono text-[11px] text-amber-950">
                <BlockMath math="q_{\max} = \frac{2P}{L \cdot B}, \quad q_{\min} = 0" />
              </div>
              <p className="text-[10px] text-amber-800">
                ⚠️ Incipient tension edge. Maximum edge stress doubles the average stress.
              </p>
            </div>

            {/* Case III */}
            <div className="p-4 bg-white rounded-xl border border-red-300 space-y-2 shadow-xs">
              <div className="flex items-center justify-between border-b border-red-100 pb-1">
                <span className="font-bold text-red-950 uppercase text-[11px]">Case III: <InlineMath math="e > L/6" /></span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-red-50 text-red-900 rounded font-bold">Partial Separation</span>
              </div>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                Soil cannot carry tension; heel lifts up forming a <strong>tension void</strong>. Soil reaction equilibrates over reduced length <InlineMath math="3 a'" />:
              </p>
              <div className="bg-red-50/70 p-2 rounded text-center font-mono text-[11px] text-red-950">
                <BlockMath math="q_{\max} = \frac{2P}{3 B \left(\frac{L}{2} - e\right)}" />
              </div>
              <p className="text-[10px] text-red-800">
                ⛔ Severe stress concentration! Footing size should generally be widened to maintain <InlineMath math="e \le L/6" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. COMBINED FOOTINGS & ADVANCED FOUNDATIONS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            5
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Combined Footings, Strap Footings &amp; Mat / Raft Foundations
          </h2>
        </div>

        {/* FIGURE 04: Combined Footings & Raft Foundations */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Figure 04 • Combined &amp; Mat Foundations
                </span>
                <span className="text-xs text-stone-400">Multi-Column Foundation Systems</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Combined Footing &amp; Mat / Raft Foundation Schematics
              </h3>
            </div>
            <button
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/image_b5b2ed8d.png',
                  title: 'Figure 04: Combined Footings & Raft Foundations',
                  caption: 'Left: Combined Footing supporting Columns C1 and C2 with cantilever extensions x1 and x2 to align center of gravity. Right: Mat / Raft Foundation distributing heavy column loads (P1a, P1b, P1c) across an entire building footprint slab.',
                  notes: [
                    'Combined Footings: Centroid of footing area is matched with column load resultant to produce uniform bearing pressure.',
                    'Structural Mechanics: Inverted continuous beam behavior — top steel between columns, bottom steel under columns.',
                    'Mat / Raft Foundations: Selected when soil bearing capacity is low or building footprint coverage exceeds 50%.',
                    'Rigid Mat Analysis: Conventional strip method dividing slab into longitudinal and transverse strips with modification factor Fm.'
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
            className="relative group cursor-pointer overflow-hidden rounded-xl bg-stone-950/80 border border-stone-800 p-2 sm:p-4 flex flex-col items-center"
            onClick={() =>
              setActiveModalImage({
                src: '/assets/aistudio/image_b5b2ed8d.png',
                title: 'Figure 04: Combined Footings & Raft Foundations',
                caption: 'Left: Combined Footing supporting Columns C1 and C2 with cantilever extensions x1 and x2 to align center of gravity. Right: Mat / Raft Foundation distributing heavy column loads (P1a, P1b, P1c) across an entire building footprint slab.',
                notes: [
                  'Combined Footings: Centroid of footing area is matched with column load resultant to produce uniform bearing pressure.',
                  'Structural Mechanics: Inverted continuous beam behavior — top steel between columns, bottom steel under columns.',
                  'Mat / Raft Foundations: Selected when soil bearing capacity is low or building footprint coverage exceeds 50%.',
                  'Rigid Mat Analysis: Conventional strip method dividing slab into longitudinal and transverse strips with modification factor Fm.'
                ]
              })
            }
          >
            <img
              src="/assets/aistudio/image_b5b2ed8d.png"
              alt="Figure 04: Combined Footings & Raft Foundations"
              className="w-full max-w-4xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
              <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
            </div>
          </div>
          <p className="text-xs text-stone-400 italic text-center">
            Figure 04: Schematics of continuous combined column footing (left) and multi-column rigid raft foundation slab with uniform upward soil reaction (right)
          </p>
        </div>

        {/* 5.A Combined Footing Design Procedure */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. Combined Footing Design Procedure &amp; CG Alignment
          </h3>
          <p className="text-xs text-[#5a4030] leading-relaxed">
            Combined footings support two or more columns when columns are spaced so closely that individual isolated footings would overlap, 
            or when a property boundary restricts projection on an exterior column.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                1. Center of Gravity (CG) Alignment
              </span>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                To achieve a perfectly uniform soil bearing pressure distribution, the geometric centroid of the footing slab must coincide with 
                the resultant line of action of column loads <InlineMath math="P_1" /> and <InlineMath math="P_2" />:
              </p>
              <div className="bg-amber-50 p-2.5 rounded text-center font-mono text-[11px]">
                <BlockMath math="\bar{x} = \frac{P_1 \cdot 0 + P_2 \cdot S}{P_1 + P_2} = \frac{P_2 \cdot S}{P_1 + P_2}" />
              </div>
              <p className="text-[10px] text-[#7a5a3a]">
                where <InlineMath math="S" /> is center-to-center column span. Total length <InlineMath math="L = 2(\bar{x} + x_1)" />.
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-amber-100 pb-1">
                2. Inverted Continuous Beam Mechanics
              </span>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                The longitudinal span behaves as an <strong>inverted beam</strong> supported on column supports and loaded upwards by net soil reaction <InlineMath math="q_u" />:
              </p>
              <ul className="text-[11px] text-[#5a4030] space-y-1 list-disc list-inside">
                <li><strong>Top Steel:</strong> Provided between columns to resist negative sagging bending moments.</li>
                <li><strong>Bottom Steel:</strong> Provided under column bases to resist positive hogging moments at cantilever overhangs.</li>
                <li><strong>Transverse Beams:</strong> Designed as transverse bands under each column load.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 5.B Strap Footings */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Strap (Cantilever) Footings
          </h3>
          <p className="text-xs text-[#5a4030] leading-relaxed">
            A <strong>Strap Footing</strong> consists of two individual isolated column footings tied together by a rigid structural concrete beam (strap beam).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] space-y-1">
              <strong>Strap Beam Function:</strong>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Transfers the high overturning moment from an eccentrically placed exterior boundary column pad over to an adjacent interior column pad.
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] space-y-1">
              <strong>Zero Soil Contact Rule:</strong>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                The strap beam itself does <strong>not bear on the soil</strong> beneath it (void or loose compressible soil placed below). 
                It acts purely as a stiff lever arm, preventing differential settlement without attracting upward soil reactions.
              </p>
            </div>
          </div>
        </div>

        {/* 5.C Mat / Raft Foundations */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            C. Mat / Raft Foundations (Rigid Conventional Strip Method)
          </h3>
          <p className="text-xs text-[#5a4030] leading-relaxed">
            Used when the bearing capacity of the soil is very low, soil conditions are highly erratic, or when column footprints cover 
            <strong> more than 50%</strong> of the total building plinth area.
          </p>

          <div className="space-y-3">
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2 text-xs">
              <span className="font-bold text-[#3a2a1a] block text-xs">1. Total Column Load &amp; Center of Gravity (Centroid):</span>
              <div className="p-2 bg-amber-50 rounded border border-amber-200 text-center font-mono text-[11px]">
                <BlockMath math="P_{\text{total}} = \sum P_i, \qquad \bar{x} = \frac{\sum P_i x_i}{P_{\text{total}}}, \qquad \bar{y} = \frac{\sum P_i y_i}{P_{\text{total}}}" />
              </div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2 text-xs">
              <span className="font-bold text-[#3a2a1a] block text-xs">2. Resultant Eccentricities:</span>
              <div className="p-2 bg-amber-50 rounded border border-amber-200 text-center font-mono text-[11px]">
                <BlockMath math="e_x = \bar{x} - x_c \qquad \text{and} \qquad e_y = \bar{y} - y_c" />
              </div>
              <span className="text-[10px] text-[#7a5a3a] block">
                where <InlineMath math="(x_c, y_c)" /> is the geometric centroid of the raft plan area.
              </span>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2 text-xs">
              <span className="font-bold text-[#3a2a1a] block text-xs">3. Biaxial Soil Pressure at Any Point <InlineMath math="(x, y)" />:</span>
              <div className="p-2.5 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg text-center font-mono text-[11px]">
                <BlockMath math="q(x, y) = \frac{P_{\text{total}}}{A} \pm \frac{P_{\text{total}} \, e_x \cdot x}{I_y} \pm \frac{P_{\text{total}} \, e_y \cdot y}{I_x}" />
              </div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2 text-xs">
              <span className="font-bold text-[#3a2a1a] block text-xs">4. Strip Modification Factor (<InlineMath math="F_m" />):</span>
              <p className="text-[11px] text-[#5a4030] leading-relaxed">
                The raft is subdivided into longitudinal and transverse column strips. 
                Average soil pressure in each strip is evaluated, and the modification factor <InlineMath math="F_m" /> is applied to equilibrate shear and moment diagrams:
              </p>
              <div className="p-2 bg-amber-50 rounded border border-amber-200 text-center font-mono text-[11px]">
                <BlockMath math="F_m = \frac{\sum P_{\text{strip}}}{q_{\text{avg, strip}} \times A_{\text{strip}}}" />
              </div>
              <p className="text-[10px] text-[#7a5a3a]">
                Soil pressures are scaled by <InlineMath math="F_m" /> to ensure total upward reaction precisely equals total downward column loads for each individual strip.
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
                  IS 456 Structural Foundation Schematic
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

export default FootingsChapterSection;
