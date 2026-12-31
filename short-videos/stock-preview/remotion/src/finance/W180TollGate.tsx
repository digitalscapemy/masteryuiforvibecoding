import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik: kereta berhenti di pondok tol, syiling masuk, palang naik, kereta jalan; satu kereta setiap kitar. */
const O = {x: 900, y: 500}, C = 0.866, r = mulberry32(22);
const P = (x: number, y: number, z = 0) => `${(O.x + (x - y) * C).toFixed(1)},${(O.y + (x + y) * 0.5 - z).toFixed(1)}`, pg = (...q: number[][]) => q.map((a) => P(a[0], a[1], a[2] ?? 0)).join(' ');
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => <g strokeWidth={1.3} strokeLinejoin="round"><polygon points={pg([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} stroke={c[1]} /><polygon points={pg([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} stroke={c[2]} /><polygon points={pg([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} stroke={c[0]} /></g>;
const CARS = [['#ff6b5e', '#dd4638', '#b23127'], ['#5aa9f5', '#3582d6', '#2362ab'], ['#ffd34d', '#eab021', '#bd8710'], ['#f3f5fa', '#cfd6e4', '#a5b0c6']], WH = ['#ffffff', '#e4e9f0', '#c4cddb'], YE = ['#ffd84a', '#efb11d', '#c4870c'], DK = ['#4a5268', '#343b4e', '#232938'], GL = ['#bfe6fa', '#8cc6e6', '#6aa9cf'];
const TREE = Array.from({length: 13}, (_, i) => ({x: -980 + i * 165 + r() * 50, y: i % 2 ? -330 - r() * 170 : -460 - r() * 120, s: 0.8 + r() * 0.5}));
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const W180TollGate: React.FC = () => {
  const t = useT(), K = 4, s = t * K, n = Math.floor(s), u = s - n, mv = ss(0.5, 1, u), up = ss(0.36, 0.5, u) * (1 - ss(0.8, 0.94, u)), SP = 480, coin = u < 0.34 ? u / 0.34 : -1;
  const Car: React.FC<{i: number}> = ({i}) => { const x = -300 + (i - 3) * SP + mv * SP, c = CARS[(((n - i) % K) + K) % K]; if (x < -1300 || x > 1200) return null; const y = 26; return <g><polygon points={pg([x - 6, y + 10], [x + 236, y + 10], [x + 246, y + 128], [x + 4, y + 128])} fill="#1d2330" opacity={0.4} /><Box x={x} y={y} z={16} w={230} d={104} h={42} c={c} /><polygon points={pg([x + 230.5, y + 12, 34], [x + 230.5, y + 32, 34], [x + 230.5, y + 32, 48], [x + 230.5, y + 12, 48])} fill="#fff6c4" /><polygon points={pg([x + 230.5, y + 72, 34], [x + 230.5, y + 92, 34], [x + 230.5, y + 92, 48], [x + 230.5, y + 72, 48])} fill="#fff6c4" /><Box x={x + 40} y={y + 8} z={58} w={136} d={88} h={36} c={GL} /><Box x={x + 36} y={y + 6} z={94} w={142} d={92} h={7} c={c} /><polygon points={pg([x + 104, y + 96.5, 58], [x + 112, y + 96.5, 58], [x + 112, y + 96.5, 94], [x + 104, y + 96.5, 94])} fill={c[1]} />{[44, 180].map((w) => { const q = P(x + w, y + 105, 20).split(',').map(Number); return <g key={w}><ellipse cx={q[0]} cy={q[1]} rx={19} ry={23} fill="#1d2330" /><ellipse cx={q[0]} cy={q[1]} rx={10} ry={12} fill="#c4cddb" /></g>; })}</g>; };
  const cars = [7, 6, 5, 4, 3, 2, 1, 0].map((k) => 7 - k); // jauh (x kecil) dahulu
  const bz = 74, ang = up * 1.35, L = 226, tip = (q: number) => [96, 176 - Math.cos(ang) * q, bz + Math.sin(ang) * q];
  return (
    <AbsoluteFill style={{background: '#8fd0a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b3e3b6" /><stop offset=".6" stopColor="#86cb97" /><stop offset="1" stopColor="#58a878" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <polygon points={pg([-1600, -210], [1500, -210], [1500, 200], [-1600, 200])} fill="#7c8597" /><polygon points={pg([-1600, -222], [1500, -222], [1500, -200], [-1600, -200])} fill="#f3f5fa" /><polygon points={pg([-1600, 190], [1500, 190], [1500, 212], [-1600, 212])} fill="#f3f5fa" />
        {Array.from({length: 20}, (_, i) => <polygon key={i} points={pg([-1560 + i * 156, -108], [-1480 + i * 156, -108], [-1480 + i * 156, -98], [-1560 + i * 156, -98])} fill="#fff" opacity={0.9} />)}
        {TREE.map((q, i) => { const p = P(q.x, q.y).split(',').map(Number); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${q.s})`}><ellipse cx={20} cy={8} rx={54} ry={20} fill="#2f6e4c" opacity={0.35} /><rect x={-7} y={-40} width={14} height={44} fill="#8a5a38" /><g transform={`rotate(${wave(t, 1, i * 0.1) * 1.6} 0 -30)`}><path d="M0 -190L54 -46C30 -26 -30 -26 -54 -46Z" fill="#3f9a66" /><path d="M0 -190L54 -46C38 -34 18 -31 0 -31Z" fill="#2c7a4e" /></g></g>; })}
        {/* lorong bertentangan: lori kecil melintas */}
        {[0, 0.5].map((o) => { const v = (t * 2 + o) % 1, x = 1500 - v * 3000; return <g key={o}><polygon points={pg([x, -186], [x + 300, -186], [x + 300, -88], [x, -88])} fill="#1d2330" opacity={0.3} /><Box x={x + 76} y={-190} z={18} w={220} d={84} h={112} c={o ? ['#ffb07a', '#f08648', '#c9652c'] : WH} /><Box x={x} y={-186} z={18} w={70} d={78} h={74} c={o ? CARS[1] : CARS[0]} /><polygon points={pg([x + 8, -107.5, 54], [x + 50, -107.5, 54], [x + 50, -107.5, 86], [x + 8, -107.5, 86])} fill={GL[1]} />{[40, 220].map((w) => { const q = P(x + w, -105, 18).split(',').map(Number); return <ellipse key={w} cx={q[0]} cy={q[1]} rx={18} ry={22} fill="#1d2330" />; })}</g>; })}
        {/* pulau tengah + pondok */}
        <Box x={-190} y={-66} w={360} d={64} h={16} c={YE} />{Array.from({length: 9}, (_, i) => <polygon key={i} points={pg([-186 + i * 40, -1.5, 0], [-166 + i * 40, -1.5, 0], [-158 + i * 40, -1.5, 16], [-178 + i * 40, -1.5, 16])} fill="#232938" />)}
        <Box x={-120} y={-62} z={16} w={150} d={56} h={64} c={WH} /><Box x={-116} y={-58} z={80} w={142} d={48} h={62} c={GL} />{[-120, -48, 24].map((x) => <Box key={x} x={x} y={-12} z={80} w={7} d={7} h={62} c={WH} />)}
        {/* bumbung */}
        <Box x={-190} y={-230} z={0} w={26} d={26} h={210} c={DK} /><Box x={120} y={-230} z={0} w={26} d={26} h={210} c={DK} />
        {cars.map((i) => i < 4 ? <Car key={i} i={i} /> : null)}
        <Box x={-190} y={174} z={0} w={26} d={26} h={210} c={DK} />
        {/* palang */}
        <Box x={76} y={166} w={42} d={42} h={92} c={['#ff7a6b', '#e54a46', '#b9303a']} /><g strokeLinecap="round" fill="none">{(() => { const a = P(tip(0)[0], tip(0)[1], tip(0)[2]), b = P(tip(L)[0], tip(L)[1], tip(L)[2]); return <><path d={`M${a}L${b}`} stroke="#fff" strokeWidth={17} /><path d={`M${a}L${b}`} stroke="#e54a46" strokeWidth={17} strokeDasharray="30 30" strokeLinecap="butt" /></>; })()}</g>
        {cars.map((i) => i >= 4 ? <Car key={i} i={i} /> : null)}
        <g transform="translate(0 0)"><Box x={-200} y={-240} z={210} w={360} d={450} h={34} c={['#4fc08a', '#2f9a68', '#217a50']} /><polygon points={pg([-200, 210.5, 214], [160, 210.5, 214], [160, 210.5, 240], [-200, 210.5, 240])} fill="#e9f7ee" />{Array.from({length: 6}, (_, i) => <polygon key={i} points={pg([-180 + i * 58, 211, 218], [-146 + i * 58, 211, 218], [-134 + i * 58, 211, 227], [-146 + i * 58, 211, 236], [-180 + i * 58, 211, 236], [-168 + i * 58, 211, 227])} fill={((t * 12 - i / 6) % 1 + 1) % 1 > 0.5 ? '#ffb11d' : '#c7e9d5'} />)}<Box x={-150} y={-190} z={244} w={110} d={110} h={16} c={WH} /></g>
        {/* lampu isyarat + syiling */}
        <Box x={122} y={180} w={16} d={16} h={150} c={DK} /><Box x={114} y={172} z={150} w={34} d={30} h={64} c={DK} />{(() => { const p = P(122, 203, 166).split(',').map(Number), q = P(122, 203, 196).split(',').map(Number); return <><circle cx={q[0] + 10} cy={q[1] + 4} r={11} fill={up > 0.5 ? '#5a2a2a' : '#ff4a42'} /><circle cx={p[0] + 10} cy={p[1] + 4} r={11} fill={up > 0.5 ? '#4dff9a' : '#23493a'} /></>; })()}
        {coin >= 0 && (() => { const a = P(-160, 60, 330).split(',').map(Number), b = P(-60, 0, 260).split(',').map(Number), x = a[0] + (b[0] - a[0]) * coin, y = a[1] + (b[1] - a[1]) * coin - Math.sin(Math.PI * coin) * 130; return <g transform={`translate(${x} ${y}) scale(${Math.min(1, coin * 6, (1 - coin) * 6) * (0.3 + 0.7 * Math.abs(Math.cos(coin * 9)))} ${Math.min(1, coin * 6, (1 - coin) * 6)})`}><circle r={36} fill="#ffcf3d" stroke="#b87a0c" strokeWidth={6} /><circle r={21} fill="none" stroke="#b87a0c" strokeWidth={5} /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
