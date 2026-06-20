import { StructuralMember } from '../store/useAppStore';

export const MEMBER_DATA: Record<string, StructuralMember> = {
  footing: {
    id: 'footing',
    type: 'footing',
    label: 'Isolated & Spread Footing',
    subTitle: 'IS 456:2000, Cl. 34 · SBC: 200 kN/m² · Min Cover: 50mm',
    description: 'Foundations transmit vertical/horizontal forces and moments safely to the soil. Spread footings support walls, while Isolated footings support single columns. Thickness varies by type (uniform, sloped, or stepped).',
    steps: [
      'Size: Area A = (P + 10% self-weight) / SBC',
      'Area proportioning for equal overhangs',
      'Net Soil Pressure: pu = 1.5P / (L×B)',
      'Depth by B.M. at face of column/wall',
      'Depth by One-Way Shear at distance d from face',
      'Depth by Two-Way (Punching) Shear at d/2 perimeter',
      'Check Force Transfer/Bearing stress at column base',
      'Calculation of Ast and development length check'
    ],
    code: 'IS 456:2000 Clause 34\n• Cl. 34.1.2: Minimum edge thickness (150mm on soil, 300mm on piles)\n• Cl. 34.2.3.2: Critical sections for Bending Moment\n• Cl. 34.2.4: Checking One-Way Shear (at d from face)\n• Cl. 31.6: Checking Two-Way (Punching) Shear (periphery d/2)\n• Cl. 34.4: Force transfer at bottom of column\n• Table 16: Nominal cover 50 mm for foundations'
  },
  column: {
    id: 'column',
    type: 'column',
    label: 'Slender RC Column',
    subTitle: 'IS 456:2000, Cl. 39 · Cover: 40 mm',
    description: 'Structural member subjected to predominantly axial compression. Capacity evaluated using P-M interaction diagrams. Detailing requires strict confinement via lateral ties or spirals.',
    steps: [
      'Classification: le/D < 12 (Short); le/D ≥ 12 (Slender)',
      'Unsupported Length (l) vs Effective Length (le)',
      'Calculate Minimum Eccentricity (emin = L/500 + D/30)',
      'Determine Moments: Primary (Mu) + Additional (Ma for slender)',
      'Select P-M interaction chart based on grade & d/D',
      'Long Steel: 0.8% - 6% (min 4 rect/6 circ bars)',
      'Transverse Ties: Pitch ≤ min(b, 16φ_long, 300mm)',
      'Final Check: Interaction equation for biaxial bending'
    ],
    code: 'IS 456:2000\n• Cl. 26.5.3: Longitudinal & Transverse reinf.\n• Cl. 39.1: Assumptions (0.002 max strain axial)\n• Cl. 25.4: Minimum eccentricity criteria\n• Cl. 39.7: Additional moments for slender columns\n• SP 16: Interaction diagrams for axial load/bending\n• Table 16: Min cover 40 mm (25mm if width < 200)'
  },
  beam: {
    id: 'beam',
    type: 'beam',
    label: 'Rectangular RC Beam',
    subTitle: 'IS 456:2000, Cl. 26.5.1, 40 · Cover: 25 mm',
    description: 'Horizontal flexural member. Singly reinforced if Mu < Mu,lim. Shear stirrups when τv > τc. T-beam action with composite slab.',
    steps: [
      'Size: D = l/12–l/15; b = D/2–D/3',
      'wu = 1.5(DL+LL); Mu = wu·l²/8 (SS)',
      'Check Mu vs Mu,lim = 0.138fck·bd² (Fe415)',
      'Ast from: Mu = 0.87fy·Ast·d(1−fy·Ast/fck·b·d)',
      'Check Ast,min = 0.85bd/fy; Ast,max = 4%bD',
      'τv = Vu/bd; find τc from Table 19',
      'Vus = Vu−τc·bd; Sv = 0.87fy·Asv·d/Vus',
      'Check l/d ratio and development length'
    ],
    code: 'IS 456:2000\n• Cl. 26.5.1.1: Ast,min = 0.85bd/fy\n• Cl. 26.5.1.2: Ast,max = 4% bD\n• Table 19: Design shear strength τc\n• Table 20: Max shear τc,max\n• Cl. 26.5.1.5: Sv,max = 0.75d or 300 mm\n• Cl. 26.2.1: Ld = 0.87fy·φ/(4τbd)\n• Cl. 23.2.1: l/d = 20 (SS), 26 (cont.), 7 (cant.)'
  },
  slab: {
    id: 'slab',
    type: 'slab',
    label: 'RC Floor Slabs',
    subTitle: 'IS 456:2000, Annex D · Cover: 15-20 mm',
    description: 'Planar flexural elements. One-Way if ly/lx > 2 (cylindrical bending); Two-Way if ly/lx ≤ 2 (saucer-like bending). Analysis uses effective span per m width.',
    steps: [
      'Classification: Check Aspect Ratio ly/lx',
      'Effective Depth (d): Based on L/d basic × k1 × k2 × k3',
      'Load (wu): 1.5 × (D.L. + L.L. + F.F.)',
      'Moments: Mx, My using Rankine or Table 26 (Restrained)',
      'SRURS Check: Ensure xu < xumax (Mu < Mulim)',
      'Reinforcement (Ast): Main + Distribution (min 0.12% bD)',
      'Shear Check: Ensure τv < k·τc (usually safe)',
      'Deflection Check: Final L/d check with modification factors'
    ],
    code: 'IS 456:2000\n• Cl. 23.2: Deflection Control (Span/depth limits)\n• Cl. 26.5.2: Min steel 0.12% HYSD / 0.15% Mild\n• Table 26: Bending moment coefficients for slabs\n• Cl. 40.2.1.1: Design shear strength k factor\n• Annex D: Design of Restrained Slabs\n• Table 16: Min cover for durability'
  },
  stair: {
    id: 'stair',
    type: 'stair',
    label: 'Dog-Legged Staircase',
    subTitle: 'IS 456:2000, Cl. 33 · Longitudinally Loaded',
    description: 'Stair spanning from landing to landing. Acts as a one-way waist slab. Critical detailing at re-entrant corners to prevent concrete spalling.',
    steps: [
      'Geometrical Design: Proportion R and T (T+2R = 600)',
      'Trial Depth: span/20 or 50mm per 1m span (min 100-125mm)',
      'Dead Load: Waist (γD·√(T²+R²)/T) + Steps (½RTγ/T)',
      'Effective Span (E.S.): C/c length capped at 1m landing max',
      'Moment Calculation: Mu = wu·l²/8 (Horizontal projection)',
      'Ast Calculation: Similar to Singly Reinforced Beam',
      'Detailing: Main soffit steel + Distribution bars',
      'Junction Rule: Cross bars at flight-landing intersection'
    ],
    code: 'IS 456:2000 Clause 33\n• Cl. 33.1: Effective span for stairs with bearings\n• Cl. 33.2: Load distribution common areas\n• IS 875: LL = 3 kN/m² (Residential) / 5 kN/m² (Public)\n• Detailing: Tension bars must not bend around re-entrant corners\n• SP 34: Crossing reinforcement at flight/landing junctions'
  },
};
