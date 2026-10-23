import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Bookmark,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Maximize2,
  X,
  AlertTriangle,
  GitBranch,
  ExternalLink
} from 'lucide-react';

export const CompressionChapterSection: React.FC = () => {
  // Lightbox modal state for full-screen diagram viewing
  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
    caption: string;
    notes?: string[];
  } | null>(null);

  // Flowchart interactive pathway state
  const [selectedFlowPath, setSelectedFlowPath] = useState<'all' | 'short-axial' | 'short-eccentric' | 'slender-braced' | 'slender-unbraced'>('all');

  // Flowchart display mode state ('scroll' for 100% native resolution pan, 'fit' for scaled down to container)
  const [flowchartViewMode, setFlowchartViewMode] = useState<'scroll' | 'fit'>('scroll');

  return (
    <div className="space-y-12 text-[#3a2a1a]">
      {/* ========================================================================= */}
      {/* CHAPTER HEADER */}
      {/* ========================================================================= */}
      <div className="border-b-2 border-[#b89a68] pb-5">
        <div className="flex items-center gap-2 text-amber-800 text-xs font-mono uppercase tracking-widest mb-1.5">
          <Bookmark className="w-4 h-4 text-amber-700" />
          <span>IS 456:2000 • Chapter 6 Structural Analysis &amp; Design</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-[#2c1d11] tracking-tight flex items-center gap-3">
          <Layers className="w-7 h-7 text-amber-700 shrink-0" />
          Chapter 6: Limit State of Collapse — Compression (Columns)
        </h1>
        <p className="text-xs md:text-sm text-[#7a5a3a] mt-2 italic font-serif leading-relaxed">
          Comprehensive Codal Provisions, Classification Systems, Limiting Strains, Axial &amp; Helical Capacities, 
          Minimum Eccentricity Criteria, Interaction Diagrams (P-M Charts), Biaxial Bresler Interaction, Slender Column 
          Second-Order Additional Moments, Lateral Detailing, and Master Design Flowchart (IS 456 Clauses 25, 26.5.3, 39 &amp; SP:16).
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 1. GENERAL DEFINITION & CLASSIFICATION SYSTEMS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            1
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            General Definition &amp; Column Classification Systems
          </h2>
        </div>

        {/* 1.A Definition */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. Structural Definition of Columns
          </h3>
          <p className="text-xs md:text-sm leading-relaxed text-[#5a4030]">
            <strong>Columns</strong> are vertical compression structural members designed primarily to transfer axial compressive loads 
            (combined with or without uniaxial or biaxial bending moments) from upper floor slabs, beams, and roof superstructures safely down 
            to the foundation subgrade.
          </p>
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg p-3 text-xs text-amber-950 leading-relaxed">
            <strong>Codal Distinction (Pedestal vs. Column vs. Wall):</strong>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>
                <strong>Pedestal:</strong> A compression member whose effective length (<InlineMath math="L_{\text{eff}}" />) does not exceed 
                <strong> 3 times</strong> its least lateral dimension (<InlineMath math="L_{\text{eff}} \le 3D" />).
              </li>
              <li>
                <strong>Column:</strong> A compression member whose effective length exceeds <strong>3 times</strong> its least lateral dimension 
                (<InlineMath math="L_{\text{eff}} > 3D" />).
              </li>
              <li>
                <strong>Reinforced Concrete Wall:</strong> A vertical planar member whose width to thickness ratio is greater than 4 (<InlineMath math="L / t > 4" />).
              </li>
            </ul>
          </div>
        </div>

        {/* 1.B Classification Systems */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Comprehensive Classification Systems (IS 456)
          </h3>
          <p className="text-xs text-[#6a4f32] leading-relaxed">
            In reinforced concrete design practice, compression members are systematically grouped under 5 fundamental criteria:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
            {/* 1. By Material */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <span className="text-xs font-bold text-[#3a2a1a] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-stone-500"></span>
                1. Based on Material
              </span>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                • <strong>Reinforced Concrete (RCC):</strong> Concrete cast with internal steel rebar cage (IS 456 standard).<br />
                • <strong>Composite Columns:</strong> Concrete core encased in structural steel tube or structural steel rolled section (I-beam/channel) encased in reinforced concrete.<br />
                • <strong>Timber, Stone Masonry &amp; Brick Masonry.</strong>
              </p>
            </div>

            {/* 2. By Geometry */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <span className="text-xs font-bold text-[#3a2a1a] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                2. Based on Geometry / Cross-Section
              </span>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                • <strong>Square &amp; Rectangular:</strong> Most common for architectural ease and formwork economy.<br />
                • <strong>Circular:</strong> Aesthetic lobbies, bridges, and helical confinement efficiency.<br />
                • <strong>Hexagonal, Octagonal &amp; L/T-Shaped:</strong> Specialized corner frame requirements.
              </p>
            </div>

            {/* 3. By Slenderness */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <span className="text-xs font-bold text-[#3a2a1a] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                3. Based on Slenderness Ratio (SR)
              </span>
              <div className="bg-purple-50/60 p-2 rounded text-[11px] font-mono border border-purple-100 text-center">
                <InlineMath math="\lambda = \frac{L_{\text{eff}}}{D}" />
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                • <strong>Short Column:</strong> <InlineMath math="\lambda < 12" /> (governed by material crushing).<br />
                • <strong>Slender / Long Column:</strong> <InlineMath math="\lambda \ge 12" /> (governed by lateral buckling &amp; second-order P-delta moments).
              </p>
            </div>

            {/* 4. By Transverse Reinforcement */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <span className="text-xs font-bold text-[#3a2a1a] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                4. Based on Transverse Ties
              </span>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                • <strong>Tied Columns:</strong> Longitudinal bars restrained by discrete transverse closed lateral links.<br />
                • <strong>Spiral / Helical Columns:</strong> Continuous unbroken helical wire wrapping core concrete, providing superior triaxial ductile confinement.
              </p>
            </div>

            {/* 5. By Type of Loading */}
            <div className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2 md:col-span-2">
              <span className="text-xs font-bold text-[#3a2a1a] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-600"></span>
                5. Based on Type of Loading
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-1 text-[11px]">
                <div className="p-2 bg-amber-50/50 rounded border border-amber-100">
                  <strong>Axially Loaded:</strong><br />
                  Resultant line of thrust coincides with centroid (<InlineMath math="e \le e_{\text{per}}" />).
                </div>
                <div className="p-2 bg-blue-50/50 rounded border border-blue-100">
                  <strong>Uniaxial Bending:</strong><br />
                  Compression combined with bending about one axis (<InlineMath math="P_u + M_{ux}" />).
                </div>
                <div className="p-2 bg-indigo-50/50 rounded border border-indigo-100">
                  <strong>Biaxial Bending:</strong><br />
                  Compression combined with bending about both orthogonal axes (<InlineMath math="P_u + M_{ux} + M_{uy}" />).
                </div>
              </div>
            </div>
          </div>

          {/* Slenderness Ratio Equation Card */}
          <div className="mt-4 p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-2">
              <span className="font-bold text-xs uppercase tracking-wide text-amber-950 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-700"></span>
                Key Equation 1: Slenderness Ratio Formulation (IS 456 Clause 25.1.2)
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
                Cl. 25.1.2
              </span>
            </div>

            <div className="p-3.5 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center shadow-md">
              <div className="text-[10px] font-mono text-amber-300 uppercase tracking-widest mb-1">
                Slenderness Ratio Definition
              </div>
              <BlockMath math="\lambda_x = \frac{L_{ex}}{D} \qquad \text{and} \qquad \lambda_y = \frac{L_{ey}}{b}" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#5a4030]">
              <div className="p-3 bg-[#fdfaf5] rounded-lg border border-[#e2d8c3] space-y-1">
                <strong className="text-[#3a2a1a] block text-xs">Parameter Definitions:</strong>
                <ul className="text-[11px] space-y-1 font-mono">
                  <li>• <InlineMath math="L_{ex}, L_{ey}" /> = Effective length in buckling about major and minor axes (<InlineMath math="K \cdot l" /> in mm)</li>
                  <li>• <InlineMath math="D" /> = Column depth (lateral dimension parallel to major axis in mm)</li>
                  <li>• <InlineMath math="b" /> = Column width (lateral dimension parallel to minor axis in mm)</li>
                </ul>
              </div>

              <div className="p-3 bg-[#fdfaf5] rounded-lg border border-[#e2d8c3] space-y-1">
                <strong className="text-[#3a2a1a] block text-xs">Codal Limits (IS 456 Clause 25.3):</strong>
                <ul className="text-[11px] space-y-1">
                  <li>• <strong>Short Column Threshold:</strong> <InlineMath math="\max(\lambda_x, \lambda_y) < 12" /></li>
                  <li>• <strong>Slender Column Threshold:</strong> <InlineMath math="\max(\lambda_x, \lambda_y) \ge 12" /></li>
                  <li>• <strong>Maximum Permissible Slenderness:</strong> <InlineMath math="\lambda \le 60" /> (unbraced limit: <InlineMath math="L_0 \le 100 b^2 / D" />)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. GENERAL CODE RULES & DESIGN PROVISIONS (IS 456 CL. 26.5.3) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            2
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            General Code Rules &amp; Design Provisions (IS 456 Clause 26.5.3)
          </h2>
        </div>

        {/* 2.A Dimensions & Main Steel */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. Dimensions &amp; Main Longitudinal Steel Provisions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] space-y-2.5">
              <h4 className="font-bold text-[#3a2a1a] text-xs uppercase tracking-wide border-b border-amber-100 pb-1 flex items-center justify-between">
                <span>Dimensional &amp; Diameter Limits</span>
                <span className="text-[10px] text-amber-800 font-mono">Cl. 26.5.3.1</span>
              </h4>
              <ul className="space-y-1.5 text-[#5a4030]">
                <li>
                  <strong>Minimum Dimensions:</strong> Least lateral dimension should generally be <InlineMath math="\ge 300\text{ mm} \times 300\text{ mm}" /> 
                  for practical structural framing and earthquake resistance (IS 13920 restricts minimum width to 200 mm or 0.3 D).
                </li>
                <li>
                  <strong>Minimum Rebar Diameter (<InlineMath math="\phi_{\text{bar}}" />):</strong> Longitudinal reinforcement bars must not be less than 
                  <strong> 12 mm</strong> in diameter.
                </li>
                <li>
                  <strong>Number of Longitudinal Bars:</strong>
                  <ul className="list-disc list-inside pl-2 mt-1 space-y-0.5 text-[#6a4f32]">
                    <li>Minimum <strong>4 bars</strong> in rectangular and square columns.</li>
                    <li>Minimum <strong>6 bars</strong> in circular columns enclosed by helical or circular ties.</li>
                    <li>At least 1 bar at each angle in polygonal columns.</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] space-y-2.5">
              <h4 className="font-bold text-[#3a2a1a] text-xs uppercase tracking-wide border-b border-amber-100 pb-1 flex items-center justify-between">
                <span>Steel Area Percentage Limits</span>
                <span className="text-[10px] text-amber-800 font-mono">Cl. 26.5.3.1(a)</span>
              </h4>
              <ul className="space-y-1.5 text-[#5a4030]">
                <li>
                  <strong>Minimum Longitudinal Steel (<InlineMath math="A_{sc,\min}" />):</strong>
                  <div className="bg-amber-50 p-2 rounded my-1 font-mono text-center border border-amber-100">
                    <InlineMath math="A_{sc,\min} = 0.8\% \, A_g = 0.008 \, b D" />
                  </div>
                  <span className="text-[11px] text-[#7a5a3a]">
                    Prevents sudden failure due to unexpected accidental eccentricities, temperature fluctuations, and shrinkage.
                  </span>
                </li>
                <li>
                  <strong>Maximum Longitudinal Steel (<InlineMath math="A_{sc,\max}" />):</strong>
                  <ul className="list-disc list-inside pl-2 mt-1 space-y-0.5 text-[#6a4f32]">
                    <li><strong>Theoretical Maximum:</strong> <InlineMath math="6\% \, A_g" /> (only when bars are not lapped).</li>
                    <li><strong>Practical Maximum (at lap zones):</strong> <InlineMath math="4\% \, A_g" /> to prevent severe concrete congestion and honeycombing.</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-[#3a2a1a] block text-[11px] uppercase">Bar Spacing Limit</span>
              <p className="text-[11px] text-[#5a4030]">
                Spacing of longitudinal bars measured along the periphery of the column must <strong>not exceed 300 mm</strong> to prevent unreinforced spalling zones.
              </p>
            </div>
            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-[#3a2a1a] block text-[11px] uppercase">Lapping &amp; Splicing</span>
              <p className="text-[11px] text-[#5a4030]">
                Not more than <strong>50%</strong> of bars may be spliced at any single section. Lap length <InlineMath math="\ge \max(L_d, 24\phi)" />. Splicing at mid-height is strictly preferred.
              </p>
            </div>
            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <span className="font-bold text-[#3a2a1a] block text-[11px] uppercase">Clear Nominal Cover</span>
              <p className="text-[11px] text-[#5a4030]">
                Minimum clear cover = <strong>40 mm</strong> (or bar diameter). Can be reduced to 25 mm only for columns <InlineMath math="\le 200\text{ mm}" /> with bars <InlineMath math="\le 12\text{ mm}" />.
              </p>
            </div>
          </div>
        </div>

        {/* 2.B Functions of Reinforcement */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Dual Functional Mechanics of Reinforcement
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200/80 space-y-2">
              <h4 className="font-bold text-emerald-950 uppercase tracking-wide text-xs flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Functions of Longitudinal Reinforcement
              </h4>
              <ul className="space-y-1.5 text-emerald-900 leading-relaxed list-disc list-inside">
                <li><strong>Direct Load Sharing:</strong> Resists a substantial portion of the axial compressive thrust, dramatically reducing overall column cross-sectional footprint.</li>
                <li><strong>Flexural Tension Resistance:</strong> Withstands tensile and bending stresses induced by eccentric gravity, wind, and seismic frame drift.</li>
                <li><strong>Creep &amp; Shrinkage Mitigation:</strong> Absorbs compressive stress transferred from the surrounding concrete as it creeps under prolonged service loads.</li>
                <li><strong>Post-Yield Ductility:</strong> Imparts essential structural ductility, averting sudden brittle explosive failure of concrete.</li>
              </ul>
            </div>

            <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200/80 space-y-2">
              <h4 className="font-bold text-blue-950 uppercase tracking-wide text-xs flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                Functions of Transverse Reinforcement (Ties &amp; Spirals)
              </h4>
              <ul className="space-y-1.5 text-blue-900 leading-relaxed list-disc list-inside">
                <li><strong>Buckling Restraint:</strong> Prevents premature outward elastic/inelastic buckling of slender longitudinal rebars under heavy compression.</li>
                <li><strong>Triaxial Core Confinement:</strong> Confines concrete inside the core cage, significantly boosting both its peak compressive strength and ultimate compressive strain.</li>
                <li><strong>Shear Resistance:</strong> Carries transverse shear forces developed across the column during seismic ground shaking and wind sway.</li>
                <li><strong>Cage Rigidity:</strong> Holds the longitudinal rebar skeleton solidly in true alignment during concrete pouring and high-frequency needle vibration.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. ASSUMPTIONS IN LIMIT STATE OF COLLAPSE (COMPRESSION) (IS 456 CL. 39.1) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            3
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Assumptions in Limit State of Collapse — Compression (IS 456 Clause 39.1)
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            The design of reinforced concrete members for limit state of collapse under direct compression or combined axial load and bending 
            is grounded in five statutory codal assumptions:
          </p>

          <div className="space-y-3">
            {[
              {
                num: '1',
                title: 'Plane Sections Remain Plane',
                body: 'Plane sections normal to the structural axis remain plane after bending, implying a perfectly linear distribution of longitudinal strain across the depth of the section.'
              },
              {
                num: '2',
                title: 'Maximum Strain in Pure Axial Compression (ε_cu = 0.002)',
                body: 'The maximum compressive strain in concrete under axial compression is taken as 0.002 (0.2%). At this strain, unconfined concrete develops its characteristic compressive peak stress plateau.',
                math: '\\varepsilon_{cu} = 0.002 \\quad (0.2\\%)'
              },
              {
                num: '3',
                title: 'Maximum Strain in Combined Compression & Bending without Tension',
                body: 'The maximum compressive strain at the highly compressed extreme fiber in concrete subjected to axial compression and bending (when there is no tension across the section) is governed by:',
                math: '\\varepsilon_{cu} = 0.0035 - 0.75 \\,\\varepsilon_{c,\\text{least}}',
                note: 'where ε_c,least is the compressive strain at the least compressed opposite extreme fiber. When ε_c,least = 0.002 (pure axial), ε_cu = 0.002. When ε_c,least = 0 (neutral axis at edge), ε_cu = 0.0035.'
              },
              {
                num: '4',
                title: 'Tensile Strength of Concrete Ignored',
                body: 'The tensile strength of concrete is completely neglected in calculations of ultimate collapse capacity.'
              },
              {
                num: '5',
                title: 'Design Stress-Strain Curves & Material Factors',
                body: 'The design compressive strength of concrete is 0.45 f_ck (incorporating 0.67 size factor and γ_m = 1.5). For steel, γ_m = 1.15 yielding design yield strength 0.87 f_y.',
                math: 'f_{cd} = \\frac{0.67 f_{ck}}{\\gamma_m = 1.5} = 0.446 \\approx 0.45 f_{ck}, \\qquad f_{yd} = \\frac{f_y}{\\gamma_m = 1.15} = 0.87 f_y'
              }
            ].map((item) => (
              <div key={item.num} className="p-3.5 bg-white border border-[#e2d8c3] rounded-xl flex items-start gap-3 shadow-xs">
                <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-900 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                  {item.num}
                </span>
                <div className="space-y-1.5 flex-1 text-xs">
                  <h4 className="font-bold text-[#3a2a1a]">{item.title}</h4>
                  <p className="text-[#5a4030] leading-relaxed">{item.body}</p>
                  {item.math && (
                    <div className="bg-amber-50/60 p-2 rounded my-1 text-center border border-amber-200/70 font-mono">
                      <BlockMath math={item.math} />
                    </div>
                  )}
                  {item.note && <p className="text-[11px] text-amber-900 italic">{item.note}</p>}
                </div>
              </div>
            ))}
          </div>

          {/* Balanced Steel Yield Strain Summary Table */}
          <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
            <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a] block">
              Limiting Tensile Steel Strain at Failure (<InlineMath math="\varepsilon_{st}" />):
            </span>
            <div className="p-2.5 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg text-center font-mono text-xs">
              <BlockMath math="\varepsilon_{st} = \frac{0.87 f_y}{E_s} + 0.002 \qquad (E_s = 2 \times 10^5\text{ N/mm}^2)" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center text-xs">
              <div className="p-2 bg-neutral-50 rounded border border-neutral-200">
                <span className="font-bold block text-neutral-800">Fe 250</span>
                <span className="font-mono text-neutral-600 text-[11px]">ε_st = 0.00309</span>
              </div>
              <div className="p-2 bg-amber-50 rounded border border-amber-200">
                <span className="font-bold block text-amber-900">Fe 415</span>
                <span className="font-mono text-amber-800 text-[11px]">ε_st = 0.00380</span>
              </div>
              <div className="p-2 bg-blue-50 rounded border border-blue-200">
                <span className="font-bold block text-blue-900">Fe 500</span>
                <span className="font-mono text-blue-800 text-[11px]">ε_st = 0.00418</span>
              </div>
              <div className="p-2 bg-purple-50 rounded border border-purple-200">
                <span className="font-bold block text-purple-900">Fe 550</span>
                <span className="font-mono text-purple-800 text-[11px]">ε_st = 0.00439</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CONCENTRICALLY LOADED SHORT COLUMN DESIGN (IS 456 CL. 39.3 & 39.4) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            4
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Concentrically Loaded Short Column Formulations (IS 456 Clauses 39.3 &amp; 39.4)
          </h2>
        </div>

        {/* MASTER EQUATION CARD: TIED COLUMNS */}
        <div className="bg-[#fcfaf7] border-2 border-amber-300 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d8cebb] pb-3">
            <div>
              <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold">
                IS 456:2000 Clause 39.3 • Primary Design Equation
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#2c1d11]">
                Ultimate Axial Load Capacity of Short Tied Column (<InlineMath math="P_u" />)
              </h3>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 bg-amber-100 text-amber-950 rounded-full border border-amber-300 self-start sm:self-auto">
              Valid when e_min ≤ 0.05 D
            </span>
          </div>

          {/* Large Highlighted Formula Box */}
          <div className="p-5 bg-[#2c1d11] text-[#f5f0e8] rounded-xl text-center shadow-lg space-y-2">
            <span className="text-[11px] font-mono text-amber-300 uppercase tracking-widest block">
              Axial Load Capacity Equation
            </span>
            <div className="py-2 text-lg sm:text-xl">
              <BlockMath math="P_u = 0.4 \, f_{ck} \, A_c + 0.67 \, f_y \, A_{sc}" />
            </div>
            <p className="text-xs text-amber-200/90 font-serif italic">
              Total Axial Strength = Concrete Compressive Contribution + Longitudinal Steel Contribution
            </p>
          </div>

          {/* Term-by-term deconstruction */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <div className="flex items-center gap-2 text-amber-950 font-bold border-b border-amber-100 pb-1.5">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center text-[10px] font-bold">1</span>
                <span>Concrete Contribution Term (<InlineMath math="0.4 \, f_{ck} \, A_c" />)</span>
              </div>
              <ul className="space-y-1.5 text-[#5a4030] leading-relaxed">
                <li>• <strong>Why 0.40 instead of 0.45?</strong> The theoretical ultimate compressive strength in bending is <InlineMath math="0.45 f_{ck}" />. However, real columns are subject to accidental eccentricities (<InlineMath math="e_{\min} \le 0.05 D" />), so IS 456 discounts capacity by <strong>10%</strong>:
                  <div className="bg-amber-50 p-1.5 rounded my-1 text-center font-mono text-[11px] text-[#3a2a1a]">
                    <InlineMath math="0.45 \, f_{ck} \times 0.90 = 0.405 \, f_{ck} \approx 0.40 \, f_{ck}" />
                  </div>
                </li>
                <li>• <strong><InlineMath math="f_{ck}" />:</strong> Specified characteristic 28-day cube compressive strength of concrete in <InlineMath math="\text{N/mm}^2" /> (MPa).</li>
                <li>• <strong><InlineMath math="A_c" />:</strong> Net area of concrete <InlineMath math="= A_g - A_{sc}" /> (gross column area minus longitudinal steel area).</li>
              </ul>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-2">
              <div className="flex items-center gap-2 text-amber-950 font-bold border-b border-amber-100 pb-1.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center text-[10px] font-bold">2</span>
                <span>Steel Contribution Term (<InlineMath math="0.67 \, f_y \, A_{sc}" />)</span>
              </div>
              <ul className="space-y-1.5 text-[#5a4030] leading-relaxed">
                <li>• <strong>Why 0.67 instead of 0.87?</strong> At ultimate concrete crushing strain <InlineMath math="\varepsilon = 0.002" />, high-strength cold-worked or TMT bars (Fe 415/Fe 500) have not reached full yield plateau (<InlineMath math="0.87 f_y" />). Rebar stress corresponds to <InlineMath math="\approx 0.75 f_y" />. With the <strong>10% accidental eccentricity discount</strong>:
                  <div className="bg-amber-50 p-1.5 rounded my-1 text-center font-mono text-[11px] text-[#3a2a1a]">
                    <InlineMath math="0.75 \, f_y \times 0.90 = 0.675 \, f_y \approx 0.67 \, f_y" />
                  </div>
                </li>
                <li>• <strong><InlineMath math="f_y" />:</strong> Characteristic yield / 0.2% proof strength of steel in <InlineMath math="\text{N/mm}^2" />.</li>
                <li>• <strong><InlineMath math="A_{sc}" />:</strong> Cross-sectional area of longitudinal compression reinforcement in <InlineMath math="\text{mm}^2" />.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* MASTER EQUATION CARD: SPIRAL / HELICAL COLUMNS */}
        <div className="bg-[#fcfaf7] border-2 border-emerald-300 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d8cebb] pb-3">
            <div>
              <span className="text-[10px] font-mono text-emerald-800 uppercase tracking-widest font-bold">
                IS 456:2000 Clause 39.4 • Helical Confinement
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#2c1d11]">
                Helical Spiral Column Capacity (+5% Capacity Boost)
              </h3>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 bg-emerald-100 text-emerald-950 rounded-full border border-emerald-300 self-start sm:self-auto">
              1.05 × Factor Advantage
            </span>
          </div>

          <div className="p-5 bg-[#0f2418] text-[#f5f0e8] rounded-xl text-center shadow-lg space-y-2">
            <span className="text-[11px] font-mono text-emerald-300 uppercase tracking-widest block">
              Spiral Axial Load Capacity Equation
            </span>
            <div className="py-2 text-lg sm:text-xl">
              <BlockMath math="P_{u,\text{spiral}} = 1.05 \left(0.4 \, f_{ck} \, A_c + 0.67 \, f_y \, A_{sc}\right)" />
            </div>
            <p className="text-xs text-emerald-200/90 font-serif italic">
              Continuous helical wire exerts uniform radial passive confinement, increasing peak core compressive strength &amp; ultimate ductility
            </p>
          </div>

          {/* Mandatory Codal Volumetric Confinement Ratio */}
          <div className="bg-white p-4 rounded-xl border border-emerald-200 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-emerald-100 pb-2">
              <span className="font-bold uppercase tracking-wide text-emerald-950 text-xs flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Mandatory Volumetric Confinement Ratio Check (Clause 39.4.1)
              </span>
              <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                Condition for 1.05 Factor
              </span>
            </div>

            <p className="text-[#5a4030] leading-relaxed">
              The 5% increase in axial load capacity is permissible <strong>only if</strong> the ratio of volume of helical reinforcement 
              to volume of core concrete per unit length satisfies:
            </p>

            <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200 text-center font-mono">
              <BlockMath math="\frac{V_h}{V_c} \ge 0.36 \left(\frac{A_g}{A_k} - 1\right)\left(\frac{f_{ck}}{f_y}\right)" />
            </div>

            {/* Practical Pitch Equation */}
            <div className="p-3.5 bg-neutral-900 text-amber-100 rounded-xl space-y-2">
              <span className="text-[10px] font-mono uppercase text-amber-300 tracking-wider block font-bold">
                Practical Field Formula for Spiral Pitch (s):
              </span>
              <p className="text-[11px] text-neutral-300 leading-snug">
                Since <InlineMath math="V_h = \frac{\pi d_k a_{sp}}{s}" /> and <InlineMath math="V_c = \frac{\pi}{4} d_k^2 \cdot 1" />, we have <InlineMath math="\frac{V_h}{V_c} = \frac{4 a_{sp}}{d_k \cdot s}" />. 
                Solving for pitch <InlineMath math="s" /> gives:
              </p>
              <div className="p-2 bg-black/50 rounded text-center font-mono text-amber-200 text-xs">
                <BlockMath math="s \le \frac{4 \cdot a_{sp} \cdot f_y}{0.36 \cdot d_k \cdot \left(\frac{A_g}{A_k} - 1\right) \cdot f_{ck}}" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-neutral-400 font-mono pt-1">
                <div>• <InlineMath math="d_k = D - 2 \cdot c_{\text{nom}}" /> (core diameter in mm)</div>
                <div>• <InlineMath math="A_k = \frac{\pi}{4} d_k^2" /> (gross core area in mm²)</div>
                <div>• <InlineMath math="a_{sp} = \frac{\pi}{4} \phi_{sp}^2" /> (area of spiral wire)</div>
                <div>• <InlineMath math="s" /> = pitch of helix (mm)</div>
              </div>
            </div>

            {/* Codal pitch limits */}
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-[#5a4030] text-[11px] leading-relaxed">
              <strong>Codal Pitch Spacing Range (Clause 26.5.3.2(d)):</strong>
              <div className="font-mono text-center my-1 font-bold text-amber-950">
                <InlineMath math="25\text{ mm} \le s \le \min\left(75\text{ mm}, \, \frac{d_k}{6}\right) \quad \text{and} \quad s \ge 3 \phi_{sp}" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. MINIMUM ECCENTRICITY RULES (IS 456 CL. 25.4) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            5
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Minimum Eccentricity Criteria (<InlineMath math="e_{\min}" />) (IS 456 Clause 25.4)
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            All compression members must be designed for an unavoidable minimum eccentricity caused by construction out-of-plumb tolerances, 
            slight formwork misalignment, concrete casting non-homogeneity, and non-concentric axial thrust:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] text-center space-y-2">
              <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide block">
                Major Axis Minimum Eccentricity (<InlineMath math="e_{\min,x}" />)
              </span>
              <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-200 font-mono">
                <BlockMath math="e_{\min,x} = \max\left(\frac{L}{500} + \frac{D}{30}, \, 20\text{ mm}\right)" />
              </div>
              <p className="text-[11px] text-[#7a5a3a]">
                where <InlineMath math="L" /> = unsupported clear length of column, <InlineMath math="D" /> = depth (lateral dimension parallel to bending).
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] text-center space-y-2">
              <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide block">
                Minor Axis Minimum Eccentricity (<InlineMath math="e_{\min,y}" />)
              </span>
              <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-200 font-mono">
                <BlockMath math="e_{\min,y} = \max\left(\frac{L}{500} + \frac{b}{30}, \, 20\text{ mm}\right)" />
              </div>
              <p className="text-[11px] text-[#7a5a3a]">
                where <InlineMath math="b" /> = column width (lateral dimension perpendicular to bending).
              </p>
            </div>
          </div>

          {/* Permissible 0.05 D Rule Decision Box */}
          <div className="p-4 bg-amber-50/90 border-2 border-amber-300 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-amber-950 font-bold uppercase text-xs">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
              <span>The 0.05 D Threshold Test: Axially Loaded vs. Combined Moment Design</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 bg-white rounded-lg border border-emerald-200 space-y-1">
                <strong className="text-emerald-900 block font-mono text-[11px]">
                  Branch A: <InlineMath math="\max(e_{\min}, e_{\text{act}}) \le 0.05 D" />
                </strong>
                <p className="text-[#5a4030] text-[11px]">
                  Column qualifies as <strong>pure axially loaded</strong>! Design using Clause 39.3 simplified axial formula:
                  <InlineMath math="P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}" />.
                </p>
              </div>

              <div className="p-3 bg-white rounded-lg border border-red-200 space-y-1">
                <strong className="text-red-900 block font-mono text-[11px]">
                  Branch B: <InlineMath math="e_{\min} > 0.05 D" /> or Applied Moment
                </strong>
                <p className="text-[#5a4030] text-[11px]">
                  Column MUST be designed for <strong>combined axial load + bending moment</strong>:
                  <InlineMath math="M_u = P_u \cdot \max(e_{\min}, e_{\text{act}})" /> using Interaction Charts!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. COMBINED AXIAL COMPRESSION & BENDING / INTERACTION DIAGRAM */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            6
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Combined Axial Load &amp; Bending: Interaction Diagrams (P-M Charts) &amp; Biaxial Bresler
          </h2>
        </div>

        {/* FIGURE 2: Interaction Diagram Concept (Pu - Mu Chart) */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d8cebb] pb-3">
            <div>
              <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold">
                Figure 2 • Capacity Boundary
              </span>
              <h3 className="text-base font-bold text-[#3a2a1a]">
                Interaction Diagram Concept (<InlineMath math="P_u - M_u" /> Chart) &amp; Failure Zones
              </h3>
            </div>
            <button
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/image_8b3fb5cb.png',
                  title: 'Figure 2: Interaction Diagram Concept (Pu - Mu Chart)',
                  caption: 'Complete P-M interaction failure envelope showing Compression Controlled Zone, Balanced Failure Point, Tension Controlled Zone, Pure Compression, and Pure Bending boundary.',
                  notes: [
                    'Vertical Axis: Non-dimensional axial force Pu / (fck · b · D)',
                    'Horizontal Axis: Non-dimensional moment Mu / (fck · b · D²)',
                    'Compression Controlled Zone: Concrete crushing governs failure when Pu > P_bal',
                    'Balanced Point: Concrete crushes (ε_c = 0.0035) exactly as steel reaches yield strain',
                    'Tension Controlled Zone: Steel yielding governs failure when Pu < P_bal'
                  ]
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3a2a1a] text-white hover:bg-black rounded-lg text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Inspect High-Res Figure</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Visual Preview */}
            <div className="lg:col-span-5 bg-white p-3 rounded-xl border border-[#cdc0aa] shadow-sm flex flex-col items-center">
              <div 
                className="relative group cursor-pointer overflow-hidden rounded-lg w-full max-w-[340px]"
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/image_8b3fb5cb.png',
                    title: 'Figure 2: Interaction Diagram Concept (Pu - Mu Chart)',
                    caption: 'Complete P-M interaction failure envelope showing Compression Controlled Zone, Balanced Failure Point, Tension Controlled Zone, Pure Compression, and Pure Bending boundary.',
                    notes: [
                      'Vertical Axis: Non-dimensional axial force Pu / (fck · b · D)',
                      'Horizontal Axis: Non-dimensional moment Mu / (fck · b · D²)',
                      'Compression Controlled Zone: Concrete crushing governs failure when Pu > P_bal',
                      'Balanced Point: Concrete crushes (ε_c = 0.0035) exactly as steel reaches yield strain',
                      'Tension Controlled Zone: Steel yielding governs failure when Pu < P_bal'
                    ]
                  })
                }
              >
                <img
                  src="/assets/aistudio/image_8b3fb5cb.png"
                  alt="Interaction Diagram Concept (Pu - Mu Chart)"
                  className="w-full h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5">
                  <Maximize2 className="w-4 h-4" /> Click to Expand
                </div>
              </div>
              <p className="text-[10px] text-[#7a5a3a] text-center mt-2 italic">
                Figure 2: P-M Capacity Envelope (IS 456 &amp; SP:16 Charts)
              </p>
            </div>

            {/* Technical Explanation */}
            <div className="lg:col-span-7 space-y-3 text-xs leading-relaxed text-[#5a4030]">
              <div className="p-3 bg-emerald-50/60 border border-emerald-200/80 rounded-xl space-y-1">
                <span className="font-bold text-emerald-950 block text-[11px] uppercase">
                  1. Compression Controlled Zone (<InlineMath math="P_u > P_b" />)
                </span>
                <p className="text-[11px] text-emerald-900 leading-snug">
                  Failure is initiated by brittle concrete crushing when compressive strain reaches <InlineMath math="\varepsilon_{cu} = 0.0035" />. 
                  Reinforcing steel stresses are below yield (<InlineMath math="f_s < f_y" />). Columns exhibit minimal warning before failure.
                </p>
              </div>

              <div className="p-3 bg-red-50/60 border border-red-200/80 rounded-xl space-y-1">
                <span className="font-bold text-red-950 block text-[11px] uppercase flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                  2. Balanced Failure Point (<InlineMath math="P_b, M_b" />)
                </span>
                <p className="text-[11px] text-red-900 leading-snug">
                  Occurs when extreme concrete compressive fiber reaches <InlineMath math="\varepsilon_{cu} = 0.0035" /> simultaneously as the 
                  extreme tensile steel layer attains its design yield strain:
                </p>
                <div className="bg-white/80 p-1.5 rounded font-mono text-[10px] text-center text-red-950">
                  <InlineMath math="\varepsilon_{st} = \frac{0.87 f_y}{E_s} + 0.002" />
                </div>
                <p className="text-[10px] text-red-800 italic">
                  This point delivers the absolute maximum flexural moment capacity that the column can withstand.
                </p>
              </div>

              <div className="p-3 bg-rose-50/60 border border-rose-200/80 rounded-xl space-y-1">
                <span className="font-bold text-rose-950 block text-[11px] uppercase">
                  3. Tension Controlled Zone (<InlineMath math="P_u < P_b" />)
                </span>
                <p className="text-[11px] text-rose-900 leading-snug">
                  Failure is triggered by widespread ductile steel yielding (<InlineMath math="\varepsilon_s > \varepsilon_y" />) followed 
                  by large crack openings and eventual concrete crushing. Exhibits extensive warning.
                </p>
              </div>

              <div className="p-2.5 bg-white border border-[#cdc0aa] rounded-lg text-[11px] space-y-1">
                <span className="font-bold text-[#3a2a1a] block">Safe vs. Unsafe Region:</span>
                <p>
                  Any design load combination <InlineMath math="(P_u, M_u)" /> falling <strong>inside</strong> the envelope is safe. 
                  Any point lying <strong>outside</strong> the boundary implies catastrophic collapse!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 6.B Biaxial Bending - Bresler Formulation */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Biaxial Bending Design (IS 456 Clause 39.6 &amp; Bresler's Formulation)
          </h3>
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            When a column is subjected to simultaneous bending moments along both principal orthogonal axes (<InlineMath math="M_{ux}" /> and <InlineMath math="M_{uy}" />), 
            safety is checked using the non-dimensional <strong>Bresler interaction equation</strong>:
          </p>

          {/* Master Bresler Formula Box */}
          <div className="bg-[#3a2a1a] text-[#f5f0e8] rounded-xl p-5 text-center shadow-md space-y-2">
            <span className="text-[10px] font-mono text-amber-300 uppercase tracking-widest block">
              IS 456 Clause 39.6 Interaction Formulation
            </span>
            <div className="py-1 text-base sm:text-lg">
              <BlockMath math="\left(\frac{M_{ux}}{M_{ux1}}\right)^{\alpha_n} + \left(\frac{M_{uy}}{M_{uy1}}\right)^{\alpha_n} \le 1.0" />
            </div>
            <p className="text-xs text-amber-200/90 font-serif italic">
              where M_ux and M_uy are factored design moments, and M_ux1 and M_uy1 are uniaxial moment capacities under axial load P_u
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-[11px] block border-b pb-1">
                Pure Axial Squash Load (<InlineMath math="P_{uz}" />)
              </span>
              <p className="text-[#5a4030] leading-relaxed">
                The ultimate pure axial squash capacity at zero eccentricity (<InlineMath math="e = 0" />) without the 10% reduction:
              </p>
              <div className="bg-stone-50 p-2.5 rounded border border-stone-200 text-center font-mono">
                <BlockMath math="P_{uz} = 0.45 \, f_{ck} \, A_c + 0.75 \, f_y \, A_{sc}" />
              </div>
              <p className="text-[11px] text-[#7a5a3a]">
                Used as the normalizing denominator to determine the axial load stress ratio <InlineMath math="P_u / P_{uz}" />.
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-[11px] block border-b pb-1">
                Exponent <InlineMath math="\alpha_n" /> Piecewise Variation
              </span>
              <p className="text-[#5a4030] leading-relaxed">
                The interaction exponent <InlineMath math="\alpha_n" /> accounts for the non-linear 3D interaction surface:
              </p>
              <div className="bg-amber-50 p-2.5 rounded border border-amber-200 font-mono text-[11px]">
                <BlockMath math="\alpha_n = \begin{cases} 1.0 & \text{for } \frac{P_u}{P_{uz}} \le 0.20 \\[4pt] 0.667 + 1.667 \left(\frac{P_u}{P_{uz}}\right) & \text{for } 0.20 < \frac{P_u}{P_{uz}} < 0.80 \\[4pt] 2.0 & \text{for } \frac{P_u}{P_{uz}} \ge 0.80 \end{cases}" />
              </div>
              <div className="grid grid-cols-4 gap-1 text-center font-mono text-[10px] text-[#5a4030] pt-1">
                <div className="p-1 bg-stone-50 rounded border">Pu/Puz: 0.2 → 1.0</div>
                <div className="p-1 bg-stone-50 rounded border">0.4 → 1.33</div>
                <div className="p-1 bg-stone-50 rounded border">0.6 → 1.67</div>
                <div className="p-1 bg-stone-50 rounded border">0.8+ → 2.0</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. SLENDER / LONG COLUMNS & SINGLE/DOUBLE CURVATURE (IS 456 CL. 39.7) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            7
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Slender / Long Columns (<InlineMath math="\lambda \ge 12" />) &amp; Curvature Denotation
          </h2>
        </div>

        {/* FIGURE 1: Single and Double Curvature Denotation */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d8cebb] pb-3">
            <div>
              <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold">
                Figure 1 • Curvature Physics
              </span>
              <h3 className="text-base font-bold text-[#3a2a1a]">
                Single &amp; Double Curvature Denotation (IS 456 Clause 39.7.1)
              </h3>
            </div>
            <button
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/image_446896ac.png',
                  title: 'Figure 1: Single and Double Curvature Denotation',
                  caption: 'Comparison of Single Curvature (bends in one direction, one point of inflection) versus Double Curvature (bends in opposite directions, two points of inflection) with bending moment conventions.',
                  notes: [
                    'Single Curvature: End moments rotate in opposite senses, bending the member into a C-shape with peak moment near the center.',
                    'Double Curvature: End moments rotate in the same sense, bending the member into an S-shape with point of contraflexure inside the clear height.',
                    'Equivalent Initial Moment: Mi = 0.6 M2 + 0.4 M1 (single curvature) or Mi = 0.6 M2 - 0.4 M1 (double curvature), subject to Mi ≥ 0.4 M2.',
                    'Denotation: (+) Sagging (concave up), (-) Hogging (concave down).'
                  ]
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3a2a1a] text-white hover:bg-black rounded-lg text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Inspect High-Res Figure</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Visual Preview */}
            <div className="lg:col-span-5 bg-white p-3 rounded-xl border border-[#cdc0aa] shadow-sm flex flex-col items-center">
              <div 
                className="relative group cursor-pointer overflow-hidden rounded-lg w-full max-w-[340px]"
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/image_446896ac.png',
                    title: 'Figure 1: Single and Double Curvature Denotation',
                    caption: 'Comparison of Single Curvature (bends in one direction, one point of inflection) versus Double Curvature (bends in opposite directions, two points of inflection) with bending moment conventions.',
                    notes: [
                      'Single Curvature: End moments rotate in opposite senses, bending the member into a C-shape with peak moment near the center.',
                      'Double Curvature: End moments rotate in the same sense, bending the member into an S-shape with point of contraflexure inside the clear height.',
                      'Equivalent Initial Moment: Mi = 0.6 M2 + 0.4 M1 (single curvature) or Mi = 0.6 M2 - 0.4 M1 (double curvature), subject to Mi ≥ 0.4 M2.',
                      'Denotation: (+) Sagging (concave up), (-) Hogging (concave down).'
                    ]
                  })
                }
              >
                <img
                  src="/assets/aistudio/image_446896ac.png"
                  alt="Single and Double Curvature Denotation"
                  className="w-full h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5">
                  <Maximize2 className="w-4 h-4" /> Click to Expand
                </div>
              </div>
              <p className="text-[10px] text-[#7a5a3a] text-center mt-2 italic">
                Figure 1: Single Curvature vs. Double Curvature Mechanics
              </p>
            </div>

            {/* Explanations & Formulations */}
            <div className="lg:col-span-7 space-y-3.5 text-xs text-[#5a4030]">
              <div className="p-3 bg-blue-50/60 border border-blue-200/80 rounded-xl space-y-1.5">
                <span className="font-bold text-blue-950 uppercase text-[11px] block">
                  1. Single Curvature (C-Shape Deflection)
                </span>
                <p className="leading-relaxed">
                  Column bends in one direction without any internal inflection point. The terminal moments produce tension on the 
                  same side along the full member span.
                </p>
                <div className="bg-white/90 p-2 rounded text-center border border-blue-200 font-mono text-[11px]">
                  <InlineMath math="M_i = 0.6 \, M_2 + 0.4 \, M_1 \ge 0.4 \, M_2" />
                </div>
              </div>

              <div className="p-3 bg-purple-50/60 border border-purple-200/80 rounded-xl space-y-1.5">
                <span className="font-bold text-purple-950 uppercase text-[11px] block">
                  2. Double Curvature (S-Shape Deflection)
                </span>
                <p className="leading-relaxed">
                  Column bends in opposite directions with an inflection point (contraflexure) along the height. The terminal moments 
                  counteract each other, drastically reducing mid-height second-order deflection:
                </p>
                <div className="bg-white/90 p-2 rounded text-center border border-purple-200 font-mono text-[11px]">
                  <InlineMath math="M_i = 0.6 \, M_2 - 0.4 \, M_1 \ge 0.4 \, M_2" />
                </div>
                <p className="text-[10px] text-purple-900 italic">
                  Note: <InlineMath math="M_2" /> is always the numerically larger end moment (<InlineMath math="|M_2| \ge |M_1|" />).
                </p>
              </div>

              {/* Second-Order Additional Moment Equations */}
              <div className="p-3.5 bg-white border border-[#cdc0aa] rounded-xl space-y-2">
                <span className="font-bold text-[#3a2a1a] block text-[11px] uppercase border-b pb-1">
                  Second-Order Additional Moments (<InlineMath math="M_{ax}, M_{ay}" />)
                </span>
                <p className="leading-relaxed">
                  Due to lateral buckling deflection (<InlineMath math="e_{\text{add}}" />), long columns experience magnified moments:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-center font-mono text-[11px] my-1">
                  <div className="bg-amber-50 p-2 rounded border border-amber-200">
                    <BlockMath math="M_{ax} = \frac{P_u D}{2000} \left(\frac{L_{ex}}{D}\right)^2 \cdot k" />
                  </div>
                  <div className="bg-amber-50 p-2 rounded border border-amber-200">
                    <BlockMath math="M_{ay} = \frac{P_u b}{2000} \left(\frac{L_{ey}}{b}\right)^2 \cdot k" />
                  </div>
                </div>
                <div className="p-2 bg-stone-50 rounded border border-stone-200 text-[11px] text-[#5a4030]">
                  <strong>Axial Reduction Factor (<InlineMath math="k" />):</strong>
                  <div className="text-center font-mono my-0.5">
                    <InlineMath math="k = \frac{P_{uz} - P_u}{P_{uz} - P_b} \le 1.0" />
                  </div>
                  <span className="text-[10px] text-[#7a5a3a] italic block text-center">
                    where <InlineMath math="P_b" /> = axial load at balanced failure condition
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 7.B Braced vs Unbraced Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-4 shadow-xs space-y-2">
            <span className="font-bold text-amber-950 uppercase text-xs block border-b border-[#d8cebb] pb-1">
              Braced Columns Design Moment (No Side Sway)
            </span>
            <p className="text-[#5a4030] leading-relaxed">
              Lateral stability provided by robust shear walls or perimeter bracing. Side sway is negligible:
            </p>
            <div className="bg-amber-50 p-2.5 rounded border border-amber-200 text-center font-mono">
              <BlockMath math="M_d = \max\left(M_2, \, M_i + M_a, \, P_u \cdot e_{\min}\right)" />
            </div>
          </div>

          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-4 shadow-xs space-y-2">
            <span className="font-bold text-amber-950 uppercase text-xs block border-b border-[#d8cebb] pb-1">
              Unbraced Columns Design Moment (With Side Sway)
            </span>
            <p className="text-[#5a4030] leading-relaxed">
              Column frames carry entire lateral drift without shear walls. Sway adds directly to terminal moments:
            </p>
            <div className="bg-amber-50 p-2.5 rounded border border-amber-200 text-center font-mono">
              <BlockMath math="M_d = \max\left(M_2 + M_a, \, P_u \cdot e_{\min}\right)" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. MASTER DESIGN TREE FLOWCHART (IS 456 COMPREHENSIVE DECISION ALGORITHM) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            8
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-amber-700" />
            Master Column Design Tree &amp; Flowchart (Complete Decision Algorithm)
          </h2>
        </div>

        {/* FIGURE 3: Column Design Tree — Revision 3 */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Figure 3 • Master Flowchart (Revision 3)
                </span>
                <span className="text-xs text-stone-400">IS 456:2000 Complete Algorithmic Flow</span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                Column Design Tree — Revision 3
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Detailing note is a standalone reference, not connected to the flow (IS 456 Cl 26.5.3.2 — Page 49)
              </p>
            </div>
            
            <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
              {/* Standalone HTML link */}
              <a
                href="/assets/aistudio/colum_design_843707e7.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-amber-300 rounded-lg text-xs font-mono font-semibold transition-all border border-stone-700"
                title="Open standalone vector flowchart page"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>HTML Viewer</span>
              </a>

              <button
                onClick={() =>
                  setActiveModalImage({
                    src: '/assets/aistudio/colum_design_843707e7.svg',
                    title: 'Figure 3: Column Design Tree — Revision 3 (Master Flowchart)',
                    caption: 'Complete engineering decision tree revised per IS 456:2000. Features slenderness ratio branching, minimum eccentricity criteria, axial vs uniaxial vs biaxial paths with SP:16 chart calculations, slender additional moments with reduction factor k, braced single/double curvature vs unbraced sway formulations, and detailing provisions.',
                    notes: [
                      'Root: Leff = K · l | Slenderness Ratio SR = Leff / Least Lateral Dimension',
                      'Short Column Path (SR < 12): Check e_per = 0.05 D against max(e_min, e_actual) where e_min = l/500 + D/30 and e_actual = M / P',
                      'Axial Design: If e_per > max(e_min, e_actual) → Pu = 0.4 fck Ac + 0.67 fy Asc',
                      'Moment Design: If e_per < max(e_min, e_actual) → Md = P · e_min (if e_min > e_actual) or given M',
                      'Uniaxial Path (1 direction): Assume steel % → SP:16 Interaction Chart [Pu/(fck·b·D), Mu/(fck·b·D²)]',
                      'Biaxial Path (both directions): Assume steel % → SP:16 charts for Mux1, Muy1 → find αn → Bresler check (Mux/Mux1)^αn + (Muy/Muy1)^αn ≤ 1.0',
                      'Slender Column Path (SR ≥ 12): Additional moments Max = (Pu·D/2000)(Lex/D)² and May; apply reduction factor k = (Puz - Pu)/(Puz - Pb)',
                      'Braced Columns: Single curvature M = 0.6 M2 + 0.4 M1 ≥ M2; Double curvature M = 0.6 M2 - 0.4 M1 ≥ M2; Md = (Max)f + max(P·emin, M)',
                      'Unbraced Columns: Sway moments directly used → Md = (Max)f + max(given, P·emin)',
                      'Slender Design Momenta feed directly into Biaxial Bresler verification!',
                      'Standalone Detailing Reference: IS 456:2000 Clause 26.5.3.2 Page 49'
                    ]
                  })
                }
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs transition-all shadow-md cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Full-Screen Lightbox</span>
              </button>
            </div>
          </div>

          {/* Color-Coded Legend from Revision 3 */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 py-2 px-3 bg-stone-900/80 rounded-xl border border-stone-800 text-xs text-stone-300">
            <span className="flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#3a5da8] inline-block shrink-0"></span>
              Slenderness path (SR &lt; 12)
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#8a6a24] inline-block shrink-0"></span>
              Additional-moment path (SR &ge; 12)
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#5c4a9c] inline-block shrink-0"></span>
              Decision point
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#3f7a3f] inline-block shrink-0"></span>
              Design outcome
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#454c5c] inline-block shrink-0"></span>
              Formula / calculation
            </span>
          </div>

          {/* Interactive Flowchart Path Selector & View Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-stone-400 font-mono text-[11px] uppercase mr-1">Highlight Branch:</span>
              {[
                { id: 'all', label: 'Complete Tree' },
                { id: 'short-axial', label: '1. Short Column (Pure Axial)' },
                { id: 'short-eccentric', label: '2. Short Column (Uniaxial / Biaxial)' },
                { id: 'slender-braced', label: '3. Slender Column (Braced)' },
                { id: 'slender-unbraced', label: '4. Slender Column (Unbraced)' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setSelectedFlowPath(btn.id as any)}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                    selectedFlowPath === btn.id
                      ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                      : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Display Mode Toggle */}
            <div className="flex items-center gap-1 bg-stone-900 p-1 rounded-lg border border-stone-800 self-start sm:self-auto shrink-0">
              <button
                onClick={() => setFlowchartViewMode('scroll')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                  flowchartViewMode === 'scroll'
                    ? 'bg-amber-600 text-stone-950 font-bold'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="Pan horizontally to read formulas at 100% native resolution"
              >
                100% Pan Mode
              </button>
              <button
                onClick={() => setFlowchartViewMode('fit')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                  flowchartViewMode === 'fit'
                    ? 'bg-amber-600 text-stone-950 font-bold'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="Scale entire flowchart to fit viewport"
              >
                Fit Width
              </button>
            </div>
          </div>

          {/* Master Flowchart Blueprint Vector Presentation */}
          <div className="bg-[#0f1115] p-2 sm:p-4 rounded-xl border border-stone-800 flex flex-col items-center">
            <div 
              className={`relative group cursor-pointer rounded-lg w-full ${
                flowchartViewMode === 'scroll'
                  ? 'overflow-x-auto overflow-y-auto max-h-[720px] custom-scrollbar'
                  : 'overflow-hidden'
              }`}
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/colum_design_843707e7.svg',
                  title: 'Figure 3: Column Design Tree — Revision 3 (Master Flowchart)',
                  caption: 'Complete engineering decision tree revised per IS 456:2000. Features slenderness ratio branching, minimum eccentricity criteria, axial vs uniaxial vs biaxial paths with SP:16 chart calculations, slender additional moments with reduction factor k, braced single/double curvature vs unbraced sway formulations, and detailing provisions.',
                  notes: [
                    'Root: Leff = K · l | Slenderness Ratio SR = Leff / Least Lateral Dimension',
                    'Short Column Path (SR < 12): Check e_per = 0.05 D against max(e_min, e_actual) where e_min = l/500 + D/30 and e_actual = M / P',
                    'Axial Design: If e_per > max(e_min, e_actual) → Pu = 0.4 fck Ac + 0.67 fy Asc',
                    'Moment Design: If e_per < max(e_min, e_actual) → Md = P · e_min (if e_min > e_actual) or given M',
                    'Uniaxial Path (1 direction): Assume steel % → SP:16 Interaction Chart [Pu/(fck·b·D), Mu/(fck·b·D²)]',
                    'Biaxial Path (both directions): Assume steel % → SP:16 charts for Mux1, Muy1 → find αn → Bresler check (Mux/Mux1)^αn + (Muy/Muy1)^αn ≤ 1.0',
                    'Slender Column Path (SR ≥ 12): Additional moments Max = (Pu·D/2000)(Lex/D)² and May; apply reduction factor k = (Puz - Pu)/(Puz - Pb)',
                    'Braced Columns: Single curvature M = 0.6 M2 + 0.4 M1 ≥ M2; Double curvature M = 0.6 M2 - 0.4 M1 ≥ M2; Md = (Max)f + max(P·emin, M)',
                    'Unbraced Columns: Sway moments directly used → Md = (Max)f + max(given, P·emin)',
                    'Slender Design Momenta feed directly into Biaxial Bresler verification!',
                    'Standalone Detailing Reference: IS 456:2000 Clause 26.5.3.2 Page 49'
                  ]
                })
              }
            >
              <img
                src="/assets/aistudio/colum_design_843707e7.svg"
                alt="Column Design Tree — Revision 3"
                className={`transition-transform duration-300 ${
                  flowchartViewMode === 'scroll'
                    ? 'min-w-[1300px] w-full h-auto'
                    : 'w-full h-auto object-contain group-hover:scale-[1.01]'
                }`}
              />
              {flowchartViewMode === 'fit' && (
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-sm font-bold gap-2">
                  <Maximize2 className="w-5 h-5" /> Click for Ultra-High Resolution Diagram Lightbox
                </div>
              )}
            </div>
            <div className="flex items-center justify-between w-full text-xs text-stone-400 mt-3 px-1">
              <span className="italic">
                Figure 3: IS 456:2000 Column Design Tree — Revision 3 (Vector SVG)
              </span>
              <span className="font-mono text-[11px] text-amber-400/90">
                {flowchartViewMode === 'scroll' ? 'Scroll horizontally/vertically to pan • Click to open in Lightbox' : 'Click image to inspect in full-screen'}
              </span>
            </div>
          </div>

          {/* Step-by-Step Flowchart Guide Cards matching selected filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs pt-2">
            <div className={`p-3.5 rounded-xl border transition-all ${
              selectedFlowPath === 'all' || selectedFlowPath === 'short-axial'
                ? 'bg-blue-950/40 border-blue-600/80 text-blue-100'
                : 'bg-stone-900/40 border-stone-800 text-stone-400 opacity-60'
            }`}>
              <span className="font-bold uppercase tracking-wider block text-[10px] text-blue-400 mb-1">
                Step 1: Slenderness Check (SR &lt; 12)
              </span>
              <p className="text-[11px] leading-relaxed">
                Compute <InlineMath math="L_{\text{eff}} = K \cdot l" /> and slenderness <InlineMath math="\text{SR} = L_{\text{eff}} / D" />.
                Evaluate <InlineMath math="e_{\text{per}} = 0.05 D" />, <InlineMath math="e_{\min} = l/500 + D/30" />, and <InlineMath math="e_{\text{act}} = M/P" />.
              </p>
            </div>

            <div className={`p-3.5 rounded-xl border transition-all ${
              selectedFlowPath === 'all' || selectedFlowPath === 'short-axial'
                ? 'bg-emerald-950/40 border-emerald-600/80 text-emerald-100'
                : 'bg-stone-900/40 border-stone-800 text-stone-400 opacity-60'
            }`}>
              <span className="font-bold uppercase tracking-wider block text-[10px] text-emerald-400 mb-1">
                Step 2: Pure Axial Column Design
              </span>
              <p className="text-[11px] leading-relaxed">
                If <InlineMath math="e_{\text{per}} > \max(e_{\min}, e_{\text{act}})" />: design for pure axial load using
                <InlineMath math="P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}" /> to compute longitudinal steel requirement.
              </p>
            </div>

            <div className={`p-3.5 rounded-xl border transition-all ${
              selectedFlowPath === 'all' || selectedFlowPath === 'short-eccentric'
                ? 'bg-purple-950/40 border-purple-600/80 text-purple-100'
                : 'bg-stone-900/40 border-stone-800 text-stone-400 opacity-60'
            }`}>
              <span className="font-bold uppercase tracking-wider block text-[10px] text-purple-400 mb-1">
                Step 3: Uniaxial / Biaxial Design
              </span>
              <p className="text-[11px] leading-relaxed">
                If <InlineMath math="e_{\text{per}} < \max(e_{\min}, e_{\text{act}})" />: determine design moment <InlineMath math="M_d = \max(P \cdot e_{\min}, M)" />.
                In 1 axis: SP:16 chart. In both axes: SP:16 for <InlineMath math="M_{ux1}, M_{uy1}" /> and Bresler <InlineMath math="(M_{ux}/M_{ux1})^{\alpha_n} + (M_{uy}/M_{uy1})^{\alpha_n} \le 1.0" />.
              </p>
            </div>

            <div className={`p-3.5 rounded-xl border transition-all ${
              selectedFlowPath === 'all' || selectedFlowPath === 'slender-braced' || selectedFlowPath === 'slender-unbraced'
                ? 'bg-amber-950/40 border-amber-600/80 text-amber-100'
                : 'bg-stone-900/40 border-stone-800 text-stone-400 opacity-60'
            }`}>
              <span className="font-bold uppercase tracking-wider block text-[10px] text-amber-400 mb-1">
                Step 4: Slender Additional Moments
              </span>
              <p className="text-[11px] leading-relaxed">
                If <InlineMath math="\text{SR} \ge 12" />: Compute <InlineMath math="M_{ax} = \frac{P_u D}{2000}(L_{ex}/D)^2" />, reduction factor <InlineMath math="k = \frac{P_{uz}-P_u}{P_{uz}-P_b}" />.
                Braced: <InlineMath math="M_d = (M_{ax})_f + \max(P \cdot e_{\min}, 0.6M_2 \pm 0.4M_1)" />. Unbraced: <InlineMath math="M_d = (M_{ax})_f + \max(M_{\text{given}}, P \cdot e_{\min})" />. Feeds into Biaxial check!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. TRANSVERSE REINFORCEMENT DETAILING (IS 456 CL. 26.5.3.2) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            9
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Transverse Reinforcement (Lateral Ties) Detailing Rules (IS 456 Clause 26.5.3.2)
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-[#d8cebb] pb-1">
                1. Diameter of Lateral Ties (<InlineMath math="\phi_{\text{tie}}" />)
              </span>
              <p className="text-[#5a4030] leading-relaxed">
                The diameter of transverse lateral ties or helical spirals must not be less than:
              </p>
              <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 text-center font-mono text-[11px]">
                <BlockMath math="\phi_{\text{tie}} \ge \max\left(\frac{\phi_{\text{long},\max}}{4}, \, 6\text{ mm}\right)" />
              </div>
              <p className="text-[11px] text-[#7a5a3a]">
                Example: If largest longitudinal bar is 25 mm, tie diameter <InlineMath math="\ge 25/4 = 6.25\text{ mm} \implies" /> provide <strong>8 mm ties</strong>.
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] space-y-2">
              <span className="font-bold text-[#3a2a1a] uppercase text-xs block border-b border-[#d8cebb] pb-1">
                2. Pitch (Spacing) of Lateral Ties (<InlineMath math="s_{\text{tie}}" />)
              </span>
              <p className="text-[#5a4030] leading-relaxed">
                The pitch (center-to-center longitudinal spacing) of lateral ties must not exceed the minimum of:
              </p>
              <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 text-center font-mono text-[11px]">
                <BlockMath math="s_{\text{tie}} \le \min\left(D_{\text{least}}, \, 16 \, \phi_{\text{long},\min}, \, 300\text{ mm}\right)" />
              </div>
              <p className="text-[11px] text-[#7a5a3a]">
                where <InlineMath math="D_{\text{least}}" /> = least lateral dimension of column, <InlineMath math="\phi_{\text{long},\min}" /> = smallest diameter of main bar.
              </p>
            </div>
          </div>

          {/* Tie Configurations Visual Schematics */}
          <div className="bg-white p-4 rounded-xl border border-[#cdc0aa] space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
              Standard Tie Configurations &amp; Cross-Tie Restraints (IS 456 Page 49)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2 text-center text-[10px]">
              {/* 4-Bar */}
              <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8dfc9] flex flex-col items-center justify-between">
                <svg viewBox="0 0 80 80" className="w-14 h-14 my-1">
                  <rect x="10" y="10" width="60" height="60" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" rx="4" />
                  <rect x="18" y="18" width="44" height="44" fill="none" stroke="#28a050" strokeWidth="1.2" rx="3" />
                  {[20, 60].map((x) =>
                    [20, 60].map((y) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.5" />
                    ))
                  )}
                </svg>
                <span className="font-bold text-[#3a2a1a]">Standard 4-Bar</span>
                <span className="text-[8px] text-[#7a5a3a]">Corner ties only</span>
              </div>

              {/* 6-Bar Linked */}
              <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8dfc9] flex flex-col items-center justify-between">
                <svg viewBox="0 0 80 80" className="w-14 h-14 my-1">
                  <rect x="10" y="15" width="60" height="50" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" rx="4" />
                  <rect x="18" y="21" width="44" height="38" fill="none" stroke="#28a050" strokeWidth="1.2" rx="3" />
                  <line x1="40" y1="21" x2="40" y2="59" stroke="#28a050" strokeWidth="1" strokeDasharray="2,1" />
                  {[20, 40, 60].map((x) =>
                    [22, 58].map((y) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.5" />
                    ))
                  )}
                </svg>
                <span className="font-bold text-[#3a2a1a]">6-Bar with Cross-Tie</span>
                <span className="text-[8px] text-[#7a5a3a]">Intermediate rebar tied</span>
              </div>

              {/* 8-Bar Outer + Inner */}
              <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8dfc9] flex flex-col items-center justify-between">
                <svg viewBox="0 0 80 80" className="w-14 h-14 my-1">
                  <rect x="10" y="10" width="60" height="60" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" rx="4" />
                  <rect x="18" y="18" width="44" height="44" fill="none" stroke="#28a050" strokeWidth="1.2" rx="3" />
                  <rect x="25" y="25" width="30" height="30" fill="none" stroke="#2870c8" strokeWidth="1" rx="2" />
                  {[20, 40, 60].map((x) =>
                    [20, 60].map((y) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="2.8" fill="#cc2828" />
                    ))
                  )}
                  <circle cx="20" cy="40" r="2.8" fill="#cc2828" />
                  <circle cx="60" cy="40" r="2.8" fill="#cc2828" />
                </svg>
                <span className="font-bold text-[#3a2a1a]">8-Bar Double Tie</span>
                <span className="text-[8px] text-[#7a5a3a]">Outer + Inner loop</span>
              </div>

              {/* Diamond Tie */}
              <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8dfc9] flex flex-col items-center justify-between">
                <svg viewBox="0 0 80 80" className="w-14 h-14 my-1">
                  <rect x="10" y="10" width="60" height="60" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" rx="4" />
                  <rect x="18" y="18" width="44" height="44" fill="none" stroke="#28a050" strokeWidth="1" rx="3" />
                  <path d="M 40,18 L 62,40 L 40,62 L 18,40 Z" fill="none" stroke="#d97706" strokeWidth="1.2" />
                  {[20, 40, 60].map((x) =>
                    [20, 60].map((y) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="2.8" fill="#cc2828" />
                    ))
                  )}
                  <circle cx="20" cy="40" r="2.8" fill="#cc2828" />
                  <circle cx="60" cy="40" r="2.8" fill="#cc2828" />
                </svg>
                <span className="font-bold text-[#3a2a1a]">Diamond Tie Link</span>
                <span className="text-[8px] text-[#7a5a3a]">135° restraining hook</span>
              </div>

              {/* Circular Tied */}
              <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8dfc9] flex flex-col items-center justify-between">
                <svg viewBox="0 0 80 80" className="w-14 h-14 my-1">
                  <circle cx="40" cy="40" r="30" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
                  <circle cx="40" cy="40" r="23" fill="none" stroke="#28a050" strokeWidth="1.2" />
                  {[0, 60, 120, 180, 240, 300].map((ang) => (
                    <circle
                      key={ang}
                      cx={40 + 23 * Math.cos((ang * Math.PI) / 180)}
                      cy={40 + 23 * Math.sin((ang * Math.PI) / 180)}
                      r="2.8"
                      fill="#cc2828"
                    />
                  ))}
                </svg>
                <span className="font-bold text-[#3a2a1a]">Circular Tied</span>
                <span className="text-[8px] text-[#7a5a3a]">Min 6 bars</span>
              </div>

              {/* Helical Spiral */}
              <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8dfc9] flex flex-col items-center justify-between">
                <svg viewBox="0 0 80 80" className="w-14 h-14 my-1">
                  <circle cx="40" cy="40" r="30" fill="#f5f0e8" stroke="#3a2a1a" strokeWidth="1.5" />
                  <circle cx="40" cy="40" r="23" fill="none" stroke="#4338ca" strokeWidth="1.5" strokeDasharray="3,1" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
                    <circle
                      key={ang}
                      cx={40 + 23 * Math.cos((ang * Math.PI) / 180)}
                      cy={40 + 23 * Math.sin((ang * Math.PI) / 180)}
                      r="2.8"
                      fill="#cc2828"
                    />
                  ))}
                </svg>
                <span className="font-bold text-[#3a2a1a]">Helical Spiral</span>
                <span className="text-[8px] text-indigo-800 font-bold">Pitch 25-75 mm</span>
              </div>
            </div>
            <p className="text-[11px] text-[#7a5a3a] italic leading-tight pt-1">
              IS 456 Mandate: Every corner and alternate longitudinal bar must be provided lateral support by tie bends not exceeding 135°. 
              No bar shall be farther than 75 mm from a laterally supported bar.
            </p>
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
            className={`bg-[#1c1b18] text-[#f5f0e8] border border-amber-900/40 rounded-2xl w-full max-h-[94vh] overflow-y-auto custom-scrollbar flex flex-col shadow-2xl ${
              activeModalImage.src.endsWith('.svg') ? 'max-w-6xl' : 'max-w-4xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#1c1b18]/95 backdrop-blur-md z-10">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                  IS 456 Structural Engineering Schematic
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {activeModalImage.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {activeModalImage.src.includes('colum_design_843707e7') && (
                  <a
                    href="/assets/aistudio/colum_design_843707e7.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 px-2.5 bg-stone-800 hover:bg-stone-700 text-amber-300 rounded-lg text-xs font-mono font-medium flex items-center gap-1 border border-stone-700"
                    title="Open standalone HTML viewer in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open HTML</span>
                  </a>
                )}
                <button
                  onClick={() => setActiveModalImage(null)}
                  className="p-2 hover:bg-white/10 rounded-full text-stone-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close image modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-4 flex-1">
              <div className="bg-[#0f1115] p-2 sm:p-4 rounded-xl border border-white/5 flex items-center justify-center overflow-auto max-h-[68vh] custom-scrollbar">
                <img
                  src={activeModalImage.src}
                  alt={activeModalImage.title}
                  className={
                    activeModalImage.src.endsWith('.svg')
                      ? 'min-w-[1100px] w-full h-auto object-contain rounded'
                      : 'max-h-[60vh] w-auto object-contain rounded'
                  }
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

export default CompressionChapterSection;
