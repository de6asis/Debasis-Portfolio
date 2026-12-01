import { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

const CURSOR_PALETTE = [
  '#FFFFFF', // White
  '#38BDF8', // Cyan
  '#E61919', // Crimson Red
  '#FB923C', // Orange
  '#4ADE80', // Mint Green
];

const pendingTasks = [];

export function enqueueBoxDraw(el, callbacks) {
  if (!el) return () => {};
  const task = {
    el,
    onStart: callbacks.onStart,
    onProgress: callbacks.onProgress,
    onComplete: callbacks.onComplete,
    cancelled: false,
  };
  pendingTasks.push(task);

  return () => {
    task.cancelled = true;
    const idx = pendingTasks.indexOf(task);
    if (idx !== -1) pendingTasks.splice(idx, 1);
  };
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function CursorField({ count = 16 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const mouse = {
      x: width * 0.78,
      y: height * 0.72,
      active: false,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const startTime = performance.now();

    const cursors = Array.from({ length: count }, (_, i) => {
      const orbitAngle = (i / count) * Math.PI * 2;
      const orbitRadius = 52 + (i % 3) * 18;
      return {
        orbitAngle,
        orbitRadius,
        // Organic flocking offsets
        flockAngle: (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.6,
        flockRadius: 48 + (i % 5) * 26 + Math.random() * 18,
        flockSpeed: (0.006 + Math.random() * 0.008) * (i % 2 === 0 ? 1 : -1),
        steerStrength: 0.003 + (i % 4) * 0.0012,
        x: width / 2 + Math.cos(orbitAngle) * orbitRadius,
        y: height / 2 + Math.sin(orbitAngle) * orbitRadius,
        vx: 0,
        vy: 0,
        angle: orbitAngle,
        color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
        isCrosshair: false,
        // Active box-drawing state
        task: null,
        phase: 'idle', // 'idle' | 'travel' | 'drag'
        phaseStart: 0,
        fromX: 0,
        fromY: 0,
      };
    });

    const drawCursor = (c, alpha = 0.9) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(c.x, c.y);

      if (c.isCrosshair) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(6, 0);
        ctx.moveTo(0, -6);
        ctx.lineTo(0, 6);
        ctx.stroke();
      } else {
        ctx.rotate(c.angle);
        ctx.scale(0.85, 0.85);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 15);
        ctx.lineTo(3.8, 11.5);
        ctx.lineTo(6.8, 17.5);
        ctx.lineTo(9.1, 16.4);
        ctx.lineTo(6.1, 10.4);
        ctx.lineTo(11.2, 10.4);
        ctx.closePath();

        ctx.fillStyle = c.color;
        ctx.strokeStyle = '#0A0A0A';
        ctx.lineWidth = 1.2;
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawCenterBadge = (alpha) => {
      if (alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      const cx = width / 2;
      const cy = height / 2;

      ctx.fillStyle = '#141414';
      ctx.strokeStyle = '#E61919';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.rect(cx - 20, cy - 20, 40, 40);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F5F5F5';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(portfolioData.monogram, cx, cy);
      ctx.restore();
    };

    const animate = (now) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      // Phase 1 (0s - 0.8s): Preloader orbit on solid black backdrop
      if (elapsed < 0.8) {
        ctx.fillStyle = '#0A0A0A';
        ctx.fillRect(0, 0, width, height);

        const badgeAlpha = elapsed > 0.6 ? Math.max(0, 1 - (elapsed - 0.6) / 0.2) : 1;
        drawCenterBadge(badgeAlpha);

        for (const c of cursors) {
          c.orbitAngle += 0.075;
          c.x = width / 2 + Math.cos(c.orbitAngle) * c.orbitRadius;
          c.y = height / 2 + Math.sin(c.orbitAngle) * c.orbitRadius;
          c.angle = c.orbitAngle + Math.PI / 2;
          c.isCrosshair = false;
          drawCursor(c, 0.95);
        }
      } else {
        // Fade out preloader backdrop smoothly (0.8s - 1.05s) while cursors scatter
        if (elapsed < 1.05) {
          const bgAlpha = Math.max(0, 1 - (elapsed - 0.8) / 0.25);
          ctx.fillStyle = `rgba(10, 10, 10, ${bgAlpha})`;
          ctx.fillRect(0, 0, width, height);
        }

        // Assign pending box-draw tasks to the nearest free cursor
        while (pendingTasks.length > 0) {
          const task = pendingTasks[0];
          if (task.cancelled || !document.contains(task.el)) {
            pendingTasks.shift();
            continue;
          }

          const rect = task.el.getBoundingClientRect();
          let bestCursor = null;
          let bestDist = Infinity;

          for (const c of cursors) {
            if (c.task) continue;
            const d = Math.hypot(c.x - rect.left, c.y - rect.top);
            if (d < bestDist) {
              bestDist = d;
              bestCursor = c;
            }
          }

          if (!bestCursor) break;

          pendingTasks.shift();
          bestCursor.task = task;
          bestCursor.phase = 'travel';
          bestCursor.phaseStart = now;
          bestCursor.fromX = bestCursor.x;
          bestCursor.fromY = bestCursor.y;
        }

        for (const c of cursors) {
          if (c.task) {
            if (c.task.cancelled || !document.contains(c.task.el)) {
              c.task = null;
              c.phase = 'idle';
              c.isCrosshair = false;
              continue;
            }

            const rect = c.task.el.getBoundingClientRect();

            if (c.phase === 'travel') {
              // Phase 2: Dart to top-left corner of the box (220ms)
              const t = Math.min(1, (now - c.phaseStart) / 220);
              const e = easeOutCubic(t);
              const nextX = c.fromX + (rect.left - c.fromX) * e;
              const nextY = c.fromY + (rect.top - c.fromY) * e;

              c.vx = nextX - c.x;
              c.vy = nextY - c.y;
              c.x = nextX;
              c.y = nextY;
              c.isCrosshair = t > 0.75;

              if (Math.hypot(c.vx, c.vy) > 0.2) {
                c.angle = Math.atan2(c.vy, c.vx) - Math.PI / 2;
              }

              drawCursor(c, 0.95);

              if (t >= 1) {
                c.phase = 'drag';
                c.phaseStart = now;
                c.task.onStart?.(rect);
              }
            } else if (c.phase === 'drag') {
              // Phase 3: Drag diagonally from top-left to bottom-right (380ms)
              const t = Math.min(1, (now - c.phaseStart) / 380);
              const e = easeInOutCubic(t);

              c.x = rect.left + rect.width * e;
              c.y = rect.top + rect.height * e;
              c.isCrosshair = true;
              c.task.onProgress?.(e);

              drawCursor(c, 1);

              if (t >= 1) {
                const finished = c.task;
                c.task = null;
                c.phase = 'idle';
                c.isCrosshair = false;
                // Gentle push outward on release
                c.vx = (Math.random() - 0.5) * 2.5;
                c.vy = (Math.random() - 0.5) * 2.5;
                finished.onComplete?.();
              }
            }
          } else {
            // Phase 4: Loose organic flocking toward the user's pointer
            c.isCrosshair = false;
            c.flockAngle += c.flockSpeed;

            const anchorX = mouse.active ? mouse.x : width * 0.82;
            const anchorY = mouse.active ? mouse.y : height * 0.76;
            const targetX = anchorX + Math.cos(c.flockAngle) * c.flockRadius;
            const targetY = anchorY + Math.sin(c.flockAngle) * c.flockRadius;

            c.vx += (targetX - c.x) * c.steerStrength;
            c.vy += (targetY - c.y) * c.steerStrength;

            // Smooth damping so movement feels fluid, not rigid
            c.vx *= 0.91;
            c.vy *= 0.91;
            c.x += c.vx;
            c.y += c.vy;

            const speed = Math.hypot(c.vx, c.vy);
            if (speed > 0.15) {
              const targetAngle = Math.atan2(c.vy, c.vx) - Math.PI / 2;
              let diff = targetAngle - c.angle;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              c.angle += diff * 0.12;
            }

            drawCursor(c, mouse.active ? 0.75 : 0.5);
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-60"
      aria-hidden="true"
    />
  );
}