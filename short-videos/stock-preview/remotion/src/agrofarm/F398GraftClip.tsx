import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lakaran pensel botani: batang atas turun ke batang bawah, klip silikon menutup, pucuk baharu membuka. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
const INK = '#4a4640';
/** garis pensel: beberapa lintasan sedikit tersasar */
const Pen: React.FC<{d: string; w?: number; o?: number; c?: string}> = ({d, w = 3, o = 0.8, c = INK}) => <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round"><path d={d} strokeWidth={w} opacity={o} /><path d={d} strokeWidth={w * 0.55} opacity={o * 0.6} transform="translate(1.8 -1.6)" /><path d={d} strokeWidth={w * 0.4} opacity={o * 0.45} transform="translate(-2.2 1.4) rotate(0.12)" /></g>;
const r0 = mulberry32(398);
const hatch = (x: number, y: number, w: number, h: number, a: number, n: number, seed: number) => { const r = mulberry32(seed); let d = ''; for (let i = 0; i < n; i++) { const px = x + r() * w, py = y + r() * h, l = 9 + r() * 20; d += `M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`; } return d; };
const LEAF = 'M0 0C-20 -20 -58 -34 -66 -74C-84 -86 -74 -112 -60 -118C-66 -146 -40 -166 -26 -168C-22 -196 -8 -214 0 -232C10 -214 24 -194 28 -166C44 -164 68 -144 62 -116C78 -108 84 -84 68 -72C58 -34 20 -20 0 0Z';
const LH = Array.from({length: 26}, () => { const u = r0(), s = r0() > 0.5 ? 1 : -1, y = -22 - u * 180, m = 56 * Math.sin(Math.PI * Math.min(1, (u * 0.9 + 0.1))); return `M${s * m * 0.25} ${y}l${s * m * 0.6} ${-14 - r0() * 12}`; }).join('');
const Leaf: React.FC<{x: number; y: number; a: number; s: number; f?: string}> = ({x, y, a, s, f = '#8db36a'}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={LEAF} fill={f} opacity={0.62} transform="translate(4 3)" /><path d={LEAF} fill="#d9e6b2" opacity={0.35} transform="scale(0.72) translate(-10 -26)" /><path d={LH} stroke="#3d5a34" strokeWidth={2} opacity={0.5} fill="none" strokeLinecap="round" /><Pen d={LEAF} w={3.2} c="#3d4a34" /><Pen d="M0 0C2 -80 -2 -160 0 -220M0 -44L-40 -78M0 -44L42 -76M0 -92L-44 -120M0 -92L46 -118M0 -138L-22 -160M0 -138L26 -158" w={2.2} c="#3d4a34" o={0.65} /></g>;
const FIB = Array.from({length: 520}, () => ({x: r0() * W, y: r0() * H, a: r0() * TAU, l: 4 + r0() * 14}));

export const F398GraftClip: React.FC = () => {
  const t = useT(), join = ss(0.04, 0.24, t) - ss(0.86, 1, t), clip = ss(0.24, 0.36, t) - ss(0.76, 0.86, t), grow = ss(0.36, 0.6, t) - ss(0.68, 0.8, t);
  const X = 700, Y = 590, up = (1 - join) * 128, oc = (1 - clip) * 26;
  const heal = grow;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="pp" cx="0.5" cy="0.42" r="0.85"><stop offset="0" stopColor="#fbf8ef" /><stop offset="1" stopColor="#e4dcc6" /></radialGradient><linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c8d79a" /><stop offset="0.45" stopColor="#a4bf74" /><stop offset="1" stopColor="#7a9850" /></linearGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#pp)" />
      {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke={i % 2 ? '#a89c7e' : '#fff'} strokeWidth={1.2} opacity={0.28} />)}
      {/* garis panduan */}
      <g opacity={0.35}><Pen d={`M${X} 40V1040`} w={1.6} /><Pen d={`M330 ${Y}H1080`} w={1.6} /><circle cx={X} cy={Y} r={250} fill="none" stroke={INK} strokeWidth={1.8} strokeDasharray="11 9" transform={`rotate(${t * 60} ${X} ${Y})`} /></g>
      {/* batang bawah + akar + pasu */}
      <path d={`M${X - 30} ${Y - 30}L${X + 30} ${Y + 34}V930H${X - 34}Z`} fill="url(#st)" opacity={0.85} /><path d={hatch(X + 2, Y + 50, 20, 280, 1.2, 64, 5)} stroke="#4d6a36" strokeWidth={2.2} opacity={0.6} /><Pen d={`M${X - 30} ${Y - 30}L${X + 30} ${Y + 34}V930M${X - 30} ${Y - 30}C${X - 34} 720 ${X - 28} 830 ${X - 34} 930`} w={4} c="#3d4a34" />
      <path d={`M${X - 26} ${Y - 26}L${X + 28} ${Y + 32}`} stroke="#eaf3c6" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
      <Leaf x={X - 30} y={790} a={-98 + wave(t, 1) * 2} s={0.84} f="#9dbd76" /><Leaf x={X + 29} y={840} a={92 + wave(t, 1, 0.3) * 2} s={0.8} f="#8db36a" />
      <path d={`M${X - 170} 936H${X + 170}L${X + 136} 1100H${X - 136}Z`} fill="#c98a62" opacity={0.6} /><path d={`M${X - 190} 906H${X + 190}V950H${X - 190}Z`} fill="#d69a72" opacity={0.7} /><Pen d={`M${X - 190} 906H${X + 190}V950H${X - 190}ZM${X - 170} 950L${X - 140} 1090M${X + 170} 950L${X + 140} 1090`} w={3.8} /><path d={hatch(X + 40, 960, 100, 120, 1.9, 60, 8) + hatch(X - 180, 912, 360, 26, 0.4, 46, 9)} stroke="#6b3f26" strokeWidth={2.2} opacity={0.5} />
      {/* batang atas (skion) */}
      <g transform={`translate(${up * 0.35} ${-up}) rotate(${(1 - join) * 5} ${X} ${Y})`}>
        <path d={`M${X - 30} ${Y - 38}L${X + 30} ${Y + 26}C${X + 34} 480 ${X + 20} 380 ${X + 12} 280L${X - 14} 280C${X - 24} 380 ${X - 34} 480 ${X - 30} ${Y - 38}Z`} fill="url(#st)" opacity={0.85} /><path d={hatch(X - 2, 320, 20, 220, 1.2, 48, 6)} stroke="#4d6a36" strokeWidth={2.2} opacity={0.6} />
        <Pen d={`M${X - 14} 280C${X - 24} 380 ${X - 34} 480 ${X - 30} ${Y - 38}L${X + 30} ${Y + 26}C${X + 34} 480 ${X + 20} 380 ${X + 12} 280`} w={4} c="#3d4a34" />
        <Leaf x={X - 26} y={440} a={-78 + wave(t, 1, 0.1) * 2} s={0.95 + grow * 0.12} /><Leaf x={X + 24} y={400} a={70 + wave(t, 1, 0.5) * 2} s={0.98 + grow * 0.12} f="#7fa85c" />
        {[[-58, 0.56], [54, 0.6], [-20, 0.66], [20, 0.56]].map(([a, s], i) => <Leaf key={i} x={X} y={286} a={a * (0.45 + 0.75 * grow) + wave(t, 1, i * 0.2) * 2} s={s * (0.5 + 0.75 * grow)} f={i % 2 ? '#b5d07c' : '#a3c46c'} />)}
      </g>
      {/* cahaya penyembuhan di sambungan */}
      <circle cx={X} cy={Y} r={170} fill="url(#gw)" opacity={heal * (0.65 + 0.2 * wave(t, 4))} />
      {[0, 1, 2, 3, 4, 5].map((k) => { const u = (t * 5 + k / 6) % 1; return <path key={k} d={`M${X - 12 + (k % 3) * 12} ${Y + 150 - u * 300}v-16`} stroke="#3f8fc0" strokeWidth={6} strokeLinecap="round" opacity={Math.sin(Math.PI * u) * heal} />; })}
      {/* klip: dua rahang */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${X + d * (oc * 1.6 + (1 - join) * 26)} ${Y}) rotate(${d * oc * 0.55}) scale(${d} 1)`}>
          <path d="M4 -76C40 -80 56 -60 56 -34V34C56 60 40 80 4 76V52C24 54 32 44 32 28V-28C32 -44 24 -54 4 -52Z" fill="#e9785a" opacity={0.75} /><path d="M54 -22L118 -52C130 -56 136 -40 126 -34L78 0L126 34C136 40 130 56 118 52L54 22Z" fill="#e9785a" opacity={0.7} /><path d={hatch(36, -60, 16, 116, 1.1, 26, 12) + hatch(66, -34, 44, 60, 0.7, 18, 13)} stroke="#8f3320" strokeWidth={2.2} opacity={0.6} />
          <Pen d="M4 -76C40 -80 56 -60 56 -34V34C56 60 40 80 4 76V52C24 54 32 44 32 28V-28C32 -44 24 -54 4 -52ZM54 -22L118 -52C130 -56 136 -40 126 -34L78 0L126 34C136 40 130 56 118 52L54 22" w={3.6} c="#5a2a20" />
        </g>
      ))}
      {/* pensel di meja */}
      <g transform={`translate(1290 190) rotate(${24 + wave(t, 1) * 0.6})`}><path d="M12 22H470V52H12Z" fill="#6b5f48" opacity={0.2} /><path d="M70 -16H430V16H70Z" fill="#e6b84a" /><path d="M70 -6H430V6H70Z" fill="#f5d680" /><path d="M430 -16H456V16H430Z" fill="#b9bcc0" /><path d="M456 -16H486C494 -16 494 16 486 16H456Z" fill="#e58f8f" /><path d="M70 -16L0 0L70 16Z" fill="#eed3a6" /><path d="M20 -4.6L0 0L20 4.6Z" fill={INK} /><Pen d="M70 -16H486C494 -16 494 16 486 16H70L0 0ZM430 -16V16M456 -16V16" w={2.8} /></g>
    </svg>
  );
};
