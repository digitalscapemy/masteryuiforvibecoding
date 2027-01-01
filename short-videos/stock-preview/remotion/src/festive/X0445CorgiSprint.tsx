import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Hablur salji enam lengan (garis). */
const flake = (x: number, y: number, r: number, a = 0) => ar(6, (i) => { const q = a + (i * TAU) / 6, c = Math.cos(q), s = Math.sin(q), P = (u: number, v: number) => `${f1(x + (c * u - s * v) * r)} ${f1(y + (s * u + c * v) * r)}`; return `M${P(0, 0)}L${P(1, 0)}M${P(0.45, 0)}L${P(0.68, 0.2)}M${P(0.45, 0)}L${P(0.68, -0.2)}M${P(0.7, 0)}L${P(0.88, 0.15)}M${P(0.7, 0)}L${P(0.88, -0.15)}`; }).join('');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0445CorgiSprint: React.FC = () => {
  const t = useT(), N = 8, p = TAU * t * N, hop = Math.max(0, Math.sin(p)) * 34, tilt = Math.cos(p) * 5, st = Math.cos(p), pan = (k: number) => -mod(t * k) * W;
  const leg = (x: number, a: number, c: string, e: string, k: string) => <g key={k} transform={`translate(${x} 92) rotate(${f1(a)})`}><path d="M-34 -30C-36 20 -26 60 -20 84H22C28 54 36 10 34 -30Z" fill={c} /><path d="M-24 64L-22 92C-22 104 36 106 38 90C34 78 26 74 22 66Z" fill={e} /></g>;
  const tile = (k: number, f: (r: () => number) => React.ReactNode, s: number) => [0, 1].map((c) => <g key={c} transform={`translate(${f1(pan(k) + c * W)} 0)`}>{f(mulberry32(s))}</g>);
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#8fc9ee'], [0.7, '#dff1fb'], [1, '#fff3e0']]} /><Lg id="sn" s={[[0, '#ffffff'], [1, '#c5daef']]} /><Lg id="co" s={[[0, '#f3a352'], [1, '#d97b30']]} /><Lg id="sw" s={[[0, '#ee4050'], [1, '#b3202f']]} /></defs><Full f="url(#sk)" /><Glow x={480} y={220} r={460} c="#fff6cf" />
      {tile(1, () => <g>{[[160, 220], [560, 300], [980, 240], [1400, 310], [1760, 230]].map(([x, r], i) => <ellipse key={i} cx={x} cy={800} rx={r * 1.25} ry={r * 0.8} fill={['#bcd8ec', '#cde3f3'][i % 2]} />)}</g>, 1)}
      {tile(2, (r) => <g>{ar(7, (i) => { const x = 110 + i * 274, s = 0.8 + r() * 0.5; return <T key={i} x={x} y={770} s={s}><path d="M-10 0V-110H10V0Z" fill="#7a5a4a" /><circle cy={-190} r={112} fill="#8fc0b0" /><circle cx={-60} cy={-140} r={70} fill="#7fb3a4" /><circle cx={66} cy={-140} r={74} fill="#7fb3a4" /><path d="M-112 -200A112 112 0 0 1 112 -200C80 -230 50 -200 20 -224C-20 -250 -60 -196 -112 -200Z" fill="#fff" /></T>; })}</g>, 2)}
      {tile(3, () => <g>{ar(24, (i) => <g key={i}><path d={`M${i * 80 + 12} 830V650L${i * 80 + 36} 622L${i * 80 + 60} 650V830Z`} fill="#f7fbff" stroke="#b9cfe2" strokeWidth={4} /><path d={`M${i * 80 + 8} 654L${i * 80 + 36} 616L${i * 80 + 64} 654Q${i * 80 + 36} 640 ${i * 80 + 8} 654Z`} fill="#fff" /></g>)}<path d="M0 700H1920M0 770H1920" stroke="#e3eef8" strokeWidth={20} />{ar(8, (i) => <g key={i}><path d={`M${i * 240} 690Q${i * 240 + 120} 770 ${i * 240 + 240} 690`} stroke="#3f8f63" strokeWidth={24} strokeDasharray="10 5" fill="none" /><path d={`M${i * 240} 692c-34 -26 -44 14 0 6c44 8 34 -32 0 -6l-20 40M${i * 240} 692l20 40`} fill="#e2394e" stroke="#e2394e" strokeWidth={9} /></g>)}</g>, 3)}
      <path d="M0 820C500 800 1300 830 1920 810V1080H0Z" fill="url(#sn)" />
      {tile(4, (r) => <g>{ar(30, (i) => <ellipse key={i} cx={f1(r() * W)} cy={f1(850 + r() * 210)} rx={f1(20 + r() * 60)} ry={f1(4 + r() * 6)} fill="#b7cfe6" opacity={0.6} />)}</g>, 4)}
      <ellipse cx={1160} cy={962} rx={f1(310 - hop * 2)} ry={f1(26 - hop * 0.3)} fill="#7f9cc0" opacity={0.5} />
      <g transform={`translate(1150 ${f1(800 - hop)}) rotate(${f1(tilt)}) scale(1.12)`}>
        {leg(-150, st * 46 + 8, '#c96f2a', '#ffe9d2', 'a')}{leg(146, -st * 48, '#c96f2a', '#ffe9d2', 'b')}
        <g transform={`rotate(${f1(Math.sin(p * 2) * 16)} -250 -60)`}><path d="M-236 -40C-290 -50 -320 -100 -300 -128C-270 -140 -230 -110 -214 -76Z" fill="url(#co)" /><path d="M-296 -96C-310 -110 -312 -124 -300 -128C-284 -134 -262 -124 -246 -112C-262 -98 -280 -92 -296 -96Z" fill="#fff3e2" /></g>
        <path d="M-246 -50C-240 -110 -150 -130 -40 -124C80 -120 170 -130 214 -80C240 -20 220 70 160 104C60 124 -80 124 -180 108C-240 90 -256 10 -246 -50Z" fill="url(#co)" /><path d="M-230 50C-120 90 80 90 214 40C206 76 184 96 160 104C60 124 -80 124 -180 108C-210 100 -224 76 -230 50Z" fill="#fff3e2" />
        <path d="M-130 -126C-60 -128 100 -124 196 -104C236 -60 230 40 196 94C90 124 -40 122 -124 116C-150 40 -152 -50 -130 -126Z" fill="url(#sw)" />{[-40, 30].map((y, j) => <path key={y} d={ar(14, (i) => `${i ? 'L' : 'M'}${-142 + i * 27} ${y + (i % 2 ? -16 : 16)}`).join('')} stroke={j ? '#ffe3a3' : '#fff'} strokeWidth={9} fill="none" strokeLinejoin="round" />)}{ar(5, (i) => <path key={i} d={flake(-100 + i * 66, -6, 14)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}<path d="M-130 -126C-150 -50 -150 40 -124 116L-102 116C-124 40 -126 -50 -108 -126Z" fill="#fff" opacity={0.9} />
        {leg(-176, -st * 48 + 6, '#e98f3e', '#fff3e2', 'c')}{leg(120, st * 50, '#b3202f', '#fff3e2', 'd')}
        <g transform={`translate(214 -110) rotate(${f1(-tilt * 1.3)})`}>
          {[[-46, -12, -14], [48, 12, 10]].map(([x, r, q], i) => <g key={i} transform={`translate(${x} -70) rotate(${f1(r + Math.sin(p - 0.8) * q)})`}><path d="M-38 10C-42 -60 -20 -124 0 -132C22 -124 44 -60 38 10Z" fill="url(#co)" /><path d="M-20 4C-22 -50 -10 -94 0 -100C12 -94 24 -50 20 4Z" fill="#f6b9ae" /></g>)}
          <path d="M-106 -20C-108 -90 -50 -112 0 -112C60 -112 108 -80 110 -20C112 40 60 84 4 84C-60 84 -104 40 -106 -20Z" fill="url(#co)" /><path d="M-16 -112C-14 -60 -44 -30 -64 10C-66 60 -30 84 6 84C50 84 78 50 72 8C50 -30 20 -60 20 -112Z" fill="#fff3e2" />{[-44, 52].map((x) => <g key={x}><circle cx={x} cy={-16} r={15} fill="#2b1a1c" /><circle cx={x + 5} cy={-21} r={5} fill="#fff" /></g>)}<path d="M-16 18C-10 6 22 6 28 18C26 34 12 40 6 40C0 40 -14 34 -16 18Z" fill="#2b1a1c" /><path d="M-28 46Q6 76 42 46Q30 92 6 92Q-18 92 -28 46Z" fill="#7d2030" /><path d={`M-8 62Q6 54 22 62L${f1(20 + Math.sin(p) * 5)} ${f1(104 + Math.sin(p - 1) * 9)}Q6 ${f1(122 + Math.sin(p - 1) * 9)} -7 ${f1(102 + Math.sin(p - 1) * 9)}Z`} fill="#ff8f9c" />
          <path d="M-84 66C-30 104 50 104 96 62L100 92C50 130 -36 130 -90 96Z" fill="#2f8f63" /><circle cx={6} cy={126} r={17} fill="#ffd257" /><path d="M-4 130h20" stroke="#8a5a14" strokeWidth={4} />
        </g>
      </g>
      {ar(22, (i) => { const q = mod(t * N + i / 22 * 3), x = 1010 - q * 360 - (i % 5) * 40 + (i % 2) * 250, y = 930 - Math.sin(Math.PI * q) * (50 + (i * 37) % 90); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1((6 + (i % 4) * 4) * (1 - q * 0.6))} fill="#fff" stroke="#c5daef" strokeWidth={2} opacity={f1(1 - q)} />; })}
      <Snow t={t} n={80} seed={12} r={[3, 9]} />
    </Svg>
  );
};
