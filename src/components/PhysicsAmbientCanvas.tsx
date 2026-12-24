import { useEffect, useRef } from 'react';

interface FloatingGlyph {
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

interface OrbitAtom {
  rx: number;
  ry: number;
  scale: number;
  speed: number;
  tilt: number;
  electronAngles: number[];
}

interface GalaxyDot {
  arm: number;
  radius: number;
  angleOffset: number;
  size: number;
  alpha: number;
  tint: string;
}

interface StarNode {
  rx: number;
  ry: number;
  phase: number;
  size: number;
}

const PHYSICS_GLYPHS = [
  'F = ma',
  'E = mc²',
  'v = v₀ + at',
  'p = mv',
  'F = GMm/r²',
  'E = hν',
  'PV = νRT',
  'I = U/R',
  'Q = I²Rt',
  'F = kq₁q₂/r²',
  'T = 2π√(l/g)',
  'S = v₀t + at²/2',
  'λ',
  'Δφ',
  'Ω',
  'ω',
  'Φ',
  'ρ',
  'ℏ',
  'π',
];

const CONSTELLATION_NODES: StarNode[] = [
  { rx: 0.06, ry: 0.14, phase: 0.1, size: 2.0 },
  { rx: 0.13, ry: 0.2, phase: 1.4, size: 1.6 },
  { rx: 0.21, ry: 0.16, phase: 2.2, size: 2.2 },
  { rx: 0.17, ry: 0.29, phase: 0.8, size: 1.5 },
  { rx: 0.27, ry: 0.24, phase: 3.1, size: 1.8 },
  { rx: 0.72, ry: 0.74, phase: 1.7, size: 2.1 },
  { rx: 0.79, ry: 0.68, phase: 0.4, size: 1.6 },
  { rx: 0.87, ry: 0.73, phase: 2.8, size: 2.0 },
  { rx: 0.83, ry: 0.84, phase: 1.2, size: 1.7 },
  { rx: 0.93, ry: 0.81, phase: 3.6, size: 1.5 },
];

const CONSTELLATION_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 4],
  [5, 6],
  [6, 7],
  [6, 8],
  [7, 8],
  [7, 9],
];

/**
 * Physics & cosmos animated backdrop rendered EXCLUSIVELY inside the Fizika module.
 * Layers a rotating spiral galaxy, ringed planet & moon, constellations, Bohr atomic
 * orbitals, harmonic waves, parabolic trajectory, photon/comet streaks, and drifting formulas.
 */
export function PhysicsAmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const glyphs: FloatingGlyph[] = PHYSICS_GLYPHS.map((text, idx) => ({
      text,
      x: (idx * 179 + 70) % Math.max(width, 420),
      y: (idx * 139 + 50) % Math.max(height, 420),
      vx: (idx % 2 === 0 ? 1 : -1) * (0.12 + (idx % 4) * 0.04),
      vy: -0.09 - (idx % 3) * 0.045,
      size: text.length > 5 ? 12.5 : text.length > 2 ? 14 : 18,
      alpha: 0.16 + (idx % 3) * 0.045,
      phase: idx * 0.85,
    }));

    const atoms: OrbitAtom[] = [
      {
        rx: 0.9,
        ry: 0.44,
        scale: 1.05,
        speed: 0.46,
        tilt: 0.28,
        electronAngles: [0, 2.1, 4.2],
      },
      {
        rx: 0.09,
        ry: 0.46,
        scale: 0.82,
        speed: -0.38,
        tilt: -0.24,
        electronAngles: [0.9, 3.8],
      },
    ];

    // Deterministic spiral galaxy dust points
    const galaxyDots: GalaxyDot[] = [];
    for (let i = 0; i < 110; i++) {
      const arm = i % 3;
      const frac = (i % 37) / 36;
      const radius = 8 + frac * 112;
      const jitter = Math.sin(i * 12.9898) * 0.28;
      const tint =
        i % 4 === 0
          ? '186, 230, 253'
          : i % 4 === 1
          ? '129, 140, 248'
          : i % 4 === 2
          ? '56, 189, 248'
          : '110, 231, 183';
      galaxyDots.push({
        arm,
        radius,
        angleOffset: frac * 3.15 + jitter,
        size: 1.0 + (1 - frac) * 1.4,
        alpha: 0.14 + (1 - frac) * 0.34,
        tint,
      });
    }

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // 1. Deep-space spiral galaxy (upper right)
      const gx = width * 0.82;
      const gy = height * 0.18;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-0.32);
      ctx.scale(1, 0.56);

      const coreGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 118);
      coreGlow.addColorStop(0, 'rgba(186, 230, 253, 0.28)');
      coreGlow.addColorStop(0.28, 'rgba(56, 189, 248, 0.12)');
      coreGlow.addColorStop(0.6, 'rgba(99, 102, 241, 0.06)');
      coreGlow.addColorStop(1, 'rgba(9, 14, 26, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 118, 0, Math.PI * 2);
      ctx.fill();

      const spin = prefersReduced ? 0 : t * 0.09;
      for (const dot of galaxyDots) {
        const theta = dot.arm * ((Math.PI * 2) / 3) + dot.angleOffset + spin;
        const px = Math.cos(theta) * dot.radius;
        const py = Math.sin(theta) * dot.radius;
        ctx.fillStyle = `rgba(${dot.tint}, ${dot.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, dot.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 2. Ringed planet with orbiting moon (lower left cosmos)
      const plx = width * 0.13;
      const ply = height * 0.78;
      const pr = 34;
      ctx.save();
      ctx.translate(plx, ply);

      const halo = ctx.createRadialGradient(0, 0, pr * 0.6, 0, 0, pr * 2.4);
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      halo.addColorStop(1, 'rgba(9, 14, 26, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, pr * 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Back half of ring
      ctx.save();
      ctx.rotate(-0.28);
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.24)';
      ctx.lineWidth = 4;
      ctx.ellipse(0, 0, pr * 2.05, pr * 0.56, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.ellipse(0, 0, pr * 2.38, pr * 0.66, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Planet sphere
      const bodyGrad = ctx.createRadialGradient(-pr * 0.35, -pr * 0.35, pr * 0.2, 0, 0, pr);
      bodyGrad.addColorStop(0, 'rgba(125, 211, 252, 0.38)');
      bodyGrad.addColorStop(0.55, 'rgba(30, 58, 138, 0.36)');
      bodyGrad.addColorStop(1, 'rgba(9, 14, 26, 0.45)');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(0, 0, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Front half of ring
      ctx.save();
      ctx.rotate(-0.28);
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.3)';
      ctx.lineWidth = 4;
      ctx.ellipse(0, 0, pr * 2.05, pr * 0.56, 0, 0, Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.24)';
      ctx.lineWidth = 1.5;
      ctx.ellipse(0, 0, pr * 2.38, pr * 0.66, 0, 0, Math.PI);
      ctx.stroke();

      // Orbiting moon
      const moonAngle = (prefersReduced ? 0.6 : t * 0.34) + 0.6;
      const mx = Math.cos(moonAngle) * pr * 2.48;
      const my = Math.sin(moonAngle) * pr * 0.72;
      ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
      ctx.beginPath();
      ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.beginPath();
      ctx.arc(mx, my, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();

      // 3. Linked constellation star clusters
      ctx.lineWidth = 1;
      for (const [aIdx, bIdx] of CONSTELLATION_EDGES) {
        const a = CONSTELLATION_NODES[aIdx];
        const b = CONSTELLATION_NODES[bIdx];
        ctx.strokeStyle = 'rgba(148, 197, 255, 0.14)';
        ctx.beginPath();
        ctx.moveTo(a.rx * width, a.ry * height);
        ctx.lineTo(b.rx * width, b.ry * height);
        ctx.stroke();
      }
      for (const n of CONSTELLATION_NODES) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * 1.4 + n.phase);
        const nx = n.rx * width;
        const ny = n.ry * height;
        ctx.fillStyle = `rgba(186, 230, 253, ${(0.45 * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(nx, ny, n.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Harmonic sine & interference waves
      const waveConfigs = [
        { yRatio: 0.24, amp: 24, freq: 0.006, speed: 0.78, color: 'rgba(56, 189, 248, 0.14)' },
        { yRatio: 0.58, amp: 30, freq: 0.0046, speed: -0.52, color: 'rgba(129, 140, 248, 0.12)' },
        { yRatio: 0.86, amp: 18, freq: 0.0082, speed: 0.92, color: 'rgba(52, 211, 153, 0.12)' },
      ];
      for (const w of waveConfigs) {
        const baseY = height * w.yRatio;
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1.4;
        for (let x = 0; x <= width; x += 12) {
          const y = baseY + Math.sin(x * w.freq + t * w.speed) * w.amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 5. Bohr atomic orbitals with moving electrons
      for (const atom of atoms) {
        const cx = width * atom.rx;
        const cy = height * atom.ry;
        const R = 78 * atom.scale;

        ctx.save();
        ctx.translate(cx, cy);

        // Glowing nucleus
        ctx.beginPath();
        ctx.fillStyle = 'rgba(125, 211, 252, 0.2)';
        ctx.arc(0, 0, 12 * atom.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.62)';
        ctx.arc(0, 0, 4.8 * atom.scale, 0, Math.PI * 2);
        ctx.fill();

        const orbitRotations = [0 + atom.tilt, Math.PI / 3 + atom.tilt, -Math.PI / 3 + atom.tilt];
        orbitRotations.forEach((rot, oIdx) => {
          ctx.save();
          ctx.rotate(rot + (prefersReduced ? 0 : t * 0.06 * (oIdx % 2 === 0 ? 1 : -1)));

          ctx.beginPath();
          ctx.strokeStyle =
            oIdx === 0
              ? 'rgba(56, 189, 248, 0.26)'
              : oIdx === 1
              ? 'rgba(129, 140, 248, 0.22)'
              : 'rgba(52, 211, 153, 0.22)';
          ctx.lineWidth = 1.2;
          ctx.ellipse(0, 0, R, R * 0.37, 0, 0, Math.PI * 2);
          ctx.stroke();

          const baseAngle = atom.electronAngles[oIdx % atom.electronAngles.length];
          const angle = baseAngle + (prefersReduced ? 0 : t * atom.speed * (1 + oIdx * 0.22));
          const ex = Math.cos(angle) * R;
          const ey = Math.sin(angle) * (R * 0.37);

          ctx.beginPath();
          ctx.fillStyle = oIdx === 2 ? 'rgba(52, 211, 153, 0.22)' : 'rgba(56, 189, 248, 0.22)';
          ctx.arc(ex, ey, 9.5 * atom.scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.fillStyle = oIdx === 2 ? 'rgba(110, 231, 183, 0.85)' : 'rgba(125, 211, 252, 0.85)';
          ctx.arc(ex, ey, 3.2 * atom.scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        });

        ctx.restore();
      }

      // 6. Parabolic projectile trajectory arc with gliding particle
      const arcStartX = width * 0.24;
      const arcEndX = width * 0.62;
      const arcBaseY = height * 0.44;
      const arcHeight = 96;

      ctx.save();
      ctx.setLineDash([6, 8]);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.16)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let i = 0; i <= 44; i++) {
        const u = i / 44;
        const px = arcStartX + (arcEndX - arcStartX) * u;
        const py = arcBaseY - 4 * arcHeight * u * (1 - u);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const prog = prefersReduced ? 0.35 : (t * 0.16) % 1;
      for (let trail = 4; trail >= 0; trail--) {
        const u = prog - trail * 0.018;
        if (u < 0 || u > 1) continue;
        const dotX = arcStartX + (arcEndX - arcStartX) * u;
        const dotY = arcBaseY - 4 * arcHeight * u * (1 - u);
        const r = trail === 0 ? 3.2 : 2.4 - trail * 0.35;
        const a = trail === 0 ? 0.72 : 0.34 - trail * 0.06;
        ctx.beginPath();
        ctx.fillStyle = `rgba(56, 189, 248, ${a.toFixed(3)})`;
        ctx.arc(dotX, dotY, Math.max(0.8, r), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 7. Gentle shooting comet / photon streak
      if (!prefersReduced) {
        const cycle = t % 9;
        if (cycle < 1.8) {
          const p = cycle / 1.8;
          const sx = width * (0.28 + p * 0.44);
          const sy = height * (0.04 + p * 0.22);
          const tailX = sx - 90;
          const tailY = sy - 45;
          const grad = ctx.createLinearGradient(sx, sy, tailX, tailY);
          const fade = Math.sin(p * Math.PI);
          grad.addColorStop(0, `rgba(186, 230, 253, ${(0.55 * fade).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          ctx.fillStyle = `rgba(224, 242, 254, ${(0.85 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 8. Clearly visible drifting physics formulas & symbols
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const g of glyphs) {
        if (!prefersReduced) {
          g.x += g.vx;
          g.y += g.vy;
          if (g.y < -36) {
            g.y = height + 36;
            g.x = (g.x + 211) % Math.max(width, 320);
          }
          if (g.x < -80) g.x = width + 80;
          if (g.x > width + 80) g.x = -80;
        }
        const pulse = 0.78 + 0.22 * Math.sin(t * 0.9 + g.phase);
        ctx.font = `500 ${g.size}px "IBM Plex Mono", ui-monospace, monospace`;
        ctx.fillStyle = `rgba(148, 197, 255, ${(g.alpha * pulse).toFixed(3)})`;
        ctx.fillText(g.text, g.x, g.y);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-100"
    />
  );
}
