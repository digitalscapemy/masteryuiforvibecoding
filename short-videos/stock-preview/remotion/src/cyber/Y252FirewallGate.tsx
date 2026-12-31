import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik: tembok api. Paket hijau lalu melalui pintu, paket merah melantun balik. */
const OX = 930, OY = 470;
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const P = (p: number[][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z, w, d, h, c}) => (
  <g strokeLinejoin="round"><path d={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} /><path d={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} /><path d={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} /></g>
);
const R = mulberry32(252);
const BC = [['#ff9a5c', '#d9592e', '#a83a22'], ['#ffad6e', '#e36a36', '#b54427'], ['#f78a4e', '#c94c28', '#98321e']];
// tembok sepanjang y pada x=0..46; pintu pada y 210..330
const bricks = (y0: number, y1: number) => Array.from({length: 7}, (_, r) => { const o: {y: number; d: number; z: number; c: number}[] = []; let y = y0 - (r % 2 ? 32 : 0); while (y < y1) { const a = Math.max(y0, y), b = Math.min(y1, y + 64); if (b - a > 6) o.push({y: a + 1.5, d: b - a - 3, z: r * 34, c: Math.floor(R() * 3)}); y += 64; } return o; }).flat();
const WA = bricks(-250, 205), WB = bricks(335, 640), TOPB = [{y: 206.5, d: 61, z: 170, c: 0}, {y: 270, d: 64, z: 170, c: 1}, {y: 206.5, d: 30, z: 204, c: 2}, {y: 239, d: 62, z: 204, c: 0}, {y: 303, d: 31, z: 204, c: 1}];
const FL = Array.from({length: 27}, (_, i) => ({y: -240 + i * 33, s: 0.75 + R() * 0.65, p: R(), k: 3 + Math.floor(R() * 3)}));
const GR = [['#8ff5c0', '#2fc98a', '#189666'], ['#ff9b93', '#f0453d', '#b0231f']];

const Flame: React.FC<{x: number; y: number; s: number; t: number; p: number; k: number}> = ({x, y, s, t, p, k}) => { const a = wave(t, k, p) * 9, h = 96 + 20 * wave(t, k + 1, p); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-28 4C-40 -26 -16 -44 ${-10 + a * 0.4} ${-h * 0.62}C${-2 + a} ${-h * 0.8} ${a} ${-h * 0.95} ${2 + a * 1.4} ${-h}C${10 + a} ${-h * 0.7} 38 -36 28 4Z`} fill="#ff6a2b" /><path d={`M-18 4C-24 -18 -8 -30 ${-4 + a * 0.4} ${-h * 0.42}C${2 + a * 0.6} ${-h * 0.56} ${2 + a} ${-h * 0.62} ${4 + a} ${-h * 0.68}C10 -40 24 -20 18 4Z`} fill="#ffb13d" /><path d={`M-9 4C-11 -10 -2 -18 ${a * 0.4} ${-h * 0.32}C6 -22 12 -10 9 4Z`} fill="#fff0a8" /></g>; };

export const Y252FirewallGate: React.FC = () => {
  const t = useT();
  const pk: {x: number; y: number; z: number; c: number; r?: number; o: number}[] = [];
  for (let i = 0; i < 6; i++) { const u = (t * 2 + i / 6) % 1; pk.push({x: 640 - u * 1240, y: 246, z: 6, c: 0, o: Math.min(1, u * 9, (1 - u) * 9)}); }
  for (let i = 0; i < 4; i++) for (const [ln, y] of [[0, 60], [1, 440]]) { const u = (t * 2 + i / 4 + ln * 0.12) % 1, hit = 0.55; const x = u < hit ? 640 - (u / hit) * 590 : 50 + ((u - hit) / (1 - hit)) * 330, z = u < hit ? 6 : 6 + 170 * Math.sin((Math.PI * (u - hit)) / (1 - hit)); pk.push({x, y: y + (u < hit ? 0 : (ln ? 90 : -90) * (u - hit)), z, c: 1, o: Math.min(1, u * 9, (1 - u) * 7)}); }
  const Pk = (p: typeof pk[0], i: number) => { const [sx, sy] = I(p.x + 24, p.y + 24, 0); return <g key={i} opacity={p.o}><ellipse cx={sx} cy={sy} rx={40} ry={21} fill="#060b24" opacity={0.45} /><Box x={p.x} y={p.y} z={p.z} w={48} d={48} h={44} c={GR[p.c]} />{(() => { const a = I(p.x + 24, p.y + 24, p.z + 44); return p.c ? <path d={`M${a[0] - 11} ${a[1] - 5}l22 10M${a[0] + 11} ${a[1] - 5}l-22 10`} stroke="#fff" strokeWidth={5} strokeLinecap="round" /> : <path d={`M${a[0] - 13} ${a[1]}l9 6l17 -11`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })()}</g>; };
  const back = pk.filter((p) => p.x < 0), front = pk.filter((p) => p.x >= 0).sort((a, b) => a.x + a.y - b.x - b.y);
  const F = (f: typeof FL[0], i: number) => { const [x, y] = I(23, f.y, 240); return f.y < 660 ? <Flame key={i} x={x} y={y + 4} s={f.s} t={t} p={f.p} k={f.k} /> : null; };
  return (
    <AbsoluteFill style={{background: '#101a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.42" cy="0.5" r="0.85"><stop offset="0" stopColor="#2b3a8c" /><stop offset="0.6" stopColor="#162158" /><stop offset="1" stopColor="#0a1032" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ff8a3a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff8a3a" stopOpacity="0" /></radialGradient>
          <clipPath id="gt"><path d={P([I(-60, 205, 0), I(60, 205, 0), I(60, 335, 0), I(60, 335, 170), I(-60, 335, 170), I(-60, 205, 170)])} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={P([I(-660, -300), I(700, -300), I(700, 700), I(-660, 700)])} fill="#1a2768" /><path d={P([I(-660, 700), I(700, 700), I(700, 700, -36), I(-660, 700, -36)])} fill="#0c1440" /><path d={P([I(700, -300), I(700, 700), I(700, 700, -36), I(700, -300, -36)])} fill="#0f194d" />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${I(-660 + i * 104, -300)}L${I(-660 + i * 104, 700)}`} stroke="#3b4fb0" strokeWidth={2} opacity={0.4} />)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M${I(-660, -300 + i * 100)}L${I(700, -300 + i * 100)}`} stroke="#3b4fb0" strokeWidth={2} opacity={0.4} />)}
        <path d={P([I(-660, 236), I(700, 236), I(700, 304), I(-660, 304)])} fill="#24408c" /><path d={`M${I(700, 270)}L${I(-660, 270)}`} stroke="#6fe6b0" strokeWidth={5} strokeDasharray="26 22" strokeDashoffset={-t * 48 * 12} />
        {(() => { const [x, y] = I(23, 200, 120); return <ellipse cx={x} cy={y} rx={700} ry={440} fill="url(#gl)" opacity={0.55 + 0.06 * wave(t, 7)} />; })()}
        {/* pelayan dilindungi */}
        {[[-560, 380], [-430, 380], [-560, 60], [-430, 60]].map(([x, y], i) => <g key={i}><Box x={x} y={y} z={0} w={86} d={86} h={150} c={['#aebcff', '#6d80de', '#4659b4']} />{[0, 1, 2, 3].map((k) => { const a = I(x + 10, y + 86, 24 + k * 32), b = I(x + 66, y + 86, 24 + k * 32); return <g key={k}><path d={`M${a}L${b}`} stroke="#2a3a8c" strokeWidth={11} /><circle cx={b[0] - 4} cy={b[1] - 2} r={4} fill={wave(t, 2 + ((i + k) % 3), k * 0.3) > 0 ? '#8ff5c0' : '#2fc98a'} /></g>; })}</g>)}
        {back.map(Pk)}
        {WA.sort((a, b) => a.z - b.z || a.y - b.y).map((b, i) => <Box key={i} x={0} y={b.y} z={b.z} w={46} d={b.d} h={31} c={BC[b.c]} />)}
        {FL.filter((f) => f.y < 200).map(F)}
        {/* laluan pintu */}
        <path d={P([I(0, 205, 0), I(46, 205, 0), I(46, 205, 170), I(0, 205, 170)])} fill="#7a2818" /><path d={P([I(2, 206, 0), I(2, 334, 0), I(2, 334, 170), I(2, 206, 170)])} fill="#7dffc4" opacity={0.2 + 0.08 * wave(t, 4)} />
        {front.filter((p) => p.x < 46 && p.c === 0).map(Pk)}
        {TOPB.map((b, i) => <Box key={i} x={0} y={b.y} z={b.z} w={46} d={b.d} h={31} c={BC[b.c]} />)}{FL.filter((f) => f.y >= 200 && f.y < 335).map(F)}
        {WB.sort((a, b) => a.z - b.z || a.y - b.y).map((b, i) => <Box key={i} x={0} y={b.y} z={b.z} w={46} d={b.d} h={31} c={BC[b.c]} />)}{FL.filter((f) => f.y >= 335 && f.y < 640).map(F)}
        {front.filter((p) => !(p.x < 46 && p.c === 0)).map(Pk)}
        {/* kilat hentaman */}
        {Array.from({length: 4}, (_, i) => [60, 440].map((y, ln) => { const u = (t * 2 + i / 4 + ln * 0.12) % 1, q = (u - 0.55) / 0.12; if (q < 0 || q > 1) return null; const [x, yy] = I(52, y + 24, 26); return <g key={`${i}${ln}`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`translate(${x} ${yy}) rotate(${a})`} d={`M${24 + 50 * q} 0h${30 * (1 - q)}`} stroke="#ffe08a" strokeWidth={7} strokeLinecap="round" />)}</g>; }))}
        {Array.from({length: 26}, (_, i) => { const u = (t * 2 + i * 0.137) % 1, [x, y] = I(23, -240 + ((i * 211) % 870), 300 + u * 230); return <circle key={i} cx={x + 16 * wave(t, 3, i * 0.1)} cy={y} r={(3 + (i % 3) * 1.6) * (1 - u)} fill="#ffc46b" />; })}
      </svg>
    </AbsoluteFill>
  );
};
