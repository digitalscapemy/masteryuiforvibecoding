import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Isometrik: rak pasar raya; gelombang kosong menyapu dari kanan ke kiri, barang lesap satu demi satu kemudian diisi semula. */
const O = {x: 900, y: 430}, C = 0.866, r = mulberry32(68);
const P = (x: number, y: number, z: number) => `${(O.x + (x - y) * C).toFixed(1)},${(O.y + (x + y) * 0.5 - z).toFixed(1)}`;
const pg = (...q: number[][]) => q.map((a) => P(a[0], a[1], a[2])).join(' ');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z, w, d, h, c}) => <g strokeWidth={1.2} strokeLinejoin="round"><polygon points={pg([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} stroke={c[1]} /><polygon points={pg([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} stroke={c[2]} /><polygon points={pg([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} stroke={c[0]} /></g>;
const PAL = [['#ffb3c1', '#f77f98', '#d65a78'], ['#ffe08a', '#f7c145', '#d99a20'], ['#a8e6cf', '#5cc9a0', '#38a37c'], ['#a9d3ff', '#61a8f0', '#3f83cc'], ['#d6bbff', '#a77cf0', '#8257cf'], ['#ffc9a3', '#fb9a5e', '#da763a']];
const LV = [70, 210, 350, 490], NX = 11;
const IT = LV.flatMap((z, l) => Array.from({length: NX}, (_, i) => { const k = Math.floor(r() * 4); return {l, i, z, k, c: PAL[(i + l * 2 + Math.floor(r() * 2)) % 6], h: 62 + r() * 36, o: (NX - 1 - i) / NX + (r() - 0.5) * 0.18 + l * 0.03}; }));
const WHT = ['#ffffff', '#e2e8f1', '#c3cddd'], MET = ['#f7f9fc', '#cfd8e6', '#a9b6ca'];
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const W168ShelfEmptying: React.FC = () => {
  const t = (useT() + 0.36) % 1, X0 = -520, WD = 1060, DP = 130;
  const lvl = (o: number) => { const a = 0.06 + Math.max(0, o) * 0.42, b = 0.66 + Math.max(0, 1 - o) * 0.26; return {out: ss(a, a + 0.05, t), in: ss(b, b + 0.05, t)}; };
  return (
    <AbsoluteFill style={{background: '#e9eff8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8fbff" /><stop offset=".6" stopColor="#e1e9f5" /><stop offset="1" stopColor="#c3cfe3" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 24}, (_, i) => <polygon key={i} points={pg([-1500, -1000 + i * 150, 0], [1700, -1000 + i * 150, 0], [1700, -996 + i * 150, 0], [-1500, -996 + i * 150, 0])} fill="#b5c3da" opacity={0.4} />)}{Array.from({length: 24}, (_, i) => <polygon key={i} points={pg([-1500 + i * 150, -1000, 0], [-1496 + i * 150, -1000, 0], [-1496 + i * 150, 2000, 0], [-1500 + i * 150, 2000, 0])} fill="#b5c3da" opacity={0.4} />)}
        <g transform="translate(1180 560) scale(.8) translate(-890 -275)">
          <polygon points={pg([X0 - 20, 40, 0], [X0 + WD + 20, 40, 0], [X0 + WD + 120, DP + 200, 0], [X0 + 60, DP + 200, 0])} fill="#8fa3c4" opacity={0.35} />
          <Box x={X0} y={-20} z={0} w={WD} d={20} h={660} c={WHT} /><polygon points={pg([X0, 0.5, 60], [X0 + WD, 0.5, 60], [X0 + WD, 0.5, 640], [X0, 0.5, 640])} fill="#d3dcea" />{Array.from({length: 34}, (_, i) => <polygon key={i} points={pg([X0 + 16 + i * 31, 1, 74], [X0 + 20 + i * 31, 1, 74], [X0 + 20 + i * 31, 1, 636], [X0 + 16 + i * 31, 1, 636])} fill="#bcc8db" opacity={0.6} />)}
          <Box x={X0} y={0} z={0} w={WD} d={DP + 16} h={40} c={MET} /><Box x={X0} y={0} z={40} w={26} d={DP} h={600} c={MET} />
          {LV.map((z, l) => <g key={l}><Box x={X0 + 26} y={0} z={z - 16} w={WD - 52} d={DP} h={14} c={WHT} />
            {IT.filter((q) => q.l === l).map((q) => { const v = lvl(q.o), out = v.out * (1 - v.in), x = X0 + 52 + q.i * 88, fall = v.in > 0 ? (1 - v.in) : 0, sl = v.in > 0 ? 0 : v.out, k = v.in > 0 ? Math.min(1, v.in * 1.6) : 1 - v.out; if (out > 0.985) return null; const zz = z + fall * 60, yy = 22 + sl * 90, sc = Math.max(0.02, k), h = q.h * sc, w = 66 * (0.4 + 0.6 * sc), xx = x + (66 - w) / 2; return <g key={q.i} opacity={Math.min(1, k * 2.5)}>
              <polygon points={pg([xx + 4, yy + 6, z], [xx + w + 12, yy + 6, z], [xx + w + 12, yy + 84, z], [xx + 4, yy + 84, z])} fill="#6f84a8" opacity={0.3 * k} />
              {q.k === 0 ? <><Box x={xx} y={yy} z={zz} w={w} d={72} h={h} c={q.c} /><polygon points={pg([xx + 10, yy + 72.5, zz + h * 0.35], [xx + w - 10, yy + 72.5, zz + h * 0.35], [xx + w - 10, yy + 72.5, zz + h * 0.72], [xx + 10, yy + 72.5, zz + h * 0.72])} fill="#fff" opacity={0.85} /></>
                : q.k === 1 ? <><Box x={xx + 2} y={yy + 6} z={zz} w={w - 4} d={62} h={h * 0.46} c={q.c} /><Box x={xx + 6} y={yy + 10} z={zz + h * 0.48} w={w - 12} d={54} h={h * 0.44} c={PAL[(q.i + 3) % 6]} /></>
                : q.k === 2 ? [0, 1].map((m) => <g key={m}><Box x={xx + m * w * 0.52} y={yy + 28} z={zz} w={w * 0.42} d={34} h={h * 0.8} c={q.c} /><Box x={xx + m * w * 0.52 + w * 0.12} y={yy + 38} z={zz + h * 0.8} w={w * 0.18} d={14} h={h * 0.2} c={WHT} /></g>)
                : <><Box x={xx} y={yy + 4} z={zz} w={w} d={68} h={h * 0.9} c={WHT} /><polygon points={pg([xx, yy + 72.5, zz + h * 0.2], [xx + w, yy + 72.5, zz + h * 0.2], [xx + w, yy + 72.5, zz + h * 0.6], [xx, yy + 72.5, zz + h * 0.6])} fill={q.c[1]} /><polygon points={pg([xx + w + 0.5, yy + 4, zz + h * 0.2], [xx + w + 0.5, yy + 72, zz + h * 0.2], [xx + w + 0.5, yy + 72, zz + h * 0.6], [xx + w + 0.5, yy + 4, zz + h * 0.6])} fill={q.c[2]} /></>}</g>; })}
            <polygon points={pg([X0 + 26, DP + 1, z - 26], [X0 + WD - 26, DP + 1, z - 26], [X0 + WD - 26, DP + 1, z + 2], [X0 + 26, DP + 1, z + 2])} fill="#f4576b" />{Array.from({length: NX}, (_, i) => <polygon key={i} points={pg([X0 + 60 + i * 88, DP + 2, z - 22], [X0 + 108 + i * 88, DP + 2, z - 22], [X0 + 108 + i * 88, DP + 2, z - 2], [X0 + 60 + i * 88, DP + 2, z - 2])} fill="#fff" />)}</g>)}
          <Box x={X0 + WD - 26} y={0} z={40} w={26} d={DP} h={600} c={MET} /><Box x={X0} y={-20} z={640} w={WD} d={DP + 30} h={36} c={['#ff8494', '#f4576b', '#cf3a50']} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
