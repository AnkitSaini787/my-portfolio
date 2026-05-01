"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export default function InteractiveGrid() {
  const canvasRef = useRef(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let mouse = { x: width / 2, y: height / 2, radius: 250 };
    let targetMouse = { x: width / 2, y: height / 2 };

    const handleMouseMove = (e) => {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initGrid();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    const spacing = 35;
    let particles = [];

    const initGrid = () => {
      particles = [];
      const cols = Math.floor(width / spacing) + 2;
      const rows = Math.floor(height / spacing) + 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          particles.push({
            originX: i * spacing,
            originY: j * spacing,
            x: i * spacing,
            y: j * spacing,
            angle: 0,
            scale: 1,
            color: getColor(i / cols, j / rows)
          });
        }
      }
    };

    const getColor = (xRatio, yRatio) => {
      // Gradient: Pink -> Blue -> Purple
      const r = Math.floor(200 + xRatio * 55);
      const g = Math.floor(50 + yRatio * 100);
      const b = Math.floor(200 + (1 - xRatio) * 55);
      return `${r}, ${g}, ${b}`;
    };

    initGrid();

    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Smooth mouse follow
      mouse.x += (targetMouse.x - mouse.x) * 0.15;
      mouse.y += (targetMouse.y - mouse.y) * 0.15;
      
      const isDark = resolvedTheme === "dark";
      
      particles.forEach((p) => {
        const dx = mouse.x - p.originX;
        const dy = mouse.y - p.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        let len = 4;
        let thick = 4;
        let alpha = isDark ? 0.2 : 0.3;
        
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.angle = Math.atan2(dy, dx);
          // Scale length based on proximity to mouse
          len = 4 + force * 18;
          alpha = isDark ? 0.2 + force * 0.8 : 0.3 + force * 0.7;
        } else {
          // Slowly return to horizontal if far away
          p.angle += (0 - p.angle) * 0.05;
        }

        ctx.save();
        ctx.translate(p.originX, p.originY);
        ctx.rotate(p.angle);
        
        ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(-len/2, -thick/2, len, thick, thick/2);
        } else {
          ctx.rect(-len/2, -thick/2, len, thick);
        }
        ctx.fill();
        
        ctx.restore();
      });
      
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500"
    />
  );
}
