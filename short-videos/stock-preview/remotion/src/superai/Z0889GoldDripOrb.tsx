// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1250, Y = 520, R = 250, DN = 11, DRP = rg(DN, (i) => [(i + 0.5) / DN * 2 - 1, 0.3 + 0.6 * hs(i, 5), 0.16 * hs(i, 9), 17 + 16 * hs(i, 3)]);
/** orb seramik disalut lelehan emas: emas meleleh turun dan menitis. */
export const Z0889GoldDripOrb: React.FC = () => {
  const t = useT();
  const edge = (() => { const Q = [], n = 110; for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, x = X + u * R, s = Math.sqrt(Math.max(0, 1 - u * u)); let y = Y - R * 0.1 * s + 10 * wave(t, 1, u * 0.3); for (const [c, l, p, w] of DRP) { const g = 0.72 + 0.28 * wave(t, 1, p + c), d = (x - X) / R - c, ww = w / R; y += l * R * 0.62 * g * s * Math.exp(-((d / ww) ** 4)); } Q.push([x, Math.min(y, Y + R * s * 0.97)]); } return Q; })();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f9ded6'], [1, '#eebfb4']]} /><RG id="o" u={[X - 90, Y - 110, 430]} s={[[0, '#fff3ee'], [0.5, '#f5cbbf'], [1, '#b9796c']]} /><RG id="gd" u={[X - 90, Y - 130, 460]} s={[[0, '#fffbe0'], [0.18, '#ffe08a'], [0.5, '#e0a02e'], [0.8, '#a8660f'], [1, '#ffd36b']]} /><LG id="pd" h s={[[0, '#fff1ec'], [0.6, '#f0c8bd'], [1, '#c98f82']]} /><clipPath id="c"><circle cx={X} cy={Y} r={R} /></clipPath><LG id="st" h s={[[0, '#a8660f'], [0.35, '#fff0b0'], [0.6, '#e0a02e'], [1, '#8d5208']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 880H1920V1080H0Z" fill="#e5ada0" /><circle cx={X} cy={Y - 20} r={430} fill="#fff" opacity={0.25} /><ellipse cx={X + 60} cy={990} rx={330} ry={26} fill="#a8665a" opacity={0.3} />
        <path d={`M${X - 210} 800H${X + 210}V985H${X - 210}Z`} fill="url(#pd)" /><ellipse cx={X} cy={985} rx={210} ry={26} fill="#dba397" /><ellipse cx={X} cy={800} rx={210} ry={30} fill="#fff1ec" /><ellipse cx={X} cy={796} rx={lp(120, 150, 0.5 + 0.5 * wave(t, 1))} ry={17} fill="url(#st)" /><ellipse cx={X - 30} cy={792} rx={60} ry={5} fill="#fffbe0" opacity={0.8} />
        {/* tiang tuang */}<path d={`M${X - 15 - 3 * wave(t, 3)} -10H${X + 15 + 3 * wave(t, 3)}Q${X + 11 + 3 * wave(t, 3, 0.3)} 140 ${X + 10} ${Y - R - 20}Q${X + 20} ${Y - R + 4} ${X + 70} ${Y - R + 18}H${X - 70}Q${X - 20} ${Y - R + 4} ${X - 10} ${Y - R - 20}Q${X - 11 - 3 * wave(t, 3, 0.3)} 140 ${X - 15 - 3 * wave(t, 3)} -10Z`} fill="url(#st)" />
        <circle cx={X} cy={Y} r={R} fill="url(#o)" /><g clipPath="url(#c)"><path d={`${pl(edge, 0)}L${X + R + 10} ${Y - R - 40}H${X - R - 10}Z`} fill="#8d4f2a" opacity={0.3} transform="translate(8 14)" /><path d={`${pl(edge, 0)}L${X + R + 10} ${Y - R - 40}H${X - R - 10}Z`} fill="url(#gd)" /><path d={pl(edge.map((p) => [p[0], p[1] - 9]), 0)} stroke="#fff3c0" strokeWidth={7} fill="none" opacity={0.75} /><path d={pl(edge.map((p) => [p[0], p[1] - 1]), 0)} stroke="#8d5208" strokeWidth={3} fill="none" opacity={0.6} />
          {rg(4, (i) => { const k = fr(t * 2 + i / 4); return <ellipse key={i} cx={X} cy={Y - R + 30 + 20 * k} rx={R * 0.95 * k} ry={60 * k} fill="none" stroke="#fffbe0" strokeWidth={6} opacity={0.5 * Math.sin(Math.PI * k)} />; })}</g>
        <ellipse cx={X - 112} cy={Y - 128} rx={60} ry={28} fill="#fff" opacity={0.85} transform={`rotate(-40 ${X - 112} ${Y - 128})`} /><path d={`M${X + 196} ${Y + 90}A216 216 0 0 1 ${X + 70} ${Y + 206}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.5} />
        {[0, 0.5].map((p, i) => { const k = fr(t * 2 + p), x = X + (i ? 46 : -38), y0 = Y + R - 8, g = cl(k / 0.55), f = cl((k - 0.55) / 0.3), y = y0 + 8 * g + (796 - y0 - 20) * f * f, z = 12 * g * (k > 0.85 ? cl((0.93 - k) / 0.08) : 1); return z > 0.3 && <path key={i} d={`M${x} ${y - z * (2.4 - f)}Q${x + z * 1.25} ${y} ${x} ${y + z}Q${x - z * 1.25} ${y} ${x} ${y - z * (2.4 - f)}Z`} fill="url(#st)" />; })}
      </svg>
    </AbsoluteFill>
  );
};
