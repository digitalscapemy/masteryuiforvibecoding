import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Canvas deterministik 4K, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c); c.restore(); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};

/** Pandangan pemandu dalam terowong: gelang lampu mara, pantulan biru siren pada dinding. */
export const D018TunnelRun: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => {
    const vx = 960 + 60 * wave(t, 1), vy = 470, nb = 28, sh = t * 24, b = 0.5 + 0.5 * wave(t, 10);
    const ctr = (z: number): [number, number] => [vx + 26 * z * wave(t, 1, 0.15) * 0.9, vy - 3 * z];
    c.fillStyle = '#080a12'; c.fillRect(0, 0, W, H);
    const arch = (z: number, r: number) => { const k = 1 / z, [cx, cy] = ctr(z * 0.35); return {k: k * r, cx, cy}; };
    for (let i = nb; i >= 0; i--) {
      const z0 = i - mod(sh) + 0.35, z1 = z0 + 1; if (z0 < 0.16) continue;
      const A = arch(z0, 760), B = arch(z1, 760), f = Math.exp(-z0 / 9), j = Math.floor(sh) + i;
      const N0 = 14;
      for (let q = 0; q < N0; q++) {
        const a0 = Math.PI + (q / N0) * Math.PI, a1 = a0 + Math.PI / N0, m = (a0 + a1) / 2;
        const pt = (o: typeof A, a: number): [number, number] => [o.cx + Math.cos(a) * o.k * 1.15, o.cy + (Math.sin(a) * o.k * 0.95 + 0.12 * o.k)];
        const l = 0.16 + 0.5 * Math.pow(Math.abs(Math.sin(m)), 2) * 0.5 + (mod(j, 2) ? 0.05 : 0), bl = b * Math.exp(-z0 / 5) * 0.6 * (0.25 + 0.5 * Math.abs(Math.cos(m)));
        c.fillStyle = `rgb(${Math.round((210 * l + 20 * bl) * f + 10)},${Math.round((150 * l + 90 * bl) * f + 11)},${Math.round((90 * l + 230 * bl) * f + 18)})`;
        const p = [pt(A, a0), pt(A, a1), pt(B, a1), pt(B, a0)]; c.beginPath(); c.moveTo(...p[0]); p.slice(1).forEach((u) => c.lineTo(...u)); c.closePath(); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.stroke();
      }
      const wl = (o: typeof A, s: number, h: number): [number, number] => [o.cx + s * o.k * 1.15, o.cy + (0.12 + h) * o.k];
      const quad = (pp: [number, number][], col: string) => { c.fillStyle = col; c.beginPath(); c.moveTo(...pp[0]); pp.slice(1).forEach((u) => c.lineTo(...u)); c.closePath(); c.fill(); };
      const g = (v: number, bb: number) => `rgb(${Math.round(v * 1.05 * f + 8)},${Math.round((v + 50 * bb) * f + 9)},${Math.round((v * 1.1 + 150 * bb) * f + 15)})`, bb = b * Math.exp(-z0 / 4);
      quad([wl(A, -1, 0.45), wl(A, 1, 0.45), wl(B, 1, 0.45), wl(B, -1, 0.45)], g(mod(j, 2) ? 56 : 52, bb * 0.7));
      for (const s of [-1, 1]) { quad([wl(A, s, 0), wl(A, s, 0.45), wl(B, s, 0.45), wl(B, s, 0)], g(mod(j, 2) ? 104 : 88, bb * 0.55)); quad([wl(A, s * 0.995, 0.02), wl(A, s * 0.995, 0.1), wl(B, s * 0.995, 0.1), wl(B, s * 0.995, 0.02)], `rgba(255,170,60,${0.75 * f})`); quad([wl(A, s * 0.86, 0.449), wl(A, s * 0.82, 0.449), wl(B, s * 0.82, 0.449), wl(B, s * 0.86, 0.449)], `rgba(255,255,255,${0.7 * f})`); }
      if (mod(j, 2) === 0) { const M = arch(z0 + 0.55, 760); quad([wl(A, -0.018, 0.449), wl(A, 0.018, 0.449), wl(M, 0.018, 0.449), wl(M, -0.018, 0.449)], `rgba(255,255,255,${0.85 * f})`);
        for (const s of [-0.42, 0.42]) { const h = -Math.sqrt(1 - (s / 1) ** 2) * 0.95 - 0.02 - 0.07; quad([wl(A, s - 0.06, h), wl(A, s + 0.06, h), wl(M, s + 0.06, h), wl(M, s - 0.06, h)], `rgba(255,226,160,${Math.min(1, f * 1.3)})`); const [lx, ly] = wl(A, s, h), R0 = Math.min(420, A.k * 0.5), gr = c.createRadialGradient(lx, ly, 0, lx, ly, R0); gr.addColorStop(0, `rgba(255,190,100,${0.42 * f})`); gr.addColorStop(1, 'rgba(255,190,100,0)'); c.fillStyle = gr; c.fillRect(lx - R0, ly - R0, 2 * R0, 2 * R0); } }
    }
    const [ex, ey] = ctr(9), g1 = c.createRadialGradient(ex, ey, 0, ex, ey, 170); g1.addColorStop(0, 'rgba(235,245,255,1)'); g1.addColorStop(0.2, 'rgba(190,220,255,.65)'); g1.addColorStop(1, 'rgba(120,170,255,0)'); c.fillStyle = g1; c.fillRect(ex - 170, ey - 170, 340, 340);
    const g2 = c.createLinearGradient(0, 780, 0, H); g2.addColorStop(0, 'rgba(255,244,214,0)'); g2.addColorStop(1, 'rgba(255,244,214,.2)'); c.fillStyle = g2; c.beginPath(); c.moveTo(vx - 90, 560); c.lineTo(vx + 90, 560); c.lineTo(1750, H); c.lineTo(170, H); c.fill();
  };
  return (
    <AbsoluteFill style={{background: '#080a12'}}><Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><G id="hood" v s="0 #f4f8fb, .3 #b7c6d2, 1 #5d6f7e" /><R id="b" s="0 #58b4ff .8, 1 #58b4ff 0" /></defs>
        <path d={`M190 1080Q330 ${948 + 2 * wave(t, 9)} 960 ${940 + 2 * wave(t, 9)}Q1590 ${948 + 2 * wave(t, 9)} 1730 1080Z`} fill="url(#hood)" /><path d="M470 1080Q560 984 700 968M1450 1080Q1360 984 1220 968" stroke="#7f919f" strokeWidth={5} fill="none" /><path d="M900 943H1020L1050 1080H870Z" fill="#1f9d76" /><ellipse cx={960} cy={1010} rx={760} ry={130} fill="url(#b)" opacity={0.15 + 0.4 * (0.5 + 0.5 * wave(t, 10))} />
      </svg>
    </AbsoluteFill>
  );
};
