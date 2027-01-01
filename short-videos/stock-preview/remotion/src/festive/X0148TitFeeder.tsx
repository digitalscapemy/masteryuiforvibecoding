import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const Tit: React.FC<{w: number; fly: number; hd: number; leg?: number}> = ({w, fly, hd, leg = 1}) => <g strokeLinejoin="round"><path d="M-70 20L-168 40L-176 62L-160 66L-60 50Z" fill="#2f6fb5" /><path d="M-76 30L-168 50" stroke="#173f73" strokeWidth={4} />{leg > 0 && <path d="M-4 66V96M22 66V96M-14 98H10M12 98H38" stroke="#4a5568" strokeWidth={6} strokeLinecap="round" opacity={leg} />}<path d="M-84 30C-80 -30 -20 -66 40 -60C90 -50 96 10 60 48C20 84 -60 80 -84 30Z" fill="#f7cf3f" /><path d="M-84 26C-76 -30 -20 -64 30 -60C40 -40 0 0 -84 34Z" fill="#5f9a5a" /><path d="M36 0C44 20 40 44 24 66" stroke="#24406a" strokeWidth={7} fill="none" strokeLinecap="round" />{[[-20, 50], [4, 58], [-40, 42]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q5 -10 10 0`} stroke="#e0a82a" strokeWidth={4} fill="none" />)}
  <g transform={`rotate(${hd} 44 -30)`}><circle cx={62} cy={-58} r={45} fill="#ffffff" /><path d="M20 -74C26 -116 96 -118 104 -76C80 -86 46 -86 20 -74Z" fill="#3f86cf" /><path d="M20 -58C50 -66 80 -64 108 -58" stroke="#1c3157" strokeWidth={9} fill="none" /><path d="M24 -30C44 -14 70 -14 88 -26C80 -2 44 0 24 -30Z" fill="#1c3157" /><path d="M104 -66L134 -54L104 -46Z" fill="#33405a" /><circle cx={80} cy={-62} r={8} fill="#10182a" /><circle cx={83} cy={-65} r={2.8} fill="#fff" /></g>
  <g transform={`translate(-12 -24) scale(1 ${fly > 0.02 ? w : 1})`}><path d={fly > 0.02 ? 'M30 0C10 -60 -50 -150 -110 -170C-120 -110 -100 -40 -50 14C-20 26 20 20 30 0Z' : 'M34 0C10 -24 -50 -14 -104 36C-90 54 -40 50 -4 40C20 32 34 18 34 0Z'} fill="#3f86cf" /><path d={fly > 0.02 ? 'M-96 -140C-90 -90 -76 -50 -44 0M-66 -118C-62 -80 -50 -44 -20 0M-36 -84C-34 -56 -22 -28 2 0' : 'M14 8C-20 4 -56 18 -86 38M6 20C-20 20 -44 28 -66 42'} stroke="#173f73" strokeWidth={5} fill="none" strokeLinecap="round" /><path d={fly > 0.02 ? 'M-62 -30C-40 -44 -20 -50 2 -48' : 'M-20 -10L-34 10'} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g></g>;
export const X0148TitFeeder: React.FC = () => {
  const t = useT();

  const P = mod(t + 0.3), inn = ss(0.04, 0.2, P), out = ss(0.74, 0.92, P), on = P > 0.2 && P < 0.74, X = 1180 + (1 - inn) * 1000 - out * 1500, Y = 622 - (1 - inn) ** 1.4 * 330 - Math.sin(inn * Math.PI) * 30 - out ** 1.2 * 520, fw = Math.cos(TAU * t * 50), fly = on ? 0 : 1;
  const pk = on ? [0.3, 0.36, 0.42, 0.56, 0.62].reduce((a, c) => a + pulse(P, c, 0.018), 0) : 0, hop = on ? 26 * pulse(P, 0.5, 0.018) : 0, dir = P < 0.5 ? -1 : -1, Z = 3 * wave(t, 2);
  const P2 = mod(t + 0.3), up = 10 * wave(t, 3);
  return (
    <Svg bg="#dbe9f3">
      <defs><LG id="s" c={['#a9cbe6', '#dcebf5 .6', '#fdf1e2']} /></defs><rect width={W} height={H} fill="url(#s)" />
      {seq(9).map((i) => <g key={i} transform={`translate(${i * 240 - 20} ${790 - (i % 3) * 20})`}><path d="M0 60V-150" stroke="#8fa9bf" strokeWidth={12} /><ellipse cx={0} cy={-170} rx={84} ry={120} fill={i % 2 ? '#b9d2e4' : '#c8dcea'} />{seq(5).map((k) => <path key={k} d={`M0 ${-90 - k * 34}L${36 - k * 4} ${-122 - k * 34}M0 ${-90 - k * 34}L${-36 + k * 4} ${-122 - k * 34}`} stroke="#8fa9bf" strokeWidth={5} strokeLinecap="round" />)}</g>)}
      <path d="M0 820C300 780 700 840 1100 800C1400 776 1700 820 1920 796V1080H0Z" fill="#fff" /><path d="M0 900C400 860 900 920 1300 880C1600 860 1800 890 1920 880V1080H0Z" fill="#e6f0f7" />{seq(20).map((i) => <g key={i} transform={`translate(${60 + i * 100} ${985 + (i % 2) * 34})`}><path d="M-20 0Q0 -22 20 0Q0 22 -20 0Z" fill={i % 2 ? '#3f86cf' : '#e5533d'} opacity={0.5} /><circle r={5} fill="#f7cf3f" /></g>)}
      <rect x={1204} y={700} width={34} height={330} fill="#8f5a34" /><rect x={1204} y={700} width={13} height={330} fill="#b57a4a" /><path d="M1140 1040Q1220 980 1310 1040Z" fill="#fff" /><g transform={`rotate(${Z * 0.06} 1220 1000)`}><path d="M960 720H1480L1460 764H980Z" fill="#a8683a" /><path d="M960 720H1480V734H960Z" fill="#d99a5f" /><rect x={990} y={470} width={22} height={252} fill="#b57a4a" /><rect x={1428} y={470} width={22} height={252} fill="#8f5a34" />
        {seq(40).map((i) => <ellipse key={i} cx={1030 + i * 10} cy={716 - (i % 3) * 5 - 8 * Math.sin((i / 39) * Math.PI)} rx={9} ry={6} fill={['#4a3a2f', '#e0b25a', '#c98a3f', '#f0d08a'][i % 4]} transform={`rotate(${i * 37} ${1030 + i * 10} 712)`} />)}
        <path d="M920 490L1220 300L1520 490L1496 520L1220 346L944 520Z" fill="#c8402f" /><path d="M990 480L1220 334L1450 480Z" fill="#e8c08a" />{seq(9).map((i) => <circle key={i} cx={1000 + i * 55} cy={466 - Math.min(i, 8 - i) * 28 + 24} r={0} fill="#c8402f" />)}<path d="M1220 384C1196 356 1160 380 1184 412L1220 446L1256 412C1280 380 1244 356 1220 384Z" fill="#c8402f" /><path d="M1120 450q24 -26 48 -6M1320 450q-24 -26 -48 -6" stroke="#3f7a5a" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={1112} cy={454} r={8} fill="#f7cf3f" /><circle cx={1328} cy={454} r={8} fill="#f7cf3f" /><path d="M904 484C980 410 1120 320 1220 268C1320 320 1460 410 1536 484C1500 500 1470 470 1440 462C1400 462 1380 420 1340 420C1300 390 1260 350 1220 346C1180 350 1130 400 1100 404C1060 420 1040 456 1000 456C970 470 940 500 904 484Z" fill="#fff" /></g>
      <g transform="translate(1920 180)"><path d="M0 0C-140 20 -220 70 -330 60" stroke="#6b4a3a" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M0 -10C-140 8 -220 58 -330 50" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />{[[-120, 30], [-230, 66], [-310, 62]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, i * 0.3)})`}><path d="M0 0V40" stroke="#6b4a3a" strokeWidth={4} />{[[-16, 46], [0, 40], [16, 46], [-8, 62], [9, 62], [0, 78]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={11} fill={k % 2 ? '#d93a2f' : '#ee5a42'} />)}<path d="M-20 38Q0 22 20 38Q0 34 -20 38Z" fill="#fff" /></g>)}</g>
      <g transform={`translate(${X} ${Y - hop + up * fly}) scale(${dir} 1) rotate(${fly ? (out > 0 ? -16 : 10) : 0})`}><Tit w={fw} fly={fly} hd={74 * Math.min(1, pk) + (on ? 6 * wave(t, 5) : 0)} leg={on ? 1 : 0} /></g>
      {seq(7).map((i) => { const c = [0.3, 0.36, 0.42, 0.56, 0.62][i % 5], k = (P2 - c) / 0.07; return k > 0 && k < 1 && <ellipse key={i} cx={1070 - k * (50 + i * 16)} cy={700 - 90 * k + 190 * k * k} rx={7} ry={5} fill="#c98a3f" />; })}
      <Snow t={t} n={100} s={4} r={[3, 7]} />
    </Svg>
  );
};
