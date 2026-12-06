import { useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Billboard, Edges, Line, Text } from "@react-three/drei";
import * as THREE from "three";
import {
  STATIONS,
  type Locale,
  type StationId,
  type StationMeta,
} from "@/data/portfolio";
import type { CadPalette } from "./palette";

interface CadStationsProps {
  activeStation: StationId | null;
  onSelect: (id: StationId) => void;
  palette: CadPalette;
  locale: Locale;
  reducedMotion: boolean;
}

function createGearGeometry(
  teeth: number,
  innerRadius: number,
  outerRadius: number,
  boreRadius: number,
  depth: number,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.35;
    const a3 = a0 + step * 0.65;
    const a4 = a0 + step * 0.8;

    const p0x = Math.cos(a0) * innerRadius;
    const p0y = Math.sin(a0) * innerRadius;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * innerRadius, Math.sin(a1) * innerRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * innerRadius, Math.sin(a4) * innerRadius);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 16,
  });
  geom.center();
  return geom;
}

interface HoloMaterialProps {
  wireColor: string;
  fillColor: string;
  fillOpacity: number;
}

function HoloMesh({
  geometry,
  position,
  rotation,
  wireColor,
  fillColor,
  fillOpacity,
}: HoloMaterialProps & {
  geometry: THREE.BufferGeometry;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <mesh geometry={geometry} position={position} rotation={rotation}>
      <meshBasicMaterial
        color={fillColor}
        transparent
        opacity={fillOpacity}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
      <Edges threshold={18} color={wireColor} />
    </mesh>
  );
}

/** MOD-01: Mechanical Gear Assembly (About & Philosophy) */
function GearAssembly({
  wireColor,
  accentColor,
  fillColor,
  highlighted,
  reducedMotion,
}: {
  wireColor: string;
  accentColor: string;
  fillColor: string;
  highlighted: boolean;
  reducedMotion: boolean;
}) {
  const mainGearRef = useRef<THREE.Group>(null);
  const pinionRef = useRef<THREE.Group>(null);

  const geoms = useMemo(
    () => ({
      mainGear: createGearGeometry(12, 0.56, 0.72, 0.22, 0.16),
      pinion: createGearGeometry(8, 0.32, 0.44, 0.12, 0.16),
      shaft: new THREE.CylinderGeometry(0.11, 0.11, 0.9, 12),
      baseBlock: new THREE.BoxGeometry(1.75, 0.14, 0.85),
    }),
    [],
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const speed = highlighted ? 0.55 : 0.22;
    if (mainGearRef.current) mainGearRef.current.rotation.z += delta * speed;
    if (pinionRef.current) pinionRef.current.rotation.z -= delta * speed * 1.5;
  });

  const fillOpacity = highlighted ? 0.22 : 0.11;

  return (
    <group>
      <HoloMesh
        geometry={geoms.baseBlock}
        position={[0, 0.12, 0]}
        wireColor={wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      <HoloMesh
        geometry={geoms.shaft}
        position={[-0.25, 0.95, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        wireColor={wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      <group ref={mainGearRef} position={[-0.25, 0.95, 0]}>
        <HoloMesh
          geometry={geoms.mainGear}
          wireColor={highlighted ? accentColor : wireColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity}
        />
      </group>
      <group ref={pinionRef} position={[0.65, 1.38, 0]}>
        <HoloMesh
          geometry={geoms.pinion}
          wireColor={accentColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity + 0.05}
        />
      </group>
    </group>
  );
}

/** MOD-02: Holographic CAD Terminal (Projects & Systems) */
function CadTerminal({
  wireColor,
  accentColor,
  fillColor,
  highlighted,
  reducedMotion,
}: {
  wireColor: string;
  accentColor: string;
  fillColor: string;
  highlighted: boolean;
  reducedMotion: boolean;
}) {
  const floatRef = useRef<THREE.Group>(null);

  const geoms = useMemo(
    () => ({
      desk: new THREE.BoxGeometry(1.75, 0.1, 1.05),
      stand: new THREE.BoxGeometry(0.28, 0.42, 0.18),
      monitor: new THREE.BoxGeometry(1.42, 0.86, 0.09),
      keyboard: new THREE.BoxGeometry(0.92, 0.05, 0.34),
      holoCardA: new THREE.BoxGeometry(0.46, 0.3, 0.02),
      holoCardB: new THREE.BoxGeometry(0.36, 0.24, 0.02),
    }),
    [],
  );

  useFrame(({ clock }) => {
    if (reducedMotion || !floatRef.current) return;
    floatRef.current.position.y = Math.sin(clock.getElapsedTime() * 1.6) * 0.05;
  });

  const fillOpacity = highlighted ? 0.22 : 0.11;

  return (
    <group rotation={[0, -0.35, 0]}>
      <HoloMesh
        geometry={geoms.desk}
        position={[0, 0.42, 0]}
        wireColor={wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      <HoloMesh
        geometry={geoms.stand}
        position={[0, 0.68, -0.22]}
        wireColor={wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      <HoloMesh
        geometry={geoms.monitor}
        position={[0, 1.15, -0.22]}
        wireColor={highlighted ? accentColor : wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      <HoloMesh
        geometry={geoms.keyboard}
        position={[0, 0.5, 0.24]}
        rotation={[0.08, 0, 0]}
        wireColor={wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      {/* Floating deterministic workflow nodes */}
      <group ref={floatRef}>
        <HoloMesh
          geometry={geoms.holoCardA}
          position={[-0.36, 1.24, 0.18]}
          rotation={[0, 0.18, 0]}
          wireColor={accentColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity + 0.06}
        />
        <HoloMesh
          geometry={geoms.holoCardB}
          position={[0.42, 1.04, 0.24]}
          rotation={[0, -0.2, 0]}
          wireColor={accentColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity + 0.06}
        />
      </group>
    </group>
  );
}

/** MOD-03: Blueprint Drafting Board (Field Notes & Blog) */
function BlueprintTable({
  wireColor,
  accentColor,
  fillColor,
  highlighted,
  reducedMotion,
}: {
  wireColor: string;
  accentColor: string;
  fillColor: string;
  highlighted: boolean;
  reducedMotion: boolean;
}) {
  const cubeRef = useRef<THREE.Mesh>(null);

  const geoms = useMemo(
    () => ({
      board: new THREE.BoxGeometry(1.55, 0.07, 1.1),
      sheetA: new THREE.BoxGeometry(1.22, 0.02, 0.82),
      sheetB: new THREE.BoxGeometry(0.9, 0.02, 0.6),
      leg: new THREE.BoxGeometry(0.08, 0.56, 0.08),
      ideaCube: new THREE.OctahedronGeometry(0.28, 0),
    }),
    [],
  );

  useFrame(({ clock }, delta) => {
    if (reducedMotion || !cubeRef.current) return;
    cubeRef.current.rotation.y += delta * (highlighted ? 0.9 : 0.4);
    cubeRef.current.position.y =
      1.26 + Math.sin(clock.getElapsedTime() * 1.9) * 0.06;
  });

  const fillOpacity = highlighted ? 0.22 : 0.11;

  return (
    <group rotation={[0, 0.3, 0]}>
      {(
        [
          [-0.62, 0.28, -0.4],
          [0.62, 0.28, -0.4],
          [-0.62, 0.22, 0.4],
          [0.62, 0.22, 0.4],
        ] as [number, number, number][]
      ).map((pos, idx) => (
        <HoloMesh
          key={idx}
          geometry={geoms.leg}
          position={pos}
          wireColor={wireColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity}
        />
      ))}
      <group position={[0, 0.6, 0]} rotation={[0.18, 0, 0]}>
        <HoloMesh
          geometry={geoms.board}
          wireColor={wireColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity}
        />
        <HoloMesh
          geometry={geoms.sheetA}
          position={[0, 0.06, 0]}
          wireColor={highlighted ? accentColor : wireColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity + 0.04}
        />
        <HoloMesh
          geometry={geoms.sheetB}
          position={[0.08, 0.11, 0.04]}
          rotation={[0, -0.08, 0]}
          wireColor={accentColor}
          fillColor={fillColor}
          fillOpacity={fillOpacity + 0.06}
        />
      </group>
      {/* Idea manifesting above the blueprint */}
      <mesh ref={cubeRef} geometry={geoms.ideaCube} position={[0, 1.26, 0]}>
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={highlighted ? 0.26 : 0.14}
          depthWrite={false}
        />
        <Edges threshold={10} color={accentColor} />
      </mesh>
    </group>
  );
}

/** MOD-04: Telemetry Signal Beacon (Contact) */
function SignalBeacon({
  wireColor,
  accentColor,
  fillColor,
  highlighted,
  reducedMotion,
}: {
  wireColor: string;
  accentColor: string;
  fillColor: string;
  highlighted: boolean;
  reducedMotion: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const geoms = useMemo(
    () => ({
      pedestal: new THREE.CylinderGeometry(0.42, 0.56, 0.24, 6),
      mast: new THREE.CylinderGeometry(0.1, 0.14, 1.05, 6),
      core: new THREE.IcosahedronGeometry(0.24, 0),
      ring: new THREE.TorusGeometry(0.55, 0.015, 8, 32),
    }),
    [],
  );

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.9) * 0.25;
      ringRef.current.rotation.y = t * 0.6;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = Math.PI / 2 - Math.cos(t * 0.7) * 0.35;
      ring2Ref.current.rotation.z = -t * 0.45;
    }
  });

  const fillOpacity = highlighted ? 0.22 : 0.11;

  return (
    <group>
      <HoloMesh
        geometry={geoms.pedestal}
        position={[0, 0.14, 0]}
        wireColor={wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      <HoloMesh
        geometry={geoms.mast}
        position={[0, 0.76, 0]}
        wireColor={wireColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity}
      />
      <HoloMesh
        geometry={geoms.core}
        position={[0, 1.42, 0]}
        wireColor={accentColor}
        fillColor={fillColor}
        fillOpacity={fillOpacity + 0.08}
      />
      <mesh ref={ringRef} geometry={geoms.ring} position={[0, 1.42, 0]}>
        <meshBasicMaterial
          color={highlighted ? accentColor : wireColor}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh
        ref={ring2Ref}
        geometry={geoms.ring}
        position={[0, 1.42, 0]}
        scale={0.72}
      >
        <meshBasicMaterial color={accentColor} transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

function StationModule({
  station,
  active,
  showLabel,
  onSelect,
  palette,
  locale,
  reducedMotion,
}: {
  station: StationMeta;
  active: boolean;
  showLabel: boolean;
  onSelect: (id: StationId) => void;
  palette: CadPalette;
  locale: Locale;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const highlighted = active || hovered;

  const ringGeom = useMemo(() => new THREE.RingGeometry(1.12, 1.18, 36), []);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(station.id);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  const shared = {
    wireColor: highlighted ? palette.accent : palette.wire,
    accentColor: palette.accent,
    fillColor: palette.fill,
    highlighted,
    reducedMotion,
  };

  return (
    <group
      position={station.position}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Floor CAD registration ring */}
      <mesh
        geometry={ringGeom}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.015, 0]}
      >
        <meshBasicMaterial
          color={highlighted ? palette.accent : palette.wireMuted}
          transparent
          opacity={highlighted ? 0.9 : 0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {station.id === "about" && <GearAssembly {...shared} />}
      {station.id === "projects" && <CadTerminal {...shared} />}
      {station.id === "writing" && <BlueprintTable {...shared} />}
      {station.id === "contact" && <SignalBeacon {...shared} />}

      {/* Pure WebGL CAD Callout Tag (shown in overview to avoid obstructing zoomed focus) */}
      {showLabel && (
        <Billboard position={[0, 2.05, 0]} follow>
          <Text
            fontSize={0.18}
            color={highlighted ? palette.accent : palette.wire}
            anchorX="center"
            anchorY="bottom"
            letterSpacing={0.06}
          >
            {`${station.code} // ${station.label[locale].toUpperCase()}`}
          </Text>
        </Billboard>
      )}
    </group>
  );
}

export function CadStations({
  activeStation,
  onSelect,
  palette,
  locale,
  reducedMotion,
}: CadStationsProps) {
  return (
    <group>
      {/* Central CAD origin marker */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[0.24, 0.28, 24]} />
        <meshBasicMaterial
          color={palette.accent}
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Orthogonal schematic traces connecting origin to each module */}
      {STATIONS.map(station => {
        const [x, , z] = station.position;
        const isActive = activeStation === station.id;
        return (
          <Line
            key={`trace-${station.id}`}
            points={[
              [0, 0.02, 0],
              [x * 0.5, 0.02, 0],
              [x * 0.5, 0.02, z],
              [x, 0.02, z],
            ]}
            color={isActive ? palette.accent : palette.trace}
            lineWidth={isActive ? 1.8 : 1}
            transparent
            opacity={isActive ? 0.95 : 0.55}
          />
        );
      })}

      {/* 4 Interactive CAD Modules */}
      {STATIONS.map(station => (
        <StationModule
          key={station.id}
          station={station}
          active={activeStation === station.id}
          showLabel={activeStation === null}
          onSelect={onSelect}
          palette={palette}
          locale={locale}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
