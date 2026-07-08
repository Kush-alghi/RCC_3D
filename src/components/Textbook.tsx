import { BookOpen, Scale, ShieldCheck, Activity, Zap, Anchor, Table, ChevronRight, Layout } from 'lucide-react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const Textbook = () => {
  return (
    <div 
      className="h-full overflow-y-auto custom-scrollbar max-w-4xl mx-auto w-full px-6 sm:px-10 py-8 space-y-10 bg-transparent text-[#3a2a1a]"
      style={{ fontFamily: 'Georgia, serif' }}
    >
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
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-700" />
          Chapter 3: Limit State Method (LSM)
        </h2>

        <div className="space-y-6 text-sm text-[#5a4030]">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-xs">
              <strong>Collapse:</strong> Strength, Stability.
            </div>
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs">
              <strong>Serviceability:</strong> Deflection, Cracking.
            </div>
          </div>
          <div className="p-3 bg-white/50 border border-[#cdc0aa] rounded-lg text-xs">
            <p className="font-bold">Partial Safety Factors:</p>
            <p>Concrete: 1.5 | Steel: 1.15</p>
          </div>
        </div>
      </section>

      {/* Chapter 4 */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          Chapter 4: Flexural Behavior
        </h2>

        <div className="space-y-6 text-sm text-[#5a4030]">
          <div className="space-y-3">
            <div className="p-3 bg-green-50/50 border border-green-200 rounded-lg text-xs">
              <strong>SRURS:</strong> Steel yields first. Ductile.
            </div>
            <div className="p-3 bg-red-50/50 border border-red-200 rounded-lg text-xs">
              <strong>Over-Reinforced:</strong> Concrete crushes first. Brittle. (Prohibited)
            </div>
          </div>
          <div className="bg-[#3a2a1a] text-[#f5f0e8] p-5 rounded-xl space-y-3 shadow-xl">
            <p className="text-[10px] opacity-70 underline">Neutral Axis Depth</p>
            <BlockMath math="x_u = \frac{0.87 f_y A_{st}}{0.36 f_{ck} b}" />
          </div>
        </div>
      </section>

      {/* Chapter 5 */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-amber-700" />
          Chapter 5: Shear, Torsion and Bond
        </h2>
        <div className="space-y-4 text-xs text-[#5a4030]">
          <div className="p-3 bg-red-50/50 border border-red-100 rounded-lg">
             <p className="font-bold mb-1 uppercase text-[10px]">Nominal Shear Stress</p>
             <BlockMath math="\tau_v = \frac{V_u}{bd}" />
          </div>
          <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-lg">
             <p className="font-bold mb-1 uppercase text-[10px]">Development Length</p>
             <BlockMath math="L_d = \frac{\phi \sigma_s}{4 \tau_{bd}}" />
          </div>
        </div>
      </section>

      {/* Chapter 6 */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
          <Activity className="w-6 h-6 text-indigo-700" />
          Chapter 6: Serviceability
        </h2>
        <div className="space-y-3 text-xs text-[#5a4030]">
          <p className="p-2 bg-indigo-50/40 border border-indigo-100 rounded italic">
            L/d limits: Cantilever=7, Simply Supported=20, Continuous=26.
          </p>
          <div className="grid grid-cols-3 gap-1 text-[9px] text-center">
             <div className="bg-white/50 p-1 border rounded">Mild: 0.3mm</div>
             <div className="bg-white/50 p-1 border rounded">Mod: 0.2mm</div>
             <div className="bg-white/50 p-1 border rounded">Sev: 0.1mm</div>
          </div>
        </div>
      </section>

      {/* Chapter 7 */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-700" />
          Chapter 7: Slabs
        </h2>
        <div className="space-y-4 text-xs text-[#5a4030]">
          <p>One-Way (ly/lx &gt; 2) vs Two-Way (ly/lx ≤ 2).</p>
          <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-lg">
             Main steel required in both directions for two-way slabs. Min steel: 0.12% for HYSD.
          </div>
        </div>
      </section>

      {/* Chapter 8 */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#3a2a1a] flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-amber-800" />
          Chapter 8: Staircases
        </h2>
        <div className="space-y-4 text-xs text-[#5a4030]">
          <p>Dog-legged stairs are designed as one-way waist slabs.</p>
          <div className="p-3 bg-red-50/40 border border-red-100 rounded-lg space-y-3">
             <p className="font-bold text-red-900 border-b mb-1 uppercase text-[10px]">Re-entrant Corner Rule</p>
             <div className="flex flex-col md:flex-row items-center gap-4">
                <p className="text-[9px] flex-1 italic text-red-800 leading-tight">
                  At the junction of two flights, tension reinforcement must cross and continue into the compression zone. 
                  <span className="block mt-1 font-bold">WRONG: Bending reinforcement along the corner as it will "pull out" of concrete.</span>
                </p>
                <svg viewBox="0 0 120 100" className="w-full max-w-[120px] bg-white rounded border border-red-200">
                  {/* Waist slab shape */}
                  <path d="M10,80 L60,80 L100,40 L110,40" fill="none" stroke="#e2e8f0" strokeWidth="20" strokeLinejoin="round" />
                  
                  {/* Correct Reinforcement */}
                  <path d="M10,85 L65,85 L65,70 L105,30" fill="none" stroke="#059669" strokeWidth="2.5" />
                  <path d="M110,45 L55,45 L55,60 L15,95" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="2,1" />
                  
                  {/* Junction crossing highlight */}
                  <circle cx="60" cy="80" r="10" fill="none" stroke="#059669" strokeWidth="1" strokeDasharray="2,2" />
                  <text x="60" y="95" fontSize="8" textAnchor="middle" fill="#059669" fontWeight="bold">Cross & Anchor</text>
                  
                  {/* Labels */}
                  <text x="15" y="20" fontSize="7" fill="#ef4444" fontWeight="bold">CORRECT DETAIL</text>
                </svg>
             </div>
          </div>
        </div>
      </section>

      {/* Module 10: Reinforcement Detailing */}
      <section className="space-y-8 pt-6 border-t-2 border-[#d8cebb]">
        <h2 className="text-2xl font-black text-[#3a2a1a] flex items-center gap-3 uppercase tracking-tighter">
          <Zap className="w-8 h-8 text-amber-500" />
          Module 10: Reinforcement Detailing
        </h2>

        {/* 10.1 Requirements */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <ChevronRight className="w-5 h-5 text-amber-600" /> 
            10.1 Requirements for Good Detailing
          </h3>
          <p className="text-xs italic text-[#7a5a30]">
            The integrity of RCC relies on the "Bond" between steel and concrete. Detailing translates design into a constructible and safe reality.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/60 border border-[#cdc0aa] rounded-xl space-y-3">
              <p className="font-bold text-[10px] uppercase text-amber-900 flex items-center gap-1">
                Min. Horizontal Spacing (Cl. 26.3.1)
              </p>
              <ul className="text-[10px] space-y-1 list-disc list-inside opacity-80">
                <li>Diameter of bar (<InlineMath math="\phi" />)</li>
                <li>Diagonal size if unequal bars</li>
                <li>Max Aggregate size + 5mm</li>
              </ul>
            </div>
            <div className="p-4 bg-white/60 border border-[#cdc0aa] rounded-xl space-y-3">
              <p className="font-bold text-[10px] uppercase text-amber-900 flex items-center gap-1">
                Min. Vertical Spacing (Cl. 26.3.2)
              </p>
              <ul className="text-[10px] space-y-1 list-disc list-inside opacity-80">
                <li>15 mm minimum</li>
                <li>2/3 of Max Aggregate size</li>
                <li>Diameter of the largest bar</li>
              </ul>
            </div>
          </div>

          <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-xl">
             <p className="text-[10px] font-bold text-amber-900 mb-2 uppercase">Crack Control Spacing (Table 15)</p>
             <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-bold">
                <div className="p-2 bg-white rounded border border-amber-100">Fe 250<br/><span className="text-amber-600">300mm</span></div>
                <div className="p-2 bg-white rounded border border-amber-100">Fe 415<br/><span className="text-amber-600">180mm</span></div>
                <div className="p-2 bg-white rounded border border-amber-100">Fe 500<br/><span className="text-amber-600">150mm</span></div>
             </div>
          </div>

          <div className="p-4 bg-white border border-amber-100 rounded-xl flex flex-col md:flex-row items-center gap-6 shadow-sm">
             <div className="w-full md:w-1/2 space-y-2">
                <p className="text-[10px] font-bold text-amber-900 border-b pb-1 uppercase italic">Side Face (Skin) Reinforcement (Cl. 26.5.1.3)</p>
                <p className="text-[9px] text-[#5a4030] leading-relaxed">
                  Required when beam depth <span className="font-bold underline text-red-700">exceeds 750mm</span>. 
                  Provide <span className="font-bold">0.1%</span> of web area, distributed equally on both faces at spacing ≤ 300mm.
                </p>
             </div>
             <svg viewBox="0 0 160 160" className="w-full max-w-[140px] bg-slate-50 border border-amber-50 rounded-lg">
                <rect x="40" y="20" width="80" height="120" fill="#e2e8f0" stroke="#94a3b8" />
                {/* Main reinforcement */}
                <circle cx="50" cy="30" r="4" fill="#1e293b" />
                <circle cx="110" cy="30" r="4" fill="#1e293b" />
                <circle cx="50" cy="130" r="4" fill="#ef4444" />
                <circle cx="110" cy="130" r="4" fill="#ef4444" />
                <circle cx="80" cy="130" r="4" fill="#ef4444" />
                
                {/* Skin Reinforcement */}
                <circle cx="40" cy="60" r="2.5" fill="#0ea5e9" />
                <circle cx="40" cy="90" r="2.5" fill="#0ea5e9" />
                <circle cx="120" cy="60" r="2.5" fill="#0ea5e9" />
                <circle cx="120" cy="90" r="2.5" fill="#0ea5e9" />
                
                {/* Dimension */}
                <line x1="135" y1="20" x2="135" y2="140" stroke="#64748b" strokeWidth="1" />
                <text x="142" y="85" fontSize="8" fill="#64748b" transform="rotate(90, 142, 85)" fontWeight="bold">D &gt; 750mm</text>
                <text x="125" y="75" fontSize="6" fill="#0ea5e9" fontWeight="bold">Skin Rein.</text>
             </svg>
          </div>
        </div>

        {/* 10.2 Nominal Cover */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <ShieldCheck className="w-5 h-5 text-emerald-600" /> 
            10.2 Nominal Cover (IS 456 Cl. 26.4)
          </h3>
          <p className="text-xs text-[#5a4030]">
            Nominal cover is the design depth of concrete surrounding the outermost steel (including stirrups).
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-[9px] border-collapse bg-white rounded-lg overflow-hidden shadow-sm">
              <thead className="bg-[#3a2a1a] text-[#f5f0e8] uppercase">
                <tr>
                  <th className="p-2 border border-white/20">Exposure Condition</th>
                  <th className="p-2 border border-white/20">Min. Cover (mm)</th>
                </tr>
              </thead>
              <tbody className="text-[#5a4030]">
                <tr className="bg-emerald-50/20">
                  <td className="p-2 border border-[#d8cebb] font-bold italic">Mild</td>
                   <td className="p-2 border border-[#d8cebb] text-center">20</td>
                </tr>
                <tr>
                  <td className="p-2 border border-[#d8cebb] font-bold italic">Moderate</td>
                   <td className="p-2 border border-[#d8cebb] text-center">30</td>
                </tr>
                <tr className="bg-emerald-50/20">
                  <td className="p-2 border border-[#d8cebb] font-bold italic">Severe</td>
                   <td className="p-2 border border-[#d8cebb] text-center">45</td>
                </tr>
                <tr>
                  <td className="p-2 border border-[#d8cebb] font-bold italic">Very Severe</td>
                   <td className="p-2 border border-[#d8cebb] text-center">50</td>
                </tr>
                <tr className="bg-emerald-50/20">
                  <td className="p-2 border border-[#d8cebb] font-bold italic">Extreme</td>
                   <td className="p-2 border border-[#d8cebb] text-center">75</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[8px] font-bold text-center uppercase tracking-tighter">
             <div className="p-2 bg-slate-50 border rounded">Slab: 20mm</div>
             <div className="p-2 bg-slate-50 border rounded">Beam: 25mm</div>
             <div className="p-2 bg-slate-50 border rounded">Column: 40mm</div>
             <div className="p-2 bg-slate-50 border rounded text-emerald-700">Footing: 50mm</div>
          </div>

          <div className="p-4 bg-white border border-emerald-100 rounded-xl flex flex-col md:flex-row items-center gap-6">
             <div className="w-full md:w-1/2 space-y-2">
                <p className="text-[10px] font-bold text-emerald-900 border-b pb-1 uppercase italic">Nominal Cover Visualized</p>
                <p className="text-[9px] text-[#5a4030] leading-relaxed">
                  Cover protects steel from <span className="text-red-700 font-bold">corrosion</span> and <span className="text-orange-700 font-bold">fire</span>. 
                  Measured from the concrete surface to the <span className="underline">outermost</span> surface of reinforcement.
                </p>
             </div>
             <svg viewBox="0 0 200 120" className="w-full max-w-[200px] bg-slate-50 rounded-lg border border-emerald-50">
               {/* Concrete Section */}
               <rect x="20" y="20" width="160" height="80" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
               {/* Main Bar */}
               <circle cx="50" cy="70" r="8" fill="#475569" />
               <circle cx="150" cy="70" r="8" fill="#475569" />
               {/* Stirrup */}
               <rect x="40" y="40" width="120" height="45" rx="4" fill="none" stroke="#475569" strokeWidth="3" />
               
               {/* Dimension lines for Cover */}
               <line x1="20" y1="70" x2="40" y2="70" stroke="#ef4444" strokeWidth="1.5" />
               <line x1="20" y1="65" x2="20" y2="75" stroke="#ef4444" strokeWidth="1" />
               <line x1="40" y1="65" x2="40" y2="75" stroke="#ef4444" strokeWidth="1" />
               <text x="18" y="60" fontSize="8" fill="#ef4444" fontWeight="bold">Nominal Cover</text>
               
               <text x="100" y="112" fontSize="7" textAnchor="middle" fill="#64748b" className="italic italic">Outermost link surface determines nominal cover</text>
             </svg>
          </div>
        </div>

        {/* 10.3 Curtailment */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <Layout className="w-5 h-5 text-blue-600" /> 
            10.3 Curtailment of Flexural Steel
          </h3>
          <div className="p-4 bg-blue-50/30 border border-blue-100 rounded-xl space-y-3">
             <p className="text-[10px] font-bold text-blue-900 uppercase italic">Standard Cut-off Rule (Cl. 26.2.3.1)</p>
             <p className="text-[10px] text-blue-800 leading-relaxed italic">
               Bars must extend beyond the theoretical cut-off point by a distance at least equal to:
               <strong className="block mt-1">Extension <InlineMath math="\ge \max(d, 12\phi)" /></strong>
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-3 bg-white/50 border border-[#d8cebb] rounded-xl shadow-sm text-[9px] space-y-2">
                <p className="font-bold text-blue-900 border-b pb-1">Bottom Steel (Positive Moment)</p>
                <p>• Simply Supported: 1/3 bars must extend to support.</p>
                <p>• Continuous: 1/4 bars must extend to support.</p>
                <p className="font-bold text-blue-800">Embedment <InlineMath math="\ge L_d / 3" /> into support.</p>
             </div>
             <div className="p-3 bg-white/50 border border-[#d8cebb] rounded-xl shadow-sm text-[9px] space-y-2">
                <p className="font-bold text-indigo-900 border-b pb-1">Top Steel (Negative Moment)</p>
                <p>• 1/3 bars must extend past Point of Inflection.</p>
                <p>• Extension <InlineMath math="\ge \max(d, 12\phi, l_n/16)" /> past the point of inflection.</p>
             </div>
          </div>

          <div className="p-4 bg-white border border-blue-100 rounded-xl space-y-3">
             <p className="text-[10px] font-bold text-blue-900 uppercase italic">Curtailment Detail Section (Beam)</p>
             <svg viewBox="0 0 400 120" className="w-full bg-slate-50 rounded-lg border border-blue-50">
               {/* Beam beam */}
               <rect x="0" y="40" width="400" height="40" fill="#e2e8f0" />
               <rect x="0" y="40" width="400" height="40" fill="url(#concrete-pattern)" fillOpacity="0.3" />
               
               {/* Support */}
               <rect x="0" y="80" width="40" height="40" fill="#94a3b8" />
               <rect x="360" y="80" width="40" height="40" fill="#94a3b8" />
               
               {/* Bars */}
               <line x1="20" y1="70" x2="380" y2="70" stroke="#1e293b" strokeWidth="2" /> {/* Bottom continuous */}
               <line x1="100" y1="65" x2="300" y2="65" stroke="#3b82f6" strokeWidth="2.5" /> {/* Curtailment bar */}
               
               {/* Cut-off labels */}
               <line x1="300" y1="55" x2="300" y2="75" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" />
               <text x="305" y="60" fontSize="8" fill="#ef4444" fontWeight="bold">Theoretical Cut-off</text>
               
               {/* Extension dimension */}
               <line x1="300" y1="50" x2="340" y2="50" stroke="#3b82f6" strokeWidth="1" />
               <path d="M340 48 L345 50 L340 52 Z" fill="#3b82f6" />
               <text x="310" y="45" fontSize="7" fill="#3b82f6" fontWeight="bold">Extension ≥ max(d, 12ϕ)</text>
               
               <defs>
                 <pattern id="concrete-pattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                   <circle cx="2" cy="2" r="1" fill="#cbd5e1" />
                   <circle cx="7" cy="8" r="0.5" fill="#cbd5e1" />
                 </pattern>
               </defs>
             </svg>
             <p className="text-[8px] text-blue-800 text-center italic">Curtailment ensures safe transfer of stresses from stopped bar to continuing bars.</p>
          </div>

          <div className="p-4 bg-white border border-blue-100 rounded-xl space-y-3">
             <p className="text-[10px] font-bold text-blue-900 uppercase italic">Slab Reinforcement Detailing (Cl. 26.3.3)</p>
             <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-full md:w-1/3 text-[9px] text-[#5a4030] space-y-2">
                   <p className="font-bold border-b pb-1">One-Way Slab Rules:</p>
                   <p>• Main bars @ spacing ≤ <span className="text-blue-700">min(3d, 300mm)</span>.</p>
                   <p>• Distribution bars @ spacing ≤ <span className="text-blue-700">min(5d, 450mm)</span>.</p>
                   <p>• Top bars curtailed at <span className="font-bold underline">0.1L to 0.3L</span> from support face.</p>
                </div>
                <svg viewBox="0 0 300 100" className="w-full max-w-[300px] bg-white border rounded">
                   <rect x="0" y="40" width="300" height="20" fill="#f1f5f9" />
                   {/* Supports */}
                   <rect x="0" y="60" width="30" height="40" fill="#94a3b8" />
                   <rect x="135" y="60" width="30" height="40" fill="#94a3b8" />
                   <rect x="270" y="60" width="30" height="40" fill="#94a3b8" />
                   
                   {/* Reinforcement */}
                   <line x1="5" y1="55" x2="295" y2="55" stroke="#1e293b" strokeWidth="1.5" /> {/* Bottom bars */}
                   <line x1="110" y1="45" x2="190" y2="45" stroke="#3b82f6" strokeWidth="2" /> {/* Top bar over support */}
                   <text x="150" y="38" fontSize="8" fill="#3b82f6" textAnchor="middle" fontWeight="bold">0.3 L (Negative Steel)</text>
                   <text x="75" y="75" fontSize="8" fill="#64748b" textAnchor="middle">Span L</text>
                </svg>
             </div>
          </div>
        </div>

        {/* 10.4 Shear Detail */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <Activity className="w-5 h-5 text-red-600" /> 
            10.4 Shear Reinforcement Detail
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 bg-red-50/30 border border-red-100 rounded-xl">
                <p className="text-[10px] font-bold text-red-900 mb-2 uppercase">Max Spacing ($s_v$)</p>
                <ul className="text-[9px] space-y-1 italic font-medium">
                  <li>Vertical Stirrups: <InlineMath math="0.75 \times d" /></li>
                  <li>Inclined (<InlineMath math="45^\circ" />): <InlineMath math="1.0 \times d" /></li>
                  <li>Overall Cap: 300 mm</li>
                </ul>
             </div>
             <div className="p-4 bg-red-50/30 border border-red-100 rounded-xl space-y-2">
                <p className="text-[10px] font-bold text-red-900 uppercase">Min. Shear Steel Area</p>
                <div className="bg-white p-2 rounded flex justify-center shadow-inner">
                   <InlineMath math="\frac{A_{sv}}{b \cdot s_v} \ge \frac{0.4}{0.87f_y}" />
                </div>
             </div>
          </div>
          <div className="p-4 bg-white border-2 border-red-200 rounded-xl space-y-4">
             <p className="text-[10px] font-bold text-red-900 uppercase flex items-center gap-2">
               <ShieldCheck className="w-4 h-4" /> Seismic / Ductile Hooks (IS 13920)
             </p>
             <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-full md:w-1/2 space-y-2">
                  <p className="text-[9px] leading-relaxed italic">
                    Transverse ties must terminate in a <strong className="text-red-700">135° hook</strong> to stay engaged after concrete spalling.
                    <br/>Extension beyond bend <InlineMath math="\ge \max(6\phi, 65\text{ mm})" />.
                  </p>
                  <div className="p-2 bg-red-50 rounded border border-red-100 space-y-1">
                    <p className="text-[8px] font-bold text-red-800 uppercase">Beam Confinement Zone</p>
                    <p className="text-[8px] text-red-700 italic">• Length = 2 x Depth from face of column.</p>
                    <p className="text-[8px] text-red-700 italic">• Spacing ≤ min(d/4, 8ϕ_main, 100mm).</p>
                  </div>
                </div>
                <svg viewBox="0 0 160 120" className="w-full max-w-[160px] bg-slate-50 border border-red-100 rounded-lg">
                  {/* Rebar cross section */}
                  <rect x="30" y="30" width="100" height="60" rx="4" fill="none" stroke="#475569" strokeWidth="6" />
                  
                  {/* Hook detail */}
                  <path d="M110 30 L130 10 L120 0" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                  <path d="M50 30 L30 10 L40 0" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                  
                  <circle cx="45" cy="45" r="8" fill="#1e293b" />
                  <circle cx="115" cy="45" r="8" fill="#1e293b" />
                  <circle cx="45" cy="75" r="8" fill="#1e293b" />
                  <circle cx="115" cy="75" r="8" fill="#1e293b" />
                  
                  {/* 135 label */}
                  <text x="135" y="15" fontSize="10" fill="#ef4444" fontWeight="bold">135° Hook</text>
                  <line x1="120" y1="15" x2="115" y2="25" stroke="#ef4444" strokeWidth="1" />
                  
                  {/* Extension label */}
                  <text x="80" y="112" fontSize="7" textAnchor="middle" fill="#64748b" className="italic">Extension min 65mm or 6ϕ</text>
                </svg>
             </div>

             <div className="p-4 bg-white border border-red-100 rounded-xl space-y-3">
                <p className="text-[10px] font-bold text-red-900 uppercase italic">Beam-Column Junction (Ductile Detailing)</p>
                <div className="flex flex-col md:flex-row items-center gap-4">
                   <svg viewBox="0 0 300 120" className="w-full max-w-[300px] bg-white border rounded">
                      {/* Column */}
                      <rect x="0" y="10" width="40" height="100" fill="#f1f5f9" />
                      <rect x="40" y="30" width="260" height="60" fill="#f1f5f9" />
                      
                      {/* Flexural Reinforcement */}
                      <line x1="10" y1="40" x2="290" y2="40" stroke="#1e293b" strokeWidth="2" />
                      <line x1="10" y1="80" x2="290" y2="80" stroke="#1e293b" strokeWidth="2" />
                      
                      {/* Stirrups - Dense in confinement zone */}
                      {[45, 55, 65, 75, 85, 95, 110, 130, 155, 185, 220].map((x, i) => (
                         <line key={i} x1={x} y1={40} x2={x} y2="80" stroke={x < 110 ? "#ef4444" : "#94a3b8"} strokeWidth={x < 110 ? 1.5 : 1} />
                      ))}
                      
                      <line x1="40" y1="100" x2="110" y2="100" stroke="#ef4444" strokeWidth="1" />
                      <text x="75" y="112" fontSize="8" fill="#ef4444" textAnchor="middle" fontWeight="bold">Ductile Zone (2d)</text>
                      
                      {/* Column ties */}
                      {[15, 25, 35, 45, 55, 65, 75, 85, 95].map((y, i) => (
                         <line key={`col-${i}`} x1="5" y1={y} x2="35" y2={y} stroke="#3b82f6" strokeWidth={y > 30 && y < 90 ? 1.5 : 1} />
                      ))}
                   </svg>
                   <div className="text-[9px] text-red-800 space-y-1">
                      <p className="font-bold underline italic">Key Requirement:</p>
                      <p>Stirrups must be <span className="text-red-600 font-bold">closely spaced</span> near the support to resist plastic hinge formation during earthquake loading.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* 10.5 Splicing */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <Layout className="w-5 h-5 text-indigo-600" /> 
            10.5 Splicing of Reinforcement
          </h3>
          <p className="text-[10px] text-indigo-900 bg-indigo-50 border border-indigo-100 p-3 rounded-lg flex items-start gap-2">
            <span className="font-bold underline">LIMIT:</span> Lap splices must NOT be used for bars &gt; 32 mm &phi;. Use mechanical couplers or welding.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 bg-white/60 border border-indigo-100 rounded-xl space-y-3">
                <p className="font-bold text-[10px] uppercase text-indigo-900 border-b border-indigo-50">Tension Lap lengths</p>
                <ul className="text-[9px] space-y-1">
                   <li><strong>Flexural Tension:</strong> <InlineMath math="L_d" /> or 300 mm</li>
                   <li><strong>Direct Tension:</strong> <InlineMath math="2 \times L_d" /> or 300 mm</li>
                </ul>
                <div className="mt-2 p-2 bg-indigo-50 rounded text-[8px] italic">Multiply x 1.4 for top bars or corner bars with low cover.</div>
             </div>
             <div className="p-4 bg-white/60 border border-indigo-100 rounded-xl space-y-3">
                <p className="font-bold text-[10px] uppercase text-indigo-900 border-b border-indigo-50">Compression Lap Lengths</p>
                <p className="text-[9px] leading-relaxed">
                   Shall be equal to the development length (<InlineMath math="L_d" />) in compression, but <strong className="text-indigo-800">never less than <InlineMath math="24\phi" /></strong>.
                </p>
                <div className="p-2 bg-indigo-50 rounded text-[8px] italic">Center-to-center staggered distance $\ge 1.3 \times$ Lap Length.</div>
             </div>
          </div>

          <div className="p-4 bg-white border border-indigo-100 rounded-xl space-y-4 shadow-sm">
             <p className="text-[10px] font-bold text-indigo-900 border-b pb-1 uppercase italic">Proper Lapping & Staggering</p>
             <div className="flex flex-col md:flex-row items-center gap-6">
                <svg viewBox="0 0 320 100" className="w-full max-w-[320px] bg-slate-50 border border-indigo-50 rounded-lg p-2">
                   {/* Bar 1 with Lap */}
                   <line x1="20" y1="30" x2="160" y2="30" stroke="#1e293b" strokeWidth="2.5" />
                   <line x1="120" y1="35" x2="280" y2="35" stroke="#1e293b" strokeWidth="2.5" />
                   <line x1="120" y1="35" x2="115" y2="30" stroke="#1e293b" strokeWidth="1.5" /> {/* Crank */}
                   
                   {/* Bar 2 with Staggered Lap */}
                   <line x1="20" y1="70" x2="100" y2="70" stroke="#4b5563" strokeWidth="2.5" strokeOpacity="0.5" />
                   <line x1="60" y1="75" x2="220" y2="75" stroke="#4b5563" strokeWidth="2.5" strokeOpacity="0.5" />
                   
                   <rect x="120" y="25" width="40" height="15" fill="none" stroke="#ef4444" strokeWidth="1" strokeDasharray="2,1" />
                   <text x="140" y="20" fontSize="8" fill="#ef4444" textAnchor="middle" fontWeight="bold">Lap length (Ld)</text>
                   
                   {/* Staggering dimension */}
                   <line x1="60" y1="85" x2="120" y2="85" stroke="#6366f1" strokeWidth="1" />
                   <text x="90" y="95" fontSize="7" fill="#6366f1" textAnchor="middle" fontWeight="bold">Staggering ≥ 1.3 x Ld</text>
                </svg>
                <div className="text-[9px] text-indigo-900 leading-relaxed italic">
                   <p className="font-bold border-b border-indigo-50 mb-1">Key Principles:</p>
                   <p>• Not more than <span className="font-bold">50%</span> of bars should be lapped at one section.</p>
                   <p>• Provide <span className="font-bold">crank</span> at one bar to maintain alignment.</p>
                </div>
             </div>
          </div>

          <div className="p-4 bg-white border border-indigo-100 rounded-xl space-y-4 shadow-sm">
             <p className="text-[10px] font-bold text-indigo-900 border-b pb-1 uppercase italic">Contact vs Non-Contact Splices</p>
             <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex gap-4">
                   <div className="bg-slate-50 p-2 rounded border border-indigo-50 flex flex-col items-center">
                      <svg viewBox="0 0 100 60" className="w-20 h-12">
                         <line x1="20" y1="20" x2="60" y2="20" stroke="#1e293b" strokeWidth="4" />
                         <line x1="40" y1="24" x2="80" y2="24" stroke="#1e293b" strokeWidth="4" />
                      </svg>
                      <span className="text-[7px] font-bold">Contact (Preferred)</span>
                   </div>
                   <div className="bg-slate-50 p-2 rounded border border-indigo-50 flex flex-col items-center">
                      <svg viewBox="0 0 100 60" className="w-20 h-12">
                         <line x1="20" y1="15" x2="60" y2="15" stroke="#1e293b" strokeWidth="3" />
                         <line x1="40" y1="35" x2="80" y2="35" stroke="#1e293b" strokeWidth="3" />
                         <line x1="50" y1="15" x2="50" y2="35" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="1,1" />
                         <text x="55" y="25" fontSize="5" fill="#ef4444">clear gap</text>
                      </svg>
                      <span className="text-[7px] font-bold">Non-Contact</span>
                   </div>
                </div>
                <div className="text-[9px] text-indigo-900 leading-relaxed italic">
                   <p>For non-contact splices:</p>
                   <p>• Max clear space <InlineMath math="\le \min(L_d/5, 150\text{mm})" />.</p>
                   <p>• Ensures stress transfer through surrounding concrete.</p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 bg-white border border-indigo-100 rounded-xl space-y-4 shadow-sm">
                <p className="text-[10px] font-bold text-indigo-900 border-b pb-1 uppercase italic">Lapping Prohibited Zones</p>
                <div className="flex flex-col items-center gap-3">
                   <svg viewBox="0 0 320 80" className="w-full bg-slate-50 border border-indigo-50 rounded p-2">
                      {/* Beam outline */}
                      <path d="M0,20 L320,20 M320,60 L0,60" fill="none" stroke="#94a3b8" strokeWidth="1" />
                      <rect x="0" y="0" width="40" height="80" fill="#f1f5f9" />
                      <rect x="280" y="0" width="40" height="80" fill="#f1f5f9" />
                      
                      {/* Prohibited zones (red boxes) */}
                      <rect x="40" y="20" width="60" height="15" fill="#fee2e2" fillOpacity="0.6" />
                      <rect x="220" y="20" width="60" height="15" fill="#fee2e2" fillOpacity="0.6" />
                      <rect x="110" y="45" width="100" height="15" fill="#fee2e2" fillOpacity="0.6" />
                      
                      <text x="70" y="32" fontSize="6" fill="#dc2626" textAnchor="middle" fontWeight="bold">NO LAP (Top)</text>
                      <text x="250" y="32" fontSize="6" fill="#dc2626" textAnchor="middle" fontWeight="bold">NO LAP (Top)</text>
                      <text x="160" y="57" fontSize="6" fill="#dc2626" textAnchor="middle" fontWeight="bold">NO LAP (Bottom)</text>
                      
                      <text x="20" y="45" fontSize="6" fill="#64748b" transform="rotate(-90, 20, 45)">Col</text>
                      <text x="300" y="45" fontSize="6" fill="#64748b" transform="rotate(-90, 300, 45)">Col</text>
                   </svg>
                   <p className="text-[8px] text-indigo-800 italic leading-tight text-center">
                     Avoid lapping in high-tension regions (supports for top steel, mid-span for bottom steel).
                   </p>
                </div>
             </div>

             <div className="p-4 bg-white border border-indigo-100 rounded-xl space-y-4 shadow-sm">
                <p className="text-[10px] font-bold text-indigo-900 border-b pb-1 uppercase italic">Mechanical Splices (Couplers)</p>
                <div className="flex flex-col items-center gap-3">
                   <svg viewBox="0 0 200 80" className="w-full bg-indigo-50/30 border border-indigo-50 rounded p-2">
                      <line x1="20" y1="40" x2="90" y2="40" stroke="#1e293b" strokeWidth="3" />
                      <line x1="110" y1="40" x2="180" y2="40" stroke="#1e293b" strokeWidth="3" />
                      {/* Coupler */}
                      <rect x="85" y="32" width="30" height="16" rx="2" fill="#334155" />
                      <path d="M90,35 L110,35 M90,45 L110,45" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
                      
                      {/* Comparison */}
                      <line x1="40" y1="65" x2="100" y2="65" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="80" y1="70" x2="140" y2="70" stroke="#94a3b8" strokeWidth="2" />
                      
                      <text x="100" y="25" fontSize="9" fill="#1e293b" textAnchor="middle" fontWeight="bold">Mechanical Coupler</text>
                      <text x="110" y="60" fontSize="7" fill="#64748b" textAnchor="middle">vs. Lap Splice (Below)</text>
                   </svg>
                   <p className="text-[8px] text-indigo-800 font-medium leading-tight">
                     Highly recommended for <InlineMath math="\phi > 32\text{mm}" />. Ensures better alignment and reduces congestion.
                   </p>
                </div>
             </div>
          </div>
        </div>

        {/* 10.6 Anchorage */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <Anchor className="w-5 h-5 text-[#3a2a1a]" /> 
            10.6 Anchorage (IS 456 Cl. 26.2)
          </h3>
          <div className="p-5 bg-[#3a2a1a] text-[#f5f0e8] rounded-2xl shadow-xl space-y-3">
             <p className="text-[10px] opacity-70 underline uppercase font-bold tracking-widest">Development Length Formula</p>
             <BlockMath math="L_d = \frac{\phi \cdot \sigma_s}{4 \cdot \tau_{bd}} = \frac{\phi \cdot (0.87f_y)}{4 \cdot \tau_{bd}}" />
             <div className="grid grid-cols-2 gap-2 text-[9px] border-t border-white/10 pt-3">
                <div>• <InlineMath math="\tau_{bd}" /> increases 60% for HYSD.</div>
                <div>• <InlineMath math="\tau_{bd}" /> increases 25% for Compression.</div>
             </div>
          </div>

             <div className="p-4 bg-white border border-[#d8cebb] rounded-xl flex flex-col md:flex-row items-center gap-4">
                <div className="flex-1 space-y-2">
                   <p className="text-[10px] font-bold text-[#3a2a1a] uppercase italic">Internal Bend Radius (k)</p>
                   <ul className="text-[9px] text-[#5a4030] space-y-1 list-disc list-inside">
                      <li>Mild Steel: <InlineMath math="k = 2" /> (Radius = <InlineMath math="2\phi" />)</li>
                      <li>Cold Worked: <InlineMath math="k = 4" /> (Radius = <InlineMath math="4\phi" />)</li>
                   </ul>
                   <div className="bg-slate-50 p-2 rounded text-[8px] italic">
                      Extension beyond bend <InlineMath math="\ge 4\phi" />.
                   </div>
                </div>
                <div className="flex gap-4">
                   <svg viewBox="0 0 100 80" className="w-24 h-20 opacity-90">
                     <path d="M20,15 L20,55 Q20,70 35,70 L65,70" fill="none" stroke="#3a2a1a" strokeWidth="4" strokeLinecap="round" />
                     <text x="42" y="65" fontSize="8" fill="#3a2a1a" textAnchor="middle" fontWeight="bold">90° (Radius kϕ)</text>
                     <circle cx="35" cy="55" r="1.5" fill="#ef4444" />
                     <line x1="20" y1="55" x2="35" y2="55" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="1,1" />
                   </svg>
                   <svg viewBox="0 0 100 80" className="w-24 h-20 opacity-90">
                     <path d="M20,55 L65,55 A15,15 0 0,0 65,25 L50,25" fill="none" stroke="#3a2a1a" strokeWidth="4" strokeLinecap="round" />
                     <text x="42" y="20" fontSize="8" fill="#3a2a1a" textAnchor="middle" fontWeight="bold">180° Hook</text>
                     <text x="85" y="40" fontSize="7" fill="#ef4444" textAnchor="middle">2kϕ</text>
                   </svg>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-[#d8cebb] rounded-xl flex items-center gap-4">
                   <div className="flex-1 space-y-2">
                      <p className="text-[10px] font-bold text-[#3a2a1a] uppercase">Standard Bends & Hooks</p>
                      <ul className="text-[9px] text-[#5a4030] space-y-1 italic">
                        <li><InlineMath math="45^\circ" /> Bend: value = <InlineMath math="1\phi" /> deduction</li>
                        <li><InlineMath math="90^\circ" /> Standard (L): value = <InlineMath math="2\phi" /> deduction</li>
                        <li><InlineMath math="180^\circ" /> Standard (U): value = <InlineMath math="4\phi" /> deduction</li>
                      </ul>
                   </div>
                   <svg viewBox="0 0 100 80" className="w-24 h-20 opacity-70">
                     <path d="M20,15 L20,55 L60,55" fill="none" stroke="#3a2a1a" strokeWidth="4" strokeLinecap="round" />
                     <text x="40" y="70" fontSize="10" fontWeight="bold" fill="#3a2a1a" textAnchor="middle">90° Bend</text>
                     <text x="40" y="80" fontSize="8" fill="#5a4030" textAnchor="middle">Anchorage = 8ϕ</text>
                   </svg>
                </div>
                
                <div className="p-4 bg-white border border-[#d8cebb] rounded-xl flex items-center gap-4">
                   <div className="flex-1 space-y-2">
                      <p className="text-[10px] font-bold text-[#3a2a1a] uppercase">180° U-Hook</p>
                      <p className="text-[9px] text-[#5a4030] leading-tight italic">
                        Provides maximum anchorage in limited depth. Total anchorage value = <InlineMath math="16\phi" />.
                      </p>
                   </div>
                   <svg viewBox="0 0 100 80" className="w-24 h-20 opacity-70 text-indigo-900">
                     <path d="M20,55 L65,55 A15,15 0 0,0 65,25 L20,25" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                     <text x="42" y="70" fontSize="10" fontWeight="bold" fill="currentColor" textAnchor="middle">180° Hook</text>
                     <text x="42" y="80" fontSize="8" fill="#5a4030" textAnchor="middle">Anchorage = 16ϕ</text>
                   </svg>
                </div>
             </div>

          <div className="p-4 bg-white border border-[#d8cebb] rounded-xl space-y-4 shadow-sm">
             <p className="text-[10px] font-bold text-[#3a2a1a] border-b pb-1 uppercase italic">End Anchorage at Support (Cl. 26.2.1)</p>
             <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-full md:w-1/2 text-[9px] text-[#5a4030] space-y-2">
                   <p className="font-bold underline italic">Anchorage Length Concept:</p>
                   <p>The development length <InlineMath math="L_d" /> must be provided from the <span className="font-bold text-red-700">critical section</span> (face of support).</p>
                   <p>If depth is limited, bends/hooks are used. An <span className="font-bold">L-bend</span> adds an effective anchorage value of <InlineMath math="8\phi" />.</p>
                </div>
                <svg viewBox="0 0 200 120" className="w-full max-w-[200px] bg-white border rounded">
                   {/* Column and Beam */}
                   <path d="M40,10 L40,110 M40,30 L160,30 M40,90 L160,90" fill="none" stroke="#94a3b8" strokeWidth="1" />
                   <rect x="0" y="10" width="40" height="100" fill="#f1f5f9" />
                   
                   {/* Reinforcement with Bend */}
                   <path d="M160,80 L50,80 Q45,80 45,75 L45,40" fill="none" stroke="#1e293b" strokeWidth="3" />
                   
                   {/* Ld measurement */}
                   <line x1="40" y1="95" x2="160" y2="95" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2,1" />
                   <path d="M160 93 L165 95 L160 97 Z" fill="#0ea5e9" />
                   <path d="M40 93 L35 95 L40 97 Z" fill="#0ea5e9" />
                   <text x="100" y="105" fontSize="8" fill="#0ea5e9" textAnchor="middle" fontWeight="bold">Ld from support face</text>
                   
                   <text x="20" y="60" fontSize="7" fill="#64748b" transform="rotate(-90, 20, 60)">Support</text>
                </svg>
             </div>
          </div>
        </div>

        {/* 10.7 BBS */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <Table className="w-5 h-5 text-blue-700" /> 
            10.7 Bar Bending Schedule (BBS)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 bg-blue-50/40 border border-blue-100 rounded-xl space-y-3">
                <p className="text-[10px] font-bold text-blue-900 uppercase">Unit Weight Formula</p>
                <div className="bg-white p-3 rounded shadow-inner flex justify-center">
                   <InlineMath math="W = \frac{\phi^2}{162.2} \text{ kg/m}" />
                </div>
             </div>
              <div className="p-4 bg-blue-50/40 border border-blue-100 rounded-xl space-y-3">
                <p className="text-[10px] font-bold text-blue-900 uppercase">Bend Deductions</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  <div className="flex justify-between items-center border-b border-blue-200/50 pb-1">
                    <span className="text-[9px] font-medium text-blue-800">45°</span>
                    <InlineMath math="1\phi" />
                  </div>
                  <div className="flex justify-between items-center border-b border-blue-200/50 pb-1">
                    <span className="text-[9px] font-medium text-blue-800">90°</span>
                    <InlineMath math="2\phi" />
                  </div>
                  <div className="flex justify-between items-center border-b border-blue-200/50 pb-1">
                    <span className="text-[9px] font-medium text-blue-800">135°</span>
                    <InlineMath math="3\phi" />
                  </div>
                  <div className="flex justify-between items-center border-b border-blue-200/50 pb-1">
                    <span className="text-[9px] font-medium text-blue-800">180°</span>
                    <InlineMath math="4\phi" />
                  </div>
                </div>
              </div>
          </div>

          <div className="p-4 bg-white border border-[#d8cebb] rounded-xl shadow-sm space-y-4">
             <p className="text-[10px] font-bold text-[#3a2a1a] mb-2 uppercase border-b pb-1 italic">Rectangular Stirrup Cutting Length Example</p>
             <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1 space-y-3">
                   <div className="text-[9px] text-[#5a4030] leading-relaxed font-mono bg-slate-50 p-2 rounded border border-dashed">
                      Core Horiz (x) = Width - 2*Cover - stirrup &phi; <br/>
                      Core Vert  (y) = Depth - 2*Cover - stirrup &phi; <br/>
                      Net length = <InlineMath math="2 \times (x + y) + 24 \times \phi_{stirrup} - 3 \times 2\phi - 2 \times 3\phi" />
                   </div>
                   <div className="text-[8px] text-[#7a5a30] italic bg-amber-50 p-2 rounded">
                      Simplified (IS 2502): <InlineMath math="L = 2(a+b) + 24\phi" /> (for 135° Hooks) <br/>
                      *Formula varies based on hook angle and deduction standards.
                   </div>
                </div>
                <svg viewBox="0 0 140 140" className="w-full max-w-[120px] bg-white border rounded shadow-inner">
                   <rect x="20" y="20" width="100" height="100" fill="#f1f5f9" stroke="#94a3b8" />
                   {/* Stirrup */}
                   <rect x="30" y="30" width="80" height="80" rx="4" fill="none" stroke="#dc2626" strokeWidth="2" />
                   {/* Hooks */}
                   <path d="M70,30 L60,15 L75,10" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
                   <path d="M70,30 L80,15 L65,10" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
                   
                   {/* Dimensions */}
                   <line x1="30" y1="120" x2="110" y2="120" stroke="#64748b" strokeWidth="1" />
                   <text x="70" y="132" fontSize="10" fill="#64748b" textAnchor="middle" fontWeight="bold">b</text>
                   <line x1="10" y1="30" x2="10" y2="110" stroke="#64748b" strokeWidth="1" />
                   <text x="5" y="75" fontSize="10" fill="#64748b" transform="rotate(-90, 5, 75)" textAnchor="middle" fontWeight="bold">a</text>
                   
                   <text x="70" y="75" fontSize="8" fill="#dc2626" textAnchor="middle" fontWeight="bold">STIRRUP</text>
                </svg>
             </div>
          </div>
        </div>

        {/* 10.8 Wall Detailing */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#3a2a1a] flex items-center gap-2 border-b border-[#d8cebb] pb-1">
            <Layout className="w-5 h-5 text-emerald-800" /> 
            10.8 RCC Wall Reinforcement (Cl. 32.5)
          </h3>
          <div className="p-4 bg-emerald-50/30 border border-emerald-100 rounded-xl space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                   <p className="text-[10px] font-bold text-emerald-900 uppercase italic">Vertical Reinforcement</p>
                   <ul className="text-[9px] text-emerald-800 space-y-1 list-disc list-inside">
                      <li>Min ratio: 0.0012 for deformed bars.</li>
                      <li>Max spacing: 3x wall thickness or 450mm.</li>
                      <li>Provide on both faces if thickness &gt; 200mm.</li>
                   </ul>
                </div>
                <div className="space-y-3">
                   <p className="text-[10px] font-bold text-emerald-900 uppercase italic">Horizontal Reinforcement</p>
                   <ul className="text-[9px] text-emerald-800 space-y-1 list-disc list-inside">
                      <li>Min ratio: 0.0020 for deformed bars.</li>
                      <li>Max spacing: 3x wall thickness or 450mm.</li>
                      <li>Helps in crack control and distribution.</li>
                   </ul>
                </div>
             </div>
             
             <div className="bg-white p-4 rounded-xl border border-emerald-100 flex flex-col md:flex-row items-center gap-6 shadow-sm">
                <div className="flex-1">
                   <p className="text-[9px] font-bold text-[#3a2a1a] mb-2 uppercase">Reinforcement Layout</p>
                   <p className="text-[8px] text-[#5a4030] italic leading-relaxed">
                     Vertical bars are usually placed <span className="font-bold underline text-emerald-700">inner</span> to horizontal bars to maximize effective depth if the wall is a retaining structure.
                   </p>
                </div>
                <svg viewBox="0 0 140 100" className="w-full max-w-[140px] bg-slate-50 border rounded-lg">
                   {/* Wall Section */}
                   <rect x="20" y="10" width="100" height="80" fill="#e2e8f0" stroke="#94a3b8" />
                   
                   {/* Vertical bars (dots) */}
                   <circle cx="35" cy="25" r="3" fill="#065f46" />
                   <circle cx="35" cy="50" r="3" fill="#065f46" />
                   <circle cx="35" cy="75" r="3" fill="#065f46" />
                   <circle cx="105" cy="25" r="3" fill="#065f46" />
                   <circle cx="105" cy="50" r="3" fill="#065f46" />
                   <circle cx="105" cy="75" r="3" fill="#065f46" />
                   
                   {/* Horizontal bars (lines) */}
                   <line x1="35" y1="20" x2="105" y2="20" stroke="#059669" strokeWidth="2" />
                   <line x1="35" y1="40" x2="105" y2="40" stroke="#059669" strokeWidth="2" />
                   <line x1="35" y1="60" x2="105" y2="60" stroke="#059669" strokeWidth="2" />
                   <line x1="35" y1="80" x2="105" y2="80" stroke="#059669" strokeWidth="2" />
                   
                   <text x="70" y="95" fontSize="8" textAnchor="middle" fill="#065f46" fontWeight="bold">Double Mesh</text>
                </svg>
             </div>
          </div>
        </div>
      </section>

      <div className="pt-8 text-[10px] text-[#9a7a58] text-center italic border-t border-[#d8cebb]">
        IS 456 RCC Design Standard Reference
      </div>
    </div>
  );
};

export default Textbook;
