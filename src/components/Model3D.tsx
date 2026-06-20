import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid, Environment, ContactShadows, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore';
import { MEMBER_DATA } from '../data/members';

import InteractiveStaircase from './InteractiveStaircase';

const S = 5.2;          // bay span
const FH = 3.8;         // floor-to-floor height
const NF = 2;           // number of floors
const CW = 0.38;        // column width
const FTW = 1.92;       // footing plan width
const FTH = 0.46;       // footing height
const BH = 0.48;        // beam height
const BW = 0.30;        // beam width
const SLT = 0.14;       // slab thickness
const RR = 0.030;       // rebar radius
const TR = 0.024;       // tie wire radius
const REXT = 0.52;      // rebar extension above column

const CGRID = [[0, 0], [S, 0], [0, S], [S, S]];

function LongRebar({ px, py, pz, h }: { px: number; py: number; pz: number; h: number }) {
  const activeFilter = useAppStore((state) => state.activeFilter);
  if (activeFilter !== 'All' && activeFilter !== 'Column' && activeFilter !== 'Stair') return null;

  return (
    <mesh position={[px, py, pz]} castShadow={false}>
      <cylinderGeometry args={[RR, RR, h, 8]} />
      <meshPhongMaterial color="#cc2828" shininess={80} specular={new THREE.Color("#ff8888")} />
    </mesh>
  );
}

function Tie({ px, py, pz, lx, ly, lz }: { px: number; py: number; pz: number; lx: number; ly: number; lz: number }) {
  const activeFilter = useAppStore((state) => state.activeFilter);
  if (activeFilter !== 'All' && activeFilter !== 'Column' && activeFilter !== 'Stair') return null;

  return (
    <mesh position={[px, py, pz]}>
      <boxGeometry args={[lx, ly, lz]} />
      <meshPhongMaterial color="#28aa38" shininess={60} specular={new THREE.Color("#88ff88")} />
    </mesh>
  );
}

function StructuralMemberMesh({ args, position, color, type, opacity = 1, customId, customLabel }: { args: any; position: [number, number, number]; color: string; type: 'footing' | 'column' | 'beam' | 'slab' | 'stair'; opacity?: number; customId?: string; customLabel?: string }) {
  const { selectedMember, setSelectedMember, activeFilter } = useAppStore();
  const id = customId || type;
  const isSelected = selectedMember?.id === id;
  const isVisible = activeFilter === 'All' || activeFilter === type.charAt(0).toUpperCase() + type.slice(1);

  if (!isVisible) return null;

  return (
    <mesh
      position={position}
      castShadow
      receiveShadow
      onClick={(e: any) => {
        e.stopPropagation();
        setSelectedMember({
          ...MEMBER_DATA[type],
          id: id,
          label: customLabel || MEMBER_DATA[type].label
        });
      }}
    >
      <boxGeometry args={args} />
      <meshPhongMaterial
        color={color}
        shininess={isSelected ? 50 : 20}
        transparent={opacity < 1}
        opacity={opacity}
        emissive={isSelected ? "#2a0f00" : "#000000"}
      />
      <Edges color={isSelected ? "#3a2a1a" : "#b8a888"} />
    </mesh>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const isExploded = useAppStore((state) => state.isExploded);

  useFrame(() => {
    if (groupRef.current) {
      // Automatic gentle rotation if no user interaction (simulated)
    }
  });

  const getExplodedOffset = (cx: number, cz: number, multiplier = 1) => {
    if (!isExploded) return [0, 0, 0];
    const dx = cx - S / 2;
    const dz = cz - S / 2;
    const len = Math.sqrt(dx * dx + dz * dz) || 1;
    return [(dx / len) * 1.5 * multiplier, 0, (dz / len) * 1.5 * multiplier];
  };

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Infrastructure elements */}
      {CGRID.map(([cx, cz], i) => {
        const [ox, , oz] = getExplodedOffset(cx, cz, 1.2);
        const footingPos: [number, number, number] = isExploded
          ? [cx + ox, -FTH / 2 - 0.8, cz + oz]
          : [cx, -FTH / 2, cz];

        return (
          <group key={`col-group-${i}`}>
            {/* Footing */}
            <StructuralMemberMesh
              args={[FTW, FTH, FTW]}
              position={footingPos}
              color="#b8b0a0"
              type="footing"
              customId={`footing-${i}`}
              customLabel={`Footing F${i + 1}`}
            />

            {/* Columns */}
            {Array.from({ length: NF }).map((_, fl) => {
              const yb = fl * FH;
              const colH = FH - BH + 0.04;
              const [colOx, , colOz] = getExplodedOffset(cx, cz, 1.0);
              const dy = isExploded ? fl * 0.8 : 0;
              const groupPos: [number, number, number] = isExploded
                ? [colOx, dy, colOz]
                : [0, 0, 0];

              return (
                <group key={`col-${i}-fl-${fl}`} position={groupPos}>
                  <StructuralMemberMesh
                    args={[CW, colH, CW]}
                    position={[cx, yb + colH / 2, cz]}
                    color="#d4ccbe"
                    type="column"
                    customId={`column-${i}-fl-${fl}`}
                    customLabel={`Column C${i + 1} (F${fl + 1})`}
                  />

                  {/* Long rebars inside column */}
                  {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b], ri) => (
                    <LongRebar
                      key={`rebar-${ri}`}
                      px={cx + a * (CW / 2 - 0.075)}
                      py={yb + colH / 2 - (fl === NF - 1 ? REXT / 2 : 0)}
                      pz={cz + b * (CW / 2 - 0.075)}
                      h={colH + (fl === NF - 1 ? REXT : 0.04)}
                    />
                  ))}

                  {/* Ties */}
                  {Array.from({ length: Math.round(colH / 0.32) }).map((_, ti) => {
                    const ty = yb + 0.18 + ti * (colH - 0.18) / Math.round(colH / 0.32);
                    const hs = CW / 2 - 0.06;
                    return (
                      <group key={`ties-${ti}`}>
                        <Tie px={cx} py={ty} pz={cz + hs} lx={CW - 0.08} ly={TR * 2} lz={TR * 2} />
                        <Tie px={cx} py={ty} pz={cz - hs} lx={CW - 0.08} ly={TR * 2} lz={TR * 2} />
                        <Tie px={cx + hs} py={ty} pz={cz} lx={TR * 2} ly={TR * 2} lz={CW - 0.12} />
                        <Tie px={cx - hs} py={ty} pz={cz} lx={TR * 2} ly={TR * 2} lz={CW - 0.12} />
                      </group>
                    );
                  })}
                </group>
              );
            })}
          </group>
        );
      })}

      {/* Beams and Slabs */}
      {Array.from({ length: NF }).map((_, flIndex) => {
        const fl = flIndex + 1;
        const y = fl * FH - BH / 2;
        const span = S - CW;
        const slabSy = fl * FH - SLT / 2;

        const beamYShift = isExploded ? fl * 0.4 : 0;
        const beam1Pos: [number, number, number] = [S / 2, y + beamYShift, 0 - (isExploded ? 1.0 : 0)];
        const beam2Pos: [number, number, number] = [S / 2, y + beamYShift, S + (isExploded ? 1.0 : 0)];
        const beam3Pos: [number, number, number] = [0 - (isExploded ? 1.0 : 0), y + beamYShift, S / 2];
        const beam4Pos: [number, number, number] = [S + (isExploded ? 1.0 : 0), y + beamYShift, S / 2];
        const beam5Pos: [number, number, number] = [S / 2, y + beamYShift + (isExploded ? 0.5 : 0), S / 2];

        const slabPos: [number, number, number] = [S / 2, slabSy + (isExploded ? fl * 0.4 + 1.2 : 0), S / 2];

        return (
          <group key={`level-${fl}`}>
            {/* Beams */}
            <StructuralMemberMesh args={[span, BH, BW]} position={beam1Pos} color="#c88828" type="beam" />
            <StructuralMemberMesh args={[span, BH, BW]} position={beam2Pos} color="#c88828" type="beam" />
            <StructuralMemberMesh args={[BW, BH, span]} position={beam3Pos} color="#c88828" type="beam" />
            <StructuralMemberMesh args={[BW, BH, span]} position={beam4Pos} color="#c88828" type="beam" />
            <StructuralMemberMesh args={[span, BH * 0.82, BW * 0.82]} position={beam5Pos} color="#c88828" type="beam" />

            {/* Slabs */}
            <StructuralMemberMesh
              args={[S - CW * 0.5, SLT, S - CW * 0.5]}
              position={slabPos}
              color="#d49030"
              opacity={0.88}
              type="slab"
            />
          </group>
        );
      })}

      {/* Dog-Legged Staircase (Interactive Detail) */}
      <InteractiveStaircase
        position={[
          S + 0.6 + (isExploded ? 1.8 : 0),
          0.04 + (isExploded ? 0.3 : 0),
          S / 2 - 1.25
        ]}
        height={FH}
      />
    </group>
  );
}

export default function Model3D() {
  return (
    <div className="w-full h-full relative bg-[#ede8de]">
      <Canvas shadows gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[15, 10, 15]} fov={44} />
        <OrbitControls makeDefault target={[3.5, 2.6, 2.0]} />
        
        <ambientLight intensity={0.65} color="#fff8ef" />
        <directionalLight
          position={[18, 32, 22]}
          intensity={1.55}
          color="#ffe8b0"
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight position={[-14, 6, -12]} intensity={0.28} color="#d8eeff" />
        <Environment preset="city" />

        <Scene />

        <Grid
          infiniteGrid
          fadeDistance={50}
          fadeStrength={5}
          cellSize={1}
          sectionSize={5}
          sectionThickness={1.5}
          sectionColor="#d0c8ba"
          cellColor="#dad4c8"
          position={[0, -0.5, 0]}
        />
        <ContactShadows position={[0, -0.5, 0]} opacity={0.4} scale={40} blur={2} far={4} />
      </Canvas>
    </div>
  );
}
