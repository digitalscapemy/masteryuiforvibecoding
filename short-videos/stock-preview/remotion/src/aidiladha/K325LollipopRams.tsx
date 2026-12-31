import {H, TAU, useT, W, wave} from '../lib';

/** Cakera pusar gula-gula: n lengan dari pusat. */
const sw = (R: number, n: number) => Array.from({length: n}, (_, k) => { let a = '', b = ''; for (let i = 0; i <= 16; i++) { const u = i / 16, q = (k / n) * TAU + u * 2.6; a += `${i ? 'L' : 'M'}${(Math.cos(q) * R * u).toFixed(1)} ${(Math.sin(q) * R * u).toFixed(1)}`; const v = 1 - u, p = ((k + 0.5) / n) * TAU + v * 2.6; b += `L${(Math.cos(p) * R * v).toFixed(1)} ${(Math.sin(p) * R * v).toFixed(1)}`; } return a + b + 'Z'; }).join('');
const SW = sw(150, 7);
const Swirl: React.FC<{x: number; y: number; r: number; a: number; c: [string, string]}> = ({x, y, r, a, c}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 150})`}><circle r={158} fill={c[1]} /><circle r={150} fill={c[0]} /><path d={SW} transform={`rotate(${a})`} fill={c[1]} /><circle r={150} fill="url(#k325g)" /><path d="M-108 -58A122 122 0 0 1 -18 -122" stroke="#fff" strokeWidth={20} strokeOpacity={0.85} fill="none" strokeLinecap="round" /><circle cx={28} cy={-122} r={10} fill="#fff" opacity={0.85} /></g>
);
const Ram: React.FC<{x: number; y: number; s: number; t: number; p: number; c: [string, string]; f: string; L: number}> = ({x, y, s, t, p, c, f, L}) => { const tl = wave(t, 1, p) * 4, bl = 1 - Math.exp(-((((t + p) % 1 - 0.5) / 0.012) ** 2)); return (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tl})`}>
    <rect x={-13} y={-L} width={26} height={L + 40} rx={12} fill="#fff8ee" /><rect x={4} y={-L} width={9} height={L + 40} fill="#e1cdb8" /><path d={Array.from({length: 7}, (_, i) => `M-13 ${-L + 210 + i * 46}L13 ${-L + 190 + i * 46}`).join('')} stroke="#e9d8c4" strokeWidth={5} />
    <g transform={`translate(0 ${-L})`}>
      <path d="M-92 24Q-190 24 -186 80Q-120 96 -84 58ZM92 24Q190 24 186 80Q120 96 84 58Z" fill={f} stroke="#0003" strokeWidth={4} />
      <Swirl x={-128} y={-70} r={112} a={-t * 360} c={c} /><Swirl x={128} y={-70} r={112} a={t * 360} c={c} />
      <path d="M-112 -40C-112 -130 112 -130 112 -40C112 60 66 142 0 146C-66 142 -112 60 -112 -40Z" fill={f} /><path d="M-112 -40C-112 -130 112 -130 112 -40C112 60 66 142 0 146C-66 142 -112 60 -112 -40Z" fill="url(#k325g)" />
      {[-66, -22, 22, 66].map((q, i) => <g key={q}><circle cx={q} cy={-104 - (i % 3 ? 14 : 0)} r={37} fill="#fff" /><circle cx={q - 9} cy={-116 - (i % 3 ? 14 : 0)} r={11} fill="#ffe3ea" /></g>)}
      <ellipse cx={-40} cy={-2} rx={14} ry={18 * bl} fill="#4a1a2c" /><ellipse cx={40} cy={-2} rx={14} ry={18 * bl} fill="#4a1a2c" /><circle cx={-35} cy={-9} r={5 * bl} fill="#fff" /><circle cx={45} cy={-9} r={5 * bl} fill="#fff" /><circle cx={-64} cy={36} r={16} fill="#ff5d7e" opacity={0.4} /><circle cx={64} cy={36} r={16} fill="#ff5d7e" opacity={0.4} /><path d="M-20 66Q-10 78 0 66Q10 78 20 66" stroke="#4a1a2c" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M-78 -46Q-60 -70 -30 -72" stroke="#fff" strokeOpacity={0.8} strokeWidth={11} fill="none" strokeLinecap="round" />
    </g>
  </g>); };
export const K325LollipopRams: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k325g" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a0a2a" stopOpacity="0.32" /></radialGradient><linearGradient id="k325b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fdcf2" /><stop offset="1" stopColor="#d6f5fb" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k325b)" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 170} 0h85V1080h-85Z`} fill="#fff" opacity={0.16} />)}
      <rect y={900} width={W} height={180} fill="#ff8fa6" /><path d={'M0 900' + Array.from({length: 16}, () => 'q60 54 120 0').join('') + 'V880H0Z'} fill="#fff" /><rect y={880} width={W} height={22} fill="#fff" />
      <Ram x={420} y={940} s={0.72} t={t} p={0.3} c={['#fff3d6', '#f7b531']} f="#c08aec" L={520} /><Ram x={1500} y={940} s={0.72} t={t} p={0.65} c={['#fff', '#22b7a4']} f="#ffa46b" L={520} />
      <Ram x={960} y={980} s={1.1} t={t} p={0} c={['#fff', '#ee2f4d']} f="#ff9fb8" L={480} />
      {[420, 960, 1500].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? 1000 : 952}) scale(${i === 1 ? 1.25 : 0.9})`}><ellipse cy={28} rx={150} ry={18} fill="#b83a5c" opacity={0.4} /><path d="M-120 28C-128 -30 -64 -56 0 -56C64 -56 128 -30 120 28Q0 48 -120 28Z" fill={['#f7b531', '#22b7a4', '#c08aec'][i]} /><path d="M-84 -10Q-60 -36 -20 -40" stroke="#fff" strokeOpacity={0.7} strokeWidth={11} fill="none" strokeLinecap="round" />{[[-60, 10], [-20, -8], [24, 12], [66, -4], [40, -28]].map(([a, b], k) => <rect key={k} x={a} y={b} width={18} height={7} rx={3} fill="#fff" transform={`rotate(${k * 50} ${a} ${b})`} />)}</g>)}
      {Array.from({length: 18}, (_, i) => { const p = (t + i / 18) % 1, s = Math.min(1, Math.sin(p * Math.PI) * 5); return <g key={i} transform={`translate(${(i * 613) % 1920 + wave(t, 1, i / 18) * 30} ${900 - p * 940}) scale(${s})`}><circle r={8 + (i % 4) * 4} fill={['#fff', '#ff8fa6', '#f7b531'][i % 3]} opacity={0.65} /></g>; })}
    </svg>
  );
};
