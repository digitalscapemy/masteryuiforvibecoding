import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph isometrik: mesin mencetak wang generik tanpa henti; helaian meluncur di sawat lalu melayang ke timbunan yang semakin tinggi. */
type V = [number, number, number];
const G = '#1f7a5c', P = '#ff5c8a', C = '#f6efdf', D = '#173d3a';
const iso = ([x, y, z]: V): [number, number] => [1110 + (x - y) * 0.866 * 0.82, 565 + ((x + y) * 0.5 - z) * 0.82];
const pg = (v: V[]) => v.map((p) => iso(p).map((q) => q.toFixed(1)).join(',')).join(' ');
const r = mulberry32(176), SP = Array.from({length: 500}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.4, o: 0.12 + r() * 0.3}));
const Box: React.FC<{a: V; b: V; t: string; l: string; r: string; h?: boolean}> = ({a, b, t, l, r: rr, h}) => { const L: V[] = [[a[0], b[1], a[2]], [b[0], b[1], a[2]], [b[0], b[1], b[2]], [a[0], b[1], b[2]]], R: V[] = [[b[0], a[1], a[2]], [b[0], b[1], a[2]], [b[0], b[1], b[2]], [b[0], a[1], b[2]]], T: V[] = [[a[0], a[1], b[2]], [b[0], a[1], b[2]], [b[0], b[1], b[2]], [a[0], b[1], b[2]]]; return <g><polygon points={pg(L)} fill={l} />{h && <polygon points={pg(L)} fill="url(#w76d)" transform="translate(5 4)" opacity={0.5} />}<polygon points={pg(R)} fill={rr} />{h && <polygon points={pg(R)} fill="url(#w76k)" transform="translate(5 4)" opacity={0.6} />}<polygon points={pg(T)} fill={t} /></g>; };
const Note: React.FC<{x: number; y: number; z: number; tl?: number; ink?: number}> = ({x, y, z, tl = 0, ink = 1}) => { const w = 92, h = 48, q = (u: number, v: number): V => [x + u * w, y + v * h, z + u * tl]; return <g><polygon points={pg([q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)])} fill={C} stroke={D} strokeWidth={2.5} /><g opacity={ink}><polygon points={pg([q(-0.86, -0.74), q(0.86, -0.74), q(0.86, 0.74), q(-0.86, 0.74)])} fill="#8fd0ae" stroke={G} strokeWidth={4} /><polygon points={pg(Array.from({length: 14}, (_, i) => q(0.3 * Math.cos((i / 14) * TAU), 0.58 * Math.sin((i / 14) * TAU))))} fill={P} /><polygon points={pg([q(-0.7, -0.5), q(-0.48, -0.5), q(-0.48, 0.5), q(-0.7, 0.5)])} fill={G} /><polygon points={pg([q(0.48, -0.5), q(0.7, -0.5), q(0.7, 0.5), q(0.48, 0.5)])} fill={G} /></g></g>; };
export const W076MoneyPress: React.FC = () => {
  const t = useT(), n = 10, k = t * n, f = k % 1, press = Math.max(0, Math.sin(f * TAU)), gap = 230, sink = f; // timbunan turun satu helaian setiap kitaran
  const belt = Array.from({length: 6}, (_, i) => -430 + (i + f) * gap).filter((x) => x < 640);
  const roll = (x: number, z: number, R0: number, dir: number) => { const R = R0 * 0.82; const c = iso([x, 150, z]), c2 = iso([x, -150, z]); const E = (p: number[], fill: string) => <ellipse cx={p[0]} cy={p[1]} rx={R * 0.92} ry={R} transform={`rotate(-30 ${p[0]} ${p[1]}) `} fill={fill} />; return <g>{E(c2, D)}<path d={`M${c[0] - R * 0.5} ${c[1] - R * 0.84}L${c2[0] - R * 0.5} ${c2[1] - R * 0.84}L${c2[0] + R * 0.5} ${c2[1] + R * 0.84}L${c[0] + R * 0.5} ${c[1] + R * 0.84}Z`} fill={P} /><path d={`M${c[0] - R * 0.5} ${c[1] - R * 0.84}L${c2[0] - R * 0.5} ${c2[1] - R * 0.84}L${c2[0] + R * 0.5} ${c2[1] + R * 0.84}L${c[0] + R * 0.5} ${c[1] + R * 0.84}Z`} fill="url(#w76k)" transform="translate(4 3)" opacity={0.6} />{E(c, C)}<g transform={`translate(${c[0]} ${c[1]}) rotate(-30) scale(0.92 1) rotate(${dir * t * 360 * 5})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d={`M${-R * 0.8} 0H${R * 0.8}`} stroke={D} strokeWidth={9} />)}<circle r={R * 0.26} fill={P} /></g></g>; };
  return (
    <AbsoluteFill style={{background: C}}>
      <svg width={W} height={H}>
        <defs><pattern id="w76d" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={6.5} cy={6.5} r={3.2} fill={P} /></pattern><pattern id="w76k" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><circle cx={6.5} cy={6.5} r={3.3} fill={D} /></pattern><pattern id="w76l" width={17} height={17} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={8.5} cy={8.5} r={3} fill="#f7b6c6" /></pattern></defs>
        <circle cx={1080} cy={560} r={520} fill="url(#w76l)" />
        <polygon points={pg([[-560, -330, -150], [780, -330, -150], [780, 330, -150], [-560, 330, -150]])} fill="#f7c9d4" /><polygon points={pg([[-560, -330, -150], [780, -330, -150], [780, 330, -150], [-560, 330, -150]])} fill="url(#w76d)" opacity={0.4} transform="translate(6 5)" />
        <Box a={[-480, -130, -150]} b={[330, 130, -20]} t={D} l={G} r={G} h />
        {Array.from({length: 18}, (_, i) => { const x = -480 + ((i * 46 + t * 46 * 50) % 828); return x < 330 && <polygon key={i} points={pg([[x, -118, -19], [x + 6, -118, -19], [x + 6, 118, -19], [x, 118, -19]])} fill="#2f5a54" />; })}
        {belt.filter((x) => x < 330 && x > -400).map((x, i) => <Note key={i} x={x} y={0} z={-14} ink={x > -90 ? 1 : 0} />)}
        <Box a={[-300, -190, -20]} b={[-190, -140, 330]} t={P} l={P} r={P} h /><Box a={[60, -190, -20]} b={[130, -140, 330]} t={P} l={P} r={P} h />
        {roll(-90, 74 - 12 * press, 82, 1)}
        <Box a={[-300, 140, -20]} b={[-190, 190, 200]} t={C} l={P} r={P} h /><Box a={[60, 140, -20]} b={[130, 190, 200]} t={C} l={P} r={P} h />
        {roll(-90, 238 - 12 * press, 64, -1)}
        <Box a={[-320, -200, 330]} b={[150, 200, 392]} t="#ff8fae" l={P} r="#d9406e" h />{[0, 1, 2, 3].map((i) => { const c = iso([-250 + i * 80, 200, 361]); return <circle key={i} cx={c[0]} cy={c[1]} r={12} fill={wave(t, 5, i / 4) > 0 ? '#ffe27a' : D} />; })}
        <Box a={[430, -100, -150]} b={[660, 100, -128]} t={D} l={G} r={G} />
        {Array.from({length: 23}, (_, i) => { const z = -126 + i * 11 - sink * 11; return z > -130 && <Note key={i} x={545} y={0} z={z} />; })}
        {(() => { const x0 = belt.find((x) => x >= 330) ?? 560, u = Math.max(0, Math.min(1, (x0 - 330) / 230)); return x0 < 562 && <Note x={330 + 215 * u} y={10 * Math.sin(u * 6)} z={-14 + 190 * u * (1 - u) * 2 + (116 + 14) * u} tl={24 * Math.sin(u * Math.PI)} />; })()}
        {[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1, c = iso([-90, 210, 420]); return <g key={i} transform={`translate(${c[0] - 40 + i * 50} ${c[1] - 60 - u * 120})`} opacity={1 - u}><path d="M-22 0q10 -20 22 0t22 0" stroke={P} strokeWidth={9} fill="none" strokeLinecap="round" /></g>; })}
        {SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 2 ? C : '#cfc3a6'} opacity={s.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
