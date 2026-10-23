import { BookOpen, Scale, ShieldCheck, Zap, Anchor, Scissors, ShieldAlert, RotateCw } from 'lucide-react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ServiceabilityLSMSection from './ServiceabilityLSMSection';
import ReinforcementDetailingSection from './ReinforcementDetailingSection';
import SlabChapterSection from './SlabChapterSection';
import CompressionChapterSection from './CompressionChapterSection';
import FootingsChapterSection from './FootingsChapterSection';
import StaircaseChapterSection from './StaircaseChapterSection';
import EarthquakeDuctileChapterSection from './EarthquakeDuctileChapterSection';

const Textbook = () => {
  return (
    <div 
      className="h-full overflow-y-auto custom-scrollbar max-w-4xl mx-auto w-full px-6 sm:px-10 py-8 space-y-10 bg-transparent text-[#3a2a1a]"
      style={{ fontFamily: 'Georgia, serif' }}
    >
      {/* Quick Chapter Navigation Bar */}
      <nav aria-label="Chapter navigation" className="sticky top-0 z-20 bg-[#fdfaf5]/95 backdrop-blur-md border border-[#d8cebb] rounded-xl p-2.5 shadow-sm flex items-center gap-1.5 overflow-x-auto text-[11px] font-sans font-bold">
        <span className="text-[#8a6a48] px-2 uppercase tracking-wider text-[10px] shrink-0">Chapters:</span>
        <a href="#chapter-1" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 1 Intro</a>
        <a href="#chapter-2" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 2 WSM</a>
        <a href="#chapter-3" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 3 LSM</a>
        <a href="#chapter-4" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 4 Detailing</a>
        <a href="#chapter-5" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 5 Slabs</a>
        <a href="#chapter-6" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 6 Compression</a>
        <a href="#chapter-7" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 7 Footings</a>
        <a href="#chapter-8" className="px-2.5 py-1 rounded-lg bg-white border border-[#d8cebb] text-[#5a4030] hover:bg-[#3a2a1a] hover:text-white transition-all shrink-0">Ch 8 Stairs</a>
        <a href="#chapter-9" className="px-2.5 py-1 rounded-lg bg-amber-700 border border-amber-800 text-white hover:bg-black transition-all shrink-0 shadow-xs">Ch 9 Earthquake</a>
      </nav>
      {/* Chapter 1 */}
      <section className="space-y-8">
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#3a2a1a]">
          <BookOpen className="w-6 h-6 text-[#7a4820]" />
          Chapter 1: INTRODUCTION & GENERAL PRINCIPLES OF RCC
        </h1>

        {/* 1.1 Intro block */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h2 className="text-lg font-bold text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
            1.1 Concept of Plain &amp; Reinforced Concrete
          </h2>
          <p>
            <strong>Plain Concrete</strong> is a composite material consisting of a consistent mixture of binders (solids/fluids) and fillers. When cement concrete is utilized without reinforcing steel, it is standardly designated as <strong>Plain Cement Concrete (PCC)</strong>.
          </p>
          
          <div className="bg-red-50/60 border border-red-100 rounded-xl p-4 space-y-3">
            <h3 className="font-bold text-xs text-red-900 uppercase tracking-wider">Drawbacks of PCC</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed text-red-950">
              <div className="space-y-1">
                <p>• <strong>Extremely Low Tensile Strength:</strong> PCC is exceptionally weak when pulled, meaning it cannot resist structural tensile tension stresses without instantaneous cracking.</p>
                <p>• <strong>Highly Brittle (Lack of Ductility):</strong> PCC fails suddenly and catastrophically once its ultimate strength is reached, with no prior warning or visible plastic strain deformation.</p>
                <p>• <strong>Prone to Cracking:</strong> PCC is highly susceptible to severe cracking caused by thermal expansion/contraction, dry shrinkage as composite moisture evaporates, and creep loads over time.</p>
              </div>
              <div className="space-y-1">
                <p>• <strong>Requires Massive Sizes:</strong> To carry even modest bending moments, components must be cast in very thick and bulky sizes, which is excessively heavy, space-consuming, and uneconomical.</p>
                <p>• <strong>Poor Dynamic Load Resistance:</strong> Perform very poorly under vibrations, rapid structural impact dynamics, or high seismic (earthquake) movements.</p>
              </div>
            </div>
          </div>

          <p className="mt-4">
            To address these structural limitations, composite elements with superior pulling strengths are utilized inside concrete. <strong>Reinforced Concrete (RC)</strong> is a heterogeneous composite material where high-strength elements (such as steel bars, bamboo strips, or carbon fibers) are strategic embedded. When cement concrete serves as the primary matrix, the resulting material is <strong>Reinforced Cement Concrete (RCC)</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            <div className="bg-emerald-50/40 p-4 rounded-xl border border-emerald-100 space-y-2">
              <h3 className="font-bold text-xs text-emerald-900 border-b border-emerald-100 pb-1 uppercase tracking-wider">Advantages of RCC</h3>
              <ul className="text-xs space-y-1 text-emerald-950 list-decimal list-inside leading-relaxed">
                <li><strong>High strength:</strong> Superb double-resistance to both intense Compression &amp; Tension loads.</li>
                <li><strong>Mouldability:</strong> Fluid concrete easily pours into any complex geometric woodwork context.</li>
                <li><strong>Perfect bond / connection:</strong> High physical adhesion and ribs prevent slip under severe loads.</li>
                <li><strong>Fire resistance:</strong> Protective cover prevents steel grids from heat softening during fire events.</li>
                <li><strong>Durability:</strong> Highly stable material immune to decay, dry rot, or atmospheric erosion.</li>
                <li><strong>Ductility &amp; Rigidity:</strong> Yielding steel deforms visibly prior to collapse, ensuring ample evacuation notice.</li>
                <li><strong>Economical:</strong> Local raw materials lower procurement costs over composite steel frames.</li>
                <li><strong>Low maintenance cost:</strong> Zero paint requirements or regular corrosion repairs are necessary.</li>
                <li><strong>Rust free structure:</strong> Alkaline environment inside dense concrete protects steel rebars from rusting.</li>
                <li><strong>Hydraulic Performance:</strong> Extremely reliable material for water-retaining cisterns and water works.</li>
              </ul>
            </div>

            <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 space-y-2">
              <h3 className="font-bold text-xs text-amber-900 border-b border-amber-100 pb-1 uppercase tracking-wider">Drawbacks of RCC</h3>
              <ul className="text-xs space-y-1 text-amber-950 list-decimal list-inside leading-relaxed">
                <li><strong>Heavy self-weight:</strong> High composite density adds severe dead weights to underlying foundation structures.</li>
                <li><strong>Slim section limitations:</strong> It is unable to satisfy rigid code safety design limits if slim or highly delicate structures are attempted.</li>
                <li><strong>Bond cracking:</strong> Shrinkage and localized failures occur if a perfect bond is not fully secured throughout the span.</li>
                <li><strong>Corrosion risk:</strong> Corrosion can propagate quickly if Nominal Cover is insufficient, degrading structural integrity.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 1.2 Design Methods Comparison */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h2 className="text-lg font-bold text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
            1.2 Comparison of Structural Design Methods
          </h2>
          <p>
            Historically, RCC design has evolved through different engineering philosophies, progressing from deterministic safety coefficients to partial safety factors split across ultimate failure and service performance checks:
          </p>
          <div className="overflow-x-auto rounded-xl border border-[#cdc0aa] bg-white">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#5a4030] text-amber-50">
                  <th className="p-3 border-b border-[#cdc0aa] font-bold">Feature</th>
                  <th className="p-3 border-b border-[#cdc0aa] font-bold">Working Stress Method (WSM)</th>
                  <th className="p-3 border-b border-[#cdc0aa] font-bold">Ultimate Load Method (ULM)</th>
                  <th className="p-3 border-b border-[#cdc0aa] font-bold">Limit State Method (LSM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#cdc0aa] text-[#4a3423] font-medium bg-amber-50/10">
                <tr>
                  <td className="p-3 font-bold bg-[#fcf8f2]">Basic Theory</td>
                  <td className="p-3">Deterministic / Linear Elastic</td>
                  <td className="p-3">Plastic / Ultimate Strength</td>
                  <td className="p-3">Semi-Probabilistic / Plastic &amp; Service</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-[#fcf8f2]">Loads Used</td>
                  <td className="p-3">Actual Working Loads</td>
                  <td className="p-3">Ultimate Loads (Magnified)</td>
                  <td className="p-3">Factored Loads &amp; Working Loads</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-[#fcf8f2]">Material Safety</td>
                  <td className="p-3">Factor of Safety (FOS) on Stress</td>
                  <td className="p-3">None explicitly on material</td>
                  <td className="p-3">Partial Safety Factors (<InlineMath math="\gamma_m" />)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-[#fcf8f2]">Economy</td>
                  <td className="p-3">Uneconomical (Bulky sections)</td>
                  <td className="p-3">Highly Economical (Thin sections)</td>
                  <td className="p-3">Optimized &amp; Well Balanced</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-[#fcf8f2]">Serviceability</td>
                  <td className="p-3">Automatically satisfied</td>
                  <td className="p-3">Completely ignored</td>
                  <td className="p-3">Rigorously checked and satisfied</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 1.3 Performance-Based Design (PBD) */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h2 className="text-lg font-bold text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
            1.3 Performance-Based Design (PBD)
          </h2>
          <p>
            <strong>Performance-Based Design (PBD)</strong> is a modern engineering approach that designs structures to achieve explicit, quantifiable performance targets (pre-defined damage levels) during specific hazard levels (such as rare seismic events), rather than strictly adhering to rigid empirical rules in prescriptive codes.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-2">
            <div className="p-3 border border-blue-100 bg-blue-50/50 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-blue-700 uppercase">1. Operational (O)</span>
              <p className="text-[11px] leading-snug">No structural or non-structural damage occurs. The building remains fully functional immediately following earthquakes (e.g., critical hospitals, command centers).</p>
            </div>
            <div className="p-3 border border-emerald-100 bg-emerald-50/50 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-emerald-700 uppercase">2. Immediate Occupancy (IO)</span>
              <p className="text-[11px] leading-snug">Very minor damage occurs. Basic structural frameworks remain safe and stable; occupants can re-occupy the building immediately.</p>
            </div>
            <div className="p-3 border border-amber-100 bg-amber-50/50 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-amber-700 uppercase">3. Life Safety (LS)</span>
              <p className="text-[11px] leading-snug">Significant structural and wall damage occurs. Major components withstand cracking without sudden collapse, ensuring maximum life safety protection.</p>
            </div>
            <div className="p-3 border border-red-100 bg-red-50/50 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-red-700 uppercase">4. Collapse Prevention (CP)</span>
              <p className="text-[11px] leading-snug">The structural framework is on the absolute verge of complete failure. It survives long enough for life evacuation but must be demolished afterwards.</p>
            </div>
          </div>

          <div className="bg-white border border-[#cdc0aa] p-4 rounded-xl space-y-2 mt-2">
            <h3 className="font-bold text-xs text-[#3a2a1a] uppercase">Key Differences from Traditional Prescriptive Design:</h3>
            <ul className="list-disc list-inside text-xs space-y-1 pl-1">
              <li><strong>Deformation Tracking:</strong> PBD focuses directly on tracking drift parameters, structural deflections, and material strains rather than just force limit constants.</li>
              <li><strong>Advanced Non-Linear Simulations:</strong> Relies on rigorous computer simulations (non-linear static pushover and dynamic time history analyses) to model progressive material yielding during disaster loadings.</li>
            </ul>
          </div>
        </div>

        {/* 1.4 Statistical Analysis of Strengths and Loads */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h2 className="text-lg font-bold text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
            1.4 Statistical Analysis of Strengths &amp; Loads
          </h2>
          <p>
            In actual construction context, material strengths (for concrete and steel rebars) and concrete loadings are never absolute constants. Due to variations in field concrete mixing, steel grade tolerances, and load dynamics, they behave as statistical distributions. High-safety structural engineering relies on probability models matching the <strong>Normal Distribution Curve (Gaussian Curve)</strong>.
          </p>

          <div className="flex flex-col lg:flex-row gap-6 items-center bg-white p-4 rounded-xl border border-[#cdc0aa] shadow-sm">
            <div className="w-full lg:w-1/2 space-y-4">
              <h3 className="font-bold text-xs text-[#3a2a1a] uppercase bg-amber-50 px-2 py-1 inline-block rounded">I. Characteristic Strength (<InlineMath math="f_{ck}" /> or <InlineMath math="\sigma_k" />)</h3>
              <p className="text-xs">
                The characteristic strength is defined as that value of material strength below which not more than <strong>5%</strong> of the test results are expected to fall.
              </p>
              <ul className="text-xs list-disc pl-5 space-y-1">
                <li><strong>Concrete:</strong> Represented by 28-day compressive cylinder/cube strength (<InlineMath math="f_{ck}" />).</li>
                <li><strong>Steel:</strong> Represented by yield stress (<InlineMath math="f_y" />) or 0.2% proof stress.</li>
              </ul>
              <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-lg text-xs font-mono">
                <span className="font-bold">Formula:</span> <BlockMath math="\sigma_k = \bar{x} - 1.64\sigma" />
                <p className="text-[10px] text-indigo-900 mt-1 leading-normal">
                  Where <InlineMath math="\bar{x}" /> is the mean (average) strength from samples, <InlineMath math="\sigma" /> is standard deviation, and 1.64 represents the standard statistical coefficient of the 5% exclusion tail.
                </p>
              </div>
              <div className="bg-[#fcf8f2] p-2.5 rounded border text-[11px]">
                <strong>Generally Expressed as: M30</strong><br/>
                • <strong>M:</strong> Mix design.<br/>
                • <strong>30:</strong> Specified characteristic Compressive strength of 150 mm cubes/cylinder (<InlineMath math="150 \times 300\text{ mm}" />)/prism (<InlineMath math="75\times 75\times 300\text{ mm}" />) after 28 days of wet curing = <InlineMath math="30\text{ MPa}" />.
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col items-center gap-3">
              <p className="text-[10px] font-bold text-[#5a4030]">Normal Distribution &amp; Safety Thresholds</p>
              <svg viewBox="0 0 320 140" className="w-full max-w-[325px] bg-[#FAF8F5] rounded border border-[#e8dfc9] p-2">
                {/* Horizontal Baseline */}
                <line x1="10" y1="115" x2="310" y2="115" stroke="#3a2a1a" strokeWidth="1" />
                <text x="300" y="125" fontSize="6" fill="#4a3423" textAnchor="end">Strength / Load Value (x)</text>
                
                {/* Symmetric Bell Curve */}
                <path d="M 20,115 C 60,115 100,115 110,100 C 120,85 130,22 160,22 C 190,22 200,85 210,105 C 220,115 260,115 300,115" fill="none" stroke="#4a3423" strokeWidth="1.5" />
                
                {/* Mean Line */}
                <line x1="160" y1="22" x2="160" y2="115" stroke="#78350f" strokeWidth="1" strokeDasharray="2,2" />
                <text x="160" y="15" fontSize="7" fill="#78350f" fontWeight="bold" textAnchor="middle">Mean (x̄)</text>
                
                {/* Left Shaded Limit area (5%) */}
                <path d="M 20,115 C 60,115 100,115 104,103 L 104,115 Z" fill="#ef4444" fillOpacity="0.3" />
                <line x1="104" y1="103" x2="104" y2="115" stroke="#dc2626" strokeWidth="0.75" strokeDasharray="1,1" />
                <text x="96" y="93" fontSize="6" fill="#dc2626" fontWeight="bold" textAnchor="end">f_ck (Char. Strength)</text>
                <text x="60" y="112" fontSize="5" fill="#b91c1c">5% Limit</text>
                
                {/* Right Shaded Limit Load area (5%) */}
                <path d="M 216,101 C 223,115 260,115 300,115 L 216,115 Z" fill="#3b82f6" fillOpacity="0.3" />
                <line x1="216" y1="101" x2="216" y2="115" stroke="#2563eb" strokeWidth="0.75" strokeDasharray="1,1" />
                <text x="225" y="91" fontSize="6" fill="#2563eb" fontWeight="bold" textAnchor="start">W_k (Char. Load)</text>
                <text x="260" y="112" fontSize="5" fill="#1d4ed8">5% Exceedance</text>
              </svg>
              <p className="text-[9px] text-[#7a5a30] text-center italic leading-tight">
                95% of material test cubes exceed the design characteristic strength; less than 5% of service loads are estimated to exceed the characteristic load limit.
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 mt-4">
            <div className="w-full lg:w-1/2 space-y-4 bg-white p-4 rounded-xl border border-[#cdc0aa] shadow-sm">
              <h3 className="font-bold text-xs text-[#3a2a1a] uppercase bg-blue-50 px-2 py-1 inline-block rounded">II. Characteristic Load (<InlineMath math="W_k" />)</h3>
              <p className="text-xs">
                The characteristic load is that value of load which has a <strong>95% probability</strong> of not being exceeded during the intended design life of the structure.
              </p>
              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-lg text-xs font-mono">
                <span className="font-bold">Formula:</span> <BlockMath math="W_k = \bar{x} + 1.64\sigma" />
                <p className="text-[10px] text-blue-900 mt-1 leading-normal">
                  Because loads work inversely to material strength (we design for high loads and conservative strengths), the 5% threshold is added (+) to the mean.
                </p>
              </div>
              <div className="bg-[#fcf8f2] p-2.5 rounded border text-[11px]">
                <strong>Generally Expressed as: Fe 415</strong><br/>
                • <strong>Fe:</strong> Iron (Reinforcement Steel chemistry).<br/>
                • <strong>415:</strong> Yield strength (or 0.2% proof strength) of material in MPa = <InlineMath math="415\text{ N/mm}^2" />.
              </div>
            </div>

            <div className="w-full lg:w-1/2 bg-white p-4 rounded-xl border border-[#cdc0aa] shadow-sm space-y-3">
              <h3 className="font-bold text-xs text-[#3a2a1a] uppercase border-b pb-1">III. Practical Application in Codes</h3>
              <p className="text-xs text-[#5a4030]">
                In real-world engineering, there is often insufficient statistical data to evaluate real-time loads probabilistically. Standard engineering codes prescribe baseline characteristic values:
              </p>
              <ul className="text-xs space-y-2">
                <li className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 bg-neutral-100 text-[#3a2a1a] font-bold rounded text-[9px] min-w-[45px] text-center">IS 875</span>
                  <div>
                    <p className="font-bold leading-none text-[#3a2a1a]">Design Loads on Buildings and Structures</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Includes Dead Loads (Part 1), Imposed/Live Loads (Part 2), Wind Loads (Part 3), Snow Loads (Part 4), and Special Load Combinations (Part 5).</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 bg-neutral-100 text-[#3a2a1a] font-bold rounded text-[9px] min-w-[45px] text-center">IS 1893</span>
                  <div>
                    <p className="font-bold leading-none text-[#3a2a1a]">Criteria for Earthquake Resistant Design</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Prescribes factors representing the geographical zones, responsive spectra, and calculated seismic load combinations.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 1.5 The Structural Design Process (4 Adaptations) */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h2 className="text-lg font-bold text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
            1.5 The Structural Design Process
          </h2>
          <p>
            The structural design process transforms raw architectural plans into a safe, buildable, and durable reinforced concrete structure. It relies on four primary engineering adaptations:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2 hover:shadow-sm transition-shadow">
              <p className="font-bold text-xs text-[#7a4820] border-b pb-1">1. Adaptation of Material</p>
              <ul className="text-xs space-y-1.5 text-[#5a4030]">
                <li>
                  <strong>Composite Action:</strong> Deform together under load due to nearly identical coefficients of thermal expansion:
                  <div className="mt-1 font-mono text-[10px] bg-[#fdfdfd] border py-1 px-2 rounded inline-flex gap-4">
                    <span>Steel: <InlineMath math="12 \times 10^{-6}/^\circ\text{C}" /></span>
                    <span>Concrete: <InlineMath math="11 \times 10^{-6}/^\circ\text{C}" /></span>
                  </div>
                </li>
                <li>
                  <strong>Grade Selection:</strong> Adapting concrete grades (M20, M25 to M50+) and steel rebars (Fe415, Fe500, Fe550 High-Yield Strength Deformed bars) to optimize safety, economic costs, and structural durability.
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2 hover:shadow-sm transition-shadow">
              <p className="font-bold text-xs text-[#7a4820] border-b pb-1">2. Boundary Conditions</p>
              <ul className="text-xs space-y-1.5 text-[#5a4030]">
                <li>
                  <strong>Support Modeling:</strong> Boundary conditions must be simulated as Fixed (resisting movement and rotation), Pinned, Roller, or Continuous.
                </li>
                <li>
                  <strong>Impact on Behavior:</strong> Boundary parameters dictate the mathematical effective span (<InlineMath math="l_e" />) of beams/slabs and effective length (<InlineMath math="l_{ef}" />) of compression columns, altering mechanical load distribution.
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2 hover:shadow-sm transition-shadow">
              <p className="font-bold text-xs text-[#7a4820] border-b pb-1">3. Geometric Parameters</p>
              <ul className="text-xs space-y-1.5 text-[#5a4030]">
                <li>
                  <strong>Sectional Dimensions:</strong> Includes defining width (<InlineMath math="b" />), total overall depth (<InlineMath math="D" />), and effective depth (<InlineMath math="d" /> — from compression edge to tension centroid).
                </li>
                <li>
                  <strong>Slenderness &amp; Aspect Ratios:</strong> Dictate column slenderness limits (<InlineMath math="\lambda" />) to categorize columns (short vs long), and section side ratios (<InlineMath math="l_y / l_x" />) to classify slab distribution systems into one-way or two-way.
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2 hover:shadow-sm transition-shadow">
              <p className="font-bold text-xs text-[#7a4820] border-b pb-1">4. Surrounding / Environmental Conditions</p>
              <ul className="text-xs space-y-1.5 text-[#5a4030]">
                <li>
                  <strong>Exposure Classes:</strong> IS 456:2000 classifies environments into five concrete durability levels: <em>Mild, Moderate, Severe, Very Severe, and Extreme</em>.
                </li>
                <li>
                  <strong>Durability Detailing:</strong> Environment parameters govern the required Nominal concrete cover (ranging from 20 mm up to 75 mm) to seal structural steel rebars from oxygen, humidity, carbonation, and chemical ingress.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 1.6 Material Theories and Design Methods */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h2 className="text-lg font-bold text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
            1.6 Basis for Design (Theories &amp; Methods)
          </h2>
          <p>
            The &quot;Basis for Design&quot; defines the mathematical models used to evaluate stress profiles and capacity limits, combining specific material response theories with corresponding calculation regimes:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="p-4 bg-[#fdfaf5] border border-[#d8cebb] rounded-xl space-y-2">
              <h3 className="font-bold text-xs text-[#3a2a1a] uppercase bg-[#ecdcb9]/50 px-2 py-0.5 rounded inline-block">1. Material Theories Used</h3>
              <div className="space-y-2 text-xs text-[#5a4030]">
                <p>• <strong>Elastic Theory:</strong> Material behaves linearly; strain is directly proportional to stress, obeying Hooke's Law (<InlineMath math="E = \text{const}" />). Structure fully returns to original shape upon unloading.</p>
                <p>• <strong>Plastic Theory:</strong> Acknowledges non-linear plastic strains of concrete and permanent yielding of steel at high loads. Accepts plastic stress redistribution prior to mechanical collapse.</p>
                <p>• <strong>Elastoplastic (Idealized) Theory:</strong> The basis for contemporary limit state equations. Steel is modeled as perfectly linear-elastic up to yield strain, then perfectly plastic; concrete is designed using a standardized parabolic-rectangular stress block.</p>
              </div>
            </div>

            <div className="p-4 bg-[#fdfaf5] border border-[#d8cebb] rounded-xl space-y-2">
              <h3 className="font-bold text-xs text-[#3a2a1a] uppercase bg-[#ecdcb9]/50 px-2 py-0.5 rounded inline-block">2. Design Methods Framework</h3>
              <div className="space-y-2 text-xs text-[#5a4030]">
                <p>• <strong>Working Stress Method (WSM):</strong> Rooted purely in <em>Elastic Theory</em>. Stress limits are kept conservatively low, beneath actual yield material points under normal working loads via constant Factors of Safety.</p>
                <p>• <strong>Ultimate Load Method (ULM / USM):</strong> Rooted in <em>Plastic Theory</em>. Multiplies actual working loads by safe factoring multipliers to calculate collapse safety, ignoring service-level deflection or severe crack limits.</p>
                <p>• <strong>Limit State Method (LSM):</strong> The modern standard. Separates ultimate design check goals: calculating raw collapse safety under factored magnification loads (<em>Limit State of Collapse</em>), and checking service cracks/deflections under real loads (<em>Limit State of Serviceability</em>) using an elastoplastic basis.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 1.7 Relevant Codes and Standards */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h2 className="text-lg font-bold text-[#3a2a1a] border-b border-[#d8cebb] pb-1">
            1.7 Relevant Codes &amp; Standards
          </h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-[#4a3423] rounded-full text-[10px] font-bold border border-amber-200 transition-colors">
              IS 456:2000 (Reaffirmed 2021) — Plain &amp; Reinforced Concrete Code of Practice
            </span>
            <span className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-[#4a3423] rounded-full text-[10px] font-bold border border-amber-200 transition-colors">
              IS 1893 (Parts 1-2) — Seismic Design Criteria for RCC Structural Systems
            </span>
            <span className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-[#4a3423] rounded-full text-[10px] font-bold border border-amber-200 transition-colors">
              IS 13920 — Ductile Detailing of Earthquake-Resistant RCC Frames
            </span>
            <span className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-[#4a3423] rounded-full text-[10px] font-bold border border-amber-200 transition-colors">
              SP 16 — Design Aids for Reinforced Concrete per IS 456
            </span>
            <span className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-[#4a3423] rounded-full text-[10px] font-bold border border-amber-200 transition-colors">
              IS 875 (Parts 1-5) — Structural Baseline Design Loading Standards
            </span>
            <span className="px-4 py-1 bg-amber-100 hover:bg-amber-200 text-[#4a3423] rounded-full text-[10px] font-bold border border-amber-200 transition-colors">
              Nepal Building Code (NBC 105, NBC 205, etc.) — Regional Provisions
            </span>
          </div>
        </div>


      </section>

      {/* Chapter 2 */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
          <Scale className="w-6 h-6 text-amber-700" />
          Chapter 2: Working Stress Method (WSM) / Modular Ratio / Allowable Stress Method
        </h2>

        {/* Overview & History */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Overview &amp; History
          </h3>
          <div className="bg-white/60 p-4 rounded-xl border border-[#cdc0aa] space-y-2">
            <ul className="list-disc list-inside space-y-1.5 text-xs">
              <li><strong>Timeline:</strong> Widely used between 1900 – 1960.</li>
              <li><strong>Standard Code Reference:</strong> Detailed in <strong>Annex B of IS 456:2000</strong>.</li>
              <li><strong>Common Applications:</strong> Primarily used in structures like Bunkers, Silos, and <em>Pani Tyanki</em> (Water Reservoirs) where cracking must be minimized.</li>
            </ul>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Assumptions of WSM */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Assumptions of WSM
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-amber-50/30 border border-[#cdc0aa] rounded-xl space-y-2 text-xs">
              <p><strong>1. Plane Sections Remain Plane:</strong> A plane section remains plane before and after bending. This implies that strain is linear across the depth, and stress is directly proportional to the distance from the Neutral Axis (<InlineMath math="NA" />).</p>
              <p><strong>2. Perfect Bond:</strong> The bond between concrete and steel is perfect. Therefore, the strain in steel equals the strain in the surrounding concrete (<InlineMath math="\varepsilon_s = \varepsilon_c" />).</p>
            </div>
            <div className="p-4 bg-amber-50/30 border border-[#cdc0aa] rounded-xl space-y-2 text-xs">
              <p><strong>3. Tensile Strength:</strong> Concrete is assumed to be completely cracked in the tension zone; all tensile stresses are carried entirely by the steel reinforcement, none by the concrete.</p>
              <p><strong>4. Hooke's Law:</strong> Both steel and concrete behave elastically and obey Hooke's Law (<InlineMath math="\text{Stress} \propto \text{Strain}" />). There are no initial residual stresses in the materials.</p>
            </div>
          </div>
          <div className="p-4 bg-white/60 border border-[#cdc0aa] rounded-xl text-xs">
            <p><strong>5. Constant Elastic Modulus:</strong> The Young's Modulus of Elasticity for both steel (<InlineMath math="E_s" />) and concrete (<InlineMath math="E_c" />) remains constant.</p>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Modular Ratio (m) */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Modular Ratio (<InlineMath math="m" />)
          </h3>
          <p className="text-xs">
            The modular ratio converts the steel area into an equivalent concrete area.
          </p>
          <div className="p-4 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-md">
            <BlockMath math="\text{Actual Modulus Ratio } (m) = \frac{E_s}{E_c}" />
          </div>

          <div className="bg-white/60 p-4 rounded-xl border border-[#cdc0aa] space-y-3">
            <p className="font-bold text-xs text-[#3a2a1a]">Material Constants:</p>
            <ul className="list-disc list-inside space-y-1.5 text-xs">
              <li><strong>Steel Modulus (<InlineMath math="E_s" />):</strong> <InlineMath math="2 \times 10^5 \text{ N/mm}^2" /> (or <InlineMath math="2 \times 10^{11} \text{ N/m}^2" />)</li>
              <li><strong>Concrete Modulus (<InlineMath math="E_c" />):</strong> <InlineMath math="5700\sqrt{f_{ck}} \text{ N/mm}^2" /> <span className="text-[#7a5a30] italic">*(Note: As per older versions/notes; modern IS 456 uses <InlineMath math="5000\sqrt{f_{ck}}" />)*</span></li>
            </ul>
            <p className="font-bold text-xs text-[#3a2a1a] pt-1">Code-defined Modular Ratio (Annex B, IS 456:2000):</p>
            <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-lg">
              <BlockMath math="m = \frac{280}{3\sigma_{cbc}}" />
            </div>
            <p className="text-[11px] text-[#7a5a30] italic">Where <InlineMath math="\sigma_{cbc}" /> is the permissible compressive stress of concrete in bending.</p>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Classification of RCC Beams */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Classification of RCC Beams
          </h3>
          
          <h4 className="font-bold text-[#3a2a1a] text-xs">1. Based on Reinforcement Location</h4>
          <ul className="list-disc list-inside space-y-1.5 text-xs pl-2">
            <li><strong>Singly Reinforced Beam:</strong> Reinforcement is provided only in the tension zone.</li>
            <li><strong>Doubly Reinforced Beam:</strong> Reinforcement is provided in both the tension and compression zones.</li>
          </ul>

          <div className="p-4 bg-amber-50/40 border border-[#cdc0aa] rounded-xl space-y-2">
            <h5 className="font-bold text-xs text-[#7a4820]">Why Doubly Reinforced Sections are Provided:</h5>
            <ol className="list-decimal list-inside space-y-1 text-xs">
              <li>When the cross-sectional depth is restricted due to functional or architectural/aesthetic requirements.</li>
              <li>To resist load reversals caused by dynamic forces like earthquakes or wind.</li>
              <li>When the structural design moment exceeds the maximum balancing moment capacity (<InlineMath math="M > M_{\text{bal}}" /> or <InlineMath math="M_u > M_{u,\text{lim}}" />) of a singly reinforced section.</li>
              <li>To enhance the overall ductility of the beam section.</li>
              <li>To hold up shear stirrups securely and ease practical construction issues.</li>
              <li>To satisfy serviceability criteria by reducing long-term deformations (creep and shrinkage).</li>
            </ol>
          </div>

          <h4 className="font-bold text-[#3a2a1a] text-xs mt-4">2. Based on Shape</h4>
          <p className="text-xs">Beams can be classified by their geometric cross-sections:</p>
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="p-2 bg-white rounded-lg border border-[#cdc0aa]">Rectangular</div>
            <div className="p-2 bg-white rounded-lg border border-[#cdc0aa]">Circular</div>
            <div className="p-2 bg-white rounded-lg border border-[#cdc0aa]">T-Beams</div>
            <div className="p-2 bg-white rounded-lg border border-[#cdc0aa]">L-Beams</div>
          </div>

          {/* Figure 2.1: Structural Shape Sketches for Beams */}
          <div className="bg-white p-6 rounded-xl border border-[#cdc0aa] shadow-sm flex flex-col items-center gap-4">
            <div className="text-center space-y-1">
              <h5 className="font-bold text-sm text-[#3a2a1a]">Structural Shape Sketches for Beams</h5>
              <p className="text-[11px] text-[#7a5a30] italic">Common RCC beam geometries and cross sections</p>
            </div>
            
            <svg viewBox="0 0 600 210" className="w-full max-w-[540px] bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-lg">
              {/* Shape 1: Standard Beam */}
              <g transform="translate(10, 0)">
                <rect x="35" y="45" width="80" height="80" fill="#F3ECE0" stroke="#7a4820" strokeWidth="2" rx="2" />
                <text x="75" y="155" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">Standard</text>
                <text x="75" y="170" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">Beam</text>
              </g>

              {/* Shape 2: Column / Round Beam */}
              <g transform="translate(10, 0)">
                <circle cx="225" cy="85" r="40" fill="#F3ECE0" stroke="#7a4820" strokeWidth="2" />
                <text x="225" y="155" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">Column /</text>
                <text x="225" y="170" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">Round Beam</text>
              </g>

              {/* Shape 3: Monolithic Slab-Beam */}
              <g transform="translate(10, 0)">
                <path 
                  d="M 325,45 L 425,45 L 425,70 L 395,70 L 395,125 L 355,125 L 355,70 L 325,70 Z" 
                  fill="#F3ECE0" 
                  stroke="#7a4820" 
                  strokeWidth="2" 
                />
                <text x="375" y="155" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">Monolithic</text>
                <text x="375" y="170" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">Slab-Beam</text>
              </g>

              {/* Shape 4: End-Spanning Beam */}
              <g transform="translate(10, 0)">
                <path 
                  d="M 485,45 L 565,45 L 565,125 L 525,125 L 525,70 L 485,70 Z" 
                  fill="#F3ECE0" 
                  stroke="#7a4820" 
                  strokeWidth="2" 
                />
                <text x="525" y="155" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">End-Spanning</text>
                <text x="525" y="170" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">Beam</text>
              </g>
            </svg>
            <p className="text-xs text-[#7a5a30] italic font-medium">
              Fig 2.1: Key geometric outlines of reinforced concrete members in practice.
            </p>
          </div>

          <h4 className="font-bold text-[#3a2a1a] text-xs mt-4">3. Based on Reinforcement Quantity</h4>
          <p className="text-xs">Beams are classified into three types depending on how much steel is provided relative to a perfectly balanced design:</p>
          
          <div className="overflow-x-auto rounded-xl border border-[#cdc0aa] bg-white">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#5a4030] text-amber-50 text-[11px]">
                  <th className="p-2.5 border-b border-[#cdc0aa] font-bold">Feature / Type</th>
                  <th className="p-2.5 border-b border-[#cdc0aa] font-bold">Balanced Section</th>
                  <th className="p-2.5 border-b border-[#cdc0aa] font-bold">Under-Reinforced Section</th>
                  <th className="p-2.5 border-b border-[#cdc0aa] font-bold">Over-Reinforced Section</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#cdc0aa] text-[#4a3423] font-medium bg-amber-50/10 text-[11px]">
                <tr>
                  <td className="p-2.5 font-bold bg-[#fcf8f2]">Failure Characteristics</td>
                  <td className="p-2.5">Concrete and steel reach their maximum allowable limits simultaneously at ultimate load.</td>
                  <td className="p-2.5">Steel reaches its permissible stress limit first.</td>
                  <td className="p-2.5">Concrete reaches its permissible stress limit first.</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold bg-[#fcf8f2]">Failure Mode</td>
                  <td className="p-2.5">Sudden/Simultaneous</td>
                  <td className="p-2.5 font-bold text-emerald-700">Ductile Failure <span className="font-normal">(gives warning through cracks)</span></td>
                  <td className="p-2.5 font-bold text-red-700 font-bold">Brittle Failure <span className="font-normal">(sudden collapse without warning)</span></td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold bg-[#fcf8f2]">Steel Amount</td>
                  <td className="p-2.5">Ideal / Balanced quantity</td>
                  <td className="p-2.5">Less steel than the balanced section</td>
                  <td className="p-2.5">More steel than the balanced section</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold bg-[#fcf8f2]">Neutral Axis Depth (<InlineMath math="x" />)</td>
                  <td className="p-2.5"><InlineMath math="x = x_c" /> (or <InlineMath math="x_u" />)</td>
                  <td className="p-2.5"><InlineMath math="x < x_c" /></td>
                  <td className="p-2.5"><InlineMath math="x > x_c" /></td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold bg-[#fcf8f2]">Moment of Resistance</td>
                  <td className="p-2.5"><InlineMath math="\text{MOR} = C \cdot z = T \cdot z" /></td>
                  <td className="p-2.5"><InlineMath math="\text{MOR} = T \cdot z" /></td>
                  <td className="p-2.5"><InlineMath math="\text{MOR} = C \cdot z" /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-[#7a5a30] italic pl-1">*(Where <InlineMath math="C" /> = Total Compressive Force, <InlineMath math="T" /> = Total Tensile Force, <InlineMath math="z" /> = Lever Arm, and <InlineMath math="x" /> = Actual Neutral Axis depth).*</p>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Load Resistance & Equivalent Area Concept */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Load Resistance &amp; Equivalent Area Concept
          </h3>
          <p className="text-xs">
            Using the relationship <InlineMath math="\sigma_s = m \cdot \sigma_c" />, the total axial load resistance (<InlineMath math="P" />) of a combined section is given by:
          </p>
          <div className="bg-white/60 p-4 rounded-xl border border-[#cdc0aa] space-y-2">
            <BlockMath math="P = P_c + P_s" />
            <BlockMath math="P = \sigma_c A_c + \sigma_s A_s" />
            <BlockMath math="P = \sigma_c A_c + (m \sigma_c) A_s" />
            <BlockMath math="P = \sigma_c (A_c + m A_s)" />
          </div>
          <p className="text-xs">
            Thus, the compressive stress in concrete is calculated using the equivalent concrete area (<InlineMath math="A_{\text{equivalent}}" />):
          </p>
          <div className="p-4 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-md">
            <BlockMath math="\sigma_c = \frac{P}{A_c + m A_s} = \frac{P}{A_{\text{equivalent}}}" />
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Singly Reinforced Section Analysis */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Singly Reinforced Section Analysis
          </h3>
          
          <div className="bg-white p-6 rounded-xl border border-[#cdc0aa] shadow-sm flex flex-col items-center gap-4">
            <div className="text-center space-y-1">
              <h5 className="font-bold text-sm text-[#3a2a1a]">Singly Reinforced Beam Strain &amp; Stress Profiles</h5>
              <p className="text-[11px] text-[#7a5a30] italic">W.S.M elastic design distribution of strain, stress, and equivalent concrete stress</p>
            </div>

            <svg viewBox="0 0 780 270" className="w-full bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-lg">
              <defs>
                {/* Diagonal hatching pattern for concrete compression zone */}
                <pattern id="concreteHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#8a6a50" strokeWidth="0.8" opacity="0.6" />
                </pattern>
              </defs>

              {/* Shared Horizontal Guide Lines */}
              {/* Neutral Axis (N.A.) */}
              <line x1="30" y1="100" x2="750" y2="100" stroke="#7a5a30" strokeWidth="1" strokeDasharray="3,3" />
              <text x="25" y="103" fontSize="9" fill="#7a5a30" fontWeight="bold" textAnchor="end">N.A.</text>
              <text x="755" y="103" fontSize="9" fill="#7a5a30" fontWeight="bold" textAnchor="start">N.A.</text>

              {/* Top fiber guide line */}
              <line x1="50" y1="40" x2="720" y2="40" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2,2" />
              {/* Steel level guide line */}
              <line x1="50" y1="200" x2="720" y2="200" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2,2" />

              {/* ========================================================================= */}
              {/* 1. SECTION OF A BEAM */}
              {/* ========================================================================= */}
              <g transform="translate(10, 0)">
                {/* Beam Outline */}
                <rect x="70" y="40" width="80" height="180" fill="#F3ECE0" stroke="#5a4030" strokeWidth="2" rx="1" />
                
                {/* Compression Zone Hatching (from Y=40 to Y=100) */}
                <rect x="70" y="40" width="80" height="60" fill="url(#concreteHatch)" />
                <line x1="70" y1="100" x2="150" y2="100" stroke="#5a4030" strokeWidth="1.5" strokeDasharray="2,2" />

                {/* Tension Reinforcement (3 bars) */}
                <circle cx="90" cy="200" r="5" fill="#1e293b" stroke="#ffffff" strokeWidth="1" />
                <circle cx="110" cy="200" r="5" fill="#1e293b" stroke="#ffffff" strokeWidth="1" />
                <circle cx="130" cy="200" r="5" fill="#1e293b" stroke="#ffffff" strokeWidth="1" />

                {/* Dimension b (Width) */}
                <line x1="70" y1="25" x2="150" y2="25" stroke="#7a5a30" strokeWidth="1" />
                <line x1="70" y1="21" x2="70" y2="29" stroke="#7a5a30" strokeWidth="1.2" />
                <line x1="150" y1="21" x2="150" y2="29" stroke="#7a5a30" strokeWidth="1.2" />
                <text x="110" y="18" fontSize="10" fill="#7a5a30" fontWeight="bold" textAnchor="middle">b</text>

                {/* Dimension d (Effective Depth) */}
                <line x1="50" y1="40" x2="50" y2="200" stroke="#7a5a30" strokeWidth="1" />
                <line x1="46" y1="40" x2="54" y2="40" stroke="#7a5a30" strokeWidth="1.2" />
                <line x1="46" y1="200" x2="54" y2="200" stroke="#7a5a30" strokeWidth="1.2" />
                <text x="42" y="125" fontSize="10" fill="#7a5a30" fontWeight="bold" textAnchor="end">d</text>

                {/* Diagram Label */}
                <text x="110" y="245" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">SECTION OF A BEAM</text>
              </g>

              {/* ========================================================================= */}
              {/* 2. STRAIN DIAGRAM */}
              {/* ========================================================================= */}
              <g transform="translate(10, 0)">
                {/* Vertical Reference Axis */}
                <line x1="280" y1="40" x2="280" y2="200" stroke="#94a3b8" strokeWidth="1" />

                {/* Strain Profile Line */}
                <line x1="310" y1="40" x2="235" y2="200" stroke="#0284c7" strokeWidth="2" />

                {/* Triangles fills */}
                <polygon points="280,40 310,40 280,100" fill="#e0f2fe" opacity="0.4" />
                <polygon points="280,100 235,200 280,200" fill="#e0f2fe" opacity="0.4" />

                {/* Strain labels */}
                {/* Top strain ε_c */}
                <line x1="280" y1="25" x2="310" y2="25" stroke="#0284c7" strokeWidth="1" />
                <line x1="280" y1="21" x2="280" y2="29" stroke="#0284c7" strokeWidth="1" />
                <line x1="310" y1="21" x2="310" y2="29" stroke="#0284c7" strokeWidth="1" />
                <text x="295" y="18" fontSize="10" fill="#0284c7" fontWeight="bold" textAnchor="middle">ε_c</text>

                {/* Bottom strain ε_t */}
                <line x1="235" y1="215" x2="280" y2="215" stroke="#0284c7" strokeWidth="1" />
                <line x1="235" y1="211" x2="235" y2="219" stroke="#0284c7" strokeWidth="1" />
                <line x1="280" y1="211" x2="280" y2="219" stroke="#0284c7" strokeWidth="1" />
                <text x="257" y="228" fontSize="10" fill="#0284c7" fontWeight="bold" textAnchor="middle">ε_t</text>

                {/* Diagram Label */}
                <text x="280" y="245" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">STRAIN DIAGRAM</text>
              </g>

              {/* ========================================================================= */}
              {/* 3. STRESS DIAGRAM */}
              {/* ========================================================================= */}
              <g transform="translate(10, 0)">
                {/* Vertical Reference Axis */}
                <line x1="450" y1="40" x2="450" y2="200" stroke="#94a3b8" strokeWidth="1" />

                {/* Compression Triangle */}
                <polygon points="450,40 490,40 450,100" fill="#fee2e2" opacity="0.5" />
                <line x1="450" y1="100" x2="490" y2="40" stroke="#dc2626" strokeWidth="2" />
                <line x1="450" y1="40" x2="490" y2="40" stroke="#dc2626" strokeWidth="1.5" />

                {/* Tension Steel Stress Bar */}
                <rect x="410" y="197" width="40" height="6" fill="#dc2626" opacity="0.8" rx="1" />
                <line x1="410" y1="200" x2="450" y2="200" stroke="#dc2626" strokeWidth="2" />

                {/* Labels */}
                {/* σ_cbc label */}
                <line x1="450" y1="25" x2="490" y2="25" stroke="#dc2626" strokeWidth="1" />
                <line x1="450" y1="21" x2="450" y2="29" stroke="#dc2626" strokeWidth="1" />
                <line x1="490" y1="21" x2="490" y2="29" stroke="#dc2626" strokeWidth="1" />
                <text x="470" y="18" fontSize="10" fill="#dc2626" fontWeight="bold" textAnchor="middle">σ_cbc</text>

                {/* σ_st label */}
                <line x1="410" y1="215" x2="450" y2="215" stroke="#dc2626" strokeWidth="1" />
                <line x1="410" y1="211" x2="410" y2="219" stroke="#dc2626" strokeWidth="1" />
                <line x1="450" y1="211" x2="450" y2="219" stroke="#dc2626" strokeWidth="1" />
                <text x="430" y="228" fontSize="10" fill="#dc2626" fontWeight="bold" textAnchor="middle">σ_st</text>

                {/* Diagram Label */}
                <text x="450" y="245" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">STRESS DIAGRAM</text>
              </g>

              {/* ========================================================================= */}
              {/* 4. EQUIVALENT STRESS DIAGRAM */}
              {/* ========================================================================= */}
              <g transform="translate(10, 0)">
                {/* Vertical Reference Axis */}
                <line x1="620" y1="40" x2="620" y2="200" stroke="#94a3b8" strokeWidth="1" />

                {/* Compression side */}
                <polygon points="620,40 660,40 620,100" fill="#fef3c7" opacity="0.5" />
                <line x1="620" y1="100" x2="660" y2="40" stroke="#d97706" strokeWidth="2" />
                <line x1="620" y1="40" x2="660" y2="40" stroke="#d97706" strokeWidth="1.5" />

                {/* Tension side (Transformed) */}
                <polygon points="620,100 560,200 620,200" fill="#fef3c7" opacity="0.5" />
                <line x1="620" y1="100" x2="560" y2="200" stroke="#d97706" strokeWidth="2" />
                <line x1="560" y1="200" x2="620" y2="200" stroke="#d97706" strokeWidth="1.5" />

                {/* Labels */}
                {/* σ_cbc label */}
                <line x1="620" y1="25" x2="660" y2="25" stroke="#d97706" strokeWidth="1" />
                <line x1="620" y1="21" x2="620" y2="29" stroke="#d97706" strokeWidth="1" />
                <line x1="660" y1="21" x2="660" y2="29" stroke="#d97706" strokeWidth="1" />
                <text x="640" y="18" fontSize="10" fill="#d97706" fontWeight="bold" textAnchor="middle">σ_cbc</text>

                {/* σ_st / m label */}
                <line x1="560" y1="215" x2="620" y2="215" stroke="#d97706" strokeWidth="1" />
                <line x1="560" y1="211" x2="560" y2="219" stroke="#d97706" strokeWidth="1" />
                <line x1="620" y1="211" x2="620" y2="219" stroke="#d97706" strokeWidth="1" />
                <text x="590" y="228" fontSize="10" fill="#d97706" fontWeight="bold" textAnchor="middle">σ_st/m</text>

                {/* Dimensions (x and d-x) */}
                {/* depth x */}
                <line x1="685" y1="40" x2="685" y2="100" stroke="#7a5a30" strokeWidth="1" />
                <line x1="681" y1="40" x2="689" y2="40" stroke="#7a5a30" strokeWidth="1" />
                <line x1="681" y1="100" x2="689" y2="100" stroke="#7a5a30" strokeWidth="1" />
                <text x="695" y="74" fontSize="10" fill="#7a5a30" fontWeight="bold" textAnchor="start">x</text>

                {/* depth d-x */}
                <line x1="685" y1="100" x2="685" y2="200" stroke="#7a5a30" strokeWidth="1" />
                <line x1="681" y1="200" x2="689" y2="200" stroke="#7a5a30" strokeWidth="1" />
                <text x="695" y="154" fontSize="10" fill="#7a5a30" fontWeight="bold" textAnchor="start">d - x</text>

                {/* Diagram Label */}
                <text x="590" y="245" fontSize="11" fill="#3a2a1a" fontWeight="bold" textAnchor="middle">EQUIVALENT STRESS DIAGRAM</text>
              </g>
            </svg>
            <p className="text-xs text-[#7a5a30] italic font-medium">
              Fig 2.2: Linearity of strain and resulting elastic stress profiles across beam depth.
            </p>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Locating the Neutral Axis (NA) */}
        <div className="space-y-6 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Locating the Neutral Axis (<InlineMath math="NA" />)
          </h3>
          <p className="text-xs">
            There are two primary cases encountered when analyzing a beam section:
          </p>

          <div className="p-4 bg-white/60 border border-[#cdc0aa] rounded-xl space-y-3">
            <h4 className="font-bold text-xs text-[#3a2a1a]">Case 1: When Material Grades (Concrete &amp; Steel) are Known</h4>
            <p className="text-xs">
              When the allowable stresses <InlineMath math="\sigma_c" /> and <InlineMath math="\sigma_s" /> are known, we locate the <strong>Critical Neutral Axis (<InlineMath math="x_c" />)</strong>. By using similar triangles from the stress block diagram:
            </p>
            <div className="p-2.5 bg-amber-50/50 rounded-lg border border-amber-100">
              <BlockMath math="\frac{\sigma_c}{x} = \frac{\sigma_s / m}{d - x} \implies \frac{m \cdot \sigma_c}{\sigma_s} = \frac{x}{d - x}" />
            </div>
            <p className="text-xs">
              Setting the materials to their maximum allowable design limits (<InlineMath math="\sigma_c \rightarrow \sigma_{cbc}" /> and <InlineMath math="\sigma_s \rightarrow \sigma_{st}" />):
            </p>
            <div className="p-2 bg-neutral-50 rounded font-mono text-xs text-center">
              Let <InlineMath math="x_c = k \cdot d" />
            </div>
            <p className="text-xs">
              Substituting this into the linear relationship gives the parameter equation for the critical neutral axis depth factor (<InlineMath math="k" />):
            </p>
            <div className="p-2.5 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-md">
              <BlockMath math="k = \frac{m \cdot \sigma_{cbc}}{m \cdot \sigma_{cbc} + \sigma_{st}}" />
            </div>
            <p className="text-[11px] text-[#7a5a30] italic">Where <InlineMath math="m = \frac{280}{3\sigma_{cbc}}" />.</p>
          </div>

          <div className="p-4 bg-white/60 border border-[#cdc0aa] rounded-xl space-y-3">
            <h4 className="font-bold text-xs text-[#3a2a1a]">Case 2: When Beam Dimensions (<InlineMath math="b, d" />) and Steel Area (<InlineMath math="A_s" />) are Known</h4>
            <p className="text-xs">
              To find the <strong>Actual Neutral Axis (<InlineMath math="x" />)</strong>, we equate the moment of areas of the compression zone and the transformed tension zone about the neutral axis.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-amber-50/30 rounded-lg border border-[#cdc0aa]">
                <p className="font-bold mb-1">Moment of Compression Zone Area:</p>
                <BlockMath math="\text{Area} \times \text{Centroid Distance} = (b \times x) \times \frac{x}{2} = \frac{b \cdot x^2}{2}" />
              </div>
              <div className="p-3 bg-amber-50/30 rounded-lg border border-[#cdc0aa]">
                <p className="font-bold mb-1">Moment of Transformed Tension Zone Area:</p>
                <BlockMath math="\text{Transformed Area} \times \text{Centroid Distance} = (m \cdot A_s) \times (d - x)" />
              </div>
            </div>
            <p className="text-xs">
              Equating the two expressions (<InlineMath math="M_C = M_T" />):
            </p>
            <div className="p-2.5 bg-amber-50/50 rounded-lg border border-amber-100">
              <BlockMath math="\frac{b \cdot x^2}{2} = m \cdot A_s \cdot (d - x)" />
            </div>
            <p className="text-xs">
              Rearranging this into a standard quadratic equation form to solve for the actual neutral axis <InlineMath math="x" />:
            </p>
            <div className="p-2.5 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-md">
              <BlockMath math="\frac{b}{2}x^2 + m \cdot A_s \cdot x - m \cdot A_s \cdot d = 0" />
            </div>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Moment of Resistance (MOR) Derivation */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Moment of Resistance (<InlineMath math="\text{MOR}" />) Derivation
          </h3>
          <p className="text-xs">
            The basic flexure relationship from the mechanics of materials states:
          </p>
          <div className="p-2.5 bg-white/60 border border-[#cdc0aa] rounded-lg">
            <BlockMath math="\frac{M_R}{I} = \frac{\sigma}{y} = \frac{E}{R}" />
          </div>
          <p className="text-xs">
            For a perfectly balanced section, the Moment of Resistance (<InlineMath math="\text{MOR}" />) can be computed from either the compression or tension side using the lever arm <InlineMath math="z = d - \frac{x_c}{3}" />:
          </p>
          <div className="p-3 bg-white/60 border border-[#cdc0aa] rounded-xl space-y-2 text-xs">
            <BlockMath math="\text{MOR} = C \cdot z = \left(\frac{1}{2} \cdot \sigma_{cbc} \cdot x_c \cdot b\right) \cdot \left(d - \frac{x_c}{3}\right)" />
            <p className="text-xs mt-2">Since <InlineMath math="x_c = k \cdot d" />:</p>
            <BlockMath math="\text{MOR} = \frac{1}{2} \cdot \sigma_{cbc} \cdot (k \cdot d) \cdot b \cdot \left(d - \frac{k \cdot d}{3}\right)" />
            <BlockMath math="\text{MOR} = \frac{1}{2} \cdot \sigma_{cbc} \cdot k \cdot \left(1 - \frac{k}{3}\right) \cdot b \cdot d^2" />
            <p className="text-xs mt-2">By defining the lever arm factor <InlineMath math="j = 1 - \frac{k}{3}" />:</p>
            <BlockMath math="\text{MOR} = \left(\frac{1}{2} \cdot \sigma_{cbc} \cdot k \cdot j\right) \cdot b \cdot d^2" />
            <p className="text-xs mt-2">Substituting the comprehensive structural constant <InlineMath math="R = \frac{1}{2} \cdot \sigma_{cbc} \cdot k \cdot j" />:</p>
            <BlockMath math="\text{MOR} = R \cdot b \cdot d^2" />
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* Step-by-Step Calculation Workflow */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-[#7a4820] pl-3 py-1">
            Step-by-Step Calculation Workflow
          </h3>
          <p className="text-xs">
            To determine the structural capacity or moment of resistance of any given singly reinforced beam section, apply these five sequential steps:
          </p>

          <div className="space-y-3">
            <div className="p-3.5 bg-white/60 border border-[#cdc0aa] rounded-xl text-xs space-y-1.5">
              <p className="font-bold text-[#3a2a1a]">1. Find Permissible Stresses:</p>
              <p>Look up the allowed stress thresholds from the IS 456 standard code references.</p>
              <ul className="list-disc list-inside pl-2 space-y-1 text-neutral-600">
                <li><InlineMath math="\sigma_{cbc}" /> (Bending compression in concrete) &rarr; <strong>Table 21 [Annex B]</strong></li>
                <li><InlineMath math="\sigma_{st}" /> (Tensile stress in steel reinforcement) &rarr; <strong>Table 22</strong></li>
              </ul>
            </div>

            <div className="p-3.5 bg-white/60 border border-[#cdc0aa] rounded-xl text-xs space-y-1.5">
              <p className="font-bold text-[#3a2a1a]">2. Calculate Modular Ratio (<InlineMath math="m" />):</p>
              <BlockMath math="m = \frac{280}{3\sigma_{cbc}}" />
            </div>

            <div className="p-3.5 bg-white/60 border border-[#cdc0aa] rounded-xl text-xs space-y-1.5">
              <p className="font-bold text-[#3a2a1a]">3. Determine Critical Neutral Axis (<InlineMath math="x_c" />):</p>
              <p>Use the similarity method setup:</p>
              <BlockMath math="\frac{\sigma_{cbc}}{x_c} = \frac{\sigma_{st} / m}{d - x_c}" />
            </div>

            <div className="p-3.5 bg-[#fcf8f2] border border-[#cdc0aa] rounded-xl text-xs space-y-1.5">
              <p className="font-bold text-[#3a2a1a]">4. Determine Actual Neutral Axis (<InlineMath math="x" />):</p>
              <p>Solve the quadratic equilibrium equation:</p>
              <BlockMath math="\frac{b \cdot x^2}{2} = m \cdot A_{st} \cdot (d - x)" />
            </div>

            <div className="p-3.5 bg-white/60 border border-[#cdc0aa] rounded-xl text-xs space-y-1.5">
              <p className="font-bold text-[#3a2a1a]">5. Compare and Evaluate <InlineMath math="\text{MOR}" />:</p>
              <p>Compare the values of <InlineMath math="x" /> and <InlineMath math="x_c" /> to identify the section behavior:</p>
              <ul className="list-disc list-inside pl-2 space-y-1.5">
                <li><strong>If <InlineMath math="x = x_c" /> (Balanced Section):</strong> Use either compression or tension formulas.</li>
                <li><strong>If <InlineMath math="x < x_c" /> (Under-reinforced Section):</strong> Steel governs. <BlockMath math="\text{MOR} = A_{st} \cdot \sigma_{st} \cdot \left(d - \frac{x}{3}\right)" /></li>
                <li><strong>If <InlineMath math="x > x_c" /> (Over-reinforced Section):</strong> Concrete governs. <BlockMath math="\text{MOR} = \frac{1}{2} \cdot b \cdot x \cdot \sigma_{cbc} \cdot \left(d - \frac{x}{3}\right)" /></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3 */}
      <section className="space-y-8">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
              IS 456:2000 Section 5 &amp; Annex B
            </span>
            <span className="text-xs text-[#8a6a50]">Probabilistic Safety &amp; Non-Linear Plastic Design</span>
          </div>
          <h2 className="text-2xl font-bold text-[#3a2a1a] flex items-center gap-2.5">
            <ShieldCheck className="w-7 h-7 text-emerald-700" />
            Chapter 3: Limit State Method (LSM)
          </h2>
        </div>

        {/* 1. Limit State Design (LSD) Overview */}
        <div className="space-y-4 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-emerald-700 pl-3 py-1 text-base">
            1. Limit State Design (LSD) Overview
          </h3>
          
          <div className="p-4 bg-emerald-50/40 border border-emerald-200 rounded-xl space-y-2">
            <p className="font-bold text-xs uppercase tracking-wider text-emerald-900">Definition</p>
            <p className="text-xs text-emerald-950 leading-relaxed">
              <strong>Limit State Design (LSD)</strong> is a probabilistic design method ensuring a structure remains safe and serviceable throughout its intended design life before failure occurs. A <em>limit state</em> is a boundary condition of impending failure or unfitness beyond which the structure ceases to perform its specified structural functions.
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">Key Types of Limit States:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Limit State of Collapse */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2.5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-red-100 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                  <h4 className="font-bold text-xs text-red-950 uppercase tracking-wide">
                    Limit State of Collapse (Ultimate Strength)
                  </h4>
                </div>
                <p className="text-xs text-[#5a4030]">
                  Ensures structural strength and overall stability against catastrophic collapse under maximum conceivable factored loads.
                </p>
                <div className="space-y-1 pt-1">
                  <span className="text-[11px] font-bold text-[#3a2a1a]">Includes:</span>
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Flexure (Bending)</span>
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Shear</span>
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Bond &amp; Anchorage</span>
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Torsion</span>
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Compression</span>
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Buckling</span>
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Sliding</span>
                    <span className="px-2 py-0.5 bg-red-50 text-red-800 rounded border border-red-200">Ductility</span>
                  </div>
                </div>
              </div>

              {/* Limit State of Serviceability */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2.5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-blue-100 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  <h4 className="font-bold text-xs text-blue-950 uppercase tracking-wide">
                    Limit State of Serviceability (Performance)
                  </h4>
                </div>
                <p className="text-xs text-[#5a4030]">
                  Ensures occupant comfort, architectural aesthetics, and durability under regular everyday operational working loads.
                </p>
                <div className="space-y-1 pt-1">
                  <span className="text-[11px] font-bold text-[#3a2a1a]">Includes:</span>
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-800 rounded border border-blue-200">Deflection (Sagging)</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-800 rounded border border-blue-200">Cracking (Width Limits)</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-800 rounded border border-blue-200">Vibration (Comfort)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Limit States */}
            <div className="p-3.5 bg-amber-50/50 border border-amber-200 rounded-xl space-y-1 text-xs">
              <span className="font-bold text-amber-950 uppercase tracking-wide text-[11px]">
                Other Specialized Limit States:
              </span>
              <p className="text-amber-900 leading-relaxed">
                Includes resistance against <strong>Impact load</strong>, <strong>Fatigue</strong> under cyclic repetitive stresses, and global <strong>Sliding / Overturning</strong> of structural foundations.
              </p>
            </div>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* 2. Characteristic Values & Formulas */}
        <div className="space-y-5 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-emerald-700 pl-3 py-1 text-base">
            2. Characteristic Values &amp; Formulas
          </h3>
          <p className="text-xs">
            Because construction materials and environmental actions exhibit natural statistical scatter, LSM defines engineering design thresholds probabilistically using the standard 95% statistical boundary:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Characteristic Strength */}
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Material Resistance
                </span>
                <h4 className="font-bold text-xs text-[#3a2a1a]">Characteristic Strength (<InlineMath math="f_k \text{ or } f_{ck}" />)</h4>
              </div>
              <p className="text-xs">
                The material strength value below which not more than <strong>5%</strong> of test results are expected to fall.
              </p>
              
              <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-inner text-center">
                <BlockMath math="f_{ck} = \bar{X} - 1.64\sigma" />
                <div className="flex justify-center gap-4 text-[10px] opacity-80 mt-1 font-mono">
                  <span><InlineMath math="\bar{X}" />: Mean strength</span>
                  <span><InlineMath math="\sigma" />: Standard deviation</span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold text-[#3a2a1a]">Standard Examples:</p>
                <ul className="text-xs space-y-1 list-disc list-inside text-[#5a4030] pl-1">
                  <li><strong>Concrete:</strong> <InlineMath math="f_{ck} = 20\text{ MPa}" /> for standard M20 concrete (28-day 150 mm cube compressive strength).</li>
                  <li><strong>Steel (Mild Steel Fe 250):</strong> Yield strength <InlineMath math="f_y = 250\text{ MPa}" />.</li>
                  <li><strong>Steel (HYSD - High Yield Strength Deformed):</strong> <InlineMath math="f_{ck}" /> defined at <InlineMath math="0.2\%" /> proof stress (Fe 415, Fe 500).</li>
                </ul>
              </div>
            </div>

            {/* Characteristic Load */}
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-wider uppercase text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  Applied Forces
                </span>
                <h4 className="font-bold text-xs text-[#3a2a1a]">Characteristic Load (<InlineMath math="f_c \text{ or } L_c" />)</h4>
              </div>
              <p className="text-xs">
                The load value that has a <strong>95% probability</strong> of not being exceeded during the lifetime of the structure.
              </p>
              
              <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-inner text-center">
                <BlockMath math="L_c = L_m + 1.64\sigma" />
                <div className="flex justify-center gap-4 text-[10px] opacity-80 mt-1 font-mono">
                  <span><InlineMath math="L_m" />: Mean load</span>
                  <span><InlineMath math="\sigma" />: Standard deviation</span>
                </div>
              </div>

              <div className="p-3 bg-neutral-50 rounded-lg border text-xs text-[#5a4030] space-y-1 mt-2">
                <p className="font-bold text-[#3a2a1a]">Statistical Rationale:</p>
                <p className="text-[11px] leading-relaxed">
                  While materials are penalized on the lower 5% tail (<InlineMath math="\bar{X} - 1.64\sigma" />) for conservatism, structural loads are safely magnified on the upper 95% tail (<InlineMath math="L_m + 1.64\sigma" />).
                </p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* 3. Loads & Safety Factors */}
        <div className="space-y-5 text-sm leading-relaxed text-[#5a4030]">
          <h3 className="font-bold text-[#3a2a1a] border-l-4 border-emerald-700 pl-3 py-1 text-base">
            3. Loads &amp; Safety Factors
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Types of Characteristic Loads */}
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
              <h4 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide border-b pb-1.5">
                Types of Characteristic Loads (IS 875)
              </h4>
              <ul className="text-xs space-y-2.5">
                <li className="flex items-start gap-2.5">
                  <span className="px-2 py-0.5 bg-neutral-100 font-mono font-bold text-[10px] rounded text-neutral-800">
                    Part I
                  </span>
                  <div>
                    <strong className="text-[#3a2a1a]">Dead Load (DL):</strong>
                    <p className="text-[11px] text-neutral-600 mt-0.5">Permanent self-weight of beams, columns, floor slabs, finishes, and fixed partition walls.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="px-2 py-0.5 bg-neutral-100 font-mono font-bold text-[10px] rounded text-neutral-800">
                    Part II
                  </span>
                  <div>
                    <strong className="text-[#3a2a1a]">Live Load / Imposed Load (LL):</strong>
                    <p className="text-[11px] text-neutral-600 mt-0.5">Movable occupancy loads, humans, furniture, dynamic storage, and vehicular weights.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="px-2 py-0.5 bg-neutral-100 font-mono font-bold text-[10px] rounded text-neutral-800">
                    Part III
                  </span>
                  <div>
                    <strong className="text-[#3a2a1a]">Wind Load (WL):</strong>
                    <p className="text-[11px] text-neutral-600 mt-0.5">Aerodynamic lateral and suction wind pressures based on basic regional wind speed and terrain factors.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Partial Factors of Safety */}
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
              <h4 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide border-b pb-1.5">
                Partial Factors of Safety (<InlineMath math="\gamma_m" />) for Materials (IS 456:2000)
              </h4>
              <p className="text-xs">
                To guarantee absolute structural safety, design strengths are calculated by dividing the characteristic strength by a partial safety factor:
              </p>
              
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-stone-600">Concrete</span>
                  <div className="text-lg font-bold text-[#3a2a1a] mt-0.5 font-mono">
                    <InlineMath math="\gamma_m = 1.5" />
                  </div>
                  <span className="text-[10px] text-stone-500">Design: <InlineMath math="0.446 f_{ck}" /></span>
                </div>
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-stone-600">Steel</span>
                  <div className="text-lg font-bold text-[#3a2a1a] mt-0.5 font-mono">
                    <InlineMath math="\gamma_m = 1.15" />
                  </div>
                  <span className="text-[10px] text-stone-500">Design: <InlineMath math="0.87 f_y" /></span>
                </div>
              </div>

              {/* Crucial Engineering Rationale */}
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5 text-xs text-amber-950">
                <p className="font-bold text-amber-900 text-[11px] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                  Why is the factor of safety lower for steel than concrete?
                </p>
                <p className="text-[11px] leading-relaxed text-amber-900/90">
                  <strong>Steel</strong> is manufactured under highly controlled factory conditions with automated quality control, standardized metallurgy, and stringent tolerance tests. In contrast, <strong>concrete</strong> is mixed, transported, placed, compacted, and cured at construction job-sites, introducing far higher variance, human error, and moisture sensitivity.
                </p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* 4. Stress-Strain Relationships by IS 456:2000 */}
        <div className="space-y-6 text-sm leading-relaxed text-[#5a4030]">
          <div>
            <h3 className="font-bold text-[#3a2a1a] border-l-4 border-emerald-700 pl-3 py-1 text-base">
              Stress-Strain Relationships by IS 456:2000
            </h3>
            <p className="text-xs text-[#7a5a30] mt-1">
              Standard idealized material constitutive models governing limit state flexural design in reinforced concrete.
            </p>
          </div>

          {/* ========================================================================= */}
          {/* FIGURE 1: Concrete Stress-Strain Curve (IS 456:2000 Fig 21) */}
          {/* ========================================================================= */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-[#cdc0aa] shadow-sm space-y-4">
            <svg 
              viewBox="0 0 860 520" 
              className="w-full h-auto bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-xl"
            >
              <defs>
                {/* Arrow markers */}
                <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#0f172a" />
                </marker>
                <marker id="arrowBlue" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#0284c7" />
                </marker>
                <marker id="arrowGreen" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#16a34a" />
                </marker>
                <marker id="arrowRed" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
                </marker>
              </defs>

              {/* Title Header */}
              <text x="430" y="32" fontSize="17" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                Figure 1: Concrete Stress-Strain Curve
              </text>
              <text x="430" y="52" fontSize="13" fontWeight="bold" fill="#475569" textAnchor="middle" fontFamily="sans-serif">
                (IS 456:2000 Fig 21)
              </text>

              {/* Coordinate Axes */}
              {/* Vertical Stress Axis */}
              <line x1="105" y1="380" x2="105" y2="75" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <text 
                transform="rotate(-90 40 230)" 
                x="40" 
                y="230" 
                fontSize="15" 
                fontWeight="bold" 
                fill="#0f172a" 
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                Stress (N/mm²)
              </text>

              {/* Horizontal Strain Axis */}
              <line x1="105" y1="380" x2="570" y2="380" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <text x="340" y="445" fontSize="15" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                Strain
              </text>
              <text x="92" y="392" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                0
              </text>

              {/* Horizontal Dashed Guidelines to Y-Axis */}
              {/* Top: f_ck (Y = 110) */}
              <line x1="105" y1="110" x2="540" y2="110" stroke="#64748b" strokeWidth="1" strokeDasharray="4,4" />
              <text x="96" y="105" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                f_ck
              </text>
              <text x="96" y="122" fontSize="11" fill="#475569" textAnchor="end" fontFamily="sans-serif">
                (cube strength)
              </text>

              {/* Middle: 0.67 f_ck (Y = 195) */}
              <line x1="105" y1="195" x2="540" y2="195" stroke="#64748b" strokeWidth="1" strokeDasharray="4,4" />
              <text x="96" y="190" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                0.67 f_ck
              </text>
              <text x="96" y="206" fontSize="11" fill="#475569" textAnchor="end" fontFamily="sans-serif">
                (idealized curve)
              </text>

              {/* Bottom: 0.446 f_ck (Y = 260) */}
              <line x1="105" y1="260" x2="540" y2="260" stroke="#64748b" strokeWidth="1" strokeDasharray="4,4" />
              <text x="96" y="255" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                0.446 f_ck
              </text>
              <text x="96" y="271" fontSize="11" fill="#475569" textAnchor="end" fontFamily="sans-serif">
                (design curve)
              </text>

              {/* Vertical Dashed Guidelines from Strain milestones */}
              {/* Strain 0.002 (X = 310) */}
              <line x1="310" y1="110" x2="310" y2="380" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4,4" />
              <text x="310" y="398" fontSize="12" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                0.002
              </text>
              <text x="310" y="414" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="sans-serif">
                (end of parabolic curve)
              </text>

              {/* Strain 0.0035 (X = 540) */}
              <line x1="540" y1="110" x2="540" y2="380" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4,4" />
              <text x="540" y="398" fontSize="12" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                0.0035
              </text>
              <text x="540" y="414" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="sans-serif">
                (ultimate strain / failure)
              </text>

              {/* CURVE 1: Top Curve - Cube Strength (f_ck) [Blue] */}
              <path 
                d="M 105,380 C 160,200 240,110 310,110 L 540,110" 
                fill="none" 
                stroke="#0284c7" 
                strokeWidth="3.2" 
              />
              <circle cx="310" cy="110" r="4.5" fill="#0284c7" />
              <circle cx="540" cy="110" r="4.5" fill="#0284c7" />
              {/* Callout Arrow Top Curve */}
              <line x1="345" y1="88" x2="316" y2="106" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
              <text x="350" y="85" fontSize="12" fontWeight="bold" fill="#0284c7" fontFamily="sans-serif">
                Cube strength (f_ck)
              </text>

              {/* CURVE 2: Middle Curve - Idealized Curve (0.67 f_ck) [Green] */}
              <path 
                d="M 105,380 C 160,260 240,195 310,195 L 540,195" 
                fill="none" 
                stroke="#16a34a" 
                strokeWidth="3.2" 
              />
              <circle cx="310" cy="195" r="4.5" fill="#16a34a" />
              <circle cx="540" cy="195" r="4.5" fill="#16a34a" />
              {/* Callout Arrow Middle Curve */}
              <line x1="375" y1="168" x2="320" y2="191" stroke="#16a34a" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
              <text x="380" y="166" fontSize="12" fontWeight="bold" fill="#16a34a" fontFamily="sans-serif">
                Idealized curve (in structure)
              </text>

              {/* CURVE 3: Bottom Curve - Design Curve (0.446 f_ck) [Red] */}
              <path 
                d="M 105,380 C 160,310 240,260 310,260 L 540,260" 
                fill="none" 
                stroke="#dc2626" 
                strokeWidth="3.2" 
              />
              <circle cx="310" cy="260" r="4.5" fill="#dc2626" />
              <circle cx="540" cy="260" r="4.5" fill="#dc2626" />
              {/* Callout Arrow Bottom Curve */}
              <line x1="375" y1="235" x2="324" y2="257" stroke="#dc2626" strokeWidth="1.5" markerEnd="url(#arrowRed)" />
              <text x="380" y="233" fontSize="12" fontWeight="bold" fill="#dc2626" fontFamily="sans-serif">
                Design curve (γ_m = 1.5)
              </text>

              {/* RIGHT SIDE PANELS */}
              {/* Panel 1: Legend */}
              <rect x="580" y="65" width="265" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
              <g transform="translate(595, 85)">
                <line x1="0" y1="0" x2="25" y2="0" stroke="#0284c7" strokeWidth="3" />
                <text x="35" y="4" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  Top curve – Cube strength (f_ck)
                </text>

                <line x1="0" y1="28" x2="25" y2="28" stroke="#16a34a" strokeWidth="3" />
                <text x="35" y="32" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  Middle curve – Idealized (0.67 f_ck)
                </text>

                <line x1="0" y1="56" x2="25" y2="56" stroke="#dc2626" strokeWidth="3" />
                <text x="35" y="60" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  Bottom curve – Design (0.446 f_ck)
                </text>
              </g>

              {/* Panel 2: Key Points */}
              <rect x="580" y="165" width="265" height="205" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.2" />
              <g transform="translate(595, 185)">
                <text x="0" y="0" fontSize="12" fontWeight="bold" fill="#1e3a8a" fontFamily="sans-serif">
                  Key Points:
                </text>
                <text x="0" y="20" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  1. Top curve (Cube Strength):
                </text>
                <text x="12" y="35" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  Reaches peak stress f_ck in standard test.
                </text>

                <text x="0" y="58" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  2. Middle curve (Idealized):
                </text>
                <text x="12" y="73" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  Accounts for size, shape &amp; boundary differences
                </text>
                <text x="12" y="87" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  between test cubes &amp; actual structure (0.67 f_ck).
                </text>

                <text x="0" y="110" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  3. Bottom curve (Design):
                </text>
                <text x="12" y="125" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  Applies partial safety factor (γ_m = 1.5):
                </text>
                <rect x="12" y="135" width="225" height="35" rx="5" fill="#ffffff" stroke="#93c5fd" />
                <text x="124" y="157" fontSize="11" fontWeight="bold" fill="#1e40af" textAnchor="middle" fontFamily="sans-serif">
                  Design Stress = 0.67 f_ck / 1.5 ≈ 0.446 f_ck
                </text>
              </g>

              {/* Panel 3: Strain Milestones */}
              <rect x="580" y="380" width="265" height="95" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.2" />
              <g transform="translate(595, 400)">
                <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#166534" fontFamily="sans-serif">
                  Strain Milestones:
                </text>
                <text x="0" y="22" fontSize="10" fill="#1e293b" fontFamily="sans-serif">
                  • 0 to 0.002 → Parabolic curve
                </text>
                <text x="0" y="42" fontSize="10" fill="#1e293b" fontFamily="sans-serif">
                  • 0.002 to 0.0035 → Horizontal plateau
                </text>
                <text x="10" y="58" fontSize="10" fill="#166534" fontStyle="italic" fontFamily="sans-serif">
                  (constant stress until ultimate crushing)
                </text>
              </g>
            </svg>
            <p className="text-xs text-[#7a5a30] italic font-medium text-center">
              Fig 3.1: IS 456:2000 parabolic-rectangular constitutive relationship for concrete in compression.
            </p>
          </div>

          {/* ========================================================================= */}
          {/* FIGURE 2: Mild Steel (Fe 250) Stress-Strain Curve */}
          {/* ========================================================================= */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-[#cdc0aa] shadow-sm space-y-4">
            <svg 
              viewBox="0 0 860 520" 
              className="w-full h-auto bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-xl"
            >
              {/* Title Header */}
              <text x="430" y="35" fontSize="17" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                Figure 2: Mild Steel (Fe 250) Stress-Strain Curve
              </text>

              {/* Vertical Stress Axis */}
              <line x1="105" y1="380" x2="105" y2="75" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <text 
                transform="rotate(-90 40 230)" 
                x="40" 
                y="230" 
                fontSize="15" 
                fontWeight="bold" 
                fill="#0f172a" 
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                Stress (N/mm²)
              </text>

              {/* Horizontal Strain Axis */}
              <line x1="105" y1="380" x2="570" y2="380" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <text x="340" y="445" fontSize="15" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                Strain
              </text>
              <text x="92" y="392" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                0
              </text>

              {/* Horizontal Dashed Guidelines to Y-Axis */}
              {/* f_y (Yield Stress) */}
              <line x1="105" y1="120" x2="300" y2="120" stroke="#64748b" strokeWidth="1" strokeDasharray="4,4" />
              <text x="96" y="115" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                f_y
              </text>
              <text x="96" y="132" fontSize="11" fill="#475569" textAnchor="end" fontFamily="sans-serif">
                (yield stress)
              </text>

              {/* 0.87 f_y (Design Stress) */}
              <line x1="105" y1="190" x2="300" y2="190" stroke="#64748b" strokeWidth="1" strokeDasharray="4,4" />
              <text x="96" y="185" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                0.87 f_y
              </text>
              <text x="96" y="201" fontSize="11" fill="#475569" textAnchor="end" fontFamily="sans-serif">
                (design stress)
              </text>

              {/* Vertical Dashed Line at yield strain ε_y */}
              <line x1="300" y1="120" x2="300" y2="380" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4,4" />
              <text x="300" y="400" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                ε_y
              </text>
              <text x="300" y="416" fontSize="11" fill="#475569" textAnchor="middle" fontFamily="sans-serif">
                (yield strain)
              </text>

              {/* Large Strain Arrow along X axis */}
              <line x1="510" y1="400" x2="555" y2="400" stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
              <text x="500" y="416" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="sans-serif">
                (beyond yield, large strain)
              </text>

              {/* LINE 1: Upper Line - Idealized Curve (Yield Stress = f_y) [Blue] */}
              <line x1="105" y1="380" x2="300" y2="120" stroke="#0284c7" strokeWidth="3.2" />
              <line x1="300" y1="120" x2="550" y2="120" stroke="#0284c7" strokeWidth="3.2" />
              <circle cx="300" cy="120" r="5" fill="#0284c7" />
              {/* Callout Arrow Upper Line */}
              <line x1="350" y1="88" x2="308" y2="114" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
              <text x="355" y="86" fontSize="12" fontWeight="bold" fill="#0284c7" fontFamily="sans-serif">
                Idealized curve (yield stress = f_y)
              </text>

              {/* LINE 2: Lower Line - Design Curve (Yield Stress = 0.87 f_y) [Red] */}
              <line x1="105" y1="380" x2="300" y2="190" stroke="#dc2626" strokeWidth="3.2" />
              <line x1="300" y1="190" x2="550" y2="190" stroke="#dc2626" strokeWidth="3.2" />
              <circle cx="300" cy="190" r="5" fill="#dc2626" />
              {/* Callout Arrow Lower Line */}
              <line x1="395" y1="155" x2="350" y2="185" stroke="#dc2626" strokeWidth="1.5" markerEnd="url(#arrowRed)" />
              <text x="400" y="153" fontSize="12" fontWeight="bold" fill="#dc2626" fontFamily="sans-serif">
                Design curve (yield stress = 0.87 f_y)
              </text>

              {/* Elastic Slope Triangle for Young's Modulus E_s */}
              <polygon points="145,325 175,325 175,285" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
              <text x="182" y="308" fontSize="11" fontWeight="bold" fill="#0f172a" fontFamily="sans-serif">
                E_s
              </text>
              <text x="190" y="335" fontSize="10" fill="#334155" fontWeight="bold" fontFamily="sans-serif">
                E_s = 200 kN/mm²
              </text>
              <text x="190" y="348" fontSize="9.5" fill="#64748b" fontFamily="sans-serif">
                (2 × 10⁵ N/mm²)
              </text>

              {/* RIGHT SIDE PANELS */}
              {/* Panel 1: Legend */}
              <rect x="580" y="65" width="265" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
              <g transform="translate(595, 90)">
                <line x1="0" y1="0" x2="25" y2="0" stroke="#0284c7" strokeWidth="3" />
                <text x="35" y="4" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  Upper line – Idealized curve (f_y)
                </text>

                <line x1="0" y1="32" x2="25" y2="32" stroke="#dc2626" strokeWidth="3" />
                <text x="35" y="36" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  Lower line – Design curve (0.87 f_y)
                </text>
              </g>

              {/* Panel 2: Key Points */}
              <rect x="580" y="165" width="265" height="205" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.2" />
              <g transform="translate(595, 185)">
                <text x="0" y="0" fontSize="12" fontWeight="bold" fill="#1e3a8a" fontFamily="sans-serif">
                  Key Points:
                </text>
                
                <text x="0" y="22" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  1. Linear elastic region:
                </text>
                <text x="12" y="38" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  Strictly follows Hooke&apos;s Law up to yield stress (f_y).
                </text>

                <text x="0" y="62" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  2. Yield plateau:
                </text>
                <text x="12" y="78" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  Horizontal plastic flow after yielding gives ample
                </text>
                <text x="12" y="92" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  ductile deformation warning prior to failure.
                </text>

                <text x="0" y="116" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  3. Design stress:
                </text>
                <rect x="12" y="130" width="225" height="35" rx="5" fill="#ffffff" stroke="#93c5fd" />
                <text x="124" y="152" fontSize="11" fontWeight="bold" fill="#1e40af" textAnchor="middle" fontFamily="sans-serif">
                  Design Stress = f_y / 1.15 = 0.87 f_y
                </text>
              </g>

              {/* Panel 3: Slope (Young's Modulus) */}
              <rect x="580" y="380" width="265" height="95" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.2" />
              <g transform="translate(595, 402)">
                <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#166534" fontFamily="sans-serif">
                  Slope (Young&apos;s Modulus):
                </text>
                <text x="0" y="25" fontSize="13" fontWeight="bold" fill="#0f172a" fontFamily="sans-serif">
                  E_s = 200 kN/mm²
                </text>
                <text x="0" y="45" fontSize="11" fill="#475569" fontFamily="sans-serif">
                  (2 × 10⁵ N/mm²)
                </text>
              </g>
            </svg>
            <p className="text-xs text-[#7a5a30] italic font-medium text-center">
              Fig 3.2: Elastic-perfectly plastic stress-strain profile for Fe 250 Mild Steel.
            </p>
          </div>

          {/* ========================================================================= */}
          {/* FIGURE 3: HYSD / Deformed Steel Bars (Definite Yield Point Absent) */}
          {/* ========================================================================= */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-[#cdc0aa] shadow-sm space-y-4">
            <svg 
              viewBox="0 0 860 520" 
              className="w-full h-auto bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-xl"
            >
              {/* Title Header */}
              <text x="430" y="32" fontSize="17" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                Figure 3: HYSD / Deformed Steel Bars
              </text>
              <text x="430" y="52" fontSize="13" fontWeight="bold" fill="#475569" textAnchor="middle" fontFamily="sans-serif">
                (Definite Yield Point Absent)
              </text>

              {/* Vertical Stress Axis */}
              <line x1="105" y1="380" x2="105" y2="75" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <text 
                transform="rotate(-90 40 230)" 
                x="40" 
                y="230" 
                fontSize="15" 
                fontWeight="bold" 
                fill="#0f172a" 
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                Stress (N/mm²)
              </text>

              {/* Horizontal Strain Axis */}
              <line x1="105" y1="380" x2="570" y2="380" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <text x="340" y="445" fontSize="15" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                Strain
              </text>
              <text x="92" y="392" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                0
              </text>

              {/* Horizontal Dashed Guidelines */}
              {/* f_y (0.2% Proof Stress) */}
              <line x1="105" y1="125" x2="240" y2="125" stroke="#64748b" strokeWidth="1" strokeDasharray="4,4" />
              <text x="96" y="118" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                f_y
              </text>
              <text x="96" y="134" fontSize="10.5" fill="#475569" textAnchor="end" fontFamily="sans-serif">
                (0.2% proof stress)
              </text>

              {/* 0.87 f_y (Design Stress) */}
              <line x1="105" y1="188" x2="240" y2="188" stroke="#64748b" strokeWidth="1" strokeDasharray="4,4" />
              <text x="96" y="182" fontSize="13" fontWeight="bold" fill="#0f172a" textAnchor="end" fontFamily="sans-serif">
                0.87 f_y
              </text>
              <text x="96" y="198" fontSize="10.5" fill="#475569" textAnchor="end" fontFamily="sans-serif">
                (design stress)
              </text>

              {/* Strain Offset: 0.002 (0.2%) */}
              {/* Double Arrow between 105 and 135 */}
              <line x1="109" y1="400" x2="131" y2="400" stroke="#16a34a" strokeWidth="1.5" />
              <polygon points="106 400, 111 397, 111 403" fill="#16a34a" />
              <polygon points="134 400, 129 397, 129 403" fill="#16a34a" />
              <text x="120" y="416" fontSize="10" fontWeight="bold" fill="#16a34a" textAnchor="middle" fontFamily="sans-serif">
                0.002 (0.2%)
              </text>

              {/* Vertical Dashed Guideline at 0.002 Proof intersection (X = 240) */}
              <line x1="240" y1="125" x2="240" y2="380" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4,4" />
              <text x="240" y="400" fontSize="12" fontWeight="bold" fill="#0f172a" textAnchor="middle" fontFamily="sans-serif">
                0.002
              </text>
              <text x="240" y="416" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="sans-serif">
                (0.2%)
              </text>

              {/* 0.2% Offset Line (Parallel to elastic slope) [Green Dashed] */}
              <line x1="135" y1="380" x2="265" y2="70" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,4" />

              {/* CURVE 1: Upper Curve - Characteristic Strength Curve [Blue] */}
              <path 
                d="M 105,380 C 130,220 180,145 240,125 C 320,100 440,92 550,90" 
                fill="none" 
                stroke="#0284c7" 
                strokeWidth="3.2" 
              />
              <circle cx="240" cy="125" r="5" fill="#0284c7" />
              {/* Callouts for Proof Stress and Curve */}
              <line x1="250" y1="92" x2="244" y2="118" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
              <text x="255" y="86" fontSize="11.5" fontWeight="bold" fill="#0284c7" fontFamily="sans-serif">
                0.2% proof stress
              </text>
              <text x="288" y="100" fontSize="11" fill="#0284c7" fontFamily="sans-serif">
                (= f_y)
              </text>

              <line x1="430" y1="72" x2="410" y2="92" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
              <text x="415" y="68" fontSize="11" fontWeight="bold" fill="#0284c7" fontFamily="sans-serif">
                Characteristic strength curve (0.2% proof stress = f_y)
              </text>

              {/* CURVE 2: Lower Curve - Design Curve (f_y / 1.15) [Red] */}
              <path 
                d="M 105,380 C 130,270 180,205 240,188 C 320,165 440,158 550,156" 
                fill="none" 
                stroke="#dc2626" 
                strokeWidth="3.2" 
              />
              <text x="475" y="145" fontSize="12" fontWeight="bold" fill="#dc2626" fontFamily="sans-serif">
                Design curve
              </text>
              <text x="495" y="162" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="sans-serif">
                ( f_y / 1.15 )
              </text>

              {/* Elastic Slope Triangle for Young's Modulus E_s */}
              <polygon points="125,335 155,335 155,275" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
              <text x="162" y="300" fontSize="11" fontWeight="bold" fill="#0f172a" fontFamily="sans-serif">
                E_s
              </text>
              <text x="170" y="328" fontSize="10" fill="#334155" fontWeight="bold" fontFamily="sans-serif">
                E_s = 200 kN/mm²
              </text>
              <text x="170" y="342" fontSize="9.5" fill="#64748b" fontFamily="sans-serif">
                (2 × 10⁵ N/mm²)
              </text>

              {/* RIGHT SIDE PANELS */}
              {/* Panel 1: Legend */}
              <rect x="580" y="65" width="265" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
              <g transform="translate(595, 85)">
                <line x1="0" y1="0" x2="25" y2="0" stroke="#0284c7" strokeWidth="3" />
                <text x="35" y="4" fontSize="10.5" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  Upper line – Char. strength curve (f_y)
                </text>

                <line x1="0" y1="28" x2="25" y2="28" stroke="#dc2626" strokeWidth="3" />
                <text x="35" y="32" fontSize="10.5" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  Lower line – Design curve (f_y / 1.15)
                </text>

                <line x1="0" y1="56" x2="25" y2="56" stroke="#16a34a" strokeWidth="2" strokeDasharray="4,3" />
                <text x="35" y="60" fontSize="10.5" fontWeight="bold" fill="#166534" fontFamily="sans-serif">
                  0.2% offset line (parallel to elastic slope)
                </text>
              </g>

              {/* Panel 2: Key Points */}
              <rect x="580" y="175" width="265" height="195" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.2" />
              <g transform="translate(595, 195)">
                <text x="0" y="0" fontSize="12" fontWeight="bold" fill="#1e3a8a" fontFamily="sans-serif">
                  Key Points:
                </text>
                
                <text x="0" y="20" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  1. No distinct yield point:
                </text>
                <text x="12" y="35" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  HYSD cold-twisted / TMT rebars do not show a
                </text>
                <text x="12" y="49" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  sharp yield drop or horizontal yield plateau.
                </text>

                <text x="0" y="72" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  2. 0.2% proof stress method:
                </text>
                <text x="12" y="87" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  A dashed line parallel to initial elastic slope from
                </text>
                <text x="12" y="101" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  0.002 strain intersects curve to define yield (f_y).
                </text>

                <text x="0" y="124" fontSize="11" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
                  3. Design stress:
                </text>
                <rect x="12" y="135" width="225" height="32" rx="5" fill="#ffffff" stroke="#93c5fd" />
                <text x="124" y="156" fontSize="11" fontWeight="bold" fill="#1e40af" textAnchor="middle" fontFamily="sans-serif">
                  f_y / 1.15 = 0.87 f_y
                </text>
              </g>

              {/* Panel 3: Slope (Young's Modulus) */}
              <rect x="580" y="380" width="265" height="95" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.2" />
              <g transform="translate(595, 402)">
                <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#166534" fontFamily="sans-serif">
                  Slope (Young&apos;s Modulus):
                </text>
                <text x="0" y="25" fontSize="13" fontWeight="bold" fill="#0f172a" fontFamily="sans-serif">
                  E_s = 200 kN/mm²
                </text>
                <text x="0" y="45" fontSize="11" fill="#475569" fontFamily="sans-serif">
                  (2 × 10⁵ N/mm²)
                </text>
              </g>
            </svg>
            <p className="text-xs text-[#7a5a30] italic font-medium text-center">
              Fig 3.3: 0.2% offset proof stress method for high-yield strength deformed (HYSD / TMT) rebars.
            </p>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* 5. LIMIT STATE OF COLLAPSE : FLEXURE */}
        <div className="space-y-8 text-sm leading-relaxed text-[#5a4030]">
          <div className="bg-[#fcf8f2] p-5 rounded-2xl border border-[#cdc0aa] shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-100 text-amber-900 border border-amber-300">
                IS 456:2000 Clause 38.1 &amp; Annex G
              </span>
              <span className="text-xs text-[#8a6a50]">Fundamental Flexural Plastic Mechanics</span>
            </div>
            <h3 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2.5">
              <Zap className="w-6 h-6 text-amber-700" />
              Subtopic: LIMIT STATE OF COLLAPSE : FLEXURE
            </h3>
            <p className="text-xs text-[#7a5a30] mt-1.5 leading-relaxed">
              Analytical formulation of the parabolic-rectangular concrete compression block, neutral axis depth parameters (<InlineMath math="x_u" /> and <InlineMath math="x_{u,\text{max}}" />), limiting moment of resistance (<InlineMath math="M_{u,\text{lim}}" />), and codal beam design rules according to IS 456:2000.
            </p>
          </div>

          {/* 1. Assumptions in Flexural Design */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              1. Assumptions in Flexural Design (Limit State of Collapse) [Clause 38.1]
            </h4>
            
            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
              <p className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wider text-[11px]">
                Plain Language Explanation of Codal Postulates:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-1">
                  <p className="font-bold text-[#3a2a1a] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    Plane Sections Remain Plane:
                  </p>
                  <p className="text-[#5a4030] leading-relaxed text-[11px]">
                    Before bending, any cross-section of a beam is flat; after bending, it stays flat. This means the deformation (strain) changes linearly from the extreme compression fiber to the tensile steel level (<InlineMath math="\varepsilon \propto y" />).
                  </p>
                </div>

                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-1">
                  <p className="font-bold text-[#3a2a1a] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    Maximum Strain in Concrete:
                  </p>
                  <p className="text-[#5a4030] leading-relaxed text-[11px]">
                    The outer edge of concrete in compression reaches a maximum ultimate strain limit of <strong>0.0035</strong> (<InlineMath math="\varepsilon_{cu} = 0.0035" />) at collapse, regardless of concrete compressive strength.
                  </p>
                </div>

                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-1">
                  <p className="font-bold text-[#3a2a1a] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    Shape of Stress Distribution:
                  </p>
                  <p className="text-[#5a4030] leading-relaxed text-[11px]">
                    The stress shape in concrete can be assumed as a combination of a rectangle, parabola, trapezoid, or any shape matching test results. IS 456 uses a <strong>combined parabolic-rectangular stress block</strong> with maximum design stress <InlineMath math="0.446 f_{ck} \approx 0.447 f_{ck}" />.
                  </p>
                </div>

                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-1">
                  <p className="font-bold text-[#3a2a1a] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    Tensile Strength of Concrete Ignored:
                  </p>
                  <p className="text-[#5a4030] leading-relaxed text-[11px]">
                    The tensile strength of concrete is completely neglected in flexural strength calculations; tensile forces are assumed to be resisted entirely by the steel reinforcement.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-lg text-xs space-y-1">
                <p className="font-bold text-amber-950">Tensile Steel Strain Limitation at Collapse:</p>
                <p className="text-amber-900 leading-relaxed text-[11px]">
                  To guarantee ductile yielding before concrete crushes, the strain in the tension steel (<InlineMath math="\varepsilon_{st}" />) at failure must not be less than:
                </p>
                <div className="text-center font-mono font-bold text-amber-950 py-1">
                  <InlineMath math="\varepsilon_{st} \ge \frac{0.87 f_y}{E_s} + 0.002" />
                </div>
              </div>
            </div>
          </div>

          {/* 2. Derivation of Concrete Compression Block */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              2. Derivation of Concrete Compression Block [Clause 38.1 (f) &amp; Annex G]
            </h4>
            <p className="text-xs">
              Because strain varies linearly from <InlineMath math="0.0035" /> at the extreme compression fiber to <InlineMath math="0" /> at the neutral axis, the transition strain <InlineMath math="0.002" /> divides the compression depth <InlineMath math="x_u" /> into a rectangular block and a parabolic block:
            </p>

            {/* Figure 1: Dark-Themed Vector Diagram matching user image */}
            <div className="bg-[#18181b] p-6 rounded-2xl border border-neutral-800 shadow-xl flex flex-col items-center gap-4">
              <div className="text-center space-y-0.5">
                <h5 className="font-bold text-sm text-neutral-100 tracking-wide">
                  Concrete Stress-Strain Distribution (Annex G - IS 456:2000)
                </h5>
                <p className="text-[11px] text-neutral-400">
                  Strain profile and resulting rectangular-parabolic equivalent concrete stress block
                </p>
              </div>

              <svg 
                viewBox="0 0 620 400" 
                className="w-full max-w-[560px] h-auto bg-[#09090b] rounded-xl border border-neutral-800 p-2"
              >
                <defs>
                  {/* Arrow markers */}
                  <marker id="arrowWhite" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                    <polygon points="0 0, 6 3, 0 6" fill="#a1a1aa" />
                  </marker>
                  <marker id="arrowWhiteRev" markerWidth="6" markerHeight="6" refX="2" refY="3" orient="auto">
                    <polygon points="6 0, 0 3, 6 6" fill="#a1a1aa" />
                  </marker>
                </defs>

                {/* Horizontal Guide Lines */}
                {/* Top Fiber Line */}
                <line x1="90" y1="50" x2="480" y2="50" stroke="#52525b" strokeWidth="1" strokeDasharray="4,4" />
                {/* Strain 0.002 / Transition Divider */}
                <line x1="90" y1="160" x2="480" y2="160" stroke="#52525b" strokeWidth="1" strokeDasharray="4,4" />
                {/* Neutral Axis (NA) */}
                <line x1="60" y1="310" x2="480" y2="310" stroke="#52525b" strokeWidth="1.2" strokeDasharray="4,4" />
                <text x="180" y="332" fontSize="13" fill="#a1a1aa" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                  neutral axis (ε = 0)
                </text>

                {/* ================================================================= */}
                {/* LEFT: STRAIN DIAGRAM */}
                {/* ================================================================= */}
                {/* Triangle Fill */}
                <polygon points="90,50 200,50 90,310" fill="#1e3a5f" opacity="0.65" />
                {/* Linear Strain Hypotenuse */}
                <line x1="200" y1="50" x2="90" y2="310" stroke="#38bdf8" strokeWidth="2.5" />
                {/* Vertical reference line */}
                <line x1="90" y1="50" x2="90" y2="310" stroke="#38bdf8" strokeWidth="2" />
                {/* Top fiber cap */}
                <line x1="90" y1="50" x2="200" y2="50" stroke="#38bdf8" strokeWidth="2" />

                {/* Strain Labels */}
                <text x="145" y="38" fontSize="13" fontWeight="bold" fill="#f4f4f5" textAnchor="middle" fontFamily="sans-serif">
                  εcu = 0.0035
                </text>
                <text x="165" y="152" fontSize="13" fontWeight="bold" fill="#f4f4f5" textAnchor="start" fontFamily="sans-serif">
                  0.002
                </text>

                {/* Left Dimension Arrow: x_u */}
                <line x1="62" y1="58" x2="62" y2="302" stroke="#a1a1aa" strokeWidth="1.5" markerStart="url(#arrowWhiteRev)" markerEnd="url(#arrowWhite)" />
                <text x="44" y="185" fontSize="15" fontWeight="bold" fill="#f4f4f5" textAnchor="middle" fontFamily="sans-serif">
                  x<tspan fontSize="11" dy="4">u</tspan>
                </text>

                <text x="145" y="375" fontSize="15" fontWeight="bold" fill="#f4f4f5" textAnchor="middle" fontFamily="sans-serif">
                  Strain
                </text>

                {/* ================================================================= */}
                {/* RIGHT: STRESS BLOCK */}
                {/* ================================================================= */}
                {/* Upper Rectangle: Depth x2 = 3xu/7 */}
                <rect x="320" y="50" width="120" height="110" fill="#115e59" stroke="#14b8a6" strokeWidth="1.5" />
                <text x="380" y="112" fontSize="15" fontWeight="bold" fill="#2dd4bf" textAnchor="middle" fontFamily="sans-serif">
                  0.447 fck
                </text>

                {/* Lower Parabolic Block: Depth x1 = 4xu/7 */}
                {/* Parabola from (320, 310) to (440, 160) */}
                <path 
                  d="M 320,310 C 390,305 440,240 440,160 L 320,160 Z" 
                  fill="#78350f" 
                  stroke="#f59e0b" 
                  strokeWidth="1.5" 
                />
                <text x="375" y="222" fontSize="13" fontWeight="bold" fill="#fcd34d" textAnchor="middle" fontFamily="sans-serif">
                  parabolic
                </text>

                {/* Right Dimension Arrows */}
                {/* Dimension x2 = 3xu / 7 */}
                <line x1="470" y1="58" x2="470" y2="152" stroke="#a1a1aa" strokeWidth="1.5" markerStart="url(#arrowWhiteRev)" markerEnd="url(#arrowWhite)" />
                <text x="488" y="110" fontSize="13" fontWeight="bold" fill="#f4f4f5" textAnchor="start" fontFamily="sans-serif">
                  x<tspan fontSize="9" dy="2">2</tspan><tspan dy="-2"> = 3x</tspan><tspan fontSize="9" dy="2">u</tspan><tspan dy="-2">/7</tspan>
                </text>

                {/* Dimension x1 = 4xu / 7 */}
                <line x1="470" y1="168" x2="470" y2="302" stroke="#a1a1aa" strokeWidth="1.5" markerStart="url(#arrowWhiteRev)" markerEnd="url(#arrowWhite)" />
                <text x="488" y="240" fontSize="13" fontWeight="bold" fill="#f4f4f5" textAnchor="start" fontFamily="sans-serif">
                  x<tspan fontSize="9" dy="2">1</tspan><tspan dy="-2"> = 4x</tspan><tspan fontSize="9" dy="2">u</tspan><tspan dy="-2">/7</tspan>
                </text>

                <text x="380" y="375" fontSize="15" fontWeight="bold" fill="#f4f4f5" textAnchor="middle" fontFamily="sans-serif">
                  Stress
                </text>
              </svg>

              <p className="text-xs text-neutral-400 italic">
                Fig 3.4: Stress and strain variation across the compression zone of an RCC beam section.
              </p>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-4">
              <div className="p-5 bg-white border border-[#cdc0aa] rounded-2xl space-y-4 shadow-sm">
                <div className="border-b border-[#e8dfc9] pb-2">
                  <h5 className="font-bold text-xs md:text-sm text-[#3a2a1a] uppercase tracking-wide">
                    Detailed Integration &amp; Resulting Compressive Forces:
                  </h5>
                  <p className="text-[11px] text-[#7a5a30] mt-0.5">
                    Step-by-step area integration across the parabolic and rectangular stress zones
                  </p>
                </div>

                <div className="space-y-3.5 text-xs">
                  {/* 1. Parabolic Portion */}
                  <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <span className="font-bold text-amber-950 text-xs flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                        1. Compressive Force from Parabolic Portion (<InlineMath math="C_1" />):
                      </span>
                      <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-mono font-bold">
                        Depth: <InlineMath math="x_1 = \frac{4}{7}x_u" />
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-900/90 leading-relaxed">
                      Across depth <InlineMath math="\frac{4}{7}x_u" /> (from neutral axis to <InlineMath math="0.002" /> strain), the stress follows a second-degree parabola from <InlineMath math="0" /> to <InlineMath math="0.446 f_{ck}" />:
                    </p>
                    <div className="p-3 bg-white border border-amber-200 rounded-lg overflow-x-auto space-y-1.5 font-mono">
                      <BlockMath math="C_1 = \frac{2}{3} \times (\text{Area of enclosed rectangle})" />
                      <BlockMath math="C_1 = \frac{2}{3} \times \left(\frac{4}{7}x_u\right) \times 0.446 f_{ck} = \mathbf{0.17 \cdot f_{ck} \cdot x_u} \quad \text{(per unit width)}" />
                    </div>
                    <p className="text-[11px] text-amber-950 font-medium">
                      &rarr; For beam width <InlineMath math="b" />: <strong className="font-mono text-amber-900"><InlineMath math="C_1 = 0.17 \cdot f_{ck} \cdot b \cdot x_u" /></strong>
                    </p>
                  </div>

                  {/* 2. Rectangular Portion */}
                  <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <span className="font-bold text-emerald-950 text-xs flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                        2. Compressive Force from Rectangular Portion (<InlineMath math="C_2" />):
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-mono font-bold">
                        Depth: <InlineMath math="x_2 = \frac{3}{7}x_u" />
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-900/90 leading-relaxed">
                      Across depth <InlineMath math="\frac{3}{7}x_u" /> (from <InlineMath math="0.002" /> strain level to top edge), the stress remains constant at <InlineMath math="0.446 f_{ck} \approx 0.447 f_{ck}" />:
                    </p>
                    <div className="p-3 bg-white border border-emerald-200 rounded-lg overflow-x-auto space-y-1.5 font-mono">
                      <BlockMath math="C_2 = (\text{Area of rectangle})" />
                      <BlockMath math="C_2 = \left(\frac{3}{7}x_u\right) \times 0.446 f_{ck} = \mathbf{0.191 \cdot f_{ck} \cdot x_u} \quad \text{(per unit width)}" />
                    </div>
                    <p className="text-[11px] text-emerald-950 font-medium">
                      &rarr; For beam width <InlineMath math="b" />: <strong className="font-mono text-emerald-900"><InlineMath math="C_2 = 0.191 \cdot f_{ck} \cdot b \cdot x_u" /></strong>
                    </p>
                  </div>
                </div>

                {/* Total Compressive Force Card */}
                <div className="p-4 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-md text-center space-y-1.5">
                  <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-amber-200 block">
                    Total Compressive Force (C)
                  </span>
                  <div className="overflow-x-auto py-1 font-mono text-sm">
                    <BlockMath math="C = C_1 + C_2 = (0.17 + 0.191) \cdot f_{ck} \cdot b \cdot x_u" />
                    <div className="text-base text-amber-300 font-bold mt-1">
                      <BlockMath math="\mathbf{C = 0.36 \cdot f_{ck} \cdot b \cdot x_u}" />
                    </div>
                  </div>
                </div>

                {/* Center of Gravity */}
                <div className="p-4 bg-[#fcf8f2] border border-[#cdc0aa] rounded-xl text-xs space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <span className="font-bold text-[#3a2a1a] text-xs">
                      Center of Gravity of Compression Block (<InlineMath math="\bar{x}" />):
                    </span>
                    <span className="text-[10px] text-[#7a5a30] italic font-semibold">
                      Measured from extreme top compression fiber
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    The resultant compressive force <InlineMath math="C" /> acts at a distance <InlineMath math="\bar{x}" /> from the top fiber:
                  </p>
                  <div className="p-3 bg-white border border-[#d8cebb] rounded-lg text-center font-mono font-bold text-sm text-[#3a2a1a] overflow-x-auto">
                    <BlockMath math="\bar{x} = \mathbf{0.42 \, x_u}" />
                  </div>
                  <div className="text-[11px] text-[#7a5a30] bg-amber-50/60 p-2.5 rounded-lg border border-amber-100/80 leading-relaxed">
                    <strong>Analytical Proof:</strong> Taking area moments of <InlineMath math="C_1" /> and <InlineMath math="C_2" /> about the top compression edge:
                    <div className="my-1 overflow-x-auto font-mono text-[10.5px] text-[#3a2a1a]">
                      <BlockMath math="\bar{x} = \frac{C_1 \bar{x}_1 + C_2 \bar{x}_2}{C_1 + C_2} = \frac{(0.170 \times 0.786 + 0.191 \times 0.214) f_{ck} x_u^2}{0.361 f_{ck} x_u} \approx \mathbf{0.416 x_u \approx 0.42 x_u}" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Depth of Neutral Axis */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              3. Depth of Neutral Axis (<InlineMath math="x_u" />) &amp; Limiting Depth (<InlineMath math="x_{u,\text{max}}" />) [Clause 38.1 &amp; Annex G 1.1]
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* A. Actual Neutral Axis Depth */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
                <span className="text-[10px] font-bold tracking-wider uppercase bg-blue-50 text-blue-800 px-2 py-0.5 rounded border border-blue-200">
                  Force Equilibrium
                </span>
                <h5 className="font-bold text-xs text-[#3a2a1a]">A. Actual Neutral Axis Depth (<InlineMath math="x_u" />)</h5>
                <p className="text-xs text-[#5a4030]">
                  Equating the total internal compressive force (<InlineMath math="C" />) to the tensile steel force (<InlineMath math="T" />):
                </p>
                <div className="p-3 bg-neutral-50 rounded-lg border text-center font-mono text-xs">
                  <BlockMath math="C = T \implies 0.36 f_{ck} \, b \, x_u = 0.87 f_y \, A_{st}" />
                </div>
                <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-inner text-center">
                  <BlockMath math="x_u = \frac{0.87 f_y \, A_{st}}{0.36 f_{ck} \, b}" />
                </div>
              </div>

              {/* B. Limiting Neutral Axis Depth */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
                <span className="text-[10px] font-bold tracking-wider uppercase bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200">
                  Strain Compatibility
                </span>
                <h5 className="font-bold text-xs text-[#3a2a1a]">B. Limiting / Maximum Depth (<InlineMath math="x_{u,\text{max}}" /> or <InlineMath math="x_{u,\text{lim}}" />)</h5>
                <p className="text-xs text-[#5a4030]">
                  From strain similarity at collapse (<InlineMath math="\varepsilon_{cu} = 0.0035" /> and yield strain in steel):
                </p>
                <div className="p-2.5 bg-neutral-50 rounded-lg border text-center font-mono text-xs">
                  <BlockMath math="\frac{x_{u,\text{lim}}}{d} = \frac{0.0035}{\frac{0.87 f_y}{E_s} + 0.0025}" />
                  <p className="text-[10px] text-neutral-500 mt-1 font-sans">(where <InlineMath math="E_s = 2.0 \times 10^5\text{ N/mm}^2" />)</p>
                </div>

                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] font-bold text-[#3a2a1a]">Limiting Depth Ratios (<InlineMath math="\frac{x_{u,\text{max}}}{d}" />):</p>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 bg-stone-50 border border-stone-200 rounded-lg">
                      <span className="text-[10px] text-stone-500 block">Fe 250</span>
                      <strong className="text-sm font-mono text-[#3a2a1a]">0.53</strong>
                    </div>
                    <div className="p-2 bg-stone-50 border border-stone-200 rounded-lg">
                      <span className="text-[10px] text-stone-500 block">Fe 415</span>
                      <strong className="text-sm font-mono text-[#3a2a1a]">0.48</strong>
                    </div>
                    <div className="p-2 bg-stone-50 border border-stone-200 rounded-lg">
                      <span className="text-[10px] text-stone-500 block">Fe 500</span>
                      <strong className="text-sm font-mono text-[#3a2a1a]">0.46</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Moment of Resistance */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              4. Moment of Resistance (<InlineMath math="M_u" />) [Annex G 1.1 (a), (b), (c)]
            </h4>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-3 shadow-sm">
              <div className="p-3 bg-neutral-50 rounded-lg border text-xs">
                <span className="font-bold text-[#3a2a1a]">Lever Arm (<InlineMath math="z" />):</span>
                <p className="text-[11px] text-[#5a4030] mt-0.5">
                  The distance between the compressive centroid (<InlineMath math="C" />) and tensile steel level (<InlineMath math="T" />):
                </p>
                <div className="text-center font-mono font-bold text-sm text-[#3a2a1a] mt-1">
                  <InlineMath math="z = d - 0.42 x_u" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Under-reinforced section */}
                <div className="p-3.5 bg-emerald-50/40 border border-emerald-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <h5 className="font-bold text-emerald-950">Under-reinforced section (<InlineMath math="x_u < x_{u,\text{lim}}" />)</h5>
                  </div>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    Steel yields prior to concrete crushing, ensuring ductile failure with ample warning deflections:
                  </p>
                  <div className="p-2 bg-white rounded-lg border border-emerald-200 text-center font-mono">
                    <BlockMath math="M_u = 0.87 f_y \, A_{st} \, d \left(1 - \frac{f_y A_{st}}{f_{ck} \, b \, d}\right)" />
                  </div>
                </div>

                {/* Balanced section */}
                <div className="p-3.5 bg-blue-50/40 border border-blue-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    <h5 className="font-bold text-blue-950">Balanced / Limiting section (<InlineMath math="x_u = x_{u,\text{lim}}" />)</h5>
                  </div>
                  <p className="text-[11px] text-blue-900 leading-relaxed">
                    Maximum flexural capacity achievable without compression steel (governed by concrete):
                  </p>
                  <div className="p-2 bg-white rounded-lg border border-blue-200 text-center font-mono">
                    <BlockMath math="M_{u,\text{lim}} = 0.36 \left(\frac{x_{u,\text{max}}}{d}\right) \left(1 - 0.42 \frac{x_{u,\text{max}}}{d}\right) f_{ck} \, b \, d^2" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Beam Design Guidelines & Rules */}
          <div className="space-y-5">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              5. Beam Design Guidelines &amp; Rules [Clause 22.2, Clause 26.4, Clause 26.5.1.1]
            </h4>

            {/* A. Effective Span (Leff) */}
            <div className="p-5 bg-white border border-[#cdc0aa] rounded-2xl space-y-4 shadow-sm">
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase bg-neutral-100 text-[#3a2a1a] px-2 py-0.5 rounded border">
                  Clause 22.2
                </span>
                <h5 className="font-bold text-xs text-[#3a2a1a] mt-1">A. Effective Span (<InlineMath math="L_{eff}" />)</h5>
                <p className="text-xs text-[#5a4030] mt-0.5">
                  For simply supported beams, the design effective span is taken as the smaller of the two values:
                </p>
              </div>

              {/* Vector Graphic for Effective Span */}
              <div className="flex flex-col items-center gap-3">
                <svg 
                  viewBox="0 0 700 240" 
                  className="w-full max-w-[620px] h-auto bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-xl p-2"
                >
                  <defs>
                    <pattern id="brickHatch" width="10" height="10" patternUnits="userSpaceOnUse">
                      <line x1="0" y1="0" x2="10" y2="10" stroke="#a89a85" strokeWidth="0.8" opacity="0.6" />
                    </pattern>
                  </defs>

                  {/* Top Dimension: Clear Span L_c */}
                  <line x1="160" y1="35" x2="540" y2="35" stroke="#7a4820" strokeWidth="1.5" />
                  <line x1="160" y1="28" x2="160" y2="42" stroke="#7a4820" strokeWidth="1.5" />
                  <line x1="540" y1="28" x2="540" y2="42" stroke="#7a4820" strokeWidth="1.5" />
                  <text x="350" y="26" fontSize="12" fontWeight="bold" fill="#7a4820" textAnchor="middle" fontFamily="sans-serif">
                    Clear Span (Lc)
                  </text>

                  {/* Left Support (width w) */}
                  <rect x="70" y="70" width="90" height="120" fill="url(#brickHatch)" stroke="#5a4030" strokeWidth="1.5" />
                  {/* Right Support (width w) */}
                  <rect x="540" y="70" width="90" height="120" fill="url(#brickHatch)" stroke="#5a4030" strokeWidth="1.5" />

                  {/* Support width labels */}
                  <line x1="70" y1="205" x2="160" y2="205" stroke="#5a4030" strokeWidth="1" />
                  <line x1="70" y1="200" x2="70" y2="210" stroke="#5a4030" strokeWidth="1" />
                  <line x1="160" y1="200" x2="160" y2="210" stroke="#5a4030" strokeWidth="1" />
                  <text x="115" y="222" fontSize="11" fontWeight="bold" fill="#5a4030" textAnchor="middle" fontFamily="sans-serif">
                    Support (w)
                  </text>

                  <line x1="540" y1="205" x2="630" y2="205" stroke="#5a4030" strokeWidth="1" />
                  <line x1="540" y1="200" x2="540" y2="210" stroke="#5a4030" strokeWidth="1" />
                  <line x1="630" y1="200" x2="630" y2="210" stroke="#5a4030" strokeWidth="1" />
                  <text x="585" y="222" fontSize="11" fontWeight="bold" fill="#5a4030" textAnchor="middle" fontFamily="sans-serif">
                    Support (w)
                  </text>

                  {/* Beam Outline */}
                  <rect x="70" y="70" width="560" height="65" fill="#fdfcf8" stroke="#3a2a1a" strokeWidth="2" rx="2" />
                  
                  {/* Rebar lines inside beam */}
                  <line x1="85" y1="120" x2="615" y2="120" stroke="#dc2626" strokeWidth="2.5" />
                  <text x="350" y="108" fontSize="11" fontWeight="bold" fill="#3a2a1a" textAnchor="middle" fontFamily="sans-serif">
                    Reinforced Concrete Beam
                  </text>

                  {/* Support Centers (dashed lines) */}
                  <line x1="115" y1="55" x2="115" y2="175" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3,3" />
                  <line x1="585" y1="55" x2="585" y2="175" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3,3" />

                  {/* Clear span extension guide lines */}
                  <line x1="160" y1="45" x2="160" y2="70" stroke="#7a4820" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="540" y1="45" x2="540" y2="70" stroke="#7a4820" strokeWidth="1" strokeDasharray="2,2" />

                  {/* Option 2: Center to center dimension */}
                  <line x1="115" y1="160" x2="585" y2="160" stroke="#2563eb" strokeWidth="1.5" />
                  <line x1="115" y1="154" x2="115" y2="166" stroke="#2563eb" strokeWidth="1.5" />
                  <line x1="585" y1="154" x2="585" y2="166" stroke="#2563eb" strokeWidth="1.5" />
                  <text x="350" y="153" fontSize="11" fontWeight="bold" fill="#2563eb" textAnchor="middle" fontFamily="sans-serif">
                    Center-to-Center Distance (Lc + w)
                  </text>
                </svg>
              </div>

              {/* Formula Rationale Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-neutral-50 border rounded-lg">
                  <strong className="text-[#3a2a1a] block">Option 1:</strong>
                  <span className="font-mono text-sm text-[#7a4820] font-bold">Leff = Lc + d</span>
                  <p className="text-[10px] text-neutral-500 mt-0.5">Clear span plus effective depth of beam.</p>
                </div>
                <div className="p-3 bg-neutral-50 border rounded-lg">
                  <strong className="text-[#3a2a1a] block">Option 2:</strong>
                  <span className="font-mono text-sm text-[#2563eb] font-bold">Leff = Lc + w</span>
                  <p className="text-[10px] text-neutral-500 mt-0.5">Center-to-center distance between supports.</p>
                </div>
              </div>
              <div className="p-2.5 bg-amber-50/80 border border-amber-200 rounded-lg text-center font-bold text-xs text-amber-950">
                Rule: Take WHICHEVER IS LESS &rarr; <InlineMath math="L_{eff} = \min(L_c + d, \, L_c + w)" />
              </div>
            </div>

            {/* B & C. Preliminary Dimensions and Concrete Cover */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Preliminary Dimensions */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2.5 shadow-sm text-xs">
                <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide border-b pb-1">
                  B. Preliminary Dimensions
                </h5>
                <ul className="space-y-2 pl-1 list-disc list-inside text-[#5a4030]">
                  <li>
                    <strong>Depth (<InlineMath math="d" />):</strong> Assume depth as <InlineMath math="\frac{\text{Span}}{10} \text{ to } \frac{\text{Span}}{15}" /> to satisfy initial deflection limits.
                  </li>
                  <li>
                    <strong>Width-to-Depth Ratio (<InlineMath math="\frac{b}{d}" />):</strong> Assume between <InlineMath math="\frac{1}{2} \text{ to } \frac{1}{3}" /> for standard rectangular sections.
                  </li>
                </ul>
              </div>

              {/* Concrete Cover */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2.5 shadow-sm text-xs">
                <div className="flex items-center justify-between border-b pb-1">
                  <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                    C. Concrete Cover [Clause 26.4]
                  </h5>
                  <span className="text-[10px] text-stone-500">Fire &amp; Corrosion</span>
                </div>
                <p className="text-[#5a4030] leading-relaxed text-[11px]">
                  Concrete cover shields reinforcement steel from atmospheric oxidation and high temperature fire degradation:
                </p>
                <div className="p-2 bg-neutral-50 rounded font-mono text-[11px] text-center border">
                  <BlockMath math="\text{Eff. Cover} = \text{Nominal Cover} + \phi_{\text{stirrup}} + \frac{\Phi_{\text{main}}}{2}" />
                  <BlockMath math="d = D - \text{Effective Cover}" />
                </div>
              </div>
            </div>

            {/* D, E, F, G Design Workflow */}
            <div className="p-5 bg-white border border-[#cdc0aa] rounded-2xl space-y-4 shadow-sm text-xs">
              <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide border-b pb-1.5">
                Sequential Structural Design Workflow (D &rarr; G)
              </h5>

              <div className="space-y-3">
                <div className="p-3 bg-neutral-50 border rounded-xl space-y-1">
                  <strong className="text-[#3a2a1a] block">D. Material Adaptation:</strong>
                  <p className="text-[#5a4030] text-[11px]">
                    Specify grades for concrete and steel reinforcement. In standard building construction, <strong>M20</strong> (<InlineMath math="f_{ck} = 20\text{ MPa}" />) and <strong>Fe 415</strong> (<InlineMath math="f_y = 415\text{ MPa}" />) or Fe 500 are standardly adopted.
                  </p>
                </div>

                <div className="p-3 bg-neutral-50 border rounded-xl space-y-1">
                  <strong className="text-[#3a2a1a] block">E. Structural Analysis &amp; Load Factoring:</strong>
                  <p className="text-[#5a4030] text-[11px]">
                    Calculate dead loads (<InlineMath math="DL = b \times D \times 25\text{ kN/m}^3" />), finishes, and live loads (<InlineMath math="LL" />).
                  </p>
                  <p className="text-[11px] text-[#7a5a30] italic font-semibold">
                    Important: Multiply service bending moment by partial safety factor <InlineMath math="\gamma_f = 1.5" /> to get factored moment <InlineMath math="M_u = 1.5 \times BM_{\text{service}}" />. Do NOT multiply by 1.5 if ultimate/factored loads are already specified.
                  </p>
                </div>

                <div className="p-3 bg-neutral-50 border rounded-xl space-y-2">
                  <strong className="text-[#3a2a1a] block">F. Design as per External Moment:</strong>
                  <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-[#5a4030]">
                    <li>
                      Find limiting depth <InlineMath math="x_{u,\text{max}}" /> for the steel grade, then compute limiting moment capacity <InlineMath math="M_{u,\text{lim}}" /> from the codal formula.
                    </li>
                    <li>
                      Check if <InlineMath math="M_{u,\text{lim}} \ge M_u" />: If <InlineMath math="M_{u,\text{lim}} < M_u" />, the section is inadequate as a singly reinforced beam &rarr; revise preliminary cross-section dimensions (Step B) by increasing <InlineMath math="b" /> and/or <InlineMath math="d" />, or design as a doubly reinforced beam.
                    </li>
                    <li>
                      If <InlineMath math="M_u \le M_{u,\text{lim}}" />, the section is under-reinforced. Equate external moment to tension moment of resistance:
                      <div className="p-2 bg-white rounded border my-1 text-center font-mono">
                        <BlockMath math="M_u = M_{\text{OR},T} = 0.87 f_y A_{st} d \left(1 - \frac{f_y A_{st}}{f_{ck} \, b \, d}\right)" />
                      </div>
                      Solve the quadratic equation to determine the required tensile steel area (<InlineMath math="A_{st}" />).
                    </li>
                  </ol>
                </div>

                <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2">
                  <strong className="text-amber-950 block">G. Steel Area Checks [Clause 26.5.1.1]:</strong>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                    <div className="p-2.5 bg-white border border-amber-200 rounded-lg space-y-1">
                      <span className="font-bold text-amber-900 block">Minimum Tension Reinforcement:</span>
                      <BlockMath math="\frac{A_{st,\text{min}}}{b \cdot d} = \frac{0.85}{f_y} \implies A_{st,\text{min}} = \frac{0.85 \cdot b \cdot d}{f_y}" />
                      <p className="text-[10px] text-neutral-500">Prevents sudden brittle failure upon first concrete cracking.</p>
                    </div>

                    <div className="p-2.5 bg-white border border-amber-200 rounded-lg space-y-1">
                      <span className="font-bold text-amber-900 block">Maximum Tension Reinforcement:</span>
                      <BlockMath math="A_{st,\text{max}} = 0.04 \cdot b \cdot D" />
                      <p className="text-[10px] text-neutral-500">Cannot exceed 4% of gross section area to avoid congestion and allow proper compaction.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* SUBTOPIC: LIMIT STATE OF COLLAPSE : SHEAR */}
        <div className="space-y-8 text-sm leading-relaxed text-[#5a4030]">
          {/* Subtopic Header */}
          <div className="bg-[#fcf8f2] p-5 rounded-2xl border border-[#cdc0aa] shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-100 text-amber-900 border border-amber-300">
                IS 456:2000 Clause 40 &amp; Clause 26.5.1
              </span>
              <span className="text-xs text-[#8a6a50]">Diagonal Tension &amp; Shear Reinforcement</span>
            </div>
            <h3 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2.5">
              <Scissors className="w-6 h-6 text-amber-700" />
              Subtopic: LIMIT STATE OF COLLAPSE : SHEAR
            </h3>
            <p className="text-xs text-[#7a5a30] mt-1.5 leading-relaxed">
              Fundamental shear mechanics, nominal shear stress (<InlineMath math="\tau_v" />), shear transfer mechanisms of concrete (<InlineMath math="V_c = V_{cz} + V_a + V_d" />), design shear strength (<InlineMath math="\tau_c" />), maximum allowable shear (<InlineMath math="\tau_{c,\text{max}}" />), critical sections, stirrup design (<InlineMath math="V_{us}" />), and detailing rules.
            </p>
          </div>

          {/* 1. Fundamental Shear Theory */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              1. Fundamental Shear Theory &amp; Nominal Shear Stress
            </h4>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-4 shadow-sm">
              <div className="space-y-2 text-xs">
                <p>
                  <strong>Shear Force (<InlineMath math="V" />):</strong> Arises from the rate of change of bending moment along the span:
                </p>
                <div className="p-2 bg-neutral-50 rounded-lg border font-mono text-center overflow-x-auto">
                  <BlockMath math="V = \frac{dM}{dx}" />
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p>
                  <strong>Homogeneous / Elastic Theory Formula:</strong> In classical mechanics of materials, the shear stress (<InlineMath math="q" />) at any layer is given by:
                </p>
                <div className="p-2 bg-neutral-50 rounded-lg border font-mono text-center overflow-x-auto">
                  <BlockMath math="q = \frac{V \cdot S}{I \cdot b}" />
                </div>
                <p className="text-[11px] text-[#7a5a30] italic">
                  where <InlineMath math="S" /> is the first moment of area above the level under consideration about the neutral axis, <InlineMath math="I" /> is the moment of inertia, and <InlineMath math="b" /> is the beam width.
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <p>
                  <strong>Elastic Shear Stress in Homogeneous vs RCC Beams:</strong>
                </p>
                <p className="text-[11px] text-[#5a4030]">
                  In homogeneous uncracked sections, shear stress varies parabolically with a maximum at the neutral axis. In cracked reinforced concrete beams, concrete below the neutral axis is assumed cracked under tension; the shear stress follows a parabolic profile above the neutral axis and stays constant below the neutral axis down to the centroid of the tensile reinforcement:
                </p>
                <div className="p-2 bg-neutral-50 rounded-lg border font-mono text-center overflow-x-auto">
                  <BlockMath math="q = \frac{V}{b \cdot d} \left[1 - \left(\frac{x_u}{d}\right)^2\right]" />
                </div>
                <p className="text-[11px] text-[#7a5a30] italic">
                  This describes the stress distribution along the depth of a section.
                </p>
              </div>

              {/* Nominal Shear Stress Box */}
              <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between border-b border-amber-200/80 pb-1.5">
                  <span className="font-bold text-xs text-amber-950 uppercase tracking-wide">
                    Nominal Shear Stress (<InlineMath math="\tau_v" />) [IS 456:2000 Clause 40.1]
                  </span>
                  <span className="text-[10px] bg-amber-200/70 text-amber-900 px-2 py-0.5 rounded font-mono font-bold">
                    Clause 40.1
                  </span>
                </div>
                <p className="text-xs text-[#5a4030]">
                  For practical engineering design, IS 456 simplifies the non-linear shear stress distribution to an average nominal shear stress (<InlineMath math="\tau_v" />) across the effective cross-sectional area:
                </p>
                <div className="p-3 bg-white rounded-lg border border-amber-200 text-center font-mono overflow-x-auto">
                  <BlockMath math="\tau_v = \frac{V_u}{b \cdot d}" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-[#5a4030]">
                  <div className="p-2 bg-white/70 border rounded">
                    <strong><InlineMath math="V_u" />:</strong> Ultimate factored shear force at critical section
                  </div>
                  <div className="p-2 bg-white/70 border rounded">
                    <strong><InlineMath math="b" />:</strong> Breadth of beam (or web width <InlineMath math="b_w" /> for T/L beams)
                  </div>
                  <div className="p-2 bg-white/70 border rounded">
                    <strong><InlineMath math="d" />:</strong> Effective depth of beam
                  </div>
                </div>

                {/* Beams of varying depth */}
                <div className="mt-2 pt-2 border-t border-amber-200/80 space-y-1.5">
                  <span className="font-bold text-[11px] text-amber-950 block">
                    Beams of Varying Depth [Clause 40.1.1]:
                  </span>
                  <div className="p-2.5 bg-white rounded-lg border border-amber-200 text-center font-mono overflow-x-auto">
                    <BlockMath math="\tau_v = \frac{V_u \pm \frac{M_u \tan \beta}{d}}{b \cdot d}" />
                  </div>
                  <p className="text-[10px] text-[#7a5a30] leading-relaxed">
                    where <InlineMath math="\beta" /> is the angle of inclination of the beam soffit. The negative (<InlineMath math="-" />) sign applies when the bending moment <InlineMath math="M_u" /> increases in the same direction as depth <InlineMath math="d" /> increases; the positive (<InlineMath math="+" />) sign applies when <InlineMath math="M_u" /> decreases as <InlineMath math="d" /> increases.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Shear Resistance Mechanisms of Concrete */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              2. Shear Resistance Mechanisms of Concrete (<InlineMath math="V_c" />) [Clause 40.2 &amp; Table 19]
            </h4>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-4 shadow-sm text-xs">
              <p className="text-[#5a4030]">
                Total shear resistance of a reinforced concrete beam without shear reinforcement (<InlineMath math="V_c" />) is composed of three distinct physical internal mechanisms:
              </p>

              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200 text-center font-mono font-bold text-sm text-[#3a2a1a] overflow-x-auto">
                <BlockMath math="V_c = V_{cz} + V_a + V_d" />
              </div>

              {/* Vector Graphic: Shear Resistance Components (Figure 3.5) */}
              <div className="flex flex-col items-center gap-2 pt-2">
                <svg 
                  viewBox="0 0 740 310" 
                  className="w-full max-w-[700px] h-auto bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-xl p-2"
                >
                  <defs>
                    <marker id="arrowGreen" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <polygon points="0 0, 6 3, 0 6" fill="#15803d" />
                    </marker>
                    <marker id="arrowAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <polygon points="0 0, 6 3, 0 6" fill="#b45309" />
                    </marker>
                    <marker id="arrowRed" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
                    </marker>
                    <marker id="arrowBlue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <polygon points="0 0, 6 3, 0 6" fill="#1d4ed8" />
                    </marker>
                  </defs>

                  {/* Beam Outline */}
                  <rect x="70" y="50" width="600" height="180" fill="#ffffff" stroke="#3a2a1a" strokeWidth="2" rx="4" />

                  {/* Neutral Axis */}
                  <line x1="70" y1="120" x2="670" y2="120" stroke="#8a6a50" strokeWidth="1.5" strokeDasharray="5,4" />
                  <text x="660" y="115" fontSize="10" fill="#8a6a50" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">
                    Neutral Axis (N.A.)
                  </text>

                  {/* Compression Zone Shading */}
                  <rect x="70" y="50" width="600" height="70" fill="#fef3c7" opacity="0.35" />
                  <text x="140" y="75" fontSize="11" fill="#78350f" fontWeight="bold" fontFamily="sans-serif">
                    Uncracked Compression Zone
                  </text>

                  {/* Longitudinal Reinforcement */}
                  <line x1="75" y1="205" x2="665" y2="205" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
                  <text x="660" y="222" fontSize="10" fill="#dc2626" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">
                    Main Tension Steel (Ast)
                  </text>

                  {/* Diagonal Shear Crack (approx 45 degrees) */}
                  <path 
                    d="M 280,205 Q 315,170 340,150 T 400,120" 
                    fill="none" 
                    stroke="#b45309" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                  />
                  {/* Minor crack spurs */}
                  <path d="M 330,160 L 350,155" fill="none" stroke="#b45309" strokeWidth="2" />
                  <path d="M 300,190 L 315,180" fill="none" stroke="#b45309" strokeWidth="2" />

                  {/* Applied Shear Force & Reaction */}
                  <line x1="560" y1="20" x2="560" y2="48" stroke="#1d4ed8" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />
                  <text x="560" y="15" fontSize="12" fill="#1d4ed8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Vu (Factored Shear)
                  </text>

                  <line x1="120" y1="270" x2="120" y2="232" stroke="#1d4ed8" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />
                  <text x="120" y="286" fontSize="12" fill="#1d4ed8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Support Reaction (Ru)
                  </text>

                  {/* 1. Vcz Arrow (Uncracked Concrete) */}
                  <line x1="430" y1="85" x2="430" y2="60" stroke="#15803d" strokeWidth="2.5" markerEnd="url(#arrowGreen)" />
                  <circle cx="430" cy="85" r="3" fill="#15803d" />
                  <text x="442" y="75" fontSize="11" fill="#15803d" fontWeight="bold" fontFamily="sans-serif">
                    1. Vcz: Uncracked Concrete (20-40%)
                  </text>

                  {/* 2. Va Arrow (Aggregate Interlock) */}
                  <line x1="335" y1="155" x2="310" y2="130" stroke="#b45309" strokeWidth="2.5" markerEnd="url(#arrowAmber)" />
                  <circle cx="335" cy="155" r="3" fill="#b45309" />
                  <text x="210" y="142" fontSize="11" fill="#b45309" fontWeight="bold" fontFamily="sans-serif">
                    2. Va: Aggregate Interlock (35-50%)
                  </text>

                  {/* 3. Vd Arrow (Dowel Action) */}
                  <line x1="280" y1="205" x2="280" y2="175" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrowRed)" />
                  <circle cx="280" cy="205" r="3" fill="#dc2626" />
                  <text x="180" y="195" fontSize="11" fill="#dc2626" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">
                    3. Vd: Dowel Action (15-25%)
                  </text>

                  {/* Summary Box */}
                  <rect x="360" y="240" width="310" height="55" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
                  <text x="375" y="258" fontSize="10" fill="#0f172a" fontWeight="bold" fontFamily="sans-serif">
                    SHEAR RESISTANCE EQUILIBRIUM:
                  </text>
                  <text x="375" y="275" fontSize="10" fill="#334155" fontFamily="sans-serif">
                    Total Concrete Shear Vc = Vcz + Va + Vd
                  </text>
                  <text x="375" y="289" fontSize="9" fill="#64748b" fontStyle="italic" fontFamily="sans-serif">
                    Governed by % steel (pt) &amp; concrete grade (fck)
                  </text>
                </svg>
                <p className="text-xs text-[#7a5a30] italic font-medium text-center">
                  Fig 3.5: Physical mechanisms of shear resistance in cracked reinforced concrete beams (<InlineMath math="V_c = V_{cz} + V_a + V_d" />).
                </p>
              </div>

              {/* Detailed Breakdown Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                {/* 1. Uncracked Concrete Zone */}
                <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <strong className="text-emerald-950 font-bold text-xs">1. Uncracked Concrete (<InlineMath math="V_{cz}" />)</strong>
                  </div>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    Shear force carried by the uncracked concrete head in the compression zone above the neutral axis. Accounts for <strong>20% – 40%</strong> of concrete shear resistance.
                  </p>
                </div>

                {/* 2. Aggregate Interlock Action */}
                <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                    <strong className="text-amber-950 font-bold text-xs">2. Aggregate Interlock (<InlineMath math="V_a" />)</strong>
                  </div>
                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    Frictional shear transfer across rough, interlocking aggregate particle faces in the cracked concrete zone. Contributes <strong>35% – 50%</strong> (largest single component).
                  </p>
                </div>

                {/* 3. Dowel Action */}
                <div className="p-3 bg-red-50/50 border border-red-200 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-600"></span>
                    <strong className="text-red-950 font-bold text-xs">3. Dowel Action (<InlineMath math="V_d" />)</strong>
                  </div>
                  <p className="text-[11px] text-red-900 leading-relaxed">
                    Resistance offered by longitudinal tension rebars against vertical transverse sliding displacements across the crack plane. Contributes <strong>15% – 25%</strong>.
                  </p>
                </div>
              </div>

              {/* Design Shear Strength (tau_c) & Max Shear (tau_c,max) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {/* Design Shear Strength tau_c */}
                <div className="p-3.5 bg-neutral-50 border border-neutral-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between border-b pb-1">
                    <span className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                      Design Shear Strength (<InlineMath math="\tau_c" />) [Table 19]
                    </span>
                    <span className="text-[10px] text-neutral-500 font-mono">IS 456 Table 19</span>
                  </div>
                  <p className="text-[11px] text-[#5a4030]">
                    The design shear strength of concrete without shear reinforcement depends upon the concrete grade (<InlineMath math="f_{ck}" />) and the percentage of longitudinal tension reinforcement:
                  </p>
                  <div className="p-2 bg-white rounded border text-center font-mono text-xs overflow-x-auto">
                    <BlockMath math="p_t = \frac{100 A_{st}}{b \cdot d}" />
                    <BlockMath math="V_c = \tau_c \cdot b \cdot d" />
                  </div>
                  <p className="text-[10px] text-[#7a5a30] italic">
                    Higher <InlineMath math="p_t" /> restricts crack width (enhancing aggregate interlock <InlineMath math="V_a" />) and increases dowel area (<InlineMath math="V_d" />).
                  </p>
                </div>

                {/* Max Shear Stress tau_c,max */}
                <div className="p-3.5 bg-neutral-50 border border-neutral-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between border-b pb-1">
                    <span className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                      Max Shear Stress (<InlineMath math="\tau_{c,\text{max}}" />) [Table 20]
                    </span>
                    <span className="text-[10px] text-neutral-500 font-mono">Clause 40.2.3</span>
                  </div>
                  <p className="text-[11px] text-[#5a4030]">
                    Upper bound on nominal shear stress to prevent brittle diagonal compressive crushing of the concrete web struts:
                  </p>
                  <div className="p-2 bg-white rounded border text-center font-mono text-xs overflow-x-auto">
                    <BlockMath math="\tau_{c,\text{max}} = 0.62 \sqrt{f_{ck}} \text{ N/mm}^2" />
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-[10px] text-center font-mono">
                    <div className="p-1 bg-white border rounded">M20: 2.8 MPa</div>
                    <div className="p-1 bg-white border rounded">M25: 3.1 MPa</div>
                    <div className="p-1 bg-white border rounded">M30: 3.5 MPa</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Critical Section for Shear & Modes of Failure */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              3. Critical Section for Shear Design [Clause 40.2.1 &amp; Clause 22.6.2]
            </h4>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-4 shadow-sm text-xs">
              <div>
                <p className="text-[#5a4030]">
                  When the reaction at the support introduces compressive stress into the end region of the member (standard direct bearing on columns or walls):
                </p>
                <div className="p-2.5 my-2 bg-amber-50 border border-amber-200 rounded-lg text-amber-950 font-semibold text-center">
                  The Critical Section for calculating design shear force (<InlineMath math="V_u" />) is taken at a distance <InlineMath math="d" /> (effective depth) from the inner face of the support.
                </div>
                <p className="text-[11px] text-[#7a5a30] leading-relaxed">
                  <strong>Physical Reason:</strong> Heavy compressive support reaction creates a 45° diagonal compression strut (arch action) that transfers loads inside distance <InlineMath math="d" /> directly into the support without causing diagonal tension cracking. <em>Note:</em> If the support is indirect (e.g., hanging beam or bottom loading), the critical section must be taken at the face of the support.
                </p>
              </div>

              {/* Vector Graphic: Critical Section for Shear (Figure 3.6) */}
              <div className="flex flex-col items-center gap-2 pt-1">
                <svg 
                  viewBox="0 0 740 260" 
                  className="w-full max-w-[700px] h-auto bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-xl p-2"
                >
                  <defs>
                    <pattern id="brickSupport" width="10" height="10" patternUnits="userSpaceOnUse">
                      <line x1="0" y1="0" x2="10" y2="10" stroke="#b0a090" strokeWidth="0.8" opacity="0.6" />
                    </pattern>
                    <marker id="arrowBlue2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <polygon points="0 0, 6 3, 0 6" fill="#1d4ed8" />
                    </marker>
                  </defs>

                  {/* Column Support */}
                  <rect x="70" y="80" width="110" height="150" fill="url(#brickSupport)" stroke="#5a4030" strokeWidth="1.5" />
                  <text x="125" y="210" fontSize="11" fill="#5a4030" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Support (w)
                  </text>

                  {/* Beam Body */}
                  <rect x="70" y="80" width="580" height="90" fill="#ffffff" stroke="#3a2a1a" strokeWidth="2" rx="2" />

                  {/* Support Face Line */}
                  <line x1="180" y1="50" x2="180" y2="200" stroke="#7a4820" strokeWidth="1.5" strokeDasharray="3,3" />
                  <text x="180" y="42" fontSize="10" fill="#7a4820" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Support Face
                  </text>

                  {/* Critical Section Line at distance d */}
                  <line x1="280" y1="50" x2="280" y2="200" stroke="#dc2626" strokeWidth="2" strokeDasharray="4,3" />
                  <text x="280" y="42" fontSize="10" fill="#dc2626" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Critical Section (at distance d)
                  </text>

                  {/* Distance d Dimension */}
                  <line x1="180" y1="62" x2="280" y2="62" stroke="#dc2626" strokeWidth="1.5" />
                  <line x1="180" y1="57" x2="180" y2="67" stroke="#dc2626" strokeWidth="1.5" />
                  <line x1="280" y1="57" x2="280" y2="67" stroke="#dc2626" strokeWidth="1.5" />
                  <text x="230" y="74" fontSize="11" fill="#dc2626" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    d (Eff. Depth)
                  </text>

                  {/* Compression Arch Strut (45 deg) */}
                  <path d="M 180,170 L 280,80" stroke="#16a34a" strokeWidth="4" strokeDasharray="6,3" opacity="0.7" />
                  <text x="210" y="145" fontSize="10" fill="#16a34a" fontWeight="bold" fontFamily="sans-serif">
                    Direct Strut Action
                  </text>

                  {/* Diagonal Crack starting beyond d */}
                  <path d="M 285,160 Q 320,130 350,90" fill="none" stroke="#b45309" strokeWidth="3" />
                  <text x="365" y="115" fontSize="10" fill="#b45309" fontWeight="bold" fontFamily="sans-serif">
                    Web-Shear Crack (45°)
                  </text>

                  {/* Flexural crack at midspan */}
                  <line x1="520" y1="170" x2="520" y2="120" stroke="#475569" strokeWidth="2" />
                  <line x1="570" y1="170" x2="570" y2="125" stroke="#475569" strokeWidth="2" />
                  <text x="545" y="110" fontSize="10" fill="#475569" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Pure Flexural Cracks
                  </text>

                  {/* Reaction Vector */}
                  <line x1="125" y1="245" x2="125" y2="232" stroke="#1d4ed8" strokeWidth="2" markerEnd="url(#arrowBlue2)" />
                  <text x="125" y="258" fontSize="11" fill="#1d4ed8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Support Reaction (Ru)
                  </text>

                  {/* Main Rebar */}
                  <line x1="80" y1="158" x2="640" y2="158" stroke="#dc2626" strokeWidth="3" />
                </svg>
                <p className="text-xs text-[#7a5a30] italic font-medium text-center">
                  Fig 3.6: Location of Critical Section for Shear at distance <InlineMath math="d" /> from support face as per IS 456 Clause 40.2.1.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Three Shear Design Cases */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              4. Three Design Cases in Limit State Shear Design
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {/* Case 1: tau_v > tau_c,max */}
              <div className="p-4 bg-red-50/60 border border-red-200 rounded-xl space-y-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-red-200 pb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                  <strong className="text-red-950 font-bold text-xs uppercase">Case 1: <InlineMath math="\tau_v > \tau_{c,\text{max}}" /></strong>
                </div>
                <div className="p-1.5 bg-red-100/70 rounded text-center text-red-900 font-bold font-mono">
                  UNSAFE &bull; Web Crushing
                </div>
                <p className="text-red-900 leading-relaxed text-[11px]">
                  Brittle compression crushing of concrete web struts occurs. Shear reinforcement <strong>CANNOT</strong> prevent this failure.
                </p>
                <div className="p-2 bg-white rounded border border-red-200 text-red-950 text-[10px] font-semibold">
                  Action: REDESIGN SECTION &rarr; Increase width <InlineMath math="b" />, effective depth <InlineMath math="d" />, or use higher concrete grade.
                </div>
              </div>

              {/* Case 2: tau_c < tau_v <= tau_c,max */}
              <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-amber-200 pb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                  <strong className="text-amber-950 font-bold text-xs uppercase">Case 2: <InlineMath math="\tau_c < \tau_v \le \tau_{c,\text{max}}" /></strong>
                </div>
                <div className="p-1.5 bg-amber-100/70 rounded text-center text-amber-900 font-bold font-mono">
                  Shear Reinforcement Required
                </div>
                <p className="text-amber-900 leading-relaxed text-[11px]">
                  Concrete alone is insufficient. Diagonal tension cracks will propagate. Web reinforcement (stirrups) <strong>MUST</strong> be designed.
                </p>
                <div className="p-2 bg-white rounded border border-amber-200 text-amber-950 text-[10px] font-semibold">
                  Action: Design stirrups for net shear:
                  <BlockMath math="V_{us} = V_u - V_c = V_u - \tau_c \, b \, d" />
                </div>
              </div>

              {/* Case 3: tau_v <= tau_c */}
              <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-emerald-200 pb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                  <strong className="text-emerald-950 font-bold text-xs uppercase">Case 3: <InlineMath math="\tau_v \le \tau_c" /></strong>
                </div>
                <div className="p-1.5 bg-emerald-100/70 rounded text-center text-emerald-900 font-bold font-mono">
                  Nominal Minimum Stirrups
                </div>
                <p className="text-emerald-900 leading-relaxed text-[11px]">
                  Concrete capacity exceeds applied shear. However, to prevent sudden brittle failure from thermal/shrinkage stresses, minimum stirrups are mandatory.
                </p>
                <div className="p-2 bg-white rounded border border-emerald-200 text-emerald-950 text-[10px] font-semibold">
                  Action: Provide minimum shear reinforcement as per Clause 26.5.1.6.
                </div>
              </div>
            </div>
          </div>

          {/* 5. Types & Design Formulas for Shear Reinforcement */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              5. Types &amp; Design Formulas for Shear Reinforcement [Clause 40.4]
            </h4>

            <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-4 shadow-sm text-xs">
              {/* A. Vertical Stirrups */}
              <div className="p-3.5 bg-neutral-50 border rounded-xl space-y-2">
                <div className="flex items-center justify-between border-b pb-1">
                  <strong className="text-[#3a2a1a] uppercase text-xs">A. Vertical Stirrups (Most Common)</strong>
                  <span className="text-[10px] bg-neutral-200 text-neutral-800 px-1.5 py-0.5 rounded font-mono">90° to axis</span>
                </div>
                <p className="text-[11px] text-[#5a4030]">
                  Shear carried by vertical stirrups (<InlineMath math="V_{us}" />) and required center-to-center spacing (<InlineMath math="s_v" />):
                </p>
                <div className="p-2 bg-white rounded border text-center font-mono overflow-x-auto">
                  <BlockMath math="V_{us} = \frac{0.87 f_y A_{sv} d}{s_v} \implies s_v = \frac{0.87 f_y A_{sv} d}{V_{us}}" />
                </div>
                <p className="text-[10px] text-[#7a5a30] italic">
                  where <InlineMath math="A_{sv}" /> is the cross-sectional area of stirrup legs (e.g. for a 2-legged 8mm stirrup: <InlineMath math="A_{sv} = 2 \times \frac{\pi}{4}(8)^2 = 100.5\text{ mm}^2" />).
                </p>
              </div>

              {/* B. Bent-up Bars */}
              <div className="p-3.5 bg-neutral-50 border rounded-xl space-y-2">
                <div className="flex items-center justify-between border-b pb-1">
                  <strong className="text-[#3a2a1a] uppercase text-xs">B. Bent-up Bars (Inclined at angle <InlineMath math="\alpha" />)</strong>
                  <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-mono font-bold">&le; 50% Limit</span>
                </div>
                <p className="text-[11px] text-[#5a4030]">
                  For a single bent-up bar or single group of bars bent up at the same cross-section:
                </p>
                <div className="p-2 bg-white rounded border text-center font-mono overflow-x-auto">
                  <BlockMath math="V_{us} = 0.87 f_y A_{sv} \sin \alpha \quad (\text{usually } \alpha = 45^\circ \implies \sin 45^\circ = 0.707)" />
                </div>
                <p className="text-[11px] text-[#5a4030]">
                  For a series of bent-up bars at different distances along the beam:
                </p>
                <div className="p-2 bg-white rounded border text-center font-mono overflow-x-auto">
                  <BlockMath math="V_{us} = \frac{0.87 f_y A_{sv} d}{s_v} (\sin \alpha + \cos \alpha)" />
                </div>
                <div className="p-2 bg-amber-50 border border-amber-300 rounded text-amber-950 font-bold text-[10px]">
                  CRITICAL IS 456 Codal Limitation [Clause 40.4]: Bent-up bars cannot account for more than 50% of the total shear reinforcement required (<InlineMath math="V_{us,\text{bent}} \le 0.5 V_{us}" />). The remaining 50% or more MUST always be carried by vertical stirrups.
                </div>
              </div>

              {/* C. Inclined Stirrups */}
              <div className="p-3.5 bg-neutral-50 border rounded-xl space-y-2">
                <strong className="text-[#3a2a1a] uppercase text-xs block border-b pb-1">C. Inclined Stirrups</strong>
                <div className="p-2 bg-white rounded border text-center font-mono overflow-x-auto">
                  <BlockMath math="V_{us} = \frac{0.87 f_y A_{sv} d}{s_v} (\sin \alpha + \cos \alpha)" />
                </div>
              </div>

              {/* Vector Graphic: Stirrup & Bent-up Detailing (Figure 3.7) */}
              <div className="flex flex-col items-center gap-2 pt-2">
                <svg 
                  viewBox="0 0 740 250" 
                  className="w-full max-w-[700px] h-auto bg-[#FAF8F5] border border-dashed border-[#d8cebb] rounded-xl p-2"
                >
                  {/* Left Box: 2-Legged Vertical Stirrups */}
                  <rect x="50" y="30" width="280" height="180" rx="8" fill="#ffffff" stroke="#cdc0aa" strokeWidth="1.5" />
                  <text x="190" y="55" fontSize="12" fill="#3a2a1a" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Vertical Stirrup Detailing
                  </text>
                  
                  {/* Beam Section Outline */}
                  <rect x="130" y="70" width="120" height="120" fill="#f8fafc" stroke="#334155" strokeWidth="2" rx="4" />
                  {/* Closed Stirrup */}
                  <rect x="142" y="82" width="96" height="96" fill="none" stroke="#2563eb" strokeWidth="2.5" rx="3" />
                  {/* 135 deg Hooks */}
                  <path d="M 142,95 L 155,82" stroke="#2563eb" strokeWidth="2.5" />
                  <path d="M 155,82 L 165,92" stroke="#2563eb" strokeWidth="2.5" />
                  {/* Top Hanger Bars */}
                  <circle cx="150" cy="90" r="4.5" fill="#475569" />
                  <circle cx="230" cy="90" r="4.5" fill="#475569" />
                  {/* Bottom Main Tension Bars */}
                  <circle cx="150" cy="170" r="6" fill="#dc2626" />
                  <circle cx="190" cy="170" r="6" fill="#dc2626" />
                  <circle cx="230" cy="170" r="6" fill="#dc2626" />
                  <text x="190" y="200" fontSize="10" fill="#2563eb" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    2-Legged Stirrup (Asv = 2 × As)
                  </text>

                  {/* Right Box: Bent-up Bar Scheme */}
                  <rect x="370" y="30" width="320" height="180" rx="8" fill="#ffffff" stroke="#cdc0aa" strokeWidth="1.5" />
                  <text x="530" y="55" fontSize="12" fill="#3a2a1a" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Bent-up Bar Elevation
                  </text>

                  {/* Beam Outline */}
                  <rect x="390" y="80" width="280" height="90" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
                  {/* Main Bar Bent up at 45 deg */}
                  <path d="M 400,155 L 510,155 L 580,95 L 660,95" fill="none" stroke="#dc2626" strokeWidth="3" />
                  {/* Angle Arc */}
                  <path d="M 525,155 A 15 15 0 0 0 520,145" fill="none" stroke="#7a4820" strokeWidth="1.5" />
                  <text x="535" y="150" fontSize="10" fill="#7a4820" fontWeight="bold" fontFamily="sans-serif">α = 45°</text>
                  
                  {/* Potential 45 deg Shear Crack */}
                  <line x1="490" y1="160" x2="570" y2="85" stroke="#b45309" strokeWidth="2.5" strokeDasharray="4,3" />
                  <text x="600" y="140" fontSize="10" fill="#b45309" fontWeight="bold" fontFamily="sans-serif">
                    Crack Plane
                  </text>

                  {/* Note: 50% limit */}
                  <rect x="390" y="180" width="280" height="22" rx="4" fill="#fef3c7" />
                  <text x="530" y="195" fontSize="9.5" fill="#92400e" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    IS 456: Bent-up Bars ≤ 50% Vus &bull; Stirrups ≥ 50%
                  </text>
                </svg>
                <p className="text-xs text-[#7a5a30] italic font-medium text-center">
                  Fig 3.7: Detailing of 2-legged vertical stirrups and 45° bent-up bars resisting diagonal shear tension.
                </p>
              </div>
            </div>
          </div>

          {/* 6. Codal Requirements & Detailing Limits */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#3a2a1a] border-l-4 border-amber-700 pl-3 py-1 text-sm uppercase tracking-wide">
              6. Codal Detailing Provisions &amp; Spacing Limitations [Clause 26.5.1]
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {/* A. Minimum Shear Reinforcement */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2 shadow-sm">
                <span className="font-bold text-xs text-[#3a2a1a] block border-b pb-1">
                  A. Minimum Shear Reinforcement [Clause 26.5.1.6]
                </span>
                <p className="text-[11px] text-[#5a4030]">
                  Mandatory even when <InlineMath math="\tau_v \le \tau_c" /> to prevent brittle failure:
                </p>
                <div className="p-2 bg-neutral-50 rounded border text-center font-mono overflow-x-auto">
                  <BlockMath math="\frac{A_{sv}}{b \cdot s_v} \ge \frac{0.4}{0.87 f_y}" />
                  <BlockMath math="s_{v,\text{max}} = \frac{0.87 f_y A_{sv}}{0.4 b}" />
                </div>
              </div>

              {/* B. Maximum Spacing */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2 shadow-sm">
                <span className="font-bold text-xs text-[#3a2a1a] block border-b pb-1">
                  B. Maximum Spacing of Stirrups [Clause 26.5.1.5]
                </span>
                <p className="text-[11px] text-[#5a4030]">
                  The center-to-center spacing <InlineMath math="s_v" /> along the axis must not exceed the LEAST of:
                </p>
                <ul className="space-y-1 list-disc list-inside text-[11px] text-[#7a4820] font-semibold">
                  <li><InlineMath math="0.75 d" /> (for vertical stirrups)</li>
                  <li><InlineMath math="d" /> (for inclined stirrups at 45°)</li>
                  <li><InlineMath math="300\text{ mm}" /></li>
                  <li>Calculated strength spacing <InlineMath math="s_v" /></li>
                  <li>Minimum steel spacing <InlineMath math="s_{v,\text{max}}" /></li>
                </ul>
              </div>

              {/* C. Side Face Reinforcement */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl space-y-2 shadow-sm">
                <span className="font-bold text-xs text-[#3a2a1a] block border-b pb-1">
                  C. Side Face Reinforcement [Clause 26.5.1.3]
                </span>
                <p className="text-[11px] text-[#5a4030]">
                  When total beam depth <InlineMath math="D > 750\text{ mm}" /> (or <InlineMath math="D > 450\text{ mm}" /> with torsion):
                </p>
                <div className="p-2 bg-neutral-50 rounded border text-center font-mono overflow-x-auto">
                  <BlockMath math="A_{\text{side}} \ge 0.1\% \cdot b \cdot D" />
                </div>
                <p className="text-[10px] text-neutral-500">
                  Distributed equally on both vertical lateral faces; spacing shall not exceed <InlineMath math="\min(300\text{ mm}, b)" />.
                </p>
              </div>
            </div>
          </div>

          {/* 7. Step-by-Step Practical Shear Design Workflow */}
          <div className="p-5 bg-white border border-[#cdc0aa] rounded-2xl space-y-3.5 shadow-sm text-xs">
            <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide border-b pb-1.5 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              Summary: Step-by-Step Practical Shear Design Workflow
            </h5>
            
            <ol className="list-decimal list-inside space-y-2 text-[#5a4030] text-[11px]">
              <li>
                <strong>Determine Factored Shear:</strong> Compute ultimate factored shear force <InlineMath math="V_u = 1.5 \times V_{\text{service}}" /> at critical section located at distance <InlineMath math="d" /> from the support face.
              </li>
              <li>
                <strong>Calculate Nominal Shear Stress:</strong> Compute <InlineMath math="\tau_v = \frac{V_u}{b \cdot d}" />.
              </li>
              <li>
                <strong>Check Maximum Shear Stress (<InlineMath math="\tau_{c,\text{max}}" />):</strong> Verify that <InlineMath math="\tau_v \le \tau_{c,\text{max}}" /> from Table 20. If <InlineMath math="\tau_v > \tau_{c,\text{max}}" />, <strong>STOP &amp; REDESIGN</strong> the beam dimensions (<InlineMath math="b, d" />) or concrete grade.
              </li>
              <li>
                <strong>Determine Concrete Shear Capacity:</strong> Calculate tension steel ratio <InlineMath math="p_t = \frac{100 A_{st}}{b d}" /> and lookup <InlineMath math="\tau_c" /> from Table 19. Compute <InlineMath math="V_c = \tau_c \, b \, d" />.
              </li>
              <li>
                <strong>Compare <InlineMath math="\tau_v" /> with <InlineMath math="\tau_c" />:</strong>
                <ul className="list-disc list-inside pl-4 mt-1 space-y-1">
                  <li>
                    If <InlineMath math="\tau_v \le \tau_c" />: Provide nominal minimum shear stirrups with spacing <InlineMath math="s_v = \min\left(0.75d, \, 300\text{ mm}, \, \frac{0.87 f_y A_{sv}}{0.4 b}\right)" />.
                  </li>
                  <li>
                    If <InlineMath math="\tau_c < \tau_v \le \tau_{c,\text{max}}" />: Calculate net shear <InlineMath math="V_{us} = V_u - V_c" />. Design stirrup spacing <InlineMath math="s_v = \frac{0.87 f_y A_{sv} d}{V_{us}}" /> and ensure <InlineMath math="s_v \le \min(0.75d, \, 300\text{ mm}, \, s_{v,\text{max}})" />.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Check Deep Beam Side Face Steel:</strong> If overall depth <InlineMath math="D > 750\text{ mm}" />, provide <InlineMath math="0.1\%" /> web area as side face reinforcement with spacing <InlineMath math="\le 300\text{ mm}" />.
              </li>
            </ol>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* SUBTOPIC: LIMIT STATE OF COLLAPSE : TORSION */}
        <div className="space-y-8 text-sm leading-relaxed text-[#5a4030]">
          {/* Subtopic Header */}
          <div className="bg-[#fcf8f2] p-5 rounded-2xl border border-[#cdc0aa] shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-100 text-amber-900 border border-amber-300">
                IS 456:2000 Clause 41 &amp; Clause 26.5.1.7
              </span>
              <span className="text-xs text-[#8a6a50]">Twisting Moment, Combined Stresses &amp; Detailing</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#3a2a1a] text-[#d4af37]">
                <RotateCw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#3a2a1a] tracking-tight">
                  LIMIT STATE OF COLLAPSE : TORSION
                </h3>
                <p className="text-xs text-[#6e5843]">
                  Fundamental mechanics, equivalent shear and bending formulations, transverse closed stirrup design, and mandatory codal detailing.
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 1: Fundamental Concepts of Torsion */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">1</span>
              Fundamental Concepts of Torsion
            </h4>

            {/* 1. Types of Torsion */}
            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  1. Types of Torsion (IS 456:2000, Clause 41.1)
                </span>
                <span className="text-[10px] text-[#8a6a50] bg-[#efe5d5] px-2 py-0.5 rounded font-mono">
                  Primary vs. Secondary Torsion
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Primary Torsion */}
                <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200/80 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                    <strong className="text-xs text-amber-950 font-bold uppercase tracking-wider">
                      1. Primary Torsion (Equilibrium)
                    </strong>
                  </div>
                  <ul className="text-xs text-amber-900/90 space-y-1.5 list-disc list-inside">
                    <li>
                      <strong>Statical Equilibrium:</strong> Torsional moment is strictly required to maintain static equilibrium of the structure.
                    </li>
                    <li>
                      <strong>Deterministic Magnitude:</strong> Directly calculated from basic statics (<InlineMath math="M_t = P \cdot e" />, where <InlineMath math="P" /> is load and <InlineMath math="e" /> is eccentricity).
                    </li>
                    <li>
                      <strong>No Moment Redistribution:</strong> Torsion <em>cannot</em> be relieved or reduced by load redistribution.
                    </li>
                    <li>
                      <strong>Failure Mode:</strong> Inadequate reinforcement leads to sudden, catastrophic structural collapse.
                    </li>
                    <li>
                      <strong>Typical Examples:</strong> Cantilever canopy or balcony slab supported by an edge beam; curved beams in plan; beams supporting eccentric crane brackets or projecting facades.
                    </li>
                  </ul>
                </div>

                {/* Secondary Torsion */}
                <div className="p-3.5 bg-sky-50/60 rounded-xl border border-sky-200/80 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span>
                    <strong className="text-xs text-sky-950 font-bold uppercase tracking-wider">
                      2. Secondary Torsion (Compatibility)
                    </strong>
                  </div>
                  <ul className="text-xs text-sky-900/90 space-y-1.5 list-disc list-inside">
                    <li>
                      <strong>Joint Compatibility:</strong> Torsional moment arises solely from compatibility of angular rotations and twists at monolithic structural joints.
                    </li>
                    <li>
                      <strong>Indeterminate Behavior:</strong> Highly dependent on relative torsional-to-flexural stiffness of adjoining members.
                    </li>
                    <li>
                      <strong>Stiffness Degradation &amp; Redistribution:</strong> Cracking drastically decreases torsional stiffness (<InlineMath math="GJ" /> drops by 80–90%), allowing internal moments to shed safely into slab flexure.
                    </li>
                    <li>
                      <strong>Codal Relief:</strong> IS 456 permits neglecting torsional calculations if minimum nominal shear reinforcement is provided and detailing ensures ductile twist.
                    </li>
                    <li>
                      <strong>Typical Examples:</strong> Spandrel beams monolithically cast with continuous two-way interior floor slabs; grid floor beams.
                    </li>
                  </ul>
                </div>
              </div>

              {/* FIGURE 1: SVG Diagram of Types of Torsion */}
              <div className="p-4 bg-white rounded-xl border border-[#d8cebb] shadow-inner space-y-2">
                <div className="flex items-center justify-between text-xs text-[#5a4030] font-semibold border-b border-neutral-200 pb-1">
                  <span>Figure 1: Equilibrium (Primary) vs. Compatibility (Secondary) Torsion</span>
                  <span className="text-[10px] text-neutral-400">IS 456:2000 Clause 41.1</span>
                </div>
                <div className="w-full flex justify-center py-2 overflow-x-auto">
                  <svg viewBox="0 0 760 220" className="w-full max-w-2xl h-auto font-sans" style={{ minWidth: '560px' }}>
                    <defs>
                      <marker id="arrowAmber" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#d97706" />
                      </marker>
                      <marker id="arrowSky" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
                      </marker>
                      <marker id="torqueLoop" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b45309" />
                      </marker>
                    </defs>

                    {/* Left: Primary Torsion (Cantilever Canopy) */}
                    <g transform="translate(15, 10)">
                      <rect x="0" y="0" width="345" height="195" rx="8" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.2" />
                      <text x="172" y="22" textAnchor="middle" className="text-[12px] font-bold fill-amber-950">
                        Primary (Equilibrium) Torsion
                      </text>
                      <text x="172" y="38" textAnchor="middle" className="text-[10px] fill-amber-700">
                        Cantilever Canopy on Supporting Edge Beam
                      </text>

                      {/* Edge Beam */}
                      <rect x="40" y="80" width="65" height="85" fill="#d4c5b3" stroke="#8c6b4f" strokeWidth="2" rx="3" />
                      <text x="72" y="128" textAnchor="middle" className="text-[10px] font-bold fill-[#3a2a1a]">Beam (b×D)</text>

                      {/* Cantilever Slab */}
                      <path d="M 105 80 L 270 80 L 270 102 L 105 102 Z" fill="#e8ded1" stroke="#8c6b4f" strokeWidth="1.8" />
                      <text x="187" y="96" textAnchor="middle" className="text-[10px] font-medium fill-[#3a2a1a]">Cantilever Slab</text>

                      {/* Gravity Load P */}
                      <line x1="240" y1="46" x2="240" y2="76" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#arrowAmber)" />
                      <text x="240" y="40" textAnchor="middle" className="text-[11px] font-bold fill-amber-700">Load P</text>

                      {/* Eccentricity e */}
                      <line x1="72" y1="70" x2="240" y2="70" stroke="#b45309" strokeWidth="1" strokeDasharray="3,3" />
                      <line x1="72" y1="65" x2="72" y2="75" stroke="#b45309" strokeWidth="1" />
                      <line x1="240" y1="65" x2="240" y2="75" stroke="#b45309" strokeWidth="1" />
                      <text x="156" y="66" textAnchor="middle" className="text-[10px] font-bold fill-amber-800">Eccentricity (e)</text>

                      {/* Twisting Moment Arrow */}
                      <path d="M 72 165 C 32 165 30 75 70 75" fill="none" stroke="#b45309" strokeWidth="2.5" markerEnd="url(#torqueLoop)" />
                      <text x="24" y="125" textAnchor="middle" className="text-[11px] font-bold fill-amber-900">Tu = P · e</text>
                      <text x="172" y="185" textAnchor="middle" className="text-[9.5px] font-semibold fill-amber-900 bg-amber-100">
                        ⚠ Unbalanced: Full torsional reinforcement mandatory
                      </text>
                    </g>

                    {/* Right: Secondary Torsion (Monolithic Slab Grid) */}
                    <g transform="translate(390, 10)">
                      <rect x="0" y="0" width="355" height="195" rx="8" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.2" />
                      <text x="177" y="22" textAnchor="middle" className="text-[12px] font-bold fill-sky-950">
                        Secondary (Compatibility) Torsion
                      </text>
                      <text x="177" y="38" textAnchor="middle" className="text-[10px] fill-sky-700">
                        Monolithic Slab-Beam Frame Joint
                      </text>

                      {/* Spandrel Edge Beam */}
                      <rect x="35" y="80" width="60" height="85" fill="#d4c5b3" stroke="#8c6b4f" strokeWidth="2" rx="3" />
                      <text x="65" y="128" textAnchor="middle" className="text-[10px] font-bold fill-[#3a2a1a]">Spandrel</text>

                      {/* Continuous Monolithic Slab */}
                      <path d="M 95 80 L 290 80 L 290 102 L 95 102 Z" fill="#e8ded1" stroke="#8c6b4f" strokeWidth="1.8" />
                      <text x="190" y="96" textAnchor="middle" className="text-[10px] font-medium fill-[#3a2a1a]">Two-Way Slab (Continuous)</text>

                      {/* Rotation / Curvature compatibility */}
                      <path d="M 120 102 Q 190 120 260 102" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3,3" />
                      <path d="M 65 72 C 45 72 45 105 60 105" fill="none" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrowSky)" />
                      <text x="50" y="65" textAnchor="middle" className="text-[9px] font-bold fill-sky-800">θ (joint twist)</text>

                      {/* Redistribution note */}
                      <rect x="110" y="130" width="220" height="46" rx="6" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1" />
                      <text x="220" y="146" textAnchor="middle" className="text-[9.5px] font-bold fill-sky-950">
                        After cracking: GJ drops drastically
                      </text>
                      <text x="220" y="162" textAnchor="middle" className="text-[8.5px] fill-sky-800">
                        Torsion sheds into slab flexure. T_u reduced.
                      </text>

                      <text x="177" y="186" textAnchor="middle" className="text-[9px] font-semibold fill-sky-900">
                        ✓ Design for nominal/minimum stirrups per Cl 41.1
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* 2. Torsional Cracks & Mechanics of Torsion */}
            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-4">
              <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                2. Torsional Cracks &amp; Pure Torsion Mechanics
              </span>

              <div className="space-y-2 text-xs">
                <p>
                  <strong>Torsional Shear Stress Distribution:</strong> In a rectangular homogeneous cross-section subjected to torque, shear stress is <strong>zero at the center</strong> and at the <strong>corners</strong>, and reaches its maximum value <InlineMath math="\tau_{\text{max}}" /> at the <strong>midpoints of the longer faces</strong> (<InlineMath math="d/2" />).
                </p>
                <p>
                  <strong>Diagonal Tension &amp; Spiral Cracks:</strong> The twisting action creates pure shear on outer surface elements, which is mechanically equivalent to equal principal tension and principal compression stresses inclined at <InlineMath math="45^\circ" /> to the longitudinal axis. Because concrete tensile strength is low (<InlineMath math="f_{cr} = 0.7\sqrt{f_{ck}}" />), when tensile stresses exceed <InlineMath math="f_{cr}" />, continuous <strong>spiral-shaped cracks</strong> develop at roughly <InlineMath math="45^\circ" /> around all four faces of the beam.
                </p>
              </div>

              {/* Pure Torsion Mechanics Formula */}
              <div className="p-3.5 bg-amber-50/50 rounded-xl border border-amber-200/60">
                <div className="font-bold text-xs text-[#3a2a1a] mb-1">
                  Pure Torsion Formula (Elastic Saint-Venant Theory):
                </div>
                <div className="py-2 text-center text-sm font-serif">
                  <BlockMath math="\frac{T}{J} = \frac{\tau}{R} = \frac{G \cdot \theta}{L}" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-amber-200/50 text-[11px] text-[#5a4030]">
                  <div><InlineMath math="T" />: Torsional moment (<InlineMath math="T_u" />)</div>
                  <div><InlineMath math="J" />: Polar moment of inertia</div>
                  <div><InlineMath math="\tau" />: Torsional shear stress</div>
                  <div><InlineMath math="R" />: Outer fiber radius/distance</div>
                  <div><InlineMath math="G" />: Modulus of rigidity</div>
                  <div><InlineMath math="\theta" />: Angle of twist in length <InlineMath math="L" /></div>
                </div>
              </div>

              {/* Space Truss Analogy */}
              <div className="p-3.5 bg-[#efe5d5]/60 rounded-xl border border-[#d8cebb] text-xs text-[#4a3525] space-y-1.5">
                <strong className="text-[#3a2a1a] uppercase text-[11px] tracking-wide block">
                  Thin-Walled Tube &amp; 3D Space Truss Analogy:
                </strong>
                <p>
                  After cracking, the solid concrete core contributes negligible torsional resistance. The member behaves as a <strong>thin-walled hollow tube</strong>:
                </p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li><strong>Concrete Compression Struts:</strong> Concrete between spiral cracks acts as diagonal compression struts inclined at <InlineMath math="\theta \approx 45^\circ" />.</li>
                  <li><strong>Tension Chords:</strong> Longitudinal corner rebars and transverse closed stirrups act as longitudinal and circumferential tension ties of a 3D space truss.</li>
                </ul>
              </div>

              {/* FIGURE 2: SVG 3D Isometric View of Beam under Torsion */}
              <div className="p-4 bg-white rounded-xl border border-[#d8cebb] shadow-inner space-y-2">
                <div className="flex items-center justify-between text-xs text-[#5a4030] font-semibold border-b border-neutral-200 pb-1">
                  <span>Figure 2: 3D Mechanics of Torsional Shear, Twisting Couple &amp; 45° Spiral Cracks</span>
                  <span className="text-[10px] text-neutral-400">IS 456:2000 Clause 41</span>
                </div>
                <div className="w-full flex justify-center py-2 overflow-x-auto">
                  <svg viewBox="0 0 720 250" className="w-full max-w-2xl h-auto font-sans" style={{ minWidth: '540px' }}>
                    <defs>
                      <marker id="torqueHead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b45309" />
                      </marker>
                      <marker id="shearHead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706" />
                      </marker>
                    </defs>

                    {/* 3D Beam Isometric Rendering */}
                    {/* Front Face: x=140, y=70 to 200, width=80 */}
                    {/* Top Face: skewed up-right */}
                    {/* Right Face: extending to x=560 */}

                    {/* Back / Hidden baseline */}
                    <line x1="220" y1="40" x2="620" y2="40" stroke="#d5c8b5" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="220" y1="40" x2="220" y2="170" stroke="#d5c8b5" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="220" y1="170" x2="620" y2="170" stroke="#d5c8b5" strokeWidth="1" strokeDasharray="4,4" />

                    {/* Top Face */}
                    <polygon points="120,80 200,40 600,40 520,80" fill="#e8ded1" stroke="#8c6b4f" strokeWidth="1.8" />

                    {/* Front Left End Face */}
                    <polygon points="120,80 120,210 200,170 200,40" fill="#dfd2c0" stroke="#8c6b4f" strokeWidth="2" />

                    {/* Long Side Face */}
                    <polygon points="120,210 520,210 600,170 200,170" fill="#ece3d6" stroke="#8c6b4f" strokeWidth="1.8" />

                    {/* End Face Reinforcement Outline & Center Axes */}
                    <line x1="160" y1="40" x2="160" y2="210" stroke="#8c6b4f" strokeWidth="0.8" strokeDasharray="3,3" />
                    <line x1="120" y1="125" x2="200" y2="125" stroke="#8c6b4f" strokeWidth="0.8" strokeDasharray="3,3" />

                    {/* Circulatory Shear Stress on Front Face */}
                    <path d="M 160 85 L 185 85 L 185 160 L 135 160 L 135 95" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="2,2" />
                    <line x1="185" y1="100" x2="185" y2="135" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#shearHead)" />
                    <line x1="135" y1="140" x2="135" y2="105" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#shearHead)" />
                    <line x1="145" y1="85" x2="175" y2="85" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#shearHead)" />
                    <line x1="175" y1="160" x2="145" y2="160" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#shearHead)" />
                    <text x="160" y="128" textAnchor="middle" className="text-[10px] font-bold fill-amber-900">
                      Circulatory Shear Flow (q = τ·t)
                    </text>

                    {/* Twisting Torque Tu Curved Double-Headed Arrow */}
                    <path d="M 120 180 C 80 180 80 70 145 65" fill="none" stroke="#b45309" strokeWidth="3" markerEnd="url(#torqueHead)" />
                    <text x="65" y="125" textAnchor="middle" className="text-[13px] font-extrabold fill-amber-950">Tu (Torque)</text>

                    {/* Spiral 45 degree Cracks along the beam */}
                    {/* Crack 1: Top face to side face */}
                    <line x1="260" y1="40" x2="220" y2="80" stroke="#dc2626" strokeWidth="2.2" />
                    <line x1="220" y1="80" x2="310" y2="210" stroke="#dc2626" strokeWidth="2.2" />

                    {/* Crack 2 */}
                    <line x1="360" y1="40" x2="320" y2="80" stroke="#dc2626" strokeWidth="2.2" />
                    <line x1="320" y1="80" x2="410" y2="210" stroke="#dc2626" strokeWidth="2.2" />

                    {/* Crack 3 */}
                    <line x1="460" y1="40" x2="420" y2="80" stroke="#dc2626" strokeWidth="2.2" />
                    <line x1="420" y1="80" x2="510" y2="210" stroke="#dc2626" strokeWidth="2.2" />

                    {/* Crack Labels */}
                    <text x="365" y="135" textAnchor="middle" className="text-[10.5px] font-bold fill-red-700 bg-white" transform="rotate(-35, 365, 135)">
                      45° Helical Spiral Crack
                    </text>
                    <line x1="430" y1="160" x2="475" y2="185" stroke="#dc2626" strokeWidth="1" />
                    <text x="545" y="195" textAnchor="middle" className="text-[9.5px] font-medium fill-red-800">
                      Diagonal Tension Cracking across all 4 faces
                    </text>

                    {/* Concrete diagonal compression strut arrow */}
                    <line x1="250" y1="160" x2="295" y2="125" stroke="#16a34a" strokeWidth="2" strokeDasharray="3,2" markerEnd="url(#shearHead)" />
                    <text x="240" y="180" textAnchor="middle" className="text-[9.5px] font-bold fill-green-800">
                      Inclined Concrete Strut
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: Critical Section and Combined Shear & Torsion */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">2</span>
              Critical Section &amp; Equivalent Shear (IS 456, Clause 41.2 &amp; 41.3)
            </h4>

            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Critical Section */}
                <div className="p-3 bg-white rounded-lg border border-[#d8cebb] space-y-1.5">
                  <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide">
                    Critical Section Location (Clause 41.2)
                  </span>
                  <p className="text-xs text-[#5a4030]">
                    Sections located at a distance less than effective depth <InlineMath math="d" /> from the face of the support may be designed for the same shear force and torsional moment as calculated at distance <strong><InlineMath math="d" /></strong> from the support face.
                  </p>
                </div>

                {/* Equivalent Shear Force Ve */}
                <div className="p-3 bg-white rounded-lg border border-[#d8cebb] space-y-1.5">
                  <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide">
                    Equivalent Shear Force (<InlineMath math="V_e" />) (Clause 41.3.1)
                  </span>
                  <div className="text-sm font-serif text-center py-1">
                    <BlockMath math="V_e = V_u + 1.6 \frac{T_u}{b}" />
                  </div>
                  <p className="text-[11px] text-[#6e5843]">
                    The factor <InlineMath math="1.6 \frac{T_u}{b}" /> transforms the torsional twisting couple into an equivalent lateral shear force resisted by the web.
                  </p>
                </div>
              </div>

              {/* Equivalent Nominal Shear Stress */}
              <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-200/80 space-y-3">
                <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide block">
                  Equivalent Nominal Shear Stress (<InlineMath math="\tau_{ve}" />) (Clause 41.3.1)
                </span>
                <div className="text-center py-1">
                  <BlockMath math="\tau_{ve} = \frac{V_e}{b \cdot d} = \frac{V_u + 1.6 \frac{T_u}{b}}{b \cdot d}" />
                </div>
                <div className="text-xs text-[#5a4030] grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-amber-200/60">
                  <div><strong><InlineMath math="V_u" />:</strong> Factored shear force (<InlineMath math="\text{N}" />)</div>
                  <div><strong><InlineMath math="T_u" />:</strong> Factored torsional moment (<InlineMath math="\text{N}\cdot\text{mm}" />)</div>
                  <div><strong><InlineMath math="b, d" />:</strong> Breadth and effective depth (<InlineMath math="\text{mm}" />)</div>
                </div>
              </div>

              {/* Stress Comparison Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Max Shear Stress Limit */}
                <div className="p-3.5 bg-red-50/50 rounded-xl border border-red-200 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 text-red-950 font-bold">
                    <ShieldAlert className="w-4 h-4 text-red-600" />
                    <span>Check Against Maximum Limit (<InlineMath math="\tau_{c,\text{max}}" />)</span>
                  </div>
                  <p className="text-red-900/90 leading-relaxed">
                    Under no circumstances shall <InlineMath math="\tau_{ve}" /> exceed the maximum shear stress <InlineMath math="\tau_{c,\text{max}}" /> specified in <strong>Table 20 of IS 456:2000</strong>:
                  </p>
                  <div className="py-1 text-center font-bold text-red-800">
                    <InlineMath math="\tau_{ve} \le \tau_{c,\text{max}}" />
                  </div>
                  <p className="text-[11px] text-red-800 font-medium">
                    ⚠ If <InlineMath math="\tau_{ve} > \tau_{c,\text{max}}" />, the section fails by brittle diagonal crushing of the concrete compression struts. <strong>Section dimensions (<InlineMath math="b, D" />) must be increased or concrete grade upgraded.</strong>
                  </p>
                </div>

                {/* Concrete Shear Strength Check */}
                <div className="p-3.5 bg-green-50/50 rounded-xl border border-green-200 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 text-green-950 font-bold">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span>Comparison with Permissible <InlineMath math="\tau_c" /> (Table 19)</span>
                  </div>
                  <ul className="text-green-900/90 space-y-1.5 list-disc list-inside">
                    <li>
                      <strong>If <InlineMath math="\tau_{ve} \le \tau_c" />:</strong> Torsional shear stresses are low. Provide nominal closed stirrups satisfying minimum shear criteria per Clause 26.5.1.7.
                    </li>
                    <li>
                      <strong>If <InlineMath math="\tau_c < \tau_{ve} \le \tau_{c,\text{max}}" />:</strong> Both longitudinal and transverse closed reinforcement must be engineered to resist combined flexure, shear, and torsion.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Longitudinal Reinforcement for Combined Bending & Torsion */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">3</span>
              Longitudinal Reinforcement for Bending &amp; Torsion (Clause 41.4.2)
            </h4>

            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-4">
              <p className="text-xs text-[#5a4030]">
                Torsion induces longitudinal warping strains that superimpose upon the normal bending strains. IS 456 converts the torsional moment <InlineMath math="T_u" /> into an <strong>equivalent bending moment <InlineMath math="M_t" /></strong>.
              </p>

              {/* Mt Formula */}
              <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-2">
                <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide block">
                  Equivalent Bending Moment due to Torsion (<InlineMath math="M_t" />)
                </span>
                <div className="text-center py-1">
                  <BlockMath math="M_t = T_u \left(\frac{1 + \frac{D}{b}}{1.7}\right)" />
                </div>
                <div className="text-[11px] text-[#6e5843] flex flex-wrap gap-4 justify-center">
                  <span><InlineMath math="T_u" />: Factored torsional moment</span>
                  <span><InlineMath math="D" />: Overall depth of beam</span>
                  <span><InlineMath math="b" />: Breadth of beam</span>
                </div>
              </div>

              {/* Me1 and Me2 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Me1: Tension Reinforcement */}
                <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200 space-y-2">
                  <span className="text-xs font-bold text-amber-950 uppercase tracking-wide block">
                    1. Flexural Tension Face (<InlineMath math="M_{e1}" />)
                  </span>
                  <div className="py-1 text-center font-serif text-sm">
                    <BlockMath math="M_{e1} = M_u + M_t" />
                  </div>
                  <p className="text-xs text-amber-900/90 leading-relaxed">
                    Longitudinal steel <InlineMath math="A_{st}" /> at the flexural tension face (bottom steel for sagging moment) is designed to resist <InlineMath math="M_{e1}" /> using standard limit state flexural equations:
                  </p>
                  <div className="py-1 text-center text-xs">
                    <InlineMath math="M_{e1} = 0.87 f_y A_{st} d \left(1 - \frac{A_{st} f_y}{b d f_{ck}}\right)" />
                  </div>
                </div>

                {/* Me2: Top Face / Moment Reversal */}
                <div className="p-3.5 bg-sky-50/60 rounded-xl border border-sky-200 space-y-2">
                  <span className="text-xs font-bold text-sky-950 uppercase tracking-wide block">
                    2. Flexural Compression Face (<InlineMath math="M_{e2}" />)
                  </span>
                  <div className="py-1 text-center font-serif text-sm">
                    <BlockMath math="M_{e2} = M_t - M_u \quad (\text{if } M_t > M_u)" />
                  </div>
                  <ul className="text-xs text-sky-900/90 space-y-1.5 list-disc list-inside">
                    <li>
                      <strong>Case A: When <InlineMath math="M_t > M_u" /> (Moment Reversal):</strong> Torsional tension overwhelms flexural compression. Steel <InlineMath math="A_{sc}" /> must be provided on the top face designed for tension under moment <InlineMath math="M_{e2}" />.
                    </li>
                    <li>
                      <strong>Case B: When <InlineMath math="M_t \le M_u" />:</strong> No moment reversal. No steel is calculated for <InlineMath math="M_{e2}" />, but at least <strong>2 corner hanger bars (<InlineMath math="\phi \ge 12\text{ mm}" />)</strong> must be placed at the top corners.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: Transverse Reinforcement (Stirrups) for Torsion */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">4</span>
              Transverse Reinforcement Design (Stirrups) (Clause 41.4.3)
            </h4>

            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-4">
              <div className="space-y-2 text-xs text-[#5a4030]">
                <p>
                  Transverse reinforcement must be provided in the form of <strong>closed stirrups</strong> enclosing the corner longitudinal bars, oriented perpendicular to the beam axis.
                </p>
              </div>

              {/* Area of Stirrup Steel Formula */}
              <div className="p-4 bg-white rounded-xl border border-[#d8cebb] space-y-3">
                <span className="text-xs font-bold text-[#3a2a1a] uppercase tracking-wide block">
                  Governing Stirrup Steel Equation (IS 456, Clause 41.4.3)
                </span>
                <div className="text-center py-1">
                  <BlockMath math="A_{sv} = \frac{T_u \cdot s_v}{b_1 \cdot d_1 \cdot (0.87 f_y)} + \frac{(V_u - V_c) \cdot s_v}{2.5 \cdot d_1 \cdot (0.87 f_y)}" />
                </div>
                <p className="text-xs text-[#5a4030]">
                  Rearranging to compute the required center-to-center spacing <InlineMath math="s_v" /> for selected stirrup bar diameter:
                </p>
                <div className="text-center py-1">
                  <BlockMath math="s_v = \frac{A_{sv} \cdot (0.87 f_y)}{\dfrac{T_u}{b_1 \cdot d_1} + \dfrac{V_u - V_c}{2.5 \cdot d_1}}" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-neutral-200 text-xs text-[#5a4030]">
                  <ul className="space-y-1 list-disc list-inside">
                    <li><InlineMath math="A_{sv}" />: Cross-sectional area of the two legs of the closed stirrup (<InlineMath math="\text{mm}^2" />)</li>
                    <li><InlineMath math="s_v" />: Longitudinal spacing of stirrups (<InlineMath math="\text{mm}" />)</li>
                    <li><InlineMath math="T_u" />: Factored torsional moment (<InlineMath math="\text{N}\cdot\text{mm}" />)</li>
                    <li><InlineMath math="V_u" />: Factored shear force (<InlineMath math="\text{N}" />)</li>
                  </ul>
                  <ul className="space-y-1 list-disc list-inside">
                    <li><InlineMath math="b_1" />: Center-to-center distance between corner bars along width</li>
                    <li><InlineMath math="d_1" />: Center-to-center distance between corner bars along depth</li>
                    <li><InlineMath math="V_c = \tau_c \cdot b \cdot d" />: Shear capacity of concrete</li>
                    <li><InlineMath math="f_y" />: Stirrup yield strength (<InlineMath math="\le 415\text{ N/mm}^2" /> as per code)</li>
                  </ul>
                </div>
              </div>

              {/* Minimum Transverse Steel Check */}
              <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200 text-xs space-y-1.5">
                <span className="font-bold text-amber-950 uppercase tracking-wide text-[11px] block">
                  Minimum Transverse Reinforcement Condition (Clause 41.4.3 &amp; Clause 26.5.1.7)
                </span>
                <p className="text-amber-900">
                  The transverse reinforcement provided must not be less than:
                </p>
                <div className="py-1 text-center font-mono">
                  <BlockMath math="\frac{A_{sv}}{b \cdot s_v} \ge \frac{\tau_{ve} - \tau_c}{0.87 f_y} \quad \text{and} \quad \frac{A_{sv}}{b \cdot s_v} \ge \frac{0.4}{0.87 f_y}" />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 5: Codal Detailing Rules for Torsion */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">5</span>
              Codal Detailing Rules (Clause 26.5.1.7 &amp; Clause 26.5.1.3)
            </h4>

            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Rule 1: Closed Stirrups & Hooks */}
                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 text-xs text-[#5a4030]">
                  <strong className="text-[#3a2a1a] uppercase text-[11px] tracking-wide block">
                    1. Closed Stirrups &amp; 135° Seismic Hooks
                  </strong>
                  <p>
                    Stirrups must be <strong>closed rings or hoops</strong> completely encircling the longitudinal corner bars.
                  </p>
                  <p className="text-amber-900 font-medium">
                    Anchor hooks must be bent at <strong><InlineMath math="135^\circ" /></strong> with at least <strong><InlineMath math="10\phi" /></strong> straight extension into the core. Open U-stirrups are strictly prohibited as they pop open under outward torsional thrust.
                  </p>
                </div>

                {/* Rule 2: Corner Longitudinal Bars */}
                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 text-xs text-[#5a4030]">
                  <strong className="text-[#3a2a1a] uppercase text-[11px] tracking-wide block">
                    2. Four Corner Longitudinal Bars (<InlineMath math="\phi \ge 12\text{ mm}" />)
                  </strong>
                  <p>
                    At least one longitudinal rebar must be placed at <strong>each of the four internal corners</strong> of the closed stirrups.
                  </p>
                  <p className="text-[#8a4b1d] font-medium">
                    The diameter of each corner bar shall <strong>not be less than 12 mm</strong> (<InlineMath math="\phi_{\text{corner}} \ge 12\text{ mm}" />) to withstand compression strut thrust without buckling.
                  </p>
                </div>

                {/* Rule 3: Stirrup Spacing Limits */}
                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 text-xs text-[#5a4030]">
                  <strong className="text-[#3a2a1a] uppercase text-[11px] tracking-wide block">
                    3. Maximum Stirrup Spacing (<InlineMath math="s_v" />) (Clause 26.5.1.7)
                  </strong>
                  <p>The spacing of closed stirrups shall not exceed the smallest of:</p>
                  <div className="py-1 text-center font-serif">
                    <BlockMath math="s_v \le \min\left(x_1, \, \frac{x_1 + y_1}{4}, \, 300\text{ mm}\right)" />
                  </div>
                  <p className="text-[11px] text-[#6e5843]">
                    where <InlineMath math="x_1 = b_1" /> (short stirrup dimension) and <InlineMath math="y_1 = d_1" /> (long stirrup dimension). Spacing must also satisfy shear limit <InlineMath math="s_v \le 0.75d" />.
                  </p>
                </div>

                {/* Rule 4: Side Face Reinforcement */}
                <div className="p-3.5 bg-white rounded-xl border border-[#d8cebb] space-y-1.5 text-xs text-[#5a4030]">
                  <strong className="text-[#3a2a1a] uppercase text-[11px] tracking-wide block">
                    4. Side Face (Skin) Reinforcement (Clause 26.5.1.7 &amp; 26.5.1.3)
                  </strong>
                  <p>
                    Required when overall depth <strong><InlineMath math="D > 450\text{ mm}" /></strong> in members subjected to torsion (contrasting with <InlineMath math="750\text{ mm}" /> for pure bending).
                  </p>
                  <ul className="text-[11px] space-y-1 list-disc list-inside text-[#6e5843]">
                    <li>Total Area: <InlineMath math="0.1\%" /> of gross web area (<InlineMath math="0.001 \cdot b \cdot D" />)</li>
                    <li>Distributed equally on both vertical faces (<InlineMath math="0.05\%" /> each side)</li>
                    <li>Spacing along vertical face <InlineMath math="\le \min(300\text{ mm}, \, b)" /></li>
                  </ul>
                </div>
              </div>

              {/* FIGURE 3: High Precision Beam Cross-Section Detailing SVG */}
              <div className="p-4 bg-white rounded-xl border border-[#d8cebb] shadow-inner space-y-2">
                <div className="flex items-center justify-between text-xs text-[#5a4030] font-semibold border-b border-neutral-200 pb-1">
                  <span>Figure 3: Detailing of Beam Cross-Section for Combined Torsion, Flexure &amp; Shear</span>
                  <span className="text-[10px] text-neutral-400">IS 456:2000 Clause 26.5.1.7 &amp; 41</span>
                </div>
                <div className="w-full flex justify-center py-2 overflow-x-auto">
                  <svg viewBox="0 0 760 380" className="w-full max-w-2xl h-auto font-sans" style={{ minWidth: '580px' }}>
                    <defs>
                      <marker id="dimArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#5a4030" />
                      </marker>
                      <pattern id="hatchConcrete" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <line x1="0" y1="0" x2="0" y2="12" stroke="#d5c8b5" strokeWidth="1" />
                      </pattern>
                    </defs>

                    {/* Beam Outer Boundary: width b = 240, overall depth D = 320 */}
                    {/* Beam placed at x=200, y=30 */}
                    <g transform="translate(180, 20)">
                      {/* Concrete Hatch Background */}
                      <rect x="0" y="0" width="240" height="320" fill="#f4ede2" stroke="#8c6b4f" strokeWidth="2.5" rx="4" />

                      {/* Closed Stirrup: Clear cover = 25mm => x=25, y=25, w=190, h=270 */}
                      <rect x="25" y="25" width="190" height="270" fill="none" stroke="#b45309" strokeWidth="3" rx="8" />

                      {/* 135-degree Hook Detail at top-left corner */}
                      <path d="M 25 55 L 25 33 Q 25 25 33 25 L 60 25" fill="none" stroke="#b45309" strokeWidth="3" />
                      <line x1="25" y1="33" x2="52" y2="60" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
                      <text x="58" y="72" className="text-[9px] font-bold fill-amber-900">135° Hook (10φ ext)</text>

                      {/* Four Corner Longitudinal Bars (phi >= 12mm): radius = 7 */}
                      {/* Top-Left Corner */}
                      <circle cx="42" cy="42" r="7.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
                      {/* Top-Right Corner */}
                      <circle cx="198" cy="42" r="7.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
                      {/* Bottom-Left Corner */}
                      <circle cx="42" cy="278" r="7.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
                      {/* Bottom-Right Corner */}
                      <circle cx="198" cy="278" r="7.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />

                      {/* Additional Top Steel Asc for Me2 (e.g. 1 intermediate bar) */}
                      <circle cx="120" cy="42" r="6.5" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1.2" />

                      {/* Bottom Tension Bars Ast for Me1 (e.g. 2 intermediate bars) */}
                      <circle cx="94" cy="278" r="7.5" fill="#16a34a" stroke="#15803d" strokeWidth="1.5" />
                      <circle cx="146" cy="278" r="7.5" fill="#16a34a" stroke="#15803d" strokeWidth="1.5" />

                      {/* Side Face (Skin) Reinforcement: when D > 450mm */}
                      {/* Left face side bars */}
                      <circle cx="42" cy="120" r="5" fill="#9333ea" stroke="#7e22ce" strokeWidth="1.2" />
                      <circle cx="42" cy="200" r="5" fill="#9333ea" stroke="#7e22ce" strokeWidth="1.2" />
                      {/* Right face side bars */}
                      <circle cx="198" cy="120" r="5" fill="#9333ea" stroke="#7e22ce" strokeWidth="1.2" />
                      <circle cx="198" cy="200" r="5" fill="#9333ea" stroke="#7e22ce" strokeWidth="1.2" />

                      {/* Centerline distance b1 between corner bars: 198 - 42 = 156 */}
                      <line x1="42" y1="42" x2="42" y2="10" stroke="#b45309" strokeWidth="0.8" strokeDasharray="2,2" />
                      <line x1="198" y1="42" x2="198" y2="10" stroke="#b45309" strokeWidth="0.8" strokeDasharray="2,2" />
                      <line x1="42" y1="14" x2="198" y2="14" stroke="#b45309" strokeWidth="1.2" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                      <text x="120" y="10" textAnchor="middle" className="text-[11px] font-bold fill-amber-900">b1 (corner center-to-center)</text>

                      {/* Centerline distance d1 between corner bars: 278 - 42 = 236 */}
                      <line x1="198" y1="42" x2="255" y2="42" stroke="#b45309" strokeWidth="0.8" strokeDasharray="2,2" />
                      <line x1="198" y1="278" x2="255" y2="278" stroke="#b45309" strokeWidth="0.8" strokeDasharray="2,2" />
                      <line x1="250" y1="42" x2="250" y2="278" stroke="#b45309" strokeWidth="1.2" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                      <text x="255" y="165" textAnchor="start" className="text-[11px] font-bold fill-amber-900">d1</text>

                      {/* Overall Depth D Dimension */}
                      <line x1="240" y1="0" x2="295" y2="0" stroke="#5a4030" strokeWidth="0.8" />
                      <line x1="240" y1="320" x2="295" y2="320" stroke="#5a4030" strokeWidth="0.8" />
                      <line x1="290" y1="0" x2="290" y2="320" stroke="#5a4030" strokeWidth="1.5" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                      <text x="300" y="165" textAnchor="start" className="text-[12px] font-extrabold fill-[#3a2a1a]">Overall Depth (D)</text>

                      {/* Overall Breadth b Dimension */}
                      <line x1="0" y1="320" x2="0" y2="345" stroke="#5a4030" strokeWidth="0.8" />
                      <line x1="240" y1="320" x2="240" y2="345" stroke="#5a4030" strokeWidth="0.8" />
                      <line x1="0" y1="340" x2="240" y2="340" stroke="#5a4030" strokeWidth="1.5" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                      <text x="120" y="356" textAnchor="middle" className="text-[12px] font-extrabold fill-[#3a2a1a]">Breadth (b)</text>

                      {/* Effective depth d */}
                      <line x1="42" y1="278" x2="-25" y2="278" stroke="#5a4030" strokeWidth="0.8" strokeDasharray="2,2" />
                      <line x1="0" y1="0" x2="-25" y2="0" stroke="#5a4030" strokeWidth="0.8" />
                      <line x1="-20" y1="0" x2="-20" y2="278" stroke="#5a4030" strokeWidth="1.2" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                      <text x="-25" y="145" textAnchor="end" className="text-[11px] font-bold fill-[#5a4030]">Eff. Depth (d)</text>
                    </g>

                    {/* Explanatory Callouts on Left and Right sides */}
                    {/* Top Callouts */}
                    <g transform="translate(10, 50)">
                      <rect x="0" y="0" width="155" height="50" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
                      <text x="8" y="16" className="text-[10px] font-bold fill-blue-900">Top Steel (Asc)</text>
                      <text x="8" y="30" className="text-[9px] fill-blue-800">Designed for Me2 = Mt - Mu</text>
                      <text x="8" y="42" className="text-[8.5px] fill-neutral-500">If Mt ≤ Mu: Min 2 corner bars</text>
                      <line x1="155" y1="25" x2="215" y2="60" stroke="#2563eb" strokeWidth="1.2" />
                    </g>

                    {/* Corner Bars Callout */}
                    <g transform="translate(10, 115)">
                      <rect x="0" y="0" width="155" height="55" rx="5" fill="#fef2f2" stroke="#fecaca" strokeWidth="1" />
                      <text x="8" y="16" className="text-[10px] font-bold fill-red-900">4 Corner Bars Mandatory</text>
                      <text x="8" y="30" className="text-[9.5px] font-bold fill-red-700">Bar Diameter φ ≥ 12 mm</text>
                      <text x="8" y="44" className="text-[8.5px] fill-neutral-600">Clause 26.5.1.7(a)</text>
                      <line x1="155" y1="130" x2="220" y2="62" stroke="#dc2626" strokeWidth="1.2" />
                    </g>

                    {/* Side Face Steel Callout */}
                    <g transform="translate(10, 185)">
                      <rect x="0" y="0" width="155" height="65" rx="5" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
                      <text x="8" y="16" className="text-[10px] font-bold fill-purple-900">Side Face (Skin) Steel</text>
                      <text x="8" y="30" className="text-[9px] font-semibold fill-purple-800">Required if D &gt; 450 mm</text>
                      <text x="8" y="44" className="text-[8.5px] fill-purple-700">0.1% web area (0.05% / face)</text>
                      <text x="8" y="56" className="text-[8.5px] fill-neutral-500">Spacing ≤ min(300mm, b)</text>
                      <line x1="155" y1="210" x2="220" y2="220" stroke="#9333ea" strokeWidth="1.2" />
                    </g>

                    {/* Bottom Tension Callout */}
                    <g transform="translate(10, 265)">
                      <rect x="0" y="0" width="155" height="50" rx="5" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
                      <text x="8" y="16" className="text-[10px] font-bold fill-green-900">Bottom Steel (Ast)</text>
                      <text x="8" y="30" className="text-[9px] fill-green-800">Designed for Me1 = Mu + Mt</text>
                      <text x="8" y="42" className="text-[8.5px] fill-neutral-500">At tension flexural face</text>
                      <line x1="155" y1="285" x2="220" y2="298" stroke="#16a34a" strokeWidth="1.2" />
                    </g>

                    {/* Stirrup Callout on Right */}
                    <g transform="translate(560, 260)">
                      <rect x="0" y="0" width="185" height="60" rx="5" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
                      <text x="8" y="16" className="text-[10px] font-bold fill-amber-950">Closed Stirrups (Asv)</text>
                      <text x="8" y="30" className="text-[9px] fill-amber-800">sv ≤ min(x1, (x1+y1)/4, 300mm)</text>
                      <text x="8" y="44" className="text-[8.5px] fill-amber-700">Must enclose corner bars</text>
                      <text x="8" y="54" className="text-[8px] fill-neutral-500">Clause 26.5.1.7 &amp; 41.4.3</text>
                      <line x1="0" y1="28" x2="-80" y2="30" stroke="#b45309" strokeWidth="1.2" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 6: Step-by-Step Torsion Design Workflow & Summary */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">6</span>
              Step-by-Step Torsion Design Workflow (IS 456 Checklist)
            </h4>

            {/* FIGURE 4: Torsion Design Decision Flowchart SVG */}
            <div className="p-4 bg-white rounded-xl border border-[#d8cebb] shadow-inner space-y-2">
              <div className="flex items-center justify-between text-xs text-[#5a4030] font-semibold border-b border-neutral-200 pb-1">
                <span>Figure 4: IS 456:2000 Limit State Torsion Design Flowchart</span>
                <span className="text-[10px] text-neutral-400">Algorithmic Workflow</span>
              </div>
              <div className="w-full flex justify-center py-2 overflow-x-auto">
                <svg viewBox="0 0 740 370" className="w-full max-w-2xl h-auto font-sans" style={{ minWidth: '580px' }}>
                  <defs>
                    <marker id="flowArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#3a2a1a" />
                    </marker>
                    <marker id="flowArrowRed" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626" />
                    </marker>
                    <marker id="flowArrowGreen" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#16a34a" />
                    </marker>
                  </defs>

                  {/* Step 1: Input */}
                  <rect x="250" y="10" width="240" height="38" rx="6" fill="#fcf8f2" stroke="#8c6b4f" strokeWidth="1.5" />
                  <text x="370" y="26" textAnchor="middle" className="text-[11px] font-bold fill-[#3a2a1a]">
                    1. Input Loads: Vu, Mu, Tu &amp; Dimensions b, D, d
                  </text>
                  <text x="370" y="38" textAnchor="middle" className="text-[9px] fill-[#6e5843]">
                    Critical section at distance d from support face
                  </text>
                  <line x1="370" y1="48" x2="370" y2="70" stroke="#3a2a1a" strokeWidth="1.5" markerEnd="url(#flowArrow)" />

                  {/* Step 2: Equivalent Shear */}
                  <rect x="240" y="70" width="260" height="42" rx="6" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.5" />
                  <text x="370" y="86" textAnchor="middle" className="text-[11px] font-bold fill-amber-950">
                    2. Ve = Vu + 1.6(Tu / b)
                  </text>
                  <text x="370" y="102" textAnchor="middle" className="text-[10px] font-mono fill-amber-900">
                    τve = Ve / (b · d)
                  </text>
                  <line x1="370" y1="112" x2="370" y2="135" stroke="#3a2a1a" strokeWidth="1.5" markerEnd="url(#flowArrow)" />

                  {/* Decision 1: tau_ve <= tau_c,max */}
                  <polygon points="370,135 480,165 370,195 260,165" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.5" />
                  <text x="370" y="162" textAnchor="middle" className="text-[11px] font-bold fill-red-950">
                    τve ≤ τc,max ?
                  </text>
                  <text x="370" y="174" textAnchor="middle" className="text-[9px] fill-red-800">
                    (Table 20 of IS 456)
                  </text>

                  {/* NO branch -> Redesign */}
                  <line x1="480" y1="165" x2="570" y2="165" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#flowArrowRed)" />
                  <text x="515" y="157" className="text-[10px] font-bold fill-red-700">NO</text>
                  <rect x="570" y="145" width="150" height="40" rx="5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
                  <text x="645" y="161" textAnchor="middle" className="text-[10px] font-bold fill-red-900">STOP &amp; REDESIGN</text>
                  <text x="645" y="174" textAnchor="middle" className="text-[8.5px] fill-red-800">Increase b, D or fck</text>

                  {/* YES branch -> Step 3 */}
                  <line x1="370" y1="195" x2="370" y2="220" stroke="#16a34a" strokeWidth="1.8" markerEnd="url(#flowArrowGreen)" />
                  <text x="378" y="210" className="text-[10px] font-bold fill-green-700">YES</text>

                  {/* Step 3: Longitudinal Moments Me1 and Me2 */}
                  <rect x="220" y="220" width="300" height="42" rx="6" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="1.5" />
                  <text x="370" y="235" textAnchor="middle" className="text-[10.5px] font-bold fill-sky-950">
                    3. Mt = Tu · [ (1 + D/b) / 1.7 ]
                  </text>
                  <text x="370" y="251" textAnchor="middle" className="text-[9.5px] fill-sky-900">
                    Me1 = Mu + Mt (Bottom Ast) | Check if Mt &gt; Mu for Me2 (Top Asc)
                  </text>

                  {/* Step 4: Transverse Stirrups */}
                  <line x1="370" y1="262" x2="370" y2="285" stroke="#3a2a1a" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
                  <rect x="200" y="285" width="340" height="42" rx="6" fill="#fcf8f2" stroke="#8c6b4f" strokeWidth="1.5" />
                  <text x="370" y="300" textAnchor="middle" className="text-[10.5px] font-bold fill-[#3a2a1a]">
                    4. Design Closed Transverse Stirrups (Asv)
                  </text>
                  <text x="370" y="315" textAnchor="middle" className="text-[9px] fill-[#6e5843]">
                    sv ≤ min(x1, (x1+y1)/4, 300mm, 0.75d) with 4 corner bars (φ ≥ 12mm)
                  </text>

                  {/* Step 5: Side Face Steel */}
                  <line x1="370" y1="327" x2="370" y2="345" stroke="#3a2a1a" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
                  <rect x="230" y="345" width="280" height="22" rx="4" fill="#faf5ff" stroke="#c084fc" strokeWidth="1.2" />
                  <text x="370" y="360" textAnchor="middle" className="text-[9.5px] font-bold fill-purple-950">
                    5. If D &gt; 450 mm: Provide 0.1% web area as side-face reinforcement
                  </text>
                </svg>
              </div>
            </div>

            {/* Step-by-Step Practical Checklist */}
            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
              <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a] block">
                Standard Design Sequence (IS 456:2000 Clause 41)
              </span>
              <ol className="list-decimal list-inside space-y-2.5 text-xs text-[#5a4030]">
                <li>
                  <strong>Compute Design Actions at Critical Section:</strong> Determine factored shear force <InlineMath math="V_u" />, factored bending moment <InlineMath math="M_u" />, and factored torsional moment <InlineMath math="T_u" /> at a distance <InlineMath math="d" /> from the support face.
                </li>
                <li>
                  <strong>Calculate Equivalent Shear Force &amp; Stress:</strong> Compute <InlineMath math="V_e = V_u + 1.6 \frac{T_u}{b}" /> and equivalent shear stress <InlineMath math="\tau_{ve} = \frac{V_e}{b \cdot d}" />.
                </li>
                <li>
                  <strong>Verify Concrete Diagonal Crushing Limit:</strong> Check that <InlineMath math="\tau_{ve} \le \tau_{c,\text{max}}" /> from Table 20. If <InlineMath math="\tau_{ve} > \tau_{c,\text{max}}" />, <strong>enlarge the section dimensions (<InlineMath math="b, D" />)</strong> immediately.
                </li>
                <li>
                  <strong>Calculate Equivalent Bending Moments (<InlineMath math="M_t, M_{e1}, M_{e2}" />):</strong>
                  <ul className="list-disc list-inside pl-4 mt-1 space-y-1">
                    <li><InlineMath math="M_t = T_u \left(\frac{1 + D/b}{1.7}\right)" /></li>
                    <li>Design bottom flexural tension steel <InlineMath math="A_{st}" /> for <InlineMath math="M_{e1} = M_u + M_t" />.</li>
                    <li>If <InlineMath math="M_t > M_u" />: Section undergoes moment reversal; design top steel <InlineMath math="A_{sc}" /> for <InlineMath math="M_{e2} = M_t - M_u" />. If <InlineMath math="M_t \le M_u" />, provide 2 nominal corner anchor bars.</li>
                  </ul>
                </li>
                <li>
                  <strong>Design Transverse Closed Stirrups:</strong> Determine stirrup spacing <InlineMath math="s_v" /> using <InlineMath math="A_{sv} = \frac{T_u s_v}{b_1 d_1 (0.87 f_y)} + \frac{(V_u - V_c) s_v}{2.5 d_1 (0.87 f_y)}" /> and verify minimum criteria <InlineMath math="\frac{A_{sv}}{b s_v} \ge \frac{0.4}{0.87 f_y}" />.
                </li>
                <li>
                  <strong>Enforce Spacing &amp; Detailing Constraints:</strong> Check <InlineMath math="s_v \le \min(b_1, \, \frac{b_1+d_1}{4}, \, 300\text{ mm}, \, 0.75d)" />. Ensure closed loops with <InlineMath math="135^\circ" /> hooks (<InlineMath math="10\phi" /> extension) and place 4 corner longitudinal bars of diameter <InlineMath math="\ge 12\text{ mm}" />.
                </li>
                <li>
                  <strong>Side Face Steel Verification:</strong> If total depth <InlineMath math="D > 450\text{ mm}" />, provide <InlineMath math="0.1\%" /> web area (<InlineMath math="0.001 b D" />) equally divided across both vertical side faces with spacing <InlineMath math="\le \min(300\text{ mm}, b)" />.
                </li>
              </ol>
            </div>
          </div>
        </div>

        <hr className="border-[#d8cebb]" />

        {/* SUBTOPIC: LIMIT STATE OF COLLAPSE : BOND AND ANCHORAGE */}
        <div className="space-y-8 text-sm leading-relaxed text-[#5a4030]">
          {/* Subtopic Header */}
          <div className="bg-[#fcf8f2] p-5 rounded-2xl border border-[#cdc0aa] shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-100 text-amber-900 border border-amber-300">
                IS 456:2000 Clause 26.2 &amp; Clause 26.2.3.3
              </span>
              <span className="text-xs text-[#8a6a50]">Bond Stress, Development Length, Bends, Hooks &amp; Lap Splicing</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#3a2a1a] text-[#d4af37]">
                <Anchor className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#3a2a1a] tracking-tight">
                  LIMIT STATE OF COLLAPSE : BOND AND ANCHORAGE
                </h3>
                <p className="text-xs text-[#6e5843]">
                  Fundamental bond mechanisms, permissible design bond stress (<InlineMath math="\tau_{bd}" />), mathematical derivation of development length (<InlineMath math="L_d" />), standard hook &amp; bend anchorage, support confinement rules (<InlineMath math="1.3 M_1/V" />), and lap splicing constraints.
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 1: Definition of Bond & Resistance Mechanisms */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">1</span>
              Definition of Bond &amp; Mechanisms of Resistance
            </h4>

            {/* 1. Definition of Bond */}
            <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
              <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                1. Fundamental Definitions
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
                  <strong className="text-[#3a2a1a] block text-xs">Bond in RCC:</strong>
                  <p className="text-[#5a4030] leading-relaxed">
                    Refers to the molecular adhesion, friction, and shear interaction between concrete and embedded reinforcing steel bars that prevents the steel bar from slipping out or sliding longitudinally within the hardened concrete mass.
                  </p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
                  <strong className="text-[#3a2a1a] block text-xs">Development of Bond:</strong>
                  <p className="text-[#5a4030] leading-relaxed">
                    Bond develops continuously as concrete sets, hydrates, and hardens. Upon drying, cement gel undergoes drying shrinkage, exerting a powerful radial gripping clamping action around the perimeter of the embedded steel bar.
                  </p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#e2d8c3] space-y-1">
                  <strong className="text-[#3a2a1a] block text-xs">Bond Stress (<InlineMath math="\tau_{bd}" />):</strong>
                  <p className="text-[#5a4030] leading-relaxed">
                    The tangential shear stress developed along the cylindrical contact interface between the outer perimeter of the reinforcing bar and the surrounding concrete matrix that resists relative slippage between the two materials.
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Mechanisms of Bond Resistance */}
            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  2. Mechanisms of Bond Resistance in RCC
                </span>
                <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-mono">
                  Adhesion + Friction + Interlocking
                </span>
              </div>
              <p className="text-xs text-[#5a4030]">
                Bond resistance between concrete and reinforcement bars is achieved through three distinct, concurrently operating physical mechanisms:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3.5 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-700 text-white flex items-center justify-center text-[10px] font-bold">1</span>
                    <h5 className="font-bold text-xs text-[#3a2a1a]">Chemical Adhesion</h5>
                  </div>
                  <p className="text-xs text-[#5a4030] leading-relaxed">
                    The microscopic chemical adhesive bonding force generated between the colloidal cement gel (calcium silicate hydrates) and the iron oxide/steel surface during hydration.
                  </p>
                  <div className="p-2 bg-amber-50 rounded border border-amber-200 text-[11px] text-amber-950">
                    <strong>Primary Mechanism:</strong> For plain mild steel bars (Fe 250). Breaks down rapidly once initial micro-slip (<InlineMath math="\approx 0.05\text{ mm}" />) takes place.
                  </div>
                </div>

                <div className="p-3.5 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-700 text-white flex items-center justify-center text-[10px] font-bold">2</span>
                    <h5 className="font-bold text-xs text-[#3a2a1a]">Frictional Resistance</h5>
                  </div>
                  <p className="text-xs text-[#5a4030] leading-relaxed">
                    Frictional gripping pressure exerted radially around the bar as the concrete matrix undergoes volumetric drying shrinkage, creating a tight mechanical clamp around the steel cylinder.
                  </p>
                  <div className="p-2 bg-blue-50 rounded border border-blue-200 text-[11px] text-blue-950">
                    <strong>Normal Pressure:</strong> Resists longitudinal pullout proportional to coefficient of friction (<InlineMath math="\mu \approx 0.3 - 0.5" />) and shrinkage confining pressure.
                  </div>
                </div>

                <div className="p-3.5 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-700 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                    <h5 className="font-bold text-xs text-[#3a2a1a]">Mechanical Interlocking</h5>
                  </div>
                  <p className="text-xs text-[#5a4030] leading-relaxed">
                    The physical bearing keying action of transverse surface projections, lugs, or ribs rolled onto High Yield Strength Deformed (HYSD / TMT) bars bearing directly against concrete keys.
                  </p>
                  <div className="p-2 bg-green-50 rounded border border-green-200 text-[11px] text-green-950">
                    <strong>Major Component:</strong> Accounts for approximately <strong>75% - 85%</strong> of the total bond capacity in deformed bars, preventing catastrophic sudden pull-out.
                  </div>
                </div>
              </div>

              {/* Figure 1: Bond Resistance Mechanisms & Rib Interlocking SVG */}
              <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3a2a1a]">
                    Figure 1: Comparison of Bond Resistance Mechanisms (Plain vs. Ribbed Deformed HYSD Bar)
                  </span>
                  <span className="text-[10px] text-[#8a6a50] font-mono bg-white px-2 py-0.5 rounded border border-[#e2d8c3]">
                    Vector Diagram &bull; Interface Interaction
                  </span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-[#e2d8c3] flex justify-center overflow-x-auto">
                  <svg viewBox="0 0 760 270" className="w-full max-w-[740px] text-xs font-sans select-none">
                    <defs>
                      <marker id="bondArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#8a4b12" />
                      </marker>
                      <marker id="forceArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c" />
                      </marker>
                      <pattern id="concreteHatch" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="4" cy="4" r="1.5" fill="#a8a29e" />
                        <circle cx="14" cy="12" r="1" fill="#78716c" />
                        <polygon points="12,3 15,6 10,7" fill="#cbd5e1" opacity="0.6" />
                      </pattern>
                    </defs>

                    {/* Left Side: Plain Mild Steel Bar */}
                    <g transform="translate(15, 20)">
                      <rect x="0" y="0" width="340" height="230" rx="10" fill="#faf6f0" stroke="#d5c7b3" strokeWidth="1" />
                      <text x="170" y="24" textAnchor="middle" fontWeight="bold" fill="#3a2a1a" fontSize="13">
                        (a) Plain Smooth Mild Steel Bar (Fe 250)
                      </text>
                      
                      {/* Concrete block */}
                      <rect x="25" y="45" width="290" height="135" fill="url(#concreteHatch)" stroke="#94a3b8" strokeWidth="1.5" />
                      
                      {/* Bar cylinder */}
                      <rect x="25" y="85" width="230" height="55" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
                      <path d="M 255 85 L 305 85 L 305 140 L 255 140 Z" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
                      
                      {/* Tension Pull */}
                      <line x1="285" y1="112" x2="330" y2="112" stroke="#b91c1c" strokeWidth="3" markerEnd="url(#forceArrow)" />
                      <text x="325" y="102" fill="#b91c1c" fontWeight="bold" fontSize="11">T (Tension)</text>
                      
                      {/* Adhesion Layer & Friction */}
                      <line x1="30" y1="83" x2="250" y2="83" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
                      <line x1="30" y1="142" x2="250" y2="142" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
                      
                      {/* Bond shear arrows */}
                      <line x1="200" y1="78" x2="160" y2="78" stroke="#8a4b12" strokeWidth="2" markerEnd="url(#bondArrow)" />
                      <line x1="140" y1="78" x2="100" y2="78" stroke="#8a4b12" strokeWidth="2" markerEnd="url(#bondArrow)" />
                      <line x1="200" y1="147" x2="160" y2="147" stroke="#8a4b12" strokeWidth="2" markerEnd="url(#bondArrow)" />
                      <line x1="140" y1="147" x2="100" y2="147" stroke="#8a4b12" strokeWidth="2" markerEnd="url(#bondArrow)" />
                      <text x="145" y="70" textAnchor="middle" fill="#8a4b12" fontWeight="bold" fontSize="10">Resisting Bond Shear τbd</text>

                      {/* Radial shrinkage clamping */}
                      <line x1="80" y1="55" x2="80" y2="80" stroke="#2563eb" strokeWidth="1.5" markerEnd="url(#bondArrow)" />
                      <line x1="80" y1="170" x2="80" y2="145" stroke="#2563eb" strokeWidth="1.5" markerEnd="url(#bondArrow)" />
                      <text x="90" y="65" fill="#2563eb" fontSize="9">Shrinkage Grip</text>

                      <rect x="25" y="190" width="290" height="30" rx="4" fill="#fef2f2" stroke="#fecaca" />
                      <text x="170" y="210" textAnchor="middle" fill="#991b1b" fontSize="10.5">
                        Relies purely on Chemical Adhesion &amp; Friction (Low Capacity)
                      </text>
                    </g>

                    {/* Right Side: Deformed Ribbed Bar */}
                    <g transform="translate(385, 20)">
                      <rect x="0" y="0" width="360" height="230" rx="10" fill="#faf6f0" stroke="#d5c7b3" strokeWidth="1" />
                      <text x="180" y="24" textAnchor="middle" fontWeight="bold" fill="#3a2a1a" fontSize="13">
                        (b) Deformed HYSD / TMT Bar (Fe 415 / Fe 500)
                      </text>

                      {/* Concrete block */}
                      <rect x="25" y="45" width="310" height="135" fill="url(#concreteHatch)" stroke="#94a3b8" strokeWidth="1.5" />

                      {/* Bar cylinder with lugs/ribs */}
                      <rect x="25" y="88" width="245" height="50" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
                      <path d="M 270 88 L 325 88 L 325 138 L 270 138 Z" fill="#475569" stroke="#0f172a" strokeWidth="2" />

                      {/* Rib projections */}
                      {[55, 95, 135, 175, 215, 255].map((xPos) => (
                        <g key={xPos}>
                          {/* Top Rib */}
                          <polygon points={`${xPos},88 ${xPos+14},76 ${xPos+22},88`} fill="#334155" stroke="#0f172a" strokeWidth="1" />
                          {/* Bottom Rib */}
                          <polygon points={`${xPos},138 ${xPos+14},150 ${xPos+22},138`} fill="#334155" stroke="#0f172a" strokeWidth="1" />
                          {/* Concrete Bearing Force Vectors */}
                          <line x1={xPos+22} y1={80} x2={xPos+8} y2={85} stroke="#047857" strokeWidth="1.8" markerEnd="url(#bondArrow)" />
                          <line x1={xPos+22} y1={145} x2={xPos+8} y2={140} stroke="#047857" strokeWidth="1.8" markerEnd="url(#bondArrow)" />
                        </g>
                      ))}

                      {/* Tension Pull */}
                      <line x1="300" y1="113" x2="350" y2="113" stroke="#b91c1c" strokeWidth="3" markerEnd="url(#forceArrow)" />
                      <text x="345" y="103" fill="#b91c1c" fontWeight="bold" fontSize="11">T</text>

                      {/* Annotations */}
                      <text x="145" y="68" textAnchor="middle" fill="#047857" fontWeight="bold" fontSize="10">
                        Direct Bearing on Concrete Keys (Mechanical Interlock)
                      </text>

                      <rect x="25" y="190" width="310" height="30" rx="4" fill="#ecfdf5" stroke="#a7f3d0" />
                      <text x="180" y="210" textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="bold">
                        Mechanical Rib Bearing Accounts for ~80% of Bond (+60% Codal Bonus)
                      </text>
                    </g>
                  </svg>
                </div>
                <p className="text-[11px] text-[#6e5843] text-center italic">
                  Note: While plain bars suffer complete pull-out once chemical adhesion shears, deformed HYSD bars develop high mechanical bearing against trapped concrete wedges, generating superior bond capacity.
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 2: Types of Bond in RCC (Flexural vs. Anchorage) */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">2</span>
              Types of Bond in Reinforced Concrete (IS 456)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Flexural Bond */}
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-3 shadow-sm">
                <div className="flex items-center gap-2 border-b border-amber-100 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                  <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                    1. Flexural Bond (Local Bond Stress)
                  </h5>
                </div>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  Flexural bond develops along the length of a flexural member (beam/slab) due to the <strong>gradient of the bending moment</strong> (<InlineMath math="V = \frac{dM}{dx}" />). As bending moment varies between two adjacent cross-sections <InlineMath math="dx" /> apart, the tension force in the tensile reinforcement also changes by <InlineMath math="dT" />:
                </p>

                <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center space-y-1">
                  <p className="text-[10px] text-amber-300 font-mono">Elastic / WSM Form Formulation:</p>
                  <BlockMath math="\tau_{bf} = \frac{V}{\sum o \cdot j \cdot d}" />
                  <div className="text-[10px] text-neutral-300 font-mono">
                    <InlineMath math="V" />: Shear force &bull; <InlineMath math="\sum o" />: Total perimeter of bars &bull; <InlineMath math="j \cdot d" />: Lever arm
                  </div>
                </div>

                <ul className="text-xs space-y-1 text-[#5a4030] list-disc list-inside">
                  <li>Acts locally over infinitesimal segments of the beam span.</li>
                  <li>Maximum at locations of highest shear force (i.e., near simply supported ends and concentrated point loads).</li>
                  <li>In Limit State Design, explicit calculation of <InlineMath math="\tau_{bf}" /> is replaced by satisfying development length (<InlineMath math="L_d \le M_1/V + L_0" />) at simple supports.</li>
                </ul>
              </div>

              {/* Anchorage Bond */}
              <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-3 shadow-sm">
                <div className="flex items-center gap-2 border-b border-blue-100 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                    2. Anchorage Bond (Development Bond Stress)
                  </h5>
                </div>
                <p className="text-xs text-[#5a4030] leading-relaxed">
                  Anchorage bond arises at the terminating ends or cut-offs of reinforcing bars where the full longitudinal force must be transferred into the concrete over a designated embedment length so that the bar yields before pulling out:
                </p>

                <div className="p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center space-y-1">
                  <p className="text-[10px] text-amber-300 font-mono">Design Equilibrium Equation:</p>
                  <BlockMath math="\tau_{bd} \cdot (\pi \phi L_d) = (0.87 f_y) \cdot \frac{\pi \phi^2}{4}" />
                  <div className="text-[10px] text-neutral-300 font-mono">
                    <InlineMath math="\tau_{bd}" />: Design bond stress &bull; <InlineMath math="L_d" />: Required development length
                  </div>
                </div>

                <ul className="text-xs space-y-1 text-[#5a4030] list-disc list-inside">
                  <li>Prevents longitudinal pulling-out, slippage, or splitting of concrete covers under ultimate limit state loads.</li>
                  <li>Enables the steel bar to safely attain its characteristic design tensile strength (<InlineMath math="0.87 f_y" />) or compressive stress.</li>
                  <li>Can be supplemented using standard bends (<InlineMath math="90^\circ" />), hooks (<InlineMath math="180^\circ" />), or mechanical anchorage plates.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* SECTION 3: Design Bond Stress (tau_bd) & Codal Modifiers */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">3</span>
              Permissible Design Bond Stress (<InlineMath math="\tau_{bd}" />) as per IS 456:2000
            </h4>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  IS 456:2000 Clause 26.2.1.1 &bull; Baseline Design Values
                </span>
                <span className="text-[10px] text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 font-mono">
                  Plain Mild Steel Bars in Tension
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse border border-[#cdc0aa]">
                  <thead>
                    <tr className="bg-[#3a2a1a] text-[#f5f0e8]">
                      <th className="p-2.5 border border-[#5a4030]">Grade of Concrete</th>
                      <th className="p-2.5 border border-[#5a4030] text-center">M20</th>
                      <th className="p-2.5 border border-[#5a4030] text-center">M25</th>
                      <th className="p-2.5 border border-[#5a4030] text-center">M30</th>
                      <th className="p-2.5 border border-[#5a4030] text-center">M35</th>
                      <th className="p-2.5 border border-[#5a4030] text-center">M40 &amp; Above</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-amber-50/40 hover:bg-amber-100/40 font-mono">
                      <td className="p-2.5 border border-[#cdc0aa] font-sans font-bold text-[#3a2a1a]">
                        Design Bond Stress <InlineMath math="\tau_{bd} \text{ (N/mm}^2\text{)}" />
                      </td>
                      <td className="p-2.5 border border-[#cdc0aa] text-center font-bold text-amber-900">1.2</td>
                      <td className="p-2.5 border border-[#cdc0aa] text-center font-bold text-amber-900">1.4</td>
                      <td className="p-2.5 border border-[#cdc0aa] text-center font-bold text-amber-900">1.5</td>
                      <td className="p-2.5 border border-[#cdc0aa] text-center font-bold text-amber-900">1.7</td>
                      <td className="p-2.5 border border-[#cdc0aa] text-center font-bold text-amber-900">1.9</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Crucial Codal Modifiers Card */}
              <div className="p-4 bg-[#fcf8f2] rounded-xl border border-amber-300 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-600"></span>
                  <h5 className="font-bold text-xs uppercase tracking-wide text-red-950">
                    Mandatory Codal Multipliers for Bond Stress (IS 456:2000, Clause 26.2.1.1)
                  </h5>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-white rounded-lg border border-amber-200 space-y-1.5 shadow-xs">
                    <span className="font-bold text-amber-900 flex items-center justify-between">
                      <span>1. Deformed Bars (HYSD / TMT - Fe 415 / Fe 500):</span>
                      <span className="px-1.5 py-0.5 rounded bg-green-100 text-green-900 font-mono font-bold">+60% (× 1.6)</span>
                    </span>
                    <p className="text-[#5a4030] leading-relaxed">
                      For deformed bars conforming to IS 1786, the values of <InlineMath math="\tau_{bd}" /> shall be <strong>increased by 60%</strong> because rolled ribs provide mechanical bearing against concrete keys.
                    </p>
                    <div className="p-1.5 bg-neutral-100 rounded text-center font-mono text-[11px] font-bold text-[#3a2a1a]">
                      <InlineMath math="\tau_{bd,\text{HYSD}} = 1.6 \times \tau_{bd}" />
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-amber-200 space-y-1.5 shadow-xs">
                    <span className="font-bold text-amber-900 flex items-center justify-between">
                      <span>2. Bars in Compression:</span>
                      <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 font-mono font-bold">+25% (× 1.25)</span>
                    </span>
                    <p className="text-[#5a4030] leading-relaxed">
                      For bars in compression, the values of <InlineMath math="\tau_{bd}" /> for tension shall be <strong>increased by 25%</strong>. Due to Poisson effect, longitudinal compression dilates the bar radially into the concrete, and no tension cracking opens up around the bar.
                    </p>
                    <div className="p-1.5 bg-neutral-100 rounded text-center font-mono text-[11px] font-bold text-[#3a2a1a]">
                      <InlineMath math="\tau_{bd,\text{comp}} = 1.25 \times \tau_{bd}" />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg border border-amber-300 text-xs text-amber-950 flex items-start gap-2">
                  <span className="font-bold text-sm text-amber-800">★</span>
                  <div>
                    <strong>Combined Modifier for Deformed Bars in Compression:</strong> When HYSD/TMT bars are placed in the compression zone, both factors apply simultaneously:
                    <div className="mt-1 font-mono text-center font-bold text-sm text-[#3a2a1a]">
                      <InlineMath math="\tau_{bd,\text{comp, HYSD}} = 1.60 \times 1.25 \times \tau_{bd} = 2.00 \times \tau_{bd}" /> &nbsp; (Exactly 100% Increase / Doubled!)
                    </div>
                  </div>
                </div>
              </div>

              {/* Master Design Bond Stress Reference Table */}
              <div className="space-y-2">
                <span className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                  Master Reference Table: Design Bond Stress (<InlineMath math="\tau_{bd}" /> in <InlineMath math="\text{N/mm}^2" />)
                </span>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-center border-collapse border border-[#cdc0aa]">
                    <thead>
                      <tr className="bg-[#5a4030] text-[#f5f0e8]">
                        <th className="p-2 border border-[#7a5a40] text-left">Steel Bar Type &amp; Stress State</th>
                        <th className="p-2 border border-[#7a5a40]">Multiplier</th>
                        <th className="p-2 border border-[#7a5a40]">M20</th>
                        <th className="p-2 border border-[#7a5a40]">M25</th>
                        <th className="p-2 border border-[#7a5a40]">M30</th>
                        <th className="p-2 border border-[#7a5a40]">M35</th>
                        <th className="p-2 border border-[#7a5a40]">M40+</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono">
                      <tr className="bg-white hover:bg-neutral-50">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans text-[#3a2a1a]">Plain Mild Steel in Tension</td>
                        <td className="p-2 border border-[#cdc0aa] text-neutral-600">1.00</td>
                        <td className="p-2 border border-[#cdc0aa]">1.20</td>
                        <td className="p-2 border border-[#cdc0aa]">1.40</td>
                        <td className="p-2 border border-[#cdc0aa]">1.50</td>
                        <td className="p-2 border border-[#cdc0aa]">1.70</td>
                        <td className="p-2 border border-[#cdc0aa]">1.90</td>
                      </tr>
                      <tr className="bg-amber-50/50 hover:bg-amber-100/50 font-bold">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans text-amber-950">HYSD / Deformed in Tension</td>
                        <td className="p-2 border border-[#cdc0aa] text-green-800">1.60</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">1.92</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">2.24</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">2.40</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">2.72</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">3.04</td>
                      </tr>
                      <tr className="bg-white hover:bg-neutral-50">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans text-[#3a2a1a]">Plain Mild Steel in Compression</td>
                        <td className="p-2 border border-[#cdc0aa] text-blue-800">1.25</td>
                        <td className="p-2 border border-[#cdc0aa]">1.50</td>
                        <td className="p-2 border border-[#cdc0aa]">1.75</td>
                        <td className="p-2 border border-[#cdc0aa]">1.875</td>
                        <td className="p-2 border border-[#cdc0aa]">2.125</td>
                        <td className="p-2 border border-[#cdc0aa]">2.375</td>
                      </tr>
                      <tr className="bg-green-50/50 hover:bg-green-100/50 font-bold">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans text-green-950">HYSD / Deformed in Compression</td>
                        <td className="p-2 border border-[#cdc0aa] text-emerald-800">2.00</td>
                        <td className="p-2 border border-[#cdc0aa] text-green-900">2.40</td>
                        <td className="p-2 border border-[#cdc0aa] text-green-900">2.80</td>
                        <td className="p-2 border border-[#cdc0aa] text-green-900">3.00</td>
                        <td className="p-2 border border-[#cdc0aa] text-green-900">3.40</td>
                        <td className="p-2 border border-[#cdc0aa] text-green-900">3.80</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: Derivation of Development Length (Ld) */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">4</span>
              Derivation of Development Length (<InlineMath math="L_d" />)
            </h4>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-4 shadow-sm">
              <div className="space-y-2">
                <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  Clause 26.2.1: Mathematical Formulation via Free Body Equilibrium
                </span>
                <p className="text-xs text-[#5a4030]">
                  Consider a single reinforcing bar of nominal diameter <InlineMath math="\phi" /> embedded into a concrete mass over a length <InlineMath math="L_d" />. Under limit state of collapse, the bar is pulled by a design tensile force <InlineMath math="T" /> equal to its full tensile capacity:
                </p>
              </div>

              {/* Figure 2: Embedded Bar Free Body Diagram SVG */}
              <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3a2a1a]">
                    Figure 2: Free Body Diagram &amp; Longitudinal Equilibrium of Embedded Bar
                  </span>
                  <span className="text-[10px] text-[#8a6a50] font-mono bg-white px-2 py-0.5 rounded border border-[#e2d8c3]">
                    IS 456 Clause 26.2.1
                  </span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-[#e2d8c3] flex justify-center overflow-x-auto">
                  <svg viewBox="0 0 760 250" className="w-full max-w-[740px] text-xs font-sans select-none">
                    <defs>
                      <marker id="eqForceArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c" />
                      </marker>
                      <marker id="bondArrowLd" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857" />
                      </marker>
                      <marker id="dimArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 2 L 10 5 L 0 8 z" fill="#3a2a1a" />
                      </marker>
                    </defs>

                    {/* Concrete Mass */}
                    <rect x="50" y="30" width="500" height="190" fill="#fdfbf7" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5,5" />
                    <text x="65" y="50" fill="#94a3b8" fontWeight="bold" fontSize="12">Concrete Block Matrix</text>

                    {/* Embedded Steel Bar */}
                    <rect x="50" y="90" width="450" height="70" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
                    
                    {/* Exposed Bar end */}
                    <rect x="500" y="90" width="100" height="70" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />
                    <line x1="500" y1="20" x2="500" y2="230" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4,4" />
                    <text x="505" y="45" fill="#dc2626" fontWeight="bold" fontSize="11">Critical Interface Section</text>

                    {/* Tensile Force T */}
                    <line x1="600" y1="125" x2="710" y2="125" stroke="#b91c1c" strokeWidth="4" markerEnd="url(#eqForceArrow)" />
                    <text x="615" y="115" fill="#b91c1c" fontWeight="bold" fontSize="13">
                      T = σs · (π/4)·φ² = (0.87 fy)·(π/4)·φ²
                    </text>

                    {/* Uniform Bond Stress Distribution along Bar */}
                    {[100, 150, 200, 250, 300, 350, 400, 450].map((xVal) => (
                      <g key={xVal}>
                        {/* Top shear arrows */}
                        <line x1={xVal+30} y1="82" x2={xVal} y2="82" stroke="#047857" strokeWidth="2" markerEnd="url(#bondArrowLd)" />
                        {/* Bottom shear arrows */}
                        <line x1={xVal+30} y1="168" x2={xVal} y2="168" stroke="#047857" strokeWidth="2" markerEnd="url(#bondArrowLd)" />
                      </g>
                    ))}

                    <text x="275" y="72" textAnchor="middle" fill="#047857" fontWeight="bold" fontSize="11">
                      Bond Shear Stress τbd resisting pull-out (acts over perimeter π·φ)
                    </text>
                    <text x="275" y="185" textAnchor="middle" fill="#047857" fontWeight="bold" fontSize="11">
                      Total Resisting Bond Force = τbd · (π·φ) · Ld
                    </text>

                    {/* Dimension Ld */}
                    <line x1="50" y1="205" x2="500" y2="205" stroke="#3a2a1a" strokeWidth="1.5" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                    <line x1="50" y1="165" x2="50" y2="215" stroke="#3a2a1a" strokeWidth="1" />
                    <line x1="500" y1="165" x2="500" y2="215" stroke="#3a2a1a" strokeWidth="1" />
                    <text x="275" y="222" textAnchor="middle" fill="#3a2a1a" fontWeight="bold" fontSize="12">
                      Development Length (Ld)
                    </text>

                    {/* Diameter phi */}
                    <line x1="30" y1="90" x2="30" y2="160" stroke="#3a2a1a" strokeWidth="1.5" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                    <text x="20" y="130" textAnchor="middle" fill="#3a2a1a" fontWeight="bold" fontSize="11">φ</text>
                  </svg>
                </div>
              </div>

              {/* Mathematical Derivation Steps */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-2">
                  <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                    Derivation Steps:
                  </h5>
                  <ol className="text-xs space-y-2 text-[#5a4030] list-decimal list-inside">
                    <li>
                      <strong>Driving Tensile Force (<InlineMath math="T" />):</strong>
                      <div className="my-1 p-2 bg-white rounded border border-[#e2d8c3] text-center font-mono">
                        <InlineMath math="T = \sigma_s \times A_{\phi} = (0.87 f_y) \times \left(\frac{\pi}{4}\phi^2\right)" />
                      </div>
                    </li>
                    <li>
                      <strong>Resisting Bond Shear Force (<InlineMath math="F_{\text{bond}}" />):</strong>
                      <p className="text-[11px] leading-relaxed mt-0.5">
                        Acts over the cylindrical embedded surface area (<InlineMath math="\text{Circumference} \times \text{Length} = \pi \phi L_d" />):
                      </p>
                      <div className="my-1 p-2 bg-white rounded border border-[#e2d8c3] text-center font-mono">
                        <InlineMath math="F_{\text{bond}} = \tau_{bd} \times (\pi \phi) \times L_d" />
                      </div>
                    </li>
                    <li>
                      <strong>Force Equilibrium (<InlineMath math="\sum F_x = 0" />):</strong>
                      <div className="my-1 p-2 bg-white rounded border border-[#e2d8c3] text-center font-mono">
                        <InlineMath math="\tau_{bd} \cdot \pi \phi \cdot L_d = (0.87 f_y) \cdot \frac{\pi}{4}\phi^2" />
                      </div>
                    </li>
                  </ol>
                </div>

                <div className="p-4 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl shadow-lg flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-amber-300 uppercase tracking-widest block">
                      Master IS 456 Formulation
                    </span>
                    <h5 className="font-bold text-sm text-[#f5f0e8]">
                      Design Development Length (<InlineMath math="L_d" />)
                    </h5>
                    <div className="p-3 bg-black/40 rounded-lg border border-white/10 text-center">
                      <BlockMath math="L_d = \frac{\phi \, \sigma_s}{4 \tau_{bd}} = \frac{0.87 f_y \cdot \phi}{4 \tau_{bd}}" />
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-neutral-300">
                    <p><strong>Where:</strong></p>
                    <ul className="text-[11px] space-y-0.5 font-mono">
                      <li><InlineMath math="\phi" /> = Nominal diameter of the bar (mm)</li>
                      <li><InlineMath math="\sigma_s = 0.87 f_y" /> = Design stress in steel at ultimate collapse</li>
                      <li><InlineMath math="\tau_{bd}" /> = Design bond stress (with 1.6 &amp; 1.25 factors included)</li>
                    </ul>
                  </div>

                  <div className="p-2 bg-white/10 rounded text-[11px] text-amber-200">
                    <strong>Working Stress Method (WSM) Counterpart:</strong>
                    <div className="font-mono text-center mt-1">
                      <InlineMath math="L_d = \frac{\sigma_{st} \cdot \phi}{4 \tau_{bd}}" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Table of Ld values for common combinations */}
              <div className="space-y-2">
                <span className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                  Standard Development Length Multiples (<InlineMath math="L_d" /> in terms of <InlineMath math="\phi" />)
                </span>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-center border-collapse border border-[#cdc0aa]">
                    <thead>
                      <tr className="bg-[#5a4030] text-[#f5f0e8]">
                        <th className="p-2 border border-[#7a5a40] text-left">Steel Grade</th>
                        <th className="p-2 border border-[#7a5a40]">Condition</th>
                        <th className="p-2 border border-[#7a5a40]">M20</th>
                        <th className="p-2 border border-[#7a5a40]">M25</th>
                        <th className="p-2 border border-[#7a5a40]">M30</th>
                        <th className="p-2 border border-[#7a5a40]">M35</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono">
                      <tr className="bg-white hover:bg-neutral-50">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans font-bold text-[#3a2a1a]">Fe 250 (Mild Steel)</td>
                        <td className="p-2 border border-[#cdc0aa] text-neutral-600 font-sans text-[11px]">Tension</td>
                        <td className="p-2 border border-[#cdc0aa]">45.3 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">38.8 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">36.3 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">32.0 φ</td>
                      </tr>
                      <tr className="bg-amber-50/50 hover:bg-amber-100/50 font-bold">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans text-amber-950">Fe 415 (HYSD / TMT)</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900 font-sans text-[11px]">Tension</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">47.0 φ</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">40.3 φ</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">37.6 φ</td>
                        <td className="p-2 border border-[#cdc0aa] text-amber-900">33.2 φ</td>
                      </tr>
                      <tr className="bg-white hover:bg-neutral-50 font-bold">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans text-[#3a2a1a]">Fe 500 (HYSD / TMT)</td>
                        <td className="p-2 border border-[#cdc0aa] text-neutral-600 font-sans text-[11px]">Tension</td>
                        <td className="p-2 border border-[#cdc0aa]">56.6 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">48.5 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">45.3 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">40.0 φ</td>
                      </tr>
                      <tr className="bg-green-50/50 hover:bg-green-100/50">
                        <td className="p-2 border border-[#cdc0aa] text-left font-sans text-green-950 font-bold">Fe 415 in Compression</td>
                        <td className="p-2 border border-[#cdc0aa] text-green-800 font-sans text-[11px]">Compression</td>
                        <td className="p-2 border border-[#cdc0aa]">37.6 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">32.2 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">30.1 φ</td>
                        <td className="p-2 border border-[#cdc0aa]">26.6 φ</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 5: Anchorage of Reinforcement (Bends & Hooks) */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">5</span>
              Anchorage of Reinforcement: Bends &amp; Hooks (IS 456 Clause 26.2.2)
            </h4>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-4 shadow-sm">
              <div className="space-y-1">
                <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  Clause 26.2.2.1: Equivalent Anchorage Value of Bends &amp; Hooks
                </span>
                <p className="text-xs text-[#5a4030]">
                  When straight embedment length is restricted by member boundary geometry, standard bends and hooks are formed at bar ends to supply equivalent development length:
                </p>
              </div>

              {/* Codal rules cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] text-center space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#8a6a50]">45° Bend</span>
                  <div className="text-base font-bold text-[#3a2a1a] font-mono">4 φ</div>
                  <p className="text-[11px] text-[#5a4030]">Anchorage value = 4 times bar diameter per 45° bend</p>
                </div>
                <div className="p-3 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] text-center space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-800">90° Standard Bend</span>
                  <div className="text-base font-bold text-amber-900 font-mono">8 φ</div>
                  <p className="text-[11px] text-[#5a4030]">2 × 4φ = 8φ equivalent anchorage value</p>
                </div>
                <div className="p-3 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] text-center space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#8a6a50]">135° Bend</span>
                  <div className="text-base font-bold text-[#3a2a1a] font-mono">12 φ</div>
                  <p className="text-[11px] text-[#5a4030]">3 × 4φ = 12φ equivalent anchorage value</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 text-center space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-950">180° Standard Hook</span>
                  <div className="text-base font-bold text-red-700 font-mono">16 φ (Max)</div>
                  <p className="text-[11px] text-amber-950">4 × 4φ = 16φ (Maximum credit allowed by IS 456)</p>
                </div>
              </div>

              {/* Figure 3: Bends & Hooks Detailing SVG */}
              <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3a2a1a]">
                    Figure 3: Standard Bends &amp; Hooks Anchorage Detailing (IS 456 Clause 26.2.2 &amp; Figure 9)
                  </span>
                  <span className="text-[10px] text-[#8a6a50] font-mono bg-white px-2 py-0.5 rounded border border-[#e2d8c3]">
                    Codal Geometry
                  </span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-[#e2d8c3] flex justify-center overflow-x-auto">
                  <svg viewBox="0 0 760 260" className="w-full max-w-[740px] text-xs font-sans select-none">
                    <defs>
                      <marker id="hookDim" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 2 L 10 5 L 0 8 z" fill="#3a2a1a" />
                      </marker>
                    </defs>

                    {/* Left: 90 Degree Standard Bend */}
                    <g transform="translate(20, 20)">
                      <rect x="0" y="0" width="340" height="220" rx="8" fill="#faf6f0" stroke="#d5c7b3" strokeWidth="1" />
                      <text x="170" y="24" textAnchor="middle" fontWeight="bold" fill="#3a2a1a" fontSize="13">
                        (a) Standard 90° Bend
                      </text>

                      {/* Bar path: Horizontal to vertical */}
                      <path d="M 30 150 L 190 150 A 40 40 0 0 0 230 110 L 230 45" fill="none" stroke="#475569" strokeWidth="16" strokeLinecap="square" />
                      <path d="M 30 150 L 190 150 A 40 40 0 0 0 230 110 L 230 45" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="square" />

                      {/* Bend internal radius */}
                      <circle cx="190" cy="110" r="3" fill="#dc2626" />
                      <line x1="190" y1="110" x2="160" y2="135" stroke="#dc2626" strokeWidth="1.5" />
                      <text x="135" y="125" fill="#dc2626" fontWeight="bold" fontSize="11">r = k·φ</text>

                      {/* Straight extension beyond bend */}
                      <line x1="250" y1="110" x2="250" y2="45" stroke="#3a2a1a" strokeWidth="1.5" markerStart="url(#hookDim)" markerEnd="url(#hookDim)" />
                      <text x="290" y="80" textAnchor="middle" fill="#3a2a1a" fontWeight="bold" fontSize="11">
                        ≥ 4 φ
                      </text>
                      <text x="290" y="95" textAnchor="middle" fill="#8a6a50" fontSize="9">
                        Straight End
                      </text>

                      {/* Anchorage Value */}
                      <rect x="25" y="175" width="290" height="32" rx="4" fill="#fef3c7" stroke="#f59e0b" />
                      <text x="170" y="195" textAnchor="middle" fill="#92400e" fontWeight="bold" fontSize="11">
                        Equivalent Anchorage Value = 8 φ (2 × 4φ)
                      </text>
                    </g>

                    {/* Right: 180 Degree Standard Hook */}
                    <g transform="translate(390, 20)">
                      <rect x="0" y="0" width="350" height="220" rx="8" fill="#faf6f0" stroke="#d5c7b3" strokeWidth="1" />
                      <text x="175" y="24" textAnchor="middle" fontWeight="bold" fill="#3a2a1a" fontSize="13">
                        (b) Standard 180° Hook (U-Type)
                      </text>

                      {/* Hook path */}
                      <path d="M 30 150 L 170 150 A 45 45 0 0 0 260 150 A 45 45 0 0 0 215 105 L 130 105" fill="none" stroke="#475569" strokeWidth="16" strokeLinecap="square" />
                      <path d="M 30 150 L 170 150 A 45 45 0 0 0 260 150 A 45 45 0 0 0 215 105 L 130 105" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="square" />

                      {/* Bend internal radius k*phi */}
                      <circle cx="215" cy="150" r="3" fill="#dc2626" />
                      <line x1="215" y1="150" x2="215" y2="105" stroke="#dc2626" strokeWidth="1.5" />
                      <text x="225" y="132" fill="#dc2626" fontWeight="bold" fontSize="11">k·φ</text>

                      {/* Extension 4*phi */}
                      <line x1="215" y1="85" x2="130" y2="85" stroke="#3a2a1a" strokeWidth="1.5" markerStart="url(#hookDim)" markerEnd="url(#hookDim)" />
                      <text x="172" y="75" textAnchor="middle" fill="#3a2a1a" fontWeight="bold" fontSize="11">
                        ≥ 4 φ (Straight extension)
                      </text>

                      {/* Anchorage Value */}
                      <rect x="25" y="175" width="300" height="32" rx="4" fill="#fee2e2" stroke="#ef4444" />
                      <text x="175" y="195" textAnchor="middle" fill="#b91c1c" fontWeight="bold" fontSize="11">
                        Equivalent Anchorage Value = 16 φ (Max IS 456 Limit)
                      </text>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Key Codal Requirements for Bends & Hooks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-1.5">
                  <strong className="text-[#3a2a1a] block text-xs">Internal Bend Diameter (<InlineMath math="k \phi" />):</strong>
                  <ul className="list-disc list-inside space-y-1 text-[#5a4030]">
                    <li><strong>Mild Steel (Fe 250):</strong> Internal bend radius <InlineMath math="r = 2\phi" /> (<InlineMath math="k = 2" />), or internal diameter <InlineMath math="4\phi" />.</li>
                    <li><strong>Cold Worked Deformed Bars (HYSD / TMT):</strong> Internal bend radius <InlineMath math="r = 4\phi" /> (<InlineMath math="k = 4" />), or internal diameter <InlineMath math="8\phi" /> to prevent concrete bearing crushing inside the bend.</li>
                    <li><strong>Straight Extension:</strong> The length of the straight bar beyond the end of the curved portion shall not be less than <InlineMath math="4\phi" />.</li>
                  </ul>
                </div>

                <div className="p-3 bg-red-50/60 rounded-xl border border-red-200 space-y-1.5">
                  <strong className="text-red-950 block text-xs">Mandatory Compression Restriction:</strong>
                  <p className="text-red-900 leading-relaxed">
                    <strong>Hooks and bends are NOT recognized to contribute to the development length of bars in compression</strong> (IS 456 Clause 26.2.2.2).
                  </p>
                  <p className="text-[11px] text-red-800 leading-relaxed">
                    Under compression, bends produce outward lateral bursting pressure and tend to straighten or kick out against thin covers. Therefore, bars in compression must be anchored entirely through <strong>straight embedment length</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 6: Check for Development Length at Simple Supports */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">6</span>
              Development Length Verification at Simple Supports (Clause 26.2.3.3)
            </h4>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-4 shadow-sm">
              <div className="space-y-1">
                <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  Clause 26.2.3.3: Confinement by Compressive Support Reactions
                </span>
                <p className="text-xs text-[#5a4030]">
                  At simple supports and points of inflection, the positive moment flexural tension reinforcement must be limited in diameter to ensure safety against premature bond pull-out before shear/flexural capacity is realized:
                </p>
              </div>

              {/* Mathematical Equation Card */}
              <div className="p-4 bg-[#3a2a1a] text-[#f5f0e8] rounded-xl text-center space-y-2 shadow-md">
                <div className="text-[10px] text-amber-300 font-mono uppercase tracking-wider">
                  IS 456:2000 Clause 26.2.3.3 General Equation
                </div>
                <BlockMath math="L_d \le \frac{M_1}{V} + L_0" />
                <div className="text-xs text-neutral-300">
                  When ends of reinforcement are <strong>confined by a compressive reaction</strong> (e.g. simple support):
                </div>
                <div className="p-2.5 bg-black/40 rounded-lg border border-amber-400/40 font-mono text-amber-300 text-sm font-bold">
                  <BlockMath math="L_d \le 1.3 \frac{M_1}{V} + L_0" />
                </div>
              </div>

              {/* Figure 4: Support Anchorage & Compressive Reaction SVG */}
              <div className="p-4 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3a2a1a]">
                    Figure 4: Development Length at Simple Support with Compressive Reaction Confinement
                  </span>
                  <span className="text-[10px] text-[#8a6a50] font-mono bg-white px-2 py-0.5 rounded border border-[#e2d8c3]">
                    IS 456 Clause 26.2.3.3 &amp; Figure 11
                  </span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-[#e2d8c3] flex justify-center overflow-x-auto">
                  <svg viewBox="0 0 760 280" className="w-full max-w-[740px] text-xs font-sans select-none">
                    <defs>
                      <marker id="supReaction" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c" />
                      </marker>
                      <marker id="supDim" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 2 L 10 5 L 0 8 z" fill="#3a2a1a" />
                      </marker>
                    </defs>

                    {/* Beam Profile */}
                    <path d="M 40 40 L 720 40 L 720 200 L 220 200 L 220 270 L 40 270 Z" fill="#faf6f0" stroke="#64748b" strokeWidth="2" />
                    
                    {/* Support Block (Column / Wall) */}
                    <rect x="40" y="200" width="180" height="70" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                    <text x="130" y="240" textAnchor="middle" fill="#334155" fontWeight="bold" fontSize="13">
                      SUPPORT (Width = bs)
                    </text>

                    {/* Support centerline */}
                    <line x1="130" y1="20" x2="130" y2="275" stroke="#9333ea" strokeWidth="1.5" strokeDasharray="5,3" />
                    <text x="135" y="32" fill="#9333ea" fontWeight="bold" fontSize="10">Center of Support</text>

                    {/* Face of support */}
                    <line x1="220" y1="20" x2="220" y2="230" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4,4" />
                    <text x="225" y="32" fill="#dc2626" fontWeight="bold" fontSize="10">Face of Support</text>

                    {/* Compressive Reaction Arrows (Confinement) */}
                    {[70, 100, 130, 160, 190].map((rx) => (
                      <line key={rx} x1={rx} y1="260" x2={rx} y2="205" stroke="#b91c1c" strokeWidth="2" markerEnd="url(#supReaction)" />
                    ))}
                    <text x="130" y="195" textAnchor="middle" fill="#b91c1c" fontWeight="bold" fontSize="11">
                      Compressive Support Reaction (R = V) → 30% Bonus!
                    </text>

                    {/* Bottom Tension Reinforcement Bar */}
                    <rect x="55" y="175" width="665" height="12" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
                    {/* End 90 degree hook/bend */}
                    <path d="M 55 175 L 55 120" stroke="#0f172a" strokeWidth="10" strokeLinecap="square" />

                    {/* Dimensions bs, L0, Ld */}
                    {/* Support width bs */}
                    <line x1="40" y1="272" x2="220" y2="272" stroke="#3a2a1a" strokeWidth="1.5" markerStart="url(#supDim)" markerEnd="url(#supDim)" />
                    <text x="130" y="268" textAnchor="middle" fill="#3a2a1a" fontSize="10" fontWeight="bold">bs</text>

                    {/* L0: Anchorage beyond center of support */}
                    <line x1="55" y1="150" x2="130" y2="150" stroke="#047857" strokeWidth="2" markerStart="url(#supDim)" markerEnd="url(#supDim)" />
                    <text x="92" y="142" textAnchor="middle" fill="#047857" fontWeight="bold" fontSize="11">L0</text>

                    {/* Development length check */}
                    <line x1="130" y1="100" x2="550" y2="100" stroke="#b91c1c" strokeWidth="2" markerStart="url(#supDim)" markerEnd="url(#supDim)" />
                    <text x="340" y="90" textAnchor="middle" fill="#b91c1c" fontWeight="bold" fontSize="12">
                      Permissible Ld ≤ 1.3·(M1 / V) + L0
                    </text>

                    {/* Callouts */}
                    <rect x="250" y="125" width="450" height="45" rx="6" fill="#fdfbf7" stroke="#cbd5e1" />
                    <text x="260" y="143" fill="#3a2a1a" fontSize="11" fontWeight="bold">
                      M1 = Moment of resistance assuming all tension steel stressed to 0.87 fy
                    </text>
                    <text x="260" y="158" fill="#5a4030" fontSize="10">
                      V = Factored shear force at section &bull; L0 = Anchorage value beyond center of support
                    </text>
                  </svg>
                </div>
              </div>

              {/* Detailed Breakdown of Parameters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-[#fcf8f2] rounded-xl border border-[#cdc0aa] space-y-2">
                  <h5 className="font-bold text-xs text-[#3a2a1a] uppercase tracking-wide">
                    Parameter Definitions:
                  </h5>
                  <ul className="space-y-1.5 text-[#5a4030]">
                    <li>
                      <strong><InlineMath math="M_1" />:</strong> Moment of resistance of the section assuming all tension reinforcement to be stressed to <InlineMath math="0.87 f_y" />:
                      <div className="my-1 p-1 bg-white rounded border border-[#e2d8c3] text-center font-mono">
                        <InlineMath math="M_1 = 0.87 f_y A_{st} \left(d - 0.42 x_u\right)" />
                      </div>
                    </li>
                    <li>
                      <strong><InlineMath math="V" />:</strong> Factored design shear force at the critical support section.
                    </li>
                    <li>
                      <strong><InlineMath math="L_0" />:</strong> Sum of the anchorage length beyond the center of the support and the equivalent anchorage value of any standard hook or bend. At a point of inflection, <InlineMath math="L_0 \le \max(d, 12\phi)" />.
                    </li>
                  </ul>
                </div>

                <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-300 space-y-2">
                  <h5 className="font-bold text-xs text-amber-950 uppercase tracking-wide flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                    Physical Rationale for 30% Confinement Factor:
                  </h5>
                  <p className="text-amber-900 leading-relaxed text-[11px]">
                    Why does IS 456 allow <InlineMath math="M_1/V" /> to be multiplied by <strong>1.30</strong>?
                  </p>
                  <p className="text-[#5a4030] leading-relaxed text-[11px]">
                    At simple supports resting on columns, walls, or pier bearings, the <strong>upward vertical reaction force (<InlineMath math="R = V" />)</strong> induces severe transverse vertical compression across the bottom concrete cover and bar perimeter.
                  </p>
                  <p className="text-[#5a4030] leading-relaxed text-[11px]">
                    This vertical compressive clamping stress suppresses longitudinal tension split cracking along the bars, drastically boosting local bond stiffness and delaying pullout failure.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 7: Splicing and Lapping of Reinforcement (Clause 26.2.5) */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">7</span>
              Splicing and Lapping of Bars (IS 456 Clause 26.2.5)
            </h4>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-4 shadow-sm">
              <p className="text-xs text-[#5a4030]">
                When structural member lengths exceed standard commercial manufacturing bar lengths (<InlineMath math="\approx 12\text{ m}" />), reinforcing bars must be spliced. Force is transferred from one bar to another through the surrounding concrete via shear bond:
              </p>

              {/* Lap Length Formulation Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] space-y-2">
                  <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wide block">
                    1. Flexural Tension Lap
                  </span>
                  <div className="p-2 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg text-center font-mono">
                    <BlockMath math="L_{\text{lap}} = \max(L_d, \, 30\phi)" />
                  </div>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    For bars subjected to flexural tension (beams &amp; slabs). Stagger splices along span.
                  </p>
                </div>

                <div className="p-3.5 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] space-y-2">
                  <span className="text-[10px] uppercase font-bold text-red-800 tracking-wide block">
                    2. Direct Tension Lap
                  </span>
                  <div className="p-2 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg text-center font-mono">
                    <BlockMath math="L_{\text{lap}} = \max(2L_d, \, 30\phi)" />
                  </div>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    For tie members in trusses, water tank walls, and cylindrical shells. Hooks are mandatory at both ends.
                  </p>
                </div>

                <div className="p-3.5 bg-[#fcf8f2] rounded-xl border border-[#e2d8c3] space-y-2">
                  <span className="text-[10px] uppercase font-bold text-green-800 tracking-wide block">
                    3. Compression Lap
                  </span>
                  <div className="p-2 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg text-center font-mono">
                    <BlockMath math="L_{\text{lap}} = \max(L_d, \, 24\phi)" />
                  </div>
                  <p className="text-[11px] text-[#5a4030] leading-relaxed">
                    For column longitudinal bars. Calculated using compressive bond stress (<InlineMath math="1.25\tau_{bd}" />).
                  </p>
                </div>
              </div>

              {/* Codal Lapping Constraints Checklist */}
              <div className="p-4 bg-[#fcf8f2] rounded-xl border border-amber-300 space-y-2">
                <h5 className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                  Mandatory Detailing Rules for Lap Splices (IS 456:2000):
                </h5>
                <ul className="text-xs space-y-1.5 text-[#5a4030] list-disc list-inside">
                  <li>
                    <strong>Unequal Bar Diameters:</strong> When splicing bars of different diameters, the lap length shall be calculated on the basis of the <strong>smaller diameter bar</strong>.
                  </li>
                  <li>
                    <strong>Bar Diameter Limit (<InlineMath math="\phi > 36\text{ mm}" />):</strong> Lap splices <strong>shall NOT be used</strong> for bars larger than <InlineMath math="36\text{ mm}" /> diameter. In such large bars, joints must be formed by <strong>welding or mechanical couplers</strong> (if lapping is unavoidable, an additional spiral cage must surround the lap).
                  </li>
                  <li>
                    <strong>Staggering of Splices:</strong> Splices should be staggered and located away from sections of maximum bending moment. Not more than <strong>50% of the tensile reinforcement</strong> shall be spliced at any one section.
                  </li>
                  <li>
                    <strong>Stagger Distance:</strong> The center-to-center distance between adjacent staggered laps shall not be less than <InlineMath math="1.3 \times L_{\text{lap}}" />.
                  </li>
                  <li>
                    <strong>Transverse Stirrup Binding:</strong> Closed transverse stirrups of diameter not less than <InlineMath math="0.25\phi" /> and spacing not exceeding <InlineMath math="200\text{ mm}" /> must be provided over the entire lap length to prevent cover spalling.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* SECTION 8: Step-by-Step Bond & Anchorage Verification Workflow */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[#3a2a1a] border-b border-[#e2d8c3] pb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#3a2a1a] text-xs text-[#f5f0e8]">8</span>
              Step-by-Step Bond &amp; Anchorage Verification Workflow (IS 456 Checklist)
            </h4>

            <div className="p-4 bg-white rounded-xl border border-[#cdc0aa] space-y-3 shadow-sm">
              <span className="font-bold text-xs uppercase tracking-wide text-[#3a2a1a]">
                Standard Design Office Procedure
              </span>
              <ol className="text-xs space-y-2.5 text-[#5a4030] list-decimal list-inside">
                <li>
                  <strong>Identify Grade &amp; Bar Type:</strong> Retrieve baseline <InlineMath math="\tau_{bd}" /> from Table for concrete grade (<InlineMath math="f_{ck}" />). Apply <InlineMath math="\times 1.6" /> for HYSD/TMT bars and <InlineMath math="\times 1.25" /> for compression bars.
                </li>
                <li>
                  <strong>Compute Design Development Length (<InlineMath math="L_d" />):</strong> Calculate <InlineMath math="L_d = \frac{0.87 f_y \phi}{4 \tau_{bd}}" /> for each bar size used in tension and compression.
                </li>
                <li>
                  <strong>Provide Straight Embedment or Anchorage Bends:</strong> Check available embedment length. If space is limited, provide a standard <InlineMath math="90^\circ" /> bend (<InlineMath math="8\phi" />) or standard <InlineMath math="180^\circ" /> hook (<InlineMath math="16\phi" />) with <InlineMath math="\ge 4\phi" /> extension. Ensure no hooks are credited in compression.
                </li>
                <li>
                  <strong>Verify Simple Support Diameter Limit:</strong> Check <InlineMath math="L_d \le 1.3 \frac{M_1}{V} + L_0" /> at support centerline. If this check fails, either reduce the bar diameter <InlineMath math="\phi" /> (using smaller bars with equal area) or increase <InlineMath math="L_0" /> by adding a bend/hook.
                </li>
                <li>
                  <strong>Detail Lap Splices:</strong> For continuous beams, ensure lap lengths exceed <InlineMath math="\max(L_d, 30\phi)" /> in tension and <InlineMath math="\max(L_d, 24\phi)" /> in compression. Stagger laps by at least <InlineMath math="1.3 L_{\text{lap}}" /> and never splice within maximum moment zones.
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* SUBTOPIC: LIMIT STATE OF SERVICEABILITY */}
        <hr className="border-[#d8cebb]" />
        <ServiceabilityLSMSection />
      </section>

      {/* Chapter 4: Reinforcement Detailing */}
      <section id="chapter-4" className="space-y-8 pt-6 border-t-2 border-[#d8cebb]">
        <ReinforcementDetailingSection />
      </section>

      {/* Chapter 5: Slabs */}
      <section id="chapter-5" className="space-y-8 pt-6 border-t-2 border-[#d8cebb]">
        <SlabChapterSection />
      </section>

      {/* Chapter 6: LIMIT STATE OF COLLAPSE: COMPRESSION */}
      <section id="chapter-6" className="space-y-8 pt-6 border-t-2 border-[#d8cebb]">
        <CompressionChapterSection />
      </section>

      {/* Chapter 7: FOOTINGS */}
      <section id="chapter-7" className="space-y-8 pt-6 border-t-2 border-[#d8cebb]">
        <FootingsChapterSection />
      </section>

      {/* Chapter 8: STAIRCASE */}
      <section id="chapter-8" className="space-y-8 pt-6 border-t-2 border-[#d8cebb]">
        <StaircaseChapterSection />
      </section>

      {/* Chapter 9: EARTHQUAKE RESISTANT BUILDINGS & DUCTILE DETAILING */}
      <section id="chapter-9" className="space-y-8 pt-6 border-t-2 border-[#d8cebb]">
        <EarthquakeDuctileChapterSection />
      </section>

      {/* End of Chapters Reference Banner */}
      <div className="p-5 bg-[#fcfaf7] border border-[#d8cebb] rounded-xl text-center space-y-1.5 shadow-xs">
        <p className="text-xs font-bold text-amber-950 uppercase tracking-wider">
          Complete IS 456:2000, IS 1893:2016 &amp; IS 13920:2016 Reinforced Concrete Curriculum
        </p>
        <p className="text-[11px] text-[#7a5a3a]">
          Chapters 1 through 9 comprehensively cover Introduction, WSM, LSM, Reinforcement Detailing, Slabs, Limit State of Collapse: Compression (Columns), Footings &amp; Foundations, Staircases, and Earthquake Resistant Buildings &amp; Ductile Detailing.
        </p>
      </div>

      <div className="pt-8 text-[10px] text-[#9a7a58] text-center italic border-t border-[#d8cebb]">
        IS 456 RCC Design Standard Reference
      </div>
    </div>
  );
};

export default Textbook;
