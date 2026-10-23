import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  ShieldCheck,
  Ruler,
  Layers,
  Anchor,
  Zap,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  Maximize2,
  FileSpreadsheet
} from 'lucide-react';

export const ReinforcementDetailingSection: React.FC = () => {
  return (
    <div className="space-y-10 text-[#3a2a1a]">
      {/* CHAPTER 4 HEADER */}
      <div className="border-b-2 border-[#b89a68] pb-4">
        <div className="flex items-center gap-3 text-amber-800 text-xs font-mono uppercase tracking-widest mb-1">
          <Bookmark className="w-4 h-4 text-amber-700" />
          <span>Structural Engineering Division • IS 456:2000 &amp; IS 13920:2016</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-[#2c1d11] tracking-tight flex items-center gap-3">
          <Zap className="w-7 h-7 text-amber-600" />
          Chapter 4: Reinforcement Detailing
        </h1>
        <p className="text-xs md:text-sm text-[#7a5a3a] mt-1 italic font-serif">
          Comprehensive Codal Rules, Clear Cover, Spacing Limits, Curtailment Equations, Anchorage Lengths, Ductile Detailing, and Bar Bending Schedule (BBS).
        </p>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: FUNDAMENTALS OF REINFORCEMENT DETAILING */}
      {/* ========================================================================= */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            1
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Fundamentals of Reinforcement Detailing (IS 456 Clause 26)
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-sm space-y-4">
          <p className="text-xs md:text-sm leading-relaxed text-[#5a4030]">
            <strong>Reinforcement Detailing</strong> serves as the indispensable link between mathematical structural analysis and physical site construction. It transforms theoretical stress diagrams and cross-sectional areas (<InlineMath math="A_{st}" />) into practical working construction drawings—specifying exact bar diameters, cutting lengths, bends, lap locations, clear spacing, covers, and fabrication schedules.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                1. Prevents Brittle Structural Failure
              </h3>
              <p className="text-xs text-[#6a4f32] leading-relaxed">
                Proper anchoring, lapping, and confinement guarantee ductile failure. Plain concrete is brittle, but well-detailed steel yields plastically prior to collapse, providing substantial warning deflections and energy dissipation.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-blue-600" />
                2. Minimizes Concrete Congestion
              </h3>
              <p className="text-xs text-[#6a4f32] leading-relaxed">
                Enforcing strict minimum bar spacing prevents rebar bunching, ensuring wet concrete flows freely without honeycombing, voids, or inadequate bonding around aggregate particles.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-600" />
                3. Ensures Serviceability Throughout Lifespan
              </h3>
              <p className="text-xs text-[#6a4f32] leading-relaxed">
                Controls surface crack widths (<InlineMath math="w_{\text{cr}} \le 0.3\text{ mm}" />) and structural deflections under working loads, preventing moisture ingress, carbonation, and excessive vibrations.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#e2d8c3] rounded-xl shadow-xs space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
                <Zap className="w-4 h-4 text-red-600" />
                4. Ductile Detailing for Seismic Loads (IS 13920)
              </h3>
              <p className="text-xs text-[#6a4f32] leading-relaxed">
                Mandates special confining reinforcement at plastic hinge zones, enabling framing members to undergo large inelastic cyclic reversals during earthquakes without losing load-bearing integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: REQUIREMENTS FOR GOOD DETAILING */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            2
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Requirements for Good Detailing
          </h2>
        </div>

        {/* 2.A: NOMINAL COVER */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#3a2a1a] flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-amber-700" />
              A. Nominal Cover (IS 456 Clause 26.4 &amp; Table 3)
            </h3>
            <span className="text-[10px] bg-amber-100 text-amber-900 font-mono px-2 py-0.5 rounded font-bold">
              Cl. 26.4.1 &amp; Table 16
            </span>
          </div>

          <p className="text-xs text-[#5a4030] leading-relaxed">
            <strong>Nominal Cover</strong> is the design depth of concrete protecting the outermost boundary of steel reinforcement (including stirrups, links, and ties) from the external concrete face.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-lg">
              <strong className="text-amber-900 block mb-1">1. Bond Integrity:</strong>
              Provides sufficient surrounding mass to transfer tensile and compressive forces between steel ribs and concrete matrix without radial splitting.
            </div>
            <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-lg">
              <strong className="text-amber-900 block mb-1">2. Corrosion Protection:</strong>
              Creates an alkaline barrier (<InlineMath math="\text{pH} \approx 12.5 - 13" />) protecting steel from carbonation, air, chlorides, and groundwater.
            </div>
            <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-lg">
              <strong className="text-amber-900 block mb-1">3. Fire Resistance:</strong>
              Insulates rebars against critical temperature rise (<InlineMath math="> 500^\circ\text{C}" />) that would cause yield strength loss during building fires.
            </div>
          </div>

          {/* Standard Exposure Table */}
          <div className="overflow-x-auto bg-white border border-[#cdc0aa] rounded-xl shadow-xs">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#4a3423] text-amber-50">
                  <th className="p-2.5 font-bold border-b border-[#cdc0aa]">Exposure Condition</th>
                  <th className="p-2.5 font-bold border-b border-[#cdc0aa]">Environmental Criteria (IS 456 Cl. 8.2.2.1)</th>
                  <th className="p-2.5 font-bold border-b border-[#cdc0aa] text-center">Min. Nominal Cover</th>
                  <th className="p-2.5 font-bold border-b border-[#cdc0aa] text-center">Min. Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6ded0] text-[#4a3423]">
                <tr className="hover:bg-amber-50/30">
                  <td className="p-2.5 font-bold text-amber-950">Mild</td>
                  <td className="p-2.5">Protected against weather or aggressive conditions (interior rooms)</td>
                  <td className="p-2.5 text-center font-mono font-bold text-emerald-700">20 mm</td>
                  <td className="p-2.5 text-center font-mono">M20</td>
                </tr>
                <tr className="hover:bg-amber-50/30 bg-amber-50/15">
                  <td className="p-2.5 font-bold text-amber-950">Moderate</td>
                  <td className="p-2.5">Sheltered from severe rain; buried in non-aggressive soil; permanently under water</td>
                  <td className="p-2.5 text-center font-mono font-bold text-emerald-700">30 mm</td>
                  <td className="p-2.5 text-center font-mono">M25</td>
                </tr>
                <tr className="hover:bg-amber-50/30">
                  <td className="p-2.5 font-bold text-amber-950">Severe</td>
                  <td className="p-2.5">Exposed to driving rain, alternate wetting/drying, coastal spray, severe condensation</td>
                  <td className="p-2.5 text-center font-mono font-bold text-amber-700">45 mm</td>
                  <td className="p-2.5 text-center font-mono">M30</td>
                </tr>
                <tr className="hover:bg-amber-50/30 bg-amber-50/15">
                  <td className="p-2.5 font-bold text-amber-950">Very Severe</td>
                  <td className="p-2.5">Direct contact with sea water spray, corrosive fumes, freezing while wet</td>
                  <td className="p-2.5 text-center font-mono font-bold text-red-700">50 mm</td>
                  <td className="p-2.5 text-center font-mono">M35</td>
                </tr>
                <tr className="hover:bg-amber-50/30">
                  <td className="p-2.5 font-bold text-amber-950">Extreme</td>
                  <td className="p-2.5">Tidal zone, members in direct contact with aggressive chemicals or liquids</td>
                  <td className="p-2.5 text-center font-mono font-bold text-red-800">75 mm</td>
                  <td className="p-2.5 text-center font-mono">M40</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Member Specific Covers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-xs">
              <span className="text-[10px] uppercase font-bold text-amber-800 block">Slab</span>
              <span className="text-xl font-black text-[#3a2a1a]">15 - 20 mm</span>
              <span className="text-[9px] text-[#7a5a3a] block mt-0.5">15mm for <InlineMath math="\phi \le 12\text{ mm}" /> (Mild)</span>
            </div>
            <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-xs">
              <span className="text-[10px] uppercase font-bold text-amber-800 block">Beam</span>
              <span className="text-xl font-black text-[#3a2a1a]">25 mm</span>
              <span className="text-[9px] text-[#7a5a3a] block mt-0.5">To outermost stirrup face</span>
            </div>
            <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-xs">
              <span className="text-[10px] uppercase font-bold text-amber-800 block">Column</span>
              <span className="text-xl font-black text-[#3a2a1a]">40 mm</span>
              <span className="text-[9px] text-[#7a5a3a] block mt-0.5">25mm if <InlineMath math="b \le 200\text{ mm}" /> &amp; <InlineMath math="\phi \le 12\text{ mm}" /></span>
            </div>
            <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-xs">
              <span className="text-[10px] uppercase font-bold text-emerald-800 block">Footing / Foundation</span>
              <span className="text-xl font-black text-emerald-800">50 mm</span>
              <span className="text-[9px] text-[#7a5a3a] block mt-0.5">75mm when cast against soil</span>
            </div>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Golden Rule:</strong> In all circumstances, nominal cover must be greater than or equal to the diameter of the longitudinal bar (<InlineMath math="\text{Nominal Cover} \ge \phi" />), or for bundled bars, the equivalent diameter (<InlineMath math="\phi_n = \phi \sqrt{n}" />).
            </span>
          </div>

          {/* SVG Diagram: Nominal Cover Visualized */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-1/2 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 border-b border-[#e2d8c3] pb-1">
                Visual Definition: Nominal Cover vs. Effective Cover
              </h4>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                • <strong>Nominal Cover (<InlineMath math="c_{\text{nom}}" />):</strong> Measured from external concrete boundary to the <em>outer face</em> of the stirrup/tie.
              </p>
              <p className="text-xs text-[#5a4030] leading-relaxed">
                • <strong>Effective Cover (<InlineMath math="d' = D - d" />):</strong> Measured from extreme tension fiber to the <em>centroid</em> of longitudinal tensile steel:
              </p>
              <div className="bg-amber-50/60 p-2 rounded border border-amber-200/50 font-mono text-[11px] text-amber-950">
                <InlineMath math="d' = c_{\text{nom}} + \phi_{\text{stirrup}} + \frac{\phi_{\text{main}}}{2}" />
              </div>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
              <svg viewBox="0 0 280 180" className="w-full max-w-[280px] bg-[#fbf9f5] border border-[#d8cebb] rounded-lg">
                {/* Concrete Beam Boundary */}
                <rect x="30" y="20" width="220" height="140" fill="#e8e2d5" stroke="#7a5a3a" strokeWidth="2" rx="3" />
                <rect x="30" y="20" width="220" height="140" fill="url(#det-concrete-pat)" fillOpacity="0.4" />
                
                {/* Stirrup */}
                <rect x="55" y="45" width="170" height="90" fill="none" stroke="#dc2626" strokeWidth="3" rx="6" />
                
                {/* Longitudinal Rebars */}
                {/* Top Hanger Bars */}
                <circle cx="75" cy="65" r="7" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                <circle cx="205" cy="65" r="7" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                
                {/* Bottom Main Rebars */}
                <circle cx="75" cy="115" r="9" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                <circle cx="140" cy="115" r="9" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                <circle cx="205" cy="115" r="9" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                
                {/* Nominal Cover Dimension */}
                <line x1="30" y1="90" x2="55" y2="90" stroke="#059669" strokeWidth="2" />
                <line x1="30" y1="83" x2="30" y2="97" stroke="#059669" strokeWidth="1.5" />
                <line x1="55" y1="83" x2="55" y2="97" stroke="#059669" strokeWidth="1.5" />
                <text x="42" y="80" fontSize="9" textAnchor="middle" fill="#059669" fontWeight="bold">Nominal Cover</text>
                
                {/* Effective Cover Dimension */}
                <line x1="140" y1="160" x2="140" y2="115" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3,2" />
                <line x1="250" y1="115" x2="265" y2="115" stroke="#2563eb" strokeWidth="1" />
                <line x1="250" y1="160" x2="265" y2="160" stroke="#2563eb" strokeWidth="1" />
                <line x1="260" y1="115" x2="260" y2="160" stroke="#2563eb" strokeWidth="1.5" />
                <text x="268" y="140" fontSize="8" fill="#2563eb" fontWeight="bold">d' (Eff. Cover)</text>

                <defs>
                  <pattern id="det-concrete-pat" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                    <circle cx="3" cy="3" r="1" fill="#b8a892" />
                    <circle cx="9" cy="9" r="1.2" fill="#b8a892" />
                  </pattern>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* 2.B: SPACING RULES */}
        <div className="space-y-4 pt-4 border-t border-[#d8cebb]">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#3a2a1a] flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-amber-700" />
              B. Spacing Rules for Reinforcement (IS 456 Clause 26.3)
            </h3>
            <span className="text-[10px] bg-amber-100 text-amber-900 font-mono px-2 py-0.5 rounded font-bold">
              Cl. 26.3.1 &amp; 26.3.2
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-amber-700" />
                1. Horizontal Clear Spacing Between Parallel Bars
              </h4>
              <p className="text-xs text-[#5a4030]">
                The minimum clear horizontal distance between adjacent longitudinal bars must be the <strong>greatest</strong> of:
              </p>
              <ul className="text-xs space-y-1.5 list-disc list-inside text-[#4a3423] font-medium bg-amber-50/40 p-3 rounded-lg border border-amber-200/50">
                <li>Diameter of the larger bar: <InlineMath math="\phi_{\text{large}}" /></li>
                <li>Nominal maximum coarse aggregate size <InlineMath math="+ 5\text{ mm}" /> (typically <InlineMath math="20\text{ mm} + 5\text{ mm} = 25\text{ mm}" />)</li>
                <li>For bar bundles: equivalent bundle diameter <InlineMath math="\phi_n = \phi \sqrt{n}" /></li>
              </ul>
            </div>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-700" />
                2. Vertical Clear Spacing (Multi-Layer Steel)
              </h4>
              <p className="text-xs text-[#5a4030]">
                When main tensile steel is placed in two or more vertical layers, the minimum clear vertical space between layers must be the <strong>greatest</strong> of:
              </p>
              <ul className="text-xs space-y-1.5 list-disc list-inside text-[#4a3423] font-medium bg-blue-50/40 p-3 rounded-lg border border-blue-200/50">
                <li><InlineMath math="15\text{ mm}" /> absolute minimum spacer bar diameter</li>
                <li><InlineMath math="\frac{2}{3} \times \text{Nominal maximum size of coarse aggregate}" /></li>
                <li>Maximum diameter of the tensile bars: <InlineMath math="\phi_{\text{max}}" /></li>
              </ul>
            </div>
          </div>

          {/* Table 15 Crack Width Max Spacing */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-amber-950 uppercase flex items-center justify-between">
              <span>3. Maximum Spacing Limits for Flexural Crack Control (IS 456 Table 15)</span>
              <span className="text-[10px] text-amber-800 font-mono">0% Redistribution</span>
            </h4>
            <p className="text-xs text-[#5a4030]">
              To guarantee serviceability crack widths remain within codal limits without explicit calculations, clear bar spacing must not exceed:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg">
                <span className="text-xs text-amber-900 font-bold block">Fe 250 (Mild Steel)</span>
                <span className="text-xl font-black text-amber-950">300 mm</span>
                <span className="text-[9px] text-[#7a5a3a] block mt-0.5">Yield: 250 N/mm²</span>
              </div>
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg">
                <span className="text-xs text-amber-900 font-bold block">Fe 415 (HYSD)</span>
                <span className="text-xl font-black text-amber-950">180 mm</span>
                <span className="text-[9px] text-[#7a5a3a] block mt-0.5">Yield: 415 N/mm²</span>
              </div>
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg">
                <span className="text-xs text-amber-900 font-bold block">Fe 500 (TMT)</span>
                <span className="text-xl font-black text-amber-950">150 mm</span>
                <span className="text-[9px] text-[#7a5a3a] block mt-0.5">Yield: 500 N/mm²</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2.C: QUANTITY OF REINFORCEMENT */}
        <div className="space-y-4 pt-4 border-t border-[#d8cebb]">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#3a2a1a] flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-amber-700" />
              C. Quantity of Reinforcement (IS 456 Clause 26.5)
            </h3>
            <span className="text-[10px] bg-amber-100 text-amber-900 font-mono px-2 py-0.5 rounded font-bold">
              Beams &amp; Web Steel
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
              <div className="flex justify-between items-center border-b border-[#e2d8c3] pb-1">
                <h4 className="text-xs font-bold text-amber-950 uppercase">Minimum Tension Reinforcement</h4>
                <span className="text-[9px] font-mono text-amber-800">Cl. 26.5.1.1</span>
              </div>
              <p className="text-xs text-[#5a4030]">
                Prevents sudden brittle snap when concrete cracks in flexure:
              </p>
              <div className="bg-[#fcfaf7] p-2.5 rounded-lg border border-[#d8cebb] flex justify-center text-center">
                <BlockMath math="\frac{A_s}{b \cdot d} = \frac{0.85}{f_y} \implies A_{s,\text{min}} = \frac{0.85 \cdot b \cdot d}{f_y}" />
              </div>
              <p className="text-[10px] text-[#7a5a3a] italic">
                For Fe 415: <InlineMath math="A_{s,\text{min}} = 0.00205 \cdot b \cdot d" /> (0.205% of <InlineMath math="bd" />).
              </p>
            </div>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
              <div className="flex justify-between items-center border-b border-[#e2d8c3] pb-1">
                <h4 className="text-xs font-bold text-amber-950 uppercase">Maximum Reinforcement (Tension / Compression)</h4>
                <span className="text-[9px] font-mono text-amber-800">Cl. 26.5.1.2</span>
              </div>
              <p className="text-xs text-[#5a4030]">
                Guarantees compaction and avoids over-reinforcement congestion:
              </p>
              <div className="bg-[#fcfaf7] p-2.5 rounded-lg border border-[#d8cebb] flex justify-center text-center">
                <BlockMath math="A_{s,\text{max}} = 0.04 \cdot b \cdot D \quad (4\% \text{ of gross area})" />
              </div>
              <p className="text-[10px] text-[#7a5a3a] italic">
                Applies individually to both tension (<InlineMath math="A_{st}" />) and compression (<InlineMath math="A_{sc}" />) steel.
              </p>
            </div>
          </div>

          {/* Side Face Reinforcement */}
          <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl space-y-3">
            <div className="flex justify-between items-center border-b border-amber-200/70 pb-1">
              <h4 className="text-xs font-bold text-amber-900 uppercase">
                Side Face (Skin) Reinforcement (IS 456 Cl. 26.5.1.3 &amp; Cl. 26.5.1.7)
              </h4>
              <span className="text-[9px] font-mono bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-bold">
                D &gt; 750 mm
              </span>
            </div>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              When overall beam depth <InlineMath math="D > 750\text{ mm}" /> (or <InlineMath math="D > 450\text{ mm}" /> if member is subjected to torsion), side face reinforcement is mandatory to prevent web lateral buckling and control shrinkage/temperature cracks across the deep web:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-white p-3 rounded-lg border border-amber-200 text-xs space-y-1">
                <span className="font-bold text-amber-900 block">Required Steel Area:</span>
                <InlineMath math="A_{sf} = 0.1\% \times \text{Web Area } (b \cdot D)" />
                <span className="text-[10px] text-[#7a5a3a] block">Provided equally on both side faces (<InlineMath math="0.05\%" /> per face).</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-amber-200 text-xs space-y-1">
                <span className="font-bold text-amber-900 block">Maximum Bar Spacing:</span>
                <InlineMath math="s \le \min(300\text{ mm}, \, \text{Web Width } b)" />
                <span className="text-[10px] text-[#7a5a3a] block">Evenly placed along web depth on both outer faces.</span>
              </div>
            </div>
          </div>

          {/* Cross-Section Detail Diagram (IS 456 Cl. 26.5.1.3) */}
          <div className="p-5 bg-white border border-[#cdc0aa] rounded-xl shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950">
                Cross-Section Detailing Diagram (Deep Beam with Side Face Steel)
              </h4>
              <span className="text-[10px] text-amber-800 font-mono font-bold">IS 456 Cl. 26.5.1.3</span>
            </div>

            {/* High-Precision SVG Diagram */}
            <div className="flex justify-center pt-2">
              <svg viewBox="0 0 380 260" className="w-full max-w-[380px] bg-[#fbf9f5] border border-[#d8cebb] rounded-xl p-2 shadow-xs">
                {/* Concrete Boundary */}
                <rect x="50" y="20" width="220" height="210" fill="#e8e2d5" stroke="#4a3423" strokeWidth="2.5" rx="4" />
                
                {/* Outer Closed Stirrup Tie */}
                <rect x="75" y="45" width="170" height="160" fill="none" stroke="#dc2626" strokeWidth="3" rx="8" />
                
                {/* Top Hanger Bars */}
                <circle cx="95" cy="65" r="7" fill="#1e293b" />
                <circle cx="160" cy="65" r="6" fill="#1e293b" />
                <circle cx="225" cy="65" r="7" fill="#1e293b" />
                
                {/* Side Face Reinforcement */}
                <circle cx="85" cy="125" r="6.5" fill="#0284c7" stroke="#0369a1" strokeWidth="1" />
                <circle cx="235" cy="125" r="6.5" fill="#0284c7" stroke="#0369a1" strokeWidth="1" />
                
                {/* Bottom Main Tension Rebars */}
                <circle cx="95" cy="185" r="9" fill="#1e293b" />
                <circle cx="160" cy="185" r="9" fill="#1e293b" />
                <circle cx="225" cy="185" r="9" fill="#1e293b" />
                
                {/* Side Face Spacing Dimension */}
                <line x1="280" y1="45" x2="280" y2="125" stroke="#0284c7" strokeWidth="1.5" />
                <line x1="275" y1="45" x2="285" y2="45" stroke="#0284c7" strokeWidth="1.5" />
                <line x1="275" y1="125" x2="285" y2="125" stroke="#0284c7" strokeWidth="1.5" />
                <text x="290" y="90" fontSize="8" fill="#0284c7" fontWeight="bold">s ≤ 300 mm</text>
                
                <line x1="280" y1="125" x2="280" y2="205" stroke="#0284c7" strokeWidth="1.5" />
                <line x1="275" y1="205" x2="285" y2="205" stroke="#0284c7" strokeWidth="1.5" />
                <text x="290" y="170" fontSize="8" fill="#0284c7" fontWeight="bold">s ≤ 300 mm</text>

                {/* Overall Depth D */}
                <line x1="30" y1="20" x2="30" y2="230" stroke="#7a5a3a" strokeWidth="1.5" />
                <line x1="25" y1="20" x2="35" y2="20" stroke="#7a5a3a" strokeWidth="1.5" />
                <line x1="25" y1="230" x2="35" y2="230" stroke="#7a5a3a" strokeWidth="1.5" />
                <text x="18" y="130" fontSize="9" fill="#7a5a3a" fontWeight="bold" transform="rotate(-90, 18, 130)" textAnchor="middle">D &gt; 750 mm</text>

                {/* Width b */}
                <line x1="50" y1="245" x2="270" y2="245" stroke="#7a5a3a" strokeWidth="1.5" />
                <line x1="50" y1="240" x2="50" y2="250" stroke="#7a5a3a" strokeWidth="1.5" />
                <line x1="270" y1="240" x2="270" y2="250" stroke="#7a5a3a" strokeWidth="1.5" />
                <text x="160" y="255" fontSize="9" fill="#7a5a3a" fontWeight="bold" textAnchor="middle">Beam Width (b)</text>

                {/* Labels */}
                <text x="245" y="38" fontSize="8" fill="#dc2626" fontWeight="bold">Stirrup Outer Tie</text>
                <text x="245" y="135" fontSize="7" fill="#0284c7" fontWeight="bold">Side Face Bar</text>
                <text x="245" y="195" fontSize="8" fill="#1e293b" fontWeight="bold">Main Rebars</text>
              </svg>
            </div>
            <p className="text-[10px] text-[#7a5a3a] text-center italic">
              Fig 4.1: Rectangular beam cross-section with perimeter shear stirrups holding corner rebars and side-face skin reinforcement to suppress web cracking.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: SPLICING, CURTAILMENT, AND ANCHORAGE */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            3
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Splicing, Curtailment, and Anchorage (IS 456 Clause 26.2.3)
          </h2>
        </div>

        {/* 3.A: BAR SPLICING */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#3a2a1a] flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-amber-700" />
              A. Bar Splicing (IS 456 Clause 26.2.5)
            </h3>
            <span className="text-[10px] bg-amber-100 text-amber-900 font-mono px-2 py-0.5 rounded font-bold">
              Lap &amp; Mechanical Splices
            </span>
          </div>

          <p className="text-xs text-[#5a4030] leading-relaxed">
            Standard manufactured steel rebars typically come in 12-meter commercial stock lengths. When structural members extend beyond stock lengths, bars must be safely spliced using one of three methods:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-1.5">
              <strong className="text-amber-950 flex items-center gap-1.5 font-bold">
                <Layers className="w-4 h-4 text-amber-700" />
                1. Lapping
              </strong>
              <p className="text-[#6a4f32] text-[11px] leading-relaxed">
                Overlapping two adjacent bars so tension/compression transfers through surrounding concrete bond. <strong>Prohibited for <InlineMath math="\phi > 32\text{ mm}" /></strong> (welding or couplers required).
              </p>
            </div>

            <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-1.5">
              <strong className="text-amber-950 flex items-center gap-1.5 font-bold">
                <Anchor className="w-4 h-4 text-blue-700" />
                2. Mechanical Couplers
              </strong>
              <p className="text-[#6a4f32] text-[11px] leading-relaxed">
                Threaded or cold-swaged steel sleeves connecting bar ends directly. Greatly reduces bar congestion, improves alignment, and mandatory for large diameter bars.
              </p>
            </div>

            <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-1.5">
              <strong className="text-amber-950 flex items-center gap-1.5 font-bold">
                <Zap className="w-4 h-4 text-red-700" />
                3. Direct Welding
              </strong>
              <p className="text-[#6a4f32] text-[11px] leading-relaxed">
                Flash butt welding or lap welding per IS 2751. Requires weldable grade steel (such as Fe 415D or Fe 500D) with strictly controlled carbon equivalents (<InlineMath math="\le 0.42\%" />).
              </p>
            </div>
          </div>

          {/* Lap Length Formulas & Staggering Rules */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1">
              Codal Lap Length Provisions (IS 456 Cl. 26.2.5.1)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div className="p-2.5 bg-amber-50/50 rounded-lg border border-amber-200">
                  <span className="font-bold text-amber-900 block mb-0.5">Flexural Tension Lap Length:</span>
                  <InlineMath math="L_{\text{lap}} = L_d \text{ or } 30\phi \quad (\text{whichever is greater})" />
                </div>
                <div className="p-2.5 bg-amber-50/50 rounded-lg border border-amber-200">
                  <span className="font-bold text-amber-900 block mb-0.5">Direct Tension Lap Length:</span>
                  <InlineMath math="L_{\text{lap}} = 2 L_d \text{ or } 30\phi \quad (\text{whichever is greater})" />
                </div>
                <div className="p-2.5 bg-amber-50/50 rounded-lg border border-amber-200">
                  <span className="font-bold text-amber-900 block mb-0.5">Compression Lap Length:</span>
                  <InlineMath math="L_{\text{lap}} = L_d \text{ in compression, but } \ge 24\phi" />
                </div>
              </div>

              <div className="space-y-2 bg-[#fcfaf7] p-3 rounded-lg border border-[#d8cebb]">
                <strong className="text-amber-950 block text-xs">Crucial Staggering &amp; Detailing Rules:</strong>
                <ul className="text-[11px] space-y-1.5 list-disc list-inside text-[#5a4030]">
                  <li><strong>Staggering:</strong> Splicing all bars at a single section is strictly prohibited. Splice centers must be staggered by <InlineMath math="\ge 1.3 \times \text{Lap Length}" />.</li>
                  <li><strong>Max Lapped Percentage:</strong> Not more than <InlineMath math="50\%" /> of tensile bars should be spliced at any one cross-section.</li>
                  <li><strong>Confinement Ties:</strong> Transverse stirrup spacing in the lap zone must not exceed <InlineMath math="200\text{ mm}" /> or <InlineMath math="10\phi_{\text{min}}" />.</li>
                  <li><strong>Prohibited Zones:</strong> Never lap bars in high-stress zones (e.g. beam midspan bottom bars, beam-column support top bars).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3.B: BAR CURTAILMENT EQUATIONS & MOMENT RESISTANCE */}
        <div className="space-y-4 pt-4 border-t border-[#d8cebb]">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#3a2a1a] flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-amber-700" />
              B. Bar Curtailment Equations &amp; Moment Resistance
            </h3>
            <span className="text-[10px] bg-amber-100 text-amber-900 font-mono px-2 py-0.5 rounded font-bold">
              Cl. 26.2.3.1
            </span>
          </div>

          <p className="text-xs text-[#5a4030] leading-relaxed">
            In flexural members, the applied bending moment diminishes rapidly away from peak midspan (or support) regions. To optimize steel consumption, longitudinal bars are terminated (curtailed) where they are no longer required to resist flexure.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-2">
              <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1">
                Moment of Resistance Formulation
              </h4>
              <p className="text-xs text-[#5a4030]">
                Moment capacity of the beam section at any point of curtailment:
              </p>
              <div className="bg-[#fcfaf7] p-2 rounded border border-[#d8cebb] text-center font-mono text-xs">
                <BlockMath math="M_u = 0.87 \cdot f_y \cdot A_{st} \cdot z" />
              </div>
              <p className="text-[11px] text-[#5a4030]">
                Where the internal lever arm <InlineMath math="z" /> and neutral axis depth <InlineMath math="x_u" /> are:
              </p>
              <div className="bg-amber-50/40 p-2 rounded border border-amber-200/50 text-[11px] space-y-1">
                <div><InlineMath math="z = d - 0.42 x_u" /></div>
                <div><InlineMath math="x_u = \frac{0.87 \cdot f_y \cdot A_{st}}{0.36 \cdot f_{ck} \cdot b}" /></div>
              </div>
            </div>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-2">
              <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1">
                Capacity with Reduced Area &amp; Bar Count
              </h4>
              <p className="text-xs text-[#5a4030]">
                As steel is curtailed, lever arm <InlineMath math="z" /> increases slightly as <InlineMath math="x_u" /> decreases. The capacity ratio is closely proportional to steel area:
              </p>
              <div className="bg-[#fcfaf7] p-2 rounded border border-[#d8cebb] text-center font-mono text-xs">
                <BlockMath math="\frac{A_{st}}{A_{st,\text{max}}} \approx \frac{M_u}{M_{u,\text{max}}}" />
              </div>
              <p className="text-[11px] text-[#5a4030]">
                Bar requirement calculation at reduced moment section:
              </p>
              <div className="bg-amber-50/40 p-2 rounded border border-amber-200/50 text-[11px] text-center">
                <InlineMath math="m = \frac{n}{l} \cdot \left(\frac{M_u}{M_{\text{max}}}\right)" />
                <span className="block text-[10px] text-[#7a5a3a] mt-1">
                  (Where <InlineMath math="m" /> is bars required at moment <InlineMath math="M_u" />, vs <InlineMath math="n" /> total bars at <InlineMath math="M_{\text{max}}" />)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3.C: THEORETICAL VS ACTUAL CUTOFF POINTS & ANCHORAGE LENGTH */}
        <div className="space-y-4 pt-4 border-t border-[#d8cebb]">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#3a2a1a] flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-amber-700" />
              C. Theoretical vs. Actual Cutoff Points &amp; Anchorage Length
            </h3>
            <span className="text-[10px] bg-amber-100 text-amber-900 font-mono px-2 py-0.5 rounded font-bold">
              Cl. 26.2.3.2
            </span>
          </div>

          <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <strong className="text-amber-950 block mb-1">Theoretical Cutoff Point:</strong>
                The exact physical cross-section where the resisting moment capacity of the remaining continuous bars exactly matches the applied design bending moment on the bending moment diagram (BMD).
              </div>
              <div>
                <strong className="text-amber-950 block mb-1">Actual Physical Cutoff Point:</strong>
                The location where the bar is actually terminated on site, created by extending the bar past the theoretical cutoff point by a mandatory safety extension length.
              </div>
            </div>
          </div>

          {/* Extension Beyond Theoretical Cutoff */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-[#e2d8c3] pb-1">
              <h4 className="text-xs font-bold text-amber-950 uppercase">
                Mandatory Extension Length (IS 456 Clause 26.2.3.2)
              </h4>
              <span className="text-[10px] font-mono text-amber-800 font-bold">Extension Distance</span>
            </div>
            <p className="text-xs text-[#5a4030]">
              Every flexural bar must extend beyond its theoretical cutoff point by an extension length equal to:
            </p>
            <div className="bg-[#fcfaf7] p-3 rounded-lg border border-[#d8cebb] text-center font-mono font-bold text-sm text-amber-900">
              <BlockMath math="\text{Extension} = \max\left(d, \, 12\phi, \, L_d\right)" />
            </div>
            <p className="text-[10px] text-[#7a5a3a] italic text-center">
              (whichever is greater, except at simple supports or at the free ends of cantilever beams).
            </p>

            <div className="pt-2">
              <h5 className="text-xs font-bold text-amber-950 mb-2 uppercase">3 Core Structural Reasons for Extension Length:</h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 bg-amber-50/40 border border-amber-200/60 rounded-lg">
                  <strong className="text-amber-900 block mb-0.5">1. Full Anchorage (<InlineMath math="L_d" />):</strong>
                  Ensures the bar can fully develop its required yield stress at the critical flexural section without slipping.
                </div>
                <div className="p-2.5 bg-amber-50/40 border border-amber-200/60 rounded-lg">
                  <strong className="text-amber-900 block mb-0.5">2. Diagonal Shear Shift:</strong>
                  Diagonal cracking shifts tensile cord forces along the beam axis (<InlineMath math="\Delta M = V \cdot d" />), increasing tension away from midspan.
                </div>
                <div className="p-2.5 bg-amber-50/40 border border-amber-200/60 rounded-lg">
                  <strong className="text-amber-900 block mb-0.5">3. Construction Misplacement:</strong>
                  Compensates for inadvertent site fabrication deviations and rebar shift during concrete placement and vibration.
                </div>
              </div>
            </div>
          </div>

          {/* Shear Provisions at Cutoff Points */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1">
              Mandatory Shear Checks at Cutoff Locations (IS 456 Cl. 26.2.3.2)
            </h4>
            <p className="text-xs text-[#5a4030]">
              Flexural bars can only be cut off if <strong>at least ONE</strong> of the following three conditions is strictly satisfied:
            </p>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-emerald-50/40 border border-emerald-200 rounded-lg flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-emerald-950">Condition 1: Reduced Shear Stress</strong>
                  <p className="text-[#5a4030]">
                    The shear stress at the cutoff point does not exceed two-thirds of the allowable shear capacity of concrete:
                  </p>
                  <div className="font-mono mt-1 font-bold text-emerald-900">
                    <InlineMath math="\tau_v \le \frac{2}{3} \tau_c" />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-blue-50/40 border border-blue-200 rounded-lg flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-blue-950">Condition 2: Excess Web Reinforcement Provided</strong>
                  <p className="text-[#5a4030]">
                    Stirrup area in excess of that required for shear and torsion is provided along a distance of <InlineMath math="0.75d" /> from the cutoff point, with spacing not exceeding <InlineMath math="d / (8 \beta_b)" />:
                  </p>
                  <div className="font-mono mt-1 font-bold text-blue-900">
                    <InlineMath math="A_{sv} \ge \frac{0.4 \cdot b \cdot s_v}{0.87 f_y}" />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-amber-50/40 border border-amber-200 rounded-lg flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-950">Condition 3: Continuous Flexural Members</strong>
                  <p className="text-[#5a4030]">
                    Shear force does not exceed three-fourths of allowable capacity (<InlineMath math="\tau_v \le \frac{3}{4}\tau_{c,\text{max}}" />), and continuing bars provide twice the area required for flexure at that section.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Beam Anchorage & Curtailment Diagram (IS 456 Cl. 26.2.3.2) */}
          <div className="p-5 bg-white border border-[#cdc0aa] rounded-xl shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950">
                Longitudinal Beam Anchorage &amp; Curtailment Diagram
              </h4>
              <span className="text-[10px] text-amber-800 font-mono font-bold">IS 456 Cl. 26.2.3.2</span>
            </div>

            {/* High-Precision SVG Diagram */}
            <div className="flex justify-center pt-2">
              <svg viewBox="0 0 520 220" className="w-full max-w-[520px] bg-[#fbf9f5] border border-[#d8cebb] rounded-xl p-2 shadow-xs">
                {/* Column Supports */}
                <rect x="30" y="100" width="60" height="110" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
                <rect x="430" y="100" width="60" height="110" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
                <text x="60" y="180" fontSize="10" fill="#334155" fontWeight="bold" textAnchor="middle">Support Va</text>
                <text x="460" y="180" fontSize="10" fill="#334155" fontWeight="bold" textAnchor="middle">Support Vb</text>

                {/* Beam Body */}
                <rect x="30" y="40" width="460" height="70" fill="#e8e2d5" stroke="#4a3423" strokeWidth="2" />
                
                {/* Clear Span Dimension */}
                <line x1="90" y1="25" x2="430" y2="25" stroke="#4a3423" strokeWidth="1.5" />
                <line x1="90" y1="20" x2="90" y2="30" stroke="#4a3423" strokeWidth="1.5" />
                <line x1="430" y1="20" x2="430" y2="30" stroke="#4a3423" strokeWidth="1.5" />
                <text x="260" y="18" fontSize="10" fill="#4a3423" fontWeight="bold" textAnchor="middle">Clear Span (l_c)</text>

                {/* Top Reinforcement */}
                <line x1="45" y1="52" x2="475" y2="52" stroke="#1e293b" strokeWidth="2.5" />
                {/* Top Support Bends / Hooks */}
                <path d="M45,75 L45,52" fill="none" stroke="#1e293b" strokeWidth="2.5" />
                <path d="M475,75 L475,52" fill="none" stroke="#1e293b" strokeWidth="2.5" />

                {/* Bottom Continuous Rebars */}
                <line x1="45" y1="95" x2="475" y2="95" stroke="#1e293b" strokeWidth="2.5" />

                {/* Bottom Curtailed Rebars (Middle span only) */}
                <line x1="160" y1="88" x2="360" y2="88" stroke="#2563eb" strokeWidth="3" />

                {/* Theoretical Cutoff lines */}
                <line x1="190" y1="35" x2="190" y2="105" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,3" />
                <line x1="330" y1="35" x2="330" y2="105" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,3" />
                <text x="190" y="32" fontSize="7" fill="#ef4444" textAnchor="middle" fontWeight="bold">Theor. Cutoff</text>
                <text x="330" y="32" fontSize="7" fill="#ef4444" textAnchor="middle" fontWeight="bold">Theor. Cutoff</text>

                {/* Extension Length arrows */}
                <line x1="160" y1="78" x2="190" y2="78" stroke="#2563eb" strokeWidth="1.5" />
                <text x="175" y="74" fontSize="7" fill="#2563eb" textAnchor="middle" fontWeight="bold">Ext. ≥ d</text>

                <line x1="330" y1="78" x2="360" y2="78" stroke="#2563eb" strokeWidth="1.5" />
                <text x="345" y="74" fontSize="7" fill="#2563eb" textAnchor="middle" fontWeight="bold">Ext. ≥ 12ϕ</text>

                {/* Support Anchorage Ld Dimension */}
                <line x1="90" y1="120" x2="45" y2="120" stroke="#059669" strokeWidth="1.5" />
                <line x1="90" y1="115" x2="90" y2="125" stroke="#059669" strokeWidth="1" />
                <line x1="45" y1="115" x2="45" y2="125" stroke="#059669" strokeWidth="1" />
                <text x="67" y="132" fontSize="8" fill="#059669" textAnchor="middle" fontWeight="bold">L_d</text>

                <line x1="430" y1="120" x2="475" y2="120" stroke="#059669" strokeWidth="1.5" />
                <line x1="430" y1="115" x2="430" y2="125" stroke="#059669" strokeWidth="1" />
                <line x1="475" y1="115" x2="475" y2="125" stroke="#059669" strokeWidth="1" />
                <text x="452" y="132" fontSize="8" fill="#059669" textAnchor="middle" fontWeight="bold">L_d</text>

                {/* Stirrup Ties */}
                {[105, 125, 145, 170, 205, 240, 280, 315, 350, 375, 395, 415].map((x, idx) => (
                  <line key={idx} x1={x} y1="52" x2={x} y2="95" stroke="#dc2626" strokeWidth={x < 150 || x > 370 ? "2" : "1"} />
                ))}

                <text x="260" y="105" fontSize="8" fill="#2563eb" fontWeight="bold" textAnchor="middle">
                  Curtailed Rebar (Stopped beyond Theoretical Cutoff)
                </text>
              </svg>
            </div>
            <p className="text-[10px] text-[#7a5a3a] text-center italic">
              Fig 4.2: Longitudinal beam elevation displaying clear span <InlineMath math="l_c" />, support reaction zones <InlineMath math="V_a" /> and <InlineMath math="V_b" />, theoretical cutoff points, and mandatory physical extension (<InlineMath math="L_d" /> or <InlineMath math="12\phi" />) anchored past critical sections.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: BAR BENDING SCHEDULE (BBS) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            4
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Bar Bending Schedule (BBS) &amp; Codal Standards (IS 2502)
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-sm space-y-4">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            A <strong>Bar Bending Schedule (BBS)</strong> is an organized engineering tabular statement listing every reinforcing bar by mark, location, bar diameter, geometric shape with dimensions, number of identical bars, individual cutting lengths, total length, unit weight, and total tonnage. It is indispensable for steel procurement, minimizing wastage during bar shearing, checking site rebar cage fabrication, and structural billing.
          </p>

          {/* Unit Weight Derivation */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
              Standard Unit Weight Formula (Derivation from Density of Steel)
            </h4>
            <p className="text-xs text-[#5a4030]">
              Taking standard structural steel mass density <InlineMath math="\rho_s = 7850\text{ kg/m}^3" /> for 1 meter length (<InlineMath math="L = 1000\text{ mm}" />):
            </p>
            <div className="bg-[#fcfaf7] p-2 rounded border border-[#d8cebb] text-center font-mono text-xs">
              <BlockMath math="W = \frac{\pi \cdot \phi^2}{4 \times 10^6} \times 7850 \times 1 = \frac{\phi^2}{162.2} \text{ kg/m} \quad (\phi \text{ in mm})" />
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs pt-1">
              <div className="p-2 bg-amber-50/50 rounded border border-amber-200">
                <span className="block font-bold">8 mm</span>
                <span className="font-mono text-amber-900">0.395 kg/m</span>
              </div>
              <div className="p-2 bg-amber-50/50 rounded border border-amber-200">
                <span className="block font-bold">10 mm</span>
                <span className="font-mono text-amber-900">0.617 kg/m</span>
              </div>
              <div className="p-2 bg-amber-50/50 rounded border border-amber-200">
                <span className="block font-bold">12 mm</span>
                <span className="font-mono text-amber-900">0.888 kg/m</span>
              </div>
              <div className="p-2 bg-amber-50/50 rounded border border-amber-200">
                <span className="block font-bold">16 mm</span>
                <span className="font-mono text-amber-900">1.578 kg/m</span>
              </div>
              <div className="p-2 bg-amber-50/50 rounded border border-amber-200">
                <span className="block font-bold">20 mm</span>
                <span className="font-mono text-amber-900">2.466 kg/m</span>
              </div>
              <div className="p-2 bg-amber-50/50 rounded border border-amber-200">
                <span className="block font-bold">25 mm</span>
                <span className="font-mono text-amber-900">3.853 kg/m</span>
              </div>
            </div>
          </div>

          {/* Standard BBS Format Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                Standard BBS Format Table (IS 2502 / SP 34 Standard Template)
              </h4>
              <span className="text-[11px] text-amber-800 bg-amber-100/60 px-2 py-0.5 rounded border border-amber-200">
                1st Row Standard Schedule Format
              </span>
            </div>
            <div className="overflow-x-auto bg-white border border-[#cdc0aa] rounded-xl shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-[#4a3423] text-amber-50 text-[10.5px]">
                    <th className="p-2.5 border-b border-[#cdc0aa]">Member Description</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Bar Mark</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Bar Type / Grade</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Bar Dia (mm)</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">No. of Members</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">No. of Bars</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Total Bars</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Cutting Length (m)</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Total Length (m)</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Unit Weight (kg/m)</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center">Total Weight (kg)</th>
                    <th className="p-2.5 border-b border-[#cdc0aa] text-center min-w-[150px]">Shape Code &amp; Sketch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e6ded0] text-[#4a3423] text-[11px]">
                  <tr className="hover:bg-amber-50/40 transition-colors bg-white">
                    <td className="p-2.5 font-medium text-amber-950 whitespace-nowrap">
                      <span className="font-bold text-[#3a2a1a] block">Beam B1</span>
                      <span className="text-[10px] text-amber-800">Bottom Main Tension Rebars</span>
                    </td>
                    <td className="p-2.5 text-center font-mono font-bold text-amber-900">
                      01
                    </td>
                    <td className="p-2.5 text-center font-mono font-semibold text-neutral-700">
                      Fe 500 TMT
                    </td>
                    <td className="p-2.5 text-center font-mono font-bold text-[#3a2a1a]">
                      20 mm
                    </td>
                    <td className="p-2.5 text-center font-mono">
                      1
                    </td>
                    <td className="p-2.5 text-center font-mono">
                      4
                    </td>
                    <td className="p-2.5 text-center font-mono font-bold text-amber-950">
                      4
                    </td>
                    <td className="p-2.5 text-center font-mono font-medium">
                      5.40 m
                    </td>
                    <td className="p-2.5 text-center font-mono font-medium">
                      21.60 m
                    </td>
                    <td className="p-2.5 text-center font-mono font-bold text-amber-900">
                      2.47 kg/m
                    </td>
                    <td className="p-2.5 text-center font-mono font-bold text-emerald-800">
                      53.35 kg
                    </td>
                    <td className="p-2.5 text-center">
                      <div className="flex flex-col items-center justify-center gap-1">
                        <svg className="w-32 h-6" viewBox="0 0 130 24" fill="none" stroke="currentColor">
                          {/* Main bar */}
                          <line x1="20" y1="12" x2="110" y2="12" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
                          {/* End Hook Left */}
                          <path d="M 20 12 C 10 12, 10 20, 16 20" stroke="#b45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                          {/* End Hook Right */}
                          <path d="M 110 12 C 120 12, 120 20, 114 20" stroke="#b45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                          {/* Dimension label */}
                          <text x="65" y="8" fontSize="8" fill="#78350f" textAnchor="middle" fontFamily="monospace">L = 5.0m</text>
                        </svg>
                        <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-1.5 py-0.2 border border-amber-200 rounded">
                          Shape Code 20 (Standard End Hooks)
                        </span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-[#785b46] italic pt-1">
              * Standard BBS template according to IS 2502 &amp; SP 34. Total cutting length per bar accounts for clear span, development anchorage (<InlineMath math="L_d" />), and bend deductions (<InlineMath math="-2\phi" /> per 90° bend).
            </p>
          </div>


          {/* Standard Bend Deductions & Hook Allowances */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-2">
              <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1 flex items-center justify-between">
                <span>Bend Deductions (IS 2502 Standard)</span>
                <span className="text-[10px] text-amber-800">Elongation Offset</span>
              </h4>
              <p className="text-xs text-[#5a4030]">
                Steel stretches along outer bend radius. Subtract the following per bend when computing cutting length:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                <div className="p-2 bg-amber-50/50 rounded border border-amber-200 flex justify-between">
                  <span>45° Bend:</span>
                  <strong className="text-red-700">Deduct 1ϕ</strong>
                </div>
                <div className="p-2 bg-amber-50/50 rounded border border-amber-200 flex justify-between">
                  <span>90° Bend:</span>
                  <strong className="text-red-700">Deduct 2ϕ</strong>
                </div>
                <div className="p-2 bg-amber-50/50 rounded border border-amber-200 flex justify-between">
                  <span>135° Hook:</span>
                  <strong className="text-red-700">Deduct 3ϕ</strong>
                </div>
                <div className="p-2 bg-amber-50/50 rounded border border-amber-200 flex justify-between">
                  <span>180° Hook:</span>
                  <strong className="text-red-700">Deduct 4ϕ</strong>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-2">
              <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1 flex items-center justify-between">
                <span>Hook &amp; Crank Additional Lengths</span>
                <span className="text-[10px] text-amber-800">IS 456 Cl. 26.2.2</span>
              </h4>
              <p className="text-xs text-[#5a4030]">
                Add to straight length to form proper end anchors and cranks:
              </p>
              <div className="space-y-1.5 text-xs">
                <div className="p-2 bg-blue-50/40 rounded border border-blue-200 flex justify-between items-center">
                  <span>Standard 180° U-Hook:</span>
                  <span className="font-mono font-bold text-blue-900">+9ϕ per hook (Anchorage = 16ϕ)</span>
                </div>
                <div className="p-2 bg-blue-50/40 rounded border border-blue-200 flex justify-between items-center">
                  <span>Standard 90° L-Bend:</span>
                  <span className="font-mono font-bold text-blue-900">+5.5ϕ (Anchorage = 8ϕ)</span>
                </div>
                <div className="p-2 bg-blue-50/40 rounded border border-blue-200 flex justify-between items-center">
                  <span>45° Crank / Bent-Up Bar:</span>
                  <span className="font-mono font-bold text-blue-900">Extra Length = +0.42 d_c</span>
                </div>
                <div className="p-2 bg-blue-50/40 rounded border border-blue-200 flex justify-between items-center">
                  <span>Seismic 135° Stirrup Hook:</span>
                  <span className="font-mono font-bold text-blue-900">Extension ≥ max(10ϕ, 65mm)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: SPECIAL DUCTILE & CONFINEMENT DETAILING (IS 13920 & SLABS/WALLS) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            5
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Ductile Detailing (IS 13920) &amp; Member-Specific Detailing Rules
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Beam-Column Joint Detailing */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-red-900 uppercase border-b border-red-200 pb-1 flex items-center gap-2">
              <Zap className="w-4 h-4 text-red-600" />
              1. Beam Confinement Zone (IS 13920 Cl. 6.3)
            </h4>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              At plastic hinge regions extending <InlineMath math="2d" /> from the face of column supports:
            </p>
            <ul className="text-xs space-y-1 list-disc list-inside text-[#4a3423] bg-red-50/40 p-2.5 rounded-lg border border-red-200">
              <li>Stirrup spacing <InlineMath math="\le \min(d/4, \, 8\phi_{\text{long}}, \, 100\text{ mm})" /></li>
              <li>First hoop placed within <InlineMath math="50\text{ mm}" /> from column face</li>
              <li>Every longitudinal corner bar must be laterally supported by a hoop corner with <InlineMath math="135^\circ" /> hooks</li>
            </ul>
          </div>

          {/* Column Ductile Detailing */}
          <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-indigo-900 uppercase border-b border-indigo-200 pb-1 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              2. Column Special Confining Reinforcement (IS 13920 Cl. 7.6)
            </h4>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              Provided over confinement length <InlineMath math="l_o \ge \max(D_{\text{col}}, \, H/6, \, 450\text{ mm})" /> above and below beam joints:
            </p>
            <ul className="text-xs space-y-1 list-disc list-inside text-[#4a3423] bg-indigo-50/40 p-2.5 rounded-lg border border-indigo-200">
              <li>Spacing <InlineMath math="\le \min(b/4, \, 6\phi_{\text{min}}, \, 100\text{ mm})" /></li>
              <li>Lap splices permitted ONLY in central half of column clear height</li>
              <li>Closed transverse hoops must cross continuously through the entire beam-column joint core</li>
            </ul>
          </div>
        </div>

        {/* Slabs & Staircases Detailing */}
        <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
          <h4 className="text-xs font-bold text-amber-950 uppercase border-b border-[#e2d8c3] pb-1">
            3. Slab &amp; Staircase Reinforcement Detailing (IS 456 Cl. 26.3.3 &amp; Cl. 33)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1.5 p-3 bg-amber-50/30 rounded-lg border border-amber-200">
              <strong className="text-amber-900 block font-bold">One-Way / Two-Way Slabs:</strong>
              <p>• Main bars spacing <InlineMath math="\le \min(3d, \, 300\text{ mm})" />.</p>
              <p>• Distribution bars spacing <InlineMath math="\le \min(5d, \, 450\text{ mm})" />.</p>
              <p>• Minimum steel: <InlineMath math="0.15\%" /> of gross area for Fe 250, <InlineMath math="0.12\%" /> for Fe 415/500.</p>
              <p>• Corner torsion steel in two-way slabs: <InlineMath math="\frac{3}{4} A_{st,\text{max}}" /> mesh of size <InlineMath math="l_x / 5" />.</p>
            </div>

            <div className="space-y-1.5 p-3 bg-red-50/30 rounded-lg border border-red-200">
              <strong className="text-red-900 block font-bold">Staircase Re-Entrant Corner Rule:</strong>
              <p>• At flight-landing junctions, tensile rebars must <strong>NEVER bend along the internal re-entrant corner</strong>.</p>
              <p>• Corner bends cause internal resultant outward tension that blows out concrete cover.</p>
              <p>• Steel must cross each other and extend into opposite compression zones with full development length <InlineMath math="L_d" />.</p>
            </div>
          </div>
        </div>

        {/* Reinforced Concrete Walls */}
        <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b border-[#e2d8c3] pb-1">
            <h4 className="text-xs font-bold text-amber-950 uppercase">
              4. Reinforced Concrete Wall Detailing (IS 456 Cl. 32.5)
            </h4>
            <span className="text-[10px] font-mono text-emerald-800 font-bold">Double Mesh if &gt; 200 mm</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 bg-emerald-50/30 rounded-lg border border-emerald-200 space-y-1">
              <strong className="text-emerald-950 block">Vertical Reinforcement:</strong>
              <p>• Minimum ratio: <InlineMath math="0.0012" /> for deformed bars (<InlineMath math="0.0015" /> for mild steel).</p>
              <p>• Maximum spacing: <InlineMath math="\le \min(3 t_w, \, 450\text{ mm})" />.</p>
            </div>
            <div className="p-2.5 bg-emerald-50/30 rounded-lg border border-emerald-200 space-y-1">
              <strong className="text-emerald-950 block">Horizontal Reinforcement:</strong>
              <p>• Minimum ratio: <InlineMath math="0.0020" /> for deformed bars (<InlineMath math="0.0025" /> for mild steel).</p>
              <p>• Maximum spacing: <InlineMath math="\le \min(3 t_w, \, 450\text{ mm})" />.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Footer Badge */}
      <div className="pt-4 border-t-2 border-[#d8cebb] flex flex-col sm:flex-row items-center justify-between text-xs text-[#7a5a3a] gap-2">
        <span className="font-mono">IS 456:2000 (Section 5) • SP 34 (S&amp;C Handbook) • IS 13920:2016</span>
        <span className="font-bold text-amber-900">Chapter 4: Reinforcement Detailing Complete</span>
      </div>
    </div>
  );
};

export default ReinforcementDetailingSection;
