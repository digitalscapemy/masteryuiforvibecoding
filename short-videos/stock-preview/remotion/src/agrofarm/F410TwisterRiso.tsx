import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua dakwat: puting beliung halftone berputar di prairie, serpihan jerami mengorbit. */
const PINK = '#ff4f79', BLUE = '#1f4fa8', PAPER = '#f4ead6';
const r = mulberry32(410);
const TOP = 210, BOT = 850;
const cx = (h: number, t: number) => 1230 + 90 * Math.sin(h * 3.1 + 0.4) * (1 - h * 0.4) + wave(t, 1, h * 0.45) * 46 * (1 - h) + wave(t, 2, h * 0.7) * 14;
const rad = (h: number) => 34 + 40 * h + 330 * h ** 2.6;
const debris = Array.from({length: 46}, () => ({a: r(), h: 0.02 + r() * 0.62, k: 1 + Math.floor(r() * 3), d: 1.15 + r() * 0.9, s: 8 + r() * 22, q: r(), c: r() > 0.45, sh: Math.floor(r() * 3)}));
const grain = Array.from({length: 900}, () => [r() * W, r() * H, 0.6 + r() * 1.8]);
const dust = Array.from({length: 30}, () => ({a: r() * TAU, d: r(), p: r(), s: 26 + r() * 50}));
const DOT = (x: number, y: number, s: number) => (s < 0.7 ? '' : `M${(x - s).toFixed(1)} ${y.toFixed(1)}a${s.toFixed(1)} ${s.toFixed(1)} 0 1 0 ${(2 * s).toFixed(1)} 0a${s.toFixed(1)} ${s.toFixed(1)} 0 1 0 ${(-2 * s).toFixed(1)} 0`);

export const F410TwisterRiso: React.FC = () => {
  const t = useT();
  const pk: string[] = [], bl: string[] = [];
  const G = 15;
  // halftone corong + awan, dua grid sudut berbeza
  for (const ink of [0, 1]) {
    const an = ink ? 0.26 : 1.31, c = Math.cos(an), s = Math.sin(an);
    for (let i = -110; i < 110; i++) for (let j = -110; j < 110; j++) {
      const x = 1100 + (i * c - j * s) * G, y = 520 + (i * s + j * c) * G; if (x < -10 || x > W + 10 || y < -10 || y > 900) continue;
      let v = 0; const h = (BOT - y) / (BOT - TOP);
      if (h >= 0 && h <= 1.06) { const R = rad(h), u = (x - cx(h, t)) / R; if (Math.abs(u) < 1) { const th = Math.asin(u), str = 0.5 + 0.5 * Math.sin(3 * th + h * 26 - TAU * t * 6 + 1.2 * Math.sin(h * 9)); v = ink ? (0.25 + 0.6 * Math.max(0, u + 0.35) + 0.35 * str * str) : 0.3 + 0.5 * (1 - str) * (1 - Math.max(0, u)); v *= Math.min(1, (1 - Math.abs(u)) * 9); } }
      const cl = y - (170 + 60 * Math.sin(x / 210 + 0.6) + 26 * Math.sin(x / 90) + 14 * wave(t, 1, x / 900) + Math.max(0, 110 - Math.abs(x - 1230) * 0.24));
      if (cl < 0) { const w = 0.5 + 0.3 * Math.sin(x / 120 + y / 60 - 0) * wave(t, 1, 0.1) + 0.25 * Math.sin(x / 70 - y / 44 + 1) ; v = Math.max(v, ink ? Math.min(1, 0.18 + -cl / 330 + 0.34 * w) : 0.25 + 0.4 * (1 - w)); }
      if (v <= 0 && !ink && y > 560) v = ((y - 560) / 340) * 0.42;
      const q = Math.sqrt(Math.max(0, Math.min(1, v))) * G * 0.66; const row = Math.floor(y / 60) * 40 + Math.floor((x + 20) / 60), L = ink ? bl : pk; L[row] = (L[row] ?? '') + DOT(x, y, q);
    }
  }
  const orb = (front: boolean) => debris.map((d, i) => {
    const a = TAU * (d.a + d.k * t), z = Math.sin(a); if (z > 0 !== front) return null;
    const y = BOT - d.h * (BOT - TOP) + z * (10 + 30 * d.h), x = cx(d.h, t) + Math.cos(a) * rad(d.h) * d.d * 1.1, s = d.s * (0.8 + 0.25 * z);
    return <g key={i} transform={`translate(${x} ${y}) rotate(${360 * (d.q + t * d.k * 2)})`} fill={d.c ? BLUE : PINK}>{d.sh === 0 ? <rect x={-s} y={-s * 0.18} width={s * 2} height={s * 0.36} /> : d.sh === 1 ? <path d={`M${-s} 0Q0 ${-s} ${s} 0Q0 ${s * 0.5} ${-s} 0Z`} /> : <path d={`M${-s * 0.7} ${-s * 0.5}L${s * 0.6} ${-s * 0.6}L${s * 0.8} ${s * 0.4}L${-s * 0.5} ${s * 0.6}Z`} />}</g>;
  });
  const m: React.CSSProperties = {opacity: 0.93};
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={PAPER} />
        <g style={m}>{orb(false)}</g>
        <g fill={PINK} transform="translate(4 -3)">{pk.map((d, i) => <path key={i} d={d} />)}</g><g fill={BLUE} fillOpacity={0.9}>{bl.map((d, i) => <path key={i} d={d} />)}</g>
        <g style={m} fill={PINK} transform="translate(5 -4)"><path d="M0 866C300 846 700 872 1000 858C1300 846 1600 866 1920 850V1080H0Z" /><path d="M250 852V772L330 716L410 772V852Z" /><path d="M1700 850v-60h70v60z" /></g>
        <g style={m} fill={BLUE}>
          <path d="M232 778L330 706L428 778L418 790L330 726L242 790Z" /><path d="M300 852V796H360V852H350L330 826L310 852Z" /><rect x={436} y={736} width={46} height={118} /><path d="M430 740Q459 700 488 740Z" />
          <path d="M1690 794L1735 756L1780 794Z" />
          {Array.from({length: 26}, (_, i) => <path key={i} d={`M${-30 + i * 78} ${962 - (i % 2) * 6}l5 -66l8 -6l7 8l3 64z`} />)}<path d="M0 916Q960 902 1920 914V922Q960 911 0 925ZM0 940Q960 928 1920 938V946Q960 937 0 949Z" />
          {Array.from({length: 150}, (_, i) => { const x = (i * 1920) / 149 + 6 * Math.sin(i * 5.1), h = 50 + 46 * Math.abs(Math.sin(i * 2.7)), s = 26 + 16 * wave(t, 4, -x / 900); return <path key={i} d={`M${x - 7} 1085Q${x} ${1070 - h * 0.6} ${x + s} ${1070 - h}Q${x + 9} ${1070 - h * 0.4} ${x + 8} 1085Z`} />; })}
        </g>
        <g style={m}>{dust.map((d, i) => { const p = (d.p + t * 2) % 1, x = cx(0, t) + Math.cos(d.a) * (40 + p * 300), y = BOT + 6 + Math.sin(d.a) * 26 - p * 60 * d.d; return <circle key={i} cx={x} cy={y} r={d.s * Math.sin(Math.PI * p)} fill={i % 2 ? PINK : BLUE} opacity={0.55} />; })}</g>
        <g style={m}>{orb(true)}</g>
        <g fill={PAPER} fillOpacity={0.75}>{grain.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
