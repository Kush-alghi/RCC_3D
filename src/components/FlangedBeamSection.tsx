import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import { 
  BookOpen, 
  Ruler, 
  GitBranch, 
  Scale, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Calculator, 
  Info,
  ShieldCheck,
  Table
} from 'lucide-react';

export const FlangedBeamSection: React.FC = () => {
  // Calculator State
  const [beamType, setBeamType] = useState<'T' | 'L'>('T');
  const [fck, setFck] = useState<number>(25);
  const [fy, setFy] = useState<number>(415);
  const [bf, setBf] = useState<number>(1200);
  const [bw, setBw] = useState<number>(300);
  const [Df, setDf] = useState<number>(120);
  const [d, setD] = useState<number>(500);
  const [barDia, setBarDia] = useState<number>(20);
  const [numBars, setNumBars] = useState<number>(5);

  // Computed Ast
  const barArea = (Math.PI * barDia * barDia) / 4;
  const Ast = numBars * barArea;

  // Limiting neutral axis ratio xu_max / d
  const xuMaxFactor = fy === 250 ? 0.53 : fy === 415 ? 0.48 : 0.46;
  const xuMax = xuMaxFactor * d;

  // Calculation Logic
  // Step 1: Assume xu <= Df (Case I)
  const xuCase1 = (0.87 * fy * Ast) / (0.36 * fck * bf);

  let calculatedCase: 'Case I' | 'Case II(A)' | 'Case II(B)';
  let xu = 0;
  let yf = Df;
  let isUniform = true;

  if (xuCase1 <= Df) {
    calculatedCase = 'Case I';
    xu = xuCase1;
    yf = Df;
  } else {
    // Neutral axis in web (xu > Df)
    // Check trial for Sub-Case II(A): Df <= 3/7 * xu
    const xuTrial2A = (0.87 * fy * Ast - 0.45 * fck * (bf - bw) * Df) / (0.36 * fck * bw);
    
    if (Df <= (3 / 7) * xuTrial2A || (Df / d) <= 0.2) {
      calculatedCase = 'Case II(A)';
      xu = xuTrial2A;
      yf = Df;
      isUniform = true;
    } else {
      // Sub-Case II(B): Df > 3/7 * xu, parabolic stress enters flange
      calculatedCase = 'Case II(B)';
      isUniform = false;
      // yf = 0.15 * xu + 0.65 * Df
      // 0.36 * fck * bw * xu + 0.45 * fck * (bf - bw) * (0.15 * xu + 0.65 * Df) = 0.87 * fy * Ast
      // xu * [0.36 * fck * bw + 0.45 * fck * (bf - bw) * 0.15] = 0.87 * fy * Ast - 0.45 * fck * (bf - bw) * 0.65 * Df
      const denom = (0.36 * fck * bw) + (0.45 * fck * (bf - bw) * 0.15);
      const numer = (0.87 * fy * Ast) - (0.45 * fck * (bf - bw) * 0.65 * Df);
      xu = numer / denom;
      yf = Math.min(0.15 * xu + 0.65 * Df, Df);
    }
  }

  // Moment of Resistance Mu
  let Mu = 0;
  let Cw = 0;
  let Cf = 0;
  const T = 0.87 * fy * Ast;

  if (calculatedCase === 'Case I') {
    Cw = 0.36 * fck * bf * xu;
    Cf = 0;
    Mu = (0.36 * fck * bf * xu * (d - 0.42 * xu)) / 1e6; // kNm
  } else if (calculatedCase === 'Case II(A)') {
    Cw = 0.36 * fck * bw * xu;
    Cf = 0.45 * fck * (bf - bw) * Df;
    const Mu_w = 0.36 * fck * bw * xu * (d - 0.42 * xu);
    const Mu_f = 0.45 * fck * (bf - bw) * Df * (d - Df / 2);
    Mu = (Mu_w + Mu_f) / 1e6;
  } else {
    Cw = 0.36 * fck * bw * xu;
    Cf = 0.45 * fck * (bf - bw) * yf;
    const Mu_w = 0.36 * fck * bw * xu * (d - 0.42 * xu);
    const Mu_f = 0.45 * fck * (bf - bw) * yf * (d - yf / 2);
    Mu = (Mu_w + Mu_f) / 1e6;
  }

  // Limiting Moment Mulim
  let MuLim = 0;
  if (xuMax <= Df) {
    MuLim = (0.36 * fck * bf * xuMax * (d - 0.42 * xuMax)) / 1e6;
  } else if (Df / d <= 0.2) {
    const Mulim_w = 0.36 * fck * bw * xuMax * (d - 0.42 * xuMax);
    const Mulim_f = 0.45 * fck * (bf - bw) * Df * (d - Df / 2);
    MuLim = (Mulim_w + Mulim_f) / 1e6;
  } else {
    const yfMax = Math.min(0.15 * xuMax + 0.65 * Df, Df);
    const Mulim_w = 0.36 * fck * bw * xuMax * (d - 0.42 * xuMax);
    const Mulim_f = 0.45 * fck * (bf - bw) * yfMax * (d - yfMax / 2);
    MuLim = (Mulim_w + Mulim_f) / 1e6;
  }

  const sectionStatus = xu < xuMax ? 'Under-Reinforced' : xu === xuMax ? 'Balanced' : 'Over-Reinforced (Exceeds Limiting State)';

  return (
    <div className="space-y-6 pb-8 text-[#3a2a1a]">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#2c1d11] to-[#4a321e] text-white p-5 rounded-2xl shadow-md border border-[#3a2a1a] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
              IS 456:2000 Cl. 23.1.1, 23.1.2 & Annex G-2.2
            </span>
            <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              T-Beam & L-Beam Limit State Flexure
            </span>
          </div>
          <h3 className="text-base font-bold text-white tracking-wide">
            Design & Analysis of Flanged Beams (T-Beams & L-Beams)
          </h3>
          <p className="text-[11px] text-amber-100/75 mt-0.5">
            Monolithic slab-beam integration, effective flange width ($b_f$), neutral axis cases, governing formulas, and interactive verification solver.
          </p>
        </div>
      </div>

      {/* Subtopic Quick Jump Links */}
      <div className="flex flex-wrap gap-1.5 p-2 bg-[#eae2d2] rounded-xl border border-[#d0c0a0]">
        {[
          { hash: '#flanged-what', label: '1. What is a Flanged Section?' },
          { hash: '#flanged-terminology', label: '2. Terminology & Notation' },
          { hash: '#flanged-bf', label: '3. Effective Flange Width (bf)' },
          { hash: '#flanged-pros-cons', label: '4. Advantages & Applications' },
          { hash: '#flanged-cases-overview', label: '5. Analysis Governing Cases' },
          { hash: '#flanged-case-1', label: '6. Case I: xu ≤ Df' },
          { hash: '#flanged-case-2a', label: '7. Case II(A): Df ≤ (3/7)xu' },
          { hash: '#flanged-case-2b', label: '8. Case II(B): Df > (3/7)xu & yf' },
          { hash: '#flanged-limiting-mu', label: '9. Limiting Moment (Mu,lim)' },
          { hash: '#flanged-doubly-transverse', label: '10. Doubly Reinforced & Transverse Steel' },
          { hash: '#flanged-summary-table', label: '11. Codal Summary Matrix' },
          { hash: '#flanged-calculator', label: '12. Interactive Section Solver' },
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

      {/* SECTION 1: WHAT IS A FLANGED SECTION */}
      <div id="flanged-what" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
          <BookOpen className="w-4 h-4 text-[#7a4820]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
            1. What is a Flanged Section? (Monolithic Action)
          </h4>
        </div>
        <p className="text-xs text-[#5a4030] leading-relaxed">
          When concrete floor slabs and beams are cast <strong>monolithically on site</strong>, a portion of the floor slab bends and compresses together with the vertical beam stem (web) to resist compressive flexural stresses. The combined composite cross-section behaves as a <strong>T-Beam</strong> (for interior intermediate spans) or an <strong>L-Beam</strong> (for perimeter spandrel/edge beams).
        </p>

        {/* Crisp Cross-Section Diagrams: T-Beam and L-Beam */}
        <div className="p-4 bg-[#faf7f2] border border-[#d8cebb] rounded-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#e5d8c5] pb-2">
            <span className="text-[11px] font-bold text-[#3a2a1a] uppercase tracking-wider">
              Cross-Sectional Geometry of Monolithic Flanged Beams
            </span>
            <span className="text-[9px] px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-semibold border border-amber-300">
              IS 456:2000 Cl. 23.1
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* T-Beam Section Diagram */}
            <div className="flex flex-col items-center bg-white p-3 rounded-lg border border-[#e2d5c3]">
              <span className="text-[10px] font-bold text-[#5a3a1a] mb-2">T-Beam Section (Interior Beams)</span>
              <svg viewBox="0 0 280 200" className="w-full max-w-[260px] h-48">
                <defs>
                  <marker id="arrow1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#3a2a1a" />
                  </marker>
                  <marker id="arrow2" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto">
                    <path d="M6,0 L0,3 L6,6 Z" fill="#3a2a1a" />
                  </marker>
                </defs>

                {/* Dimension: bf at top */}
                <line x1="20" y1="18" x2="260" y2="18" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="140" y="14" textAnchor="middle" fontSize="10" fill="#3a2a1a" fontWeight="bold">bf (Effective Flange Width)</text>

                {/* Flange Rectangle */}
                <rect x="20" y="24" width="240" height="40" fill="#e8dfce" stroke="#3a2a1a" strokeWidth="1.5" />
                <text x="140" y="48" textAnchor="middle" fontSize="11" fill="#7a4820" fontWeight="bold">FLANGE (Slab)</text>

                {/* Dimension: Df */}
                <line x1="268" y1="24" x2="268" y2="64" stroke="#7a4820" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="274" y="47" fontSize="9" fill="#7a4820" fontWeight="bold">Df</text>

                {/* Web Rectangle */}
                <rect x="105" y="64" width="70" height="110" fill="#dfd3be" stroke="#3a2a1a" strokeWidth="1.5" />
                <text x="140" y="115" textAnchor="middle" fontSize="10" fill="#5a3a1a" fontWeight="bold">WEB / RIB</text>

                {/* Dimension: bw */}
                <line x1="105" y1="184" x2="175" y2="184" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="140" y="195" textAnchor="middle" fontSize="9" fill="#3a2a1a" fontWeight="bold">bw</text>

                {/* Dimension: Overall Depth D */}
                <line x1="10" y1="24" x2="10" y2="174" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="6" y="105" textAnchor="middle" fontSize="9" fill="#3a2a1a" transform="rotate(-90 6 105)" fontWeight="bold">Overall Depth D</text>

                {/* Tension Reinforcement Bars Ast */}
                <circle cx="120" cy="155" r="5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
                <circle cx="140" cy="155" r="5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
                <circle cx="160" cy="155" r="5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
                <text x="140" y="145" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="bold">Ast (Tension Steel)</text>
              </svg>
              <span className="text-[9px] text-[#7a5a30] text-center mt-1 italic">
                Flange projects symmetrically on both sides of the web stem.
              </span>
            </div>

            {/* L-Beam Section Diagram */}
            <div className="flex flex-col items-center bg-white p-3 rounded-lg border border-[#e2d5c3]">
              <span className="text-[10px] font-bold text-[#5a3a1a] mb-2">L-Beam Section (Perimeter / Edge Beams)</span>
              <svg viewBox="0 0 280 200" className="w-full max-w-[260px] h-48">
                {/* Dimension: bf at top */}
                <line x1="30" y1="18" x2="190" y2="18" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="110" y="14" textAnchor="middle" fontSize="10" fill="#3a2a1a" fontWeight="bold">bf (Effective Flange Width)</text>

                {/* Flange Rectangle (Overhangs on right side only) */}
                <rect x="30" y="24" width="160" height="40" fill="#e8dfce" stroke="#3a2a1a" strokeWidth="1.5" />
                <text x="110" y="48" textAnchor="middle" fontSize="11" fill="#7a4820" fontWeight="bold">FLANGE (Slab)</text>

                {/* Dimension: Df */}
                <line x1="200" y1="24" x2="200" y2="64" stroke="#7a4820" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="206" y="47" fontSize="9" fill="#7a4820" fontWeight="bold">Df</text>

                {/* Web Rectangle at the left edge */}
                <rect x="30" y="64" width="65" height="110" fill="#dfd3be" stroke="#3a2a1a" strokeWidth="1.5" />
                <text x="62" y="115" textAnchor="middle" fontSize="10" fill="#5a3a1a" fontWeight="bold">WEB</text>

                {/* Dimension: bw */}
                <line x1="30" y1="184" x2="95" y2="184" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="62" y="195" textAnchor="middle" fontSize="9" fill="#3a2a1a" fontWeight="bold">bw</text>

                {/* Dimension: Overall Depth D */}
                <line x1="18" y1="24" x2="18" y2="174" stroke="#3a2a1a" strokeWidth="1" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
                <text x="14" y="105" textAnchor="middle" fontSize="9" fill="#3a2a1a" transform="rotate(-90 14 105)" fontWeight="bold">Depth D</text>

                {/* Tension Reinforcement Bars Ast */}
                <circle cx="45" cy="155" r="5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
                <circle cx="62" cy="155" r="5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
                <circle cx="80" cy="155" r="5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
                <text x="62" y="145" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="bold">Ast</text>
              </svg>
              <span className="text-[9px] text-[#7a5a30] text-center mt-1 italic">
                Flange projects on one side only (exterior building boundary).
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: TERMINOLOGY & NOTATION */}
      <div id="flanged-terminology" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
          <Ruler className="w-4 h-4 text-[#7a4820]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
            2. Terminology & Codal Notation (IS 456:2000)
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-[#fdfaf5] border border-[#d8cebb] rounded-xl space-y-1">
            <span className="font-bold text-[#7a4820] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600 inline-block" />
              <InlineMath math="b_w" /> — Web / Rib Width
            </span>
            <p className="text-[11px] text-[#5a4030]">
              The width of the vertical beam stem below the slab flange, resisting shear and housing stirrup cages.
            </p>
          </div>

          <div className="p-3 bg-[#fdfaf5] border border-[#d8cebb] rounded-xl space-y-1">
            <span className="font-bold text-[#7a4820] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600 inline-block" />
              <InlineMath math="D_f" /> — Flange Depth
            </span>
            <p className="text-[11px] text-[#5a4030]">
              Thickness of the cast-in-place concrete floor slab forming the top flexural compressive zone.
            </p>
          </div>

          <div className="p-3 bg-[#fdfaf5] border border-[#d8cebb] rounded-xl space-y-1">
            <span className="font-bold text-[#7a4820] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />
              <InlineMath math="b_f" /> — Effective Flange Width
            </span>
            <p className="text-[11px] text-[#5a4030]">
              The idealized width of slab across which compressive stresses are assumed to be uniformly distributed (accounts for shear lag effect).
            </p>
          </div>

          <div className="p-3 bg-[#fdfaf5] border border-[#d8cebb] rounded-xl space-y-1">
            <span className="font-bold text-[#7a4820] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />
              <InlineMath math="l_0" /> — Contraflexure Distance
            </span>
            <p className="text-[11px] text-[#5a4030]">
              Distance between points of zero bending moment: <br />
              • For simply supported beams: <InlineMath math="l_0 = L_{\text{eff}}" /><br />
              • For continuous beams: <InlineMath math="l_0 \approx 0.7 L_{\text{eff}}" />
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: EFFECTIVE FLANGE WIDTH FORMULAS */}
      <div id="flanged-bf" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
          <Scale className="w-4 h-4 text-[#7a4820]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
            3. Effective Flange Width (<InlineMath math="b_f" />) Formulas (IS 456 Cl. 23.1.2)
          </h4>
        </div>

        <p className="text-xs text-[#5a4030]">
          Due to <em>shear lag</em>, compressive stress in the flange is highest directly above the web rib and decays outward into the slab. IS 456:2000 defines equivalent uniform width equations:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Monolithic T-Beams & L-Beams */}
          <div className="p-4 bg-[#faf7f2] border border-[#bfa886] rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#e5d8c5] pb-1.5">
              <span className="text-[11px] font-bold text-[#7a4820] uppercase tracking-wide">
                A. Monolithic / Continuous with Slab
              </span>
              <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-900 rounded font-mono font-bold">
                Cl. 23.1.2(a)
              </span>
            </div>

            <div>
              <span className="text-xs font-bold text-[#3a2a1a] block mb-1">For T-Beams:</span>
              <div className="bg-white p-2.5 rounded-lg border border-[#d8cebb] text-center">
                <BlockMath math="b_f = \frac{l_0}{6} + b_w + 6 D_f \quad \le c/c \text{ beam spacing}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-[#3a2a1a] block mb-1">For L-Beams (Edge Beams):</span>
              <div className="bg-white p-2.5 rounded-lg border border-[#d8cebb] text-center">
                <BlockMath math="b_f = \frac{l_0}{12} + b_w + 3 D_f \quad \le b_w + \frac{l_{\text{clear}}}{2}" />
              </div>
            </div>
            <p className="text-[10px] text-[#7a5a30] italic">
              where <InlineMath math="l_{\text{clear}}" /> is the clear distance to the adjacent parallel beam.
            </p>
          </div>

          {/* Isolated T-Beams & L-Beams */}
          <div className="p-4 bg-[#faf7f2] border border-[#bfa886] rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#e5d8c5] pb-1.5">
              <span className="text-[11px] font-bold text-[#7a4820] uppercase tracking-wide">
                B. Isolated Flanged Beams
              </span>
              <span className="text-[9px] px-2 py-0.5 bg-purple-100 text-purple-900 rounded font-mono font-bold">
                Cl. 23.1.2(c)
              </span>
            </div>

            <p className="text-[10px] text-[#5a4030]">
              When beams are cast independently as walkways, lintels, or bridge girders (not monolithic with large slab fields):
            </p>

            <div>
              <span className="text-xs font-bold text-[#3a2a1a] block mb-1">Isolated T-Beam:</span>
              <div className="bg-white p-2.5 rounded-lg border border-[#d8cebb] text-center">
                <BlockMath math="b_f = \frac{l_0}{\left(\frac{l_0}{b}\right) + 4} + b_w \quad \le b" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-[#3a2a1a] block mb-1">Isolated L-Beam:</span>
              <div className="bg-white p-2.5 rounded-lg border border-[#d8cebb] text-center">
                <BlockMath math="b_f = \frac{0.5 l_0}{\left(\frac{l_0}{b}\right) + 4} + b_w \quad \le b" />
              </div>
            </div>
            <p className="text-[10px] text-[#7a5a30] italic">
              where <InlineMath math="b" /> is the actual physical cast width of the top flange.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 4: ADVANTAGES & DISADVANTAGES */}
      <div id="flanged-pros-cons" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
          <ShieldCheck className="w-4 h-4 text-[#7a4820]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
            4. Advantages, Disadvantages & Structural Applications
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-2">
            <span className="font-bold text-emerald-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Key Structural Advantages
            </span>
            <ul className="space-y-1.5 text-[11px] text-emerald-950">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Higher Moment of Resistance (M.O.R.):</strong> Massive top compression flange area carries huge compressive forces safely.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Optimal Material Efficiency:</strong> Exploits floor slab concrete in compression rather than letting it sit idle.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>High Flexural Stiffness:</strong> Substantially reduced deflections and tight crack width control under service loads.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Economical Steel Consumption:</strong> Higher lever arm <InlineMath math="z" /> requires lower tensile steel area <InlineMath math="A_{st}" /> for equal moment capacity.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Reduced Headroom Loss:</strong> Shallow web depth (<InlineMath math="D_w" />) compared to deep rectangular sections.</span>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2">
            <span className="font-bold text-amber-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Engineering Disadvantages & Limits
            </span>
            <ul className="space-y-1.5 text-[11px] text-amber-950">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold">•</span>
                <span><strong>Complex Calculations:</strong> Multiple neutral axis cases depending on <InlineMath math="x_u" /> and <InlineMath math="D_f" />.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold">•</span>
                <span><strong>Hogging Moment Regions:</strong> Over continuous column supports where top tension occurs, the slab cracks and only the bottom web (<InlineMath math="b_w" />) resists compression.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold">•</span>
                <span><strong>Formwork Complexity:</strong> T-beam and L-beam junctions require specialized formwork assembly.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold">•</span>
                <span><strong>Transverse Shear:</strong> High shear stress at the slab-web intersection demands dedicated transverse rebar.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-3 bg-[#faf7f2] border border-[#d8cebb] rounded-xl flex items-center gap-3">
          <Info className="w-5 h-5 text-[#7a4820] shrink-0" />
          <p className="text-[11px] text-[#5a4030]">
            <strong>Common Applications:</strong> Multistory commercial malls, heavy warehouse floors, hospital buildings, flyover viaducts, reinforced concrete highway bridges, metro stations, and transfer girders.
          </p>
        </div>
      </div>

      {/* SECTION 5: ANALYSIS GOVERNING CASES & DECISION FLOWCHART */}
      <div id="flanged-cases-overview" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
          <GitBranch className="w-4 h-4 text-[#7a4820]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
            5. Analysis Cases for Singly Reinforced Flanged Sections (Decision Logic)
          </h4>
        </div>

        <p className="text-xs text-[#5a4030] leading-relaxed">
          The behavior and governing equations of a flanged beam depend entirely on the relative location of the <strong>Neutral Axis Depth (<InlineMath math="x_u" />)</strong> with respect to the <strong>Flange Depth (<InlineMath math="D_f" />)</strong>:
        </p>

        {/* Visual Flowchart SVG */}
        <div className="p-4 bg-[#faf7f2] border border-[#d8cebb] rounded-xl">
          <svg viewBox="0 0 700 240" className="w-full h-auto">
            <rect x="230" y="10" width="240" height="40" rx="8" fill="#3a2a1a" stroke="#1f140c" strokeWidth="1.5" />
            <text x="350" y="34" textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="bold">ANALYSIS CASES FOR FLANGED SECTIONS</text>

            <line x1="350" y1="50" x2="350" y2="70" stroke="#3a2a1a" strokeWidth="2" />
            <line x1="160" y1="70" x2="540" y2="70" stroke="#3a2a1a" strokeWidth="2" />
            <line x1="160" y1="70" x2="160" y2="90" stroke="#3a2a1a" strokeWidth="2" markerEnd="url(#arrow1)" />
            <line x1="540" y1="70" x2="540" y2="90" stroke="#3a2a1a" strokeWidth="2" markerEnd="url(#arrow1)" />

            {/* Case I Box */}
            <rect x="60" y="90" width="200" height="60" rx="8" fill="#e8f0fe" stroke="#1967d2" strokeWidth="1.5" />
            <text x="160" y="112" textAnchor="middle" fontSize="11" fill="#174ea6" fontWeight="bold">CASE I: xu ≤ Df</text>
            <text x="160" y="128" textAnchor="middle" fontSize="9" fill="#174ea6">Neutral Axis within Flange</text>
            <text x="160" y="142" textAnchor="middle" fontSize="8.5" fill="#3c4043">Behaves as Rectangular (bf × d)</text>

            {/* Case II Box */}
            <rect x="440" y="90" width="200" height="45" rx="8" fill="#fef7e0" stroke="#f29900" strokeWidth="1.5" />
            <text x="540" y="112" textAnchor="middle" fontSize="11" fill="#b06000" fontWeight="bold">CASE II: xu &gt; Df</text>
            <text x="540" y="127" textAnchor="middle" fontSize="9" fill="#7a4820">Neutral Axis in Web</text>

            {/* Case II split */}
            <line x1="540" y1="135" x2="540" y2="155" stroke="#3a2a1a" strokeWidth="2" />
            <line x1="420" y1="155" x2="650" y2="155" stroke="#3a2a1a" strokeWidth="2" />
            <line x1="420" y1="155" x2="420" y2="175" stroke="#3a2a1a" strokeWidth="2" markerEnd="url(#arrow1)" />
            <line x1="650" y1="155" x2="650" y2="175" stroke="#3a2a1a" strokeWidth="2" markerEnd="url(#arrow1)" />

            {/* Sub-Case II(A) */}
            <rect x="330" y="175" width="180" height="55" rx="6" fill="#e6f4ea" stroke="#137333" strokeWidth="1.5" />
            <text x="420" y="193" textAnchor="middle" fontSize="10" fill="#137333" fontWeight="bold">Sub-Case II(A): Df ≤ (3/7)xu</text>
            <text x="420" y="208" textAnchor="middle" fontSize="8.5" fill="#1e4620">Flange Stress is Uniform</text>
            <text x="420" y="222" textAnchor="middle" fontSize="8.5" fill="#137333" fontWeight="bold">yf = Df (0.45 fck)</text>

            {/* Sub-Case II(B) */}
            <rect x="560" y="175" width="180" height="55" rx="6" fill="#fce8e6" stroke="#c5221f" strokeWidth="1.5" />
            <text x="650" y="193" textAnchor="middle" fontSize="10" fill="#c5221f" fontWeight="bold">Sub-Case II(B): Df &gt; (3/7)xu</text>
            <text x="650" y="208" textAnchor="middle" fontSize="8.5" fill="#5f1816">Flange Stress Non-Uniform</text>
            <text x="650" y="222" textAnchor="middle" fontSize="8.5" fill="#c5221f" fontWeight="bold">yf = 0.15 xu + 0.65 Df</text>
          </svg>
        </div>
      </div>

      {/* SECTION 6: CASE I DETAILED */}
      <div id="flanged-case-1" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-700" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
              6. CASE I: Neutral Axis Lies Within the Flange (<InlineMath math="x_u \le D_f" />)
            </h4>
          </div>
          <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-semibold border border-blue-200">
            Rectangular Equivalent: bf × d
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs text-[#5a4030] leading-relaxed">
              When <InlineMath math="x_u \le D_f" />, the entire concrete compression zone is enclosed inside the wide rectangular top flange. Because concrete in tension below the neutral axis is neglected in flexure, the section behaves <strong>identically to a singly reinforced rectangular beam</strong> of width <InlineMath math="b = b_f" /> and effective depth <InlineMath math="d" />.
            </p>

            <div className="p-3 bg-[#faf7f2] rounded-xl border border-[#d8cebb] space-y-2">
              <span className="text-xs font-bold text-[#7a4820]">Governing Equilibrium Equations:</span>
              <p className="text-[11px] text-[#5a4030]">
                Equating total compression in concrete to tension in steel (<InlineMath math="C = T" />):
              </p>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="C = 0.36 f_{ck} b_f x_u = 0.87 f_y A_{st} = T" />
              </div>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="x_u = \frac{0.87 f_y A_{st}}{0.36 f_{ck} b_f}" />
              </div>

              <span className="text-xs font-bold text-[#7a4820] block pt-1">Moment of Resistance (<InlineMath math="M_u" />):</span>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="M_u = 0.87 f_y A_{st} d \left(1 - \frac{f_y A_{st}}{f_{ck} b_f d}\right)" />
              </div>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="M_u = 0.36 f_{ck} b_f x_u (d - 0.42 x_u)" />
              </div>
            </div>
          </div>

          {/* SVG Diagram Case I */}
          <div className="lg:col-span-5 bg-[#faf7f2] p-3 rounded-xl border border-[#d8cebb] flex flex-col items-center">
            <span className="text-[10px] font-bold text-[#3a2a1a] mb-2">Case I Stress & Strain Profile</span>
            <svg viewBox="0 0 240 200" className="w-full max-w-[230px] h-48 bg-white rounded border border-[#e5d8c5]">
              {/* Flange */}
              <rect x="20" y="20" width="200" height="35" fill="#e8dfce" stroke="#3a2a1a" strokeWidth="1.2" />
              {/* Web */}
              <rect x="90" y="55" width="60" height="110" fill="#dfd3be" stroke="#3a2a1a" strokeWidth="1.2" />
              {/* Neutral Axis line inside flange */}
              <line x1="15" y1="42" x2="225" y2="42" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4,2" />
              <text x="180" y="38" fontSize="8" fill="#2563eb" fontWeight="bold">N.A. (xu ≤ Df)</text>
              {/* Compression Zone shaded */}
              <rect x="20" y="20" width="200" height="22" fill="#93c5fd" fillOpacity="0.4" />
              <text x="120" y="34" textAnchor="middle" fontSize="9" fill="#1e40af" fontWeight="bold">COMPRESSION</text>

              {/* Steel Bars */}
              <circle cx="105" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <circle cx="120" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <circle cx="135" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <text x="120" y="162" textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="bold">Ast</text>

              {/* Df callout */}
              <line x1="225" y1="20" x2="225" y2="55" stroke="#7a4820" strokeWidth="0.8" markerStart="url(#arrow2)" markerEnd="url(#arrow1)" />
              <text x="233" y="40" fontSize="7.5" fill="#7a4820">Df</text>
            </svg>
            <span className="text-[9px] text-[#7a5a30] text-center mt-2 italic">
              Compression is completely confined within the width <InlineMath math="b_f" />.
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 7: CASE II(A) DETAILED */}
      <div id="flanged-case-2a" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-700" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
              7. CASE II(A): Neutral Axis in Web with Flange Stress Uniform (<InlineMath math="D_f \le \frac{3}{7} x_u" />)
            </h4>
          </div>
          <span className="text-[9px] px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold border border-emerald-200">
            Uniform Stress: 0.45 fck
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs text-[#5a4030] leading-relaxed">
              When <InlineMath math="x_u > D_f" />, the neutral axis cuts down into the web. Under the IS 456 parabolic-rectangular stress block, compressive stress is a constant <InlineMath math="0.45 f_{ck}" /> from the top fiber down to a depth of <InlineMath math="\frac{3}{7} x_u \approx 0.43 x_u" />. If <InlineMath math="D_f \le \frac{3}{7} x_u" /> (or approximately <InlineMath math="D_f / d \le 0.2" />), the entire flange thickness falls in the uniform stress zone!
            </p>

            <div className="p-3 bg-[#faf7f2] rounded-xl border border-[#d8cebb] space-y-2">
              <span className="text-xs font-bold text-[#7a4820]">Split Compressive Forces (<InlineMath math="C = C_w + C_f" />):</span>
              <ul className="text-[11px] text-[#5a4030] space-y-1">
                <li>• <strong>Web Compression (<InlineMath math="C_w" />):</strong> Rectangular web of width <InlineMath math="b_w" /> and depth <InlineMath math="x_u" />:
                  <div className="bg-white p-1.5 my-1 rounded border border-[#e2d5c3] text-center">
                    <InlineMath math="C_w = 0.36 f_{ck} b_w x_u" /> (acting at <InlineMath math="0.42 x_u" /> from top)
                  </div>
                </li>
                <li>• <strong>Flange Compression (<InlineMath math="C_f" />):</strong> Outstanding overhanging flange <InlineMath math="(b_f - b_w) \times D_f" />:
                  <div className="bg-white p-1.5 my-1 rounded border border-[#e2d5c3] text-center">
                    <InlineMath math="C_f = 0.45 f_{ck} (b_f - b_w) D_f" /> (acting at <InlineMath math="D_f / 2" /> from top)
                  </div>
                </li>
              </ul>

              <span className="text-xs font-bold text-[#7a4820] block pt-1">Neutral Axis Depth (<InlineMath math="x_u" />):</span>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="x_u = \frac{0.87 f_y A_{st} - 0.45 f_{ck} (b_f - b_w) D_f}{0.36 f_{ck} b_w}" />
              </div>

              <span className="text-xs font-bold text-[#7a4820] block pt-1">Moment of Resistance (<InlineMath math="M_u" />):</span>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="M_u = 0.36 f_{ck} b_w x_u (d - 0.42 x_u) + 0.45 f_{ck} (b_f - b_w) D_f \left(d - \frac{D_f}{2}\right)" />
              </div>
            </div>
          </div>

          {/* SVG Diagram Case II(A) */}
          <div className="lg:col-span-5 bg-[#faf7f2] p-3 rounded-xl border border-[#d8cebb] flex flex-col items-center">
            <span className="text-[10px] font-bold text-[#3a2a1a] mb-2">Case II(A) Mechanics (xu &gt; Df)</span>
            <svg viewBox="0 0 240 200" className="w-full max-w-[230px] h-48 bg-white rounded border border-[#e5d8c5]">
              {/* Flange */}
              <rect x="20" y="20" width="200" height="30" fill="#e8dfce" stroke="#3a2a1a" strokeWidth="1.2" />
              {/* Web */}
              <rect x="90" y="50" width="60" height="115" fill="#dfd3be" stroke="#3a2a1a" strokeWidth="1.2" />
              {/* NA line in Web */}
              <line x1="40" y1="95" x2="200" y2="95" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="4,2" />
              <text x="160" y="90" fontSize="8" fill="#16a34a" fontWeight="bold">N.A. (xu in web)</text>

              {/* Shading */}
              <rect x="20" y="20" width="200" height="30" fill="#86efac" fillOpacity="0.4" />
              <rect x="90" y="50" width="60" height="45" fill="#93c5fd" fillOpacity="0.4" />

              {/* Force arrows */}
              <line x1="90" y1="35" x2="16" y2="35" stroke="#15803d" strokeWidth="1.5" markerEnd="url(#arrow1)" />
              <text x="14" y="28" fontSize="8" fill="#15803d" fontWeight="bold">Cf (0.45fck)</text>

              <line x1="120" y1="70" x2="60" y2="70" stroke="#1d4ed8" strokeWidth="1.5" markerEnd="url(#arrow1)" />
              <text x="56" y="66" fontSize="8" fill="#1d4ed8" fontWeight="bold">Cw (web)</text>

              {/* Bars */}
              <circle cx="105" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <circle cx="120" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <circle cx="135" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <text x="120" y="162" textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="bold">T = 0.87 fy Ast</text>
            </svg>
            <span className="text-[9px] text-[#7a5a30] text-center mt-2 italic">
              Flange is thin (<InlineMath math="D_f \le \frac{3}{7} x_u" />); uniform <InlineMath math="0.45 f_{ck}" /> across entire flange depth.
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 8: CASE II(B) DETAILED */}
      <div id="flanged-case-2b" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-700" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
              8. CASE II(B): Neutral Axis in Web with Flange Stress Non-Uniform (<InlineMath math="D_f > \frac{3}{7} x_u" />)
            </h4>
          </div>
          <span className="text-[9px] px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-semibold border border-amber-300">
            Fictitious Depth: yf
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs text-[#5a4030] leading-relaxed">
              When <InlineMath math="D_f > \frac{3}{7} x_u" /> (or <InlineMath math="D_f / d > 0.2" />), the parabolic variation of compressive stress penetrates into the flange. The stress across the flange is therefore non-uniform. To avoid complex non-linear integration, IS 456 (Annex G-2.2.1) introduces an <strong>equivalent uniform flange depth (<InlineMath math="y_f" />)</strong> with stress <InlineMath math="0.45 f_{ck}" />:
            </p>

            <div className="p-3 bg-[#faf7f2] rounded-xl border border-[#d8cebb] space-y-2">
              <span className="text-xs font-bold text-[#7a4820]">Equivalent Flange Thickness Formula:</span>
              <div className="bg-white p-2.5 rounded-lg border border-[#e2d5c3] text-center">
                <BlockMath math="y_f = 0.15 x_u + 0.65 D_f \quad (\text{subject to } y_f \le D_f)" />
              </div>

              <span className="text-xs font-bold text-[#7a4820] block pt-1">Neutral Axis Depth (<InlineMath math="x_u" />):</span>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="x_u = \frac{0.87 f_y A_{st} - 0.45 f_{ck} (b_f - b_w) y_f}{0.36 f_{ck} b_w}" />
              </div>

              <span className="text-xs font-bold text-[#7a4820] block pt-1">Moment of Resistance (<InlineMath math="M_u" />):</span>
              <div className="bg-white p-2 rounded-lg border border-[#e2d5c3]">
                <BlockMath math="M_u = 0.36 f_{ck} b_w x_u (d - 0.42 x_u) + 0.45 f_{ck} (b_f - b_w) y_f \left(d - \frac{y_f}{2}\right)" />
              </div>
            </div>
          </div>

          {/* SVG Diagram Case II(B) */}
          <div className="lg:col-span-5 bg-[#faf7f2] p-3 rounded-xl border border-[#d8cebb] flex flex-col items-center">
            <span className="text-[10px] font-bold text-[#3a2a1a] mb-2">Case II(B) Non-Uniform Stress Model</span>
            <svg viewBox="0 0 240 200" className="w-full max-w-[230px] h-48 bg-white rounded border border-[#e5d8c5]">
              {/* Flange */}
              <rect x="20" y="20" width="200" height="48" fill="#e8dfce" stroke="#3a2a1a" strokeWidth="1.2" />
              {/* Web */}
              <rect x="90" y="68" width="60" height="100" fill="#dfd3be" stroke="#3a2a1a" strokeWidth="1.2" />
              {/* NA line in Web */}
              <line x1="30" y1="85" x2="210" y2="85" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4,2" />
              <text x="175" y="81" fontSize="8" fill="#d97706" fontWeight="bold">N.A. (xu)</text>

              {/* Stress block depth yf in flange */}
              <rect x="20" y="20" width="200" height="34" fill="#fed7aa" fillOpacity="0.5" />
              <line x1="15" y1="54" x2="225" y2="54" stroke="#c2410c" strokeWidth="1" strokeDasharray="2,2" />
              <text x="228" y="52" fontSize="7.5" fill="#c2410c" fontWeight="bold">yf</text>

              {/* Bars */}
              <circle cx="105" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <circle cx="120" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <circle cx="135" cy="148" r="4.5" fill="#dc2626" stroke="#3a2a1a" strokeWidth="1" />
              <text x="120" y="162" textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="bold">Ast</text>
            </svg>
            <span className="text-[9px] text-[#7a5a30] text-center mt-2 italic">
              Parabola enters flange; replaced with fictitious depth <InlineMath math="y_f" /> with uniform <InlineMath math="0.45 f_{ck}" />.
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 9: LIMITING MOMENT OF RESISTANCE */}
      <div id="flanged-limiting-mu" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-2">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#7a4820]" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
              9. Limiting Moment of Resistance (<InlineMath math="M_{u,\text{lim}}" />) for Flanged Beams
            </h4>
          </div>
          <span className="text-[9px] px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-semibold border border-amber-300">
            IS 456 Annex G-2.2
          </span>
        </div>

        <p className="text-xs text-[#5a4030]">
          When the beam is balanced at the ultimate limit state, <InlineMath math="x_u = x_{u,\text{max}}" />. The limiting neutral axis depth factor <InlineMath math="x_{u,\text{max}} / d" /> depends strictly on steel grade:
        </p>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-2.5 bg-[#faf7f2] border border-[#d8cebb] rounded-xl">
            <span className="text-[10px] font-bold text-[#7a4820] block">Mild Steel (Fe 250)</span>
            <span className="text-xs font-mono font-bold text-[#3a2a1a]"><InlineMath math="x_{u,\text{max}} = 0.53 d" /></span>
          </div>
          <div className="p-2.5 bg-[#faf7f2] border border-[#d8cebb] rounded-xl">
            <span className="text-[10px] font-bold text-[#7a4820] block">Tor Steel (Fe 415)</span>
            <span className="text-xs font-mono font-bold text-[#3a2a1a]"><InlineMath math="x_{u,\text{max}} = 0.48 d" /></span>
          </div>
          <div className="p-2.5 bg-[#faf7f2] border border-[#d8cebb] rounded-xl">
            <span className="text-[10px] font-bold text-[#7a4820] block">TMT Steel (Fe 500)</span>
            <span className="text-xs font-mono font-bold text-[#3a2a1a]"><InlineMath math="x_{u,\text{max}} = 0.46 d" /></span>
          </div>
        </div>

        <div className="p-4 bg-[#faf7f2] border border-[#d8cebb] rounded-xl space-y-3">
          <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide block">
            Formulas for Limiting Moment of Resistance (<InlineMath math="M_{u,\text{lim}}" />):
          </span>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 bg-white rounded-lg border border-[#e2d5c3]">
              <span className="font-bold text-blue-900 block mb-1">
                • For Case I (<InlineMath math="x_{u,\text{max}} \le D_f" />):
              </span>
              <BlockMath math="M_{u,\text{lim}} = 0.36 f_{ck} b_f x_{u,\text{max}} (d - 0.42 x_{u,\text{max}})" />
            </div>

            <div className="p-2.5 bg-white rounded-lg border border-[#e2d5c3]">
              <span className="font-bold text-emerald-900 block mb-1">
                • For Case II(A) (<InlineMath math="x_{u,\text{max}} > D_f" /> and <InlineMath math="D_f/d \le 0.2" />):
              </span>
              <BlockMath math="M_{u,\text{lim}} = 0.36 f_{ck} b_w x_{u,\text{max}} (d - 0.42 x_{u,\text{max}}) + 0.45 f_{ck} (b_f - b_w) D_f \left(d - \frac{D_f}{2}\right)" />
            </div>

            <div className="p-2.5 bg-white rounded-lg border border-[#e2d5c3]">
              <span className="font-bold text-amber-900 block mb-1">
                • For Case II(B) (<InlineMath math="x_{u,\text{max}} > D_f" /> and <InlineMath math="D_f/d > 0.2" />):
              </span>
              <BlockMath math="M_{u,\text{lim}} = 0.36 f_{ck} b_w x_{u,\text{max}} (d - 0.42 x_{u,\text{max}}) + 0.45 f_{ck} (b_f - b_w) y_f \left(d - \frac{y_f}{2}\right)" />
              <p className="text-[10px] text-center text-[#7a5a30] mt-1">
                where <InlineMath math="y_f = 0.15 x_{u,\text{max}} + 0.65 D_f \le D_f" />.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 10: DOUBLY REINFORCED FLANGED SECTIONS & TRANSVERSE REINFORCEMENT */}
      <div id="flanged-doubly-transverse" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
          <ShieldCheck className="w-4 h-4 text-[#7a4820]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
            10. Doubly Reinforced Flanged Sections & Transverse Reinforcement
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Doubly Reinforced Flanged Beams */}
          <div className="p-4 bg-[#faf7f2] border border-[#d8cebb] rounded-xl space-y-2">
            <span className="text-[11px] font-bold text-[#7a4820] uppercase tracking-wide flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />
              Doubly Reinforced Flanged Beams (<InlineMath math="M_u > M_{u,\text{lim}}" />)
            </span>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              When applied bending moment <InlineMath math="M_u" /> exceeds <InlineMath math="M_{u,\text{lim}}" /> and section dimensions (<InlineMath math="b_w, D_f, d" />) are restricted by architectural constraints, compression steel <InlineMath math="A_{sc}" /> is placed at cover depth <InlineMath math="d'" />.
            </p>
            <div className="bg-white p-2.5 rounded-lg border border-[#e2d5c3] space-y-1.5 text-xs">
              <div>
                <span className="font-bold text-[#3a2a1a]">Surplus Moment Resisted:</span>
                <BlockMath math="M_{u2} = M_u - M_{u,\text{lim}} = f_{sc} A_{sc} (d - d')" />
              </div>
              <div>
                <span className="font-bold text-[#3a2a1a]">Compression Steel Area:</span>
                <BlockMath math="A_{sc} = \frac{M_u - M_{u,\text{lim}}}{f_{sc} (d - d')}" />
              </div>
              <div>
                <span className="font-bold text-[#3a2a1a]">Additional Tension Steel:</span>
                <BlockMath math="A_{st2} = \frac{M_{u2}}{0.87 f_y (d - d')} \implies A_{st} = A_{st1} + A_{st2}" />
              </div>
            </div>
          </div>

          {/* Transverse Reinforcement in Flanges (Cl. 23.1.1) */}
          <div className="p-4 bg-[#faf7f2] border border-[#d8cebb] rounded-xl space-y-2">
            <span className="text-[11px] font-bold text-[#7a4820] uppercase tracking-wide flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" />
              Transverse Rebar in Flanges (IS 456 Cl. 23.1.1)
            </span>
            <p className="text-xs text-[#5a4030] leading-relaxed">
              To resist transverse bending of the cantilevered slab and transfer longitudinal shear stresses into the rib stem, transverse reinforcement must be provided across the entire effective flange width <InlineMath math="b_f" />:
            </p>
            <div className="bg-white p-2.5 rounded-lg border border-[#e2d5c3] space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-[#eee3d0] pb-1">
                <span className="font-bold text-[#3a2a1a]">For HYSD / TMT Bars (Fe 415/500):</span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-mono font-bold">≥ 0.12%</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#eee3d0] pb-1">
                <span className="font-bold text-[#3a2a1a]">For Mild Steel Bars (Fe 250):</span>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-mono font-bold">≥ 0.15%</span>
              </div>
              <p className="text-[10px] text-[#7a5a30] italic">
                Percentage is based on the gross cross-sectional area of the slab flange (<InlineMath math="b_f \times D_f" />). Bars must extend at least to the full effective flange width and anchor securely into the web.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 11: SUMMARY MATRIX TABLE */}
      <div id="flanged-summary-table" className="p-5 bg-white border border-[#cdc0aa] rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-[#e8ded0] pb-2">
          <Table className="w-4 h-4 text-[#7a4820]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7a4820]">
            11. Codal Analysis Summary Matrix (IS 456:2000 Quick Reference)
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[#d8cebb] rounded-xl overflow-hidden">
            <thead className="bg-[#3a2a1a] text-white">
              <tr>
                <th className="p-2.5 font-bold uppercase text-[10px]">Analysis Case</th>
                <th className="p-2.5 font-bold uppercase text-[10px]">Governing Condition</th>
                <th className="p-2.5 font-bold uppercase text-[10px]">Flange Stress</th>
                <th className="p-2.5 font-bold uppercase text-[10px]">Effective Flange Depth</th>
                <th className="p-2.5 font-bold uppercase text-[10px]">Formula for xu</th>
                <th className="p-2.5 font-bold uppercase text-[10px]">Formula for Mu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8ded0] bg-[#faf7f2]">
              <tr className="hover:bg-amber-50/50">
                <td className="p-2.5 font-bold text-blue-900">Case I</td>
                <td className="p-2.5 font-mono text-[11px]"><InlineMath math="x_u \le D_f" /></td>
                <td className="p-2.5 text-blue-800">Standard stress block</td>
                <td className="p-2.5 font-mono text-[11px]"><InlineMath math="x_u" /> (Rectangular <InlineMath math="b_f \times d" />)</td>
                <td className="p-2.5 font-mono text-[10.5px]"><InlineMath math="\frac{0.87 f_y A_{st}}{0.36 f_{ck} b_f}" /></td>
                <td className="p-2.5 font-mono text-[10.5px]"><InlineMath math="0.36 f_{ck} b_f x_u (d - 0.42 x_u)" /></td>
              </tr>
              <tr className="hover:bg-amber-50/50">
                <td className="p-2.5 font-bold text-emerald-900">Case II(A)</td>
                <td className="p-2.5 font-mono text-[11px]"><InlineMath math="x_u > D_f" /> & <InlineMath math="D_f \le \frac{3}{7} x_u" /></td>
                <td className="p-2.5 text-emerald-800">Uniform: <InlineMath math="0.45 f_{ck}" /></td>
                <td className="p-2.5 font-mono text-[11px]"><InlineMath math="y_f = D_f" /></td>
                <td className="p-2.5 font-mono text-[10.5px]"><InlineMath math="\frac{0.87 f_y A_{st} - 0.45 f_{ck}(b_f-b_w)D_f}{0.36 f_{ck} b_w}" /></td>
                <td className="p-2.5 font-mono text-[10.5px]"><InlineMath math="M_{uw} + 0.45 f_{ck}(b_f-b_w)D_f(d - D_f/2)" /></td>
              </tr>
              <tr className="hover:bg-amber-50/50">
                <td className="p-2.5 font-bold text-amber-900">Case II(B)</td>
                <td className="p-2.5 font-mono text-[11px]"><InlineMath math="x_u > D_f" /> & <InlineMath math="D_f > \frac{3}{7} x_u" /></td>
                <td className="p-2.5 text-amber-800">Non-uniform (parabolic entry)</td>
                <td className="p-2.5 font-mono text-[11px]"><InlineMath math="y_f = 0.15 x_u + 0.65 D_f" /></td>
                <td className="p-2.5 font-mono text-[10.5px]"><InlineMath math="\frac{0.87 f_y A_{st} - 0.45 f_{ck}(b_f-b_w)y_f}{0.36 f_{ck} b_w}" /></td>
                <td className="p-2.5 font-mono text-[10.5px]"><InlineMath math="M_{uw} + 0.45 f_{ck}(b_f-b_w)y_f(d - y_f/2)" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 12: INTERACTIVE FLANGED SECTION SOLVER */}
      <div id="flanged-calculator" className="p-5 bg-gradient-to-br from-[#faf7f2] to-[#f4ebe0] border-2 border-[#bfa886] rounded-2xl shadow-md space-y-5">
        <div className="flex items-center justify-between border-b border-[#d8cebb] pb-2">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#7a4820]" />
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#7a4820]">
              12. Interactive Flanged Section Analysis Engine
            </h4>
          </div>
          <span className="text-[10px] px-2.5 py-1 bg-[#3a2a1a] text-white rounded-full font-bold">
            Live IS 456 Solver
          </span>
        </div>

        <p className="text-xs text-[#5a4030]">
          Adjust flange parameters, rib dimensions, concrete grade, and rebar to observe the automatic classification into <strong>Case I, Case II(A), or Case II(B)</strong> with full step-by-step numbers.
        </p>

        {/* Input Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-[#cdc0aa]">
          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Beam Type</label>
            <select
              value={beamType}
              onChange={(e) => setBeamType(e.target.value as 'T' | 'L')}
              className="w-full text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
            >
              <option value="T">T-Beam (Interior)</option>
              <option value="L">L-Beam (Edge)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Concrete fck (MPa)</label>
            <select
              value={fck}
              onChange={(e) => setFck(Number(e.target.value))}
              className="w-full text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
            >
              <option value={20}>M20 (20 MPa)</option>
              <option value={25}>M25 (25 MPa)</option>
              <option value={30}>M30 (30 MPa)</option>
              <option value={35}>M35 (35 MPa)</option>
              <option value={40}>M40 (40 MPa)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Steel Grade fy (MPa)</label>
            <select
              value={fy}
              onChange={(e) => setFy(Number(e.target.value))}
              className="w-full text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
            >
              <option value={250}>Fe 250 (Mild Steel)</option>
              <option value={415}>Fe 415 (Tor / HYSD)</option>
              <option value={500}>Fe 500 (TMT)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Effective Flange bf (mm)</label>
            <input
              type="number"
              value={bf}
              step={50}
              min={bw}
              onChange={(e) => setBf(Number(e.target.value))}
              className="w-full text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Web Width bw (mm)</label>
            <input
              type="number"
              value={bw}
              step={25}
              min={150}
              onChange={(e) => setBw(Number(e.target.value))}
              className="w-full text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Flange Depth Df (mm)</label>
            <input
              type="number"
              value={Df}
              step={10}
              min={80}
              onChange={(e) => setDf(Number(e.target.value))}
              className="w-full text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Effective Depth d (mm)</label>
            <input
              type="number"
              value={d}
              step={25}
              min={200}
              onChange={(e) => setD(Number(e.target.value))}
              className="w-full text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#7a4820] uppercase block mb-1">Tension Bars Ast</label>
            <div className="flex gap-1 items-center">
              <input
                type="number"
                value={numBars}
                min={2}
                max={12}
                onChange={(e) => setNumBars(Number(e.target.value))}
                className="w-12 text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
              />
              <span className="text-xs">× Φ</span>
              <select
                value={barDia}
                onChange={(e) => setBarDia(Number(e.target.value))}
                className="flex-1 text-xs p-1.5 border rounded bg-[#faf7f2] border-[#cdc0aa] font-medium"
              >
                <option value={12}>12 mm</option>
                <option value={16}>16 mm</option>
                <option value={20}>20 mm</option>
                <option value={25}>25 mm</option>
                <option value={32}>32 mm</option>
              </select>
            </div>
            <span className="text-[9px] text-[#7a5a30] block mt-0.5">
              Ast = {Math.round(Ast)} mm²
            </span>
          </div>
        </div>

        {/* Results Panel */}
        <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e8ded0] pb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#3a2a1a] uppercase">Detected Analysis Mode:</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                calculatedCase === 'Case I' 
                  ? 'bg-blue-100 text-blue-900 border border-blue-300' 
                  : calculatedCase === 'Case II(A)' 
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' 
                    : 'bg-amber-100 text-amber-900 border border-amber-300'
              }`}>
                {calculatedCase}
              </span>
            </div>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
              xu <= xuMax ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900'
            }`}>
              {sectionStatus}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 bg-[#faf7f2] border border-[#d8cebb] rounded-xl">
              <span className="text-[10px] text-[#7a5a30] uppercase font-bold block">Neutral Axis (xu)</span>
              <span className="text-sm font-bold text-[#3a2a1a] font-mono">{xu.toFixed(1)} mm</span>
              <span className="text-[9px] text-[#8a725e] block">Df = {Df} mm</span>
            </div>

            <div className="p-3 bg-[#faf7f2] border border-[#d8cebb] rounded-xl">
              <span className="text-[10px] text-[#7a5a30] uppercase font-bold block">Limiting Axis (xu,max)</span>
              <span className="text-sm font-bold text-[#3a2a1a] font-mono">{xuMax.toFixed(1)} mm</span>
              <span className="text-[9px] text-[#8a725e] block">{xuMaxFactor} × d</span>
            </div>

            <div className="p-3 bg-[#faf7f2] border border-[#d8cebb] rounded-xl">
              <span className="text-[10px] text-[#7a5a30] uppercase font-bold block">
                {calculatedCase === 'Case II(B)' ? 'Equiv. Depth (yf)' : 'Flange Depth (Df)'}
              </span>
              <span className="text-sm font-bold text-[#3a2a1a] font-mono">{yf.toFixed(1)} mm</span>
              <span className="text-[9px] text-[#8a725e] block">{isUniform ? 'Uniform Stress' : 'Fictitious depth'}</span>
            </div>

            <div className="p-3 bg-amber-50/70 border border-amber-300 rounded-xl">
              <span className="text-[10px] text-amber-900 uppercase font-bold block">Capacity (Mu)</span>
              <span className="text-base font-bold text-amber-950 font-mono">{Mu.toFixed(1)} kNm</span>
              <span className="text-[9px] text-amber-800 block">Mu,lim = {MuLim.toFixed(1)} kNm</span>
            </div>
          </div>

          {/* Internal Forces Breakdown */}
          <div className="p-3 bg-[#faf7f2] border border-[#d8cebb] rounded-lg text-xs space-y-1">
            <span className="font-bold text-[#7a4820] text-[11px] block">Internal Force Equilibrium Verification:</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] pt-1">
              <div>• Web Force <InlineMath math="C_w" />: <strong>{(Cw / 1000).toFixed(1)} kN</strong></div>
              <div>• Flange Force <InlineMath math="C_f" />: <strong>{(Cf / 1000).toFixed(1)} kN</strong></div>
              <div>• Steel Tension <InlineMath math="T" />: <strong>{(T / 1000).toFixed(1)} kN</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlangedBeamSection;
