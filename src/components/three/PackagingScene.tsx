"use client";
/**
 * The Beauty of the Reveal — a real-time 3D rendering of the LA EDEL dress box
 * built to the Packaging System layouts (450 × 350 × 100 mm box, 40 mm lid,
 * 1.2 mm gold frame 22 mm in, 172 mm wordmark, 32 mm Bordeaux velvet band
 * centred 75 mm from the right edge, Ø 46 mm gold wax seal, Bordeaux tissue
 * with the LE monogram repeat, A6 thank-you card).
 *
 * Driven by a `progress` value (0–1) from the scroll position of the parent
 * section: the box arrives, light finds the wordmark, the band is released,
 * the lid opens, the tissue and seal appear, the thank-you card rises.
 * Materials are procedural (no network-loaded environment maps); textures
 * are the brand's own SVG artwork.
 */
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows, RoundedBox } from "@react-three/drei";
import { Suspense, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

import { BRAND } from "@/constants/index";
const { green: GREEN, greenDeep: GREEN_DEEP, bordeaux: BORDEAUX, gold: GOLD } = BRAND;

/* scene units: 1 unit = 100 mm */
const BOX_W = 4.5, BOX_D = 3.5, BOX_H = 1.0, LID_H = 0.4, WALL = 0.03;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function useSvgTexture(url: string) {
  const tex = useLoader(THREE.TextureLoader, url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function GoldFrame({ w, d, inset, line, y }: { w: number; d: number; inset: number; line: number; y: number }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.95, roughness: 0.28 }), []);
  const iw = w - inset * 2, id = d - inset * 2, t = 0.004;
  return (
    <group position={[0, y, 0]}>
      <mesh material={mat} position={[0, 0, -id / 2 + line / 2]}><boxGeometry args={[iw, t, line]} /></mesh>
      <mesh material={mat} position={[0, 0, id / 2 - line / 2]}><boxGeometry args={[iw, t, line]} /></mesh>
      <mesh material={mat} position={[-iw / 2 + line / 2, 0, 0]}><boxGeometry args={[line, t, id]} /></mesh>
      <mesh material={mat} position={[iw / 2 - line / 2, 0, 0]}><boxGeometry args={[line, t, id]} /></mesh>
    </group>
  );
}

function WaxSeal({ position, rotation = [0, 0, 0] as [number, number, number], scale = 1 }: { position: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  const mono = useSvgTexture("/assets/brand/monogram-green.svg");
  const shape = useMemo(() => {
    // slightly irregular wax edge
    const s = new THREE.Shape();
    const r = 0.23, n = 22;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rr = r * (1 + 0.07 * Math.sin(a * 5 + 1.3) + 0.04 * Math.cos(a * 9));
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
      if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
    }
    return s;
  }, []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <extrudeGeometry args={[shape, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3 }]} />
        <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <circleGeometry args={[0.16, 48]} />
        <meshStandardMaterial map={mono} transparent opacity={0.55} metalness={0.6} roughness={0.5} color={GOLD} />
      </mesh>
    </group>
  );
}

function Box({ progress }: { progress: MutableRefObject<number> }) {
  const wordmark = useSvgTexture("/assets/brand/wordmark-gold.svg");
  const tissue = useSvgTexture("/assets/brand/tissue-texture.svg");
  tissue.wrapS = tissue.wrapT = THREE.RepeatWrapping;
  tissue.repeat.set(5.5, 4.2);
  const monogramGold = useSvgTexture("/assets/brand/monogram-gold.svg");

  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const band = useRef<THREE.Group>(null);
  const card = useRef<THREE.Group>(null);
  const spot = useRef<THREE.SpotLight>(null);

  const green = useMemo(() => new THREE.MeshStandardMaterial({ color: GREEN, roughness: 0.78, metalness: 0.02 }), []);
  const greenInner = useMemo(() => new THREE.MeshStandardMaterial({ color: BORDEAUX, roughness: 0.9, metalness: 0 }), []);
  const velvet = useMemo(() => new THREE.MeshStandardMaterial({ color: BORDEAUX, roughness: 1, metalness: 0 }), []);

  useFrame((_, dt) => {
    const p = progress.current;
    const k = 1 - Math.pow(0.001, dt); // frame-rate independent smoothing
    if (group.current) {
      const arrive = easeOut(ramp(p, 0, 0.18));
      const targetY = -0.35 + arrive * 0.35;
      group.current.position.y += (targetY - group.current.position.y) * k;
      group.current.position.x += (1.1 - group.current.position.x) * k;
      const targetRot = -0.55 + ramp(p, 0, 1) * 0.35;
      group.current.rotation.y += (targetRot - group.current.rotation.y) * k;
    }
    if (spot.current) {
      const light = easeInOut(ramp(p, 0.12, 0.3));
      spot.current.intensity += (6 + light * 22 - spot.current.intensity) * k;
    }
    if (band.current) {
      const release = easeInOut(ramp(p, 0.3, 0.46));
      band.current.position.y += (release * 1.6 - band.current.position.y) * k;
      band.current.position.x += (release * 0.9 - band.current.position.x) * k;
      band.current.rotation.z += (release * -0.35 - band.current.rotation.z) * k;
      band.current.visible = release < 0.995;
    }
    if (lid.current) {
      const open = easeInOut(ramp(p, 0.44, 0.74));
      lid.current.rotation.x += (-open * 1.95 - lid.current.rotation.x) * k;
    }
    if (card.current) {
      const rise = easeOut(ramp(p, 0.74, 0.92));
      card.current.position.y += (0.06 + rise * 0.9 - card.current.position.y) * k;
      card.current.position.z += (0.35 + rise * 0.6 - card.current.position.z) * k;
      // tilt the face toward the camera (positive x rotation lifts the far edge)
      card.current.rotation.x += (0.05 + rise * 0.75 - card.current.rotation.x) * k;
      card.current.rotation.y += (0.25 - rise * 0.15 - card.current.rotation.y) * k;
    }
  });

  return (
    <group ref={group} position={[1.1, -0.35, 0]} rotation={[0, -0.55, 0]}>
      {/* key light that sweeps over the lid */}
      <spotLight ref={spot} position={[2, 6, 3]} angle={0.5} penumbra={0.8} intensity={6} color="#fff4e0" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} />

      {/* base */}
      <group>
        <RoundedBox args={[BOX_W, BOX_H, BOX_D]} radius={0.015} smoothness={2} material={green} castShadow receiveShadow position={[0, BOX_H / 2, 0]} />
        {/* interior: bordeaux lined tray */}
        <mesh position={[0, BOX_H - WALL + 0.001, 0]} material={greenInner}>
          <boxGeometry args={[BOX_W - WALL * 2, 0.02, BOX_D - WALL * 2]} />
        </mesh>
        {/* tissue paper with monogram repeat, slightly raised */}
        <mesh position={[0, BOX_H + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[BOX_W - 0.25, BOX_D - 0.25, 24, 18]} />
          <meshStandardMaterial map={tissue} roughness={0.95} metalness={0} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, BOX_H + 0.025, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[BOX_W - 0.25, 0.015]} />
          <meshStandardMaterial color="#8a3a4b" roughness={1} />
        </mesh>
        <WaxSeal position={[0.3, BOX_H + 0.03, -0.1]} scale={0.8} />
        {/* thank-you card */}
        <group ref={card} position={[-0.9, BOX_H + 0.06, 0.35]} rotation={[0.05, 0.25, 0]}>
          <RoundedBox args={[1.05, 0.02, 1.48]} radius={0.01} smoothness={2} material={green} castShadow receiveShadow />
          <mesh position={[0, 0.012, 0.42]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.5, 0.5 * 18.5 / 138]} />
            <meshStandardMaterial map={wordmark} transparent metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.012, -0.35]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.3, 0.3]} />
            <meshStandardMaterial map={monogramGold} transparent roughness={0.5} metalness={0.6} />
          </mesh>
          <GoldFrame w={1.05} d={1.48} inset={0.052} line={0.006} y={0.012} />
        </group>
      </group>

      {/* lid, hinged at the back edge */}
      <group position={[0, BOX_H, -BOX_D / 2]}>
        <group ref={lid}>
          <group position={[0, LID_H / 2, BOX_D / 2]}>
            <RoundedBox args={[BOX_W + 0.04, LID_H, BOX_D + 0.04]} radius={0.015} smoothness={2} material={green} castShadow receiveShadow />
            <GoldFrame w={BOX_W} d={BOX_D} inset={0.22} line={0.012} y={LID_H / 2 + 0.002} />
            {/* wordmark 172 mm wide, centred */}
            <mesh position={[0, LID_H / 2 + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[1.72, 1.72 * 18.5 / 138]} />
              <meshStandardMaterial map={wordmark} transparent metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Bordeaux velvet band + wax seal (released before the lid opens) */}
      <group ref={band} position={[BOX_W / 2 - 0.75, 0, 0]}>
        <mesh material={velvet} position={[0, (BOX_H + LID_H) / 2, 0]} castShadow>
          <boxGeometry args={[0.32, BOX_H + LID_H + 0.03, BOX_D + 0.07]} />
        </mesh>
        <WaxSeal position={[0, BOX_H + LID_H + 0.015, 0.95]} />
      </group>
    </group>
  );
}

function CameraRig({ pointer }: { pointer: MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  useFrame(() => {
    const tx = 1.4 + pointer.current.x * 0.6, ty = 5.2 - pointer.current.y * 0.5;
    camera.position.x += (tx - camera.position.x) * 0.05;
    camera.position.y += (ty - camera.position.y) * 0.05;
    camera.lookAt(1.1, 0.5, 0);
  });
  return null;
}

export function PackagingScene({ progress, pointer, quality = "high" }: { progress: MutableRefObject<number>; pointer: MutableRefObject<{ x: number; y: number }>; quality?: "high" | "low" }) {
  return (
    <Canvas
      shadows={quality === "high"}
      dpr={quality === "high" ? [1, 1.75] : [1, 1]}
      camera={{ position: [1.4, 5.2, 8.6], fov: 30, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.35} color="#e8e4da" />
      <directionalLight position={[-4, 5, -3]} intensity={1.2} color="#c9d8d0" />
      <Suspense fallback={null}>
        <Environment resolution={64} frames={1}>
          <Lightformer intensity={3} position={[0, 5, -4]} scale={[8, 3, 1]} color="#fff2dc" />
          <Lightformer intensity={1.2} position={[-5, 2, 2]} scale={[2, 6, 1]} color="#dfe8e2" />
          <Lightformer intensity={0.8} position={[5, 1, 3]} scale={[2, 4, 1]} color="#f3e6c8" />
        </Environment>
        <Box progress={progress} />
      </Suspense>
      <ContactShadows position={[0, -0.36, 0]} opacity={0.55} scale={12} blur={2.2} far={3} color={GREEN_DEEP} />
      <CameraRig pointer={pointer} />
    </Canvas>
  );
}
