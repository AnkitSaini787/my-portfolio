"use client";

import dynamic from "next/dynamic";

const ParticleSwarm = dynamic(() => import("@/components/ParticleSwarm"), {
  ssr: false,
});

export default function ParticleSwarmWrapper() {
  return <ParticleSwarm />;
}
