import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
/** Canvas deterministik 4K, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c); c.restore(); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};

/** Nebulizer: kabus zarah berpusar naik dari cawan, dilukis pada canvas dengan pusaran berkala. */
const PT = L(620, 5, (r) => [r(), r(), 1 + Math.floor(r() * 2), r(), r()]);
export const D072NebulizerMist: React.FC = () => {
  const t = useT(), cx = 760;
  const draw = (c: CanvasRenderingContext2D) => {
    const bg = c.createRadialGradient(cx, 420, 0, cx, 420, 1250); bg.addColorStop(0, '#1f6f7a'); bg.addColorStop(0.5, '#0d3a47'); bg.addColorStop(1, '#04161d'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const s = document.createElement('canvas'); s.width = s.height = 64; const q = s.getContext('2d')!, g = q.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(225,255,250,.5)'); g.addColorStop(0.4, 'rgba(190,245,240,.2)'); g.addColorStop(1, 'rgba(170,235,235,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64);
    for (const [p0, a, k, m, n] of PT) { const p = mod(p0 + t * k), y = 572 - Math.pow(p, 0.8) * 650, w = 26 + 400 * Math.pow(p, 1.25), th = TAU * (a + 1.2 * p) + 0.8 * wave(t, 1, m), x = cx + 170 * Math.pow(p, 1.4) + Math.cos(th) * w * 0.6 + 60 * p * Math.sin(p * 9 + TAU * t), z = Math.sin(th), R0 = (16 + 120 * p) * (0.8 + 0.35 * z) * (0.6 + n * 0.7); c.globalAlpha = Math.min(1, p * 22) * Math.pow(1 - p, 0.9) * (0.62 + 0.3 * z); c.drawImage(s, x - R0, y - R0 * 0.85 + 26 * p * z, 2 * R0, 1.7 * R0); }
    for (const [p0, a, k, m, n] of PT.slice(0, 160)) { const p = mod(p0 * 1.7 + t * (k + 1)), y = 556 - p * 500, x = cx + (a - 0.5) * (60 + 520 * p) + 100 * p + 16 * wave(t, 2, m); c.globalAlpha = 0.8 * Math.sin(Math.PI * p); c.fillStyle = '#eafffc'; c.beginPath(); c.arc(x, y, 1 + n * 2.4, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  };
  return (
    <AbsoluteFill style={{background: '#04161d'}}><Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><G id="tb" v s="0 #1b5561, .05 #0c2f39, 1 #041318" /><G id="cu" s="0 #8fe6e0 .75, .2 #eafffc .45, .5 #5fc4c4 .25, .82 #bff5f0 .4, 1 #3f9aa0 .75" /><G id="lq" s="0 #2f9aa8, .3 #7fe6e6, 1 #1d6f7e" /><G id="cp" s="0 #d5dfe2, .3 #fff, .7 #b9c8cd, 1 #7f959c" /><G id="bx" v s="0 #f4f9fa, .6 #cfdcdf, 1 #8ea5ab" /><R id="sh" s="0 #000 .6, 1 #000 0" /><R id="gw" s="0 #bffff6 .7, 1 #7fe6e0 0" /></defs>
        <circle cx={cx} cy={540} r={300} fill="url(#gw)" opacity={0.45 + 0.1 * wave(t, 3)} /><rect y={920} width={W} height={160} fill="url(#tb)" /><path d="M0 920H1920" stroke="#7fd8d8" strokeWidth={3} opacity={0.4} /><ellipse cx={cx} cy={944} rx={250} ry={24} fill="url(#sh)" /><ellipse cx={1400} cy={960} rx={330} ry={28} fill="url(#sh)" />
        <path d={`M${cx - 74} 560H${cx + 74}L${cx + 60} 640H${cx - 60}Z`} fill="url(#cp)" /><path d={`M${cx - 92} 636H${cx + 92}V676H${cx - 92}Z`} fill="url(#cp)" />{N(14).map((i) => <rect key={i} x={cx - 86 + i * 12.600} y={642} width={5} height={28} rx={2} fill="#7f959c" opacity={0.5} />)}
        <path d={`M${cx - 84} 676L${cx - 66} 830Q${cx - 60} 868 ${cx - 24} 874H${cx + 24}Q${cx + 60} 868 ${cx + 66} 830L${cx + 84} 676Z`} fill="url(#cu)" stroke="#dffffb" strokeWidth={4} /><path d={`M${cx - 74} ${760 + 3 * wave(t, 6)}Q${cx - 30} ${752 + 5 * wave(t, 6, 0.3)} ${cx} ${760 + 3 * wave(t, 6, 0.5)}T${cx + 74} ${760 + 3 * wave(t, 6, 0.7)}L${cx + 66} 830Q${cx + 60} 868 ${cx + 24} 874H${cx - 24}Q${cx - 60} 868 ${cx - 66} 830Z`} fill="url(#lq)" opacity={0.8} />{N(12).map((i) => { const p = mod(i / 12 + t * 5); return <circle key={i} cx={cx + ((i * 37) % 80) - 40} cy={860 - p * 96} r={(3 + (i % 3) * 2.500) * Math.sin(Math.PI * p)} fill="#eafffc" opacity={0.85} />; })}<path d={`M${cx - 68} 700L${cx - 54} 810`} stroke="#fff" strokeWidth={9} opacity={0.7} strokeLinecap="round" /><path d={`M${cx - 13} 720V850M${cx + 13} 720V850`} stroke="#eafffc" strokeWidth={3} opacity={0.6} />
        <rect x={cx - 17} y={872} width={34} height={40} rx={8} fill="url(#cp)" /><path d={`M${cx} 908Q${cx} 990 ${cx + 130} 990T${cx + 420} 850`} stroke="#0a2a33" strokeWidth={34} fill="none" /><path d={`M${cx} 908Q${cx} 990 ${cx + 130} 990T${cx + 420} 850`} stroke="#cff5f2" strokeWidth={22} fill="none" opacity={0.85} strokeLinecap="round" /><path d={`M${cx} 908Q${cx} 990 ${cx + 130} 990T${cx + 420} 850`} stroke="#2f9aa8" strokeWidth={9} fill="none" strokeDasharray="3 33" strokeLinecap="round" strokeDashoffset={t * 36 * 16} />
        <rect x={1160} y={720} width={480} height={234} rx={54} fill="url(#bx)" /><rect x={1160} y={880} width={480} height={22} fill="#2fa3a0" />{N(7).map((i) => <rect key={i} x={1200 + i * 26} y={770} width={13} height={84} rx={6} fill="#8ea5ab" />)}<circle cx={1530} cy={806} r={50} fill="#fff" /><circle cx={1530} cy={806} r={38} fill={mix('#2fa3a0', '#8ffff0', 0.5 + 0.5 * wave(t, 2))} /><path d="M1530 786V806" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><path d="M1516 796A18 18 0 1 0 1544 796" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={plus(1425, 806, 26)} fill="#2fa3a0" />
      </svg>
    </AbsoluteFill>
  );
};
