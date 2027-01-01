// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

const iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: tiga muka nampak. */
const Ib = ({x, y, z = 0, w, d, h, c}) => { const p = (...a) => iso(...a).map((v) => v.toFixed(1)).join(' '); return <g strokeLinejoin="round" strokeWidth={0.8}><path d={`M${p(x, y, z + h)}L${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x, y + d, z + h)}Z`} fill={c[0]} stroke={c[0]} /><path d={`M${p(x, y + d, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x, y + d, z)}Z`} fill={c[1]} stroke={c[1]} /><path d={`M${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x + w, y, z)}Z`} fill={c[2]} stroke={c[2]} /></g>; };
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const G = 8, S = 104, CAR = 20, CC = [['#ff9b3d', '#b85a12', '#dd7a22'], ['#4aa3ff', '#1c5ca8', '#3380d2'], ['#ffd94a', '#b8901a', '#dcb430']], BX = ['#d9a066', '#8f5f33', '#b57f4b'];
// laluan segi empat; setiap troli beralih satu petak setiap langkah
const LOOP = (x0, y0, x1, y1) => { const o = []; for (let x = x0; x < x1; x++) o.push([x, y0]); for (let y = y0; y < y1; y++) o.push([x1, y]); for (let x = x1; x > x0; x--) o.push([x, y1]); for (let y = y1; y > y0; y--) o.push([x0, y]); return o; };
const RT = [[LOOP(0, 0, 7, 7), 7, 0], [LOOP(1, 1, 6, 6), 5, 1], [LOOP(2, 2, 5, 5), 3, 2]], HOLE = RT.flatMap(([L], k) => L.filter((_, a) => (((k % 2 ? -a : a) + k + 40) % 4) === 2));
/** Armada troli pengasing bungkusan berjalan dalam grid lantai gudang, pixel art isometrik. */
export const Z0225SorterFloor: React.FC = () => {
  const t = useT();
  const px = (v) => Math.round(v / 6) * 6, c = (G * S) / 2, its = [];
  RT.forEach(([L, n, col], k) => { const stp = L.length / n; for (let i = 0; i < n; i++) { const T = t * stp * [3, 4, 5][k] + i * stp, a = Math.floor(T), f = Math.min(1, (T - a) * 1.5), m = L.length, d = k % 2 ? -1 : 1, p = L[((d * a) % m + m) % m], q = L[((d * (a + 1)) % m + m) % m], cyc = (((a + k) % stp) + stp) % stp; its.push({x: (p[0] + (q[0] - p[0]) * f) * S, y: (p[1] + (q[1] - p[1]) * f) * S, col, box: cyc < stp * 0.5, drop: cyc >= Math.floor(stp * 0.5) && cyc < Math.floor(stp * 0.5) + 1 ? T - a : -1}); } });
  its.sort((a, b) => a.x + a.y - b.x - b.y);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#cfd8e6" />{Array.from({length: 30}, (_, i) => Array.from({length: 9}, (_, j) => <rect key={i + '-' + j} x={i * 72 + (j % 2) * 36} y={j * 126} width={6} height={6} fill="#b3c0d4" />))}
<g shapeRendering="crispEdges" transform="translate(960 178)"><Ib x={-24} y={-24} z={-70} w={G * S + 48} d={G * S + 48} h={58} c={['#8b98ae', '#4d5a73', '#68768f']} />
{Array.from({length: G * G}, (_, k) => { const x = k % G, y = Math.floor(k / G), [a, b] = iso(x * S, y * S, 0), hole = (x + y) % 2 === 0 && x % 2 === 0 ? false : false, e = (x + y) % 2; return <path key={k} d={`M${a} ${b}l${S * 0.866 - 2} ${S / 2}l${-S * 0.866 + 2} ${S / 2}l${-S * 0.866 + 2} ${-S / 2}Z`} fill={e ? '#eef2f8' : '#dbe3ef'} />; })}
{HOLE.map(([x, y], i) => { const [a, b] = iso(x * S + S / 2, y * S + S / 2, 0); return <g key={i} transform={`translate(${px(a)} ${px(b)}) scale(1.3)`}><path d="M0 -36L62 0L0 36L-62 0Z" fill="#33405a" /><path d="M0 -36L62 0L50 7L0 -22L-50 7L-62 0Z" fill="#1c2538" /><path d="M0 36L62 0L56 -3L0 29L-56 -3L-62 0Z" fill={pulse(t, i * 0.2, 0.1) > 0.3 ? '#7dff9a' : '#3fbf6a'} /></g>; })}
{its.map((o, i) => { const [a, b] = iso(o.x + S / 2, o.y + S / 2, 0), X = px(a), Y = px(b), z = o.drop >= 0 ? o.drop : 0; return <g key={i} transform={`translate(${X} ${Y})`}><path d="M0 -30L54 1L0 32L-54 1Z" fill="#8a97ad" transform="translate(6 9)" /><g transform="translate(0 -6)"><Ib x={-26} y={-26} z={6} w={52} d={52} h={18} c={CC[o.col]} /><Ib x={-22} y={-22} z={24} w={44} d={44} h={6} c={['#f8fafc', '#a5b1c4', '#cbd4e2']} /><rect x={-24} y={6} width={12} height={6} fill="#fff6b0" /></g>{o.box && <g transform="translate(0 -6)"><Ib x={-18} y={-18} z={30} w={36} d={36} h={36} c={BX} /><path d="M-6 -51L0 -48L0 -12L-6 -15Z" fill="#f0dcb8" opacity={0} /><rect x={6} y={-42} width={18} height={6} fill="#f4e3c3" /></g>}{z > 0 && z < 1 && <g transform={`translate(0 ${-6 + z * 12}) scale(${1 - z})`}><Ib x={-18} y={-18} z={30} w={36} d={36} h={36} c={BX} /></g>}</g>; })}
{[[-150, 120], [-150, 420], [-150, 700]].map(([x, y], i) => <g key={i}><Ib x={x} y={y} z={-70} w={90} d={120} h={100} c={['#ff9b3d', '#b85a12', '#dd7a22']} />{[0, 1].map((j) => <Ib key={j} x={x + 16} y={y + 14 + j * 52} z={30} w={44} d={40} h={34 + j * 12} c={BX} />)}</g>)}</g>
    </svg></AbsoluteFill>
  );
};
