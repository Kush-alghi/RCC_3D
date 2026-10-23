import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Bookmark,
  ShieldAlert,
  Maximize2,
  X,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';

export const EarthquakeDuctileChapterSection: React.FC = () => {
  // Lightbox modal state for full-screen figure inspection
  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
    caption: string;
    notes?: string[];
  } | null>(null);

  // Active failure mode detail tab
  const [selectedFailureMode, setSelectedFailureMode] = useState<number>(0);

  const failureModes = [
    {
      title: 'Soft / Weak Storey Mechanism',
      badge: 'Stiffness & Strength Discontinuity',
      description:
        'Commonly occurs in buildings with open ground storeys (pilotis/stilt floors for parking or commercial lobbies with large glass fronts) without masonry infill walls.',
      behavior:
        'While upper infill-braced storeys behave almost as rigid boxes, lateral displacement concentrates almost entirely in the flexible ground storey. The extreme drift causes plastic hinges at the top and bottom of all ground columns simultaneously, triggering total pancake collapse.',
      isCodeClause: 'IS 1893:2016 Cl. 7.10 requires columns of soft storeys to be designed for 2.5 times the unmagnified storey shear and moments.',
      remedy: 'Provide RC structural shear walls, steel diagonal bracing, or stiff column pedestals across the stilt level.'
    },
    {
      title: 'Twisting / Torsional Irregularity',
      badge: 'Asymmetric Lateral Stiffness',
      description:
        'Occurs when the Center of Mass (CM) does not coincide with the Center of Rigidity / Stiffness (CR), such as in L-shaped, C-shaped buildings or asymmetric shear wall arrangements.',
      behavior:
        'Lateral seismic forces acting through the CM induce an eccentric torsional moment (Mt = V · e) about the CR, forcing the building to rotate horizontally. Corner and perimeter columns furthest from CR suffer magnified shear and drift demands.',
      isCodeClause: 'IS 1893:2016 Cl. 7.9 requires structural layout to minimize eccentricity and design for design eccentricity e_di = 1.5 e_si + 0.05 b_i.',
      remedy: 'Symmetrize shear walls and frame elements; introduce structural separation joints in irregular geometries.'
    },
    {
      title: 'Short Column Effect (Captive Columns)',
      badge: 'Brittle Shear Distress',
      description:
        'Arises when columns have unequal clear heights, such as columns along sloping terrain, mezzanine floors, or columns restricted by partial-height masonry infill walls (e.g., ribbon windows / ventilators).',
      behavior:
        'Lateral stiffness of a column is inversely proportional to the cube of its clear height (k ∝ 1/h³). The shortened column attracts huge lateral shear forces (V = (M_top + M_bot)/h) far exceeding its shear capacity, resulting in sudden, explosive diagonal shear rupture.',
      isCodeClause: 'IS 13920:2016 Cl. 7.6.2 dictates special confining hoops over the entire height of captive/short columns.',
      remedy: 'Physically isolate partial infill masonry from columns with compressible joints, or provide ductile confinement hoops across the full clear height.'
    },
    {
      title: 'Beam-Column Joint Shear Failure',
      badge: 'Panel Zone Core Crushing',
      description:
        'Occurs within the intersection core where longitudinal beam and column bars cross.',
      behavior:
        'Cyclic frame sway produces extreme horizontal and vertical shear forces in the joint panel zone (V_jh = T_b + C_b\' - V_col). Without closely spaced internal ties, diagonal tension cracking forms an "X" pattern, spalling the joint concrete and destroying the core load path.',
      isCodeClause: 'IS 13920:2016 Cl. 8 specifies horizontal shear confinement ties inside the joint core and limits nominal shear stress τ_v ≤ 1.2 √fck (for confined joints).',
      remedy: 'Continue horizontal column confining ties uninterrupted right through the joint core and ensure full 90° hooks turned into the core.'
    },
    {
      title: 'Strong Beam – Weak Column Mechanism',
      badge: 'Dangerous Storey Collapse',
      description:
        'Occurs when beams have greater flexural moment capacities than intersecting columns at beam-column junctions.',
      behavior:
        'Columns yield in flexure prior to beams, causing plastic hinges to form at the tops and bottoms of all columns in a single storey. This creates a multi-storey kinematic mechanism leading to brittle collapse under gravity loads.',
      isCodeClause: 'IS 13920:2016 Cl. 7.2.1 mandates the Strong Column - Weak Beam rule: ∑M_col ≥ 1.25 ∑M_beam at all framing joints.',
      remedy: 'Design columns with adequate reinforcement and cross-sectional depth to guarantee flexural capacity surpasses adjacent beam capacities.'
    },
    {
      title: 'Inadequate Confinement & Longitudinal Rebar Buckling',
      badge: 'Brittle Compression Failure',
      description:
        'Caused by widely spaced column ties with 90° open hooks that unbend under cyclic compression and seismic shock.',
      behavior:
        'During cyclic shaking, unconfined cover concrete spalls rapidly. Without close lateral restraint, the main longitudinal vertical bars buckle outwards under high axial compressive loads, causing sudden catastrophic loss of vertical capacity.',
      isCodeClause: 'IS 13920:2016 Cl. 7.6 requires 135° seismic hooks with 10db extension and confining tie spacing ≤ min(b/4, 6db, 100 mm).',
      remedy: 'Provide 135° seismic hooks with minimum 10-diameter extensions and close hoop spacing in all designated end confinement zones.'
    },
    {
      title: 'Pounding Failure (Adjacent Buildings)',
      badge: 'Impact Collisions',
      description:
        'Occurs between adjacent buildings built with insufficient separation gaps when their floor heights or dynamic sway periods differ.',
      behavior:
        'Under cyclic ground motion, adjacent buildings vibrate out of phase and collide violently. Severe local impact destroys floor slabs and crushes columns at the contact points.',
      isCodeClause: 'IS 1893:2016 Cl. 7.11.3 requires minimum separation gap R · (Δ1 + Δ2) between adjacent buildings.',
      remedy: 'Provide adequate seismic expansion/separation joints between adjacent structures based on calculated maximum roof displacements.'
    },
    {
      title: 'Shear Wall Boundary Element Crushing',
      badge: 'Slender Wall Failure',
      description:
        'Occurs at the extreme edges (boundary elements) of slender RC structural shear walls resisting intense lateral seismic overturning moments.',
      behavior:
        'Reversed cyclic bending creates severe tension yielding followed by high compressive strain at the wall edges, leading to concrete crushing, bar buckling, and diagonal web shearing.',
      isCodeClause: 'IS 13920:2016 Cl. 10.4 enforces specially confined boundary elements with hoops along wall extremities.',
      remedy: 'Detail ductile boundary elements with closely spaced seismic confinement cages at wall ends.'
    }
  ];

  return (
    <div className="space-y-12 text-[#3a2a1a]">
      {/* ========================================================================= */}
      {/* CHAPTER HEADER */}
      {/* ========================================================================= */}
      <div className="border-b-2 border-[#b89a68] pb-5">
        <div className="flex items-center gap-2 text-amber-800 text-xs font-mono uppercase tracking-widest mb-1.5">
          <Bookmark className="w-4 h-4 text-amber-700" />
          <span>IS 1893:2016 &bull; IS 13920:2016 &bull; Chapter 9 Seismic Design</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-[#2c1d11] tracking-tight flex items-center gap-3">
          <Activity className="w-7 h-7 text-amber-700 shrink-0" />
          Chapter 9: Earthquake Resistant Buildings &amp; Ductile Detailing
        </h1>
        <p className="text-xs md:text-sm text-[#7a5a3a] mt-2 italic font-serif leading-relaxed">
          Dynamic Ground Shaking, Seismic Failure Modes, Energy Dissipation Mechanisms, 
          Strong Column – Weak Beam Philosophy, Strength vs. Ductility Matrix, IS 13920 Codal Provisions, 
          and Complete Seismic Design Flowchart.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 1. EARTHQUAKE CAUSES & BEHAVIOR OF RCC STRUCTURES */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            1
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Earthquake Causes &amp; Dynamic Behavior of RCC Structures
          </h2>
        </div>

        {/* Intro Banner */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            During an earthquake, seismic waves transmit rapid ground accelerations into building foundations. 
            Because buildings possess mass and inertia, the structure naturally resists this acceleration, generating 
            transient <strong>dynamic inertial forces</strong> that cause cyclic lateral sway, inter-storey distortions, 
            and severe reversible shear-flexural stresses.
          </p>
        </div>

        {/* 1.A Causes of Damage */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            A. Primary Dynamic Actions Causing Damage in RCC Structures
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-[#3a2a1a] text-xs">1. Inertial Forces</strong>
                <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">F = m · a</span>
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                By Newton's second law, lateral shaking creates internal inertial forces proportional to structural mass. 
                Lighter structures develop significantly lower seismic demands.
              </p>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-[#3a2a1a] text-xs">2. Base Shear (<InlineMath math="V_b" />)</strong>
                <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">V_b = A_h · W</span>
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Total design lateral force acting at the base of the structure, computed from seismic zone factor <InlineMath math="Z" />, 
                importance <InlineMath math="I" />, response reduction <InlineMath math="R" />, and spectral acceleration <InlineMath math="S_a/g" />.
              </p>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-[#3a2a1a] text-xs">3. Storey Shear &amp; Drift</strong>
                <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">Δ_i ≤ 0.004 h_i</span>
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Relative lateral displacement between adjacent floor levels. Excessive inter-storey drift damages architectural finishes 
                and destabilizes vertical load-bearing columns.
              </p>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-[#3a2a1a] text-xs">4. Torsional Moments</strong>
                <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">e = |CM - CR|</span>
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Twisting moments induced when the building's Center of Mass (CM) does not coincide with its Center of Rigidity (CR), 
                imposing high shear demands on perimeter columns.
              </p>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-[#3a2a1a] text-xs">5. P-Δ Secondary Effects</strong>
                <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded"><InlineMath math="M_{P\Delta} = P \cdot \Delta" /></span>
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                When a building sways laterally by <InlineMath math="\Delta" />, vertical gravity dead loads <InlineMath math="P" /> generate 
                secondary overturning moments, exacerbating column stresses and reducing overall stability.
              </p>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#cdc0aa] space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-[#3a2a1a] text-xs">6. Cyclic Load Reversals</strong>
                <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">± M_u, ± V_u</span>
              </div>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Earthquake ground shaking oscillates cyclically back and forth. Moments and shears alternate directions within fractions 
                of a second, degrading bond and concrete strength.
              </p>
            </div>
          </div>
        </div>

        {/* 1.B Structural Response Under Cyclic Loading */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            B. Structural Response &amp; Element Behavior Under Earthquake Shaking
          </h3>

          <div className="space-y-3 text-xs text-[#5a4030]">
            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <strong className="text-[#3a2a1a] block text-xs">1. Swaying of RC Frame &amp; Infill Wall Action:</strong>
              <p className="text-[11px] leading-relaxed">
                As the bare frame deflects laterally, unreinforced masonry infill panels act as diagonal compression struts. 
                This alters the structural stiffness, shortens natural vibration periods, and attracts localized shear spikes 
                until the masonry cracks and degrades into a soft frame.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
              <strong className="text-[#3a2a1a] block text-xs">2. Formation of Plastic Hinges (Strong Column – Weak Beam Principle):</strong>
              <p className="text-[11px] leading-relaxed">
                To maximize energy dissipation, structural frames must be proportioned such that <strong>plastic hinges form in beams 
                before columns</strong>. If hinges form at the tops and bottoms of all columns in a storey, an unstable storey collapse 
                mechanism forms. Beam hinge formation allows stable yielding across the entire height of the frame.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
                <strong className="text-[#3a2a1a] block text-xs">3. Beam Cyclic Behavior:</strong>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Beams yield in flexure near support faces. Under sway in one direction, top reinforcement yields in tension; when 
                  the sway reverses, the bottom steel yields in tension. This cyclic action opens and closes wide flexural cracks.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
                <strong className="text-[#3a2a1a] block text-xs">4. Column Critical Vulnerabilities:</strong>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Columns carry sustained high gravity compression loads <InlineMath math="P" /> along with cyclic bending moments. 
                  High compressive strains can crush unconfined concrete, cause longitudinal rebar to buckle, or trigger brittle shear rupture.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
                <strong className="text-[#3a2a1a] block text-xs">5. Beam-Column Joint Panel Zone:</strong>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Joints experience severe intersecting horizontal and vertical shear stresses (<InlineMath math="V_{jh}" />), 
                  diagonal tension cracking, and rebar bond pull-out slip, demanding special confining steel hoops.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] space-y-1">
                <strong className="text-[#3a2a1a] block text-xs">6. Rigid Diaphragm Action &amp; Energy Dissipation:</strong>
                <p className="text-[11px] text-[#6a5040] leading-relaxed">
                  Reinforced concrete floor and roof slabs act as rigid in-plane diaphragms, transferring inertial lateral loads 
                  proportionally to vertical frames and shear walls. Energy is dissipated through hysteretic steel yielding, 
                  aggregate interlock, and material damping.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FIGURE 1: Strong Column - Weak Beam & Joint Failure Diagram */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Figure 1 • Seismic Mechanism Blueprint
                </span>
                <span className="text-xs text-stone-400">Plastic Hinge Yielding &amp; Joint Shear Failure</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Strong Column – Weak Beam vs. Beam-Column Joint Shear Failure
              </h3>
            </div>
            <button
              onClick={() =>
                setActiveModalImage({
                  src: '/assets/aistudio/image_04df653a.png',
                  title: 'Figure 1: Strong Column – Weak Beam vs. Beam-Column Joint Failure',
                  caption: 'Left: Strong Column – Weak Beam design where plastic hinges form cleanly in the beams near the column faces, keeping the column core elastic and vertical load paths safe. Right: Beam-Column Joint Failure under horizontal and vertical shear forces, leading to severe diagonal "X" shear cracking in the unconfined core.',
                  notes: [
                    'Strong Column – Weak Beam: Flexural yielding occurs in beams adjacent to the column face. Column core remains uncrushed to carry gravity axial load.',
                    'Ductile Energy Dissipation: Beam hinges absorb and dissipate earthquake shock energy via cyclic rebar yielding.',
                    'Joint Shear Demand: Under lateral sway, tensile steel on one side and compressive steel on the other inject intense shear V_jh into the core.',
                    'Diagonal "X" Cracks: Intersecting shear forces produce diagonal tension failure in unconfined joint cores.',
                    'Codal Mandate (IS 13920 Cl. 7.2.1): ∑M_col ≥ 1.25 ∑M_beam to guarantee weak beam-strong column hierarchy.'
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
                src: '/assets/aistudio/image_04df653a.png',
                title: 'Figure 1: Strong Column – Weak Beam vs. Beam-Column Joint Failure',
                caption: 'Left: Strong Column – Weak Beam design where plastic hinges form cleanly in the beams near the column faces, keeping the column core elastic and vertical load paths safe. Right: Beam-Column Joint Failure under horizontal and vertical shear forces, leading to severe diagonal "X" shear cracking in the unconfined core.',
                notes: [
                  'Strong Column – Weak Beam: Flexural yielding occurs in beams adjacent to the column face. Column core remains uncrushed to carry gravity axial load.',
                  'Ductile Energy Dissipation: Beam hinges absorb and dissipate earthquake shock energy via cyclic rebar yielding.',
                  'Joint Shear Demand: Under lateral sway, tensile steel on one side and compressive steel on the other inject intense shear V_jh into the core.',
                  'Diagonal "X" Cracks: Intersecting shear forces produce diagonal tension failure in unconfined joint cores.',
                  'Codal Mandate (IS 13920 Cl. 7.2.1): ∑M_col ≥ 1.25 ∑M_beam to guarantee weak beam-strong column hierarchy.'
                ]
              })
            }
          >
            <img
              src="/assets/aistudio/image_04df653a.png"
              alt="Figure 1: Strong Column – Weak Beam vs. Beam-Column Joint Failure"
              className="w-full max-w-2xl h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-amber-200 text-xs sm:text-sm font-bold gap-2">
              <Maximize2 className="w-5 h-5" /> Click to view high-resolution diagram lightbox
            </div>
          </div>
          <p className="text-xs text-stone-400 italic text-center">
            Figure 1: Contrast between desirable flexural yielding in beams (left) and catastrophic diagonal X-cracking shear failure inside an unconfined beam-column joint (right)
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. TYPICAL FAILURE MODES IN EARTHQUAKE CONDITIONS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            2
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Typical Failure Modes in RCC Buildings Under Earthquake Conditions
          </h2>
        </div>

        {/* Failure mode tabs */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wider">
              Common Seismic Structural Failure Types (Select to Inspect Codal Remedies)
            </span>
            <span className="text-[10px] font-mono text-[#7a5a3a]">
              {selectedFailureMode + 1} of {failureModes.length}
            </span>
          </div>

          {/* Quick Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {failureModes.map((mode, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedFailureMode(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedFailureMode === idx
                    ? 'bg-amber-800 text-white shadow-xs'
                    : 'bg-white border border-[#cdc0aa] text-[#5a4030] hover:bg-amber-50'
                }`}
              >
                {idx + 1}. {mode.title.split(' ')[0]} {mode.title.split(' ')[1] || ''}
              </button>
            ))}
          </div>

          {/* Detailed Selected Card */}
          <div className="p-4 bg-white rounded-xl border border-amber-900/20 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ebdccb] pb-2">
              <h3 className="font-bold text-sm sm:text-base text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                {failureModes[selectedFailureMode].title}
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-100 text-red-900 self-start sm:self-auto">
                {failureModes[selectedFailureMode].badge}
              </span>
            </div>

            <p className="text-xs text-[#5a4030] leading-relaxed font-medium">
              {failureModes[selectedFailureMode].description}
            </p>

            <div className="p-3 bg-[#fdfaf7] rounded-lg border border-[#e5d8c5] text-xs space-y-1">
              <strong className="text-[#3a2a1a] block text-[11px] uppercase tracking-wide">
                Structural Failure Mechanism:
              </strong>
              <p className="text-[#6a5040] text-[11px] leading-relaxed">
                {failureModes[selectedFailureMode].behavior}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-amber-50/80 rounded-lg border border-amber-200">
                <strong className="text-amber-950 block text-[11px] font-bold">
                  Codal Requirement:
                </strong>
                <p className="text-amber-900 text-[11px] mt-0.5">
                  {failureModes[selectedFailureMode].isCodeClause}
                </p>
              </div>

              <div className="p-2.5 bg-emerald-50/80 rounded-lg border border-emerald-200">
                <strong className="text-emerald-950 block text-[11px] font-bold">
                  Engineering Preventive Remedy:
                </strong>
                <p className="text-emerald-900 text-[11px] mt-0.5">
                  {failureModes[selectedFailureMode].remedy}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SEISMIC DESIGN PHILOSOPHY (IS 1893) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            3
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Seismic Design Philosophy (IS 1893:2016)
          </h2>
        </div>

        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <p className="text-xs md:text-sm text-[#5a4030] leading-relaxed">
            Because severe earthquakes occur very infrequently during the design life of a structure, 
            designing a building to remain completely elastic without any damage during the maximum conceivable shaking 
            is economically unaffordable. Therefore, IS 1893:2016 adopts a <strong>multi-tier performance-based philosophy</strong>:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-emerald-950 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>1. Minor / Frequent Shaking</span>
              </div>
              <p className="text-[11px] text-emerald-900 leading-relaxed">
                The structure must remain fully <strong>elastic</strong>. No damage should occur to either primary structural members 
                or architectural non-structural components.
              </p>
            </div>

            <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-amber-950 font-bold text-xs uppercase">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                <span>2. Moderate / Occasional Shaking</span>
              </div>
              <p className="text-[11px] text-amber-900 leading-relaxed">
                Main vertical structural members (columns, shear walls) must experience no damage. Secondary framing and non-structural elements 
                may sustain minor, economically repairable cracks.
              </p>
            </div>

            <div className="p-4 bg-red-50/80 border border-red-200 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-red-950 font-bold text-xs uppercase">
                <ShieldAlert className="w-4 h-4 text-red-700" />
                <span>3. Severe / Rare Shaking (MCE)</span>
              </div>
              <p className="text-[11px] text-red-900 leading-relaxed">
                The structure may sustain extensive structural and plastic damage, but it <strong>MUST NOT COLLAPSE</strong>. 
                The supreme objective is <strong>Life Safety</strong>: allowing all building occupants to evacuate unharmed.
              </p>
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-[#cdc0aa] text-xs space-y-1">
            <span className="font-bold text-[#3a2a1a] block text-xs">Response Reduction Factor (<InlineMath math="R" />):</span>
            <p className="text-[11px] text-[#6a5040] leading-relaxed">
              In IS 1893, the elastic lateral seismic force is reduced by factor <InlineMath math="R" /> (<InlineMath math="R=5" /> for Special Moment Resisting Frames (SMRF) 
              with ductile detailing per IS 13920, and <InlineMath math="R=3" /> for Ordinary Moment Resisting Frames (OMRF)). 
              The factor <InlineMath math="R" /> directly relies on the structure's ability to undergo extensive, ductile plastic deformations!
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. STRENGTH VS. DUCTILITY CONSIDERATIONS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            4
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Strength vs. Ductility Considerations (IS 13920)
          </h2>
        </div>

        {/* Strength vs Ductility Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Design for Strength */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-amber-100 pb-2">
              <h3 className="font-bold text-amber-950 uppercase text-xs">
                A. Design for Strength
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-stone-200 text-stone-800 font-bold">
                Resistance Capacity
              </span>
            </div>

            <p className="text-[11px] text-[#5a4030] leading-relaxed">
              <strong>Definition:</strong> The capacity of a structure or member to safely resist applied gravity and lateral loads 
              without exceeding permissible stresses or ultimate failure thresholds.
            </p>

            <div className="space-y-1 text-[11px] text-[#6a5040]">
              <p>• <strong>Primary Objectives:</strong> Resist static dead/live loads and seismic inertia forces without section crushing.</p>
              <p>• <strong>Controlling Factors:</strong> Concrete compressive strength (<InlineMath math="f_{ck}" />), rebar yield strength (<InlineMath math="f_y" />), cross-sectional geometry (<InlineMath math="b \times D" />), and construction workmanship.</p>
              <p>• <strong>Limitations:</strong> Designing purely for elastic strength without ductile detailing is both economically infeasible and dangerous, as actual earthquake forces during unexpected severe shocks can overwhelm elastic capacities.</p>
            </div>
          </div>

          {/* Design for Ductility */}
          <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-amber-100 pb-2">
              <h3 className="font-bold text-amber-950 uppercase text-xs">
                B. Design for Ductility (IS 13920)
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-200 text-amber-900 font-bold">
                Inelastic Deformation
              </span>
            </div>

            <p className="text-[11px] text-[#5a4030] leading-relaxed">
              <strong>Definition:</strong> The ability of a structure or component to undergo large plastic deformations 
              beyond its initial yield point without a significant drop in its load-carrying capacity.
            </p>

            <div className="bg-[#3a2a1a] text-[#f5f0e8] p-2.5 rounded-lg text-center font-mono text-xs">
              <BlockMath math="\text{Ductility Factor } (\mu) = \frac{\Delta_u}{\Delta_y} \qquad \mu_\phi = \frac{\phi_u}{\phi_y}" />
            </div>

            <p className="text-[10px] text-[#7a5a3a]">
              where <InlineMath math="\Delta_u" /> = ultimate displacement at failure, <InlineMath math="\Delta_y" /> = yield displacement, 
              and <InlineMath math="\phi" /> denotes section curvature.
            </p>
          </div>
        </div>

        {/* FACTORS AFFECTING DUCTILITY MATRIX */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            Key Parameters Affecting Structural Ductility
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* INCREASES WITH */}
            <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-2.5">
              <span className="font-bold text-emerald-950 uppercase text-xs flex items-center gap-2 border-b border-emerald-200 pb-1">
                <TrendingUp className="w-4 h-4 text-emerald-700" />
                Ductility INCREASES With:
              </span>
              <ul className="space-y-1.5 text-[11px] text-emerald-900">
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-700 font-bold">&bull;</span>
                  <span><strong>High Lateral Confinement:</strong> Closely spaced closed hoops/ties restrain core concrete and prevent bar buckling.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-700 font-bold">&bull;</span>
                  <span><strong>Lower Tension Steel Ratio (<InlineMath math="p_t < p_{t,\max}" />):</strong> Ensures steel yields significantly before concrete reaches its ultimate strain.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-700 font-bold">&bull;</span>
                  <span><strong>Higher Concrete Grades (<InlineMath math="f_{ck} \ge 20\text{--}25\text{ MPa}" />):</strong> Delays compressive crushing of the compression zone.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-700 font-bold">&bull;</span>
                  <span><strong>Compression Steel (<InlineMath math="A_{sc}" />):</strong> Doubly reinforced sections reduce neutral axis depth and raise curvature ductility.</span>
                </li>
              </ul>
            </div>

            {/* DECREASES WITH */}
            <div className="p-4 bg-red-50/80 border border-red-200 rounded-xl space-y-2.5">
              <span className="font-bold text-red-950 uppercase text-xs flex items-center gap-2 border-b border-red-200 pb-1">
                <AlertTriangle className="w-4 h-4 text-red-700" />
                Ductility DECREASES With:
              </span>
              <ul className="space-y-1.5 text-[11px] text-red-900">
                <li className="flex items-start gap-1.5">
                  <span className="text-red-700 font-bold">&bull;</span>
                  <span><strong>High Axial Compression Ratio (<InlineMath math="P / (f_{ck} A_g) > 0.4" />):</strong> High compression accelerates brittle core crushing.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-700 font-bold">&bull;</span>
                  <span><strong>Over-Reinforced Sections:</strong> Brittle concrete crushes suddenly before steel yields, causing zero plastic warning.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-700 font-bold">&bull;</span>
                  <span><strong>Inadequate Development Length (<InlineMath math="L_d" />):</strong> Bar pull-out or bond slip prevents rebar from developing full yield strength.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-700 font-bold">&bull;</span>
                  <span><strong>High Steel Yield Strength with Low Elongation:</strong> Brittle rebar fractures prematurely under cyclic strain reversals.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. REQUIREMENTS FOR GOOD DUCTILE DETAILING (IS 13920:2016) */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            5
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Requirements for Good Ductile Detailing (IS 13920:2016)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* A. Ductile Materials */}
          <div className="p-4 bg-[#fcfaf7] border border-[#d8cebb] rounded-xl space-y-2">
            <h3 className="font-bold text-amber-950 uppercase text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              A. Ductile Materials (IS 13920 Cl. 5)
            </h3>
            <p className="text-[11px] text-[#5a4030] leading-relaxed">
              Use exclusively ductile steel (e.g., <strong>Fe 415D or Fe 500D</strong>) with high uniform elongation (<InlineMath math="\ge 14.5\%" />). 
              The ultimate tensile strength to yield strength ratio must satisfy:
            </p>
            <div className="p-2 bg-amber-50 rounded text-center font-mono font-bold text-xs">
              <InlineMath math="\frac{f_u}{f_y} \ge 1.15 \qquad \text{and} \qquad f_{y,\text{actual}} \le f_{y,\text{nominal}} + 20\%" />
            </div>
            <p className="text-[10px] text-[#7a5a3a]">
              Minimum concrete grade: <InlineMath math="f_{ck} \ge 20\text{ MPa}" /> (buildings <InlineMath math="\le 15\text{ m}" />) or <InlineMath math="\ge 25\text{ MPa}" /> for taller structures.
            </p>
          </div>

          {/* B. Rebar Congestion & Spacing Control */}
          <div className="p-4 bg-[#fcfaf7] border border-[#d8cebb] rounded-xl space-y-2">
            <h3 className="font-bold text-amber-950 uppercase text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              B. Congestion &amp; Spacing Control
            </h3>
            <p className="text-[11px] text-[#5a4030] leading-relaxed">
              Maintain clear spacing between bars <InlineMath math="\ge \max(\phi_{\text{bar}}, 25\text{ mm}, \text{agg size} + 5\text{ mm})" />. 
              Avoid grouping splices in congested zones to guarantee thorough concrete vibration and aggregate compaction.
            </p>
          </div>

          {/* C. Strong Column - Weak Beam Capacity */}
          <div className="p-4 bg-[#fcfaf7] border border-[#d8cebb] rounded-xl space-y-2">
            <h3 className="font-bold text-amber-950 uppercase text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              C. Strong Column – Weak Beam Capacity (Cl. 7.2.1)
            </h3>
            <p className="text-[11px] text-[#5a4030] leading-relaxed">
              To enforce beam flexural yielding and prevent storey column collapse, the sum of nominal flexural capacities of columns must exceed:
            </p>
            <div className="p-2 bg-[#3a2a1a] text-[#f5f0e8] rounded text-center font-mono text-xs">
              <InlineMath math="\sum M_{\text{col}} \ge 1.25 \sum M_{\text{beam}}" />
            </div>
            <p className="text-[10px] text-[#7a5a3a]">
              Evaluated at each beam-column connection for moments acting along the considered principal axis.
            </p>
          </div>

          {/* D. Capacity Design for Shear */}
          <div className="p-4 bg-[#fcfaf7] border border-[#d8cebb] rounded-xl space-y-2">
            <h3 className="font-bold text-amber-950 uppercase text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              D. Capacity Design for Shear (Cl. 6.3.3)
            </h3>
            <p className="text-[11px] text-[#5a4030] leading-relaxed">
              Design shear force must be calculated assuming plastic hinges have yielded at their probable flexural capacities:
            </p>
            <div className="p-2 bg-amber-50 rounded text-center font-mono text-xs">
              <InlineMath math="V_u \ge V_D + V_L + 1.2 \frac{M_{pr1} + M_{pr2}}{L_n}" />
            </div>
            <p className="text-[10px] text-amber-900 font-bold">
              Guarantees: Shear Capacity &gt; Flexural Yield Capacity (Preventing Brittle Shear Failure).
            </p>
          </div>

          {/* E. Splicing Standards */}
          <div className="p-4 bg-[#fcfaf7] border border-[#d8cebb] rounded-xl space-y-2">
            <h3 className="font-bold text-amber-950 uppercase text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              E. Splicing Standards (IS 13920 Cl. 6.2.6 &amp; 7.5)
            </h3>
            <ul className="space-y-1 text-[11px] text-[#5a4030]">
              <li>• <strong>No lap splices</strong> within plastic hinge zones (<InlineMath math="2d" /> from column face).</li>
              <li>• Column splices permitted <strong>only within central half</strong> of clear column height.</li>
              <li>• Enclose lap length with closed hoops at spacing <InlineMath math="\le 150\text{ mm}" />.</li>
              <li>• No more than <InlineMath math="50\%" /> of longitudinal bars lapped at any single location.</li>
            </ul>
          </div>

          {/* F. Confinement Reinforcement & 135° Hooks */}
          <div className="p-4 bg-[#fcfaf7] border border-[#d8cebb] rounded-xl space-y-2">
            <h3 className="font-bold text-amber-950 uppercase text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              F. Confinement Reinforcement &amp; 135&deg; Seismic Hooks
            </h3>
            <ul className="space-y-1 text-[11px] text-[#5a4030]">
              <li>• Stirrups/ties must have <strong>135&deg; seismic hooks</strong> with <InlineMath math="\ge 10\phi" /> (min 65 mm) straight extensions.</li>
              <li>• Confining hoops provided over length <InlineMath math="l_o \ge \max(D, H/6, 450\text{ mm})" /> at column ends.</li>
              <li>• Maximum hoop spacing in confining zone: <InlineMath math="s_k \le \min(b_c/4, 6\phi_{min}, 100\text{ mm})" />.</li>
            </ul>
          </div>
        </div>

        {/* G. Why Beam-Column Joints Need Special Detailing */}
        <div className="bg-[#fcfaf7] border border-[#d8cebb] rounded-xl p-5 shadow-xs space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wide text-amber-950 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            G. Why Beam-Column Joints Require Special Detailing (IS 13920 Cl. 8)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] space-y-1">
              <strong className="text-amber-950 block text-[11px]">1. High Shear Demand:</strong>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Reversed cyclic frame sway sets up conflicting push-pull tensile forces in beam rebar, generating enormous internal 
                horizontal shear forces across the joint core (<InlineMath math="V_{jh} = T_1 + C_2 - V_{col}" />).
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] space-y-1">
              <strong className="text-amber-950 block text-[11px]">2. Rebar Bond Degradation:</strong>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Alternating tension and compression on continuous beam bars tries to push and pull steel through the joint, 
                degrading bond grip and causing longitudinal bars to slip.
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-[#cdc0aa] space-y-1">
              <strong className="text-amber-950 block text-[11px]">3. Brittle Core Crushing:</strong>
              <p className="text-[11px] text-[#6a5040] leading-relaxed">
                Without transverse ties, unconfined concrete inside the joint crushes under combined shear and axial loads, 
                triggering sudden loss of vertical column support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. COMPREHENSIVE SEISMIC DESIGN & DETAILING FLOWCHART */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#d8cebb] pb-2">
          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
            6
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#3a2a1a]">
            Comprehensive Seismic Design &amp; Ductile Detailing Flowchart
          </h2>
        </div>

        {/* Structured Visual Flowchart Component */}
        <div className="bg-[#1e1e24] text-amber-50 border border-stone-800 rounded-2xl p-5 sm:p-7 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-700/80 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Design Algorithm
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                IS 1893:2016 &amp; IS 13920:2016 Complete Execution Workflow
              </h3>
            </div>
            <span className="text-xs text-stone-400 font-mono">Capacity Design Methodology</span>
          </div>

          {/* Sequential Flowchart Steps */}
          <div className="flex flex-col items-center space-y-3 max-w-2xl mx-auto w-full">
            {/* Step 1 */}
            <div className="w-full bg-[#2a2924] border-2 border-amber-500/60 rounded-xl p-4 text-center shadow-md space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">Stage 1</span>
              <h4 className="text-sm font-bold text-white">Seismic Structural Analysis (IS 1893:2016)</h4>
              <p className="text-[11px] text-stone-300">
                Compute Seismic Weight (<InlineMath math="W" />), Fundamental Period (<InlineMath math="T_a" />), Base Shear (<InlineMath math="V_b = A_h \cdot W" />), 
                and distribute Storey Shears (<InlineMath math="Q_i" />) across all building levels.
              </p>
            </div>

            <div className="text-amber-400 font-bold text-lg">&darr;</div>

            {/* Step 2 */}
            <div className="w-full bg-[#2a2924] border-2 border-amber-500/60 rounded-xl p-4 text-center shadow-md space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">Stage 2</span>
              <h4 className="text-sm font-bold text-white">Frame Configuration &amp; Regularity Check</h4>
              <p className="text-[11px] text-stone-300">
                Verify plan and vertical regularities. Eliminate Soft Storey conditions (stiffness &ge; 70% of upper floor) 
                and limit design eccentricity <InlineMath math="e" /> to eliminate torsional twisting.
              </p>
            </div>

            <div className="text-amber-400 font-bold text-lg">&darr;</div>

            {/* Step 3 */}
            <div className="w-full bg-[#2a2924] border-2 border-amber-500/60 rounded-xl p-4 text-center shadow-md space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">Stage 3</span>
              <h4 className="text-sm font-bold text-white">Strong Column – Weak Beam Capacity Check</h4>
              <p className="text-[11px] text-stone-300">
                Ensure flexural strength hierarchy at each beam-column joint: <br />
                <span className="font-mono text-amber-300 font-bold text-xs"><InlineMath math="\sum M_{\text{col}} \ge 1.25 \sum M_{\text{beam}}" /></span>
              </p>
            </div>

            <div className="text-amber-400 font-bold text-lg">&darr;</div>

            {/* Step 4 */}
            <div className="w-full bg-[#2a2924] border-2 border-amber-500/60 rounded-xl p-4 text-center shadow-md space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">Stage 4</span>
              <h4 className="text-sm font-bold text-white">Ductile Flexural Member Design (IS 13920)</h4>
              <p className="text-[11px] text-stone-300">
                Specify under-reinforced sections using ductile high-elongation steel (Fe 415D / Fe 500D). 
                Enforce minimum tension steel <InlineMath math="p_{\min} \ge 0.24 \sqrt{f_{ck}}/f_y" /> and maximum limit <InlineMath math="p_{\max} \le 2.5\%" />.
              </p>
            </div>

            <div className="text-amber-400 font-bold text-lg">&darr;</div>

            {/* Step 5 */}
            <div className="w-full bg-[#2a2924] border-2 border-amber-500/60 rounded-xl p-4 text-center shadow-md space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">Stage 5</span>
              <h4 className="text-sm font-bold text-white">Capacity Shear Design (Prevent Brittle Shear Failure)</h4>
              <p className="text-[11px] text-stone-300">
                Compute design shear <InlineMath math="V_u" /> based on maximum plastic moments <InlineMath math="M_{pr} = 1.25 M_u" /> developed at member ends. 
                Ensure shear capacity exceeds maximum flexural plastic hinge demand.
              </p>
            </div>

            <div className="text-amber-400 font-bold text-lg">&darr;</div>

            {/* Step 6 */}
            <div className="w-full bg-[#342e22] border-2 border-emerald-500/80 rounded-xl p-4 text-center shadow-md space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">Stage 6</span>
              <h4 className="text-sm font-bold text-white">Final Ductile Detailing Provisions (IS 13920 Rules)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-stone-200 text-left pt-1">
                <div className="p-2 bg-black/30 rounded border border-white/5 space-y-1">
                  <span className="font-bold text-amber-300 block">1. 135&deg; Seismic Hoops:</span>
                  <p>Provide closely spaced ties (<InlineMath math="\le 100\text{ mm}" />) with 10d extensions over confining zones <InlineMath math="l_o" />.</p>
                </div>
                <div className="p-2 bg-black/30 rounded border border-white/5 space-y-1">
                  <span className="font-bold text-amber-300 block">2. Splice Locations:</span>
                  <p>Splice only in central column half; strictly forbid lap splices within <InlineMath math="2d" /> of plastic hinges.</p>
                </div>
                <div className="p-2 bg-black/30 rounded border border-white/5 space-y-1">
                  <span className="font-bold text-amber-300 block">3. Joint Core Ties:</span>
                  <p>Continue column confinement hoops uninterrupted through the beam-column joint panel zone.</p>
                </div>
                <div className="p-2 bg-black/30 rounded border border-white/5 space-y-1">
                  <span className="font-bold text-amber-300 block">4. Rebar Anchorage:</span>
                  <p>Bend beam bars into joint cores with 90&deg; hooks extending <InlineMath math="\ge 8\phi" /> beyond column center.</p>
                </div>
              </div>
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
                  IS 13920 Ductile Detailing Technical Blueprint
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

export default EarthquakeDuctileChapterSection;
