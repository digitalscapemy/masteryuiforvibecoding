import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Telur puyuh berbintik dalam sarang, cat air dari atas: telur bergolek perlahan, bulu halus melayang turun, sapuan warna meresap. */
const r = mulberry32(58), NX = 1290, NY = 560;
const TW = Array.from({length: 420}, (_, i) => { const R = 236 + r() * 200, a = r() * TAU, l = 0.25 + r() * 0.7; return {R, a, l, sq: 0.94 + r() * 0.1, w: 3 + r() * 9, c: ['#a9834f', '#7d5c37', '#c9a66b', '#8c7a4a', '#5e4630', '#d9bf8a'][i % 6], o: 0.28 + r() * 0.4, wob: r() * 26 - 13}; });
const STRAY = Array.from({length: 46}, () => { const a = r() * TAU, R = 380 + r() * 70; return {a, R, l: 60 + r() * 120, t: a + 1.1 + r() * 0.8, w: 3 + r() * 5, c: r() > 0.5 ? '#8c6a3d' : '#b08e58'}; });
const EGG = 'M0 -96C46 -96 78 -30 78 18C78 66 42 96 0 96C-42 96 -78 66 -78 18C-78 -30 -46 -96 0 -96Z';
const EGGS = [[-96, -82, -24, '#efe3cb'], [70, -112, 30, '#e3d9c0'], [138, 40, 78, '#f2e8d6'], [-10, 24, 8, '#ece0c4'], [-146, 62, -66, '#dfd3b4'], [34, 150, 160, '#eee2cc']].map(([x, y, a, c], k) => ({x: x as number, y: y as number, a: a as number, c: c as string, ph: k / 6,
  sp: Array.from({length: 58}, () => { const b = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(b) * q * 84, y: Math.sin(b) * q * 96, s: 2 + r() * r() * 17, e: 0.5 + r() * 0.5, a: r() * 180, c: r() > 0.35 ? '#4a3527' : '#8b6a4d', o: 0.45 + r() * 0.5}; })}));
const WASH = Array.from({length: 16}, (_, i) => ({x: 90 + r() * 1700, y: r() * H, s: 130 + r() * 260, c: ['#d9cfa3', '#b9c08a', '#e6c9a0', '#cbd3b0'][i % 4], ph: r(), p: Array.from({length: 11}, () => 0.72 + r() * 0.5)}));
const SPLAT = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * r() * 13, c: r() > 0.5 ? '#a98d56' : '#8a9a5e'}));
const GRAS = Array.from({length: 60}, () => { const a = r() * TAU, R = 420 + r() * 110; return {x: NX + Math.cos(a) * R, y: NY + Math.sin(a) * R, a: (a * 360) / TAU + 90 + r() * 50 - 25, l: 90 + r() * 150, c: ['#7f9455', '#a1ad64', '#657a45'][Math.floor(r() * 3)], ph: r()}; });
const blob = (q: number[], s: number) => { const n = q.length, P = q.map((k, i) => [Math.cos((i / n) * TAU) * s * k, Math.sin((i / n) * TAU) * s * k]); let d = ''; P.forEach((p, i) => { const e = P[(i + 1) % n], m = [(p[0] + e[0]) / 2, (p[1] + e[1]) / 2]; d += i ? `Q${p} ${m}` : `M${m}`; }); const m0 = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2]; return d + `Q${P[0]} ${m0}Z`; };

const Feather: React.FC<{c: string}> = ({c}) => (
  <g><path d="M0 -92C30 -60 34 10 6 70C-26 30 -34 -40 0 -92Z" fill={c} opacity={0.55} /><path d="M0 -92C30 -60 34 10 6 70C-26 30 -34 -40 0 -92Z" fill="none" stroke="#6b4e36" strokeWidth={2.4} opacity={0.6} />
    {[-60, -34, -8, 18, 40].map((y, i) => <path key={y} d={`M${2} ${y + 14}Q18 ${y} ${26 - i * 2} ${y - 8}M0 ${y + 14}Q-14 ${y + 2} ${-24 + i * 2} ${y - 6}`} stroke="#5b3f2b" strokeWidth={8 - i} fill="none" opacity={0.4} />)}<path d="M0 -88Q6 0 8 104" stroke="#6b4e36" strokeWidth={3} fill="none" /></g>
);

export const F058QuailNest: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbf6e9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.035 0.04" numOctaves={3} seed={8} /><feColorMatrix values="0 0 0 0 0.45 0 0 0 0 0.38 0 0 0 0 0.26 0 0 0 0.9 -0.42" /></filter>
          <radialGradient id="cup"><stop offset="0" stopColor="#4a3622" stopOpacity="0.85" /><stop offset="0.62" stopColor="#6b4d2e" stopOpacity="0.75" /><stop offset="1" stopColor="#8d6b40" stopOpacity="0.1" /></radialGradient>
          <radialGradient id="esh" cx="0.36" cy="0.26" r="0.85"><stop offset="0" stopColor="#fffdf4" stopOpacity="0.85" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="0.8" stopColor="#8b7a5a" stopOpacity="0.25" /><stop offset="1" stopColor="#4f3f2c" stopOpacity="0.6" /></radialGradient>
          <radialGradient id="wa"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.75" stopColor="#fff" stopOpacity="0.8" /><stop offset="0.96" stopColor="#fff" /><stop offset="1" stopColor="#fff" /></radialGradient>
          <clipPath id="ec"><path d={EGG} /></clipPath>
        </defs>
        {WASH.map((w, i) => { const s = w.s * (1 + wave(t, 1, w.ph) * 0.1), d = blob(w.p, s); return <g key={i} transform={`translate(${w.x} ${w.y}) rotate(${wave(t, 1, w.ph + 0.3) * 7})`} style={{mixBlendMode: 'multiply'}}><path d={d} fill={w.c} opacity={0.24} /><path d={blob(w.p, s * 0.74)} fill={w.c} opacity={0.16} /><path d={d} fill="none" stroke={w.c} strokeWidth={5} opacity={0.4} /></g>; })}
        {SPLAT.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={0.3} />)}
        {GRAS.map((g, i) => <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.a + wave(t, 2, g.ph) * 5})`}><path d={`M-7 0Q-4 ${-g.l * 0.6} 14 ${-g.l}Q10 ${-g.l * 0.4} 8 0Z`} fill={g.c} opacity={0.5} /><path d={`M-7 0Q-4 ${-g.l * 0.6} 14 ${-g.l}`} stroke={g.c} strokeWidth={2} fill="none" opacity={0.8} /></g>)}
        <g transform={`translate(${NX} ${NY})`}>
          <ellipse cx={14} cy={24} rx={462} ry={440} fill="#8d7446" opacity={0.2} />
          {STRAY.map((s, i) => { const x = Math.cos(s.a) * s.R, y = Math.sin(s.a) * s.R; return <path key={i} transform={`translate(${x} ${y}) rotate(${(s.t * 360) / TAU + wave(t, 1, i * 0.13) * 3})`} d={`M${-s.l} 0Q0 -12 ${s.l} 4`} stroke={s.c} strokeWidth={s.w} fill="none" opacity={0.55} strokeLinecap="round" />; })}
          <circle r={300} fill="url(#cup)" />
          {TW.map((s, i) => { const a = s.a + wave(t, 1, i * 0.077) * 0.012, p = (q: number, o = 0) => `${(Math.cos(a + q) * (s.R + o)).toFixed(1)} ${(Math.sin(a + q) * (s.R + o) * s.sq).toFixed(1)}`; return <path key={i} d={`M${p(0)}Q${p(s.l / 2, s.R * 0.06 + s.wob)} ${p(s.l)}`} stroke={s.c} strokeWidth={s.w} opacity={s.o} fill="none" strokeLinecap="round" />; })}
          {EGGS.map((e, i) => { const rl = wave(t, 1, e.ph), rot = e.a + rl * 13; return (
            <g key={i} transform={`translate(${e.x + rl * 9} ${e.y + wave(t, 1, e.ph + 0.25) * 6}) rotate(${rot})`}>
              <g transform={`rotate(${-rot}) translate(12 18) rotate(${rot})`}><path d={EGG} fill="#2e2013" opacity={0.42} /></g>
              <path d={EGG} fill={e.c} />
              <g clipPath="url(#ec)">{e.sp.map((s, k) => { const x = ((s.x + rl * 26 + 84 * 3) % 168) - 84; return <ellipse key={k} cx={x} cy={s.y} rx={s.s} ry={s.s * s.e} transform={`rotate(${s.a} ${x} ${s.y})`} fill={s.c} opacity={s.o * Math.min(1, (84 - Math.abs(x)) / 14)} />; })}
                <g transform={`rotate(${-rot})`}><circle r={104} fill="url(#esh)" /></g></g>
              <path d={EGG} fill="none" stroke="#5f4a32" strokeWidth={3.5} opacity={0.6} />
            </g>); })}
          {TW.slice(0, 70).map((s, i) => { const R = 212 + (i % 9) * 9, p = (q: number, o = 0) => `${Math.cos(s.a + q) * (R + o)} ${Math.sin(s.a + q) * (R + o)}`; return <path key={i} d={`M${p(0)}Q${p(s.l / 2, 14)} ${p(s.l)}`} stroke={s.c} strokeWidth={s.w * 0.8} opacity={0.7} fill="none" strokeLinecap="round" />; })}
        </g>
        {/* bulu jatuh: 1 pusingan setiap satu */}
        {[[350, 0, 1, '#c9b08a'], [640, 0.37, 0.8, '#a98a68'], [900, 0.7, 0.9, '#d8c7a4'], [1560, 0.2, 0.72, '#b79a74']].map(([x, ph, s, c], i) => { const p = (t + (ph as number)) % 1, sw = wave(t, 3, ph as number); return <g key={i} opacity={Math.min(1, Math.sin(p * Math.PI) * 4)}><g transform={`translate(${(x as number) + sw * 90 + 26} ${-140 + p * 1360 + Math.abs(sw) * -26 + 40}) rotate(${50 + sw * 44}) scale(${s})`} opacity={0.14}><path d="M0 -92C30 -60 34 10 6 70C-26 30 -34 -40 0 -92Z" fill="#4a3622" /></g><g transform={`translate(${(x as number) + sw * 90} ${-140 + p * 1360 - Math.abs(sw) * 26}) rotate(${50 + sw * 44}) scale(${s})`}><Feather c={c as string} /></g></g>; })}
        <rect width={W} height={H} filter="url(#pp)" opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
