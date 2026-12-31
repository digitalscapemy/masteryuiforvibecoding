import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Jilid buku: kuras terpisah seperti akordion, benang merah berliku pada tulang belakang mengikut jarum, kemudian buku rapat. */
const OX = 1240, OY = 830, N = 7, A = 330, B = 230;
const iso = (a: number, b: number, z: number) => [OX + (a - b) * 0.866, OY + (a + b) * 0.5 - z];
const pt = (a: number, b: number, z: number) => iso(a, b, z).map((v) => v.toFixed(1)).join(' ');
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const Slab: React.FC<{a: number; b: number; z: number; h: number; t: string; l: string; r: string; oa?: number}> = ({a, b, z, h, t, l, r}) => (
  <g strokeLinejoin="round"><path d={`M${pt(-a, b, z)}L${pt(a, b, z)}L${pt(a, b, z + h)}L${pt(-a, b, z + h)}Z`} fill={l} stroke={l} /><path d={`M${pt(a, b, z)}L${pt(a, -b, z)}L${pt(a, -b, z + h)}L${pt(a, b, z + h)}Z`} fill={r} stroke={r} /><path d={`M${pt(-a, -b, z + h)}L${pt(a, -b, z + h)}L${pt(a, b, z + h)}L${pt(-a, b, z + h)}Z`} fill={t} stroke={t} /></g>
);
const HOLES = [-250, -150, -50, 50, 150, 250];

export const M165BookSewing: React.FC = () => {
  const t = (useT() + 0.2) % 1, e = 0.5 + 0.5 * Math.cos(TAU * t), op = sm(e * 1.15), gap = op * 46, th = 30;
  const z = (i: number) => 26 + op * 44 + i * (th + gap), sew = 0.5 - 0.5 * Math.cos(TAU * t); // dijahit sambil rapat
  // laluan benang: berliku kiri-kanan naik setiap kuras, di muka tulang belakang (b = B)
  const P: number[][] = []; for (let i = 0; i < N; i++) { const hs = i % 2 ? [...HOLES].reverse() : HOLES; hs.forEach((h, k) => P.push(iso(h, B + (k % 2 ? 13 : 5), z(i) + th / 2 + (k % 2 ? -2 : 2)))); }
  const seg = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), tot = seg.reduce((a, b) => a + b, 0);
  const target = tot * (0.12 + 0.88 * sew); let acc = 0, n = 0; while (n < seg.length && acc + seg[n] < target) acc += seg[n++];
  const f = n < seg.length ? (target - acc) / seg[n] : 1, q0 = P[Math.min(n, P.length - 1)], q1 = P[Math.min(n + 1, P.length - 1)], tip = [q0[0] + (q1[0] - q0[0]) * f, q0[1] + (q1[1] - q0[1]) * f];
  const row = Math.min(N - 1, Math.floor(n / 6)), dir = row % 2 ? -1 : 1, up = Math.min(1, Math.abs(((n + f) % 6) - 5) < 1 ? 1 : 0);
  const thread = 'M' + [...P.slice(0, n + 1), tip].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
  const zt = z(N - 1) + th + 14 + op * 60;
  return (
    <AbsoluteFill style={{background: '#d8c3a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e6cc" /><stop offset="0.55" stopColor="#dfc9a3" /><stop offset="1" stopColor="#b8946a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.3" stopColor="#4a2c14" stopOpacity="0.55" /><stop offset="1" stopColor="#4a2c14" stopOpacity="0" /></radialGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a3283a" /><stop offset="1" stopColor="#6d1226" /></linearGradient>
          <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#efe2c6" /></linearGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#7d8791" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-200 + i * 260} -20L${-900 + i * 260 + 700} 1100`} stroke="#8a643c" strokeOpacity={0.1} strokeWidth={3} />)}
        <g transform="translate(1270 1010) scale(0.8) translate(-1240 -1040)">
        <ellipse cx={OX} cy={OY + 26} rx={620} ry={300} fill="url(#sh)" opacity={0.95} />
        {/* gelendong benang */}
        <g transform="translate(420 850)"><ellipse cx={18} cy={70} rx={140} ry={40} fill="url(#sh)" /><ellipse cy={56} rx={84} ry={26} fill="#7d5231" /><path d="M-56 -46V50A56 18 0 0 0 56 50V-46Z" fill="#b3202f" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M-56 ${-40 + i * 8}A56 18 0 0 0 56 ${-36 + i * 8}`} stroke={i % 2 ? '#e05561' : '#8a1322'} strokeWidth={3} fill="none" />)}<ellipse cy={-54} rx={84} ry={26} fill="#a87446" /><ellipse cy={-60} rx={84} ry={26} fill="#c9935e" /><ellipse cy={-60} rx={20} ry={7} fill="#4b2c16" /></g>
        <path d={`M470 880C560 ${960 + wave(t, 1) * 12} 640 ${880 + wave(t, 1, 0.3) * 14} 760 930S${P[0][0] - 60} ${P[0][1] + 60} ${P[0][0]} ${P[0][1]}`} stroke="#c22a38" strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* tulang penipis */}
        <g transform="translate(640 1000) rotate(-24)"><rect x={-130} y={-8} width={260} height={30} rx={15} fill="#4a2c14" opacity={0.25} /><rect x={-130} y={-18} width={260} height={30} rx={15} fill="#fbf3e2" /><path d="M-110 -10H100" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>
        {/* kulit bawah */}
        <Slab a={A + 16} b={B + 6} z={0} h={20} t="url(#lt)" l="#5c0e1f" r="#470a17" />
        {Array.from({length: N}, (_, i) => { const zz = z(i); return (
          <g key={i}>
            {gap > 2 && <path d={`M${pt(-A, B, zz - gap * 0.5)}L${pt(A, B, zz - gap * 0.5)}L${pt(A, -B, zz - gap * 0.5)}L${pt(-A, -B, zz - gap * 0.5)}Z`} fill="#6b4526" opacity={0.16} />}
            <Slab a={A} b={B} z={zz} h={th} t="url(#pg)" l="#f4e7cc" r="#dcc7a0" />
            {[7, 13, 19, 25].map((k) => <path key={k} d={`M${pt(A, B, zz + k)}L${pt(A, -B, zz + k)}`} stroke="#b3966a" strokeWidth={1.8} />)}
            <path d={`M${pt(-A, B, zz + 3)}L${pt(A, B, zz + 3)}M${pt(-A, B, zz + th - 3)}L${pt(A, B, zz + th - 3)}`} stroke="#cdb488" strokeWidth={3} />
            {HOLES.map((h) => { const [x, y] = iso(h, B, zz + th / 2); return <ellipse key={h} cx={x} cy={y} rx={4} ry={5} fill="#5b3a1e" />; })}
          </g>); })}
        <path d={thread} stroke="#5c0e1f" strokeOpacity={0.35} strokeWidth={8} fill="none" strokeLinejoin="round" transform="translate(3 6)" /><path d={thread} stroke="#c92a3a" strokeWidth={7.5} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={thread} stroke="#ff8d92" strokeWidth={2} fill="none" strokeDasharray="4 7" />
        {/* jarum */}
        <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${dir > 0 ? 46 : 226 - 60 * 0 - 40 * up * 0}) `}><path d="M-4 0L10 -6H128L166 0L128 6H10Z" fill="url(#nd)" stroke="#59636d" strokeWidth={1.5} /><ellipse cx={16} cy={0} rx={9} ry={2.6} fill="#c92a3a" /></g>
        {/* kulit atas */}
        <Slab a={A + 16} b={B + 6} z={zt} h={20} t="url(#lt)" l="#7d1429" r="#520c1b" />
        <g transform={`matrix(0.866 0.5 -0.866 0.5 ${iso(0, 0, zt + 20).join(' ')})`} fill="none" stroke="#f0c66a">
          <rect x={-A + 14} y={-B + 22} width={2 * A - 28} height={2 * B - 44} strokeWidth={6} /><rect x={-A + 32} y={-B + 40} width={2 * A - 64} height={2 * B - 80} strokeWidth={2.5} />
          <path d={`M${Array.from({length: 32}, (_, i) => { const a = i * TAU / 32, r = i % 2 ? 78 : 104; return `${(Math.cos(a) * r * 1.35).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L')}Z`} strokeWidth={4} fill="#8a1a2e" /><ellipse rx={78} ry={56} strokeWidth={3} />{Array.from({length: 8}, (_, i) => <path key={i} transform={`scale(1.35 1) rotate(${i * 45})`} d="M0 -8C-14 -22 -12 -40 0 -52C12 -40 14 -22 0 -8Z" fill="#f0c66a" stroke="none" />)}
          {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} transform={`translate(${a * (A - 32)} ${b * (B - 40)}) scale(${-a} ${-b})`} d="M0 90C50 80 60 50 50 46C80 60 90 30 110 0" strokeWidth={4} />)}
        </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
