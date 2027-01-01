// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Unjuran isometrik: x ke kanan-bawah, y ke kiri-bawah, z ke atas. m = matriks satah (x: muka kiri, y: muka kanan, t: atas). */
const mkIso = (ox: number, oy: number, s = 1) => {
  const a = 0.866 * s, b = 0.5 * s, p = (x: number, y: number, z = 0) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const m = (k: string, x: number, y: number, z = 0) => `matrix(${(k === 'y' ? [a, -b, 0, s] : k === 'x' ? [a, b, 0, s] : [a, b, -a, b]).join()},${p(x, y, z).join()})`;
  const Box: any = ({x = 0, y = 0, z = 0, w, d, h, c, t, l, r, st, sw = 1.5, o}: any) => <g opacity={o} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pts([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={l ?? sh(c, -0.16)} />
    <path d={pts([p(x + w, y + d, z), p(x + w, y, z), p(x + w, y, z + h), p(x + w, y + d, z + h)])} fill={r ?? sh(c, -0.36)} />
    <path d={pts([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={t ?? sh(c, 0.12)} /></g>;
  return {p, m, Box};
};

/** pusat data blok kayu mainan | lori mainan berkeliling, cerobong bergoyang | permaidani | tiga suku | kayu mainan | kayu, merah, biru | atas */
export const U0592ToyBlockHall: React.FC = () => {
  const t = useT();
  const I = mkIso(1180, 560, 1), P = I.p, B = I.Box, wood = ['#f0c88e', '#d9a566', '#bd8548'], red = ['#ee6a55', '#d94a3a', '#b23428'], blu = ['#6a9fdc', '#3f78bf', '#2c5a98'], yel = ['#ffdc7a', '#f2bb3f', '#cf942a'], wh = ['#fff8ea', '#f0e0c4', '#d6c09a'];
  const BB = (x, y, z, w, d, h, k, key) => <B key={key} x={x} y={y} z={z} w={w} d={d} h={h} c={k[1]} t={k[0]} l={k[1]} r={k[2]} st="#8a5a2c" sw={2.5} />;
  const a = fr(t + 0.16), R0 = 330, per = 8 * R0, s = a * per, sd = Math.floor(s / (2 * R0)), u = s - sd * 2 * R0 - R0, pos = [[u, R0, 0], [R0, -u, 1], [-u, -R0, 2], [-R0, u, 3]][sd % 4]; const tx = pos[0], ty = pos[1], ori = pos[2];
  const truck = () => { const al = ori % 2 === 0, f = ori === 0 || ori === 3 ? 1 : -1, bb = 2 * Math.abs(Math.sin(TAU * t * 16)), q = (o, l, w, h, z, k, key) => al ? BB(tx + o - l / 2, ty - w / 2, z + bb, l, w, h, k, key) : BB(tx - w / 2, ty + o - l / 2, z + bb, w, l, h, k, key); const wl = [-38, 34].map((o, i) => { const [cx, cy] = al ? P(tx + o, ty + 31, 14) : P(tx + 31, ty + o, 14); return <g key={`w${i}`} transform={`translate(${cx} ${cy}) ${al ? 'skewY(30) scale(.87 1)' : 'skewY(-30) scale(.87 1)'}`}><circle r={16} fill="#8a5a2c" /><circle r={12} fill="#f0c88e" /><path d="M-10 0H10M0 -10V10" stroke="#8a5a2c" strokeWidth={4} transform={`rotate(${360 * t * 12 * (al ? f : -f)})`} /></g>; }); const cab = q(f * 36, 38, 54, 54, 14, yel, 'c'), box = q(-f * 20, 72, 54, 42, 14, blu, 'b'); const px = P(tx, ty, 0)[0], tn = Math.max(0.02, ss(0, 1, (R0 - Math.abs(u)) / 46)); return <g transform={`translate(${px} ${-26 * (1 - tn)}) scale(${tn} 1) translate(${-px} 0)`}><ellipse cx={P(tx, ty, 0)[0] + 4} cy={P(tx, ty, 0)[1] + 8} rx={74} ry={40} fill="#8a5a2c" opacity={0.25} />{f > 0 ? [box, cab] : [cab, box]}{wl}</g>; };
  const blk = <g>{BB(-200, -200, 0, 400, 400, 22, wood, 'p')}{BB(-170, -160, 22, 150, 130, 110, red, 1)}{BB(20, -160, 22, 150, 130, 110, blu, 2)}{BB(-170, -160, 132, 340, 130, 26, wh, 3)}{BB(-130, -140, 158, 90, 90, 74, yel, 4)}{BB(40, -140, 158, 90, 90, 74, red, 5)}{(() => { const z = 232 + 26 * Math.pow(Math.max(0, wave(t, 2)), 1); return <g>{BB(-140, -150, z, 290, 110, 24, blu, 6)}{[-90, 90].map((x, i) => { const [cx, cy] = P(x, -95, z + 24); return <g key={i}><path d={`M${cx - 36} ${cy}v-34a36 21 0 0 1 72 0v34a36 21 0 0 1 -72 0Z`} fill={i ? '#f2bb3f' : '#d94a3a'} stroke="#8a5a2c" strokeWidth={2.5} /><ellipse cx={cx} cy={cy - 34} rx={36} ry={21} fill={i ? '#ffdc7a' : '#ee6a55'} stroke="#8a5a2c" strokeWidth={2.5} /><g transform={`translate(${cx} ${cy - 34}) scale(1 .58) rotate(${360 * 3 * t})`}><path d="M-5 -24H5V24H-5ZM-24 -5V5H24V-5Z" fill="#fff8ea" /></g></g>; })}</g>; })()}{[-165, -55, 55].map((x, i) => <g key={x}>{BB(x, 30, 22, 90, 70, 150 - i * 20, [wood, wh, wood][i], i)}{A(4 - (i > 1 ? 1 : 0), (j) => <g key={j}><path d={pts([P(x + 12, 100, 36 + j * 32), P(x + 78, 100, 36 + j * 32), P(x + 78, 100, 54 + j * 32), P(x + 12, 100, 54 + j * 32)])} fill={['#3f78bf', '#d94a3a', '#3f78bf'][i]} />{[0, 1].map((k) => { const p = P(x + 50 + k * 16, 100, 45 + j * 32); return <circle key={k} cx={p[0]} cy={p[1]} r={5} fill="#ffdc7a" opacity={0.55 + 0.45 * wave(t, 2 + k, (i + j * 2) * 0.17)} />; })}</g>)}</g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#f9ead0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.5" r="0.8" c="#fff6e2,#f9ead0,#efd5ab" /><pattern id="gr" width="240" height="70" patternUnits="userSpaceOnUse"><path d="M0 12Q60 5 120 13T240 12M0 36Q70 46 140 35T240 36M0 58Q60 51 120 59T240 58" stroke="#b98346" strokeWidth="2.4" opacity=".16" fill="none" /></pattern></defs><rect width={W} height={H} fill="url(#bg)" />
        <path d={pts([P(-430, -430, 0), P(430, -430, 0), P(430, 430, 0), P(-430, 430, 0)])} fill="#8a5a2c" opacity={0.16} transform="translate(0 26)" /><path d={pts([P(-420, -420, 0), P(420, -420, 0), P(420, 420, 0), P(-420, 420, 0)])} fill="#9ccb86" stroke="#6f9e58" strokeWidth={4} strokeLinejoin="round" /><path d={pts([P(-R0, -R0, 0), P(R0, -R0, 0), P(R0, R0, 0), P(-R0, R0, 0)])} fill="none" stroke="#e7d3ae" strokeWidth={78} strokeLinejoin="round" /><path d={pts([P(-R0, -R0, 0), P(R0, -R0, 0), P(R0, R0, 0), P(-R0, R0, 0)])} fill="none" stroke="#fff8ea" strokeWidth={7} strokeDasharray="26 20" />
        {(ori === 2 || ori === 3) && truck()}{blk}{(ori === 0 || ori === 1) && truck()}<rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
