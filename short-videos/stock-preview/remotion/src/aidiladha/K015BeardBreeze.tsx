import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro cahaya belakang: muncung dan janggut kambing putih, ribuan helai beralun, sebatang rumput dikunyah. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
type Hair = {x: number; y: number; a: number; l: number; w: number; c: string; p: number; rim: number};
const HEAD: Pt[] = [[1990, 60], [1760, 120], [1560, 250], [1380, 390], [1270, 480], [1226, 560], [1250, 636], [1330, 672], [1440, 700], [1560, 760], [1720, 850], [1990, 930]];
const mk = () => {
  const r = mulberry32(21), o: Hair[] = [], inside = (x: number, y: number) => { let c = false; for (let i = 0, j = HEAD.length - 1; i < HEAD.length; j = i++) { const [a, b] = HEAD[i], [d, e] = HEAD[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
  while (o.length < 4200) { const x = 1220 + r() * 720, y = 60 + r() * 870; if (!inside(x, y)) continue; const top = y - (120 + (1990 - x) * 0.48), k = Math.max(0, Math.min(1, top / 420)); const L = Math.round(92 - k * 46 + r() * 8); o.push({x, y, a: 0.5 + k * 0.5 + (r() - 0.5) * 0.35, l: 20 + ((x - 1200) / 700) * 46 + r() * 14, w: 1.6 + r() * 2, c: `hsl(${30 - k * 8} ${38 + k * 10}% ${L}%)`, p: r(), rim: top < 26 ? 1 : 0}); }
  return o.sort((a, b) => a.y - b.y);
};
const BEARD = (() => { const r = mulberry32(5); return Array.from({length: 620}, () => { const u = r(), k = r(); return {x: 1330 + u * 330, y: 660 + u * 130 - k * 26, l: 240 + Math.sin(u * Math.PI) * 190 + r() * 90, a: 1.72 - u * 0.24 + (r() - 0.5) * 0.24, w: 1.6 + r() * 3.4, c: `hsl(${26 + r() * 10} ${40 + r() * 20}% ${54 + r() * 40}%)`, p: r() * 0.12, u}; }); })();
export const K015BeardBreeze: React.FC = () => {
  const t = useT(), HR = React.useRef<Hair[]>([]), ch = wave(t, 8);
  const draw = (c: CanvasRenderingContext2D) => {
    if (!HR.current.length) HR.current = mk();
    c.lineCap = 'round';
    const beard = (from: number, to: number, dim: number) => BEARD.slice(from, to).forEach((b) => {
      let x = b.x, y = b.y + ch * 6, a = b.a; c.beginPath(); c.moveTo(x, y); const st = b.l / 5;
      for (let i = 1; i <= 5; i++) { a += (wave(t, 2, -i * 0.09 + b.p + b.u * 0.12) * 0.17 + wave(t, 5, -i * 0.12 + b.p) * 0.05 + 0.035) * (i / 3); const nx = x + Math.cos(a) * st, ny = y + Math.sin(a) * st; c.quadraticCurveTo(x + Math.cos(a - 0.1) * st * 0.6, y + Math.sin(a - 0.1) * st * 0.6, nx, ny); x = nx; y = ny; }
      c.strokeStyle = b.c; c.globalAlpha = dim; c.lineWidth = b.w; c.stroke();
    });
    beard(0, 260, 0.75);
    const jaw = new Path2D(curve(HEAD.map(([x, y]): Pt => [x, y + (y > 600 ? ch * 7 : 0)]))), g = c.createLinearGradient(1400, 200, 1560, 860); g.addColorStop(0, '#f3dfc4'); g.addColorStop(0.5, '#c79f7a'); g.addColorStop(1, '#7a4f38'); c.globalAlpha = 1; c.fillStyle = g; c.fill(jaw);
    for (const h of HR.current) { const s = wave(t, 2, -h.x / 900 + h.p * 0.08) * 0.13 + wave(t, 5, h.p) * 0.03, a = h.a + s, dy = h.y > 640 ? ch * 6 : 0; c.beginPath(); c.moveTo(h.x, h.y + dy); c.quadraticCurveTo(h.x + Math.cos(a - 0.3) * h.l * 0.5, h.y + dy + Math.sin(a - 0.3) * h.l * 0.5, h.x + Math.cos(a) * h.l, h.y + dy + Math.sin(a) * h.l); c.strokeStyle = h.c; c.globalAlpha = 0.72; c.lineWidth = h.w; c.stroke(); }
    c.globalAlpha = 1;
    // rim cahaya di atas hidung
    const r = mulberry32(77); for (let i = 0; i < 420; i++) { const u = i / 420, x = 1240 + u * 720, y = 560 - u * 60 - Math.sin(Math.min(1, u * 1.2) * 1.5) * 420 * Math.min(1, u + 0.12) + 14; const a = -2.2 + r() * 0.7 + wave(t, 2, -u) * 0.16, l = 12 + r() * 20; void y; const q = HEADTOP(x); c.beginPath(); c.moveTo(x, q + 4); c.lineTo(x + Math.cos(a) * l, q + Math.sin(a) * l); c.strokeStyle = `rgba(255,244,214,${0.45 + r() * 0.5})`; c.lineWidth = 1.6; c.stroke(); }
    // hidung & mulut
    const nz = new Path2D(curve([[1270, 470], [1226, 556], [1250, 630], [1312, 622], [1340, 560], [1330, 490]])), ng = c.createRadialGradient(1262, 520, 6, 1290, 560, 96); ng.addColorStop(0, '#f7bca6'); ng.addColorStop(1, '#a95f50'); c.fillStyle = ng; c.fill(nz);
    c.strokeStyle = '#5a2620'; c.lineWidth = 12; c.beginPath(); c.moveTo(1262, 534); c.quadraticCurveTo(1296, 512, 1310, 552); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(1246, 632); c.quadraticCurveTo(1340, 650 + ch * 5, 1470, 640); c.stroke();
    // mata
    c.save(); c.translate(1726, 322); c.rotate(0.42); c.fillStyle = '#3a221a'; c.beginPath(); c.ellipse(0, 0, 66, 44, 0, 0, TAU); c.fill(); const eg = c.createRadialGradient(-8, -10, 4, 0, 0, 52); eg.addColorStop(0, '#ffd98a'); eg.addColorStop(1, '#b8742a'); c.fillStyle = eg; c.beginPath(); c.ellipse(0, 2, 52, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#1b0f0c'; c.fillRect(-30, -7, 60, 17); c.fillStyle = '#fff'; c.beginPath(); c.arc(-20, -16, 8, 0, TAU); c.fill(); c.strokeStyle = '#f7e6cc'; c.lineWidth = 3; for (let i = 0; i < 17; i++) { c.beginPath(); c.moveTo(-60 + i * 7, -34 - Math.sin((i / 16) * Math.PI) * 12); c.lineTo(-84 + i * 7 + wave(t, 2) * 3, -58 - Math.sin((i / 16) * Math.PI) * 20); c.stroke(); } c.restore();
    beard(260, 620, 0.95);
  };
  const st = ch * 7;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3b765" /><stop offset=".45" stopColor="#c98445" /><stop offset="1" stopColor="#5e3626" /></linearGradient><radialGradient id="b"><stop offset="0" stopColor="#ffe9b0" stopOpacity=".55" /><stop offset=".85" stopColor="#ffe0a0" stopOpacity=".32" /><stop offset="1" stopColor="#ffe0a0" stopOpacity="0" /></radialGradient><radialGradient id="s"><stop offset="0" stopColor="#fff4cf" stopOpacity=".95" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={820} cy={150} r={760} fill="url(#s)" />
        {Array.from({length: 24}, (_, i) => <circle key={i} cx={((i * 317) % 1900) + wave(t, 1, i * 0.17) * 22} cy={((i * 191) % 1000) + wave(t, 1, i * 0.11 + 0.3) * 18} r={40 + (i % 5) * 26} fill="url(#b)" opacity={0.45 + 0.25 * wave(t, 1, i * 0.21)} />)}
        <path d={`M1330 640C1160 ${620 + st} 980 ${560 + st * 2} 800 ${620 + st * 3}`} stroke="#6f8f3a" strokeWidth={11} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <ellipse key={i} cx={812 + i * 19} cy={620 + st * (3 - i * 0.12) - i * 3.6 + (i % 2 ? 13 : -13)} rx={21} ry={8} fill={i % 2 ? '#e9c45f' : '#c79a3c'} transform={`rotate(${i % 2 ? 148 : 208} ${812 + i * 19} ${620 + st * (3 - i * 0.12) - i * 3.6 + (i % 2 ? 13 : -13)})`} />)}
      </svg>
      <Cv draw={draw} q={2} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 40}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={((i * 149) % 1500) + u * 260} cy={140 + ((i * 227) % 840) - u * 120} r={1.6 + (i % 4)} fill="#fff1c4" opacity={Math.sin(Math.PI * u) * 0.8} />; })}</svg>
    </AbsoluteFill>
  );
};
const TOP: Pt[] = [[1226, 556], [1270, 480], [1380, 390], [1560, 250], [1760, 120], [1990, 60]];
function HEADTOP(x: number) { for (let i = 0; i < TOP.length - 1; i++) if (x <= TOP[i + 1][0]) { const k = (x - TOP[i][0]) / (TOP[i + 1][0] - TOP[i][0]); return TOP[i][1] + (TOP[i + 1][1] - TOP[i][1]) * k; } return 60; }
