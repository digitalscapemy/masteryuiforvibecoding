import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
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

/** Dua pad defibrilator; arka elektrik bercabang menyambar antara permukaannya, dilukis pada canvas. */
const bolt = (seed: number, y0: number, y1: number, amp: number) => { const r = mulberry32(seed), p: [number, number][] = []; const n = 34; let o = 0; for (let i = 0; i <= n; i++) { const u = i / n; o = o * 0.72 + (r() - 0.5) * amp; p.push([700 + u * 520, y0 + (y1 - y0) * u + o * Math.sin(Math.PI * u) * 2.2]); } return p; };
export const D051PaddleArc: React.FC = () => {
  const t = useT(), gap = 0.5 + 0.5 * wave(t, 2), pw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * wave(t, 5), 1.5), mv = 16 * gap;
  const draw = (c: CanvasRenderingContext2D) => {
    const g = c.createRadialGradient(960, 520, 0, 960, 520, 1150); g.addColorStop(0, '#123a72'); g.addColorStop(0.45, '#081b3d'); g.addColorStop(1, '#02060f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const gl = c.createRadialGradient(960, 520, 0, 960, 520, 620); gl.addColorStop(0, `rgba(130,205,255,${0.5 * pw})`); gl.addColorStop(1, 'rgba(60,140,255,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    c.lineCap = 'round'; c.lineJoin = 'round';
    const st = (p: [number, number][], w: number, a: number) => { for (const [k, col] of [[7, `rgba(70,140,255,${0.1 * a})`], [3.4, `rgba(110,185,255,${0.25 * a})`], [1.5, `rgba(180,225,255,${0.8 * a})`], [0.7, `rgba(255,255,255,${a})`]] as [number, string][]) { c.strokeStyle = col; c.lineWidth = w * k; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); } };
    for (let j = 0; j < 7; j++) { const K = 40, u = mod(t * K + j * 0.37), idx = Math.floor(mod(t + (j * 0.37) / K) * K + 1e-6) % K, a = Math.sin(Math.PI * u) * pw, y0 = 380 + ((j * 97 + idx * 53) % 290), y1 = 380 + ((j * 61 + idx * 89) % 290), p = bolt(j * 1000 + idx, y0, y1, 46); st(p, 4.6, a);
      const r = mulberry32(j * 77 + idx * 13); for (let b = 0; b < 3; b++) { const s = 6 + Math.floor(r() * 20), q: [number, number][] = [p[s]], dx = 14 + r() * 12, dy = (r() - 0.5) * 44; for (let k = 1; k < 9; k++) q.push([p[s][0] + dx * k + (r() - 0.5) * 12, p[s][1] + dy * k + (r() - 0.5) * 24]); st(q, 1.8, a * 0.7); } }
    const r = mulberry32(3); for (let i = 0; i < 90; i++) { const p = mod(r() + t * (1 + Math.floor(r() * 3))), a = r() * TAU, d = 60 + r() * 520 * p, x = 960 + Math.cos(a) * d, y = 520 + Math.sin(a) * d * 0.7; c.fillStyle = `rgba(170,220,255,${0.8 * Math.sin(Math.PI * p) * pw})`; c.beginPath(); c.arc(x, y, 1 + r() * 3, 0, 7); c.fill(); }
  };
  const Pd: React.FC<{s: number}> = ({s}) => <g transform={`translate(${s < 0 ? 700 - mv : 1220 + mv} 520) scale(${-s} 1)`}>
    <path d="M-62 -40Q-190 -46 -250 -120Q-300 -190 -420 -196H-640V-96H-440Q-370 -92 -330 -30Q-270 60 -62 56Z" fill="url(#hd)" /><path d="M-62 -40Q-190 -46 -250 -120Q-300 -190 -420 -196H-640" stroke="#7fa3d8" strokeWidth={5} fill="none" opacity={0.6} />
    <path d="M-70 -210Q-96 -210 -100 -180V180Q-96 210 -70 210H-34V-210Z" fill="url(#hd)" /><rect x={-36} y={-226} width={40} height={452} rx={15} fill="url(#pl)" /><rect x={-4} y={-214} width={10} height={428} rx={5} fill="#e6f5ff" opacity={0.45 + 0.55 * pw} /><rect x={-330} y={-196} width={90} height={22} rx={10} fill="#ff8a3c" transform="rotate(-6)" opacity={0} />
    <g transform="translate(-196 -70) rotate(38)"><rect x={-44} y={-24} width={88} height={40} rx={18} fill="#0b1220" /><rect x={-36} y={-30} width={72} height={36} rx={16} fill={mix('#d4551f', '#ffb070', pw)} /></g><path d={plus(-85 + 18, 0, 0.1)} />
    {N(6).map((i) => <rect key={i} x={-600 + i * 32} y={-186} width={14} height={80} rx={6} fill="#070d1b" opacity={0.55} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#02060f'}}><Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><defs><G id="hd" v s="0 #3a5180, .3 #1b294a, .7 #0f182e, 1 #223358" /><G id="pl" s="0 #46597c, .4 #dcebfa, .7 #8aa2c4, 1 #f4fbff" /></defs><Pd s={-1} /><Pd s={1} /></svg>
    </AbsoluteFill>
  );
};
