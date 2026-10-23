import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Bookmark,
  Layers,
  Ruler,
  ShieldCheck,
  Grid,
  CheckCircle2,
  Scale
} from 'lucide-react';

export const SlabChapterSection: React.FC = () => {
  return (
    <div className="space-y-10 text-[#3a2a1a]">
      {/* CHAPTER 5 HEADER */}
      <div className="border-b-2 border-[#b89a68] pb-4">
        <div className="flex items-center gap-3 text-amber-800 text-xs font-mono uppercase tracking-widest mb-1">
          <Bookmark className="w-4 h-4 text-amber-700" />
          <span>Structural Engineering Division • IS 456:2000 &amp; IS 13920</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-[#2c1d11] tracking-tight flex items-center gap-3">
          <Layers className="w-7 h-7 text-amber-700" />
          Chapter 5: Slabs
        </h1>
        <p className="text-xs md:text-sm text-[#7a5a3a] mt-1 italic font-serif">
          Comprehensive Analysis &amp; Design of One-Way and Two-Way Slabs, Codal Limitations, Step-by-Step LSM Formulations, Reinforcement Detailing, and Torsional Mesh Rules (IS 456 Clauses 22, 24, 26 &amp; Annex D).
        </p>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: GENERAL DEFINITION & CLASSIFICATION */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            1
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Fundamentals of Slab Elements (IS 456)
          </h2>
        </div>

        {/* 1.A General Definition */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. General Definition
          </h3>
          <p className="text-xs md:text-sm leading-relaxed text-[#5a4030]">
            A <strong>slab</strong> is a 2D planar (plate) structural element subjected to transverse flexure (bending), where both length (<InlineMath math="l" />) and width (<InlineMath math="b" />) are significantly greater than the total depth (<InlineMath math="d" />), i.e.:
          </p>

          <div className="bg-amber-50/60 border border-amber-200/80 rounded-lg p-3 text-center my-2">
            <BlockMath math="l, b \gg d" />
            <p className="text-[11px] text-amber-900 font-medium">
              Slabs transfer surface gravity loads (dead load, floor finishes, live occupancy loads) to supporting perimeter beams, load-bearing walls, or directly to columns primarily via flexural (bending and twisting) action.
            </p>
          </div>
        </div>

        {/* 1.B Types of Slabs */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Types of Slabs
          </h3>
          <p className="text-xs text-[#6a4f32] leading-relaxed">
            Structural slabs are classified based on geometry, support boundary conditions, load transfer mechanics, and internal profile:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {/* One-Way Slab */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#3a2a1a]">1. One-Way Slab</span>
                <span className="text-[10px] bg-blue-100 text-blue-900 font-bold px-2 py-0.5 rounded-full">
                  <InlineMath math="L_y / L_x \ge 2" />
                </span>
              </div>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                When the aspect ratio <InlineMath math="\frac{L_y}{L_x} \ge 2" /> or when supported on only two opposite parallel edges. The slab bends predominantly in one direction across the shorter span, adopting a cylindrical deflected profile.
              </p>
            </div>

            {/* Two-Way Slab */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#3a2a1a]">2. Two-Way Slab</span>
                <span className="text-[10px] bg-indigo-100 text-indigo-900 font-bold px-2 py-0.5 rounded-full">
                  <InlineMath math="L_y / L_x < 2" />
                </span>
              </div>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                Supported continuously on all four perimeter edges with aspect ratio <InlineMath math="\frac{L_y}{L_x} < 2" />. Bends simultaneously in both orthogonal directions, creating a dished or saucer-shaped deflection basin.
              </p>
            </div>

            {/* Waffle Slab */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <span className="text-xs font-bold text-[#3a2a1a]">3. Waffle Slab</span>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                A two-way joist system formed with square modular void formers (pans/domes). Provides extraordinary flexural rigidity with drastically reduced dead weight, ideal for large column-free spans (auditoriums, parking structures).
              </p>
            </div>

            {/* Grid or Ribbed Slab */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <span className="text-xs font-bold text-[#3a2a1a]">4. Grid or Ribbed Slab</span>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                Consists of closely spaced parallel reinforced concrete ribs in one or two directions, topped by a thin structural topping slab (typically <InlineMath math="50 - 100\text{ mm}" /> thick).
              </p>
            </div>

            {/* Flat Slab */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <span className="text-xs font-bold text-[#3a2a1a]">5. Flat Slab</span>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                Beamless reinforced concrete slab resting directly on columns. Typically incorporates thickened drop panels and flared column heads (capitals) to resist severe punching shear stresses.
              </p>
            </div>

            {/* Flat Plate Slab */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5">
              <span className="text-xs font-bold text-[#3a2a1a]">6. Flat Plate Slab</span>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                A uniform-thickness flat slab cast directly on top of columns without drop panels or column capitals. Offers rapid formwork and clean architectural soffits, requiring shear stud rails for punching resistance.
              </p>
            </div>

            {/* Composite Slab */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-1.5 md:col-span-2">
              <span className="text-xs font-bold text-[#3a2a1a]">7. Composite Slab</span>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                Reinforced concrete cast in-situ over cold-formed profiled corrugated steel decking. The steel deck functions as permanent tensile reinforcement and construction formwork, locked mechanically via deck embossments.
              </p>
            </div>
          </div>
        </div>

        {/* 1.C Basic Design Requirements (IS 456) */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            C. Basic Design Requirements (IS 456:2000)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Material Specifications
              </h4>
              <ul className="text-xs text-[#5a4030] space-y-1.5">
                <li>
                  <strong>Concrete Grades:</strong> Minimum standard structural grades for RCC slabs are <strong>M20</strong>, <strong>M25</strong>, and <strong>M30</strong> (Clause 6.1).
                </li>
                <li>
                  <strong>Rebar Diameters Used:</strong> Standard metric bar sizes employed in slab reinforcement schedules:
                  <div className="flex flex-wrap gap-1 mt-1 font-mono text-[10px]">
                    {['8 mm', '10 mm', '12 mm', '14 mm', '16 mm', '18 mm', '20 mm'].map((d) => (
                      <span key={d} className="bg-amber-100 text-amber-950 px-1.5 py-0.5 rounded font-bold border border-amber-200">
                        {d}
                      </span>
                    ))}
                  </div>
                </li>
                <li>
                  <strong>Maximum Rebar Diameter Limit:</strong> Rebar diameter cannot exceed one-eighth of total slab thickness (Clause 26.5.2.2):
                  <div className="text-center font-bold text-amber-950 py-1">
                    <InlineMath math="\phi_{\max} \le \frac{D}{8}" />
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                Types of Reinforcement Provided
              </h4>
              <ul className="text-xs text-[#5a4030] space-y-2">
                <li>
                  <strong>1. Main Reinforcement (Tensile Steel):</strong> Calculated rigorously from maximum factored bending moments (<InlineMath math="M_u" />) to resist bottom flexural tension in sagging zones and top tension over supports.
                </li>
                <li>
                  <strong>2. Secondary / Distribution Reinforcement:</strong> Standard steel placed perpendicular to main steel in one-way slabs to distribute localized concentrated loads and resist stresses.
                </li>
                <li>
                  <strong>3. Temperature &amp; Shrinkage Bars:</strong> Nominal reinforcement distributed in both faces to restrain cracking caused by hydration heat dissipation and moisture evaporation.
                </li>
                <li>
                  <strong>4. Torsion Bars:</strong> Dedicated orthogonal grid bars provided at corners of restrained two-way slabs where corners are prevented from lifting.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 1.D REINFORCEMENT DETAILING & CROSS-SECTION PROFILES */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-2">
            <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
              <Ruler className="w-4 h-4 text-amber-700" />
              D. Standard Slab Reinforcement Detailing Profiles &amp; Sections (IS 456)
            </h3>
            <span className="text-[10px] font-mono bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">
              Engineering Drawings
            </span>
          </div>

          <p className="text-xs text-[#5a4030] leading-relaxed">
            The engineering layout plans and cross-sections below define standard structural curtailment lengths, bent-up bar configurations, top negative reinforcement over supports, and orthogonal distribution meshes:
          </p>

          {/* Figure 1: Standard Reinforcement Layout Plan for Two-Way Slabs */}
          <div className="bg-white border border-[#d8cebb] rounded-xl overflow-hidden shadow-xs space-y-3 p-4">
            <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-2">
              <div>
                <h4 className="text-xs font-bold text-[#2c1d11] uppercase tracking-wide">
                  Figure 1: Standard Two-Way Slab Reinforcement Layout Plan (<InlineMath math="L_x \times L_y" />)
                </h4>
                <p className="text-[11px] text-[#7a5a3a] mt-0.5">
                  Plan arrangement of bottom tensile steel, cranked/bent-up transition zones, top negative rebar at continuous edges, and wall anchorage.
                </p>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-900 font-bold px-2 py-0.5 rounded">
                Plan View (<InlineMath math="L_x \times L_y" />)
              </span>
            </div>

            <div className="flex justify-center bg-[#18181b] rounded-lg p-2.5 sm:p-4 border border-zinc-700">
              <img
                src="/assets/aistudio/image_3bb3eee3.png"
                alt="Standard Two-Way Slab Reinforcement Layout Plan"
                className="max-h-[380px] w-auto object-contain rounded"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs text-[#5a4030]">
              <div className="p-3 bg-[#faf7f2] border border-[#e4d9c7] rounded-lg space-y-1.5">
                <strong className="text-amber-950 block text-[11px] uppercase tracking-wider">
                  Curtailment &amp; Continuous Support Detailing:
                </strong>
                <ul className="list-disc list-inside space-y-1 text-[11.5px] leading-relaxed">
                  <li>
                    <strong>Continuous Interior Edges (Top &amp; Left):</strong> Bottom bars bent up at <InlineMath math="0.25 L_x" /> and <InlineMath math="0.25 L_y" /> from the support centerline.
                  </li>
                  <li>
                    <strong>Top Negative Reinforcement:</strong> <InlineMath math="\ge 0.5 \cdot A_{st,y}^{(-)}" /> (top) and <InlineMath math="\ge 0.5 \cdot A_{st,x}^{(-)}" /> (left) provided and extended at least <InlineMath math="0.3 L_x" /> and <InlineMath math="0.3 L_y" /> past the support.
                  </li>
                  <li>
                    <strong>Bent-Up Leg Transition:</strong> 45° bends transition bottom sagging steel into top hogging steel near continuous negative moment peaks.
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-[#faf7f2] border border-[#e4d9c7] rounded-lg space-y-1.5">
                <strong className="text-amber-950 block text-[11px] uppercase tracking-wider">
                  Discontinuous Edges &amp; Rebar Legend:
                </strong>
                <ul className="list-disc list-inside space-y-1 text-[11.5px] leading-relaxed">
                  <li>
                    <strong>Discontinuous Wall Supports (Bottom &amp; Right):</strong> Alternating bars bent up at <InlineMath math="0.15 L_x" /> and <InlineMath math="0.15 L_y" /> from the support face.
                  </li>
                  <li>
                    <strong>Support Anchorage into Walls:</strong> At least <InlineMath math="0.12\% \, bD" /> (minimum steel) or <InlineMath math="A_{st,x}^{(+)} / 2" /> and <InlineMath math="A_{st,y}^{(+)} / 2" /> continued straight into the end support.
                  </li>
                  <li>
                    <strong>Rebar Conventions:</strong> Blue solid = <InlineMath math="A_{st,x}^{(+)}" /> bottom; Blue dashed = <InlineMath math="A_{st,y}^{(+)}" /> bottom; Orange = Top steel <InlineMath math="A_{st}^{(-)}" />; Blue dotted = bent-up legs.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Figure 2: Detailing along Shorter Span Lx */}
          <div className="bg-white border border-[#d8cebb] rounded-xl overflow-hidden shadow-xs space-y-3 p-4">
            <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-2">
              <div>
                <h4 className="text-xs font-bold text-[#2c1d11] uppercase tracking-wide">
                  Figure 2: Longitudinal Cross-Section Detailing Along Shorter Span (<InlineMath math="L_x" />)
                </h4>
                <p className="text-[11px] text-[#7a5a3a] mt-0.5">
                  Main flexural tension reinforcement, cranked/bent-up bars, and continuous negative rebar across beam and wall supports.
                </p>
              </div>
              <span className="text-[10px] bg-red-100 text-red-900 font-bold px-2 py-0.5 rounded">
                Section <InlineMath math="L_x" />
              </span>
            </div>

            <div className="flex justify-center bg-[#18181b] rounded-lg p-2.5 sm:p-4 border border-zinc-700">
              <img
                src="/assets/aistudio/image_846186d9.png"
                alt="Longitudinal Section Detailing along Lx Span"
                className="max-h-[340px] w-auto object-contain rounded"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs text-[#5a4030]">
              <div className="p-3 bg-[#faf7f2] border border-[#e4d9c7] rounded-lg space-y-1.5">
                <strong className="text-amber-950 block text-[11px] uppercase tracking-wider">
                  Curtailment &amp; Bent-Up Rules (Span <InlineMath math="L_x" />):
                </strong>
                <ul className="list-disc list-inside space-y-1 text-[11.5px] leading-relaxed">
                  <li>
                    <strong>Continuous Interior Beam Support:</strong> Bars bent up at <InlineMath math="0.25 L_x" /> from support face. Top negative steel extends at least <InlineMath math="0.3 L_x" /> into adjacent span.
                  </li>
                  <li>
                    <strong>Discontinuous Wall Support:</strong> Rebars cranked/bent up at <InlineMath math="0.15 L_x" /> from the support face towards the top.
                  </li>
                  <li>
                    <strong>Top Negative Reinforcement:</strong> <InlineMath math="\ge 0.5 \cdot A_{st,x}^{(-)}" /> provided over intermediate beam support to resist negative hogging moments.
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-[#faf7f2] border border-[#e4d9c7] rounded-lg space-y-1.5">
                <strong className="text-amber-950 block text-[11px] uppercase tracking-wider">
                  Anchorage &amp; Distribution Steel:
                </strong>
                <ul className="list-disc list-inside space-y-1 text-[11.5px] leading-relaxed">
                  <li>
                    <strong>Bottom Steel into End Support:</strong> At least <InlineMath math="0.12\% \, bD" /> (minimum steel) or <InlineMath math="A_{st,x}^{(+)} / 2" /> (50% of positive midspan steel) anchored into supporting wall.
                  </li>
                  <li>
                    <strong>Transverse Steel:</strong> <InlineMath math="A_{st,y}^{(+)}" /> distribution bars placed perpendicular directly resting on the bottom main bars.
                  </li>
                  <li>
                    <strong>Nominal Cover:</strong> Minimum <InlineMath math="15\text{ mm}" /> (or bar diameter <InlineMath math="\phi" />) maintained up to outermost rebar edge.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Figure 3: Detailing along Longer Span Ly */}
          <div className="bg-white border border-[#d8cebb] rounded-xl overflow-hidden shadow-xs space-y-3 p-4">
            <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-2">
              <div>
                <h4 className="text-xs font-bold text-[#2c1d11] uppercase tracking-wide">
                  Figure 3: Transverse Cross-Section Detailing Along Longer Span (<InlineMath math="L_y" />)
                </h4>
                <p className="text-[11px] text-[#7a5a3a] mt-0.5">
                  Long-span flexural steel, slab continuation over interior beams, and transverse distribution bars.
                </p>
              </div>
              <span className="text-[10px] bg-indigo-100 text-indigo-900 font-bold px-2 py-0.5 rounded">
                Section <InlineMath math="L_y" />
              </span>
            </div>

            <div className="flex justify-center bg-[#18181b] rounded-lg p-2.5 sm:p-4 border border-zinc-700">
              <img
                src="/assets/aistudio/image_5ac88869.png"
                alt="Transverse Section Detailing along Ly Span"
                className="max-h-[340px] w-auto object-contain rounded"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs text-[#5a4030]">
              <div className="p-3 bg-[#faf7f2] border border-[#e4d9c7] rounded-lg space-y-1.5">
                <strong className="text-amber-950 block text-[11px] uppercase tracking-wider">
                  Curtailment &amp; Bent-Up Rules (Span <InlineMath math="L_y" />):
                </strong>
                <ul className="list-disc list-inside space-y-1 text-[11.5px] leading-relaxed">
                  <li>
                    <strong>Interior Continuous Beam:</strong> Alternating bars cranked at <InlineMath math="0.25 L_y" /> with top negative steel extending <InlineMath math="0.3 L_y" />.
                  </li>
                  <li>
                    <strong>Exterior Wall End:</strong> Bars bent up at <InlineMath math="0.15 L_y" /> with 90° standard hook return.
                  </li>
                  <li>
                    <strong>Negative Steel over Continuous Beam:</strong> <InlineMath math="\ge 0.5 \cdot A_{st,y}^{(-)}" /> provided across continuous support lines.
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-[#faf7f2] border border-[#e4d9c7] rounded-lg space-y-1.5">
                <strong className="text-amber-950 block text-[11px] uppercase tracking-wider">
                  Anchorage &amp; Main Intersections:
                </strong>
                <ul className="list-disc list-inside space-y-1 text-[11.5px] leading-relaxed">
                  <li>
                    <strong>Bottom Rebar Anchorage:</strong> Minimum <InlineMath math="0.12\% \, bD" /> or <InlineMath math="A_{st,y}^{(+)} / 2" /> continued into the masonry/concrete wall support.
                  </li>
                  <li>
                    <strong>Orthogonal Tie:</strong> Main <InlineMath math="L_x" /> steel and distribution <InlineMath math="L_y" /> steel tied at every intersection node with annealed binding wire.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Figure 4: Top and Bottom Mesh Layout Plan */}
          <div className="bg-white border border-[#d8cebb] rounded-xl overflow-hidden shadow-xs space-y-3 p-4">
            <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-2">
              <div>
                <h4 className="text-xs font-bold text-[#2c1d11] uppercase tracking-wide">
                  Figure 4: Plan Detailing — Top &amp; Bottom Reinforcement Meshes
                </h4>
                <p className="text-[11px] text-[#7a5a3a] mt-0.5">
                  Plan placement of top negative curtailment rebars and orthogonal bottom continuous tensile mesh.
                </p>
              </div>
              <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">
                Mesh Plan View
              </span>
            </div>

            <div className="flex justify-center bg-white rounded-lg p-2.5 sm:p-4 border border-[#e2d8c3] shadow-inner">
              <img
                src="/assets/aistudio/image_30d970e8.png"
                alt="Top and Bottom Slab Mesh Detailing"
                className="max-h-[360px] w-auto object-contain rounded"
              />
            </div>

            <div className="p-3 bg-amber-50/60 border border-amber-200/80 rounded-lg text-xs text-[#5a4030] leading-relaxed">
              <strong className="text-amber-950">Structural Grid Notes:</strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5 text-[11.5px]">
                <div>
                  <strong>Top Reinforcement (Left):</strong> Negative rebars placed at slab peripheries and continuous support edges to arrest negative hogging moments and tensile splitting cracks.
                </div>
                <div>
                  <strong>Bottom Reinforcement (Right):</strong> Continuous two-way orthogonal tensile grid resisting positive sagging moments along both short (<InlineMath math="L_x" />) and long (<InlineMath math="L_y" />) spans.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: DESIGN AND ANALYSIS OF ONE-WAY SLABS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            2
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Design and Analysis of One-Way Slabs
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-6">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            One-way slabs are analyzed and designed by isolating a representative strip of unit width (typically <InlineMath math="b = 1000\text{ mm} = 1\text{ m}" />) acting as a shallow rectangular beam spanning between supports.
          </p>

          {/* STEP 1 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 1: Effective Span (<InlineMath math="L_e" />) [IS 456 Clause 22.2]
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              As per IS 456 Clause 22.2(a), the effective span of a simply supported slab is taken as the smaller of:
            </p>
            <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200/80 text-center">
              <BlockMath math="L_e = \min\Big(\text{c/c distance between supports},\; \text{clear span} + d\Big)" />
            </div>
            <p className="text-[11px] text-[#7a5a3a] italic">
              where <InlineMath math="d" /> is the effective depth of the slab and <InlineMath math="c/c" /> is center-to-center support bearing distance.
            </p>
          </div>

          {/* STEP 2 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 2: Preliminary Depth Estimation (<InlineMath math="d" />) [IS 456 Clause 23.2]
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              To guarantee that serviceability deflection criteria are satisfied without secondary verification, preliminary effective depth is calculated from the basic span-to-effective-depth ratio:
            </p>
            <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200/80 text-center">
              <BlockMath math="d \ge \frac{L_e}{\alpha \times \beta \times \gamma \times \delta}" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#5a4030]">
              <div className="p-2.5 bg-[#fcfaf7] border border-[#d8cebb] rounded">
                <strong>Basic <InlineMath math="L/d" /> ratio (<InlineMath math="\alpha" />):</strong>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-[11px]">
                  <li>Cantilever slab: <InlineMath math="\alpha = 7" /></li>
                  <li>Simply supported slab: <InlineMath math="\alpha = 20" /></li>
                  <li>Continuous slab: <InlineMath math="\alpha = 26" /></li>
                </ul>
              </div>
              <div className="p-2.5 bg-[#fcfaf7] border border-[#d8cebb] rounded">
                <strong>Modification Factors:</strong>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-[11px]">
                  <li>Span factor <InlineMath math="\beta = 1.0" /> (for span <InlineMath math="\le 10\text{ m}" />)</li>
                  <li>Compression steel factor <InlineMath math="\lambda = 1.0" /></li>
                  <li>Flange factor <InlineMath math="\delta = 1.0" /></li>
                  <li>Tension factor <InlineMath math="\gamma \approx 1.2 \text{ to } 1.6" /> (assumed <InlineMath math="p_t \approx 0.2\% - 0.4\%" />)</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-[#5a4030]">
              Total overall depth: <InlineMath math="D = d + \text{Nominal Cover } (15\text{ mm}) + \frac{\phi}{2}" />.
            </p>
          </div>

          {/* STEP 3 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                3
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 3: Load Calculations &amp; Factored Moment (<InlineMath math="M_u" />)
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              For a unit design strip of width <InlineMath math="b = 1.0\text{ m} = 1000\text{ mm}" />:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
              <div className="p-2 bg-amber-50/40 border border-amber-200/60 rounded text-center">
                <span className="font-bold text-amber-950 block">Self-Weight (Dead Load):</span>
                <InlineMath math="w_{DL} = 25 \times D \times 1.0\text{ kN/m}" />
              </div>
              <div className="p-2 bg-amber-50/40 border border-amber-200/60 rounded text-center">
                <span className="font-bold text-amber-950 block">Floor Finish:</span>
                <InlineMath math="w_{FF} = 1.0 \text{ to } 1.5\text{ kN/m}" />
              </div>
              <div className="p-2 bg-amber-50/40 border border-amber-200/60 rounded text-center">
                <span className="font-bold text-amber-950 block">Imposed Live Load:</span>
                <InlineMath math="w_{LL} \text{ (per IS 875 Part 2)}" />
              </div>
            </div>
            <div className="bg-amber-50/60 p-3 rounded-lg border border-amber-200 text-center">
              <BlockMath math="w_u = 1.5 \times (w_{DL} + w_{FF} + w_{LL})" />
              <BlockMath math="M_u = \frac{w_u \cdot L_e^2}{8} \quad (\text{Simply Supported Span})" />
              <BlockMath math="V_u = \frac{w_u \cdot L_e}{2} \quad (\text{Maximum Factored Shear at Support})" />
            </div>
          </div>

          {/* STEP 4 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                4
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 4: Limiting Depth Check (<InlineMath math="d_{\min}" />)
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              To guarantee that the slab remains under-reinforced, the provided effective depth must exceed the limiting depth governed by balanced concrete crushing strain (<InlineMath math="\epsilon_{cu} = 0.0035" />):
            </p>
            <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200/80 text-center">
              <BlockMath math="M_u = M_{u,\lim} = Q \cdot f_{ck} \cdot b \cdot d_{\min}^2" />
              <div className="flex flex-wrap justify-center gap-4 text-xs font-mono font-bold text-amber-950 mt-1">
                <span>Fe415: <InlineMath math="M_u = 0.138 \cdot f_{ck} \cdot b \cdot d^2" /></span>
                <span>Fe500: <InlineMath math="M_u = 0.133 \cdot f_{ck} \cdot b \cdot d^2" /></span>
                <span>Fe250: <InlineMath math="M_u = 0.148 \cdot f_{ck} \cdot b \cdot d^2" /></span>
              </div>
              <BlockMath math="d_{\min} = \sqrt{\frac{M_u}{Q \cdot f_{ck} \cdot b}}" />
            </div>
            <p className="text-xs text-[#5a4030]">
              Verify that <InlineMath math="d_{\text{provided}} \ge d_{\min}" />. If <InlineMath math="d_{\text{provided}} < d_{\min}" />, increase the overall slab thickness.
            </p>
          </div>

          {/* STEP 5 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                5
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 5: Area of Main Tension Reinforcement (<InlineMath math="A_{st}" />)
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              The required tensile steel area is derived from the fundamental limit state internal lever arm equation:
            </p>
            <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200/80 text-center">
              <BlockMath math="M_u = 0.87 \cdot f_y \cdot A_{st} \cdot d \left(1 - \frac{f_y \cdot A_{st}}{f_{ck} \cdot b \cdot d}\right)" />
              <p className="text-[11px] text-amber-900 font-bold mb-1">Direct Quadratic Closed-Form Solution:</p>
              <BlockMath math="A_{st} = \frac{0.5 \cdot f_{ck}}{f_y} \left[ 1 - \sqrt{1 - \frac{4.6 \cdot M_u}{f_{ck} \cdot b \cdot d^2}} \right] b \cdot d" />
            </div>
            <div className="space-y-2 text-xs text-[#5a4030]">
              <p>Assuming a trial bar diameter (<InlineMath math="\phi" />):</p>
              <div className="bg-[#fcfaf7] p-2.5 rounded border border-[#d8cebb] flex flex-col md:flex-row items-center justify-around gap-2 text-center">
                <div>
                  <span className="text-[11px] font-bold block">Cross-sectional area per rebar:</span>
                  <InlineMath math="A_{\text{provided per bar}} = a_\phi = \frac{\pi}{4} \cdot \phi^2" />
                </div>
                <div>
                  <span className="text-[11px] font-bold block">Rebar Spacing (<InlineMath math="s" />):</span>
                  <InlineMath math="s = \frac{1000 \cdot a_\phi}{A_{st}}" />
                </div>
              </div>
            </div>
          </div>

          {/* STEP 6 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                6
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 6: Code Checks for Main Steel (IS 456 Clauses 26.3.3 &amp; 26.5.2)
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-[#fcfaf7] border border-[#d8cebb] rounded-lg space-y-1">
                <span className="font-bold text-amber-950 block">1. Maximum Rebar Diameter:</span>
                <p className="text-[11px] text-[#6a4f32]">IS 456 Clause 26.5.2.2:</p>
                <div className="text-center py-1">
                  <InlineMath math="\phi_{\max} \le \frac{D}{8}" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  e.g., For <InlineMath math="D = 120\text{ mm}" />, <InlineMath math="\phi_{\max} = 15\text{ mm}" /> (use <InlineMath math="\le 12\text{ mm}" />).
                </p>
              </div>

              <div className="p-3 bg-[#fcfaf7] border border-[#d8cebb] rounded-lg space-y-1">
                <span className="font-bold text-amber-950 block">2. Minimum Steel Area:</span>
                <p className="text-[11px] text-[#6a4f32]">IS 456 Clause 26.5.2.1:</p>
                <div className="space-y-1 text-center py-1">
                  <InlineMath math="A_{st,\min} \ge 0.12\% \cdot b \cdot D \quad (\text{HYSD})" />
                  <InlineMath math="A_{st,\min} \ge 0.15\% \cdot b \cdot D \quad (\text{Mild})" />
                </div>
              </div>

              <div className="p-3 bg-[#fcfaf7] border border-[#d8cebb] rounded-lg space-y-1">
                <span className="font-bold text-amber-950 block">3. Maximum Spacing:</span>
                <p className="text-[11px] text-[#6a4f32]">IS 456 Clause 26.3.3(b):</p>
                <div className="text-center py-1 font-bold text-amber-900">
                  <InlineMath math="s_{\max} \le \min(3d, 300\text{ mm})" />
                </div>
                <p className="text-[10px] text-[#7a5a3a]">
                  Whichever is smaller controls crack width.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 7 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                7
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 7: Secondary / Distribution Reinforcement
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              Secondary distribution bars are provided across the entire transverse span to resist shrinkage and thermal strains:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-amber-50/40 border border-amber-200/60 rounded">
                <span className="font-bold text-amber-950 block mb-1">Required Area:</span>
                <p className="text-[11px]">
                  Same as minimum code reinforcement:
                </p>
                <div className="text-center py-1 font-mono">
                  <InlineMath math="A_{st,\text{dist}} \ge 0.12\% \cdot b \cdot D \quad (\text{Fe415 / Fe500})" />
                </div>
              </div>
              <div className="p-2.5 bg-amber-50/40 border border-amber-200/60 rounded">
                <span className="font-bold text-amber-950 block mb-1">Maximum Spacing Limit:</span>
                <p className="text-[11px]">
                  As per IS 456 Clause 26.3.3(b)(2):
                </p>
                <div className="text-center py-1 font-mono font-bold text-amber-900">
                  <InlineMath math="s_{\max,\text{dist}} \le \min(5d, 450\text{ mm})" />
                </div>
              </div>
            </div>
          </div>

          {/* STEP 8 */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-amber-800 text-amber-50 text-xs font-bold flex items-center justify-center">
                8
              </span>
              <h3 className="text-sm font-bold text-[#3a2a1a]">
                Step 8: Check for Shear (IS 456 Clause 40 &amp; Clause 40.2.1.1)
              </h3>
            </div>
            <p className="text-xs text-[#5a4030]">
              In thin slabs (<InlineMath math="D \le 200\text{ mm}" />), shear stirrups are practically difficult to place and anchor. Hence, the concrete section itself must resist all nominal shear stresses without shear reinforcement:
            </p>
            <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200/80 text-center">
              <BlockMath math="\tau_v = \frac{V_u}{b \cdot d} \le k \cdot \tau_c" />
              <p className="text-[11px] text-amber-900">
                where <InlineMath math="\tau_c" /> is design shear strength of concrete (IS 456 Table 19) and <InlineMath math="k" /> is the slab depth enhancement factor:
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[10px] text-center border-collapse bg-[#fcfaf7] border border-[#d8cebb]">
                <thead>
                  <tr className="bg-[#5a4030] text-amber-50">
                    <th className="p-1.5 border border-[#cdc0aa]">Overall Slab Depth (<InlineMath math="D" />)</th>
                    <th className="p-1.5 border border-[#cdc0aa]"><InlineMath math="\le 150\text{ mm}" /></th>
                    <th className="p-1.5 border border-[#cdc0aa]"><InlineMath math="175\text{ mm}" /></th>
                    <th className="p-1.5 border border-[#cdc0aa]"><InlineMath math="200\text{ mm}" /></th>
                    <th className="p-1.5 border border-[#cdc0aa]"><InlineMath math="225\text{ mm}" /></th>
                    <th className="p-1.5 border border-[#cdc0aa]"><InlineMath math="250\text{ mm}" /></th>
                    <th className="p-1.5 border border-[#cdc0aa]"><InlineMath math="275\text{ mm}" /></th>
                    <th className="p-1.5 border border-[#cdc0aa]"><InlineMath math="\ge 300\text{ mm}" /></th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="font-bold text-[#3a2a1a]">
                    <td className="p-1.5 border border-[#cdc0aa] bg-white">Factor <InlineMath math="k" /> (IS 456 Cl. 40.2.1.1)</td>
                    <td className="p-1.5 border border-[#cdc0aa]">1.30</td>
                    <td className="p-1.5 border border-[#cdc0aa]">1.25</td>
                    <td className="p-1.5 border border-[#cdc0aa]">1.20</td>
                    <td className="p-1.5 border border-[#cdc0aa]">1.15</td>
                    <td className="p-1.5 border border-[#cdc0aa]">1.10</td>
                    <td className="p-1.5 border border-[#cdc0aa]">1.05</td>
                    <td className="p-1.5 border border-[#cdc0aa]">1.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* STEP 9 & 10 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Step 9 */}
            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-amber-800 text-amber-50 text-[10px] font-bold flex items-center justify-center">
                  9
                </span>
                <h4 className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide">
                  Step 9: Deflection Check (Clause 23.2)
                </h4>
              </div>
              <p className="text-xs text-[#5a4030]">
                Ensure allowable span-to-depth ratio exceeds actual ratio:
              </p>
              <div className="bg-amber-50/50 p-2 rounded text-center">
                <InlineMath math="\left(\frac{L}{d}\right)_{\text{allowable}} = \alpha \times k_t \times k_c \times k_f" />
                <BlockMath math="\left(\frac{L}{d}\right)_{\text{actual}} \le \left(\frac{L}{d}\right)_{\text{allowable}}" />
              </div>
            </div>

            {/* Step 10 */}
            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-amber-800 text-amber-50 text-[10px] font-bold flex items-center justify-center">
                  10
                </span>
                <h4 className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide">
                  Step 10: Development Length (<InlineMath math="L_d" />)
                </h4>
              </div>
              <p className="text-xs text-[#5a4030]">
                At simple supports, IS 456 Clause 26.2.3.3 requires:
              </p>
              <div className="bg-amber-50/50 p-2 rounded text-center">
                <BlockMath math="L_d \le \frac{1.3 \cdot M_1}{V} + L_0" />
              </div>
              <p className="text-[10px] text-[#7a5a3a]">
                where <InlineMath math="M_1" /> is moment of resistance, <InlineMath math="V" /> is support shear, and <InlineMath math="L_0" /> is anchorage beyond support centerline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: TWO-WAY SLABS & TORSIONAL REINFORCEMENT */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            3
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Design and Analysis of Two-Way Slabs (IS 456 Annex D)
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-6">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            When a slab panel is supported along all four perimeter walls or beams and has an aspect ratio <InlineMath math="\frac{L_y}{L_x} < 2" />, loads are transferred in both orthogonal directions by plate bending and twisting moments.
          </p>

          {/* Grashoff-Rankine Theory */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
              <Scale className="w-4 h-4 text-indigo-700" />
              Grashoff-Rankine Theory of Load Division
            </h3>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              Equating center deflections of two intersecting orthogonal unit strips across short (<InlineMath math="L_x" />) and long (<InlineMath math="L_y" />) spans yields the distribution of applied surface load <InlineMath math="w" />:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-amber-50/50 p-3 rounded-lg border border-amber-200 text-center">
              <div>
                <span className="text-[11px] font-bold text-amber-950 block">Short Span Load Fraction (<InlineMath math="w_x" />):</span>
                <BlockMath math="w_x = w \left( \frac{L_y^4}{L_x^4 + L_y^4} \right)" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-amber-950 block">Long Span Load Fraction (<InlineMath math="w_y" />):</span>
                <BlockMath math="w_y = w \left( \frac{L_x^4}{L_x^4 + L_y^4} \right)" />
              </div>
            </div>
            <p className="text-[11px] text-[#7a5a3a] italic">
              Because <InlineMath math="L_y > L_x" />, the term <InlineMath math="L_y^4" /> dominates, meaning the shorter span always carries the vast majority of load and experiences much higher bending moments.
            </p>
          </div>

          {/* Simply Supported vs Restrained Slabs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Simply Supported */}
            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <span className="text-xs font-bold text-blue-950 uppercase tracking-wide block border-b pb-1">
                A. Simply Supported (Corners Free to Lift)
              </span>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                As per <strong>IS 456 Clause 24.4 &amp; Table 27</strong> (Rankine-Grashoff / Marcus method with torsion reduction factors):
              </p>
              <div className="bg-blue-50/50 p-2.5 rounded border border-blue-200 text-center">
                <BlockMath math="M_x = \alpha_x \cdot w \cdot L_x^2" />
                <BlockMath math="M_y = \alpha_y \cdot w \cdot L_x^2" />
              </div>
              <p className="text-[11px] text-[#6a4f32]">
                Corners tend to curl upward due to diagonal twisting moments. When corners are unrestrained, corner cracking is minimized and no torsional steel is provided.
              </p>
            </div>

            {/* Restrained Two-Way Slabs */}
            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <span className="text-xs font-bold text-emerald-950 uppercase tracking-wide block border-b pb-1">
                B. Restrained Slabs (Corners Held Down)
              </span>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                As per <strong>IS 456 Annex D (Clauses D-1.1 to D-1.11)</strong>. Slabs cast monolithically with supporting frames cannot lift at the corners:
              </p>
              <div className="bg-emerald-50/50 p-2.5 rounded border border-emerald-200 text-center">
                <BlockMath math="M_x = \alpha_x \cdot w \cdot L_x^2" />
                <BlockMath math="M_y = \alpha_y \cdot w \cdot L_x^2" />
              </div>
              <p className="text-[11px] text-[#6a4f32]">
                <InlineMath math="\alpha_x, \alpha_y" /> are bending moment coefficients obtained from <strong>IS 456 Table 26</strong> for 9 standard edge continuity cases.
              </p>
            </div>
          </div>

          {/* MIDDLE STRIP AND EDGE STRIPS (IS 456 ANNEX D CLAUSE D-1) */}
          <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                <Grid className="w-4 h-4 text-amber-700" />
                Strip Division &amp; Reinforcement Layout (IS 456 Clause D-1)
              </h3>
              <span className="text-[10px] font-mono bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">
                Clause D-1.1
              </span>
            </div>

            <p className="text-xs text-[#5a4030] leading-relaxed">
              Every two-way slab panel is subdivided geometrically into <strong>Middle Strips</strong> and <strong>Edge Strips</strong> in both span directions:
            </p>

            {/* Strip Zoning SVG */}
            <div className="bg-[#fbf9f5] border border-[#cdc0aa] rounded-lg p-3">
              <svg viewBox="0 0 460 220" className="w-full bg-white rounded border border-[#e2d8c3]">
                {/* Background slab */}
                <rect x="50" y="20" width="360" height="180" fill="#fcf8f2" stroke="#3a2a1a" strokeWidth="1.5" />

                {/* Edge strips top and bottom (1/8 Ly each) */}
                <rect x="50" y="20" width="360" height="25" fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="3,2" />
                <rect x="50" y="175" width="360" height="25" fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="3,2" />

                {/* Edge strips left and right (1/8 Lx each) */}
                <rect x="50" y="45" width="45" height="130" fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="3,2" />
                <rect x="365" y="45" width="45" height="130" fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="3,2" />

                {/* Middle Strip Zone */}
                <rect x="95" y="45" width="270" height="130" fill="#fef3c730" stroke="#d97706" strokeWidth="1.5" />

                {/* Corner Torsion Reinforcement Zones (Lx / 5 = 72px) */}
                <rect x="50" y="20" width="60" height="40" fill="#f8717140" stroke="#dc2626" strokeWidth="1" strokeDasharray="2,2" />
                <rect x="350" y="20" width="60" height="40" fill="#f8717140" stroke="#dc2626" strokeWidth="1" strokeDasharray="2,2" />
                <rect x="50" y="160" width="60" height="40" fill="#f8717140" stroke="#dc2626" strokeWidth="1" strokeDasharray="2,2" />
                <rect x="350" y="160" width="60" height="40" fill="#f8717140" stroke="#dc2626" strokeWidth="1" strokeDasharray="2,2" />

                {/* Text Labels */}
                <text x="230" y="105" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="bold">
                  MIDDLE STRIP (3/4 Lx × 3/4 Ly)
                </text>
                <text x="230" y="125" textAnchor="middle" fill="#78350f" fontSize="9">
                  Designed for Full Maximum Bending Moments Mx &amp; My
                </text>

                {/* Corner callouts */}
                <text x="80" y="36" textAnchor="middle" fill="#991b1b" fontSize="7.5" fontWeight="bold">
                  Torsion Mesh (Lx/5)
                </text>
                <text x="380" y="36" textAnchor="middle" fill="#991b1b" fontSize="7.5" fontWeight="bold">
                  Torsion Mesh (Lx/5)
                </text>

                {/* Dimensions */}
                <text x="25" y="115" textAnchor="middle" fill="#64748b" fontSize="8" transform="rotate(-90, 25, 115)">
                  Span Ly
                </text>
                <text x="230" y="212" textAnchor="middle" fill="#64748b" fontSize="8">
                  Span Lx (Shorter Span)
                </text>

                <text x="72" y="193" textAnchor="middle" fill="#475569" fontSize="7">1/8 Lx</text>
                <text x="387" y="193" textAnchor="middle" fill="#475569" fontSize="7">1/8 Lx</text>
                <text x="230" y="35" textAnchor="middle" fill="#475569" fontSize="7">Edge Strip (1/8 Ly)</text>
                <text x="230" y="187" textAnchor="middle" fill="#475569" fontSize="7">Edge Strip (1/8 Ly)</text>
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#5a4030]">
              <div className="p-3 bg-amber-50/40 rounded-lg border border-amber-200/60">
                <span className="font-bold text-amber-950 block mb-1">1. Middle Strip (Clause D-1.1):</span>
                <p className="text-[11px] leading-relaxed">
                  Extends across the central three-quarters of both span dimensions: <InlineMath math="\frac{3}{4} L_x" /> and <InlineMath math="\frac{3}{4} L_y" />. Main tension steel is calculated directly for design moments <InlineMath math="M_x" /> and <InlineMath math="M_y" />.
                </p>
              </div>
              <div className="p-3 bg-amber-50/40 rounded-lg border border-amber-200/60">
                <span className="font-bold text-amber-950 block mb-1">2. Edge Strips (Clause D-1.2):</span>
                <p className="text-[11px] leading-relaxed">
                  Occupy width of <InlineMath math="\frac{1}{8} L_x" /> and <InlineMath math="\frac{1}{8} L_y" /> along the outer perimeter edges. Reinforced with minimum reinforcement (<InlineMath math="0.12\% b D" /> for HYSD bars).
                </p>
              </div>
            </div>
          </div>

          {/* CORNER TORSIONAL REINFORCEMENT RULES (IS 456 ANNEX D CLAUSES D-1.8 to D-1.10) */}
          <div className="p-5 bg-[#fffdfa] border-2 border-amber-300 rounded-xl shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-amber-200 pb-2">
              <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                Corner Torsion Reinforcement Rules (IS 456 Clauses D-1.8 to D-1.10)
              </h3>
              <span className="text-xs font-bold bg-amber-200 text-amber-950 px-2.5 py-0.5 rounded-full">
                Annex D Codal Mandate
              </span>
            </div>

            <p className="text-xs text-[#5a4030] leading-relaxed">
              When slabs are restrained against corner lifting, strong diagonal twisting moments (<InlineMath math="M_{xy}" />) develop at slab corners. Unless provided with dedicated corner mesh, corners will crack along <InlineMath math="45^\circ" /> diagonal planes. IS 456 Annex D defines three explicit conditions:
            </p>

            <div className="space-y-4">
              {/* Condition 1: Both Discontinuous */}
              <div className="p-4 bg-white border border-red-200 rounded-xl shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-red-950 uppercase tracking-wide flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                    1. Corners Discontinuous on Both Sides (Clause D-1.8)
                  </h4>
                  <span className="text-[10px] font-mono bg-red-100 text-red-900 px-2 py-0.5 rounded font-bold">
                    Full Torsion Steel
                  </span>
                </div>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  At every corner where <strong>both meeting edges are discontinuous</strong> (e.g., the exterior corner of a corner slab panel):
                </p>
                <div className="bg-red-50/60 p-3 rounded-lg border border-red-200 text-center space-y-1">
                  <p className="text-xs font-bold text-red-950">
                    Torsional reinforcement must be provided in FOUR horizontal layers (two top, two bottom):
                  </p>
                  <BlockMath math="A_{st,\text{torsion}} = \frac{3}{4} \cdot A_{st,x}^{(+)} = 0.75 \cdot A_{st,x}^{(+)}" />
                  <p className="text-[11px] text-red-900">
                    where <InlineMath math="A_{st,x}^{(+)}" /> is the area of steel required for maximum positive (midspan) moment in the shorter span.
                  </p>
                  <div className="text-[11px] font-bold text-red-950 pt-1">
                    Mesh Extent: Extends a distance of <InlineMath math="\frac{L_x}{5} = 0.2 \cdot L_x" /> from the corner in both directions.
                  </div>
                </div>
              </div>

              {/* Condition 2: One Continuous, One Discontinuous */}
              <div className="p-4 bg-white border border-amber-200 rounded-xl shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wide flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                    2. Corners Continuous on One Side and Discontinuous on the Other (Clause D-1.9)
                  </h4>
                  <span className="text-[10px] font-mono bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">
                    Half Torsion Steel
                  </span>
                </div>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  At any corner where <strong>one edge is continuous and the other is discontinuous</strong> (e.g. edge panels at support beam junctions):
                </p>
                <div className="bg-amber-50/60 p-3 rounded-lg border border-amber-200 text-center space-y-1">
                  <p className="text-xs font-bold text-amber-950">
                    Torsional reinforcement is provided in FOUR layers at half the intensity:
                  </p>
                  <BlockMath math="A_{st,\text{torsion}} = \frac{3}{8} \cdot A_{st,x}^{(+)} = 0.375 \cdot A_{st,x}^{(+)}" />
                  <div className="text-[11px] font-bold text-amber-950 pt-1">
                    Mesh Extent: Extends a distance of <InlineMath math="\frac{L_x}{5} = 0.2 \cdot L_x" /> in both directions.
                  </div>
                </div>
              </div>

              {/* Condition 3: Both Continuous */}
              <div className="p-4 bg-white border border-emerald-200 rounded-xl shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wide flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                    3. Corners Continuous on Both Sides (Clause D-1.10)
                  </h4>
                  <span className="text-[10px] font-mono bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-bold">
                    Zero Torsion Steel
                  </span>
                </div>
                <div className="bg-emerald-50/60 p-3 rounded-lg border border-emerald-200 text-center">
                  <p className="text-xs font-bold text-emerald-950">
                    No torsional reinforcement is required (<InlineMath math="A_{st,\text{torsion}} = 0" />).
                  </p>
                  <p className="text-[11px] text-emerald-900 mt-1">
                    At internal junction intersections where all intersecting slab panels are fully continuous on both faces, adjacent negative moments naturally suppress uplifting distortions.
                  </p>
                </div>
              </div>
            </div>

            {/* Corner Torsion Reinforcement Detail Engineering Figure */}
            <div className="bg-white border border-[#d8cebb] rounded-xl overflow-hidden shadow-xs space-y-3 p-4">
              <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-2">
                <div>
                  <h4 className="text-xs font-bold text-[#2c1d11] uppercase tracking-wide">
                    Figure 4: Restrained Slab Corner Torsional Reinforcement Detailing (IS 456 Annex D)
                  </h4>
                  <p className="text-[11px] text-[#7a5a3a] mt-0.5">
                    Plan view detailing of corner mesh zones, curtailment extent (<InlineMath math="L_x / 5" />), and steel intensities for restrained boundary conditions.
                  </p>
                </div>
                <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">
                  IS 456 Annex D
                </span>
              </div>

              <div className="flex justify-center bg-[#18181b] rounded-lg p-2.5 sm:p-4 border border-zinc-700">
                <img
                  src="/assets/aistudio/image_7442b583.png"
                  alt="Restrained Slab Corner Torsional Reinforcement Detailing"
                  className="max-h-[360px] w-auto object-contain rounded"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs text-[#5a4030]">
                <div className="p-3 bg-[#faf7f2] border border-red-200 rounded-lg space-y-1">
                  <span className="font-bold text-red-950 uppercase tracking-wide block text-[11px]">
                    1. Both Edges Discontinuous:
                  </span>
                  <div className="font-mono text-red-900 font-bold text-sm">
                    <InlineMath math="A_{st,\text{tor}} = \frac{3}{4} A_{st,x}^{(+)}" />
                  </div>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    Provided in <strong>4 layers</strong> (two top layers parallel to <InlineMath math="L_x" /> and <InlineMath math="L_y" />, two bottom layers).
                  </p>
                  <p className="text-[10.5px] text-[#7a5a3a]">
                    Mesh dimensions: <InlineMath math="\frac{L_x}{5} \times \frac{L_x}{5}" /> from the corner.
                  </p>
                </div>

                <div className="p-3 bg-[#faf7f2] border border-amber-200 rounded-lg space-y-1">
                  <span className="font-bold text-amber-950 uppercase tracking-wide block text-[11px]">
                    2. One Edge Continuous / One Discontinuous:
                  </span>
                  <div className="font-mono text-amber-900 font-bold text-sm">
                    <InlineMath math="A_{st,\text{tor}} = \frac{3}{8} A_{st,x}^{(+)}" />
                  </div>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    Provided in <strong>4 layers</strong> at half the corner intensity where only one perimeter edge is discontinuous.
                  </p>
                  <p className="text-[10.5px] text-[#7a5a3a]">
                    Mesh dimensions: <InlineMath math="\frac{L_x}{5} \times \frac{L_x}{5}" /> from the corner.
                  </p>
                </div>

                <div className="p-3 bg-[#faf7f2] border border-emerald-200 rounded-lg space-y-1">
                  <span className="font-bold text-emerald-950 uppercase tracking-wide block text-[11px]">
                    3. Both Edges Continuous:
                  </span>
                  <div className="font-mono text-emerald-800 font-bold text-sm">
                    <InlineMath math="A_{st,\text{tor}} = 0" />
                  </div>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    <strong>No torsion steel required</strong> at interior junction corners where slab panels are continuous on both edges.
                  </p>
                  <p className="text-[10.5px] text-[#7a5a3a]">
                    Negative continuity moments prevent corner uplift.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SlabChapterSection;
