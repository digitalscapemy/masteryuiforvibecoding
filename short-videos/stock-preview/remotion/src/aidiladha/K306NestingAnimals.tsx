import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const gate = (t: number, a: number, b: number, c: number, d: number) => S((t - a) / (b - a)) * (1 - S((t - c) / (d - c)));
type Kd = 'camel' | 'cow' | 'lamb';
const PAL = {camel: ['#c5342b', '#8e1f22', '#f4c14b'], cow: ['#1f6b57', '#124438', '#f7d9a0'], lamb: ['#e9a13a', '#b26c18', '#fff6e2']} as const;
const flower = (x: number, y: number, r: number, c: string, m: string, rot = 0) => <g transform={`translate(${x} ${y}) rotate(${rot})`}>{Array.from({length: 7}, (_, i) => <ellipse key={i} transform={`rotate(${(i * 360) / 7})`} cy={-r * 0.62} rx={r * 0.3} ry={r * 0.48} fill={c} />)}<circle r={r * 0.3} fill={m} /></g>;
/** Badan bawah: silinder bulat, garis belah di y=0, tapak di y=230 (skala 1). */
const Bottom: React.FC<{k: Kd; s: number}> = ({k, s}) => { const [a, , c] = PAL[k]; return (
  <g transform={`scale(${s})`}>
    <path d="M-170 0C-196 90 -168 200 -118 228H118C168 200 196 90 170 0Z" fill={`url(#k306${k})`} /><path d="M-118 228H118L128 246H-128Z" fill={c} />
    {flower(0, 116, 58, c, a)}{flower(-104, 84, 30, '#fff3dc', c, 20)}{flower(104, 84, 30, '#fff3dc', c, -20)}
    <path d="M-52 158Q-90 206 -124 176M52 158Q90 206 124 176" stroke="#8fc37a" strokeWidth={9} fill="none" strokeLinecap="round" />
    {[-84, -62, 62, 84].map((x) => <ellipse key={x} cx={x} cy={168 + Math.abs(x) * 0.12} rx={9} ry={17} fill="#8fc37a" transform={`rotate(${x > 0 ? 30 : -30} ${x} ${170})`} />)}
    <path d="M-172 14Q0 44 172 14" stroke={c} strokeWidth={8} fill="none" /><path d="M-174 32Q0 62 174 32" stroke={c} strokeWidth={6} strokeDasharray="2 15" strokeLinecap="round" fill="none" />
    <path d="M-150 40C-160 100 -146 160 -122 196" stroke="#fff" strokeOpacity={0.4} strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>); };
const Rim: React.FC<{k: Kd; s: number}> = ({k, s}) => <g transform={`scale(${s})`}><ellipse rx={170} ry={24} fill={PAL[k][1]} /><ellipse cy={4} rx={150} ry={17} fill="#2a0f0c" opacity={0.55} /></g>;
const Lid: React.FC<{k: Kd; s: number; bl: number}> = ({k, s, bl}) => { const [a, d, c] = PAL[k]; const eye = (x: number, y: number) => <g><ellipse cx={x} cy={y} rx={11} ry={14 * bl} fill="#26140f" /><circle cx={x + 4} cy={y - 5} r={4 * bl} fill="#fff" /></g>; return (
  <g transform={`scale(${s})`}>
    {k === 'camel' && <><path d="M-88 -206Q-122 -262 -74 -250ZM88 -206Q122 -262 74 -250Z" fill={d} /></>}
    {k === 'cow' && <><path d="M-96 -190Q-170 -210 -156 -262Q-120 -240 -72 -224ZM96 -190Q170 -210 156 -262Q120 -240 72 -224Z" fill="#f7e8c9" /><path d="M-116 -150Q-196 -168 -196 -118Q-150 -104 -112 -126ZM116 -150Q196 -168 196 -118Q150 -104 112 -126Z" fill={d} /></>}
    {k === 'lamb' && <><path d="M-116 -140Q-206 -150 -190 -92Q-140 -88 -112 -116ZM116 -140Q206 -150 190 -92Q140 -88 112 -116Z" fill="#4a332a" /></>}
    <path d="M-170 0C-168 -130 -120 -236 0 -240C120 -236 168 -130 170 0Q0 46 -170 0Z" fill={`url(#k306${k})`} />
    <path d="M-170 -6Q0 40 170 -6" stroke={c} strokeWidth={9} fill="none" />
    {k === 'camel' && <><path d="M-78 -150C-70 -206 70 -206 78 -150C78 -100 62 -66 46 -44Q0 -22 -46 -44C-62 -66 -78 -100 -78 -150Z" fill="#eebf7c" /><path d="M-54 -76Q0 -112 54 -76Q58 -40 0 -32Q-58 -40 -54 -76Z" fill="#f9dcaa" />{eye(-40, -132)}{eye(40, -132)}<path d="M-14 -78l-8 8M14 -78l8 8" stroke="#8a4a26" strokeWidth={6} strokeLinecap="round" /><path d="M-24 -52Q0 -38 24 -52" stroke="#8a4a26" strokeWidth={5} fill="none" strokeLinecap="round" /></>}
    {k === 'cow' && <><path d="M-80 -146C-76 -206 76 -206 80 -146C80 -96 60 -52 0 -48C-60 -52 -80 -96 -80 -146Z" fill="#fff8ea" /><path d="M-80 -146C-78 -190 -50 -194 -30 -188Q-20 -130 -56 -110Q-76 -120 -80 -146Z" fill="#40302a" /><ellipse cy={-78} rx={56} ry={32} fill="#f0a896" />{eye(-42, -136)}{eye(42, -136)}<circle cx={-18} cy={-80} r={6} fill="#9a4c40" /><circle cx={18} cy={-80} r={6} fill="#9a4c40" /></>}
    {k === 'lamb' && <><ellipse cy={-112} rx={72} ry={76} fill="#5a4035" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-84 + i * 21} cy={-172 - Math.sin((i / 8) * Math.PI) * 26} r={27} fill="#fffaf0" />)}{eye(-30, -118)}{eye(30, -118)}<path d="M-12 -80Q0 -68 12 -80" stroke="#f4b7a4" strokeWidth={6} fill="none" strokeLinecap="round" /></>}
    <path d="M-138 -40C-138 -110 -112 -170 -72 -200" stroke="#fff" strokeOpacity={0.45} strokeWidth={13} fill="none" strokeLinecap="round" />
  </g>); };
/** Penutup bergerak ikut lengkung ke tepi. */
const arc = (o: number, x0: number, y0: number, x1: number, y1: number, h: number) => [x0 + (x1 - x0) * o, y0 + (y1 - y0) * o - Math.sin(o * Math.PI) * h, Math.sin(o * Math.PI) * (x1 > x0 ? 16 : -16)];

export const K306NestingAnimals: React.FC = () => {
  const t = (useT() + 0.5) % 1, o1 = gate(t, 0.04, 0.24, 0.78, 0.97), o2 = gate(t, 0.25, 0.44, 0.6, 0.77), bl = 1 - Math.exp(-(((t - 0.38) / 0.012) ** 2));
  const X = 640, Y = 690, mY = Y + 40 - o1 * 190, sY = mY + 30 - o2 * 128;
  const l1 = arc(o1, X, Y, 250, 948, 420), l2 = arc(o2, X, mY, 1040, 948, 330), wob = wave(t, 3) * 1.6;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        {(['camel', 'cow', 'lamb'] as Kd[]).map((k) => <linearGradient key={k} id={`k306${k}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={PAL[k][0]} /><stop offset="0.55" stopColor={PAL[k][0]} /><stop offset="1" stopColor={PAL[k][1]} /></linearGradient>)}
        <radialGradient id="k306b" cx="0.35" cy="0.4" r="0.9"><stop offset="0" stopColor="#254b6e" /><stop offset="1" stopColor="#122a44" /></radialGradient>
        <radialGradient id="k306s"><stop offset="0" stopColor="#1d0d06" stopOpacity="0.6" /><stop offset="1" stopColor="#1d0d06" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k306b)" />
      {Array.from({length: 8}, (_, i) => <g key={i} opacity={0.13} transform={`translate(${1010 + (i % 4) * 250} ${200 + Math.floor(i / 4) * 330}) rotate(${wave(t, 1, i / 8) * 8})`}>{flower(0, 0, 80, '#f4c14b', '#c5342b')}<path d="M0 70Q-20 130 -80 150M0 70Q20 130 80 150" stroke="#8fc37a" strokeWidth={9} fill="none" /></g>)}
      <rect y={900} width={W} height={180} fill="#9a5a2c" /><rect y={900} width={W} height={12} fill="#d08a4a" />{[950, 1000, 1052].map((y, i) => <path key={y} d={`M0 ${y}Q700 ${y + 12 - i * 9} 1920 ${y - 4}`} stroke="#6f3b1a" strokeOpacity={0.5} strokeWidth={4} fill="none" />)}
      <ellipse cx={X + 20} cy={992} rx={300} ry={34} fill="url(#k306s)" /><ellipse cx={262} cy={978} rx={250 * o1} ry={26 * o1} fill="url(#k306s)" /><ellipse cx={1050} cy={972} rx={210 * o2} ry={24 * o2} fill="url(#k306s)" />
      <g transform={`translate(${X} ${Y})`}><Rim k="camel" s={1.24} /></g>
      <g transform={`translate(${X} ${mY})`}><Rim k="cow" s={0.94} /></g>
      <g transform={`translate(${X} ${sY}) rotate(${wob * o2 * 2})`}><Bottom k="lamb" s={0.66} /><Lid k="lamb" s={0.66} bl={bl} /></g>
      <g transform={`translate(${X} ${mY})`}><Bottom k="cow" s={0.94} /></g>
      {o2 < 0.5 && <g transform={`translate(${l2[0]} ${l2[1]}) rotate(${l2[2]})`}><Lid k="cow" s={0.94} bl={bl} /></g>}
      <g transform={`translate(${X} ${Y})`}><Bottom k="camel" s={1.24} /></g>
      <g transform={`translate(${l1[0]} ${l1[1]}) rotate(${l1[2] + wob * o1})`}><Lid k="camel" s={1.24} bl={bl} /></g>
      {o2 >= 0.5 && <g transform={`translate(${l2[0]} ${l2[1]}) rotate(${l2[2] - wob * o2})`}><Lid k="cow" s={0.94} bl={bl} /></g>}
    </svg>
  );
};
