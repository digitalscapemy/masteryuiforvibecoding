import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya ukiyo-e: pipit mematuk sekoi ekor musang di tebing sungai; tangkai melentur ikut berat burung. */
const IND = '#1f3a5f', OCH = '#d9a441', PNK = '#e9a08f', PAP = '#f1e4c6', INK = '#26221f';
type P = {x: number; y: number; a: number};
const curve = (x: number, y: number, a0: number, n: number, len: number, turn: (s: number) => number): P[] => { const o: P[] = [{x, y, a: a0}]; for (let i = 1; i <= n; i++) { const a = a0 + turn(i / n), q = o[i - 1]; o.push({x: q.x + Math.cos(a) * len / n, y: q.y + Math.sin(a) * len / n, a}); } return o; };
const rib = (p: P[], w: (s: number) => number) => { const l: string[] = [], r: string[] = []; p.forEach((q, i) => { const k = w(i / (p.length - 1)); l.push(`${(q.x - Math.sin(q.a) * k).toFixed(1)} ${(q.y + Math.cos(q.a) * k).toFixed(1)}`); r.unshift(`${(q.x + Math.sin(q.a) * k).toFixed(1)} ${(q.y - Math.cos(q.a) * k).toFixed(1)}`); }); return 'M' + l.join('L') + 'L' + r.join('L') + 'Z'; };
const Millet: React.FC<{x: number; len: number; b: number; t: number; p: number; load?: number; c?: string}> = ({x, len, b, t, p, load = 0, c = OCH}) => {
  const st = curve(x, 1110, -Math.PI / 2 - b * 0.12, 44, len, (s) => (b + wave(t, 1, p) * 0.1 + load) * s ** 2.4 * 1.5);
  const hd = st.slice(27);
  return (
    <g>
      <path d={rib(st, (s) => 6.5 - 3 * s)} fill="#6f8a4c" stroke={INK} strokeWidth={2} />
      {hd.map((q, i) => { const w = 34 * Math.sin(Math.PI * (0.12 + (i / hd.length) * 0.84)) ** 0.7; return <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a * 57.3})`}>{[-1, -0.5, 0, 0.5, 1].map((e) => <path key={e} d={`M0 ${e * w}l${16} ${e * 34}`} stroke={INK} strokeWidth={1.5} opacity={0.75} />)}{[-1, -0.5, 0, 0.5, 1].map((e) => <ellipse key={e} cx={(i % 2) * 5} cy={e * w} rx={12} ry={9.5} fill={(i + Math.round(e * 2)) % 3 ? c : '#f0cf7a'} stroke={INK} strokeWidth={1.8} />)}</g>; })}
      {[0.22, 0.42].map((u, i) => { const o = st[Math.round(u * 44)], d = i ? -1 : 1, lf = curve(o.x, o.y, -Math.PI / 2 + d * 0.5, 18, 330 - i * 50, (s) => d * (1.7 + wave(t, 1, p + i * 0.3 + 0.1) * 0.14) * s * s); return <g key={i}><path d={rib(lf, (s) => 17 * Math.sin(Math.PI * (0.1 + 0.9 * s)))} fill={i ? '#4d6f4e' : '#7e9a57'} stroke={INK} strokeWidth={2.2} /><path d={'M' + lf.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('L')} stroke={INK} strokeWidth={1.4} fill="none" opacity={0.6} /></g>; })}
    </g>
  );
};
const wavesRow = (y: number, s: number, off: number) => Array.from({length: Math.ceil(2200 / (s * 2)) + 2}, (_, i) => { const x = -s * 2 + i * s * 2 + off; return [1, 0.66, 0.33].map((k) => `M${x - s * k} ${y}A${s * k} ${s * k * 0.62} 0 0 1 ${x + s * k} ${y}`).join(''); }).join('');

export const F217MilletFinch: React.FC = () => {
  const t = useT();
  const peck = Math.max(0, wave(t, 3, 0)) ** 3, load = 0.05 + peck * 0.06 + wave(t, 2, 0.2) * 0.03;
  const perch = curve(1180, 1110, -Math.PI / 2 - 0.09 * 1.1, 44, 860, (s) => (1.05 + wave(t, 1, 0.1) * 0.1 + load) * s ** 2.4 * 1.5)[26];
  return (
    <AbsoluteFill style={{background: PAP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={IND} /><stop offset="0.16" stopColor="#7d93a2" /><stop offset="0.3" stopColor={PAP} /><stop offset="0.62" stopColor="#f3d3b4" /><stop offset="0.8" stopColor={PNK} /></linearGradient>
          <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8db0b8" /><stop offset="1" stopColor={IND} /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d6684" /><stop offset="0.75" stopColor="#b8b4a8" /><stop offset="1" stopColor="#f3d3b4" /></linearGradient>
          <pattern id="gr" width="160" height="9" patternUnits="userSpaceOnUse"><path d="M0 4C40 1 90 7 160 4" stroke="#6e5638" strokeWidth={0.9} fill="none" opacity={0.2} /></pattern>
          <clipPath id="fr"><rect x={40} y={40} width={W - 80} height={H - 80} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#e6d5b0" />
        <g clipPath="url(#fr)">
          <rect width={W} height={H} fill="url(#sky)" />
          <circle cx={520} cy={330} r={92} fill="#d6513a" />
          {/* gunung */}
          <path d="M-20 720C160 640 330 420 430 384L470 396L500 380L540 400C660 470 800 640 1010 720Z" fill="url(#mt)" stroke={INK} strokeWidth={3} /><path d="M430 384L470 396L500 380L540 400L580 432L552 446L530 430L512 470L486 436L462 474L440 432L402 452L386 424Z" fill={PAP} stroke={INK} strokeWidth={2.4} />
          <path d="M800 720C980 640 1140 600 1290 624C1500 650 1700 600 1940 660V740H800Z" fill="#8fa39a" stroke={INK} strokeWidth={2.4} />
          {/* kabus berjalur */}
          {[[240, 560, 520, 1], [760, 640, 620, -1], [1360, 560, 560, 1], [120, 676, 420, -1]].map(([x, y, w, d], i) => <path key={i} transform={`translate(${wave(t, 1, i * 0.21) * 46 * d} 0)`} d={`M${x} ${y}h${w}a17 17 0 0 1 0 34h-${w * 0.3}a13 13 0 0 0 0 26h${w * 0.12}a13 13 0 0 1 0 26h-${w * 0.7}a13 13 0 0 1 0 -26h${w * 0.08}a13 13 0 0 0 0 -26h-${w * 0.2}a17 17 0 0 1 0 -34Z`} fill={PAP} opacity={0.9} />)}
          {/* sungai corak ombak */}
          <rect y={720} width={W} height={400} fill="url(#riv)" /><path d={`M0 720H${W}`} stroke={INK} strokeWidth={3} />
          {Array.from({length: 11}, (_, i) => { const s = 34 + i * 6, y = 752 + i * 34; return <path key={i} d={wavesRow(y + 10, s, ((t * (i % 2 ? 1 : 2) + (i % 2) * 0.5) % 1) * s * 2)} stroke={i % 3 === 0 ? PAP : '#dfe8dc'} strokeWidth={2 + i * 0.14} fill="none" opacity={0.72} />; })}
          {/* perahu kecil hanyut */}
          <g transform={`translate(${430 + wave(t, 1, 0.6) * 60} ${800 + wave(t, 2) * 4}) rotate(${wave(t, 2, 0.2) * 1.6})`}><path d="M-120 -8C-70 18 70 18 124 -16C100 34 -84 38 -120 -8Z" fill="#8a5a34" stroke={INK} strokeWidth={3} /><path d="M-40 6C-36 -44 44 -44 48 4Z" fill={OCH} stroke={INK} strokeWidth={3} /><path d="M-22 4C-20 -34 -8 -40 4 -42M8 5C10 -32 14 -40 18 -40" stroke={INK} strokeWidth={2} fill="none" /></g>
          {/* tebing */}
          <path d="M900 1090C1000 980 1240 960 1500 940C1700 926 1860 880 1960 860V1100H900Z" fill="#5f7a4e" stroke={INK} strokeWidth={3} />
          {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 8), x = 1000 + r() * 900, y = 1060 - (x - 900) * 0.17 + r() * 60; return <path key={i} d={`M${x} ${y}q${-4 + wave(t, 2, r()) * 5} -24 ${-10 + wave(t, 2, r()) * 8} -40M${x + 6} ${y}q4 -20 ${12 + wave(t, 2, r()) * 8} -36`} stroke={INK} strokeWidth={2.4} fill="none" />; })}
          <Millet x={1830} len={1000} b={-0.95} t={t} p={0.5} c="#c98d3c" /><Millet x={1690} len={820} b={0.8} t={t} p={0.7} /><Millet x={1500} len={1010} b={-1.05} t={t} p={0.35} />
          <Millet x={1180} len={860} b={1.05} t={t} p={0.1} load={load} />
          <Millet x={1360} len={640} b={0.9} t={t} p={0.85} c="#c98d3c" />
          {/* pipit */}
          <g transform={`translate(${perch.x} ${perch.y - 6}) rotate(${-10 + wave(t, 2, 0.2) * 2})`}>
            <path d="M-8 4L-14 -26M10 4L10 -26M-20 6H4M0 6H24" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d="M-66 -52C-120 -28 -160 -8 -196 22L-176 26L-190 40C-140 26 -90 0 -48 -20Z" fill="#6e4a34" stroke={INK} strokeWidth={3} /><path d="M-176 26C-140 8 -100 -16 -60 -34" stroke={PAP} strokeWidth={3} fill="none" />
            <path d="M-76 -56C-70 -112 -6 -140 48 -120C84 -100 80 -44 40 -24C0 -8 -60 -14 -76 -56Z" fill="#f0dfbd" stroke={INK} strokeWidth={3} />
            <path d="M-84 -60C-60 -118 -10 -124 20 -100C24 -62 -20 -34 -96 -30C-86 -40 -84 -50 -84 -60Z" fill="#9a5f3a" stroke={INK} strokeWidth={3} transform={`rotate(${Math.max(0, wave(t, 5, 0.3)) ** 4 * -10} -10 -90)`} /><path d="M-70 -56C-40 -70 -10 -84 8 -84M-78 -42C-46 -50 -20 -58 0 -70M-40 -92C-24 -98 -10 -100 4 -98" stroke={PAP} strokeWidth={5} fill="none" strokeLinecap="round" />
            <g transform={`rotate(${peck * 46 - 6} 26 -112)`}>
              <path d="M4 -96C-6 -140 24 -178 62 -172C98 -166 108 -130 88 -104C68 -82 20 -78 4 -96Z" fill="#f6ead0" stroke={INK} strokeWidth={3} /><path d="M6 -118C2 -156 30 -180 62 -172C84 -168 96 -154 98 -140C70 -146 36 -140 6 -118Z" fill="#b0503a" stroke={INK} strokeWidth={3} />
              <path d="M94 -146L134 -132L96 -118C100 -126 100 -138 94 -146Z" fill="#3a3a3a" stroke={INK} strokeWidth={2.4} /><path d="M78 -112C70 -96 84 -88 92 -100Z" fill={INK} /><circle cx={78} cy={-136} r={6.5} fill={INK} /><circle cx={80} cy={-138} r={2} fill="#fff" /><path d="M30 -122C38 -112 40 -104 34 -94" stroke={INK} strokeWidth={9} strokeLinecap="round" />
            </g>
          </g>
          {/* biji gugur */}
          {Array.from({length: 14}, (_, i) => { const r = mulberry32(i + 90), u = (t * 3 + r() * 0.4) % 1; return <circle key={i} cx={perch.x + 90 + r() * 80 + u * 20} cy={perch.y - 20 + u * u * 480} r={6 * Math.min(1, (1 - u) * 5)} fill={OCH} stroke={INK} strokeWidth={1.6} opacity={u < 0.04 ? 0 : 1} />; })}
          <rect width={W} height={H} fill="url(#gr)" />
        </g>
        <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={INK} strokeWidth={5} />
        {Array.from({length: 60}, (_, i) => { const a = i / 60 * TAU; return <circle key={i} cx={W / 2 + Math.cos(a) * 950} cy={H / 2 + Math.sin(a) * 528} r={1.6} fill="#6e5638" opacity={0.25} />; })}
      </svg>
    </AbsoluteFill>
  );
};
