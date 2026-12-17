import React, { useEffect, useRef } from 'react';

interface LiveBackgroundProps {
  mode: 'recon' | 'biohazard';
}

interface SporeNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export const LiveBackground: React.FC<LiveBackgroundProps> = ({ mode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodes: SporeNode[] = Array.from({ length: 64 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 2.3 + 0.8,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    let tick = 0;

    const render = () => {
      tick += 0.008;
      ctx.clearRect(0, 0, width, height);

      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        50,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      if (mode === 'biohazard') {
        bgGrad.addColorStop(0, 'rgba(11, 27, 42, 0.92)');
        bgGrad.addColorStop(0.6, 'rgba(7, 14, 22, 0.96)');
        bgGrad.addColorStop(1, 'rgba(4, 8, 13, 1)');
      } else {
        bgGrad.addColorStop(0, 'rgba(13, 24, 21, 0.92)');
        bgGrad.addColorStop(0.6, 'rgba(8, 14, 15, 0.96)');
        bgGrad.addColorStop(1, 'rgba(5, 9, 10, 1)');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const gridSize = 64;
      ctx.strokeStyle =
        mode === 'biohazard'
          ? 'rgba(56, 189, 248, 0.055)'
          : 'rgba(132, 204, 22, 0.05)';
      ctx.lineWidth = 1;

      const offsetX = (Math.sin(tick * 0.5) * 12) % gridSize;
      const offsetY = (Math.cos(tick * 0.4) * 12) % gridSize;

      for (let x = offsetX; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const primaryRgb = mode === 'biohazard' ? '56, 189, 248' : '163, 230, 53';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx + Math.sin(tick + i) * 0.12;
        n.y += n.vy + Math.cos(tick + i) * 0.12;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${primaryRgb}, ${n.alpha})`;
        ctx.fill();

        const dx = n.x - mouseRef.current.x;
        const dy = n.y - mouseRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
          ctx.strokeStyle = `rgba(${primaryRgb}, ${(1 - dist / 150) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      if (mouseRef.current.x > 0 && mouseRef.current.y > 0) {
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        ctx.strokeStyle = `rgba(${primaryRgb}, 0.28)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(mx, my, 18, 0, Math.PI * 2);
        ctx.moveTo(mx - 26, my);
        ctx.lineTo(mx - 10, my);
        ctx.moveTo(mx + 10, my);
        ctx.lineTo(mx + 26, my);
        ctx.moveTo(mx, my - 26);
        ctx.lineTo(mx, my - 10);
        ctx.moveTo(mx, my + 10);
        ctx.lineTo(mx, my + 26);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none w-full h-full"
      aria-hidden="true"
    />
  );
};
