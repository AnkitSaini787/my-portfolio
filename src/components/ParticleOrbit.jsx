"use client";

import { useEffect, useRef } from "react";

export default function ParticleOrbit() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const count = 600;
    const centerX = width / 2;
    const centerY = height / 2;

    const particles = [];
    for (let i = 0; i < count; i++) {
      const group = i % 2 === 0 ? 1 : -1;
      const radius = 40 + Math.random() * Math.min(width, height) * 0.35;
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.15 + Math.random() * 0.4) / Math.sqrt(radius * 0.1);
      const size = 1 + Math.random() * 2.5;
      const offsetY = (Math.random() - 0.5) * radius * 0.15;

      // Portfolio colors: blue hue ~220, purple ~270, pink ~330
      const hue = group > 0
        ? 210 + Math.random() * 60  // blue to purple
        : 280 + Math.random() * 70; // purple to pink
      const sat = 70 + Math.random() * 30;
      const lit = 45 + Math.random() * 35;

      particles.push({
        radius,
        angle,
        speed: speed * group,
        size,
        offsetY,
        hue,
        sat,
        lit,
        group,
        orbitOffsetX: group * 60,
      });
    }

    let animId;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.003;

      // Slow orbit of the two centers
      const orbitAngle = time * 0.5;

      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.angle += p.speed * 0.008;

        // Each group orbits around a slightly offset center
        const cx = centerX + Math.cos(orbitAngle) * p.orbitOffsetX;
        const cy = centerY + Math.sin(orbitAngle * 0.7) * 20;

        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius * 0.35 + p.offsetY;

        // Fade based on position (depth illusion)
        const depthFactor = (Math.sin(p.angle) + 1) / 2;
        const alpha = 0.15 + depthFactor * 0.6;

        ctx.beginPath();
        ctx.arc(x, y, p.size * (0.6 + depthFactor * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, ${p.sat}%, ${p.lit}%, ${alpha})`;
        ctx.fill();
      }

      // Soft glow at centers
      const g1x = centerX + Math.cos(orbitAngle) * 60;
      const g1y = centerY + Math.sin(orbitAngle * 0.7) * 20;
      const g2x = centerX - Math.cos(orbitAngle) * 60;
      const g2y = centerY - Math.sin(orbitAngle * 0.7) * 20;

      const glow1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, 120);
      glow1.addColorStop(0, "rgba(59, 130, 246, 0.08)");
      glow1.addColorStop(1, "transparent");
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, width, height);

      const glow2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, 120);
      glow2.addColorStop(0, "rgba(236, 72, 153, 0.06)");
      glow2.addColorStop(1, "transparent");
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, width, height);

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
