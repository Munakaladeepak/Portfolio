import { useEffect, useRef } from 'react';

export default function EditorialBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let time = 0;

    const mouse = { x: width * 0.5, y: height * 0.35, targetX: width * 0.5, targetY: height * 0.35 };
    let scrollY = window.scrollY;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const draw = () => {
      time += 0.008;
      // Smooth cursor interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // 1. Base Warm Cream-Beige Atmospheric Gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#FAF6F0');
      bgGrad.addColorStop(0.55, '#F5EFE4');
      bgGrad.addColorStop(1, '#EFE7DA');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Soft Ambient Crimson & Beige Radial Washes (top-right & bottom-left)
      const topWash = ctx.createRadialGradient(
        width * 0.82,
        height * 0.14,
        20,
        width * 0.82,
        height * 0.14,
        width * 0.45,
      );
      topWash.addColorStop(0, 'rgba(158, 27, 36, 0.075)');
      topWash.addColorStop(0.5, 'rgba(212, 195, 170, 0.16)');
      topWash.addColorStop(1, 'rgba(250, 246, 240, 0)');
      ctx.fillStyle = topWash;
      ctx.fillRect(0, 0, width, height);

      const bottomWash = ctx.createRadialGradient(
        width * 0.15,
        height * 0.85,
        20,
        width * 0.15,
        height * 0.85,
        width * 0.5,
      );
      bottomWash.addColorStop(0, 'rgba(158, 27, 36, 0.055)');
      bottomWash.addColorStop(0.6, 'rgba(227, 214, 195, 0.22)');
      bottomWash.addColorStop(1, 'rgba(250, 246, 240, 0)');
      ctx.fillStyle = bottomWash;
      ctx.fillRect(0, 0, width, height);

      // 3. Interactive Cursor Warm Aura
      const cursorGlow = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        280,
      );
      cursorGlow.addColorStop(0, 'rgba(158, 27, 36, 0.06)');
      cursorGlow.addColorStop(0.5, 'rgba(212, 195, 170, 0.12)');
      cursorGlow.addColorStop(1, 'rgba(250, 246, 240, 0)');
      ctx.fillStyle = cursorGlow;
      ctx.fillRect(0, 0, width, height);

      // 4. Fine Architectural Drafting Grid with Scroll Parallax
      const gridSize = 64;
      const offsetY = -(scrollY * 0.12) % gridSize;
      ctx.strokeStyle = 'rgba(212, 195, 170, 0.38)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Subtle Crimson Crosshairs at Major Grid Intersections
      ctx.strokeStyle = 'rgba(158, 27, 36, 0.18)';
      ctx.lineWidth = 1;
      for (let x = gridSize * 2; x < width; x += gridSize * 3) {
        for (let y = offsetY + gridSize * 2; y < height; y += gridSize * 3) {
          ctx.beginPath();
          ctx.moveTo(x - 4, y);
          ctx.lineTo(x + 4, y);
          ctx.moveTo(x, y - 4);
          ctx.lineTo(x, y + 4);
          ctx.stroke();
        }
      }

      // 5. Flowing Topographic / Architectural Contour Curves (Top to Bottom)
      const waveCount = 7;
      for (let w = 0; w < waveCount; w++) {
        const baseY = (height / (waveCount + 1)) * (w + 1);
        const isCrimson = w % 3 === 1;
        ctx.beginPath();
        ctx.strokeStyle = isCrimson
          ? 'rgba(158, 27, 36, 0.14)'
          : 'rgba(180, 158, 128, 0.34)';
        ctx.lineWidth = isCrimson ? 1.35 : 1;

        for (let x = 0; x <= width; x += 18) {
          const distToMouse = Math.hypot(x - mouse.x, baseY - mouse.y);
          const mousePull = Math.max(0, 1 - distToMouse / 320) * 26;
          const scrollShift = scrollY * 0.04 * (w % 2 === 0 ? 1 : -1);

          const y =
            baseY +
            Math.sin(x * 0.0045 + time + w * 0.9 + scrollShift * 0.02) * 24 +
            Math.cos(x * 0.0022 - time * 0.7 + w) * 14 +
            (mouse.y > baseY ? mousePull : -mousePull);

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 no-print"
      aria-hidden="true"
    />
  );
}
