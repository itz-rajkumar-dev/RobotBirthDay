import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const tiers = [
  { radius: 1.12, height: 0.48, y: 0.30, color: "#eaa0b5", top: "#ffe2e7", cream: "#fff1e8" },
  { radius: 0.88, height: 0.43, y: 0.76, color: "#d6b8e9", top: "#f5e7ff", cream: "#fff4ed" },
  { radius: 0.64, height: 0.39, y: 1.17, color: "#f4d08c", top: "#fff0c7", cream: "#fff7e9" },
];

function Candle({ x, z, lit }) {
  const flame = useRef();
  useFrame(({ clock }) => {
    if (flame.current) {
      const t = clock.getElapsedTime();
      flame.current.scale.set(1 + Math.sin(t * 12 + x * 8) * 0.08, 1 + Math.sin(t * 16 + z * 5) * 0.13, 1);
      flame.current.rotation.z = Math.sin(t * 8 + x) * 0.12;
    }
  });
  return (
    <group position={[x, 1.42, z]}>
      <mesh castShadow position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.035, 0.04, 0.34, 16]} />
        <meshStandardMaterial color="#fff8f2" roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.16, 0.036]} rotation={[0, 0, -0.55]}>
        <cylinderGeometry args={[0.008, 0.008, 0.37, 8]} />
        <meshStandardMaterial color="#e88ca8" roughness={0.4} />
      </mesh>
      {lit && <mesh ref={flame} position={[0, 0.39, 0]}>
        <sphereGeometry args={[0.065, 18, 18]} />
        <meshBasicMaterial color="#ffb43d" />
      </mesh>}
      {lit && <pointLight position={[0, 0.43, 0]} color="#ffb45a" intensity={0.65} distance={1.3} />}
    </group>
  );
}

function FrostingDots({ radius, y, count = 18, color = "#fff7f2" }) {
  const dots = useMemo(() => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return [Math.cos(a) * radius * 0.91, y, Math.sin(a) * radius * 0.91];
  }), [radius, y, count]);
  return <>{dots.map((p, i) => <mesh key={i} position={p} castShadow>
    <sphereGeometry args={[0.035, 12, 12]} />
    <meshStandardMaterial color={color} roughness={0.32} />
  </mesh>)}</>;
}

function FullTier({ tier }) {
  return <group position={[0, tier.y, 0]}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[tier.radius, tier.radius, tier.height, 96, 1]} />
      <meshStandardMaterial color={tier.color} roughness={0.34} metalness={0.015} />
    </mesh>
    <mesh position={[0, tier.height / 2 + 0.006, 0]} castShadow>
      <cylinderGeometry args={[tier.radius * 1.008, tier.radius * 1.008, 0.055, 96]} />
      <meshStandardMaterial color={tier.top} roughness={0.27} />
    </mesh>
    <mesh position={[0, -tier.height / 2 + 0.045, 0]}>
      <torusGeometry args={[tier.radius * 0.98, 0.035, 10, 96]} />
      <meshStandardMaterial color={tier.cream} roughness={0.3} />
    </mesh>
    <FrostingDots radius={tier.radius} y={tier.height / 2 + 0.04} count={Math.round(tier.radius * 22)} />
  </group>;
}

function HalfTier({ tier, side, separation }) {
  const geometry = useMemo(() => new THREE.CylinderGeometry(
    tier.radius, tier.radius, tier.height, 64, 1, false, side === "left" ? Math.PI / 2 : -Math.PI / 2, Math.PI
  ), [tier, side]);
  return <group position={[side === "left" ? -separation : separation, tier.y, 0]} userData={{ side: side === "left" ? -1 : 1, baseSeparation: separation }}>
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color={tier.color} roughness={0.34} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, tier.height / 2 + 0.006, 0]}>
      <cylinderGeometry args={[tier.radius, tier.radius, 0.055, 64, 1, false, side === "left" ? Math.PI / 2 : -Math.PI / 2, Math.PI]} />
      <meshStandardMaterial color={tier.top} roughness={0.28} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0, side === "left" ? tier.radius * 0.02 : -tier.radius * 0.02]}>
      <boxGeometry args={[0.025, tier.height * 0.82, tier.radius * 1.45]} />
      <meshStandardMaterial color="#fff0e9" roughness={0.5} />
    </mesh>
  </group>;
}

function CakeModel({ cut, onCutComplete }) {
  const knife = useRef();
  const halves = useRef();
  const fired = useRef(false);
  const cutStart = useRef(null);
  const candlePositions = [[-0.28, -0.12], [0, -0.24], [0.28, -0.12], [-0.14, 0.18], [0.15, 0.17]];
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cut && cutStart.current === null) cutStart.current = t;
    const elapsed = cut && cutStart.current !== null ? t - cutStart.current : 0;
    if (knife.current) {
      knife.current.position.y = cut ? THREE.MathUtils.lerp(2.9, 1.15, Math.min(1, elapsed / 0.9)) : 2.8 + Math.sin(t * 1.2) * 0.035;
      knife.current.rotation.z = cut ? -0.16 : -0.08;
      if (cut && !fired.current && elapsed > 1.15) {
        fired.current = true;
        onCutComplete?.();
      }
    }
    if (halves.current) {
      const progress = cut ? THREE.MathUtils.smoothstep(elapsed, 0.9, 2.0) : 0;
      halves.current.children.forEach((piece) => {
        const side = piece.userData.side || 0;
        const base = piece.userData.baseSeparation || 0;
        piece.position.x = side * (base + progress * 0.58);
      });
    }
  });
  React.useEffect(() => {
    if (cut) {
      // The knife starts above the cake; the split halves then slide apart.
      cutStart.current = null;
      fired.current = false;
    } else {
      cutStart.current = null;
      fired.current = false;
    }
  }, [cut]);

  return <group>
    <group ref={halves}>
      {!cut ? tiers.map((tier, i) => <FullTier key={i} tier={tier} />) :
        tiers.map((tier, i) => <React.Fragment key={i}>
          <HalfTier tier={tier} side="left" separation={0.27 + i * 0.015} />
          <HalfTier tier={tier} side="right" separation={0.27 + i * 0.015} />
        </React.Fragment>)}
    </group>
    {!cut && candlePositions.map(([x, z], i) => <Candle key={i} x={x} z={z} lit />)}
    <group ref={knife} position={[0.72, 2.8, 0.1]} rotation={[0, 0, -0.08]}>
      <mesh castShadow position={[0, -0.36, 0]}>
        <boxGeometry args={[0.07, 0.82, 0.035]} />
        <meshStandardMaterial color="#dce2ec" metalness={0.86} roughness={0.2} />
      </mesh>
      <mesh castShadow position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.045, 0.055, 0.35, 20]} />
        <meshStandardMaterial color="#8b4a42" roughness={0.42} />
      </mesh>
      <mesh position={[0, -0.78, 0]}>
        <boxGeometry args={[0.12, 0.07, 0.08]} />
        <meshStandardMaterial color="#e6b96c" metalness={0.55} roughness={0.25} />
      </mesh>
    </group>
    <mesh position={[0, 0.035, 0]} receiveShadow>
      <cylinderGeometry args={[1.55, 1.55, 0.07, 96]} />
      <meshStandardMaterial color="#fff0e8" roughness={0.24} />
    </mesh>
    <mesh position={[0, -0.01, 0]}>
      <cylinderGeometry args={[1.58, 1.58, 0.035, 96]} />
      <meshStandardMaterial color="#c98a9e" metalness={0.15} roughness={0.35} />
    </mesh>
  </group>;
}

function CakeScene({ cut, onCutComplete }) {
  return <Canvas shadows dpr={[1, 1.7]} camera={{ position: [4.1, 3.2, 5.2], fov: 36 }}>
    <color attach="background" args={["#f7e3dc"]} />
    <ambientLight intensity={0.85} />
    <directionalLight position={[4, 7, 5]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <pointLight position={[-4, 3, -3]} color="#ffb8d0" intensity={1.1} />
    <Environment preset="studio" />
    <Float speed={1.1} rotationIntensity={0.025} floatIntensity={0.12}>
      <CakeModel cut={cut} onCutComplete={onCutComplete} />
    </Float>
    <ContactShadows position={[0, -0.005, 0]} opacity={0.28} scale={5.5} blur={2.6} far={3} />
    <Sparkles count={28} scale={4.5} size={2.2} speed={0.25} color="#e5a0bd" />
  </Canvas>;
}

export default function Cake3D({ cut, onCut, onCutComplete }) {
  return <div className="cake3d-wrap">
    <button className="cake3d-hit" onClick={onCut} disabled={cut} aria-label="Tap the 3D cake to cut it">
      <CakeScene cut={cut} onCutComplete={onCutComplete} />
    </button>
    {!cut && <span className="cake3d-hint">Tap the cake to cut it ✨</span>}
    {cut && <span className="cake3d-hint celebration">A sweet slice for you, Sana! 💗</span>}
  </div>;
}
