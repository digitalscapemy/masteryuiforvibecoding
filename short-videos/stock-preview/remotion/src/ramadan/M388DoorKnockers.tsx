import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tetamu raya di pintu: dua pengetuk tembaga mengetuk bergilir pada pintu hijau berpaku, makro logam timbul. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(388);
const GR = N(90, () => ({x: r() * W, y: r() * H, l: 120 + r() * 420, o: r(), w: 1 + r() * 3}));
// ketukan: tiga ketuk pantas kiri, kemudian kanan. nilai 0 = kena pintu, 1 = terangkat
const swing = (t: number, at: number) => { let v = 0; for (const [q, h] of [[0, 1], [0.085, 0.85], [0.17, 0.95]]) { const u = (((t - at - q) % 1) + 1) % 1; if (u < 0.075) v = Math.max(v, Math.sin((u / 0.075) ** 0.75 * Math.PI) * h); else if (u < 0.14 && q === 0.17) v = Math.max(v, Math.sin(((u - 0.075) / 0.065) * Math.PI) * 0.12); } return v; };
const hits = (t: number, at: number) => [0.075, 0.16, 0.245].map((q) => (((t - at - q) % 1) + 1) % 1);
const petal = (n: number, R: number, w: number) => N(n, (i) => { const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a), P = (u: number, v: number) => `${(c * u - s * v).toFixed(1)} ${(s * u + c * v).toFixed(1)}`; return `M${P(R * 0.4, 0)}C${P(R * 0.6, w)} ${P(R * 0.88, w)} ${P(R, 0)}C${P(R * 0.88, -w)} ${P(R * 0.6, -w)} ${P(R * 0.4, 0)}Z`; }).join('');
const Knock: React.FC<{x: number; t: number; at: number; id: string}> = ({x, t, at, id}) => {
  const v = swing(t, at), th = v * 0.95, sc = Math.cos(th), up = Math.sin(th), h = hits(t, at), fl = Math.max(...h.map((u) => Math.exp(-u / 0.018)));
  const ring = (R: number, q: number) => `M${-R} ${q}A${R} ${R * 1.02} 0 1 0 ${R} ${q}`;
  return (
    <g transform={`translate(${x} 330)`}>
      {/* gelombang ketukan */}
      {h.map((u, i) => u < 0.2 ? <circle key={i} cy={372} r={40 + u * 2100} fill="none" stroke="#ffe3a8" strokeWidth={16 * (1 - u * 5)} opacity={0.42 * (1 - u * 5)} /> : null)}
      {/* plat belakang */}
      <path d={petal(12, 196, 44)} transform="translate(12 18)" fill="#04160f" opacity={0.55} /><path d={petal(12, 196, 44)} fill={`url(#b${id})`} stroke="#5c3312" strokeWidth={4} /><path d={petal(12, 176, 26)} fill="#ffdf9c" opacity={0.28} transform="translate(-4 -5)" /><circle r={132} fill={`url(#c${id})`} stroke="#5c3312" strokeWidth={5} /><circle r={132} fill="none" stroke="#ffe9b8" strokeWidth={3} transform="translate(-3 -4)" opacity={0.7} />{N(24, (i) => <g key={i} transform={`rotate(${i * 15})`}><circle cy={-112} r={8.4} fill="#8a4f1e" transform="translate(1.6 2)" /><circle cy={-112} r={7.4} fill="#f3c06a" /><circle cx={-2} cy={-114} r={2.6} fill="#fff3d0" /></g>)}<path d={petal(8, 92, 22)} fill="#a8641f" transform="translate(3 4)" /><path d={petal(8, 92, 22)} fill="#eab35a" /><path d={petal(8, 80, 11)} fill="#fff0c8" opacity={0.45} transform="translate(-2 -3)" />
      {/* plat hentakan */}
      <g transform="translate(0 372)"><circle r={42} cx={5} cy={8} fill="#04160f" opacity={0.5} /><circle r={40} fill={`url(#c${id})`} stroke="#5c3312" strokeWidth={4} /><circle r={24} fill="#ffe9b8" opacity={0.18 + 0.7 * fl} /></g>
      {/* bayang gelang pada pintu */}
      <g transform={`translate(${16 + up * 74} ${26 + up * 96}) scale(1 ${0.9 * sc + 0.1})`} opacity={0.42 - up * 0.2}><path d={ring(152, 178)} fill="none" stroke="#04160f" strokeWidth={44} strokeLinecap="round" /><circle cy={334} r={48} fill="#04160f" /></g>
      {/* gelang: berputar pada engsel atas (y=0), dekat ke kamera bila terangkat */}
      <g transform={`scale(${1 + up * 0.13} ${sc * (1 + up * 0.13)})`}>
        <path d="M-152 182C-152 80 -96 30 -40 14M152 182C152 80 96 30 40 14" stroke="#5c3312" strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M-152 182C-152 80 -96 30 -40 14M152 182C152 80 96 30 40 14" stroke={`url(#g${id})`} strokeWidth={38} fill="none" strokeLinecap="round" />
        <path d={ring(152, 178)} fill="none" stroke="#5c3312" strokeWidth={54} /><path d={ring(152, 178)} fill="none" stroke={`url(#g${id})`} strokeWidth={45} /><path d="M-168 176A168 170 0 0 0 -60 338M-158 120C-146 70 -108 40 -66 24" stroke="#fff3d0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} /><path d="M166 190A166 168 0 0 1 72 328" stroke="#6d3c14" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.55} />
        {N(11, (i) => { const a = 0.32 + (i / 10) * (Math.PI - 0.64); return Math.abs(i - 5) < 1 ? null : <g key={i} transform={`translate(${Math.cos(a) * 152} ${178 + Math.sin(a) * 154}) rotate(${(a * 180) / Math.PI})`}><path d="M-20 0L0 -11L20 0L0 11Z" fill="#8a4f1e" /><path d="M-15 -1L0 -9L13 -1L0 6Z" fill="#ffe0a0" /></g>; })}
        <g transform="translate(0 336)"><circle r={50} fill="#5c3312" /><circle r={45} fill={`url(#k${id})`} /><path transform="translate(-3 0) scale(0.27) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#7a4318" /><path transform="translate(-5 -2.4) scale(0.27) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff0c4" /></g>
      </g>
      {/* engsel kubah */}
      <circle r={48} cx={5} cy={7} fill="#5c3312" /><circle r={45} fill={`url(#k${id})`} /><circle cx={-15} cy={-17} r={11} fill="#fffbe8" opacity={0.85} />
    </g>
  );
};
export const M388DoorKnockers: React.FC = () => {
  const t = useT(), gl = wave(t, 1), hit = [...hits(t, 0.06), ...hits(t, 0.54)].reduce((a, u) => a + Math.exp(-u / 0.02) * Math.cos(u * 260), 0);
  const Defs = ({id}: {id: string}) => <><linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7cf86" /><stop offset={0.5 + gl * 0.1} stopColor="#c07f34" /><stop offset="1" stopColor="#7d481a" /></linearGradient><radialGradient id={`c${id}`} cx={0.36 + gl * 0.05} cy="0.3" r="0.85"><stop offset="0" stopColor="#ffdf9c" /><stop offset="0.55" stopColor="#cf8d3e" /><stop offset="1" stopColor="#8a4f1e" /></radialGradient><linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1="-190" y1="0" x2="190" y2="340"><stop offset="0" stopColor="#ffe2a0" /><stop offset={0.34 + gl * 0.08} stopColor="#dc9c48" /><stop offset={0.52 + gl * 0.08} stopColor="#ffd88c" /><stop offset="0.7" stopColor="#b8742c" /><stop offset="1" stopColor="#7a4318" /></linearGradient><radialGradient id={`k${id}`} cx="0.34" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff0c4" /><stop offset="0.4" stopColor="#e8ac52" /><stop offset="1" stopColor="#7d481a" /></radialGradient></>;
  return (
    <AbsoluteFill style={{background: '#123f30'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><Defs id="1" /><Defs id="2" /><linearGradient id="d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7a5c" /><stop offset="0.5" stopColor="#1a5742" /><stop offset="1" stopColor="#0b2c22" /></linearGradient><linearGradient id="lt" x1="0" y1="0" x2="1" y2="0.5"><stop offset="0" stopColor="#ffe6ae" stopOpacity="0.36" /><stop offset="0.6" stopColor="#ffe6ae" stopOpacity="0" /></linearGradient><radialGradient id="v" cx="0.4" cy="0.42" r="0.8"><stop offset="0.5" stopColor="#020c08" stopOpacity="0" /><stop offset="1" stopColor="#020c08" stopOpacity="0.66" /></radialGradient></defs>
        <g transform={`translate(${hit * 2.2} ${hit * 0.8})`}>
          <rect x={-20} y={-20} width={W + 40} height={H + 40} fill="url(#d)" />
          {/* papan */}
          {N(9, (i) => <g key={i}><rect x={i * 214 - 8} y={-20} width={6} height={H + 40} fill="#061c15" opacity={0.8} /><rect x={i * 214 - 1} y={-20} width={4} height={H + 40} fill="#5fae8c" opacity={0.45} /></g>)}{GR.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${(g.o - 0.5) * 16} ${g.l / 2} 0 ${g.l}`} stroke={g.o > 0.5 ? '#0b2c22' : '#4f9c7c'} strokeWidth={g.w} fill="none" opacity={0.42} />)}
          {/* celah tengah daun pintu */}
          <rect x={626} y={-20} width={30} height={H + 40} fill="#04120d" /><path d="M622 -20V1100M660 -20V1100" stroke="#5fae8c" strokeWidth={5} opacity={0.6} /><path d="M641 -20V1100" stroke="#ffc870" strokeWidth={8} opacity={0.75 + 0.18 * wave(t, 2)} />
          {/* jalur logam + paku */}
          {[52, 920].map((y) => <g key={y}><rect x={-20} y={y - 36} width={W + 40} height={86} fill="#04160f" opacity={0.45} transform="translate(0 14)" /><rect x={-20} y={y - 40} width={W + 40} height={84} fill="url(#b1)" /><rect x={-20} y={y - 40} width={W + 40} height={5} fill="#fff0c4" opacity={0.7} /><rect x={-20} y={y + 38} width={W + 40} height={6} fill="#5c3312" />{N(19, (i) => <g key={i} transform={`translate(${i * 107 + 8} ${y + 2})`}>{i % 2 ? <><path d="M-26 0L0 -26L26 0L0 26Z" fill="#7a4318" /><path d="M-20 -2L0 -22L18 -2L0 16Z" fill="#ffdf9c" opacity={0.75} /></> : <><circle cx={3} cy={4} r={23} fill="#5c3312" /><circle r={21} fill="url(#k1)" /></>}</g>)}</g>)}
          {/* kanan: paku berbaris bentuk bintang, ruang kosong */}
          {N(3, (q) => N(2, (p) => <g key={q + '-' + p} transform={`translate(${1390 + q * 214} ${250 + p * 460})`} opacity={0.96}>{N(8, (i) => <g key={i} transform={`translate(${Math.cos(i / 8 * TAU) * 58} ${Math.sin(i / 8 * TAU) * 58})`}><circle cx={3} cy={4} r={12} fill="#04160f" opacity={0.6} /><circle r={11} fill="url(#k1)" /></g>)}<circle cx={3} cy={4} r={20} fill="#04160f" opacity={0.6} /><circle r={18} fill="url(#k1)" /></g>))}
          <Knock x={352} t={t} at={0.06} id="1" /><Knock x={946} t={t} at={0.54} id="2" />
        </g>
        <rect width={W} height={H} fill="url(#lt)" opacity={0.85 + 0.12 * wave(t, 1, 0.2)} /><rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
