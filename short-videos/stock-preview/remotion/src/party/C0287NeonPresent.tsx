import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

/** tanda neon hadiah | reben menyala bergilir, kelip | dinding konkrit hijau | depan | neon | hijau limau, pink panas | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const wall = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#15332c'], [1, '#0a1c19']], [0, 0, W, H]); const r = mulberry32(6); for (let i = 0; i < 120; i++) blob(g, r() * W, r() * H, 40 + r() * 190, r() > 0.5 ? '#2a5a4c' : '#041210', 0.17, 0.7); g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 1; i < 4; i++) g.fillRect(i * 480, 0, 4, H); g.fillRect(0, 540, W, 4); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) [[60, 60], [420, 60], [60, 480], [420, 480]].forEach(([a, b]) => { g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.arc(i * 480 + a, j * 540 + b, 9, 0, TAU); g.fill(); }); grain(g, 14000, 0.2, '#000000'); };

export const C0287NeonPresent: React.FC = () => {
  const t = useT();
const st = Math.floor(t * 12 + 1e-6), blk = (k: number) => 0.55 + 0.45 * (((st - k) % 4 + 4) % 4 === 0 ? 1 : ((st - k) % 4 + 4) % 4 === 1 ? 0.5 : 0), run = (p: number) => 0.35 + 0.65 * ez(1 - Math.abs(md(t * 2 - p) - 0.5) * 1.7);
  const Tu = ({d, c, o, w = 13}: {d: string; c: string; o: number; w?: number}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#000" strokeWidth={w + 4} transform="translate(11 15)" opacity={0.4} />{[5.6, 3.7, 2.3].map((m, i) => <path key={i} d={d} stroke={c} strokeWidth={w * m} opacity={o * [0.07, 0.11, 0.22][i]} />)}<path d={d} stroke={mix('#26443c', c, 0.2 + o * 0.8)} strokeWidth={w} /><path d={d} stroke={mix('#4a6a60', '#ffffff', o)} strokeWidth={w * 0.4} /></g>;
  const L = '#b6ff3a', K = '#ff3d9a';
  return <AbsoluteFill><Cv d={wall} /><Svg>
    <Gl x={1290} y={640} r={720} c={L} o={0.3} /><Gl x={1290} y={330} r={520} c={K} o={0.34 * run(0.5) + 0.1} />
    <path d="M1100 250V0M1480 250V0" stroke="#05100e" strokeWidth={6} />
    <Tu c={L} o={1} d="M1010 540V880Q1010 900 1030 900H1550Q1570 900 1570 880V540" /><Tu c={L} o={1} d="M990 430H1590Q1606 430 1606 446V514Q1606 530 1590 530H990Q974 530 974 514V446Q974 430 990 430Z" />
    <Tu c={K} o={run(0.1)} d="M1240 900V530M1340 900V530" /><Tu c={K} o={run(0.25)} d="M1240 530V430M1340 530V430" /><Tu c={K} o={run(0.4)} d="M1290 420C1210 420 1060 380 1070 290C1080 210 1230 240 1290 420ZM1290 420C1370 420 1520 380 1510 290C1500 210 1350 240 1290 420Z" /><Tu c={K} o={run(0.4)} w={9} d="M1250 380C1200 370 1130 340 1126 302M1330 380C1380 370 1450 340 1454 302" />
    {[[1080, 640], [1160, 740], [1080, 840], [1500, 640], [1420, 740], [1500, 840]].map((p, i) => <Tu key={i} c="#3affe0" o={blk(i)} w={8} d={`M${p[0] - 22} ${p[1]}H${p[0] + 22}M${p[0]} ${p[1] - 22}V${p[1] + 22}`} />)}
    {[[870, 250, 1], [1710, 260, 3], [840, 780, 2], [1740, 760, 0]].map((p, i) => <Tu key={i} c={i % 2 ? '#ffe14a' : '#3affe0'} o={blk(p[2])} w={9} d={pl([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((j) => { const a = (j / 10) * TAU - Math.PI / 2, q = j % 2 ? 19 : 44; return [p[0] + Math.cos(a) * q, p[1] + Math.sin(a) * q]; }))} />)}
    <path d="M1570 880C1680 900 1760 980 1760 1080" stroke="#05100e" strokeWidth={8} fill="none" />
  </Svg></AbsoluteFill>;
};
