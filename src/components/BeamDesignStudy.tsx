import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InlineMath, BlockMath } from 'react-katex';
import { Hash, Activity, Minimize2, Calculator, BookOpen, Layers, ShieldCheck, CheckCircle } from 'lucide-react';

type TabType = 'cracks' | 'sections' | 'stress' | 'lsm' | 'procedures' | 'shear' | 'service' | 'formulas';

const BeamDesignStudy = () => {
  const [activeTab, setActiveTab] = useState<TabType>('cracks');
  const [selectedCrack, setSelectedCrack] = useState<string | null>(null);

  const StressDiagram = () => (
    <svg viewBox="0 0 760 280" className="w-full bg-white rounded-lg border border-[#d8cebb] p-2">
      <defs>
        <marker id="a1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#3a2a1a"/></marker>
        <marker id="a2" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0 L0,3 L6,6 Z" fill="#3a2a1a"/></marker>
        <marker id="ac" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2870c8"/></marker>
        <marker id="at" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#c82020"/></marker>
      </defs>
      <text x="90" y="15" textAnchor="middle" fontSize="9.5" fill="#3a2a1a" fontWeight="bold">Section</text>
      <rect x="40" y="22" width="100" height="180" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1.5"/>
      <rect x="40" y="22" width="100" height="90" fill="#c0d8f0" fillOpacity="0.6"/>
      <line x1="35" y1="112" x2="145" y2="112" stroke="#28a040" strokeWidth="1.2" strokeDasharray="5,3"/>
      <text x="150" y="116" fontSize="8" fill="#28a040">xu</text>
      <circle cx="65" cy="190" r="6" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="90" cy="190" r="6" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="115" cy="190" r="6" fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <line x1="40" y1="215" x2="140" y2="215" stroke="#3a2a1a" strokeWidth="0.8" markerStart="url(#a2)" markerEnd="url(#a1)"/>
      <text x="90" y="225" textAnchor="middle" fontSize="8" fill="#3a2a1a">b</text>
      <text x="280" y="15" textAnchor="middle" fontSize="9.5" fill="#3a2a1a" fontWeight="bold">Strain</text>
      <line x1="280" y1="22" x2="280" y2="202" stroke="#9a9080" strokeWidth="0.8" strokeDasharray="3,2"/>
      <line x1="240" y1="22" x2="316" y2="22" stroke="#2870c8" strokeWidth="1.2"/>
      <polygon points="240,22 316,22 240,112" fill="#c0d8f0" fillOpacity="0.5"/>
      <polygon points="240,112 240,202 316,202" fill="#ffe0e0" fillOpacity="0.6"/>
      <line x1="240" y1="202" x2="316" y2="202" stroke="#c82020" strokeWidth="1.5"/>
      <text x="318" y="26" fontSize="7.5" fill="#2870c8">0.0035</text>
      <text x="470" y="15" textAnchor="middle" fontSize="9.5" fill="#3a2a1a" fontWeight="bold">Stress Block</text>
      <path d="M 420,22 Q 440,22 452,30 Q 468,52 468,90 L 468,112 L 420,112 Z" fill="#2870c8" fillOpacity="0.35" stroke="#2870c8" strokeWidth="1"/>
      <line x1="444" y1="68" x2="530" y2="68" stroke="#2870c8" strokeWidth="1.5" markerEnd="url(#ac)"/>
      <text x="532" y="72" fontSize="8" fill="#2870c8">C</text>
      <line x1="444" y1="190" x2="530" y2="190" stroke="#c82020" strokeWidth="1.5" markerEnd="url(#at)"/>
      <text x="532" y="194" fontSize="8" fill="#c82020">T</text>
      <line x1="540" y1="68" x2="540" y2="190" stroke="#6a4020" strokeWidth="0.9" strokeDasharray="3,2" markerStart="url(#a2)" markerEnd="url(#a1)"/>
      <text x="545" y="132" fontSize="7.5" fill="#6a4020">z</text>
    </svg>
  );

  const TBeamAnalysisVisual = ({ caseType }: { caseType: 'A' | 'B' }) => (
    <svg viewBox="0 0 400 180" className="w-full bg-white rounded-lg border border-blue-100 p-2 my-2">
      <defs>
        <marker id="arrow-blue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2870c8"/></marker>
      </defs>
      {/* Section */}
      <g transform="translate(10, 20)">
        <path d="M 0,0 H 100 V 20 H 70 V 100 H 30 V 20 H 0 Z" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1"/>
        <line x1="30" y1="100" x2="70" y2="100" stroke="#3a2a1a" strokeWidth="1" />
        {/* Reinforcement */}
        <circle cx="40" cy="90" r="2.5" fill="#cc2828" />
        <circle cx="50" cy="90" r="2.5" fill="#cc2828" />
        <circle cx="60" cy="90" r="2.5" fill="#cc2828" />
        {/* Neutral Axis */}
        <line x1="-5" y1={caseType === 'A' ? 12 : 35} x2="105" y2={caseType === 'A' ? 12 : 35} stroke="#28a040" strokeWidth="1" strokeDasharray="3,2" />
        <text x="110" y={caseType === 'A' ? 15 : 38} fontSize="7" fill="#28a040">N.A.</text>
        {/* Labels */}
        <text x="50" y="-5" textAnchor="middle" fontSize="7" fill="#3a2a1a">bf</text>
        <text x="-8" y="10" textAnchor="end" fontSize="7" fill="#3a2a1a" transform="rotate(-90, -8, 10)">Df</text>
      </g>

      {/* Strain Diagram */}
      <g transform="translate(150, 20)">
        <line x1="30" y1="0" x2="30" y2="100" stroke="#9a9080" strokeWidth="0.8" />
        <line x1="0" y1="0" x2="60" y2="0" stroke="#2870c8" strokeWidth="1" />
        <line x1="60" y1="0" x2="0" y2="90" stroke="#2870c8" strokeWidth="1" />
        <text x="62" y="5" fontSize="6" fill="#2870c8">0.0035</text>
        <text x="-5" y="95" fontSize="6" fill="#2870c8">εst</text>
      </g>

      {/* Stress Diagram */}
      <g transform="translate(260, 20)">
        <line x1="30" y1="0" x2="30" y2="100" stroke="#9a9080" strokeWidth="0.8" />
        {/* Stress block */}
        <path d={`M 30,0 H 60 V ${caseType === 'A' ? 5 : 15} Q 60,${caseType === 'A' ? 10 : 25} 30,${caseType === 'A' ? 12 : 35} Z`} 
              fill="#2870c8" fillOpacity="0.2" stroke="#2870c8" strokeWidth="1" />
        {/* Forces */}
        <line x1="65" y1={caseType === 'A' ? 6 : 18} x2="100" y2={caseType === 'A' ? 6 : 18} stroke="#2870c8" strokeWidth="1.2" markerEnd="url(#arrow-blue)" />
        <text x="105" y={caseType === 'A' ? 9 : 21} fontSize="7" fill="#2870c8">C</text>
        
        <line x1="30" y1="90" x2="100" y2="90" stroke="#c82020" strokeWidth="1.2" markerEnd="url(#arrow-blue)" />
        <text x="105" y="93" fontSize="7" fill="#c82020">T</text>
        
        <text x="50" y="-5" textAnchor="middle" fontSize="6" fill="#2870c8">0.447fck</text>
      </g>
      
      <text x="200" y="160" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2a1a">
        {caseType === 'A' ? "Stress Analysis: xu ≤ Df (Rectangular Behavior)" : "Stress Analysis: xu > Df (T-Shaped Compression)"}
      </text>
    </svg>
  );

  const EffectiveWidthVisual = () => (
    <svg viewBox="0 0 400 120" className="w-full bg-white rounded-lg border border-blue-50 p-2 my-2">
      <path d="M 10,20 H 50 V 60 H 80 V 20 H 120 V 60 H 150 V 20 H 190 V 60 H 220 V 20 H 260 V 60 H 290 V 20 H 330 V 60 H 360 V 20 H 390" 
            fill="none" stroke="#3a2a1a" strokeWidth="1.2" />
      <rect x="0" y="20" width="400" height="12" fill="#c0d8e8" fillOpacity="0.2" stroke="#4a5a6a" strokeWidth="0.5" strokeDasharray="2,2" />
      
      {/* bf dimension */}
      <line x1="80" y1="10" x2="190" y2="10" stroke="#2870c8" strokeWidth="1" markerStart="url(#a2)" markerEnd="url(#a1)" />
      <text x="135" y="8" textAnchor="middle" fontSize="8" fill="#2870c8" fontWeight="bold">bf (Effective Width)</text>
      
      {/* span labels */}
      <line x1="50" y1="80" x2="120" y2="80" stroke="#9a7a58" strokeWidth="0.8" markerStart="url(#a2)" markerEnd="url(#a1)" />
      <text x="85" y="90" textAnchor="middle" fontSize="7" fill="#9a7a58">L1</text>
      
      <line x1="150" y1="80" x2="220" y2="80" stroke="#9a7a58" strokeWidth="0.8" markerStart="url(#a2)" markerEnd="url(#a1)" />
      <text x="185" y="90" textAnchor="middle" fontSize="7" fill="#9a7a58">L2</text>
      
      <text x="200" y="110" textAnchor="middle" fontSize="9" fill="#3a2a1a" fontStyle="italic">Context: Multiple Beams in a Slab System (Fig 8.3 approximation)</text>
    </svg>
  );

  const ShearStirrupVisual = () => (
    <svg viewBox="0 0 400 120" className="w-full bg-white rounded-lg border border-red-50 p-2 my-2 shadow-sm">
      <defs>
        <marker id="arrow-red" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#c82020"/></marker>
      </defs>
      {/* Beam Elevation */}
      <rect x="10" y="30" width="380" height="50" fill="#f8f4f0" stroke="#3a2a1a" strokeWidth="1" />
      {/* Supports */}
      <path d="M 10,80 L 0,100 L 20,100 Z" fill="#b0a090" />
      <path d="M 390,80 L 380,100 L 400,100 Z" fill="#b0a090" />
      
      {/* Diagonal Cracks */}
      <line x1="40" y1="75" x2="70" y2="35" stroke="#c82020" strokeWidth="1.5" strokeDasharray="3,2" />
      <line x1="360" y1="75" x2="330" y2="35" stroke="#c82020" strokeWidth="1.5" strokeDasharray="3,2" />
      
      {/* Stirrups - Spacing Logic */}
      <g stroke="#1a6a3a" strokeWidth="1.2">
        {/* Left dense */}
        <line x1="25" y1="35" x2="25" y2="75" />
        <line x1="45" y1="35" x2="45" y2="75" />
        <line x1="65" y1="35" x2="65" y2="75" />
        {/* Mid sparse */}
        <line x1="120" y1="35" x2="120" y2="75" />
        <line x1="200" y1="35" x2="200" y2="75" />
        <line x1="280" y1="35" x2="280" y2="75" />
        {/* Right dense */}
        <line x1="335" y1="35" x2="335" y2="75" />
        <line x1="355" y1="35" x2="355" y2="75" />
        <line x1="375" y1="35" x2="375" y2="75" />
      </g>
      
      <text x="45" y="95" textAnchor="middle" fontSize="6.5" fill="#1a6a3a" fontWeight="bold">s1 (Close)</text>
      <text x="200" y="95" textAnchor="middle" fontSize="6.5" fill="#1a6a3a" fontWeight="bold">s2 (Max: 0.75d)</text>
      <text x="355" y="95" textAnchor="middle" fontSize="6.5" fill="#1a6a3a" fontWeight="bold">s1 (Close)</text>
      
      <text x="200" y="20" textAnchor="middle" fontSize="8" fill="#3a2a1a" fontWeight="bold">Vertical Stirrup Distribution (IS 456 Cl. 40.4)</text>
    </svg>
  );

  const TorsionDetailVisual = () => (
    <svg viewBox="0 0 400 160" className="w-full bg-white rounded-lg border border-purple-100 p-2 my-2 shadow-sm">
      {/* Closed Hoop Section */}
      <g transform="translate(40, 30)">
        <rect x="0" y="0" width="80" height="100" fill="#f8f4f0" stroke="#3a2a1a" strokeWidth="1" />
        {/* Closed Hoop */}
        <rect x="8" y="8" width="64" height="84" fill="none" stroke="purple" strokeWidth="2" strokeDasharray="2,1" />
        {/* Anchor Bars */}
        <circle cx="12" cy="12" r="3" fill="#cc2828" />
        <circle cx="68" cy="12" r="3" fill="#cc2828" />
        <circle cx="12" cy="88" r="3" fill="#cc2828" />
        <circle cx="68" cy="88" r="3" fill="#cc2828" />
        {/* Side Face Bars */}
        <circle cx="10" cy="50" r="2.5" fill="#2870c8" />
        <circle cx="70" cy="50" r="2.5" fill="#2870c8" />
        
        <text x="40" y="115" textAnchor="middle" fontSize="7" fill="#3a2a1a">Fully Closed Hoops</text>
      </g>
      
      {/* Torsion Flow */}
      <g transform="translate(180, 50)">
        <rect x="0" y="0" width="100" height="60" fill="none" stroke="#9a9080" strokeWidth="0.5" strokeDasharray="2,2" />
        <path d="M 20,10 Q 50,0 80,10 Q 100,30 80,50 Q 50,60 20,50 Q 0,30 20,10" fill="none" stroke="purple" strokeWidth="1" />
        <path d="M 80,10 L 85,5 M 80,10 L 75,10" fill="none" stroke="purple" strokeWidth="1" />
        <text x="50" y="35" textAnchor="middle" fontSize="8" fill="purple" fontWeight="bold">Torsional Shear Flow</text>
      </g>
      
      {/* 135 Degree Hook Detail */}
      <g transform="translate(320, 40)">
        <line x1="0" y1="40" x2="0" y2="0" stroke="purple" strokeWidth="1.5" />
        <line x1="0" y1="0" x2="20" y2="20" stroke="purple" strokeWidth="1.5" />
        <text x="10" y="-5" textAnchor="middle" fontSize="6.5" fill="purple" fontWeight="bold">135° Hook</text>
      </g>

      <text x="200" y="150" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2a1a">Torsion Reinforcement (IS 456 Cl. 41)</text>
    </svg>
  );

  const AnchorageVisual = () => (
    <svg viewBox="0 0 400 120" className="w-full bg-white rounded-lg border border-emerald-50 p-2 my-2 shadow-sm">
      {/* U-Hook */}
      <g transform="translate(60, 40)">
        <line x1="0" y1="20" x2="80" y2="20" stroke="#cc2828" strokeWidth="3" />
        <path d="M 80,20 A 15,15 0 0 1 80,50 L 40,50" fill="none" stroke="#cc2828" strokeWidth="3" />
        <text x="40" y="10" textAnchor="middle" fontSize="8" fill="#3a2a1a" fontWeight="bold">Standard U-Hook (180°)</text>
        <text x="90" y="40" fontSize="7" fill="#15803d" fontWeight="bold">Value: 16φ</text>
      </g>
      
      {/* 90 Bend */}
      <g transform="translate(240, 40)">
        <line x1="0" y1="20" x2="80" y2="20" stroke="#cc2828" strokeWidth="3" />
        <path d="M 80,20 A 15,15 0 0 1 95,35 L 95,60" fill="none" stroke="#cc2828" strokeWidth="3" />
        <text x="45" y="10" textAnchor="middle" fontSize="8" fill="#3a2a1a" fontWeight="bold">Standard 90° Bend</text>
        <text x="95" y="15" textAnchor="start" fontSize="7" fill="#15803d" fontWeight="bold">Value: 8φ</text>
      </g>
    </svg>
  );

  const DeflectionVisual = () => (
    <svg viewBox="0 0 400 140" className="w-full bg-white rounded-lg border border-blue-100 p-2 my-2 shadow-sm">
      {/* Supports */}
      <path d="M 40,80 L 30,100 L 50,100 Z" fill="#9a9080" />
      <path d="M 360,80 L 350,100 L 370,100 Z" fill="#9a9080" />
      
      {/* Original Beam */}
      <line x1="40" y1="80" x2="360" y2="80" stroke="#3a2a1a" strokeWidth="1" strokeDasharray="4,2" opacity="0.3" />
      
      {/* Instantaneous Deflection */}
      <path d="M 40,80 Q 200,100 360,80" fill="none" stroke="#2870c8" strokeWidth="2" />
      <text x="365" y="85" fontSize="7" fill="#2870c8" fontWeight="bold">Short-term (Instantaneous)</text>
      
      {/* Long-term Deflection */}
      <path d="M 40,80 Q 200,125 360,80" fill="none" stroke="#c84010" strokeWidth="2" strokeDasharray="3,1" />
      <text x="365" y="125" fontSize="7" fill="#c84010" fontWeight="bold">Long-term (Creep + Shrinkage)</text>

      {/* Delta arrows */}
      <line x1="200" y1="80" x2="200" y2="100" stroke="#2870c8" strokeWidth="0.8" markerEnd="url(#a1)" />
      <line x1="190" y1="100" x2="190" y2="125" stroke="#c84010" strokeWidth="0.8" markerEnd="url(#a1)" />
      <text x="205" y="93" fontSize="6.5" fill="#2870c8">Δ_inst</text>
      <text x="170" y="115" fontSize="6.5" fill="#c84010">Δ_creep</text>
      
      <text x="200" y="20" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2a1a">Visualizing Total Deflection Behavior</text>
    </svg>
  );

  const CrackControlVisual = () => (
    <svg viewBox="0 0 400 120" className="w-full bg-white rounded-lg border border-[#d8cebb] p-2 my-2">
      {/* Comparison boxes */}
      <g transform="translate(10, 10)">
        <rect x="0" y="10" width="180" height="80" fill="#f8f4f0" stroke="#3a2a1a" strokeWidth="0.8" />
        <line x1="90" y1="90" x2="90" y2="20" stroke="#c82020" strokeWidth="2" />
        <circle cx="90" cy="82" r="4" fill="#cc2828" />
        <text x="90" y="102" textAnchor="middle" fontSize="7" fill="#c82020" fontWeight="bold">Few Wide Cracks</text>
        <text x="90" y="5" textAnchor="middle" fontSize="6" fill="#7a5a30">Insufficient Reinforcement Spacing</text>
      </g>
      
      <g transform="translate(210, 10)">
        <rect x="0" y="10" width="180" height="80" fill="#f8f4f0" stroke="#3a2a1a" strokeWidth="0.8" />
        <line x1="30" y1="90" x2="30" y2="60" stroke="#1a6a3a" strokeWidth="0.8" />
        <line x1="60" y1="90" x2="60" y2="60" stroke="#1a6a3a" strokeWidth="0.8" />
        <line x1="90" y1="90" x2="90" y2="60" stroke="#1a6a3a" strokeWidth="0.8" />
        <line x1="120" y1="90" x2="120" y2="60" stroke="#1a6a3a" strokeWidth="0.8" />
        <line x1="150" y1="90" x2="150" y2="60" stroke="#1a6a3a" strokeWidth="0.8" />
        <circle cx="30" cy="85" r="3" fill="#cc2828" />
        <circle cx="60" cy="85" r="3" fill="#cc2828" />
        <circle cx="90" cy="85" r="3" fill="#cc2828" />
        <circle cx="120" cy="85" r="3" fill="#cc2828" />
        <circle cx="150" cy="85" r="3" fill="#cc2828" />
        <text x="90" y="102" textAnchor="middle" fontSize="7" fill="#1a6a3a" fontWeight="bold">Multiple Fine Cracks</text>
        <text x="90" y="5" textAnchor="middle" fontSize="6" fill="#7a5a30">Proper Detailing & Bar Spacing</text>
      </g>
    </svg>
  );

  const LapSpliceVisual = () => (
    <svg viewBox="0 0 400 120" className="w-full bg-white rounded-lg border border-blue-50 p-2 my-2 shadow-sm">
      {/* Lap Splice */}
      <g transform="translate(50, 40)">
        {/* Bar 1 */}
        <line x1="0" y1="20" x2="200" y2="20" stroke="#cc2828" strokeWidth="2.5" />
        {/* Bar 2 */}
        <line x1="100" y1="30" x2="300" y2="30" stroke="#2870c8" strokeWidth="2.5" />
        
        {/* Lap Length Dim */}
        <line x1="100" y1="45" x2="200" y2="45" stroke="#9a9080" strokeWidth="0.8" />
        <line x1="100" y1="40" x2="100" y2="50" stroke="#9a9080" strokeWidth="0.8" />
        <line x1="200" y1="40" x2="200" y2="50" stroke="#9a9080" strokeWidth="0.8" />
        <text x="150" y="55" textAnchor="middle" fontSize="7" fill="#3a2a1a" fontWeight="bold">Lap Length (Ld)</text>
        
        {/* Confinement Stirrups */}
        <g stroke="#1a6a3a" strokeWidth="0.8" strokeDasharray="1,1">
          <line x1="110" y1="15" x2="110" y2="35" />
          <line x1="130" y1="15" x2="130" y2="35" />
          <line x1="150" y1="15" x2="150" y2="35" />
          <line x1="170" y1="15" x2="170" y2="35" />
          <line x1="190" y1="15" x2="190" y2="35" />
        </g>
        <text x="150" y="10" textAnchor="middle" fontSize="6.5" fill="#166534">Confinement (Pitch ≤ 100mm)</text>
      </g>
      
      <text x="200" y="110" textAnchor="middle" fontSize="8" fill="#3a2a1a" fontStyle="italic">Staggered Splices in Low Stress Zones (IS 456 Cl. 26.2.5.1)</text>
    </svg>
  );

  const SectionVisual = ({ type }: { type: 'bal' | 'under' | 'over' }) => (

    <svg viewBox="0 0 120 160" className="w-full h-24">
      <rect x="20" y="5" width="80" height="110" fill="#e0dcd0" stroke="#3a2a1a" strokeWidth="1.2"/>
      <rect x="20" y="5" width="80" height={type === 'under' ? 40 : type === 'bal' ? 55 : 75} fill="#c0d8e8" fillOpacity="0.7"/>
      <line x1="18" y1={type === 'under' ? 45 : type === 'bal' ? 60 : 80} x2="102" y2={type === 'under' ? 45 : type === 'bal' ? 60 : 80} stroke={type === 'under' ? '#2870c8' : type === 'bal' ? '#28a040' : '#c82020'} strokeWidth="1.5" strokeDasharray="4,2"/>
      {type === 'over' && <text x="60" y="17" textAnchor="middle" fontSize="12" fill="#c82020">✕</text>}
      <circle cx="40" cy="106" r={type === 'under' ? 3 : type === 'over' ? 6 : 4} fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="60" cy="106" r={type === 'under' ? 3 : type === 'over' ? 6 : 4} fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
      <circle cx="80" cy="106" r={type === 'under' ? 3 : type === 'over' ? 6 : 4} fill="#cc2828" stroke="#3a2a1a" strokeWidth="0.8"/>
    </svg>
  );

  const CRACK_DATA: Record<string, any> = {
    flexural: {
      title: 'Flexural Failure',
      color: '#c82020',
      desc: 'Vertical cracks in the tension zone at mid-span. Caused by bending moment exceeding concrete tensile strength.',
      details: 'Based on the provided text, flexural cracks occur in the tension zone specifically due to bending moments. Severity increases at the center where moment is peak.',
      is456: 'Cl. 43.1 — Max crack width ≤ 0.3mm for mild environment.'
    },
    shear: {
      title: 'Flexural-Shear',
      color: '#e05010',
      desc: 'Starts vertical then inclines toward supports from combined M and V.',
      details: 'A combination of flexural and shear stresses. Typically occurs in the transition zone.',
      is456: 'Cl. 40.1 — Stirrups required per calculation.'
    },
    tension: {
      title: 'Diagonal Tension',
      color: '#c85010',
      desc: '45° cracks near supports where shear dominates.',
      details: 'Occurs due to principal tensile stresses resulting from shear. These are dangerous and require specific reinforcement.',
      is456: 'Cl. 40.4 — Vertical Stirrup formulas apply.'
    },
    compression: {
      title: 'Diagonal Compression',
      color: '#907060',
      desc: 'Concrete web crushing. τv must not exceed τc,max.',
      details: 'Occur due to principal compressive stresses resulting from heavy shear forces near supports.',
      is456: 'Table 20 of IS 456 — If τv > τc,max, redesign section.'
    }
  };

  return (
    <div className="flex h-full bg-[#fdf8f2] rounded-xl border border-[#d8cebb] overflow-hidden">
      {/* Sidebar Navigation */}
      <div className="w-16 sm:w-48 bg-[#e8e0d0] border-r-2 border-[#d0c0a0] flex flex-col shrink-0">
        <div className="p-4 border-b border-[#d0c0a0] hidden sm:block">
          <h3 className="text-[10px] font-bold text-[#7a4820] uppercase tracking-widest">Study Sections</h3>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-1 sm:p-2 gap-1">
          {[
            { id: 'cracks', label: 'Failure Modes', icon: Activity },
            { id: 'sections', label: 'Types/Criteria', icon: Minimize2 },
            { id: 'stress', label: 'Design Methods', icon: Hash },
            { id: 'lsm', label: 'Limit States', icon: BookOpen },
            { id: 'procedures', label: 'Procedures', icon: Layers },
            { id: 'shear', label: 'Shear & Bond', icon: ShieldCheck },
            { id: 'service', label: 'Serviceability', icon: Activity },
            { id: 'formulas', label: 'Equations', icon: Calculator },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-[#3a2a1a] shadow-sm font-bold'
                  : 'text-[#7a5a30] hover:bg-white/30'
              }`}
            >
              <tab.icon className={`w-4 h-4 shrink-0 ${activeTab === tab.id ? 'text-[#3a2a1a]' : 'opacity-60'}`} />
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider text-left">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar text-[#3a2a1a] bg-white/30">
        <AnimatePresence mode="wait">
          {activeTab === 'cracks' && (
            <motion.div
              key="cracks"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-sm font-bold text-[#3a2a1a]">2.3 Behavior of Beam Under Loading</h3>
                <p className="text-[10px] text-[#9a7a58]">Bending and shear produce distinct physical failure patterns.</p>
              </div>

              {/* Crack Pattern Visual */}
              <svg viewBox="0 0 400 100" className="w-full border border-[#d8cebb] rounded bg-white p-2 shadow-sm">
                 <rect x="10" y="20" width="380" height="50" fill="#f0ebe0" stroke="#3a2a1a"/>
                 <line x1="200" y1="70" x2="200" y2="30" stroke="#c82020" strokeWidth="2" />
                 <line x1="50" y1="70" x2="90" y2="40" stroke="#e05010" strokeWidth="1.5" />
                 <line x1="350" y1="70" x2="310" y2="40" stroke="#e05010" strokeWidth="1.5" />
                 <text x="200" y="15" textAnchor="middle" fontSize="8" fill="#c82020">Flexural Region</text>
                 <text x="50" y="15" textAnchor="middle" fontSize="8" fill="#e05010">Shear Zone</text>
              </svg>

              <div className="grid grid-cols-2 gap-2">
                {Object.entries(CRACK_DATA).map(([key, data]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCrack(key)}
                    className={`p-2 text-left rounded border transition-all ${
                      selectedCrack === key ? 'bg-white border-[#3a2a1a] shadow-sm' : 'bg-[#fdf8f2] border-[#d8cebb] opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold">
                       <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: data.color }} />
                       {data.title}
                    </div>
                  </button>
                ))}
              </div>

              {selectedCrack ? (
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-lg shadow-sm border-l-4" style={{ borderLeftColor: CRACK_DATA[selectedCrack].color }}>
                   <h4 className="text-[11px] font-bold mb-1" style={{ color: CRACK_DATA[selectedCrack].color }}>
                     {CRACK_DATA[selectedCrack].title} Investigation
                   </h4>
                   <p className="text-[10px] text-[#5a4030] leading-relaxed mb-2">
                     {CRACK_DATA[selectedCrack].details}
                   </p>
                   <div className="text-[9px] bg-[#f5f0e8] p-2 rounded text-[#8a6a50] italic">
                     <strong>IS 456 Principle:</strong> {CRACK_DATA[selectedCrack].is456}
                   </div>
                </div>
              ) : (
                <div className="p-8 text-center border-2 border-dashed border-[#d8cebb] rounded-lg">
                  <p className="text-[11px] text-[#9a7a58] italic">Click a failure type above to inspect mechanics</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'sections' && (
            <motion.div
              key="sections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-sm font-bold text-[#3a2a1a]">2.4 Types of RC Sections</h3>
                <p className="text-[10px] text-[#9a7a58]">Classification based on Limiting State of Collapse.</p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white p-1 border rounded-lg shadow-sm transition-all hover:border-[#2870c8] cursor-help"><SectionVisual type="under" /><p className="text-[8px] text-center font-bold mt-1 uppercase text-blue-700">Under</p></div>
                <div className="bg-white p-1 border rounded-lg border-[#28a040] shadow-md cursor-help"><SectionVisual type="bal" /><p className="text-[8px] text-center font-bold mt-1 text-green-700 uppercase">Balanced</p></div>
                <div className="bg-white p-1 border rounded-lg border-red-200 shadow-sm opacity-80 cursor-help"><SectionVisual type="over" /><p className="text-[8px] text-center font-bold mt-1 text-red-700 uppercase">Over</p></div>
              </div>

              <div className="space-y-3 px-1">
                <div className="p-3 bg-white border border-blue-200 rounded-xl shadow-sm border-l-4 border-l-blue-500">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold text-blue-900 flex items-center gap-2"><CheckCircle className="w-3 h-3"/> Balanced Section</span>
                    <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full font-mono font-bold">xu = xumax</span>
                  </div>
                  <div className="text-[10px] text-blue-800/80 space-y-1">
                    <p>Steel and concrete reach yield strain at exactly the same time.</p>
                    <div className="bg-blue-50 p-1.5 rounded text-center"><InlineMath math="P_t = P_{t,lim}" /></div>
                  </div>
                </div>

                <div className="p-3 bg-white border border-green-200 rounded-xl shadow-sm border-l-4 border-l-green-500">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold text-green-900 flex items-center gap-2"><Activity className="w-3 h-3"/> Under-reinforced</span>
                    <span className="text-[9px] px-2 py-0.5 bg-green-100 text-green-800 rounded-full font-mono font-bold">xu {"<"} xumax</span>
                  </div>
                  <div className="text-[10px] text-green-800/80 space-y-1">
                    <p>Steel yields before concrete. Provides ducticle warning before failure.</p>
                    <div className="bg-green-50 p-1.5 rounded text-center"><InlineMath math="P_t < P_{t,lim}" /></div>
                  </div>
                </div>

                <div className="p-3 bg-white border border-red-200 rounded-xl shadow-sm border-l-4 border-l-red-500">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold text-red-900 flex items-center gap-2 tracking-tight">Over-reinforced (FORBIDDEN)</span>
                    <span className="text-[9px] px-2 py-0.5 bg-red-100 text-red-800 rounded-full font-mono font-bold">xu {">"} xumax</span>
                  </div>
                  <p className="text-[10px] text-red-800/80 italic">Concrete crushes first without warning. IS 456 forbids these; must increase depth (d) or redesign.</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'stress' && (
            <motion.div
              key="stress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-sm font-bold text-[#3a2a1a]">Design Philosophical Basis</h3>
                <p className="text-[10px] text-[#9a7a58]">Comparing stress distributions in different modes.</p>
              </div>

              <StressDiagram />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-[#7a4820] border-b border-amber-100 pb-2">Working Stress (WSM)</h4>
                  <ul className="text-[10px] space-y-2 text-[#5a4030]">
                    <li className="flex items-start gap-2"><span>•</span> <span>Based on <strong>Elastic Theory</strong> (Hooke's Law).</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Stress block is purely <strong>Triangular</strong>.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Considers <strong>Service Loads</strong> only.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>High safety factors but less economical.</span></li>
                  </ul>
                </div>

                <div className="p-4 bg-[#3a2a1a] border border-[#3a2a1a] rounded-xl shadow-md text-white">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-amber-200 border-b border-white/10 pb-2">Limit State (LSM)</h4>
                  <ul className="text-[10px] space-y-2 opacity-90">
                    <li className="flex items-start gap-2"><span>•</span> <span><strong>Probabilistic</strong> approach to failure.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Stress block: <strong>Rectangle + Parabola</strong>.</span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>A_block = <InlineMath math="0.36 f_{ck} x_u" /></span></li>
                    <li className="flex items-start gap-2"><span>•</span> <span>Outer Concrete ε = <strong>0.0035</strong>.</span></li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'lsm' && (
            <motion.div
              key="lsm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 pb-8"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-[#3a2a1a]">Limit State Method (LSM) — Chapter 3</h3>
                  <p className="text-[10px] text-[#9a7a58]">Safety and Serviceability paradigm per IS 456.</p>
                </div>
                <BookOpen className="w-5 h-5 text-[#3a2a1a] opacity-20" />
              </div>

              {/* 3.1 & 3.2: Safety and Partial Factors */}
              <div className="space-y-4">
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                  <h4 className="text-[10px] font-bold mb-3 uppercase text-[#7a4820] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    3.1 & 3.2 Philosophy & Factors
                  </h4>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 bg-red-50 rounded-xl border border-red-100 flex flex-col items-center text-center">
                      <Layers className="w-4 h-4 text-red-600 mb-2" />
                      <p className="text-[10px] font-bold text-red-900 mb-1 leading-tight">Collapse Limits</p>
                      <p className="text-[8.5px] text-red-800 opacity-80 leading-tight">Strength, Overturning, Sliding, Buckling.</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex flex-col items-center text-center">
                      <Activity className="w-4 h-4 text-blue-600 mb-2" />
                      <p className="text-[10px] font-bold text-blue-900 mb-1 leading-tight">Service Limits</p>
                      <p className="text-[8.5px] text-blue-800 opacity-80 leading-tight">Deflection, Cracking, Vibration, Leakage.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 bg-[#f5f0e8] p-3 rounded-xl border border-[#cdc0aa]">
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-bold text-[#7a4820] uppercase border-b border-[#cdc0aa] pb-1">Safety: Materials (γm)</p>
                      <div className="flex justify-between text-[10px]"><span>Concrete:</span><span className="font-bold">1.50</span></div>
                      <div className="flex justify-between text-[10px]"><span>Steel:</span><span className="font-bold">1.15</span></div>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-bold text-[#7a4820] uppercase border-b border-[#cdc0aa] pb-1">Safety: Loads (γf)</p>
                      <div className="flex justify-between text-[10px]"><span>DL + LL:</span><span className="font-bold">1.50</span></div>
                      <div className="flex justify-between text-[10px]"><span>DL + QL:</span><span className="font-bold">1.20</span></div>
                    </div>
                  </div>
                </div>

                {/* 3.3: Material Behavior Visual */}
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                  <h4 className="text-[10px] font-bold mb-3 uppercase text-blue-900 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500" />
                    3.3 Stress-Strain Characteristics
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-[9.5px] font-bold text-center border-b border-gray-100 pb-1">Concrete (IS 456)</p>
                      <svg viewBox="0 0 100 65" className="w-full bg-gray-50/50 rounded-lg border border-gray-200">
                        <path d="M 10 50 Q 40 50 60 20 L 95 20" fill="none" stroke="#2870c8" strokeWidth="1" strokeLinecap="round" />
                        <line x1="10" y1="50" x2="95" y2="50" stroke="#3a2a1a" strokeWidth="0.5" />
                        <line x1="10" y1="10" x2="10" y2="50" stroke="#3a2a1a" strokeWidth="0.5" />
                        <text x="60" y="15" fontSize="5" fill="#2870c8" fontWeight="bold">0.447fck</text>
                        <line x1="60" y1="20" x2="60" y2="50" stroke="#28a040" strokeWidth="0.4" strokeDasharray="1,1" />
                        <text x="60" y="58" fontSize="4.5" fill="#28a040" textAnchor="middle">0.002</text>
                        <text x="95" y="58" fontSize="4.5" fill="#3a2a1a" textAnchor="end">0.0035</text>
                      </svg>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[9.5px] font-bold text-center border-b border-gray-100 pb-1">Steel (Fe 415/500)</p>
                      <svg viewBox="0 0 100 65" className="w-full bg-gray-50/50 rounded-lg border border-gray-200">
                        <path d="M 10 50 L 55 20 L 95 20" fill="none" stroke="#c82020" strokeWidth="1" strokeLinecap="round" />
                        <line x1="10" y1="50" x2="95" y2="50" stroke="#3a2a1a" strokeWidth="0.5" />
                        <line x1="10" y1="10" x2="10" y2="50" stroke="#3a2a1a" strokeWidth="0.5" />
                        <text x="55" y="15" fontSize="5" fill="#c82020" fontWeight="bold">0.87fy</text>
                        <text x="55" y="58" fontSize="4.5" fill="#c82020" textAnchor="middle">εy</text>
                        <line x1="25" y1="50" x2="25" y2="40" stroke="#6a4020" strokeWidth="0.4" />
                        <text x="25" y="58" fontSize="3.5" fill="#6a4020" textAnchor="middle">0.002 Proof</text>
                      </svg>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-amber-50/30 rounded-lg border border-amber-100 space-y-2">
                    <p className="text-[9.5px] italic text-[#5a4030]">
                      Concrete strength is factored by 0.67 for size effect, then by γc=1.5 for design: 
                      <span className="font-bold text-blue-700 ml-1">0.67/1.5 ≈ 0.447fck</span>
                    </p>
                    <p className="text-[9.5px] italic text-[#5a4030]">
                      Min Yield Strain: <InlineMath math="\epsilon_y = \frac{0.87f_y}{E_s} + 0.002" />
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'procedures' && (
            <motion.div
              key="procedures"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 pb-8"
            >
              <div className="flex justify-between items-center px-1">
                <div>
                  <h3 className="text-[13px] font-bold text-[#3a2a1a] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#7a4820]" />
                    Design Procedures per IS 456
                  </h3>
                  <p className="text-[10px] text-[#9a7a58]">Step-wise logic for rectangular and flanged RC beams.</p>
                </div>
                <BookOpen className="w-5 h-5 text-[#9a7a58] opacity-20" />
              </div>

              {/* Rectangular Beam Procedures */}
              <div className="space-y-4">
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-2 border-t-amber-500">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-[#7a4820]">
                    4.2 Design of Rectangular Beams
                  </h4>
                  
                  <div className="space-y-4">
                    {/* Case I */}
                    <div className="border-l-4 border-amber-300 pl-3 bg-amber-50/20 p-2.5 rounded-r-lg">
                      <div className="flex items-center gap-2 mb-2 font-bold text-[10.5px] text-[#3a2a1a]">
                        <span className="bg-amber-100 text-amber-800 px-1.5 rounded">Case I</span>
                        <span>Dimensions (b, d) are Known</span>
                      </div>
                      <div className="text-[10px] text-[#5a4030] space-y-2">
                        <p>1. Calculate <InlineMath math="M_{u,lim} = Q \cdot f_{ck} \cdot b \cdot d^2" />.</p>
                        <p>2. Compare Design Moment <InlineMath math="M_u" /> with <InlineMath math="M_{u,lim}" />:</p>
                        <ul className="pl-4 space-y-1 font-medium">
                          <li className="text-green-800">• If <InlineMath math="M_u \le M_{u,lim}" />: <strong>Singly Reinforced</strong>. Calculate <InlineMath math="A_{st}" />.</li>
                          <li className="text-red-800">• If <InlineMath math="M_u > M_{u,lim}" />: <strong>Doubly Reinforced</strong>. Provide <InlineMath math="A_{sc}" /> to handle excess moment.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Case II */}
                    <div className="border-l-4 border-emerald-200 pl-3 bg-emerald-50/20 p-2.5 rounded-r-lg">
                      <div className="flex items-center gap-2 mb-2 font-bold text-[10.5px] text-[#3a2a1a]">
                        <span className="bg-emerald-100 text-emerald-800 px-1.5 rounded">Case II</span>
                        <span>Dimensions are NOT Known</span>
                      </div>
                      <div className="text-[10px] text-[#5a4030] space-y-2">
                        <p>1. <strong>Economy Rule:</strong> Proportion section such that <InlineMath math="M_u \approx M_{u,lim}" />. Adopt <InlineMath math="b \approx 0.5d" />.</p>
                        <p>2. Find effective depth <InlineMath math="d = \sqrt{M_u / (Q \cdot f_{ck} \cdot b)}" />.</p>
                        <p>3. Check Serviceability (span/depth ratio) for final dimension adoption.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Flanged Beam Procedures */}
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-2 border-t-blue-500">
                  <h4 className="text-[11px] font-bold mb-4 uppercase tracking-wider text-blue-900 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    4.3 Design of Flanged Sections
                  </h4>
                  
                  <div className="mb-6">
                    <p className="text-[10px] font-bold text-blue-800 mb-2 uppercase border-b border-blue-50 pb-1">Context: Effective Width Concept</p>
                    <EffectiveWidthVisual />
                  </div>

                  <div className="flex gap-3 mb-6">
                    <div className="flex-1 bg-blue-50/30 p-2 rounded-lg border border-blue-100 text-center">
                      <p className="text-[9px] font-bold text-blue-800">T-Beam (bf)</p>
                      <p className="text-[8px] font-mono mt-1 opacity-70">l0/6 + bw + 6Df</p>
                    </div>
                    <div className="flex-1 bg-blue-50/30 p-2 rounded-lg border border-blue-100 text-center">
                      <p className="text-[9px] font-bold text-blue-800">L-Beam (bf)</p>
                      <p className="text-[8px] font-mono mt-1 opacity-70">l0/12 + bw + 3Df</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <p className="text-[10.5px] font-bold text-blue-900 flex items-center gap-2 border-l-4 border-blue-400 pl-2">
                      <Activity className="w-3 h-3" /> Analysis Logic (N.A. Location)
                    </p>
                    
                    <div className="space-y-4">
                      {/* Case A */}
                      <div className="p-3 border border-green-100 rounded-xl bg-green-50/5">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-[10px] font-bold text-green-800 uppercase">Case I: xu ≤ Df</p>
                          <span className="text-[8px] bg-green-100 px-1.5 rounded text-green-700">Rectangular</span>
                        </div>
                        <p className="text-[9.5px] text-green-700 leading-tight mb-3 italic">Neutral Axis falls within the flange. The total compression is provided by the rectangular area (bf × xu).</p>
                        <TBeamAnalysisVisual caseType="A" />
                        <div className="mt-3 p-2 bg-green-50 rounded border border-green-100">
                           <p className="text-[9px] font-bold text-green-900">Governing Formula:</p>
                           <BlockMath math="M_u = 0.36 \cdot f_{ck} \cdot b_f \cdot x_u (d - 0.42 x_u)" />
                        </div>
                      </div>

                      {/* Case B */}
                      <div className="p-3 border border-red-100 rounded-xl bg-red-50/5">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-[10px] font-bold text-red-800 uppercase">Case II: xu {'>'} Df</p>
                          <span className="text-[8px] bg-red-100 px-1.5 rounded text-red-700">T-Shaped</span>
                        </div>
                        <p className="text-[9.5px] text-red-700 leading-tight mb-3 italic">Neutral Axis falls in the web. Compression zone is now T-shaped. Annex G logic applies.</p>
                        <TBeamAnalysisVisual caseType="B" />
                        <div className="mt-3 p-2 bg-red-50 rounded border border-red-100">
                           <p className="text-[9px] font-bold text-red-900">Decomposition Rule:</p>
                           <p className="text-[8.5px] text-red-800 leading-relaxed italic">The compression force C is split: C_web (bw area) + C_flange (overhanging flange area).</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DRS detail */}
                <div className="p-3 bg-white border border-[#cdc0aa] rounded-xl shadow-sm">
                   <h4 className="text-[10px] font-bold mb-2 uppercase text-[#c82020]">Doubly Reinforced Mechanics</h4>
                   <div className="bg-[#fdf8f2] p-2.5 rounded-lg border border-[#f0ebe0] space-y-2 text-[9.5px]">
                      <div className="flex justify-between text-[#3a2a1a] font-medium border-b border-[#f0ebe0] pb-1">
                        <span>Total Tension Steel:</span>
                        <InlineMath math="A_{st} = A_{st1} + A_{st2}" />
                      </div>
                      <div className="flex justify-between text-[#3a2a1a] font-medium">
                        <span>Compression Steel:</span>
                        <InlineMath math="A_{sc} = \frac{M_u - M_{u,lim}}{(f_{sc} - f_{cc})(d-d')}" />
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'shear' && (
            <motion.div
              key="shear"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 pb-8"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-[#3a2a1a]">5.0 Design for Shear, Torsion & Bond</h3>
                  <p className="text-[10px] text-[#9a7a58]">Diagonal tension, twisting moments, and reinforcement anchorage.</p>
                </div>
                <ShieldCheck className="w-5 h-5 text-amber-600 opacity-30" />
              </div>

              {/* 5.1 & 5.2: Shear Mechanics */}
              <div className="space-y-4">
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-red-500">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-red-900 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    5.1 & 5.2 Shear Stress & Behavior
                  </h4>
                  
                  <div className="space-y-3 mb-4">
                    <p className="text-[10px] leading-relaxed text-[#5a4030]">
                      Transverse loads create bending and shear. Nominal shear stress is calculated for rectangular beams:
                    </p>
                    <div className="bg-red-50 p-4 rounded-lg border border-red-100 flex flex-col items-center">
                      <BlockMath math="\tau_v = \frac{V_u}{bd}" />
                      <p className="text-[8px] mt-2 opacity-70">Vu: Factored Shear | b: Width | d: Effective Depth</p>
                    </div>
                  </div>

                  <ShearStirrupVisual />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="space-y-2">
                       <p className="text-[10px] font-bold text-[#3a2a1a]">Behavioral Comparison</p>
                       <div className="bg-gray-50 border border-gray-100 p-3 rounded-lg text-[9px] space-y-2">
                         <p><strong>τc:</strong> Design shear strength. Depends on %pt (<InlineMath math="\frac{100A_{st}}{bd}" />) and Grade.</p>
                         <p><strong>τc,max:</strong> Ceiling value for Concrete Grade (prevents compression crushing).</p>
                         <div className="p-1.5 bg-white border rounded text-[#c82020] font-bold">M20 Standard: τc,max = 2.8 N/mm²</div>
                       </div>
                    </div>
                    <div className="space-y-3">
                      <div className="p-2.5 bg-green-50/50 border border-green-100 rounded-lg">
                        <p className="text-[9.5px] font-bold text-green-800 mb-1">Rule 1: If τv {"<"} τc</p>
                        <p className="text-[9px] text-green-700">Safe. Provide <strong>Min Stirrups</strong> (sv ≤ 0.75d, 300mm):</p>
                        <div className="mt-1 font-mono text-[8.5px] bg-white p-1 rounded border border-green-50 text-center">
                           sv = (0.87 * fy * Asv) / (0.4 * b)
                        </div>
                      </div>
                      <div className="p-2.5 bg-amber-50/50 border border-amber-100 rounded-lg">
                        <p className="text-[9.5px] font-bold text-amber-800 mb-1">Rule 2: If τc {"<"} τv {"<"} τc,max</p>
                        <p className="text-[9px] text-amber-700">Design steel for excess: <InlineMath math="V_{us} = V_u - \tau_c bd" /></p>
                        <div className="mt-1 font-mono text-[8.5px] bg-white p-1 rounded border border-amber-50 text-center">
                           sv = (0.87 * fy * Asv * d) / Vus
                        </div>
                      </div>
                      <div className="p-2.5 bg-red-50/50 border border-red-100 rounded-lg">
                        <p className="text-[9.5px] font-bold text-red-800 mb-1">Rule 3: If τv {">"} τc,max</p>
                        <p className="text-[9px] text-red-700 font-bold italic">RE-DESIGN: Structural web crushing imminent.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5.3: Torsion Logic */}
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-purple-500">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-purple-900 flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    5.3 Design for Torsion
                  </h4>
                  <p className="text-[10px] text-[#5a4030] leading-relaxed mb-4">
                    Torsion acts as "equivalent shear" and "equivalent bending". Open stirrups are forbidden; closed hoops are mandatory.
                  </p>

                  <TorsionDetailVisual />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-purple-50 p-3 rounded-xl border border-purple-100 space-y-3">
                      <div>
                        <p className="text-[9.5px] font-bold text-purple-900 mb-1">Equivalent Shear (Ve)</p>
                        <div className="bg-white p-2 rounded text-center border border-purple-100">
                          <InlineMath math="V_e = V_u + 1.6(T_u / b)" />
                        </div>
                      </div>
                      <div>
                         <p className="text-[9.5px] font-bold text-purple-900 mb-1">Spacing sv (Min of):</p>
                         <ul className="text-[8.5px] text-purple-800 space-y-1">
                           <li>• Stress-based: <InlineMath math="\frac{0.87 f_y A_{sv} b_1 d_1}{T_u + 0.4 V_u b_1}" /></li>
                           <li>• Shear-based: <InlineMath math="\frac{0.87 f_y A_{sv}}{(\tau_{ve} - \tau_c)b}" /></li>
                           <li>• Geometry: <InlineMath math="\frac{x_1 + y_1}{4}" /></li>
                           <li>• Code Max: 300 mm</li>
                         </ul>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <p className="text-[9px] font-bold mb-2 uppercase text-gray-700 border-b pb-1">Combined Moment (Me)</p>
                        <p className="text-[8.5px] mb-2">Torsion adds to flexure: <InlineMath math="M_t = T_u \frac{1+D/b}{1.7}" /></p>
                        <div className="space-y-1 text-[9px]">
                           <div className="flex justify-between"><span>Tension Face:</span><span className="font-bold">Me1 = Mu + Mt</span></div>
                           <div className="flex justify-between"><span>Compr. Face:</span><span className="font-bold">Me2 = Mt - Mu</span></div>
                        </div>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                         <p className="text-[9.5px] font-bold text-blue-900 flex items-center gap-2"><CheckCircle className="w-3 h-3"/> Side Face Reinforcement</p>
                         <p className="text-[8.5px] text-blue-800 italic mt-1 leading-relaxed">
                           Required if overall depth D {">"} 450 mm when torsion is present. 
                           Area = 0.1% Web Area, distributed equally on both faces.
                         </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5.4, 5.5, 5.6: Bond & Anchorage */}
                <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-emerald-500">
                  <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    5.4 - 5.6 Bond & Anchorage
                  </h4>
                  
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1">
                        <p className="text-[10px] font-bold mb-2">Development Length (Ld)</p>
                        <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100 text-center">
                          <BlockMath math="L_d = \frac{\phi \sigma_s}{4 \tau_{bd}}" />
                          <p className="text-[8px] opacity-70 mt-1 italic">Stress transfer without slippage</p>
                        </div>
                      </div>
                      <div className="flex-1 grid grid-cols-2 gap-2 text-[8.5px]">
                        <div className="p-2 bg-emerald-50/30 border border-emerald-100 rounded-lg flex flex-col items-center text-center">
                           <span className="font-bold text-emerald-800">Deformed Bars</span>
                           <span className="text-emerald-700">τbd × 1.6</span>
                           <span className="text-[7.5px] opacity-70">Mechanical ribs extra bond</span>
                        </div>
                        <div className="p-2 bg-emerald-50/30 border border-emerald-100 rounded-lg flex flex-col items-center text-center">
                           <span className="font-bold text-emerald-800">Compression</span>
                           <span className="text-emerald-700">τbd × 1.25</span>
                           <span className="text-[7.5px] opacity-70">Poisson effect expansion</span>
                        </div>
                      </div>
                    </div>

                    <AnchorageVisual />

                    <div className="space-y-4">
                      <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl relative">
                        <p className="text-[9.5px] font-bold text-emerald-900 mb-3 uppercase flex items-center gap-2">
                           <Calculator className="w-3.5 h-3.5" /> Lap Splice Rules (IS 456 Cl. 26.2.5)
                        </p>
                        <LapSpliceVisual />
                        <div className="grid grid-cols-3 gap-2 mt-4">
                           <div className="p-2 bg-white rounded border border-gray-200 text-center">
                             <p className="text-[8px] font-bold text-gray-500 uppercase">Flexural Tension</p>
                             <p className="text-[9.5px] font-mono">max(Ld, 300)</p>
                           </div>
                           <div className="p-2 bg-white rounded border border-gray-200 text-center">
                             <p className="text-[8px] font-bold text-gray-500 uppercase">Direct Tension</p>
                             <p className="text-[9.5px] font-mono">max(2Ld, 30φ)</p>
                           </div>
                           <div className="p-2 bg-white rounded border border-gray-200 text-center">
                             <p className="text-[8px] font-bold text-gray-500 uppercase">Compression</p>
                             <p className="text-[9.5px] font-mono">Ld (min 24φ)</p>
                           </div>
                        </div>
                        <div className="mt-4 p-2 bg-amber-50 rounded border border-amber-100 text-[8.5px] text-amber-900 italic">
                          <strong>Note:</strong> Splice factors (1.4 or 2.0) apply if cover {"<"} 2φ or spacing {"<"} 6φ. Different diameters? Use smaller bar φ for length.
                        </div>
                      </div>

                      <div className="p-4 bg-[#3a2a1a] rounded-xl text-white shadow-md">
                        <p className="text-[10px] font-bold mb-2 flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-amber-300" />
                          5.6 Flexural Bond: The Support Constraint
                        </p>
                        <div className="flex gap-4 items-center">
                          <div className="flex-1 bg-white/10 p-2 rounded-lg text-center">
                            <BlockMath math="L_d \le \frac{M_1}{V} + L_0" />
                          </div>
                          <p className="flex-1 text-[9px] opacity-90 leading-relaxed">
                            Ensures tension bars don't slip near supports. <br/>
                            <span className="text-amber-200 font-bold">1.3 Multiplier</span> applies if end of reinforcement is confined by compressive reaction.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'service' && (
            <motion.div
              key="service"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 pb-8"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-[#3a2a1a]">6.0 Limit States of Serviceability</h3>
                  <p className="text-[10px] text-[#9a7a58]">Ensuring functionality, durability, and aesthetics via Deflection & Cracking control.</p>
                </div>
                <Activity className="w-5 h-5 text-[#3a2a1a] opacity-20" />
              </div>

              {/* 6.1 Section Elastic Theory */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-indigo-500">
                <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-indigo-900 flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  6.1 Elastic Theory of Sections
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-2.5 bg-indigo-50/50 border border-indigo-100 rounded-lg">
                    <p className="text-[9.5px] font-bold text-indigo-800 mb-1">Uncracked</p>
                    <p className="text-[8.5px] text-indigo-700 leading-tight">Moment <InlineMath math="M < M_{cr}" />. Concrete tensile stress ≤ Modulus of Rupture (<InlineMath math="0.7\sqrt{f_{ck}}" />). Moment of inertia is Gross (<InlineMath math="I_g" />).</p>
                  </div>
                  <div className="p-2.5 bg-amber-50/50 border border-amber-100 rounded-lg">
                    <p className="text-[9.5px] font-bold text-amber-800 mb-1">Cracked</p>
                    <p className="text-[8.5px] text-amber-700 leading-tight">Moment <InlineMath math="M \gg M_{cr}" />. Tension zone concrete carries zero stress. All tension in steel. Inertia drops to <InlineMath math="I_{cr}" />.</p>
                  </div>
                  <div className="p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-lg">
                    <p className="text-[9.5px] font-bold text-emerald-800 mb-1">Partially Cracked</p>
                    <p className="text-[8.5px] text-emerald-700 leading-tight">Transition phase (Tension Stiffening). Codes use <strong>Effective Inertia</strong> (<InlineMath math="I_{eff}" />), a weighted average of Ig and Icr.</p>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-gray-50 rounded-lg text-center border border-gray-100">
                   <p className="text-[10px] font-bold text-gray-700 mb-2 italic">Effective Moment of Inertia (IS 456 Annex C)</p>
                   <BlockMath math="I_{eff} = \frac{I_{cr}}{1 - \frac{1.2 M_{cr}}{M}(1 - \frac{x}{d})\frac{I_{cr}}{I_g}}" />
                   <p className="text-[8px] text-gray-500">Bounded as: <InlineMath math="I_{cr} \le I_{eff} \le I_g" /></p>
                </div>
              </div>

              {/* 6.2 Deflection Mechanics */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-red-500">
                <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-red-900 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  6.2 Short & Long-Term Deflections
                </h4>
                
                <DeflectionVisual />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="p-3 bg-red-50/50 border border-red-100 rounded-xl">
                    <p className="text-[10px] font-bold text-red-900 mb-2 uppercase border-b border-red-100 pb-1">Instantaneous (Short-Term)</p>
                    <ul className="text-[9px] text-red-800 space-y-1.5">
                      <li>• Elastic deflection upon load application.</li>
                      <li>• Calculated using <InlineMath math="E_c = 5000\sqrt{f_{ck}}" />.</li>
                      <li>• Uses <InlineMath math="I_{eff}" /> for sectional stiffness.</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl">
                    <p className="text-[10px] font-bold text-amber-900 mb-2 uppercase border-b border-amber-100 pb-1">Long-Term Effects</p>
                    <div className="space-y-2 text-[9px] text-amber-800">
                      <p><strong>Creep:</strong> Deformation under sustained load. Factor <InlineMath math="\theta" /> ranges from 2.2 (7-day) to 1.1 (1-year).</p>
                      <p><strong>Shrinkage:</strong> Concrete drying induces downward curvature in asymmetric sections.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6.3 Control Strategy */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-blue-500">
                <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-blue-900 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  6.3 Empirical Control of Deflection
                </h4>
                <p className="text-[10px] text-blue-800 mb-4 opacity-80 leading-relaxed italic">
                  Calculating exact deflections is complex. IS 456 uses a simplified "Span-to-Effective Depth" (L/d) limit approach.
                </p>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="p-2 bg-blue-50/50 border border-blue-200 rounded-lg text-center">
                    <p className="text-[8px] font-bold text-blue-400">CANTILEVER</p>
                    <p className="text-[14px] font-bold text-blue-900 italic">7</p>
                  </div>
                  <div className="p-2 bg-blue-50/50 border border-blue-200 rounded-lg text-center shadow-inner">
                    <p className="text-[8px] font-bold text-blue-400 uppercase">Simply Supported</p>
                    <p className="text-[14px] font-bold text-blue-900 italic">20</p>
                  </div>
                  <div className="p-2 bg-blue-50/50 border border-blue-200 rounded-lg text-center">
                    <p className="text-[8px] font-bold text-blue-400">CONTINUOUS</p>
                    <p className="text-[14px] font-bold text-blue-900 italic">26</p>
                  </div>
                </div>

                <div className="bg-[#f5f0e8] p-3 rounded-lg border border-[#cdc0aa]">
                  <p className="text-[9.5px] font-bold text-[#7a4820] mb-2 uppercase flex items-center gap-2">
                    <Calculator className="w-3.5 h-3.5" /> Modification Factors
                  </p>
                  <div className="space-y-2 text-[9px] text-[#5a4030]">
                    <div className="flex justify-between items-center border-b border-white pb-1">
                      <span><strong>k1:</strong> Tension Steel Amount</span>
                      <span className="text-[8px] opacity-70 italic">Higher Ast reduces limit</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white pb-1">
                      <span><strong>k2:</strong> Compression Steel Amount</span>
                      <span className="text-[8px] font-bold text-green-700">Increases limit</span>
                    </div>
                    <div className="flex justify-between items-center pb-1">
                      <span><strong>k3:</strong> Flange Ratio (bw/bf)</span>
                      <span className="text-[8px] opacity-70">Reduces limit for T-beams</span>
                    </div>
                  </div>
                  <div className="mt-2 text-center text-red-900 font-bold text-[10px]">
                    Required Effective Depth (d) ≥ Span / (Basic × k1 × k2 × k3)
                  </div>
                </div>
              </div>

              {/* 6.4 Cracking Control */}
              <div className="p-4 bg-white border border-[#cdc0aa] rounded-xl shadow-sm border-t-4 border-t-emerald-500">
                <h4 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  6.4 Control of Cracking
                </h4>
                <p className="text-[10px] text-emerald-800 opacity-80 mb-4 leading-relaxed">
                  Cracking is inevitable in RC tension zones. IS 456 detatiling rules aim to control <strong>Crack Widths</strong> for aesthetics and corrosion prevention.
                </p>

                <div className="grid grid-cols-3 gap-2 mb-6">
                  <div className="p-2 border border-emerald-100 rounded-lg bg-emerald-50/30 text-center">
                    <p className="text-[8px] text-emerald-600 font-bold uppercase mb-1">Mild Exp.</p>
                    <p className="text-[11px] font-bold text-emerald-900">0.3 mm</p>
                  </div>
                  <div className="p-2 border border-emerald-100 rounded-lg bg-emerald-50/30 text-center">
                    <p className="text-[8px] text-emerald-600 font-bold uppercase mb-1">Moderate</p>
                    <p className="text-[11px] font-bold text-emerald-900">0.2 mm</p>
                  </div>
                  <div className="p-2 border border-emerald-100 rounded-lg bg-emerald-50/30 text-center">
                    <p className="text-[8px] text-emerald-600 font-bold uppercase mb-1">Severe</p>
                    <p className="text-[11px] font-bold text-emerald-900">0.1 mm</p>
                  </div>
                </div>

                <CrackControlVisual />

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-emerald-50/20 border border-emerald-100 rounded-xl">
                    <p className="text-[10px] font-bold text-emerald-900 mb-2 uppercase border-b border-emerald-100 pb-1">Bar Spacing Rule</p>
                    <p className="text-[9px] text-emerald-800 leading-relaxed italic">
                      Crack width depends heavily on the distance to the nearest reinforcing bar. Strictly limiting <strong>Center-to-Center Spacing</strong> of tension bars is the primary control mechanism.
                    </p>
                  </div>
                  <div className="p-3 bg-emerald-50/20 border border-emerald-100 rounded-xl">
                    <p className="text-[10px] font-bold text-emerald-900 mb-2 uppercase border-b border-emerald-100 pb-1">Surface Control</p>
                    <p className="text-[9px] text-emerald-800 leading-relaxed italic">
                      In deep beams (D {'>'} 450mm), <strong>Side Face Reinforcement</strong> (0.1% web area) controls thermal and shrinkage-induced web cracking.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'formulas' && (
             <motion.div
               key="formulas"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="grid gap-3 pb-8"
             >
               <div className="p-3 bg-white border border-[#d8cebb] rounded-xl shadow-sm border-t-2 border-t-amber-500 text-[#3a2a1a]">
                  <p className="text-[10px] font-bold text-[#3a2a1a] mb-2 uppercase tracking-tight flex items-center gap-2">
                    <Activity className="w-4 h-4 text-amber-600" />
                    2.5 Flexure & Shear Equations
                  </p>
                  <div className="space-y-4">
                     <div className="border-b border-[#f0ebe0] pb-2">
                        <p className="text-[9px] text-[#9a7a58] mb-1 italic">Neutral Axis Depth (xu):</p>
                        <BlockMath math="x_u = \frac{0.87 f_y A_{st}}{0.36 f_{ck} b}" />
                     </div>
                     <div className="border-b border-[#f0ebe0] pb-2">
                        <p className="text-[9px] text-[#9a7a58] mb-1 italic">Moment of Resistance (Mu):</p>
                        <BlockMath math="M_u = 0.36 f_{ck} b x_u (d - 0.42 x_u)" />
                     </div>
                     <div className="border-b border-[#f0ebe0] pb-2">
                        <p className="text-[9px] text-[#9a7a58] mb-1 italic">Shear Reinforcement (Vertical):</p>
                        <BlockMath math="V_{us} = \frac{0.87 f_y A_{sv} d}{s_v}" />
                     </div>
                     <div>
                        <p className="text-[9px] text-[#9a7a58] mb-2 italic text-blue-700">Flanged Beam Effective Width (bf):</p>
                        <div className="grid grid-cols-2 gap-2 text-[8px] font-mono text-[#3a2a1a]">
                           <div className="bg-blue-50/50 p-1.5 rounded border border-blue-100 flex flex-col items-center">
                             <span className="font-bold text-blue-800 mb-1 uppercase">T-Beam</span>
                             <InlineMath math="l_0 / 6 + b_w + 6D_f" />
                           </div>
                           <div className="bg-blue-50/50 p-1.5 rounded border border-blue-100 flex flex-col items-center">
                             <span className="font-bold text-blue-800 mb-1 uppercase">L-Beam</span>
                             <InlineMath math="l_0 / 12 + b_w + 3D_f" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="p-3 bg-white border border-[#d8cebb] rounded-xl shadow-sm border-t-2 border-t-green-500">
                  <p className="text-[10px] font-bold text-[#3a2a1a] mb-2 uppercase tracking-tight flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    Bond & Detailing Rules
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                        <span className="text-[10px] font-bold">Dev. Length (Ld):</span>
                        <InlineMath math="L_d = \frac{\phi \sigma_s}{4 \tau_{bd}}" />
                    </div>
                    
                    <div className="p-2 border border-amber-100 bg-amber-50/20 rounded-lg shadow-inner">
                      <p className="text-[9.5px] font-bold text-[#7a4820] mb-2">IS 456 Nominal Cover (Table 16):</p>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[8.5px] text-[#5a4030]">
                         <div className="flex justify-between border-b border-amber-100/30 pb-0.5"><span>Mild:</span><span className="font-bold">20 mm</span></div>
                         <div className="flex justify-between border-b border-amber-100/30 pb-0.5"><span>Moderate:</span><span className="font-bold">30 mm</span></div>
                         <div className="flex justify-between border-b border-amber-100/30 pb-0.5"><span>Severe:</span><span className="font-bold">45 mm</span></div>
                         <div className="flex justify-between border-b border-amber-100/30 pb-0.5"><span>Very Severe:</span><span className="font-bold">50 mm</span></div>
                      </div>
                    </div>

                    <div className="mt-2 text-[9px] space-y-1.5 px-1 bg-gray-50/50 p-2 rounded-lg">
                       <p className="flex justify-between opacity-80 border-b border-gray-100 pb-1 italic">
                         <span>*τbd increases by 60% for deformed bars</span>
                       </p>
                       <p className="flex items-start gap-2 text-[#3a2a1a]">
                         <span className="text-red-500 font-bold">•</span>
                         <span><strong>Min Stirrup:</strong> <InlineMath math="\frac{A_{sv}}{bs_v} \ge \frac{0.4}{0.87 f_y}" /></span>
                       </p>
                       <p className="flex items-start gap-2 text-[#3a2a1a]">
                         <span className="text-blue-500 font-bold">•</span>
                         <span><strong>Anchorage:</strong> U-Hook = 16φ, 90° Bend = 8φ</span>
                       </p>
                    </div>
                  </div>
               </div>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BeamDesignStudy;
