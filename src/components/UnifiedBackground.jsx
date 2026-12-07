import { useEffect, useRef, useState } from 'react';
import EditorialBackground from './EditorialBackground';

function DevNeuralCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null, radius: 165 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const palette = ['45, 212, 191', '129, 140, 248', '148, 163, 184'];
    const nodeCount = Math.min(72, Math.floor((width * height) / 22000));
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.8 + 1,
      hue: palette[idx % palette.length],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            n.x -= (dx / (dist || 1)) * force * 0.9;
            n.y -= (dy / (dist || 1)) * force * 0.9;
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.hue}, 0.65)`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.22;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(45, 212, 191, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-in-out no-print ${
        active ? 'opacity-80' : 'opacity-0'
      }`}
      aria-hidden="true"
    />
  );
}

export default function UnifiedBackground({ devMode }) {
  // Keep fading-out canvas active briefly during the 700ms crossfade
  const [settledDevMode, setSettledDevMode] = useState(devMode);

  useEffect(() => {
    const t = setTimeout(() => {
      setSettledDevMode(devMode);
    }, 750);
    return () => clearTimeout(t);
  }, [devMode]);

  const renderEditorial = !devMode || !settledDevMode;
  const renderDev = devMode || settledDevMode;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 no-print" aria-hidden="true">
      {/* Editorial Mode Layer */}
      <div
        className={`fixed inset-0 transition-opacity duration-700 ease-in-out will-change-[opacity] ${
          devMode ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {renderEditorial && <EditorialBackground />}
      </div>

      {/* DevMode Layer */}
      <div
        className={`fixed inset-0 bg-[#070b14] cyber-grid-overlay transition-opacity duration-700 ease-in-out will-change-[opacity] ${
          devMode ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-teal-500/14 blur-[130px] animate-pulse-glow" />
        <div className="absolute top-32 right-1/6 h-80 w-80 rounded-full bg-indigo-500/16 blur-[130px] animate-pulse-glow" />
      </div>

      <DevNeuralCanvas active={renderDev} />
    </div>
  );
}
