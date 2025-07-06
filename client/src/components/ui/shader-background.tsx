import { useEffect, useRef } from 'react';

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = window.devicePixelRatio || 1;
    let animationId: number;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    }
    
    resize();
    window.addEventListener('resize', resize);

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function smoothstep(a: number, b: number, t: number) {
      t = Math.max(0, Math.min(1, (t - a) / (b - a)));
      return t * t * (3 - 2 * t);
    }

    function rotate(x: number, y: number, angle: number): [number, number] {
      const s = Math.sin(angle);
      const c = Math.cos(angle);
      return [c * x - s * y, s * x + c * y];
    }

    function hash(p: [number, number]) {
      const x = Math.sin(p[0] * 127.1 + p[1] * 311.7) * 43758.5453123;
      return x - Math.floor(x);
    }

    function noise(p: [number, number]) {
      const i0 = Math.floor(p[0]), i1 = Math.floor(p[1]);
      const f0 = p[0] - i0, f1 = p[1] - i1;
      const u0 = f0 * f0 * (3.0 - 2.0 * f0), u1 = f1 * f1 * (3.0 - 2.0 * f1);

      const n00 = hash([i0 + 0, i1 + 0]);
      const n10 = hash([i0 + 1, i1 + 0]);
      const n01 = hash([i0 + 0, i1 + 1]);
      const n11 = hash([i0 + 1, i1 + 1]);

      const nx0 = lerp(n00, n10, u0);
      const nx1 = lerp(n01, n11, u0);
      return lerp(nx0, nx1, u1);
    }

    // Adjusted colors to match BlueBoxy theme - very dark with subtle orange accents
    const colorYellow: [number, number, number] = [25, 18, 15]; // Very dark orange
    const colorDeepBlue: [number, number, number] = [7, 8, 10]; // Almost black
    const colorIndigo: [number, number, number] = [12, 10, 9]; // Dark stone
    const colorBlue: [number, number, number] = [8, 8, 9]; // Very dark stone

    function draw(time: number) {
      if (!canvas || !ctx) return;
      
      const w = canvas.width;
      const h = canvas.height;
      const ratio = w / h;

      const step = Math.max(4, Math.floor(dpr * 6));
      const slowTime = time * 0.0002;

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          let uvx = x / w;
          let uvy = y / h;
          let tuvx = uvx - 0.5;
          let tuvy = uvy - 0.5;

          let degree = noise([slowTime * 0.3, tuvx * tuvy]);
          let angle = ((degree - 0.5) * 4 + 1) * Math.PI;

          let y1 = tuvy * (1.0 / ratio);
          let rot = rotate(tuvx, y1, angle);
          rot[1] *= ratio;

          let frequency = 5.0;
          let amplitude = 30.0;
          let speed = slowTime * 2.0;

          rot[0] += Math.sin(rot[1] * frequency + speed) / amplitude;
          rot[1] += Math.sin(rot[0] * frequency * 1.5 + speed) / (amplitude * 0.5);

          let r1 = rotate(rot[0], rot[1], -Math.PI / 36);
          let t1 = smoothstep(-0.3, 0.2, r1[0]);
          let layer1: [number, number, number] = [
            lerp(colorYellow[0], colorDeepBlue[0], t1),
            lerp(colorYellow[1], colorDeepBlue[1], t1),
            lerp(colorYellow[2], colorDeepBlue[2], t1)
          ];

          let t2 = smoothstep(-0.3, 0.2, r1[0]);
          let layer2: [number, number, number] = [
            lerp(colorIndigo[0], colorBlue[0], t2),
            lerp(colorIndigo[1], colorBlue[1], t2),
            lerp(colorIndigo[2], colorBlue[2], t2)
          ];

          let t3 = smoothstep(0.5, -0.3, rot[1]);
          let finalColor: [number, number, number] = [
            lerp(layer1[0], layer2[0], t3),
            lerp(layer1[1], layer2[1], t3),
            lerp(layer1[2], layer2[2], t3)
          ];

          ctx.fillStyle = `rgb(${finalColor.map(v => Math.round(v)).join(',')})`;
          ctx.fillRect(x, y, step, step);
        }
      }
      
      animationId = requestAnimationFrame(draw);
    }

    animationId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none opacity-80"
      style={{ zIndex: -1 }}
    />
  );
}