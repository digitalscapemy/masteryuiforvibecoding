import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mesin isih optik, keratan sisi: biji meluncur di gelongsor, disinari kamera, biji rosak ditolak jet udara ke tong lain. */
const r0 = mulberry32(364), N = 54;
const SEED = Array.from({length: N}, (_, i) => ({p: i / N, bad: i % 9 === 4, o: (r0() - 0.5) * 34, r: r0() * 360, k: 1 + Math.floor(r0() * 3), s: 0.88 + r0() * 0.28}));
const K = 2; // pusingan setiap loop
/** laluan: gelongsor condong, kemudian jatuh bebas; u 0..1 */
const HITU = 0.54;
const pos = (u: number, o: number, bad: boolean) => {
  if (u < 0.34) { const v = u / 0.34, e = v * v * 0.55 + v * 0.45; return [900 + e * 330 - o * 0.55, 196 + e * 272 + o * 0.7]; }
  const v = (u - 0.34) / 0.66; let x = 1230 + v * 170 - o * 0.55 * (1 - v * 0.4), y = 468 + v * 215 + v * v * 322 + o * 0.7;
  if (bad && u > HITU) { const q = (u - HITU) / (1 - HITU); x += -40 * q - 420 * (1 - (1 - q) ** 2) * 1.0 + 0; y += 20 * q; }
  else if (u > HITU) { const q = (u - HITU) / (1 - HITU); x += 120 * q; }
  return [x, y];
};

export const F364OpticalSorter: React.FC = () => {
  const t = useT();
  const fire = SEED.reduce((m, s) => { if (!s.bad) return m; const d = ((((s.p + t * K) % 1) - HITU + 1.5) % 1) - 0.5; return Math.max(m, d > -0.02 ? Math.exp(-((d / 0.028) ** 2)) : Math.exp(-((d / 0.01) ** 2))); }, 0);
  const see = SEED.reduce((m, s) => { if (!s.bad) return m; const d = ((((s.p + t * K) % 1) - 0.44 + 1.5) % 1) - 0.5; return Math.max(m, Math.exp(-((d / 0.03) ** 2))); }, 0);
  const [hx, hy] = pos(0.44, 0, false), [jx, jy] = pos(HITU, 0, false);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.68" cy="0.5" r="0.85"><stop offset="0" stopColor="#3c1450" /><stop offset="0.5" stopColor="#1a0a2c" /><stop offset="1" stopColor="#08040f" /></radialGradient>
        <linearGradient id="me" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#57406e" /><stop offset="1" stopColor="#251436" /></linearGradient>
        <linearGradient id="be" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff4fc3" stopOpacity="0" /><stop offset="1" stopColor="#ff4fc3" stopOpacity="0.55" /></linearGradient>
        <linearGradient id="be2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#54e6ff" stopOpacity="0.55" /><stop offset="1" stopColor="#54e6ff" stopOpacity="0" /></linearGradient>
        <radialGradient id="sd" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff6c0" /><stop offset="0.45" stopColor="#ffc93c" /><stop offset="1" stopColor="#c9701a" /></radialGradient>
        <radialGradient id="bd" cx="0.35" cy="0.3"><stop offset="0" stopColor="#c79bd8" /><stop offset="0.5" stopColor="#6a3f78" /><stop offset="1" stopColor="#2c1636" /></radialGradient>
        <radialGradient id="pf"><stop offset="0" stopColor="#eaffff" stopOpacity="0.95" /><stop offset="1" stopColor="#8fefff" stopOpacity="0" /></radialGradient>
        <linearGradient id="bin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.14" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.04" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g stroke="#6a3a86" strokeWidth={2} opacity={0.32}>{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 0V1080`} />)}{Array.from({length: 10}, (_, i) => <path key={i} d={`M0 ${i * 120}H1920`} />)}</g>
      {/* rangka mesin */}
      <path d="M760 60H1770V990H760Z" fill="#12071f" opacity={0.6} /><path d="M760 60H1770V990H760Z" fill="none" stroke="#a35cd0" strokeWidth={4} opacity={0.7} />
      {[[778, 78], [1752, 78], [778, 972], [1752, 972]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill="#a35cd0" />)}
      {/* corong */}
      <path d="M790 -20H1050L985 128H880Z" fill="url(#me)" stroke="#c98bff" strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 40}, (_, i) => { const y = 8 + Math.floor(i / 8) * 24, w = 104 - y * 0.42, x = 922 + ((i % 8) / 7 - 0.5) * 2 * w; return <ellipse key={i} cx={x} cy={y + wave(t, 6, i * 0.31) * 2.4} rx={16} ry={12} fill="url(#sd)" transform={`rotate(${i * 47} ${x} ${y})`} />; })}
      {/* gelongsor bergetar */}
      <g transform={`translate(${wave(t, 20) * 1.6} ${wave(t, 20, 0.25) * 1.2})`}><path d="M842 176L1206 474L1190 494L826 196Z" fill="url(#me)" stroke="#c98bff" strokeWidth={4} strokeLinejoin="round" /><path d="M854 182L1204 470" stroke="#ffb2ec" strokeWidth={4} opacity={0.8} />
        <rect x={930} y={330} width={92} height={64} rx={8} fill="#2b1840" stroke="#c98bff" strokeWidth={4} transform="rotate(39 976 362)" />{[0, 1, 2].map((k) => <path key={k} d={`M${918 - k * 14} ${392 + k * 10}q-16 -20 6 -34`} stroke="#c98bff" strokeWidth={4} fill="none" opacity={0.4 + 0.5 * wave(t, 6, k * 0.2)} strokeLinecap="round" />)}</g>
      {/* kamera kiri + lampu kanan */}
      <path d={`M1010 ${hy + 10}L${hx + 8} ${hy - 70}V${hy + 82}Z`} fill="url(#be)" opacity={0.6 + 0.4 * see} /><path d={`M1590 ${hy + 10}L${hx + 8} ${hy - 80}V${hy + 92}Z`} fill="url(#be2)" />
      <g transform={`translate(880 ${hy + 10})`}><rect x={-90} y={-52} width={150} height={104} rx={14} fill="url(#me)" stroke="#ff4fc3" strokeWidth={5} /><path d="M60 -34H112L124 -46V46L112 34H60Z" fill="#2b1840" stroke="#ff4fc3" strokeWidth={5} strokeLinejoin="round" /><ellipse cx={122} rx={9} ry={40} fill="#ffb2ec" /><circle cx={-60} cy={-24} r={8} fill={see > 0.4 ? '#ff5a5a' : '#6dffb0'} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-66 + k * 26} y={6} width={16} height={26} fill="#ff4fc3" opacity={0.25 + 0.6 * Math.max(0, wave(t, 4, -k * 0.16))} />)}</g>
      <g transform={`translate(1640 ${hy + 10})`}><rect x={-44} y={-92} width={92} height={184} rx={14} fill="url(#me)" stroke="#54e6ff" strokeWidth={5} />{[-66, -38, -10, 18, 46].map((y) => <rect key={y} x={-54} y={y} width={18} height={20} rx={5} fill="#d5fbff" />)}</g>
      <path d={`M${hx + 8} ${hy - 84}V${hy + 96}`} stroke="#fff" strokeWidth={3} strokeDasharray="10 9" opacity={0.7} />
      {/* jet udara (dari kanan) */}
      <g transform={`translate(${jx + 58} ${jy + 10})`}>
        <g opacity={fire}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={-20 - k * 42} cy={k * 5 - 6} rx={48} ry={15 + k * 11} fill="url(#pf)" />)}</g>
        <path d="M0 -10L46 -26H190V26H46L0 10Z" fill="url(#me)" stroke="#54e6ff" strokeWidth={5} strokeLinejoin="round" /><path d="M190 0H254" stroke="#54e6ff" strokeWidth={14} /><path d="M190 0H254" stroke="#12071f" strokeWidth={5} strokeDasharray="12 9" strokeDashoffset={t * 21 * 20} />{[80, 116, 152].map((x) => <circle key={x} cx={x} cy={0} r={8} fill="#54e6ff" opacity={0.35 + 0.65 * fire} />)}
      </g>
      {/* tong */}
      {[[960, '#c58bff'], [1500, '#ffc93c']].map(([x, c], i) => <g key={i} transform={`translate(${x} 0)`}><path d={i ? 'M-150 880H190L160 1060H-120Z' : 'M-140 880H170L140 1060H-110Z'} fill="url(#bin)" stroke={c as string} strokeWidth={5} strokeLinejoin="round" />{Array.from({length: i ? 44 : 20}, (_, k) => { const n = i ? 11 : 9, q = Math.floor(k / n), xx = -98 + (k % n) * 25 + (q % 2) * 12 + (i ? 0 : 6), yy = 1040 - q * 22; return <ellipse key={k} cx={xx} cy={yy} rx={16} ry={12} transform={`rotate(${k * 53} ${xx} ${yy})`} fill={i ? 'url(#sd)' : 'url(#bd)'} />; })}</g>)}
      {/* biji */}
      {SEED.map((s, i) => {
        const u = (s.p + t * K) % 1, [x, y] = pos(u, s.o, s.bad), z = Math.min(1, u / 0.04, (1 - u) / 0.05), spin = s.r + u * 360 * s.k * (u > 0.34 ? 1 : 0.4), lit = Math.exp(-(((u - 0.44) / 0.035) ** 2));
        return <g key={i} transform={`translate(${x} ${y}) rotate(${spin}) scale(${s.s * z * 1.15})`}><path d="M-19 0C-19 -13 -4 -16 10 -12C22 -8 23 8 10 12C-4 16 -19 13 -19 0Z" fill={s.bad ? 'url(#bd)' : 'url(#sd)'} />{s.bad ? <><path d="M-6 -6l7 5l-4 6M6 2l6 4" stroke="#170a1e" strokeWidth={2.6} fill="none" /></> : <path d="M-15 0C-12 -4 -8 -4 -5 0C-8 4 -12 4 -15 0Z" fill="#fff3c4" opacity={0.85} />}{lit > 0.05 && <circle r={26} fill="none" stroke={s.bad ? '#ff3d6e' : '#6dffb0'} strokeWidth={4} opacity={lit} />}</g>;
      })}
      <path d="M1218 1080V842L1236 812L1254 842V1080Z" fill="url(#me)" stroke="#c98bff" strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};
