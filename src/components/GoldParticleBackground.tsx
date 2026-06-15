/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  pulseSpeed: number;
  pulseDirection: number;
}

export const GoldParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    const createParticle = (width: number, height: number): Particle => {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedY: -(Math.random() * 0.4 + 0.1), // Slow upward movement
        speedX: Math.random() * 0.2 - 0.1,    // Minimal drift
        opacity: Math.random() * 0.5 + 0.1,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulseDirection: Math.random() > 0.5 ? 1 : -1,
      };
    };

    const initParticles = (width: number, height: number) => {
      // Scale density according to area
      const density = Math.floor((width * height) / 18000);
      const count = Math.min(Math.max(density, 20), 80); // bound it
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(createParticle(width, height));
      }
    };

    const resizeCanvas = (width: number, height: number) => {
      canvas.width = width;
      canvas.height = height;
      initParticles(width, height);
    };

    // Robust container-relative tracking using ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      resizeCanvas(width, height);
    });

    resizeObserver.observe(container);

    // Initial size
    const initialRect = container.getBoundingClientRect();
    resizeCanvas(initialRect.width || window.innerWidth, initialRect.height || window.innerHeight);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        // Gold-tinted glowing dust
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        gradient.addColorStop(0, `rgba(244, 208, 111, ${p.opacity})`);
        gradient.addColorStop(0.3, `rgba(212, 175, 55, ${p.opacity * 0.6})`);
        gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

        ctx.fillStyle = gradient;
        ctx.fill();

        // Update positions
        p.y += p.speedY;
        p.x += p.speedX;

        // Soft opacity pulse
        p.opacity += p.pulseSpeed * p.pulseDirection;
        if (p.opacity > 0.75) {
          p.opacity = 0.75;
          p.pulseDirection = -1;
        } else if (p.opacity < 0.1) {
          p.opacity = 0.1;
          p.pulseDirection = 1;
        }

        // Warp bounds
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) {
          p.x = canvas.width + 10;
        } else if (p.x > canvas.width + 10) {
          p.x = -10;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.unobserve(container);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0"
      id="gold-particles-container"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full opacity-60"
        id="gold-particles-canvas"
      />
    </div>
  );
};
