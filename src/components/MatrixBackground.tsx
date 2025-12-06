import React, { useEffect, useRef } from 'react';

type Props = { darkMode: boolean };

// Canvas-based Matrix Rain background (purple), optimized and non-obtrusive.
export default function MatrixBackground({ darkMode }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = window.devicePixelRatio || 1;

    const setSize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      // reset transform then apply devicePixelRatio scaling
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    let fontSize = Math.max(10, Math.floor((canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth) / 120));
    let columns = Math.floor((canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth) / fontSize);
    let drops = new Array(columns).fill(0).map(() => Math.floor(Math.random() * 20));

    const chars = ['0', '1'];
    const purple = '#8A2BE2';

    // draw function executed on interval (~50ms)
    const draw = () => {
      // fade effect: draw translucent rectangle over canvas

      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      if (darkMode) {
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
      }
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = purple;
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = 'center';

      for (let i = 0; i < columns; i++) {
        const x = i * fontSize + fontSize / 2;
        const y = drops[i] * fontSize;
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, x, y);
        if (y > h && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    // use setInterval for consistent ~50ms frames (20fps)
    intervalRef.current = window.setInterval(draw, 50) as unknown as number;

    const handleResize = () => {
      // cancel interval while resizing to avoid visual stutter
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      dpr = window.devicePixelRatio || 1;
      setSize();
      const parent = canvas.parentElement;
      const parentW = parent ? parent.clientWidth : window.innerWidth;
      fontSize = Math.max(10, Math.floor(parentW / 120));
      const newColumns = Math.floor(parentW / fontSize);
      drops = new Array(newColumns).fill(0).map(() => Math.floor(Math.random() * 20));
      columns = newColumns;
      intervalRef.current = window.setInterval(draw, 50) as unknown as number;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [darkMode]);

  return (
    <canvas
      id="matrixCanvas"
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute top-0 left-0"
      style={{ width: '100%', height: '100%', zIndex: 0 }}
    />
  );
}
