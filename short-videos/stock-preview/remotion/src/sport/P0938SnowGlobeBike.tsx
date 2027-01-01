import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {arr, bike3, cam, Ctx, Cv, draw3, G, mod, poly, rnd, S} from './kit1720';

/** Glob salji atas meja kayu: basikal kecil berputar di atas bukit salji, salji berpusar dalam kaca. */
const CX = 1240, CY = 430, R = 335;
const inside = (c: Ctx, t: number) => {
  c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.clip();
  const g = c.createLinearGradient(0, CY - R, 0, CY + R); g.addColorStop(0, '#3f74b8'); g.addColorStop(0.55, '#a8cdec'); g.addColorStop(1, '#eef7ff'); c.fillStyle = g; c.fillRect(CX - R, CY - R, 2 * R, 2 * R);
  const cm = cam([0, 0, 70], -Math.PI / 2, 0.15, 900, 930, CX, CY + 88), th = t * TAU, O: {y: number; d: () => void}[] = [];
  rnd(5, 420, (r, i) => { if (i < 90) { const a = i / 90 * TAU, x = CX + Math.cos(a) * R, h = 30 + r() * 46; c.fillStyle = i % 2 ? '#8db4d6' : '#7ba6cc'; poly(c, [[x - 20, CY + 120], [x, CY + 120 - h], [x + 20, CY + 120]], i % 2 ? '#9cc0df' : '#86afd3'); } });
  c.fillStyle = '#f6fbff'; c.beginPath(); c.ellipse(CX, CY + 210, 350, 138, 0, 0, TAU); c.fill(); c.fillStyle = '#d9e9f7'; c.beginPath(); c.ellipse(CX, CY + 150, 205, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(CX, CY + 145, 200, 30, 0, 0, TAU); c.fill();
  const tree = (a: number, d: number, s: number) => { const x = d * Math.cos(a + th), y = d * Math.sin(a + th); O.push({y, d: () => { const b = cm([x, y, 0]), k = b[2] * s; c.fillStyle = '#6b4a38'; c.fillRect(b[0] - 7 * k, b[1] - 30 * k, 14 * k, 34 * k); for (let j = 0; j < 4; j++) { const w = (66 - j * 14) * k, yy = b[1] - (24 + j * 38) * k; poly(c, [[b[0] - w, yy], [b[0], yy - 74 * k], [b[0] + w, yy]], '#1f5f5a'); poly(c, [[b[0] + w * 0.1, yy - 66 * k], [b[0], yy - 74 * k], [b[0] - w, yy], [b[0] - w * 0.5, yy - 9 * k]], '#f4fbff'); } }}); };
  arr(6, (i) => tree((i / 6) * TAU + 0.3, 215 + (i % 2) * 34, 0.85 + (i % 3) * 0.14));
  O.push({y: 0, d: () => { const sg = bike3({s: 1.02, h: -th, a: 20, k: 30, kind: 'city', n: 16, c: {f: '#e0342f', tire: '#2c2b33', rim: '#f4e6c8', sp: '#e9eef5', seat: '#7a4a2f', bar: '#7a4a2f', metal: '#c9d2dc'}}); draw3(c, sg, cm, {min: 1.3, ink: '#8b1d22', iw: 1.2}); }});
  O.sort((a, b) => b.y - a.y).forEach((o) => o.d());
  rnd(8, 190, (r, i) => { const n = 1 + (i % 3), a = TAU * (t * n * (i % 5 ? 1 : -1) + r()), d = r() * R * 0.92, h = mod(r() - t * (1 + (i % 2))), x = CX + d * Math.cos(a), y = CY + R * (1 - 2 * h) * 0.94 + d * 0.16 * Math.sin(a), s = 2.4 + r() * 4.6 + 1.6 * Math.sin(a); c.globalAlpha = Math.min(1, h * 7) * Math.min(1, (1 - h) * 7) * 0.95; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, Math.max(1, s), 0, TAU); c.fill(); }); c.globalAlpha = 1;
};
export const P0938SnowGlobeBike: React.FC = () => {
  const t = useT(), BY = CY + 296, tw = t * 360;
  return <AbsoluteFill><S bg="#22364f">
    <defs><G id="w" r v={[0.66, 0.4, 0.75]} s={[[0, '#5f86ad'], [0.5, '#34557c'], [1, '#182840']]} /><G id="t" s={[[0, '#a8683a'], [1, '#5f3318']]} /></defs><rect width={1920} height={1080} fill="url(#w)" />
    <g transform="translate(330 330)"><rect x={-210} y={-270} width={420} height={520} rx={14} fill="#1a2b44" /><rect x={-188} y={-248} width={376} height={476} fill="#27456b" />{rnd(4, 46, (r, i) => <circle key={i} cx={-180 + r() * 360} cy={-240 + mod(r() + t * (1 + (i % 2))) * 460} r={2 + r() * 4} fill="#dcecff" opacity={0.7} />)}<path d="M0 -248V228M-188 -10H188" stroke="#1a2b44" strokeWidth={17} /><path d="M-188 228Q-90 190 0 206T188 200V228Z" fill="#dcecff" /><rect x={-236} y={246} width={472} height={26} rx={7} fill="#142236" /></g>
    {arr(13, (i) => { const x = 60 + i * 152, y = 74 + 34 * Math.sin(i * 1.1), o = 0.55 + 0.45 * wave(t, 2, i / 3); return <g key={i}><circle cx={x} cy={y + 24} r={42} fill="#ffcf7a" opacity={0.2 * o} /><ellipse cx={x} cy={y + 24} rx={11} ry={17} fill="#ffe3a6" opacity={0.5 + 0.5 * o} /><rect x={x - 7} y={y} width={14} height={12} rx={3} fill="#12202f" /></g>; })}<path d={`M-20 60${arr(14, (i) => `Q${i * 152 - 16} ${74 + 34 * Math.sin(i * 1.1 - 0.5) + 22} ${60 + i * 152} ${74 + 34 * Math.sin(i * 1.1)}`).join('')}`} stroke="#12202f" strokeWidth={4} fill="none" />
    <rect y={820} width={1920} height={270} fill="url(#t)" /><path d="M0 822H1920" stroke="#d69a63" strokeWidth={6} />{rnd(6, 28, (r, i) => { const x = r() * 1800, y = 842 + r() * 220; return <path key={i} d={`M${x} ${y}q${100 + r() * 160} ${-7 + r() * 14} ${240 + r() * 300} 0`} stroke="#4a2611" strokeWidth={2 + r() * 3} fill="none" opacity={0.45} />; })}
    <ellipse cx={CX} cy={BY + 206} rx={380} ry={34} fill="#2a1408" opacity={0.6} />
    {[[250, 930, 1], [420, 980, 0.8], [620, 900, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={6} cy={70} rx={86} ry={15} fill="#2a1408" opacity={0.5} />{[4, 3, 2, 1, 0].map((l) => arr([8, 7, 5, 3, 1][l], (k) => <path key={l + '-' + k} d="M0 0Q21 9 15 32Q0 44 -15 32Q-21 9 0 0Z" fill={['#a5683b', '#8a5230', '#6f3f24'][l % 3]} stroke="#d9b48a" strokeWidth={2} transform={`translate(${(k - ([8, 7, 5, 3, 1][l] - 1) / 2) * 19} ${34 - l * 23 - Math.abs(k - ([8, 7, 5, 3, 1][l] - 1) / 2) * 2})`} />))}</g>)}
  </S><Cv draw={inside} /><S bg="transparent">
    <defs><G id="g" r v={[0.5, 0.5, 0.5]} s={[[0, '#ffffff', 0], [0.8, '#dff0ff', 0.06], [0.94, '#e9f6ff', 0.42], [1, '#8fb6d6', 0.85]]} /><G id="bs" v={[0, 0, 1, 0]} s={[[0, '#4f2a14'], [0.28, '#b87443'], [0.5, '#e0a470'], [0.72, '#a05f33'], [1, '#43220f']]} /><G id="gd" v={[0, 0, 1, 0]} s={[[0, '#8a6420'], [0.35, '#ffe7a3'], [0.6, '#d9a83c'], [1, '#7a551a']]} /></defs>
    <circle cx={CX} cy={CY} r={R} fill="url(#g)" /><path d={`M${CX - 268} ${CY - 60}A275 275 0 0 1 ${CX - 84} ${CY - 262}Q${CX - 190} ${CY - 190} ${CX - 268} ${CY - 60}Z`} fill="#fff" opacity={0.75} /><path d={`M${CX + 190} ${CY + 226}A295 295 0 0 0 ${CX + 284} ${CY + 80}Q${CX + 262} ${CY + 172} ${CX + 190} ${CY + 226}Z`} fill="#fff" opacity={0.5} /><circle cx={CX - 214} cy={CY + 24} r={15} fill="#fff" opacity={0.6} />
    <path d={`M${CX - 236} ${BY - 50}H${CX + 236}L${CX + 262} ${BY}H${CX - 262}Z`} fill="url(#gd)" /><path d={`M${CX - 262} ${BY}H${CX + 262}Q${CX + 300} ${BY + 90} ${CX + 342} ${BY + 176}V${BY + 206}H${CX - 342}V${BY + 176}Q${CX - 300} ${BY + 90} ${CX - 262} ${BY}Z`} fill="url(#bs)" /><path d={`M${CX - 342} ${BY + 176}H${CX + 342}`} stroke="#43220f" strokeWidth={5} /><rect x={CX - 342} y={BY + 196} width={684} height={16} rx={6} fill="url(#gd)" />
    {arr(18, (i) => { const a = mod(i / 18 + tw / 360) * 2 * Math.PI, z = Math.cos(a); return z < 0.08 ? null : <path key={i} d="M0 -28L8 -8L28 0L8 8L0 28L-8 8L-28 0L-8 -8Z" fill="#ffe7a3" opacity={Math.min(1, z * 2)} transform={`translate(${CX + 300 * Math.sin(a)} ${BY + 98 + 9 * z}) scale(${z} 1)`} />; })}
  </S></AbsoluteFill>;
};
