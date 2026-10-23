import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Activity,
  Ruler,
  Eye,
  Clock,
  Droplets,
  Info,
  Waves
} from 'lucide-react';

const ServiceabilityLSMSection: React.FC = () => {
  return (
    <div className="space-y-10 text-sm leading-relaxed text-[#5a4030]">
      {/* ========================================================================= */}
      {/* SUBTOPIC HEADER */}
      {/* ========================================================================= */}
      <div className="bg-[#fcf8f2] p-5 md:p-6 rounded-2xl border border-[#cdc0aa] shadow-sm space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-blue-100 text-blue-900 border border-blue-300">
            IS 456:2000 Clause 35.3, Clause 43, Annex C &amp; Annex F
          </span>
          <span className="text-xs text-[#8a6a50]">
            Operational Serviceability, Deflection Control, Cracking Mechanics &amp; Durability
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#3a2a1a] text-blue-400">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#3a2a1a] tracking-tight">
              Subtopic: LIMIT STATE OF SERVICEABILITY (LSS)
            </h3>
            <p className="text-xs text-[#6e5843] mt-0.5">
              Ensuring operational performance, habitability, aesthetic integrity, and environmental durability under service/working loads without structural collapse.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: LSS DEFINITION & PRIMARY REQUIREMENTS */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">1</span>
          Definition &amp; Primary LSS Requirements
        </h4>

        <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-xl space-y-2">
          <p className="font-bold text-xs uppercase tracking-wider text-blue-950 flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-700" />
            Fundamental Definition (IS 456:2000 Clause 35.1.2)
          </p>
          <p className="text-xs text-blue-950 leading-relaxed">
            The <strong>Limit State of Serviceability (LSS)</strong> ensures that a Reinforced Cement Concrete (RCC) structure remains functional, comfortable, and aesthetically acceptable under service/working loads throughout its operational lifespan. It does <strong>not concern structural collapse</strong> or catastrophic plastic yielding.
          </p>
          <p className="text-xs text-blue-900 italic">
            <strong>Formal Codal Definition:</strong> A limit state of serviceability is a condition beyond which a structure no longer meets its intended service criteria such as usability, appearance, comfort, and durability, although it may still be completely structurally safe against collapse.
          </p>
        </div>

        {/* 4 Primary Pillars of Serviceability */}
        <div className="space-y-2">
          <p className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
            Primary LSS Performance Pillars:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-amber-800">
                <Ruler className="w-4 h-4 text-amber-700" />
                <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  1. Control of Deflection
                </h5>
              </div>
              <p className="text-xs text-[#5a4030]">
                Limits sagging, slope, and vertical deformations to prevent cracking of plaster, cracking of brittle partition walls, misalignment of elevator shafts/doors, and roof water ponding.
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-rose-800">
                <Eye className="w-4 h-4 text-rose-700" />
                <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  2. Control of Cracking
                </h5>
              </div>
              <p className="text-xs text-[#5a4030]">
                Restricts tensile surface crack widths (<InlineMath math="w_{\max}" />) to prevent visual distress to building occupants, loss of aesthetics, ingress of moisture/CO₂, and accelerated steel corrosion.
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-emerald-800">
                <Waves className="w-4 h-4 text-emerald-700" />
                <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  3. Vibration Control
                </h5>
              </div>
              <p className="text-xs text-[#5a4030]">
                Controls dynamic natural frequencies and accelerations under rotating industrial machines, rhythmic human movements (gyms/stadiums), and wind gusts to prevent physiological nausea or discomfort.
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-cyan-800">
                <Droplets className="w-4 h-4 text-cyan-700" />
                <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  4. Durability &amp; Water/Liquid Tightness
                </h5>
              </div>
              <p className="text-xs text-[#5a4030]">
                Guarantees impermeability in liquid-retaining structures (reservoirs, water tanks, basements), prevents chemical attacks (sulfate expansion, carbonation), and preserves concrete cover.
              </p>
            </div>
          </div>
        </div>

        {/* Short-Term vs Long-Term Deflection Notice */}
        <div className="p-4 bg-[#fcf8f2] border border-amber-300 rounded-xl space-y-2">
          <p className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-700" />
            Short-Term vs. Long-Term Deflection under Service Loads
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
              <strong className="text-emerald-900 block">Short-term Deflection (<InlineMath math="\Delta_i" />):</strong>
              <p className="text-[#5a4030]">
                Occurs immediately after the application of dead and live loads. It is governed purely by short-term elastic response and elastic modulus <InlineMath math="E_c = 5000\sqrt{f_{ck}}" />.
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
              <strong className="text-amber-900 block">Long-term Deflection (<InlineMath math="\Delta_{\text{long}}" />):</strong>
              <p className="text-[#5a4030]">
                Accumulates progressively over weeks, months, and years under sustained service loads due to time-dependent material responses: <strong>Creep, Fatigue, and Drying Shrinkage</strong>.
              </p>
            </div>
          </div>
          <div className="p-2.5 bg-amber-100/60 rounded-lg text-xs text-amber-950 font-medium">
            <strong>Key Engineering Observation:</strong> In reinforced concrete flexural members, long-term deflection is typically <strong>2 to 3 times greater</strong> than initial short-term elastic deflection!
          </div>
        </div>
      </div>

      <hr className="border-[#d8cebb]" />

      {/* ========================================================================= */}
      {/* SECTION 2: DEFLECTION ANALYSIS & IS 456 PROVISIONS (ANNEX C) */}
      {/* ========================================================================= */}
      <div className="space-y-6">
        <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">2</span>
          Deflection Analysis &amp; IS Code Provisions (IS 456 Annex C)
        </h4>

        {/* Factors Influencing Deflection */}
        <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
          <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
            Sources &amp; Factors Influencing Beam Deflection:
          </h5>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-[#5a4030]">
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong>1. Support Conditions:</strong> Simply supported, continuous, fixed, or cantilever boundary restrains.
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong>2. Effective Span (<InlineMath math="l_{\text{eff}}" />):</strong> Deflection scales with fourth power of span (<InlineMath math="\Delta \propto l^4" />).
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong>3. Material Properties:</strong> Grade of concrete (<InlineMath math="f_{ck}" />), modulus of elasticity (<InlineMath math="E_c" />), and steel grade (<InlineMath math="f_y" />).
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong>4. Load Condition:</strong> Uniformly distributed loads, point loads, dynamic transient live loads vs permanent self-weights.
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong>5. Accidental Eccentricity:</strong> Unintentional load misalignments or construction tolerance deviations.
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong>6. Support Settlement:</strong> Differential settlement of foundation footings over soft strata.
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PART A: SHORT-TERM DEFLECTION */}
        {/* ========================================================================= */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-xs">Part A</span>
            <h5 className="font-bold text-sm text-[#3a2a1a] uppercase tracking-wide">
              Short-Term Deflection Analysis (IS 456 Annex C-2)
            </h5>
          </div>

          <p className="text-xs">
            Short-term deflection (<InlineMath math="\Delta" />) depends fundamentally on the applied load intensity, span length, flexural rigidity (<InlineMath math="E I" />), and geometric cross-section properties:
          </p>

          <div className="p-4 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-inner text-center">
            <BlockMath math="\Delta \propto \frac{\text{Load} \times \text{Span}^4}{E I \times \text{Cross-Section Shape/Size}}" />
            <p className="text-[11px] opacity-80 mt-1 font-mono">
              Theoretical flexural proportionality under uniformly distributed service loading (UDL)
            </p>
          </div>

          {/* Standard Formula Constants by Support Type */}
          <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
            <h6 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
              Formula Constants for Support Types (UDL = <InlineMath math="w" />, Point Load = <InlineMath math="W" />):
            </h6>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 space-y-1">
                <span className="font-bold text-[#3a2a1a] block">Simply Supported Beam</span>
                <div className="text-base font-bold font-mono text-emerald-800 py-1">
                  <InlineMath math="\Delta = \frac{5}{384} \frac{w l^4}{E I}" />
                </div>
                <span className="text-[10px] text-stone-500">Factor: <InlineMath math="\frac{5}{384}" /></span>
              </div>

              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 space-y-1">
                <span className="font-bold text-[#3a2a1a] block">Fixed Ended Beam</span>
                <div className="text-base font-bold font-mono text-blue-800 py-1">
                  <InlineMath math="\Delta = \frac{1}{384} \frac{w l^4}{E I}" />
                </div>
                <span className="text-[10px] text-stone-500">Factor: <InlineMath math="\frac{1}{384}" /> (5× stiffer)</span>
              </div>

              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 space-y-1">
                <span className="font-bold text-[#3a2a1a] block">Cantilever Beam</span>
                <div className="text-base font-bold font-mono text-red-800 py-1">
                  <InlineMath math="\Delta = \frac{1}{8} \frac{w l^4}{E I}" />
                </div>
                <span className="text-[10px] text-stone-500">Factor: <InlineMath math="\frac{1}{8}" /> (Tip Point Load: <InlineMath math="\frac{1}{3}" />)</span>
              </div>
            </div>
          </div>

          {/* Modulus of Elasticity & Effective Moment of Inertia (Annex C-2) */}
          <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
            <h6 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
              Effective Moment of Inertia (<InlineMath math="I_{\text{eff}}" />) &amp; Cracking Moment (<InlineMath math="M_r" />) [Annex C-2]
            </h6>
            
            <p className="text-xs">
              Concrete flexural members crack along the tension zone under working loads. Therefore, the actual flexural stiffness lies between the uncracked gross moment of inertia (<InlineMath math="I_{\text{gr}}" />) and the cracked transformed section moment of inertia (<InlineMath math="I_r" />):
            </p>

            <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] text-center">
              <span className="text-[11px] font-bold text-stone-600 uppercase block mb-1">
                IS 456 Annex C-2 Effective Moment of Inertia Formula:
              </span>
              <BlockMath math="I_{\text{eff}} = \frac{I_r}{1.2 - \frac{M_r}{M} \cdot \left(\frac{z}{d}\right) \cdot \left(1 - \frac{x}{d}\right) \cdot \frac{b_w}{b}}" />
              <div className="text-xs text-stone-600 font-mono mt-1 font-bold">
                Constraint: <InlineMath math="I_r \le I_{\text{eff}} \le I_{\text{gr}}" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-2">
                <strong className="text-[#3a2a1a] block border-b pb-1">Concrete Parameters:</strong>
                <div>
                  <span className="text-stone-600">Short-term Elastic Modulus:</span>
                  <div className="font-mono font-bold text-blue-900 mt-0.5">
                    <InlineMath math="E_c = 5000 \sqrt{f_{ck}} \quad (\text{N/mm}^2)" />
                  </div>
                </div>
                <div>
                  <span className="text-stone-600">Flexural Tensile Strength (Modulus of Rupture):</span>
                  <div className="font-mono font-bold text-blue-900 mt-0.5">
                    <InlineMath math="f_{cr} = 0.7 \sqrt{f_{ck}} \quad (\text{N/mm}^2)" />
                  </div>
                </div>
                <div>
                  <span className="text-stone-600">Cracking Moment of Section (<InlineMath math="M_r" />):</span>
                  <div className="font-mono font-bold text-blue-900 mt-0.5">
                    <InlineMath math="M_r = \frac{f_{cr} \cdot I_{\text{gr}}}{y_t}" />
                  </div>
                  <span className="text-[10px] text-stone-500 block mt-0.5">
                    where <InlineMath math="y_t = D/2" /> (distance to extreme tension fiber) and <InlineMath math="I_{\text{gr}} = \frac{b D^3}{12}" />
                  </span>
                </div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-2">
                <strong className="text-[#3a2a1a] block border-b pb-1">Cracked Section Geometry:</strong>
                <div>
                  <span className="text-stone-600">Neutral Axis Depth (<InlineMath math="x" />) by Elastic Cracked Theory:</span>
                  <div className="font-mono font-bold text-emerald-900 mt-0.5">
                    <InlineMath math="\frac{b x^2}{2} = m A_{st} (d - x)" />
                  </div>
                  <span className="text-[10px] text-stone-500 block mt-0.5">
                    where <InlineMath math="m = \frac{E_s}{E_c}" /> is the modular ratio.
                  </span>
                </div>
                <div>
                  <span className="text-stone-600">Lever Arm (<InlineMath math="z" />):</span>
                  <div className="font-mono font-bold text-emerald-900 mt-0.5">
                    <InlineMath math="z = d - \frac{x}{3}" />
                  </div>
                </div>
                <div>
                  <span className="text-stone-600">Transformed Section Moment of Inertia (<InlineMath math="I_r" />):</span>
                  <div className="font-mono font-bold text-emerald-900 mt-0.5">
                    <InlineMath math="I_r = \frac{b x^3}{3} + m A_{st} (d - x)^2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PART B: LONG-TERM DEFLECTION */}
        {/* ========================================================================= */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-xs">Part B</span>
            <h5 className="font-bold text-sm text-[#3a2a1a] uppercase tracking-wide">
              Long-Term Deflection (IS 456 Annex C-3 &amp; C-4)
            </h5>
          </div>

          <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-2">
            <p className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide">
              Long-Term Deflection Factors:
            </p>
            <p className="text-xs text-[#5a4030]">
              Long-term deflection is influenced by concrete cover, bar diameter, percentage of tensile steel (<InlineMath math="\% A_{st}" />), percentage of compression steel (<InlineMath math="\% A_{sc}" />), bar spacing, grade of concrete, relative humidity, and age of loading.
            </p>
            <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-inner text-center">
              <BlockMath math="\Delta_{\text{total}} = \Delta_q + \Delta_s + \Delta_c" />
              <div className="flex justify-center gap-4 text-[10px] opacity-80 mt-1 font-mono">
                <span><InlineMath math="\Delta_q" />: Short-term dead/live load deflection</span>
                <span><InlineMath math="\Delta_s" />: Shrinkage deflection</span>
                <span><InlineMath math="\Delta_c" />: Creep deflection</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Deflection Due to Shrinkage */}
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-rose-900 border-b pb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                <h6 className="font-bold text-xs uppercase tracking-wide">
                  1. Deflection Due to Shrinkage (<InlineMath math="\Delta_s" />) [Annex C-3]
                </h6>
              </div>
              <p className="text-xs text-[#5a4030]">
                As concrete dries, it undergoes shrinkage. Embedded steel rebars resist this deformation, producing tension in concrete and compression in steel bars. In beams with unsymmetrical steel, differential shrinkage produces bending curvature:
              </p>
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 text-center font-mono font-bold text-sm text-[#3a2a1a]">
                <InlineMath math="\Delta_s = k_3 \cdot \psi_{cs} \cdot l^2" />
              </div>
              <div className="space-y-1.5 text-xs text-[#5a4030]">
                <p>
                  <strong>Shrinkage Curvature (<InlineMath math="\psi_{cs}" />):</strong>
                </p>
                <div className="text-center font-mono font-bold text-stone-800">
                  <InlineMath math="\psi_{cs} = k_a \cdot \frac{\varepsilon_{cs}}{D}" />
                </div>
                <p>
                  <strong>Deflection Coefficient (<InlineMath math="k_3" />):</strong>
                  <span className="block text-[11px] text-stone-600">Cantilever = 0.50, Simply Supported = 0.125 (<InlineMath math="1/8" />), Fixed = 0.038</span>
                </p>
                <div className="p-2 bg-amber-50 rounded border border-amber-200 text-[11px] text-amber-950">
                  <strong>Standard Ultimate Shrinkage Strain (<InlineMath math="\varepsilon_{cs}" />):</strong>
                  <span className="block mt-0.5">In absence of experimental data, taken as <InlineMath math="\varepsilon_{cs} = 0.0003" /> (Clause 6.2.4.1).</span>
                </div>
              </div>
            </div>

            {/* 2. Deflection Due to Creep */}
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-amber-900 border-b pb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                <h6 className="font-bold text-xs uppercase tracking-wide">
                  2. Deflection Due to Creep (<InlineMath math="\Delta_c" />) [Annex C-4]
                </h6>
              </div>
              <p className="text-xs text-[#5a4030]">
                Creep represents time-dependent inelastic strain under sustained service stresses:
              </p>
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 text-center font-mono font-bold text-sm text-[#3a2a1a]">
                <InlineMath math="\Delta_c = \Delta_{c,l} - \Delta_{c,s}" />
              </div>
              <p className="text-[11px] text-stone-600 italic text-center">
                (Creep deflection under permanent load minus short-term initial deflection under same load)
              </p>

              <div className="space-y-2 text-xs text-[#5a4030]">
                <div>
                  <strong>Effective Long-Term Modulus of Elasticity (<InlineMath math="E_{ce}" />):</strong>
                  <div className="text-center font-mono font-bold text-amber-900 py-1">
                    <InlineMath math="E_{ce} = \frac{E_c}{1 + \theta}" />
                  </div>
                  <span className="text-[11px] text-stone-600 block">
                    where <InlineMath math="\theta" /> is the Creep Coefficient (IS 456 Cl. 6.2.5.1):
                    <br />• 7 days: <InlineMath math="\theta = 2.2" /> &nbsp; • 28 days: <InlineMath math="\theta = 1.6" /> &nbsp; • 1 year: <InlineMath math="\theta = 1.1" />
                  </span>
                </div>

                <div>
                  <strong>Long-Term Modular Ratio (<InlineMath math="m" />):</strong>
                  <div className="text-center font-mono font-bold text-amber-900 py-0.5">
                    <InlineMath math="m = \frac{E_s}{E_{ce}} = \frac{E_s (1 + \theta)}{E_c}" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* CREEP & RECOVERY CURVE DIAGRAM (VECTOR SVG) */}
          {/* ========================================================================= */}
          <div className="bg-[#18181b] p-5 md:p-6 rounded-2xl border border-neutral-800 shadow-xl space-y-4">
            <div className="text-center space-y-0.5">
              <h6 className="font-bold text-sm text-neutral-100 tracking-wide">
                Creep Strain / Deflection vs. Time Curve (IS 456 Clause 6.2.5)
              </h6>
              <p className="text-[11px] text-neutral-400">
                Continuous strain growth under sustained load, elastic unloading, delayed recovery, and permanent residual deformation
              </p>
            </div>

            <svg viewBox="0 0 760 380" className="w-full h-auto bg-[#09090b] rounded-xl border border-neutral-800 p-2">
              <defs>
                <marker id="arrowWhiteCreep" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#a1a1aa" />
                </marker>
                <marker id="arrowCyanCreep" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
                </marker>
                <marker id="arrowAmberCreep" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Coordinate Axes */}
              {/* Vertical Y-Axis (Strain / Deflection) */}
              <line x1="80" y1="330" x2="80" y2="40" stroke="#71717a" strokeWidth="2" markerEnd="url(#arrowWhiteCreep)" />
              <text x="75" y="30" fontSize="13" fontWeight="bold" fill="#f43f5e" textAnchor="end" fontFamily="sans-serif">
                Strain (ε) / Deflection (Δ)
              </text>

              {/* Horizontal X-Axis (Time) */}
              <line x1="80" y1="330" x2="720" y2="330" stroke="#71717a" strokeWidth="2" markerEnd="url(#arrowWhiteCreep)" />
              <text x="715" y="355" fontSize="13" fontWeight="bold" fill="#38bdf8" textAnchor="end" fontFamily="sans-serif">
                Time (t) ➔
              </text>
              <text x="70" y="345" fontSize="11" fill="#a1a1aa" textAnchor="end" fontFamily="sans-serif">0</text>

              {/* STAGE 1: Instantaneous Elastic Strain */}
              {/* Load applied at t=0 */}
              <line x1="80" y1="330" x2="80" y2="230" stroke="#38bdf8" strokeWidth="3.5" />
              <circle cx="80" cy="230" r="4.5" fill="#38bdf8" />
              <line x1="80" y1="230" x2="35" y2="230" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,3" />
              <text x="30" y="234" fontSize="10" fill="#38bdf8" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">
                ε_elastic
              </text>

              {/* STAGE 2: Creep Curve under sustained permanent load (from t=0 to t_unloading=440) */}
              {/* Parabolic asymptotic path */}
              <path 
                d="M 80,230 Q 180,110 440,85" 
                fill="none" 
                stroke="#f59e0b" 
                strokeWidth="3.5" 
              />
              <circle cx="440" cy="85" r="5" fill="#f59e0b" />

              {/* Total Deflection label at peak */}
              <line x1="440" y1="85" x2="520" y2="65" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowAmberCreep)" />
              <text x="525" y="68" fontSize="12" fontWeight="bold" fill="#f59e0b" fontFamily="sans-serif">
                Total Deflection / Strain
              </text>
              <text x="525" y="84" fontSize="10" fill="#fbbf24" fontFamily="sans-serif">
                (Instantaneous Elastic + Creep)
              </text>

              {/* Creep Growth Shaded Area */}
              <path 
                d="M 80,230 L 440,230 L 440,85 Q 180,110 80,230 Z" 
                fill="#f59e0b" 
                opacity="0.12" 
              />
              <text x="240" y="165" fontSize="12" fontWeight="bold" fill="#f59e0b" textAnchor="middle" fontFamily="sans-serif">
                Time-Dependent Creep Strain
              </text>
              <text x="240" y="182" fontSize="10" fill="#d97706" textAnchor="middle" fontFamily="sans-serif">
                (Grows asymptotically with time)
              </text>

              {/* Time of Unloading Marker (t_1 = 440) */}
              <line x1="440" y1="85" x2="440" y2="330" stroke="#71717a" strokeWidth="1.2" strokeDasharray="4,4" />
              <text x="440" y="348" fontSize="11" fontWeight="bold" fill="#e4e4e7" textAnchor="middle" fontFamily="sans-serif">
                t₁ (Unloading Instant)
              </text>

              {/* STAGE 3: Instantaneous Elastic Recovery */}
              {/* Drops immediately by same magnitude as initial elastic strain */}
              <line x1="440" y1="85" x2="440" y2="185" stroke="#38bdf8" strokeWidth="3.5" />
              <circle cx="440" cy="185" r="4.5" fill="#38bdf8" />
              
              <line x1="440" y1="135" x2="540" y2="135" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrowCyanCreep)" />
              <text x="548" y="132" fontSize="11" fontWeight="bold" fill="#38bdf8" fontFamily="sans-serif">
                Instantaneous Elastic Recovery
              </text>
              <text x="548" y="146" fontSize="10" fill="#93c5fd" fontFamily="sans-serif">
                (= Initial elastic strain)
              </text>

              {/* STAGE 4: Creep Recovery (delayed over time) */}
              <path 
                d="M 440,185 Q 520,240 680,255" 
                fill="none" 
                stroke="#10b981" 
                strokeWidth="3.5" 
              />
              <circle cx="680" cy="255" r="4.5" fill="#10b981" />

              <text x="580" y="215" fontSize="11" fontWeight="bold" fill="#10b981" fontFamily="sans-serif">
                Creep Recovery
              </text>
              <text x="580" y="230" fontSize="10" fill="#6ee7b7" fontFamily="sans-serif">
                (Gradual partial rebound)
              </text>

              {/* STAGE 5: Permanent Residual Strain / Deflection */}
              <line x1="680" y1="255" x2="680" y2="330" stroke="#f43f5e" strokeWidth="2.5" />
              <line x1="80" y1="255" x2="680" y2="255" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="3,3" />
              
              <rect x="520" y="275" width="190" height="42" rx="6" fill="#1e1e24" stroke="#f43f5e" strokeWidth="1" />
              <text x="615" y="293" fontSize="11" fontWeight="bold" fill="#f43f5e" textAnchor="middle" fontFamily="sans-serif">
                Permanent Residual Deflection
              </text>
              <text x="615" y="308" fontSize="9.5" fill="#fecdd3" textAnchor="middle" fontFamily="sans-serif">
                (Non-recoverable plastic creep deformation)
              </text>
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-300 pt-1">
              <div className="p-3 bg-neutral-900/80 rounded-xl border border-neutral-800 space-y-1">
                <strong className="text-sky-400 block">1. Loading Phase:</strong>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  Upon load application, instant elastic strain occurs. Under continuous permanent dead load, concrete particles slide and micro-pores collapse, non-linearly inflating deflection (Creep).
                </p>
              </div>
              <div className="p-3 bg-neutral-900/80 rounded-xl border border-neutral-800 space-y-1">
                <strong className="text-amber-400 block">2. Unloading Phase:</strong>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  When loads are removed at <InlineMath math="t_1" />, an immediate elastic jump occurs, followed by gradual creep recovery over several weeks as internal gel stresses relax.
                </p>
              </div>
              <div className="p-3 bg-neutral-900/80 rounded-xl border border-neutral-800 space-y-1">
                <strong className="text-rose-400 block">3. Residual Damage:</strong>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  Creep recovery is never 100% complete. A permanent non-recoverable residual deflection remains permanently locked within the member for its entire lifespan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PART C: PERMISSIBLE DEFLECTION LIMITS & EMPIRICAL CONTROL */}
        {/* ========================================================================= */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold text-xs">Part C</span>
            <h5 className="font-bold text-sm text-[#3a2a1a] uppercase tracking-wide">
              Permissible Deflection Limits &amp; Span-to-Depth (<InlineMath math="L/d" />) Control
            </h5>
          </div>

          {/* Permissible Limits Box */}
          <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
            <h6 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
              Permissible Deflection Limits (IS 456:2000 Clause 23.2):
            </h6>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3.5 bg-stone-50 border border-stone-200 rounded-xl space-y-1.5">
                <span className="font-bold text-xs text-[#3a2a1a] block">
                  1. Final / Total Deflection Limit (All Loads):
                </span>
                <div className="text-center font-mono font-bold text-lg text-emerald-800 py-1">
                  <InlineMath math="\Delta_{\text{total}} \le \frac{\text{Span}}{250}" />
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Includes the combined effects of all dead loads, imposed live loads, temperature variations, creep, and drying shrinkage.
                </p>
              </div>

              <div className="p-3.5 bg-stone-50 border border-stone-200 rounded-xl space-y-1.5">
                <span className="font-bold text-xs text-[#3a2a1a] block">
                  2. Deflection After Erection of Partitions &amp; Finishes:
                </span>
                <div className="text-center font-mono font-bold text-lg text-blue-800 py-1">
                  <InlineMath math="\Delta \le \frac{\text{Span}}{350} \quad \text{or} \quad 20\text{ mm}" />
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Whichever is less. This stringent limit prevents unsightly plaster cracks, ceiling spalling, and partition wall cracking.
                </p>
              </div>
            </div>
          </div>

          {/* Empirical L/d Ratios Table */}
          <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
            <h6 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
              Empirical Deflection Control via Span-to-Effective-Depth (<InlineMath math="L/d" />) Ratios [Clause 23.2.1]
            </h6>
            
            <p className="text-xs">
              Direct mathematical deflection calculation is complex. Therefore, IS 456 provides an empirical, deemed-to-satisfy criterion using basic span-to-effective-depth ratios:
            </p>

            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="p-3 bg-white rounded-lg border border-[#e2d8c3]">
                <span className="text-[10px] text-stone-500 uppercase font-bold block">Cantilever</span>
                <div className="text-xl font-bold font-mono text-[#3a2a1a] my-1">7</div>
                <span className="text-[10px] text-stone-600"><InlineMath math="(L/d)_{\text{basic}} = 7" /></span>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#e2d8c3]">
                <span className="text-[10px] text-stone-500 uppercase font-bold block">Simply Supported</span>
                <div className="text-xl font-bold font-mono text-emerald-800 my-1">20</div>
                <span className="text-[10px] text-stone-600"><InlineMath math="(L/d)_{\text{basic}} = 20" /></span>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#e2d8c3]">
                <span className="text-[10px] text-stone-500 uppercase font-bold block">Continuous</span>
                <div className="text-xl font-bold font-mono text-blue-800 my-1">26</div>
                <span className="text-[10px] text-stone-600"><InlineMath math="(L/d)_{\text{basic}} = 26" /></span>
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-950 space-y-1">
              <strong>Rules for Long Spans (<InlineMath math="\text{Span} > 10\text{ m}" />):</strong>
              <p className="text-[11px] leading-relaxed">
                For spans exceeding 10 meters, the basic <InlineMath math="L/d" /> values above are scaled down by multiplying by <InlineMath math="\frac{10}{\text{Span in meters}}" /> (except for cantilevers, where deflection calculations according to Annex C are strictly mandatory).
              </p>
            </div>

            {/* Modification Factors */}
            <div className="space-y-2 pt-1 text-xs">
              <p className="font-bold text-[#3a2a1a] uppercase tracking-wide">
                Modification Factors (MF) to Basic Ratios:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
                  <strong className="text-[#3a2a1a] block">1. Tension Steel Factor (<InlineMath math="F_t" /> or <InlineMath math="k_t" />):</strong>
                  <p className="text-[11px] text-[#5a4030]">
                    Depends on the percentage of tensile steel (<InlineMath math="\% A_{st}" />) and steel service stress:
                  </p>
                  <div className="text-center font-mono font-bold text-[11px] text-emerald-900 py-0.5">
                    <InlineMath math="f_s = 0.58 f_y \frac{A_{st,\text{req}}}{A_{st,\text{prov}}}" />
                  </div>
                  <span className="text-[10px] text-stone-500 block">Values range from 0.8 to 2.0 (IS 456 Fig 4).</span>
                </div>

                <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
                  <strong className="text-[#3a2a1a] block">2. Compression Steel Factor (<InlineMath math="F_c" /> or <InlineMath math="k_c" />):</strong>
                  <p className="text-[11px] text-[#5a4030]">
                    Depends on percentage of compression steel (<InlineMath math="\% A_{sc}" />). Compression steel restrains drying shrinkage and reduces creep deflection significantly.
                  </p>
                  <span className="text-[10px] text-stone-500 block">Values range from 1.0 to 1.5 (IS 456 Fig 5).</span>
                </div>

                <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
                  <strong className="text-[#3a2a1a] block">3. Flanged Beam Factor (<InlineMath math="F_f" /> or <InlineMath math="k_f" />):</strong>
                  <p className="text-[11px] text-[#5a4030]">
                    Accounts for the web-to-flange ratio (<InlineMath math="b_w / b_f" />). Since less web concrete resists flexure, stiffness decreases slightly.
                  </p>
                  <span className="text-[10px] text-stone-500 block">Values range from 0.8 to 1.0 (IS 456 Fig 6).</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-center font-mono font-bold text-xs text-emerald-950 mt-2">
                <InlineMath math="\left(\frac{L}{d}\right)_{\text{allowable}} = \left(\frac{L}{d}\right)_{\text{basic}} \times F_t \times F_c \times F_f \implies d_{\min} \ge \frac{\text{Span}}{\left(L/d\right)_{\text{allowable}}}" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-[#d8cebb]" />

      {/* ========================================================================= */}
      {/* SECTION 3: CONTROL OF CRACKING (CLAUSE 35.3.2, 43.1 & ANNEX F) */}
      {/* ========================================================================= */}
      <div className="space-y-6">
        <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">3</span>
          Control of Cracking (IS 456 Clause 35.3.2, 43.1 &amp; Annex F)
        </h4>

        {/* Significance and Mechanisms of Cracking */}
        <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-2.5">
          <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
            Significance &amp; Physical Mechanisms of Concrete Cracking:
          </h5>
          <p className="text-xs text-[#5a4030] leading-relaxed">
            Concrete has an extremely small ultimate tensile strain capacity—typically only <InlineMath math="0.0001" /> to <InlineMath math="0.0002" /> (<InlineMath math="0.01\% - 0.02\%" />). In contrast, high-yield steel reinforcement stretches to strains exceeding <InlineMath math="0.002" /> (<InlineMath math="0.2\%" />) before reaching its design yield threshold. Consequently, <strong>flexural tension cracking in concrete is completely inevitable under working loads</strong>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs pt-1">
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong className="text-amber-900 block">1. Aesthetic Distress:</strong>
              <span className="text-[11px] text-stone-600">Wide visible cracks alarm occupants and impair architectural finishes.</span>
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong className="text-rose-900 block">2. Steel Corrosion:</strong>
              <span className="text-[11px] text-stone-600">Open cracks allow moisture, oxygen, and carbon dioxide to reach bars, causing rust and spalling.</span>
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
              <strong className="text-cyan-900 block">3. Liquid Leakage:</strong>
              <span className="text-[11px] text-stone-600">Continuous cracks breach liquid containment in reservoirs, silos, and basements.</span>
            </div>
          </div>
        </div>

        {/* Permissible Crack Width Limits Table */}
        <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
          <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
            Permissible Surface Crack Width Limits (<InlineMath math="w_{\max}" />) [IS 456 Clause 35.3.2]:
          </h5>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border border-[#d8cebb]">
              <thead>
                <tr className="bg-[#ecdcb9]/60 text-[#3a2a1a]">
                  <th className="p-2.5 border border-[#d8cebb] font-bold">Exposure Condition</th>
                  <th className="p-2.5 border border-[#d8cebb] font-bold">Environmental Characteristics</th>
                  <th className="p-2.5 border border-[#d8cebb] font-bold text-center">Permissible Crack Width (<InlineMath math="w_{\max}" />)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d8cebb] text-[#5a4030]">
                <tr className="hover:bg-amber-50/40">
                  <td className="p-2.5 border border-[#d8cebb] font-bold text-emerald-900">Mild Exposure</td>
                  <td className="p-2.5 border border-[#d8cebb]">Concrete surfaces completely sheltered from weather or aggressive conditions (normal dry interior building frames).</td>
                  <td className="p-2.5 border border-[#d8cebb] font-bold text-center text-emerald-800 font-mono text-sm">
                    0.3 mm
                  </td>
                </tr>
                <tr className="hover:bg-amber-50/40">
                  <td className="p-2.5 border border-[#d8cebb] font-bold text-blue-900">Moderate Exposure</td>
                  <td className="p-2.5 border border-[#d8cebb]">Concrete surfaces exposed to severe rain, condensation, continuously under water, or buried in non-aggressive soil.</td>
                  <td className="p-2.5 border border-[#d8cebb] font-bold text-center text-blue-800 font-mono text-sm">
                    0.2 mm
                  </td>
                </tr>
                <tr className="hover:bg-amber-50/40">
                  <td className="p-2.5 border border-[#d8cebb] font-bold text-red-900">Severe / Very Severe / Extreme</td>
                  <td className="p-2.5 border border-[#d8cebb]">Concrete exposed to sea water spray, coastal marine atmosphere, de-icing salts, corrosive industrial fumes, or direct wave splash zones.</td>
                  <td className="p-2.5 border border-[#d8cebb] font-bold text-center text-red-800 font-mono text-sm">
                    0.1 mm
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Codal Detailing Rules for Crack Control (Indirect Method) */}
        <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
          <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
            Codal Detailing Rules for Crack Control (Indirect Method) [Clause 26.3]
          </h5>
          <p className="text-xs">
            In routine building design, direct crack width calculations are not mandated if the following indirect detailing rules are strictly enforced:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1.5">
              <strong className="text-[#3a2a1a] block">1. Minimum Tension Reinforcement:</strong>
              <div className="font-mono font-bold text-blue-900 text-center py-1 bg-stone-50 rounded">
                <InlineMath math="A_{st,\min} = \frac{0.85 b d}{f_y}" />
              </div>
              <p className="text-[11px] text-stone-600">
                Prevents sudden brittle snap upon initial tensile cracking by ensuring steel can carry the full cracking moment.
              </p>
            </div>

            <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1.5">
              <strong className="text-[#3a2a1a] block">2. Maximum Spacing of Reinforcement (Clause 26.3.2):</strong>
              <ul className="text-[11px] text-stone-600 space-y-1 list-disc list-inside">
                <li><strong>Main tension bars:</strong> <InlineMath math="\le 3d" /> or <InlineMath math="300\text{ mm}" /> (whichever is smaller).</li>
                <li><strong>Slab secondary / distribution bars:</strong> <InlineMath math="\le 5d" /> or <InlineMath math="450\text{ mm}" /> (whichever is smaller).</li>
              </ul>
            </div>

            <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1.5">
              <strong className="text-[#3a2a1a] block">3. Clear Distance Between Bars (Clause 26.3.1):</strong>
              <p className="text-[11px] text-stone-600">
                Must not be less than the diameter of the bar (<InlineMath math="\phi" />), nor less than nominal maximum aggregate size <InlineMath math="+ 5\text{ mm}" /> to ensure unhindered aggregate flow.
              </p>
            </div>

            <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1.5">
              <strong className="text-[#3a2a1a] block">4. Side Face Reinforcement for Deep Beams (Clause 26.5.1.3):</strong>
              <p className="text-[11px] text-stone-600">
                When overall depth <InlineMath math="D > 750\text{ mm}" /> (or <InlineMath math="D > 450\text{ mm}" /> under torsion), provide <InlineMath math="\ge 0.1\%" /> of web area distributed equally on two faces with spacing <InlineMath math="\le 300\text{ mm}" /> or <InlineMath math="b_w" />.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* CALCULATION OF DESIGN SURFACE CRACK WIDTH (ANNEX F) */}
        {/* ========================================================================= */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-900 font-bold text-xs">Annex F</span>
            <h5 className="font-bold text-sm text-[#3a2a1a] uppercase tracking-wide">
              Calculation of Design Surface Crack Width (<InlineMath math="W_{cr}" />) [IS 456 Annex F]
            </h5>
          </div>

          <p className="text-xs">
            When strict crack width limits are mandated (e.g. liquid-retaining tanks, aggressive marine structures), Annex F specifies the mathematical formulation for surface crack width:
          </p>

          <div className="p-4 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-inner text-center">
            <BlockMath math="W_{cr} = \frac{3 a_{cr} \varepsilon_m}{1 + 2 \left(\frac{a_{cr} - C_{\min}}{D - x}\right)}" />
            <p className="text-[11px] opacity-80 mt-1 font-mono">
              Governing IS 456:2000 Annex F formula for design surface crack width
            </p>
          </div>

          {/* Variables Definition */}
          <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
            <h6 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
              Definition of Terms &amp; Strain Mechanics:
            </h6>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 space-y-2">
                <div>
                  <strong className="text-rose-900 block"><InlineMath math="a_{cr}" /> (Critical Bar Distance):</strong>
                  <span className="text-[11px] text-stone-600">
                    Distance from the point considered on the concrete surface to the surface of the nearest longitudinal reinforcing bar.
                  </span>
                </div>
                <div>
                  <strong className="text-rose-900 block"><InlineMath math="C_{\min}" /> (Minimum Clear Cover):</strong>
                  <span className="text-[11px] text-stone-600">
                    Minimum clear concrete cover to the longitudinal tensile reinforcement.
                  </span>
                </div>
                <div>
                  <strong className="text-rose-900 block"><InlineMath math="D - x" /> (Tension Zone Depth):</strong>
                  <span className="text-[11px] text-stone-600">
                    Depth of the cracked tension zone below the neutral axis, where <InlineMath math="D" /> is overall beam depth and <InlineMath math="x" /> is neutral axis depth.
                  </span>
                </div>
              </div>

              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 space-y-2">
                <div>
                  <strong className="text-emerald-900 block"><InlineMath math="\varepsilon_m" /> (Average Stiffened Strain):</strong>
                  <span className="text-[11px] text-stone-600">
                    Average strain at the level considered, accounting for tension stiffening between cracks:
                  </span>
                  <div className="text-center font-mono font-bold text-emerald-950 py-0.5">
                    <InlineMath math="\varepsilon_m = \varepsilon_1 - \frac{b (D - x)(z - x)}{3 E_s A_{st} (d - x)}" />
                  </div>
                </div>
                <div>
                  <strong className="text-emerald-900 block"><InlineMath math="\varepsilon_1" /> (Extreme Soffit Strain):</strong>
                  <span className="text-[11px] text-stone-600">
                    Strain at the extreme tension fiber ignoring tension stiffening:
                  </span>
                  <div className="text-center font-mono font-bold text-emerald-950 py-0.5">
                    <InlineMath math="\varepsilon_1 = \left(\frac{D - x}{d - x}\right) \frac{f_s}{E_s}" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* CRACK WIDTH CROSS-SECTION & STRAIN DIAGRAM (VECTOR SVG) */}
          {/* ========================================================================= */}
          <div className="bg-[#18181b] p-5 md:p-6 rounded-2xl border border-neutral-800 shadow-xl space-y-4">
            <div className="text-center space-y-0.5">
              <h6 className="font-bold text-sm text-neutral-100 tracking-wide">
                Beam Cross-Section &amp; Crack Width Parameters (Annex F)
              </h6>
              <p className="text-[11px] text-neutral-400">
                Geometric variables <InlineMath math="b, D, d, x, C_{\min}, a_{cr}" /> and linear flexural strain profile
              </p>
            </div>

            <svg viewBox="0 0 760 420" className="w-full h-auto bg-[#09090b] rounded-xl border border-neutral-800 p-2">
              <defs>
                <marker id="arrowWhiteDim" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#a1a1aa" />
                </marker>
                <marker id="arrowWhiteDimRev" markerWidth="6" markerHeight="6" refX="2" refY="3" orient="auto">
                  <polygon points="6 0, 0 3, 6 6" fill="#a1a1aa" />
                </marker>
                <marker id="arrowRoseDim" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f43f5e" />
                </marker>
              </defs>

              {/* ================================================================= */}
              {/* LEFT: BEAM CROSS SECTION */}
              {/* ================================================================= */}
              {/* Beam Body */}
              <rect x="80" y="60" width="220" height="280" fill="#27272a" stroke="#a1a1aa" strokeWidth="2.5" rx="4" />
              
              {/* Stirrup Cage */}
              <rect x="98" y="78" width="184" height="244" fill="none" stroke="#e4e4e7" strokeWidth="2" strokeDasharray="6,4" rx="3" />

              {/* Compression Rebars (Top) */}
              <circle cx="120" cy="98" r="8" fill="#60a5fa" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="260" cy="98" r="8" fill="#60a5fa" stroke="#ffffff" strokeWidth="1.5" />
              <text x="190" y="103" fontSize="10" fill="#93c5fd" textAnchor="middle" fontFamily="sans-serif">2-T12 (Asc)</text>

              {/* Tension Rebars (Bottom) */}
              <circle cx="120" cy="302" r="11" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
              <circle cx="190" cy="302" r="11" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
              <circle cx="260" cy="302" r="11" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />

              {/* Neutral Axis (NA) Dash-Dot Line */}
              <line x1="50" y1="160" x2="330" y2="160" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8,4,2,4" />
              <text x="50" y="152" fontSize="11" fontWeight="bold" fill="#fbbf24" textAnchor="start" fontFamily="sans-serif">
                Neutral Axis (N.A.)
              </text>

              {/* Cracked Tension Zone Shading */}
              <rect x="80" y="160" width="220" height="180" fill="#f43f5e" opacity="0.08" />

              {/* Tension Face / Soffit Point P (Midway crack location) */}
              <circle cx="155" cy="340" r="5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
              <text x="155" y="360" fontSize="11" fontWeight="bold" fill="#fda4af" textAnchor="middle" fontFamily="sans-serif">
                Point P (Critical Crack)
              </text>

              {/* Vector line for a_cr from Point P to bar surface */}
              <line x1="155" y1="340" x2="130" y2="310" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arrowRoseDim)" />
              <text x="125" y="335" fontSize="12" fontWeight="bold" fill="#f43f5e" fontFamily="sans-serif">
                a_cr
              </text>

              {/* Dimension: Beam Width b */}
              <line x1="80" y1="35" x2="300" y2="35" stroke="#a1a1aa" strokeWidth="1.5" markerStart="url(#arrowWhiteDimRev)" markerEnd="url(#arrowWhiteDim)" />
              <text x="190" y="27" fontSize="13" fontWeight="bold" fill="#e4e4e7" textAnchor="middle" fontFamily="sans-serif">
                Width b = 250 mm
              </text>

              {/* Dimension: Overall Depth D */}
              <line x1="320" y1="60" x2="320" y2="340" stroke="#a1a1aa" strokeWidth="1.5" markerStart="url(#arrowWhiteDimRev)" markerEnd="url(#arrowWhiteDim)" />
              <text x="330" y="205" fontSize="13" fontWeight="bold" fill="#e4e4e7" fontFamily="sans-serif">
                Overall Depth D
              </text>

              {/* Dimension: NA Depth x */}
              <line x1="365" y1="60" x2="365" y2="160" stroke="#fbbf24" strokeWidth="1.5" markerStart="url(#arrowWhiteDimRev)" markerEnd="url(#arrowWhiteDim)" />
              <text x="375" y="115" fontSize="12" fontWeight="bold" fill="#fbbf24" fontFamily="sans-serif">
                NA depth x
              </text>

              {/* Dimension: Tension zone (D - x) */}
              <line x1="365" y1="160" x2="365" y2="340" stroke="#f87171" strokeWidth="1.5" markerStart="url(#arrowWhiteDimRev)" markerEnd="url(#arrowWhiteDim)" />
              <text x="375" y="255" fontSize="12" fontWeight="bold" fill="#f87171" fontFamily="sans-serif">
                (D - x)
              </text>

              {/* Dimension: Clear Cover C_min */}
              <line x1="285" y1="313" x2="285" y2="340" stroke="#38bdf8" strokeWidth="1.5" markerStart="url(#arrowWhiteDimRev)" markerEnd="url(#arrowWhiteDim)" />
              <text x="295" y="332" fontSize="10" fontWeight="bold" fill="#38bdf8" fontFamily="sans-serif">
                C_min
              </text>

              {/* ================================================================= */}
              {/* RIGHT: STRAIN DISTRIBUTION DIAGRAM */}
              {/* ================================================================= */}
              {/* Vertical Baseline (Strain = 0) */}
              <line x1="560" y1="50" x2="560" y2="360" stroke="#71717a" strokeWidth="2" />
              <text x="560" y="38" fontSize="12" fontWeight="bold" fill="#a1a1aa" textAnchor="middle" fontFamily="sans-serif">
                Strain Baseline (ε = 0)
              </text>

              {/* Top Compression Strain (ε_c) */}
              <line x1="560" y1="60" x2="490" y2="60" stroke="#60a5fa" strokeWidth="2.5" />
              <polygon points="560,60 490,60 560,160" fill="#3b82f6" opacity="0.3" />
              <line x1="490" y1="60" x2="560" y2="160" stroke="#60a5fa" strokeWidth="2.5" />
              <text x="475" y="65" fontSize="11" fontWeight="bold" fill="#60a5fa" textAnchor="end" fontFamily="sans-serif">
                ε_c (Compression)
              </text>

              {/* Bottom Tension Strain Profile */}
              {/* Strain at Steel Level (ε_s) */}
              <line x1="560" y1="302" x2="655" y2="302" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3,3" />
              <circle cx="655" cy="302" r="4" fill="#f43f5e" />
              <text x="665" y="306" fontSize="11" fontWeight="bold" fill="#f43f5e" fontFamily="sans-serif">
                ε_s (Steel level)
              </text>

              {/* Extreme Tension Fiber Strain (ε_1) */}
              <line x1="560" y1="340" x2="685" y2="340" stroke="#e11d48" strokeWidth="2.5" />
              <polygon points="560,160 685,340 560,340" fill="#ef4444" opacity="0.25" />
              <line x1="560" y1="160" x2="685" y2="340" stroke="#ef4444" strokeWidth="2.5" />
              <text x="695" y="344" fontSize="12" fontWeight="bold" fill="#ef4444" fontFamily="sans-serif">
                ε_1 (Extreme tension soffit)
              </text>

              {/* Average Strain ε_m label */}
              <line x1="640" y1="330" x2="640" y2="360" stroke="#fbbf24" strokeWidth="1.5" />
              <text x="640" y="375" fontSize="10.5" fontWeight="bold" fill="#fbbf24" textAnchor="middle" fontFamily="sans-serif">
                ε_m (Stiffened average)
              </text>
            </svg>

            <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-xs text-neutral-300">
              <strong className="text-amber-400 block mb-1">Annex F Crack Width Physics:</strong>
              <p className="text-[11px] leading-relaxed text-neutral-400">
                The crack width <InlineMath math="W_{cr}" /> is directly proportional to <InlineMath math="a_{cr}" /> (distance to closest bar) and average tensile strain <InlineMath math="\varepsilon_m" />, but decreases as clear cover <InlineMath math="C_{\min}" /> is minimized relative to depth <InlineMath math="D - x" />. Hence, <strong>providing closely spaced smaller diameter bars</strong> yields significantly narrower, hair-line cracks compared to using fewer large-diameter bars!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceabilityLSMSection;
