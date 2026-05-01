"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Effects } from "@react-three/drei";
import { UnrealBloomPass } from "three-stdlib";
import * as THREE from "three";
import { extend } from "@react-three/fiber";

extend({ UnrealBloomPass });

const Swarm = () => {
  const meshRef = useRef();
  const count = 15000;
  const speedMult = 0.8;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const pColor = useMemo(() => new THREE.Color(), []);
  const color = pColor;

  const positions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < count; i++)
      pos.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 100
        )
      );
    return pos;
  }, []);

  const material = useMemo(
    () => new THREE.MeshBasicMaterial({ color: 0xffffff }),
    []
  );
  const geometry = useMemo(() => new THREE.TetrahedronGeometry(0.25), []);

  const PARAMS = useMemo(
    () => ({
      orbitRad: 60,
      orbitSpeed: 0.8,
      diskSize: 90,
      swirlSpeed: 12,
      exchange: 0.75,
    }),
    []
  );

  const addControl = (id, l, min, max, val) => {
    return PARAMS[id] !== undefined ? PARAMS[id] : val;
  };

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime() * speedMult;

    for (let i = 0; i < count; i++) {
      const orbitRadius = addControl("orbitRad", "Binary Distance", 10.0, 150.0, 60.0);
      const orbitSpeed = addControl("orbitSpeed", "Orbital Velocity", 0.0, 5.0, 0.8);
      const diskSize = addControl("diskSize", "Accretion Disk Size", 10.0, 200.0, 90.0);
      const swirlSpeed = addControl("swirlSpeed", "Event Horizon Swirl", 1.0, 30.0, 12.0);
      const exchange = addControl("exchange", "Mass Exchange Bridge", 0.0, 1.0, 0.75);

      const sign = (i % 2) * 2.0 - 1.0;
      const t = time * orbitSpeed;

      const sX = Math.cos(t) * orbitRadius * sign;
      const sZ = Math.sin(t) * orbitRadius * sign;
      const sY = Math.sin(t * 0.5) * (orbitRadius * 0.15) * sign;

      const pT = i / count;
      const localR = 1.5 + Math.pow(pT, 1.4) * diskSize;

      const localSpeed = swirlSpeed / Math.sqrt(localR);
      const localTheta = i * 137.5 + time * localSpeed * sign;

      const x = Math.cos(localTheta) * localR;
      const z = Math.sin(localTheta) * localR;

      const noise = Math.sin(i * 43.21) * Math.cos(i * 12.34);
      const verticalPinch = Math.exp(-localR * 0.03);
      const y = noise * (localR * 0.1) * verticalPinch;

      const bridgeFactor = Math.max(
        0.0,
        (localR - diskSize * 0.35) / (diskSize * 0.65)
      );
      const massTransfer =
        bridgeFactor *
        exchange *
        Math.pow(Math.sin(time * 2.0 + i * 0.02), 2.0);
      const finalWeight = 1.0 - massTransfer;

      const finalX = (sX + x) * finalWeight;
      const finalY = (sY + y) * finalWeight;
      const finalZ = (sZ + z) * finalWeight;

      target.set(finalX, finalY, finalZ);

      // Portfolio color scheme: blues (#3b82f6), purples (#8b5cf6), pinks (#ec4899)
      const hueBase = sign > 0.0 ? 0.65 : 0.83; // blue vs pink-magenta
      const coreGlow = Math.max(0.0, 1.0 - localR / (diskSize * 0.2));
      const bridgeGlow = massTransfer * 0.6;

      const hue =
        hueBase + coreGlow * 0.08 - bridgeGlow * 0.12 + time * 0.015;
      const sat = 0.75 + coreGlow * 0.25;
      const lit = 0.02 + coreGlow * 0.8 + bridgeGlow * 1.0;

      color.setHSL(
        Math.abs(hue) % 1.0,
        Math.max(0.0, Math.min(1.0, sat)),
        Math.max(0.0, Math.min(1.0, lit))
      );

      positions[i].lerp(target, 0.1);
      dummy.position.copy(positions[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, pColor);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor)
      meshRef.current.instanceColor.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} />;
};

export default function ParticleSwarm() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 100], fov: 60 }}
        style={{ pointerEvents: "auto" }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={["#000000", 0.01]} />
        <Swarm />
        <OrbitControls autoRotate={true} enableZoom={false} enablePan={false} />
        <Effects disableGamma>
          <unrealBloomPass threshold={0} strength={1.8} radius={0.4} />
        </Effects>
      </Canvas>
    </div>
  );
}
