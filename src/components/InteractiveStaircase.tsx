import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore';

// Scale factor to map the user's model units (roughly 10cm per unit) 
// to our world units (meters). Original model was ~45 units long, 
// which is 4.5m. FH in Model3D is 3.8m.
// Let's calibrate: RI=1.5 in original, N=10, FH = 15 units.
// So 1 unit = FH / 15 = 3.8 / 15 ≈ 0.2533 meters.
// However, the original prompt's code used units where RI=1.5, TR=2.5, N=10.
// FH = 15. If we want FH=3.8, scale = 3.8/15 ≈ 0.25.

interface StaircaseProps {
  position: [number, number, number];
  height: number;
}

const TR = 0.25; 
const N = 10;    
const FW = 1.25;  
const GAP = 0.15; 
const WS = 0.16; 
const CV = 0.02; 
const LDep = 1.2; 

const matConc = new THREE.MeshPhongMaterial({ color: "#d4ccbe", shininess: 20, transparent: true, opacity: 0.92 });

function Step({ position, riser, name }: { position: [number, number, number], riser: number, name: string }) {
  const { setSelectedMember } = useAppStore();
  return (
    <mesh 
      position={position} 
      castShadow 
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        setSelectedMember({
          id: 'stair',
          label: name,
          type: 'stair',
          subTitle: 'Step Detail',
          description: `Monolithic step (R=${(riser*1000).toFixed(0)}mm, T=${(TR*1000).toFixed(0)}mm) cast with waist slab.`,
          steps: [],
          code: ''
        } as any);
      }}
    >
      <boxGeometry args={[FW, riser, TR]} />
      <meshPhongMaterial color="#d0c8bc" transparent opacity={0.92} />
    </mesh>
  );
}

function WaistSlab({ position, rotation, slopeLen, name }: { position: [number, number, number], rotation: [number, number, number], slopeLen: number, name: string }) {
  const { setSelectedMember } = useAppStore();
  return (
    <mesh 
      position={position} 
      rotation={rotation} 
      castShadow 
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        setSelectedMember({
          id: 'stair',
          label: name,
          type: 'stair',
          subTitle: 'Waist Slab',
          description: `RCC waist slab (${(WS*1000).toFixed(0)}mm thick) providing structural support for the steps.`,
          steps: [],
          code: ''
        } as any);
      }}
    >
      <boxGeometry args={[FW, WS, slopeLen]} />
      <primitive object={matConc} attach="material" />
    </mesh>
  );
}

function Landing({ position, args, name }: { position: [number, number, number], args: [number, number, number], name: string }) {
  const { setSelectedMember } = useAppStore();
  return (
    <mesh 
      position={position} 
      castShadow 
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        setSelectedMember({
          id: 'stair',
          label: name,
          type: 'stair',
          subTitle: 'Landing Slab',
          description: `RCC landing slab (${(WS*1000).toFixed(0)}mm thick) connecting the flights.`,
          steps: [],
          code: ''
        } as any);
      }}
    >
      <boxGeometry args={args} />
      <primitive object={matConc} attach="material" />
    </mesh>
  );
}

function Rebar({ position, rotation, args, color }: { position: [number, number, number], rotation?: [number, number, number], args: [number, number, number, number?], color: string }) {
  return (
    <mesh position={position} rotation={rotation}>
      <cylinderGeometry args={args as any} />
      <meshPhongMaterial color={color} shininess={80} />
    </mesh>
  );
}

export default function InteractiveStaircase({ position, height }: StaircaseProps) {
  const activeFilter = useAppStore(state => state.activeFilter);
  const isVisible = activeFilter === 'All' || activeFilter === 'Stair';

  if (!isVisible) return null;

  const riser = (height / 2) / N;
  const th = Math.atan2(riser, TR);
  const slopeLen = Math.hypot(TR, riser) * N;
  const flightHeight = height / 2;

  return (
    <group position={position}>
      {/* Flight 1 */}
      <group position={[FW / 2, 0, 0]}>
        {/* Landing 1 (Ground) */}
        <Landing name="Ground Landing" position={[0, WS / 2, -LDep / 2]} args={[FW, WS, LDep]} />
        
        {/* Waist Slab 1 */}
        <WaistSlab 
          name="Waist Slab 1"
          position={[0, flightHeight / 2 - (WS / 2) * Math.cos(th), (N * TR) / 2 + Math.sin(th) * (WS / 2)]} 
          rotation={[-th, 0, 0]} 
          slopeLen={slopeLen}
        />

        {/* Steps 1 */}
        {Array.from({ length: N }).map((_, i) => (
          <Step 
            key={`s1-${i}`} 
            riser={riser}
            position={[0, i * riser + riser / 2, i * TR + TR / 2]} 
            name={`Step ${i + 1}`}
          />
        ))}

        {/* Main Bars Flight 1 */}
        {Array.from({ length: 6 }).map((_, i) => {
          const x = -FW / 2 + CV + 0.05 + i * (FW - 2 * CV) / 5;
          return (
            <group key={`mb1-${i}`} position={[x, flightHeight / 2, (N * TR) / 2]} rotation={[-th, 0, 0]}>
               <Rebar args={[0.007, 0.007, slopeLen + 1.0, 8]} color="#cc2828" position={[0, -WS/2 + CV + 0.007, 0]} rotation={[Math.PI/2, 0, 0]} />
            </group>
          );
        })}
      </group>

      {/* Mid Landing */}
      <Landing 
        name="Mid Landing" 
        position={[FW + GAP / 2, flightHeight + WS / 2, N * TR + LDep / 2]} 
        args={[FW * 2 + GAP, WS, LDep]} 
      />

      {/* Flight 2 */}
      <group position={[FW + GAP + FW / 2, flightHeight, 0]}>
        {/* Waist Slab 2 */}
        <WaistSlab 
          name="Waist Slab 2"
          position={[0, flightHeight / 2 - (WS / 2) * Math.cos(th), (N * TR) / 2 - Math.sin(th) * (WS / 2)]} 
          rotation={[th, 0, 0]} 
          slopeLen={slopeLen}
        />

        {/* Steps 2 */}
        {Array.from({ length: N }).map((_, i) => (
          <Step 
            key={`s2-${i}`} 
            riser={riser}
            position={[0, (N - 1 - i) * riser + riser / 2, i * TR + TR / 2]} 
            name={`Step ${N + i + 1}`}
          />
        ))}

        {/* Main Bars Flight 2 */}
        {Array.from({ length: 6 }).map((_, i) => {
          const x = -FW / 2 + CV + 0.05 + i * (FW - 2 * CV) / 5;
          return (
            <group key={`mb2-${i}`} position={[x, flightHeight / 2, (N * TR) / 2]} rotation={[th, 0, 0]}>
               <Rebar args={[0.007, 0.007, slopeLen + 1.0, 8]} color="#cc2828" position={[0, -WS/2 + CV + 0.007, 0]} rotation={[Math.PI/2, 0, 0]} />
            </group>
          );
        })}
      </group>

      {/* Upper Landing */}
      <Landing 
        name="Upper Landing" 
        position={[FW + GAP + FW / 2, 2 * flightHeight + WS / 2, -LDep / 2]} 
        args={[FW, WS, LDep]} 
      />
    </group>
  );
}

