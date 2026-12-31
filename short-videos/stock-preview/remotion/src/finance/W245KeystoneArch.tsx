import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek gerbang batu: batu kunci tergelincir turun lalu naik mengunci, jubin berkilat bergelombang. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const T = 24, CX = 960, SP = 700, R0 = 330, R1 = 500;
type C = {x: number; y: number; c: string; k: number; s: number; r: number};
const pick = (a: string[], v: number) => a[Math.floor(v * a.length) % a.length];
const TS: C[] = (() => { const r = mulberry32(6), o: C[] = []; for (let j = -1; j < 46; j++) for (let i = -1; i < 81; i++) { const x = i * T + T / 2 + (r() - 0.5) * 4, y = j * T + T / 2 + (r() - 0.5) * 4, dx = x - CX, dy = y - SP, d = Math.hypot(dx, dy), a = Math.atan2(-dy, dx), v = r(); let c = '', k = 0;
  if (y < SP && d >= R0 && d < R1) { const s = Math.floor(a / Math.PI * 11); if (s === 5) { c = pick(['#e8b04a', '#f5cd72', '#d99a30'], v); k = 9; } else { c = s % 2 ? pick(['#f3ead6', '#e6d9bd', '#fff8e8'], v) : pick(['#d9b98a', '#c9a470', '#e3c89c'], v); k = 1; } if (d > R1 - T * 0.9 || d < R0 + T * 0.8) c = k === 9 ? '#b87a1e' : '#a9824a'; }
  else if (y >= SP && y < 940 && Math.abs(dx) >= R0 && Math.abs(dx) < R1) { const q = Math.floor((y - SP) / 60) % 2; c = q ? pick(['#f3ead6', '#e6d9bd', '#fff8e8'], v) : pick(['#d9b98a', '#c9a470', '#e3c89c'], v); if (Math.abs(Math.abs(dx) - R0) < T || Math.abs(Math.abs(dx) - R1) < T) c = '#a9824a'; k = 1; }
  else if (y >= 940) c = (Math.floor(x / 72) + Math.floor(y / 48)) % 2 ? pick(['#1f4f7f', '#265c92'], v) : pick(['#123a60', '#174873'], v);
  else if (d < R0 || (y >= SP && Math.abs(dx) < R0)) { const m = (y - 380) / 560; c = m < 0.42 ? pick(['#9fd6e6', '#b9e3ec', '#86c6dc'], v) : m < 0.62 ? pick(['#f5d9a0', '#f0c987', '#ffe6b8'], v) : pick(['#3f8f9a', '#4fa3aa', '#337f8c'], v); k = 2; const sun = Math.hypot(dx - 70, y - 640); if (y < 730 && sun < 74) c = pick(['#ffdc6a', '#ffcf4a'], v); }
  else { const w = Math.sin(x / 90) * 20 + y; c = Math.floor(w / 48) % 2 ? pick(['#2a6aa8', '#3278ba', '#245e98'], v) : pick(['#1d5288', '#235d98', '#184878'], v); }
  o.push({x, y, c, k, s: T - 3 - r() * 2, r: (r() - 0.5) * 10}); } return o; })();
const BASEP: Record<string, string> = {}, sqr = (c: C) => { const h = c.s / 2, a = c.r / 57.3, p = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => [c.x + x * Math.cos(a) - y * Math.sin(a), c.y + x * Math.sin(a) + y * Math.cos(a)]); return pth(p); };
TS.forEach((c) => { if (c.k !== 9) BASEP[c.c] = (BASEP[c.c] ?? '') + sqr(c); });
const KEY = TS.filter((c) => c.k === 9), SKY = ['#9fd6e6', '#b9e3ec', '#86c6dc'];
const SPK = TS.filter((_, i) => i % 9 === 0);
const STAT = <g>{Object.entries(BASEP).map(([c, d]) => <path key={c} d={d} fill={c} />)}</g>;

export const W245KeystoneArch: React.FC = () => {
  const t = useT();
  const s = ss(0.08, 0.4, t) - ss(0.54, 0.66, t), dy = s * 210 + (t > 0.66 ? Math.exp(-(t - 0.66) / 0.03) * wave(t, 24) * 6 : 0), sp = s * 7 * (1 + 0.15 * wave(t, 8)), rot = wave(t, 3) * 5 * s;
  return (
    <AbsoluteFill style={{background: '#e9dfca'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('gl', '#ffd86a 0 .55', '#ffd86a 1 0')}{G('vg', '#0c2238 .5 0', '#0c2238 1 .5')}
        </defs>
        <rect width={W} height={H} fill="#cbbfa6" />{STAT}
        <path d={(() => { const a = Math.PI * 5 / 11, b = Math.PI * 6 / 11, p = (R: number, q: number) => [CX + Math.cos(q) * R, SP - Math.sin(q) * R]; return pth([p(R0 - 8, a - 0.01), p(R1 + 6, a - 0.01), p(R1 + 14, Math.PI / 2), p(R1 + 6, b + 0.01), p(R0 - 8, b + 0.01)]); })()} fill="#123a60" />
        <ellipse cx={CX} cy={SP - 410 + dy} rx={240} ry={240} fill="url(#gl)" opacity={0.35 + s * 0.5} />
        <g transform={`translate(0 ${dy}) rotate(${rot} ${CX} ${SP - 410})`}><path d={(() => { const a = Math.PI * 5 / 11, b = Math.PI * 6 / 11, p = (R: number, q: number) => [CX + Math.cos(q) * R, SP - Math.sin(q) * R]; return pth([p(R0, a - 0.01), p(R1, a - 0.01), p(R1 + 8, Math.PI / 2), p(R1, b + 0.01), p(R0, b + 0.01)]); })()} fill="#8a5c16" /><path d={KEY.map((c) => sqr(c)).join('')} fill="#5a3a0c" transform={`translate(${3 + s * 9} ${4 + s * 16})`} opacity={0.4} />{KEY.map((c, i) => <path key={i} d={sqr(c)} fill={mix(c.c, '#fff6d0', 0.35 * Math.max(0, wave(t, 2, c.x / 700 + c.y / 500)))} />)}</g>
        {SPK.map((c, i) => { const v = Math.exp(-(((fr((c.x + c.y * 0.6) / 2500 - t) - 0.5) / 0.05) ** 2)); return v > 0.04 ? <rect key={i} x={c.x - c.s / 2} y={c.y - c.s / 2} width={c.s} height={c.s} transform={`rotate(${c.r} ${c.x} ${c.y})`} fill="#fff" opacity={v * 0.5} /> : null; })}
        {(() => { const u = (t - 0.66) / 0.12; return u > 0 && u < 1 ? seq(14).map((i) => { const a = i / 14 * TAU; return <rect key={i} x={-9} y={-9} width={18} height={18} transform={`translate(${CX + Math.cos(a) * (90 + u * 190)} ${SP - 415 + Math.sin(a) * (90 + u * 190)}) rotate(${u * 200 + i * 30}) scale(${1 - u})`} fill={i % 2 ? '#ffdc6a' : '#fff8e8'} />; }) : null; })()}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
