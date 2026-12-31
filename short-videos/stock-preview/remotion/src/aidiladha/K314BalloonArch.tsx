import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const C = [['#dcecd8', '#a3c29c', '#6a8d66'], ['#fffaf0', '#f0e4cf', '#c9b591'], ['#ffe6a6', '#e5b850', '#a9781f'], ['#f7d9c6', '#e2a987', '#ac6c4a']];
const r = mulberry32(77), bs = Array.from({length: 118}, (_, i) => { const u = i / 117, a = Math.PI * (1.12 - u * 1.24), j = (r() - 0.5) * 130, R = 40 + r() * 56; return {u, x: 960 + Math.cos(a) * (640 + j), y: 860 - Math.sin(a) * (640 + j * 0.8) + 40, R, c: Math.floor(r() * 4), z: r()}; }).sort((a, b) => a.z - b.z);
const petals = Array.from({length: 20}, () => [r(), r(), r()]);
const Sheep: React.FC<{x: number; s: number; t: number; p: number}> = ({x, s, t, p}) => (
  <g transform={`translate(${x} 938) scale(${s} ${Math.abs(s)})`}>
    <ellipse cy={4} rx={130} ry={16} fill="#8b6a48" opacity={0.3} />
    {[-54, -22, 26, 56].map((q) => <rect key={q} x={q - 8} y={-64} width={16} height={66} rx={7} fill="#c9a27c" />)}
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos((i / 12) * TAU) * 74} cy={-106 + Math.sin((i / 12) * TAU) * 44} r={34} fill={i > 1 && i < 6 ? '#e6dac3' : '#fffdf6'} />)}<ellipse cy={-110} rx={82} ry={54} fill="#fffdf6" />
    <g transform={`translate(98 -150) rotate(${wave(t, 2, p) * 7})`}><path d="M-22 -10Q-62 -8 -60 20Q-34 24 -14 8Z" fill="#b98d66" /><ellipse rx={36} ry={43} fill="#d9b48e" /><circle cx={12} cy={-6} r={6} fill="#4a3324" /><circle cx={-14} cy={-38} r={19} fill="#fffdf6" /><circle cx={12} cy={-42} r={18} fill="#fffdf6" /></g>
    <path d="M58 -96Q92 -72 116 -104" stroke="#e5b850" strokeWidth={11} fill="none" strokeLinecap="round" />
  </g>);
export const K314BalloonArch: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        {C.map((c, i) => <radialGradient key={i} id={`k314${i}`} cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor={c[0]} /><stop offset="0.6" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}
        <linearGradient id="k314w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eadcc6" /><stop offset="1" stopColor="#f7eee0" /></linearGradient><radialGradient id="k314g" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stopColor="#fffdf5" /><stop offset="1" stopColor="#f3e7d2" /></radialGradient>
        <linearGradient id="k314f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcc6a5" /><stop offset="1" stopColor="#c8ad86" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k314w)" />
      {[150, 1770].map((x) => <g key={x} fill="none" stroke="#d6c3a4" strokeWidth={5}><rect x={x - 110} y={90} width={220} height={700} rx={8} /><rect x={x - 88} y={112} width={176} height={656} rx={6} opacity={0.6} /></g>)}
      <path d="M420 930V880a540 540 0 0 1 1080 0V930Z" fill="url(#k314g)" stroke="#e0cfb2" strokeWidth={8} />
      <rect y={926} width={W} height={154} fill="url(#k314f)" /><ellipse cx={960} cy={1000} rx={620} ry={54} fill="#fff7e6" opacity={0.55} /><ellipse cx={960} cy={1000} rx={540} ry={42} fill="none" stroke="#e5b850" strokeWidth={5} opacity={0.6} />
      <path d="M560 640Q960 700 1360 640" stroke="none" fill="none" />
      <Sheep x={640} s={0.92} t={t} p={0} /><Sheep x={1290} s={-0.92} t={t} p={0.4} />
      {[[250, 0], [1670, 0]].map(([x], i) => <ellipse key={i} cx={x} cy={970} rx={230} ry={28} fill="#8b6a48" opacity={0.28} />)}
      {bs.map((b, i) => { const k = 1 + 0.16 * wave(t, 2, -b.u * 2), x = b.x + wave(t, 1, b.z) * 5, y = b.y + wave(t, 1, b.z + 0.3) * 6, R = b.R * k; return (
        <g key={i} transform={`translate(${x} ${y})`}><circle cx={R * 0.16} cy={R * 0.22} r={R * 1.02} fill="#6f5637" opacity={0.16} /><ellipse rx={R} ry={R * 1.07} fill={`url(#k314${b.c})`} /><ellipse cx={-R * 0.34} cy={-R * 0.46} rx={R * 0.24} ry={R * 0.13} transform={`rotate(-32 ${-R * 0.34} ${-R * 0.46})`} fill="#fff" opacity={0.85} /><path d={`M${-R * 0.5} ${R * 0.66}Q0 ${R * 1.0} ${R * 0.56} ${R * 0.6}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={R * 0.08} fill="none" /></g>); })}
      {[0.06, 0.2, 0.37, 0.52, 0.68, 0.83, 0.95].map((u, i) => { const a = Math.PI * (1.12 - u * 1.24), x = 960 + Math.cos(a) * 600, y = 900 - Math.sin(a) * 600; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50 + wave(t, 1, u) * 8})`}>{[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} transform={`rotate(${k * 51})`} d="M0 0Q26 -40 0 -92Q-26 -40 0 0Z" fill={k % 2 ? '#7f9f78' : '#9cb993'} />)}<circle r={16} fill="#fffaf0" /></g>; })}
      {petals.map(([a, b, c], i) => { const p = (b + t) % 1, k = Math.min(1, Math.sin(p * Math.PI) * 4); return <circle key={i} cx={440 + a * 1040 + wave(t, 1, c) * 30} cy={330 + p * 620} r={(4 + c * 5) * k} fill={['#e5b850', '#fff', '#a3c29c'][i % 3]} opacity={0.9} />; })}
    </svg>
  );
};
