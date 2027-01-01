import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Editorial surreal: epal berbenua berputar; hirisan seperempat terbuka, hirisan kecil hijau terapung keluar. */
const r = mulberry32(98), CX = 720, CY = 560, RR = 330;
const LAND = R(9, () => ({a: r() * TAU, b: (r() - 0.5) * 1.5, s: 0.22 + r() * 0.3, n: r() * 9}));
export const G0698AppleEarth: React.FC = () => {
  const t = useT();
  const op = ss(0.08, 0.34, t) * (1 - ss(0.7, 0.94, t)), sp = TAU * t;
  const body = 'M0 -236C-70 -330 -250 -322 -316 -190C-372 -60 -310 130 -214 246C-150 318 -70 330 0 292C70 330 150 318 214 246C310 130 372 -60 316 -190C250 -322 70 -330 0 -236Z';
  const pt = (a: number, b: number) => [Math.cos(b) * Math.sin(a) * RR * 1.02, Math.sin(b) * RR * 0.96 - 4, Math.cos(b) * Math.cos(a)];
  const Land = ({c}: {c: string[]}) => <g>{LAND.map((l, i) => { const P = R(20, (k) => { const e = (k / 20) * TAU, q = l.s * (1 + 0.3 * Math.sin(3 * e + l.n) + 0.16 * Math.sin(5 * e + l.n * 2)); return pt(l.a + sp + Math.cos(e) * q, l.b + Math.sin(e) * q * 0.9); }); const z = P.reduce((s, p) => s + p[2], 0) / 20; if (z < -0.05) return null; return <path key={i} d={pa(P.map((p) => { if (p[2] >= 0) return p; const m = Math.hypot(p[0], p[1]) || 1; return [(p[0] / m) * RR * 1.02, (p[1] / m) * RR * 0.96]; }))} fill={c[i % c.length]} stroke="#fff3d6" strokeWidth={5} strokeLinejoin="round" opacity={ss(-0.05, 0.15, z)} />; })}</g>;
  return (
    <Sv bg="#f6e7cf">
      <defs><G id="b" r c={['#fffaf0', '#f8ead2', '#e5cda6']} u="0.4 0.42 0.9" /><G id="oc" r c={['#7fd3ea', '#2f8fc4 1 .55', '#124f86']} u="0.35 0.3 0.85" /><G id="sh" r c={['#7a5a34 .45', '#7a5a34 0']} /><G id="dk" r c={['#0a2440 0 .6', '#0a2440 .5']} u="0.42 0.38 0.68" /><clipPath id="ap"><path d={body} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={CX} cy={CY - 20} r={470} fill="#f0533c" opacity={0.14} /><ellipse cx={CX} cy={950} rx={460} ry={46} fill="url(#sh)" />
      <g transform={`translate(${CX} ${CY + 7 * wave(t, 1)})`}>
        {/* tangkai + daun */}
        <path d="M0 -232C-6 -290 10 -340 44 -376" stroke="#5a3820" strokeWidth={21} fill="none" strokeLinecap="round" /><g transform={`rotate(${4 * wave(t, 1, 0.2)} 20 -310)`}><path d="M18 -312C60 -400 170 -410 232 -360C190 -280 90 -262 18 -312Z" fill="#5fae4a" /><path d="M22 -312Q120 -360 220 -360" stroke="#c9ec9a" strokeWidth={6} fill="none" /></g>
        {/* isi di dalam (kelihatan bila hirisan keluar) */}
        <g clipPath="url(#ap)"><rect x={-380} y={-340} width={760} height={700} fill="url(#oc)" /><Land c={['#e0483a', '#c9382c', '#f0654a']} /><rect x={-380} y={-340} width={760} height={700} fill="url(#dk)" /><path d="M-250 -170C-220 -240 -150 -262 -100 -250" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.6} />
          <g opacity={op}><path d="M0 -300L420 -300V20L0 20Z" fill="#fff6e0" /><path d="M0 -236V20H352" stroke="#e9d3a4" strokeWidth={9} fill="none" /><path d="M0 -40C50 -60 90 -30 60 20H0Z" fill="#f0dcae" /><ellipse cx={34} cy={-4} rx={11} ry={21} fill="#6b3a20" transform="rotate(30 34 -4)" /><path d="M20 -230C160 -250 300 -180 320 0" stroke="#f3e2b8" strokeWidth={6} fill="none" /></g></g>
        {/* hirisan suku */}
        <g transform={`translate(${170 * op} ${-96 * op}) rotate(${15 * op} 180 -110)`}><clipPath id="qt"><path d="M0 -360H420V18H0Z" /></clipPath><g clipPath="url(#qt)"><g clipPath="url(#ap)"><rect x={-380} y={-340} width={760} height={700} fill="url(#oc)" /><Land c={['#e0483a', '#c9382c', '#f0654a']} /><rect x={-380} y={-340} width={760} height={700} fill="url(#dk)" /></g></g><path d="M0 -236V18H346" stroke="#fff6e0" strokeWidth={10 * op} fill="none" strokeLinejoin="round" /></g>
      </g>
      {/* hirisan tanah subur */}
      {(() => { const q = ss(0.24, 0.48, t) * (1 - ss(0.66, 0.88, t)), x = mix(CX + 190, 1330, q), y = mix(CY - 90, 640, q) + 9 * wave(t, 2); return <g transform={`translate(${x} ${y}) rotate(${-20 + 20 * q}) scale(${q * 1.15})`}><path d="M-150 40A160 160 0 0 1 150 40L110 74H-110Z" fill="#6b4023" /><path d="M-150 40A160 160 0 0 1 150 40L132 46A146 146 0 0 0 -132 46Z" fill="#4f9f3f" />{R(13, (i) => { const a = Math.PI * (1.12 + (0.76 * i) / 12), X = Math.cos(a) * 154, Y = 76 + Math.sin(a) * 154; return <g key={i} transform={`translate(${X} ${Y}) rotate(${(a * 180) / Math.PI + 90 + 4 * wave(t, 2, i * 0.1)})`}><path d="M0 4V-34" stroke="#3f8a34" strokeWidth={6} /><path d="M0 -12Q-20 -16 -22 -38Q-4 -34 0 -12ZM0 -20Q18 -26 20 -46Q2 -42 0 -20Z" fill={i % 2 ? '#8fd05a' : '#5fae4a'} /></g>; })}{R(12, (i) => <circle key={i} cx={-90 + i * 17} cy={44 + (i % 3) * 9} r={5} fill={i % 2 ? '#8f5f3a' : '#3f2413'} />)}</g>; })()}
      {R(5, (i) => { const q = ss(0.3, 0.5, t) * (1 - ss(0.66, 0.82, t)); return <circle key={i} cx={1110 + i * 26} cy={560 + i * 11} r={5} fill="#c9382c" opacity={q * (0.5 + 0.5 * wave(t, 6, -i * 0.2))} />; })}
    </Sv>
  );
};
