import { type ComponentRef, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Grid, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import {
  DEFAULT_CAMERA,
  STATIONS,
  type Locale,
  type StationId,
  type Theme,
} from "@/data/portfolio";
import { CAD_PALETTES } from "./palette";
import { CadStations } from "./CadStations";

interface CadSceneProps {
  activeStation: StationId | null;
  onSelectStation: (id: StationId | null) => void;
  theme: Theme;
  locale: Locale;
  reducedMotion: boolean;
}

function CameraRig({
  activeStation,
  reducedMotion,
}: {
  activeStation: StationId | null;
  reducedMotion: boolean;
}) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...DEFAULT_CAMERA.position));
  const desiredTarget = useRef(new THREE.Vector3(...DEFAULT_CAMERA.target));
  const transitioning = useRef(false);

  useEffect(() => {
    const station = STATIONS.find(s => s.id === activeStation);
    if (station) {
      desiredPos.current.set(...station.cameraPos);
      desiredTarget.current.set(...station.cameraTarget);
    } else {
      desiredPos.current.set(...DEFAULT_CAMERA.position);
      desiredTarget.current.set(...DEFAULT_CAMERA.target);
    }

    if (reducedMotion) {
      camera.position.copy(desiredPos.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
      }
      transitioning.current = false;
    } else {
      transitioning.current = true;
    }
  }, [activeStation, camera, reducedMotion]);

  useFrame((_, delta) => {
    if (!transitioning.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-5.5 * delta);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.03 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
    ) {
      transitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      minDistance={3.2}
      maxDistance={15}
      maxPolarAngle={Math.PI / 2 - 0.08}
      minPolarAngle={0.2}
      onStart={() => {
        transitioning.current = false;
      }}
    />
  );
}

export function CadScene({
  activeStation,
  onSelectStation,
  theme,
  locale,
  reducedMotion,
}: CadSceneProps) {
  const palette = CAD_PALETTES[theme];

  return (
    <div className="fixed inset-0 h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{
          position: DEFAULT_CAMERA.position,
          fov: 42,
          near: 0.1,
          far: 80,
        }}
        onPointerMissed={() => onSelectStation(null)}
      >
        <color attach="background" args={[palette.bg]} />
        <fog attach="fog" args={[palette.fog, 14, 32]} />

        <Grid
          position={[0, 0, 0]}
          args={[28, 28]}
          cellSize={0.6}
          cellThickness={0.55}
          cellColor={palette.gridCell}
          sectionSize={3}
          sectionThickness={1.1}
          sectionColor={palette.gridSection}
          fadeDistance={24}
          fadeStrength={1.6}
          infiniteGrid
        />

        <CadStations
          activeStation={activeStation}
          onSelect={id => onSelectStation(id)}
          palette={palette}
          locale={locale}
          reducedMotion={reducedMotion}
        />

        <CameraRig
          activeStation={activeStation}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
