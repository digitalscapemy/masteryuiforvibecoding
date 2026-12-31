import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pixel art: gigi geraham sebagai kubu berbendera, plak hijau melompat dari kiri kanan dan dipantulkan perisai fluorida. */
const U = 10, r = mulberry32(5);
const px = (rows: string[], pal: Record<string, string>, x: number, y: number, k = 1, flip = false) => {const o: React.ReactNode[] = []; rows.forEach((s, j) => {let i = 0; while (i < s.length) {const c = s[i]; let n = 1; while (s[i + n] === c) n++; if (pal[c]) o.push(<rect key={`${j}_${i}`} x={(x + (flip ? s.length - i - n : i) * k) * U} y={(y + j * k) * U} width={n * k * U + 0.4} height={k * U + 0.4} fill={pal[c]} />); i += n;}}); return o;};
const TOOTH = ['..ww..www..www..ww..', '.wwwwwwwwwwwwwwwwwg.', 'wwwwwwwwwwwwwwwwwwgg', 'wlwwwwwwwwwwwwwwwwgg', 'wlwwwwwwwwwwwwwwwwgg', 'wllwwwwwwwwwwwwwwwgg', 'wlwwwwwddddddwwwwwgg', 'wlwwwwddDDDDddwwwwgg', 'wwwwwwdDDDDDDdwwwwgg', 'wwwwwwdDDyyDDdwwwwgg', '.wwwwwdDDyyDDdwwwgg.', '.wwwwwdDDDDDDdwwwgg.', '.wwwwwdDDDDDDdwwwgg.', '.wwwwww......wwwwgg.', '.wwwwww......wwwwgg.', '..wwwww......wwwgg..', '..wwwwg......wwwgg..', '..wwwgg......wwwg...', '...wwg........wgg...', '...wgg........wg....'];
const TP = {w: '#ffffff', l: '#cfeaff', g: '#a9bfe0', d: '#7a8fc4', D: '#2c3568', y: '#ffd166'};
const BUG = [['..g..g..', '.gggggg.', 'gGwggwGg', 'ggkggkgg', 'gggggggg', '.gkkkkg.', 'g.g..g.g'], ['.g....g.', '.gggggg.', 'gGwggwGg', 'ggkggkgg', 'gggggggg', '.gkkkkg.', '.g.gg.g.']];
const BP = [{g: '#7bd14b', G: '#b6f07a', w: '#ffffff', k: '#1d3a1a'}, {g: '#c678dd', G: '#ecb0ff', w: '#ffffff', k: '#3a1545'}, {g: '#ff9f43', G: '#ffd08a', w: '#ffffff', k: '#4a2408'}];
const STAR = Array.from({length: 70}, () => ({x: Math.floor(r() * 192), y: Math.floor(r() * 66), p: r(), s: r() > 0.8 ? 2 : 1}));
const BUGS = Array.from({length: 8}, (_, i) => ({s: i % 2 ? 1 : -1, p: (i * 0.23) % 1, c: i % 3, h: 10 + ((i * 7) % 5) * 3}));
export const D248ToothFortress: React.FC = () => {
  const t = useT(), f8 = Math.floor(t * 80 + 0.5) % 80, T = f8 / 80; // 8 fps gaya pixel
  const cx = 96, gy = 88;
  const hits = BUGS.map((b) => {const u = (T * 3 + b.p) % 1; return {b, u, hit: Math.exp(-(((u - 0.52) / 0.05) ** 2))};});
  const glow = Math.min(1, hits.reduce((a, q) => a + q.hit, 0));
  return (
    <AbsoluteFill style={{background: '#141a3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} shapeRendering="crispEdges">
        {['#141a3c', '#1b2450', '#243166', '#31417f', '#43579a'].map((c, i) => <rect key={c} y={i * 180} width={W} height={H} fill={c} />)}
        {STAR.map((s, i) => <rect key={i} x={s.x * U} y={s.y * U} width={s.s * U} height={s.s * U} fill="#e8efff" opacity={(Math.floor(T * 8 + s.p * 4) % 4 ? 0.75 : 0.15) * (1 - s.y / 80)} />)}
        {/* bulan */}
        {px(['..mmmm..', '.mmmmmm.', 'mmmMmmmm', 'mmmmmmMm', 'mMmmmmmm', 'mmmmMmmm', '.mmmmmm.', '..mmmm..'], {m: '#ffe9b0', M: '#e8c67a'}, 22, 12, 2)}
        {/* bukit gusi */}
        {Array.from({length: 48}, (_, i) => {const h = 10 + Math.round(6 * Math.sin(i * 0.4) + 4 * Math.sin(i * 0.9)); return <rect key={i} x={i * 40} y={(gy - h) * U} width={40.5} height={400} fill="#a8456f" />;})}
        <rect y={gy * U} width={W} height={300} fill="#ff7a93" /><rect y={gy * U} width={W} height={20} fill="#ffb0bd" />{Array.from({length: 60}, (_, i) => <rect key={i} x={((i * 37) % 192) * U} y={(gy + 4 + ((i * 13) % 14)) * U} width={(2 + (i % 3)) * U} height={U} fill={i % 2 ? '#e0587a' : '#ff9db0'} />)}
        {/* obor */}
        {[58, 132].map((x, i) => <g key={x}><rect x={x * U} y={(gy - 12) * U} width={20} height={120} fill="#6b3f2a" /><rect x={(x - 1) * U} y={(gy - 14) * U} width={40} height={20} fill="#8d5a3c" />{px((f8 + i) % 2 ? ['..o..', '.oyo.', '.oyyo', 'oywyo', '.oyo.'] : ['.o...', '.oo..', 'oyyo.', 'oywyo', '.oyo.'], {o: '#ff7a2d', y: '#ffd166', w: '#ffffff'}, x - 1.5, gy - 19)}</g>)}
        {/* gigi kubu */}
        <g>{px(TOOTH, TP, cx - 30, gy - 58, 3)}
          {/* bendera */}
          <rect x={(cx - 1) * U} y={(gy - 80) * U} width={20} height={230} fill="#c9d6ee" />{Array.from({length: 7}, (_, i) => <rect key={i} x={(cx + 1 + i * 2) * U} y={(gy - 80 + [0, 1, 1, 0][(i + f8) % 4]) * U} width={20.4} height={80} fill={i % 7 === 6 ? '#0f9f8f' : '#19c5b0'} />)}
          {[[cx + 5, 2, 6], [cx + 3, 4, 2]].map(([x, y, h], i) => <rect key={i} x={x * U} y={(gy - 80 + y) * U} width={i ? 60 : 20} height={h * U} fill="#fff" />)}
        </g>
        {/* perisai */}
        {Array.from({length: 46}, (_, i) => {const a = Math.PI + (i / 45) * Math.PI, x = Math.round(cx + Math.cos(a) * 52), y = Math.round(gy - 2 + Math.sin(a) * 74), on = (i + f8) % 5; return <rect key={i} x={x * U} y={y * U} width={30} height={30} fill={on === 0 ? '#ffffff' : on < 3 ? '#8ff5ff' : '#3fc6ea'} opacity={0.5 + glow * 0.5} />;})}
        {hits.map(({b, u, hit}, i) => {
          const inn = u < 0.52, k = inn ? u / 0.52 : (u - 0.52) / 0.48, X = inn ? 100 - k * 46 : 54 + k * 62, hop = inn ? Math.abs(Math.sin(k * Math.PI * 3)) * b.h : Math.sin(k * Math.PI) * 26 - k * 8;
          const x = Math.round(cx + b.s * X - (b.s < 0 ? 8 : 8)), y = Math.round(gy - 14 - Math.max(-6, hop));
          return <g key={i}>{px(BUG[inn ? Math.floor(f8 / 2 + i) % 2 : 1], BP[b.c], x, y, 2, b.s > 0)}{hit > 0.4 && px(['w..w..w', '.w.w.w.', '..yyy..', 'wwyyyww', '..yyy..', '.w.w.w.', 'w..w..w'], {w: '#ffffff', y: '#ffe08a'}, Math.round(cx + b.s * 52) - 7, y - 2, 2)}</g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
