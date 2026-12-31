import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah terdampar di dasar laut: rumpai beralun, ikan melintas tingkap, buih naik dari cerobong, sinar menyerong. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const FS = many(5, 22, (r) => ({y: 330 + r() * 480, p: r(), s: 0.5 + r() * 0.9, d: r() > 0.4 ? 1 : -1, c: ['#ff9a4a', '#ffd06a', '#f0665a', '#9fe6e0'][Math.floor(r() * 4)], k: 1}));
const WD = many(8, 34, (r) => ({x: r() * W, h: 140 + r() * 330, w: 16 + r() * 16, p: r(), c: ['#0f6a62', '#1a8a70', '#0c5258', '#2f9f78'][Math.floor(r() * 4)], f: r()}));
const BB = many(3, 26, (r) => ({p: r(), k: 1 + Math.floor(r() * 2), s: 5 + r() * 17, x: r() * 30 - 15, q: r()}));
const Fish: React.FC<{t: number; p: number; c: string}> = ({t, p, c}) => { const w = Math.sin(TAU * (t * 8 + p)) * 11; return <g><path d={`M-34 0L-66 ${-22 + w}L-58 ${w * 0.6}L-66 ${22 + w}Z`} fill={c} /><path d="M46 0C30 -30 -14 -30 -40 0C-14 30 30 30 46 0Z" fill={c} /><path d="M-20 6C0 26 30 20 46 0C24 10 0 10 -20 6Z" fill="#fff" opacity={0.3} /><path d="M4 -22L-14 -38L-16 -18Z" fill={c} /><circle cx={26} cy={-5} r={5} fill="#0a2a33" /></g>; };
const Weed: React.FC<{w: typeof WD[number]; t: number}> = ({w, t}) => { const n = 8, L: string[] = [], R2: string[] = []; for (let i = 0; i <= n; i++) { const k = i / n, sx = Math.sin(TAU * (t * 1 + w.p) - k * 3) * 46 * k * (w.h / 300), y = 1030 - w.h * k, hw = w.w * (1 - k) * (1 + 0.35 * Math.sin(k * 20)); L.push(`${(w.x + sx - hw).toFixed(1)} ${y.toFixed(1)}`); R2.unshift(`${(w.x + sx + hw).toFixed(1)} ${y.toFixed(1)}`); } return <path d={`M${L.join('L')}L${R2.join('L')}Z`} fill={w.c} />; };

export const W252SeabedHouse: React.FC = () => {
  const t = useT();
  const glw = 0.7 + 0.3 * wave(t, 3) * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#0a4a5e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('se', 1, '#4fc3c9', '#17809a .3', '#0b4a66 .68', '#062a40')}{L('ry', 1, '#dffff6 0 .3', '#dffff6 1 0')}{L('sn', 1, '#d9b98a', '#8a7a68')}{L('wl', 0, '#e8976a', '#b8603f')}{L('rf', 1, '#3f6f7f', '#1f4456')}{G('gl', '#ffe08a 0 .75', '#ffe08a 1 0')}{G('dp', '#04202f 0 .55', '#04202f 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#se)" />
        {seq(8).map((i) => <path key={i} d={`M${200 + i * 210} -20L${-60 + i * 230 + wave(t, 1, i * 0.21) * 70} 1000h${110 + (i % 3) * 40}L${270 + i * 210} -20Z`} fill="url(#ry)" opacity={0.55 + 0.35 * wave(t, 1, i * 0.37)} />)}
        {seq(16).map((i) => <path key={i} d={`M${i * 130 - 60 + wave(t, 1, i * 0.13) * 30} ${20 + (i % 3) * 14}q34 -16 68 0t68 0`} stroke="#e6fff8" strokeWidth={5} fill="none" opacity={0.4} strokeLinecap="round" />)}
        <path d="M0 860L160 700L300 770L470 620L640 780L860 720L1100 800L1360 650L1560 760L1740 680L1920 800V1080H0Z" fill="#0b4a62" opacity={0.75} />
        {FS.filter((_, i) => i % 2).map((f, i) => { const u = fr(f.p + t), x = f.d > 0 ? -100 + u * 2120 : 2020 - u * 2120; return <g key={i} transform={`translate(${x} ${f.y - 90 + Math.sin(u * TAU * 2) * 24}) scale(${f.d * f.s * 0.6} ${f.s * 0.6})`} opacity={0.6}><Fish t={t} p={f.p} c={f.c} /></g>; })}
        {WD.slice(0, 14).map((w, i) => <g key={i} opacity={0.6} transform="translate(0 -70)"><Weed w={w} t={t} /></g>)}
        <path d="M0 930Q300 870 640 900T1240 890T1920 920V1080H0Z" fill="url(#sn)" />{seq(14).map((i) => <path key={i} d={`M${i * 150 - 30} ${960 + (i * 31) % 90}q50 -12 110 0`} stroke="#6b5a48" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />)}
        <ellipse cx={660} cy={926} rx={420} ry={40} fill="url(#dp)" />
        <g transform="translate(660 930) rotate(-7)">
          <rect x={150} y={-560} width={74} height={170} fill="#a5563a" /><rect x={138} y={-576} width={98} height={26} fill="#7f3f2c" /><rect x={-270} y={-330} width={540} height={350} fill="url(#wl)" />{seq(9).map((i) => <path key={i} d={`M-270 ${-296 + i * 36}H270`} stroke="#8a4630" strokeWidth={4} opacity={0.4} />)}
          <path d="M-330 -318L-20 -540L330 -318Z" fill="url(#rf)" /><path d="M-330 -318L-20 -540L330 -318L306 -300L-20 -506L-306 -300Z" fill="#6fa3ad" />{seq(5).map((i) => <path key={i} d={`M${-240 + i * 52} ${-344 - i * 26}H${220 - i * 48}`} stroke="#16323f" strokeWidth={5} opacity={0.6} strokeDasharray="34 8" />)}
          {[[-200, -250], [90, -250]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={120} height={120} fill="#0a3344" /><circle cx={x + 60} cy={y + 60} r={120} fill="url(#gl)" opacity={i ? 0 : glw * 0.7} /><rect x={x} y={y} width={120} height={120} fill="#ffd98a" opacity={i ? 0.08 : 0.75 * glw} />{i === 1 && (() => { const u = fr(t * 2); return <g clipPath="url(#wn)"><g transform={`translate(${90 - 60 + u * 240} ${-188 + wave(t, 3) * 8}) scale(.75)`}><Fish t={t} p={0} c="#ffd06a" /></g></g>; })()}<path d={`M${x + 60} ${y}v120M${x} ${y + 60}h120`} stroke="#f3e3c8" strokeWidth={9} /><rect x={x} y={y} width={120} height={120} fill="none" stroke="#f3e3c8" strokeWidth={13} /></g>)}
          <clipPath id="wn"><rect x={90} y={-250} width={120} height={120} /></clipPath>
          <path d="M-42 20V-190H46V20Z" fill="#1f4456" stroke="#f3e3c8" strokeWidth={11} /><circle cx={28} cy={-84} r={7} fill="#ffd98a" /><path d="M-270 -40q40 -30 60 10t70 10v40h-130zM270 -60q-50 -20 -60 30t-50 20v30h110z" fill="#1a8a70" opacity={0.85} />
          {[[-250, -20], [236, -100], [-140, -326], [250, 0]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{seq(5).map((q) => <path key={q} d="M0 0L-7 -18Q0 -24 7 -18Z" transform={`rotate(${q * 72})`} fill="#f0665a" />)}</g>)}
        </g>
        {BB.map((b, i) => { const u = fr(b.p + t * b.k); return <g key={i} transform={`translate(${790 + b.x + Math.sin(u * TAU * 2 + b.q * 6) * 26 + u * 50} ${340 - u * 420})`} opacity={Math.min(1, (1 - u) * 5)}><circle r={b.s * ss(0, 0.12, u)} fill="#dffff6" opacity={0.28} stroke="#fff" strokeWidth={2.5} /><circle cx={-b.s * 0.3} cy={-b.s * 0.3} r={b.s * 0.22 * ss(0, 0.12, u)} fill="#fff" /></g>; })}
        {WD.slice(14).map((w, i) => <Weed key={i} w={{...w, x: w.x < 1050 && w.x > 300 ? w.x * 0.28 : w.x}} t={t} />)}
        {FS.filter((_, i) => i % 2 === 0).map((f, i) => { const u = fr(f.p + t), x = f.d > 0 ? -100 + u * 2120 : 2020 - u * 2120; return <g key={i} transform={`translate(${x} ${f.y + 60 + Math.sin(u * TAU * 2 + 1) * 30}) scale(${f.d * f.s} ${f.s})`}><Fish t={t} p={f.p} c={f.c} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
