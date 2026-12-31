import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Menara spiral low-poly: arakan pelita naik mengelilingi tanjakan sampai ke puncak dan hilang ke langit. */
const CX = 700, GY = 930, TURNS = 5, HT = 720, R0 = 400, R1 = 92, FL = 0.32;
const rad = (s: number) => R0 + (R1 - R0) * s;
const at = (s: number, q = 1) => { const a = s * TURNS * TAU + 0.6, r = rad(s) * q; return {a, x: CX + Math.cos(a) * r, y: GY - s * HT + Math.sin(a) * r * FL, f: Math.sin(a), l: Math.cos(a)}; };
const NS = 34 * TURNS;
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(' ')})`;
const LIT = [255, 190, 130], SHD = [70, 38, 92];
const r = mulberry32(19);
// jalur dinding antara satu pusingan dengan pusingan bawahnya
type F = {d: string; c: string; z: number; ramp?: boolean};
const FACES: F[] = [];
const TH = 1 / TURNS;
for (let i = 0; i < NS; i++) {
  const aa = at(i / NS), ab = at((i + 1) / NS);
  if (aa.f < 0 && ab.f >= 0) { const s = i / NS, u = Math.min(1, s + TH * 1.12), p = rad(s) * 0.87, q = rad(u) * 0.87, y0 = GY - s * HT, y1 = GY - u * HT; for (let k = 0; k < 14; k++) { const e = (k / 14) * Math.PI, g = ((k + 1) / 14) * Math.PI, X = (z: number, w: number) => `${CX - Math.cos(z) * w}`, lum = 0.62 + 0.42 * Math.cos((e + g) / 2); FACES.push({z: i, c: mix([58, 30, 82], [214, 140, 120], Math.max(0, Math.min(1, lum))), d: `M${X(e, p)} ${y0 + Math.sin(e) * p * FL}L${X(g, p)} ${y0 + Math.sin(g) * p * FL}L${X(g, q)} ${y1 - Math.sin(g) * q * FL * 0}L${X(e, q)} ${y1}Z`}); } }
  const s0 = i / NS, s1 = (i + 1) / NS, a = at(s0), b = at(s1), a1 = at(s0, 0.86), b1 = at(s1, 0.86);
  const lift = HT * TH, h0 = Math.min(lift, HT * (s0 + 0.0)), h1 = Math.min(lift, HT * s1);
  const lum = 0.5 - 0.5 * ((a.l + b.l) / 2) * 0.92 + (r() - 0.5) * 0.1 + s0 * 0.12;
  if (a.f + b.f > -0.12) FACES.push({z: i, c: mix(SHD, LIT, Math.max(0, Math.min(1, lum))), d: `M${a.x} ${a.y}L${b.x} ${b.y}L${b.x + (b.x - CX) * 0.16} ${b.y + h1 + 4}L${a.x + (a.x - CX) * 0.16} ${a.y + h0 + 4}Z`});
  FACES.push({z: i + 0.5, ramp: true, c: mix([120, 66, 110], [255, 214, 158], Math.max(0, Math.min(1, lum + 0.12))), d: `M${a.x} ${a.y}L${b.x} ${b.y}L${b1.x} ${b1.y}L${a1.x} ${a1.y}Z`});
}
const TRI = Array.from({length: 46}, (_, i) => { const x = i * 46 - 60, y = 800 + r() * 30; return {d: `M${x} 1080L${x + 60 + r() * 60} ${y}L${x + 200} 1080Z`, c: mix([60, 34, 80], [190, 110, 110], r() * 0.55)}; });
const PLAIN = Array.from({length: 9}, (_, j) => Array.from({length: 20}, (_, i) => { const y0 = 800 + j * j * 3.4 + j * 6, y1 = 800 + (j + 1) * (j + 1) * 3.4 + (j + 1) * 6, w = 100 + j * 12, x = (i - 10) * w + 960 + (j % 2) * w * 0.5; return {d: `M${x} ${y0}H${x + w}L${x + w * 1.1} ${y1}H${x - w * 0.1}Z`, c: mix([96, 54, 96], [232, 150, 118], 0.25 + r() * 0.35 + j * 0.03)}; })).flat();
const LAMPS = 24;

export const M108MalwiyaRamp: React.FC = () => {
  const t = useT();
  const lamps = Array.from({length: LAMPS + 5}, (_, i) => (i - 4 + t * 4) / LAMPS).filter((s) => s >= 0 && s <= 1);
  return (
    <AbsoluteFill style={{background: '#2a1f55'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f1a4d" /><stop offset="0.45" stopColor="#6a3f86" /><stop offset="0.74" stopColor="#f08a72" /><stop offset="1" stopColor="#ffc98a" /></linearGradient>
          <radialGradient id="lg"><stop offset="0" stopColor="#fff8da" /><stop offset="0.15" stopColor="#ffe08a" stopOpacity="0.9" /><stop offset="0.45" stopColor="#ff9d3c" stopOpacity="0.32" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a1444" stopOpacity="0.65" /><stop offset="1" stopColor="#2a1444" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {Array.from({length: 7}, (_, i) => { const x = [1180, 1480, 1700, 1330, 180, 60, 1580][i], y = [300, 200, 420, 520, 260, 470, 610][i], s = [1, 1.3, 0.9, 0.7, 0.8, 0.7, 0.6][i], m = wave(t, 1, i / 7) * 16; return <g key={i} transform={`translate(${x + m} ${y}) scale(${s})`} opacity={0.5}><path d="M-110 10L-60 -20L-6 -8L20 -34L74 -16L120 10Z" fill="#c76d8c" /><path d="M-60 -20L-6 -8L-30 10H-110ZM20 -34L74 -16L40 10H-6L-6 -8Z" fill="#ef9f8e" /></g>; })}
        {TRI.map((q, i) => <path key={i} d={q.d} fill={q.c} opacity={0.6} transform="translate(0 -60)" />)}
        <rect y={800} width={W} height={280} fill="#a5637a" />{PLAIN.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} />)}
        {/* tembok masjid lama + pokok kurma jauh */}
        <g fill="#7d4a78"><path d="M1090 806V770H1920V806Z" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${1100 + i * 96} 806V760h34v46Z`} fill="#96597f" />)}</g>
        {[1240, 1520, 1790].map((x, i) => <g key={x} transform={`translate(${x} ${820 + i * 12}) scale(${0.7 + i * 0.12})`}><path d="M-5 0L-2 -110H4L6 0Z" fill="#54305f" />{[-160, -130, -95, -60, -25, 5, 175].map((a) => <path key={a} d="M0 0L36 -9L70 10L34 4Z" fill={a < -90 ? '#8a5a7a' : '#4b2f63'} transform={`translate(1 -110) rotate(${a + wave(t, 2, a / 90) * 3})`} />)}</g>)}
        <path d={`M${CX + 60} ${GY + 110}L${CX + 440} ${GY - 20}L1920 ${GY - 40}V${GY + 34}Z`} fill="url(#sh)" />
        <path d={`M${CX - 520} ${GY - 10}L${CX + 520} ${GY - 10}L${CX + 560} ${GY + 128}L${CX - 560} ${GY + 128}Z`} fill="#c98a86" /><path d={`M${CX - 560} ${GY + 128}H${CX + 560}V${H}H${CX - 560}Z`} fill="#6b3d6c" /><path d={`M${CX - 560} ${GY + 128}H${CX}V${H}H${CX - 560}Z`} fill="#d99a86" opacity={0.6} />
        {FACES.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1.2} />)}
        {/* bilik puncak */}
        {(() => { const p = {x: CX, y: GY - HT}; return <g><path d={`M${p.x - 74} ${p.y + 6}L${p.x - 66} ${p.y - 92}L${p.x - 18} ${p.y - 100}L${p.x - 18} ${p.y + 22}Z`} fill="#ffc48c" /><path d={`M${p.x - 18} ${p.y + 22}V${p.y - 100}L${p.x + 34} ${p.y - 98}L${p.x + 38} ${p.y + 20}Z`} fill="#c97f86" /><path d={`M${p.x + 38} ${p.y + 20}L${p.x + 34} ${p.y - 98}L${p.x + 66} ${p.y - 92}L${p.x + 74} ${p.y + 6}Z`} fill="#6c3d74" /><path d={`M${p.x - 66} ${p.y - 92}L${p.x - 18} ${p.y - 100}L${p.x + 34} ${p.y - 98}L${p.x + 66} ${p.y - 92}L${p.x + 30} ${p.y - 112}H${p.x - 34}Z`} fill="#ffdcae" />{[[-52, 0], [4, 0]].map(([x], i) => <path key={i} d={`M${p.x + x - 11} ${p.y + 10}V${p.y - 46}L${p.x + x} ${p.y - 62}L${p.x + x + 11} ${p.y - 46}V${p.y + 12}Z`} fill="#ffd77c" opacity={0.75 + 0.25 * wave(t, 2, i / 2)} />)}</g>; })()}
        {/* pelita naik */}
        {lamps.map((s, i) => {
          const p = at(s, 0.93), vis = p.f > -0.25 ? Math.min(1, (p.f + 0.25) / 0.3) : 0, e = Math.min(1, s / 0.03) * Math.min(1, (1 - s) / 0.03), o = vis * e;
          if (o <= 0.01) return null;
          const k = 1 - s * 0.38, b = 2 + 2 * wave(t, 12, s * 9);
          return <g key={i} opacity={o} transform={`translate(${p.x} ${p.y - 24 * k - b}) scale(${k})`}><ellipse cy={26 + b} rx={34} ry={9} fill="#ffb858" opacity={0.55} /><circle r={76} fill="url(#lg)" /><path d="M-9 -14H9L13 10L0 20L-13 10Z" fill="#ffefb8" /><path d="M0 -14H9L13 10L0 20Z" fill="#ffb84c" /><path d="M-10 -14L0 -26L10 -14Z" fill="#6b3a2a" /></g>;
        })}
        {/* percik cahaya dari puncak */}
        {Array.from({length: 14}, (_, i) => { const p = (t * 2 + i / 14) % 1; return <circle key={i} cx={CX + Math.sin(i * 2.4) * 30 + Math.sin(p * 5 + i) * 34 * p} cy={GY - HT - 100 - p * 150} r={4.5 * Math.sin(p * Math.PI)} fill="#ffe7a3" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
