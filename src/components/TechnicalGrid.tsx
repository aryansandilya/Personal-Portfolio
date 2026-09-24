import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function TechnicalGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    const mouse = { x: -9999, y: -9999 };
    let scrollOffset = 0;

    const GRID_GAP = 120;
    const LINK_DIST = 170;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / GRID_GAP) + 1;
      const rows = Math.ceil(height / GRID_GAP) + 1;
      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nodes.push({
            x: c * GRID_GAP + (Math.random() - 0.5) * 30,
            y: r * GRID_GAP + (Math.random() - 0.5) * 30,
            vx: (Math.random() - 0.5) * 0.05,
            vy: (Math.random() - 0.5) * 0.05,
          });
        }
      }
    };

    const handleMouse = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.04;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('mouseleave', handleLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let raf = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!reduceMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -40) n.x = width + 40;
          if (n.x > width + 40) n.x = -40;
          if (n.y < -40) n.y = height + 40;
          if (n.y > height + 40) n.y = -40;
        }
      }

      const wrap = (v: number, max: number) => ((v % max) + max) % max;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ay = wrap(a.y + scrollOffset, height + 80) - 40;
        const dxMouse = a.x - mouse.x;
        const dyMouse = ay - mouse.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        const nearMouse = distMouse < 160;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const by = wrap(b.y + scrollOffset, height + 80) - 40;
          const dx = a.x - b.x;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * (nearMouse ? 0.16 : 0.05);
            ctx.strokeStyle = `rgba(226, 102, 58, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, ay);
            ctx.lineTo(b.x, by);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, ay, nearMouse ? 1.6 : 1, 0, Math.PI * 2);
        ctx.fillStyle = nearMouse
          ? 'rgba(242, 129, 79, 0.55)'
          : 'rgba(242, 240, 233, 0.12)';
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="grid-canvas" aria-hidden="true" />;
}
