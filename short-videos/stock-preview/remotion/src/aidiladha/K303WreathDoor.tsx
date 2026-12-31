import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rnd = mulberry32(12);
const leaves = Array.from({length: 74}, (_, i) => ({a: (i / 74) * TAU, r: 92 + (rnd() - 0.5) * 30, l: 34 + rnd() * 16, d: (rnd() - 0.5) * 70 + (i % 2 ? 40 : -40), c: ['#6f8f5a', '#87a56c', '#54734a', '#9db884'][Math.floor(rnd() * 4)], p: rnd()}));
const poms = Array.from({length: 7}, (_, i) => ({a: 0.6 + (i / 7) * TAU, r: 17 + (i % 3) * 5}));
const bricks = Array.from({length: 150}, () => [rnd(), rnd(), rnd()]);
const Pot: React.FC<{x: number; t: number; p: number}> = ({x, t, p}) => (
  <g transform={`translate(${x} 905)`}>
    <ellipse cx={8} cy={8} rx={120} ry={16} fill="#5e2f22" opacity={0.35} />
    {Array.from({length: 15}, (_, i) => { const a = -1.15 + (i / 14) * 2.3, s = wave(t, 1, p + i * 0.05) * 0.07, L = 230 + (i % 3) * 55, ex = Math.sin(a + s) * L, ey = -96 - Math.cos(a + s) * L; return <path key={i} d={`M0 -90Q${ex * 0.32 - 12} ${ey * 0.75} ${ex} ${ey}Q${ex * 0.42 + 12} ${ey * 0.62} 0 -90`} fill={['#3f7050', '#558a5f', '#6da36f'][i % 3]} />; })}
    <path d="M-74 -100H74L56 0H-56Z" fill="#f0e3cb" /><path d="M20 -100H74L56 0H20Z" fill="#d8c6a6" /><rect x={-82} y={-116} width={164} height={26} rx={6} fill="#fbf2df" />
    <path d="M-62 -60L-40 -40L-20 -60L0 -40L20 -60L40 -40L60 -60" stroke="#d9854f" strokeWidth={7} fill="none" />
  </g>
);

export const K303WreathDoor: React.FC = () => {
  const t = useT(), o = Math.pow(0.5 - 0.5 * Math.cos(TAU * t), 1.3), a = o * 1.12, sx = Math.cos(a), sk = -Math.sin(a) * 0.16, dw = 330;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k303w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8a07a" /><stop offset="1" stopColor="#cd7550" /></linearGradient>
        <linearGradient id="k303i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#fff2cc" /></linearGradient>
        <linearGradient id="k303l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b0" stopOpacity="0.95" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></linearGradient>
        <radialGradient id="k303g"><stop offset="0" stopColor="#fff0bd" stopOpacity="0.9" /><stop offset="1" stopColor="#ffdf95" stopOpacity="0" /></radialGradient>
        <clipPath id="k303c"><path d="M1130 900V400a165 165 0 0 1 330 0V900Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#k303w)" />
      {bricks.map(([x, y, c], i) => <rect key={i} x={Math.floor(x * 20) * 100 + (Math.floor(y * 20) % 2) * 50 - 40} y={Math.floor(y * 20) * 45 + 6} width={88} height={34} rx={5} fill={c > 0.5 ? '#f0b08c' : '#bf6847'} opacity={0.28} />)}
      <path d="M0 0H700L0 760Z" fill="#fff" opacity={0.09} />
      <rect y={900} width={W} height={180} fill="#b98a68" /><rect y={900} width={W} height={14} fill="#dcb48f" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${960 + (i - 4) * 230} 914L${960 + (i - 4) * 420} 1080`} stroke="#8f6549" strokeWidth={4} opacity={0.5} />)}
      <path d="M1066 905V396a229 229 0 0 1 458 0V905Z" fill="#fbf0dc" /><path d="M1100 905V398a195 195 0 0 1 390 0V905Z" fill="#e2cda9" />
      {Array.from({length: 13}, (_, i) => { const q = Math.PI + (i / 12) * Math.PI; return <path key={i} d={`M${1295 + Math.cos(q) * 197} ${397 + Math.sin(q) * 197}L${1295 + Math.cos(q) * 228} ${397 + Math.sin(q) * 228}`} stroke="#d9b988" strokeWidth={5} />; })}
      <g clipPath="url(#k303c)">
        <rect x={1130} y={200} width={330} height={710} fill="url(#k303i)" /><path d="M1130 790H1460V910H1130Z" fill="#e4a768" />
        <path d="M1190 900L1240 790H1350L1400 900Z" fill="#b8493f" /><path d="M1212 900L1254 804H1336L1378 900" fill="none" stroke="#f6d9a0" strokeWidth={5} />
        <g transform={`rotate(${wave(t, 2) * 5} 1330 230)`}><path d="M1330 230V350" stroke="#8a5a2b" strokeWidth={4} /><path d="M1290 350H1370L1384 420L1330 470L1276 420Z" fill="#fff6d8" stroke="#c98b34" strokeWidth={6} /></g>
        <circle cx={1330} cy={410} r={150} fill="url(#k303g)" />
        <rect x={1372} y={640} width={90} height={150} fill="#8c5a3a" /><rect x={1386} y={560} width={56} height={80} rx={8} fill="#6fa39a" />
      </g>
      <path d={`M1130 905H1460L${1500 + o * 170} 1080H${1130 - o * 60}Z`} fill="url(#k303l)" opacity={o * 0.85} />
      <g transform={`matrix(${sx} ${sk} 0 1 1130 ${0})`}>
        <path d={`M0 902V400a165 165 0 0 1 ${dw} 0V902Z`} fill="#1f9a97" /><path d={`M0 902V400a165 165 0 0 1 ${dw} 0V902Z`} fill="#0b4f55" opacity={o * 0.42} />
        <path d="M34 580H150V860H34ZM180 580H296V860H180Z" fill="none" stroke="#0f6f70" strokeWidth={9} /><path d="M40 586H150M186 586H296" stroke="#7fd6cd" strokeWidth={4} opacity={0.7} />
        <circle cx={300} cy={545} r={13} fill="#f3c15a" /><circle cx={297} cy={541} r={5} fill="#fff2c4" />
        <g transform={`translate(165 420) rotate(${wave(t, 2, 0.1) * 3})`}>
          <ellipse cx={8} cy={14} rx={118} ry={118} fill="none" stroke="#0a4b4f" strokeWidth={44} opacity={0.35} /><circle r={92} fill="none" stroke="#7a5a3a" strokeWidth={11} />
          {leaves.map((l, i) => <path key={i} transform={`rotate(${(l.a * 360) / TAU}) translate(${l.r} 0) rotate(${90 + l.d + wave(t, 2, l.p) * 6})`} d={`M0 0Q${l.l * 0.5} -9 ${l.l} 0Q${l.l * 0.5} 9 0 0`} fill={l.c} />)}
          {poms.map((p, i) => <g key={i} transform={`translate(${Math.cos(p.a) * 94} ${Math.sin(p.a) * 94})`}><circle r={p.r} fill="#efe3cf" />{Array.from({length: 9}, (_, j) => <circle key={j} cx={Math.cos((j * TAU) / 9) * p.r * 0.8} cy={Math.sin((j * TAU) / 9) * p.r * 0.8} r={p.r * 0.34} fill={j > 5 ? '#fffaf0' : '#e0cfb4'} />)}<circle cx={-3} cy={-4} r={p.r * 0.55} fill="#fffdf6" /></g>)}
          <path d="M0 98C-50 74 -62 128 0 104C62 128 50 74 0 98Z" fill="#e2683c" /><path d="M-6 104L-30 172L-12 164L0 180L2 106Z" fill="#c9522a" /><path d="M6 104L34 168L16 162L4 176L0 106Z" fill="#ee8154" />
        </g>
      </g>
      <g transform="translate(985 470)"><path d="M0 -60Q50 -90 50 -30" stroke="#3b3a3a" strokeWidth={9} fill="none" /><path d="M20 -30H80L70 60H30Z" fill="#fff3c9" stroke="#3b3a3a" strokeWidth={7} /><circle cx={50} cy={14} r={120} fill="url(#k303g)" opacity={0.65 + 0.2 * wave(t, 3)} /></g>
      <Pot x={960} t={t} p={0} /><Pot x={1650} t={t} p={0.4} />
      <g transform="translate(330 905)"><ellipse rx={260} ry={18} fill="#5e2f22" opacity={0.3} /><rect x={-230} y={-130} width={460} height={26} rx={6} fill="#4f8d86" /><rect x={-230} y={-96} width={460} height={14} fill="#3b7069" /><path d="M-200 -104V0M200 -104V0" stroke="#3b7069" strokeWidth={20} /><path d="M-150 -132q10 -90 90 -84q70 6 60 84Z" fill="#f6e2b8" /><path d="M-120 -140L-20 -200" stroke="#e2a24e" strokeWidth={8} /></g>
    </svg>
  );
};
