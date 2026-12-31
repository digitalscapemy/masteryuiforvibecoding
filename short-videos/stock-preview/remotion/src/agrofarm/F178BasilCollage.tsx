import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas koyak: cawan siram merah menuang air pada pasu selasih di ambang tingkap. */
const tear = (pts: number[][], seed: number, amp = 5) => { const r = mulberry32(seed); let d = ''; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 26)); for (let k = 0; k < n; k++) { const u = k / n; d += `${d ? 'L' : 'M'}${(p[0] + (q[0] - p[0]) * u + (r() - 0.5) * amp).toFixed(1)} ${(p[1] + (q[1] - p[1]) * u + (r() - 0.5) * amp).toFixed(1)}`; } }); return d + 'Z'; };
const Paper: React.FC<{d: string; f: string; sh?: number; e?: string}> = ({d, f, sh = 9, e = '#fffaf0'}) => <g><path d={d} fill="#1a1c33" opacity={0.2} transform={`translate(${sh} ${sh * 1.2})`} /><path d={d} fill={e} stroke={e} strokeWidth={9} strokeLinejoin="round" /><path d={d} fill={f} /></g>;
const circ = (cx: number, cy: number, rx: number, ry: number, n = 22) => Array.from({length: n}, (_, i) => [cx + Math.cos((i / n) * TAU) * rx, cy + Math.sin((i / n) * TAU) * ry]);
const LEAF = [[0, 0], [-34, -20], [-58, -60], [-56, -104], [-30, -142], [0, -160], [30, -142], [56, -104], [58, -60], [34, -20]];
const GR = ['#2f8f4e', '#1f7340', '#58b05a', '#3fa055', '#7cc36a'];
const Leaf: React.FC<{x: number; y: number; a: number; s: number; k: number}> = ({x, y, a, s, k}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><Paper d={tear(LEAF, k + 40, 5)} f={GR[k % 5]} sh={6} e={k % 3 ? '#e8f5d8' : '#fffaf0'} /><path d="M0 -8V-142M0 -50L-30 -76M0 -50L30 -76M0 -88L-26 -112M0 -88L26 -112" stroke="#0f4d2c" strokeWidth={4.5} fill="none" opacity={0.65} strokeLinecap="round" /></g>;
const ST = [{x: -96, h: 300, b: -70}, {x: -30, h: 400, b: -20}, {x: 40, h: 360, b: 40}, {x: 104, h: 270, b: 96}];
const drops = Array.from({length: 40}, (_, i) => ({p: i / 40, x: ((i * 37) % 13) / 13 - 0.5, s: 0.7 + ((i * 17) % 7) / 12, n: 6}));
const paperDots = (() => { const r = mulberry32(90); return Array.from({length: 700}, () => ({x: r() * W, y: r() * H, r: 0.8 + r() * 1.8, l: r() > 0.5})); })();

export const F178BasilCollage: React.FC = () => {
  const t = useT(), q = 0.5 + 0.5 * Math.cos(TAU * t), pour = Math.min(1, Math.max(0, (q - 0.22) / 0.5)), pe = pour * pour * (3 - 2 * pour), can = -34 * pe + 2;
  const nod = wave(t, 6) * 2.4 * pe;
  const a = (can * Math.PI) / 180, SP = [-300, -128], cx = 1010, cy = 330, sx = cx + SP[0] * Math.cos(a) - SP[1] * Math.sin(a), sy = cy + SP[0] * Math.sin(a) + SP[1] * Math.cos(a);
  return (
    <AbsoluteFill style={{background: '#f4ead6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f4c95d" /><Paper d={tear([[-30, -30], [1950, -30], [1950, 860], [-30, 850]], 3, 8)} f="#f6efe0" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={tear([[1290 + i * 78, -20], [1318 + i * 78, -20], [1318 + i * 78, 850], [1290 + i * 78, 850]], i + 200, 4)} fill="#efe2c6" />)}
        <Paper d={tear([[96, 40], [1180, 40], [1180, 800], [96, 800]], 5, 5)} f="#ffffff" sh={12} />
        <Paper d={tear([[136, 78], [622, 78], [622, 762], [136, 762]], 6, 5)} f="#2f63d6" sh={0} /><Paper d={tear([[656, 78], [1142, 78], [1142, 762], [656, 762]], 7, 5)} f="#3a70e0" sh={0} />
        <clipPath id="w1"><path d="M136 78H622V762H136ZM656 78H1142V762H656Z" /></clipPath>
        <g clipPath="url(#w1)">
          <g transform={`rotate(${t * 30} 350 220)`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(350 220) rotate(${i * 30})`} d="M-14 -108L0 -176L14 -108Z" fill="#ffd34f" stroke="#fffaf0" strokeWidth={4} />)}</g><Paper d={tear(circ(350, 220, 92, 92), 11, 6)} f="#ffb92e" sh={5} />
          {[0, 1].map((k) => { const x = ((t + k / 2) % 1) * 1500 - 180, o = [[-120, 26], [-96, -16], [-40, -34], [-8, -74], [54, -66], [80, -30], [132, -18], [140, 26]]; return <g key={k} transform={`translate(${x} ${k ? 330 : 190})`}><Paper d={tear(o, 13 + k, 5)} f={k ? '#ffffff' : '#e8f1ff'} sh={6} /></g>; })}
          <Paper d={tear([[60, 800], [60, 610], [240, 560], [430, 620], [640, 540], [860, 600], [1080, 550], [1220, 590], [1220, 800]], 17, 7)} f="#8ec26a" sh={-4} /><Paper d={tear([[60, 800], [60, 690], [300, 660], [560, 700], [820, 640], [1220, 690], [1220, 800]], 18, 7)} f="#5aa35a" sh={-4} />
        </g>
        <Paper d={tear([[40, 786], [1250, 786], [1262, 852], [28, 852]], 21, 4)} f="#d8b98a" sh={12} />
        <Paper d={tear([[-30, 850], [1950, 846], [1950, 1110], [-30, 1110]], 22, 7)} f="#d9563f" sh={-6} />
        {Array.from({length: 13}, (_, i) => <g key={i}><Paper d={tear(circ(90 + i * 148, 975 + (i % 2) * 44, 24, 24, 12), 60 + i, 4)} f="#f6efe0" sh={3} e="#f6efe0" /></g>)}
        {/* selasih */}
        <g transform="translate(560 640)">
          {ST.map((s, i) => { const sw = wave(t, 1, i * 0.12) * 9 + nod * (i % 2 ? 2 : -2); const P = (u: number) => [s.x * 0.5 + (s.b + sw) * u * u + s.x * 0.5 * u, -s.h * u]; return (
            <g key={i}><path d={`M${P(0)}Q${P(0.5)} ${P(1)}`} stroke="#fffaf0" strokeWidth={17} fill="none" /><path d={`M${P(0)}Q${P(0.5)} ${P(1)}`} stroke="#4c8a3c" strokeWidth={10} fill="none" />
              {[0.28, 0.5, 0.72, 0.9].flatMap((u, k) => [-1, 1].map((d) => <Leaf key={`${k}${d}`} x={P(u)[0]} y={P(u)[1]} a={d * (76 - k * 11) + sw * 0.6 + nod * d} s={0.86 - k * 0.1 + (i % 2) * 0.08} k={i * 7 + k * 2 + (d > 0 ? 1 : 0)} />))}<Leaf x={P(1)[0]} y={P(1)[1] + 10} a={sw * 0.8} s={0.6} k={i + 3} /></g>
          ); })}
        </g>
        {/* air */}
        {pe > 0.01 && drops.map((p, i) => { const u = (p.p + t * p.n) % 1, x = sx - 50 - u * 60 + p.x * (50 + 66 * u), y = sy + 26 + u * u * (560 - sy) + u * 60; return y < 640 ? <path key={i} transform={`translate(${x} ${y}) scale(${p.s * pe}) rotate(12)`} d="M0 -26C13 -6 16 4 0 15C-16 4 -13 -6 0 -26Z" fill={i % 3 ? '#66b7f0' : '#d8efff'} stroke="#fffaf0" strokeWidth={4} opacity={Math.min(1, u * 12)} /> : null; })}
        <Paper d={tear([[404, 640], [716, 640], [672, 906], [448, 906]], 31, 5)} f="#c96a3e" sh={14} /><Paper d={tear([[384, 606], [736, 606], [730, 672], [390, 672]], 32, 5)} f="#e07f4e" sh={8} />
        <path d={tear([[430, 742], [688, 742], [682, 784], [436, 784]], 33, 5)} fill="#f6efe0" />{Array.from({length: 6}, (_, i) => <path key={i} d={`M${446 + i * 41} 780L${466 + i * 41} 746L${486 + i * 41} 780Z`} fill="#2f63d6" />)}
        {/* cawan siram */}
        <g transform={`translate(${cx} ${cy}) rotate(${can})`}>
          <Paper d={tear([[-110, 30], [-250, -120], [-236, -146], [-110, -50]], 34, 4)} f="#c22f3a" sh={12} /><Paper d={tear([[-226, -172], [-316, -120], [-324, -150], [-262, -196]], 35, 4)} f="#f4c95d" sh={6} />
          <path d="M120 -80C250 -120 260 80 116 84" stroke="#1a1c33" strokeWidth={34} opacity={0.18} fill="none" transform="translate(12 14)" /><path d="M120 -80C250 -120 260 80 116 84" stroke="#fffaf0" strokeWidth={42} fill="none" /><path d="M120 -80C250 -120 260 80 116 84" stroke="#c22f3a" strokeWidth={30} fill="none" />
          <Paper d={tear([[-122, -120], [122, -120], [136, 120], [-136, 120]], 36, 5)} f="#e23b46" sh={14} /><Paper d={tear(circ(0, -120, 122, 26, 18), 37, 4)} f="#a82530" sh={4} />
          <path d={tear([[-122, -20], [126, -20], [130, 26], [-126, 26]], 38, 5)} fill="#ffd9c9" />{[-84, -28, 28, 84].map((x) => <circle key={x} cx={x} cy={3} r={13} fill="#e23b46" />)}
        </g>
        {paperDots.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.l ? '#fff' : '#3a2a18'} opacity={0.14} />)}
      </svg>
    </AbsoluteFill>
  );
};
