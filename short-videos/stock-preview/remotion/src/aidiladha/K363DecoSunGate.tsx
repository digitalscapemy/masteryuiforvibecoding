import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, G = 'url(#k363g)';
/** Separuh daun pintu (sisi kiri; x 0 = tengah, -300 = engsel). */
const Leaf: React.FC<{t: number}> = ({t}) => (
  <g><path d="M0 -430A300 300 0 0 0 -300 -130V420H0Z" fill="#0f3b33" stroke={G} strokeWidth={9} />
    {Array.from({length: 7}, (_, i) => { const a = Math.PI / 2 + ((i + 0.5) / 7) * (Math.PI / 2); return <path key={i} d={`M0 -130L${Math.cos(a - 0.1) * 276} ${-130 - Math.sin(a - 0.1) * 276}L${Math.cos(a + 0.1) * 276} ${-130 - Math.sin(a + 0.1) * 276}Z`} fill={i % 2 ? '#c9993c' : '#1d5e50'} stroke={G} strokeWidth={3} />; })}
    <path d="M0 -240A110 110 0 0 0 -110 -130H0Z" fill="#0b2622" stroke={G} strokeWidth={8} /><path d="M0 -196A66 66 0 0 0 -66 -130H0Z" fill={G} />
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(-150 ${-20 + k * 145})`}><rect x={-120} y={-56} width={240} height={122} fill="none" stroke={G} strokeWidth={5} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${-104 + j * 14} ${50 - j * 4}L0 ${-42 + j * 18}L${104 - j * 14} ${50 - j * 4}`} stroke={G} strokeWidth={5} fill="none" opacity={0.55 + 0.45 * wave(t, 2, k * 0.2 + j * 0.1)} />)}</g>)}
    <circle cx={-26} cy={110} r={15} fill={G} /></g>);
export const K363DecoSunGate: React.FC = () => {
  const t = useT(), o = S(0.5 + 0.6 * wave(t, 1, 0.02)), sx = 1 - o * 0.8, sk = o * 0.2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k363g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#d6a445" /><stop offset="0.7" stopColor="#f6d98a" /><stop offset="1" stopColor="#9a6c20" /></linearGradient><radialGradient id="k363b" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#1b2a2a" /><stop offset="1" stopColor="#070c0e" /></radialGradient><radialGradient id="k363l"><stop offset="0" stopColor="#fffbe2" /><stop offset="0.35" stopColor="#ffdf8a" /><stop offset="1" stopColor="#e08a2c" /></radialGradient><radialGradient id="k363h"><stop offset="0" stopColor="#ffe59a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffc35a" stopOpacity="0" /></radialGradient><clipPath id="k363c"><path d="M660 960V410a300 300 0 0 1 600 0V960Z" /></clipPath></defs>
      <rect width={W} height={H} fill="url(#k363b)" />
      <g transform="translate(960 410)">{Array.from({length: 48}, (_, i) => <path key={i} transform={`rotate(${i * 7.5})`} d={`M${430 + (i % 4 ? (i % 2 ? 60 : 20) : 0)} 0H1500`} stroke={G} strokeWidth={i % 4 ? 3 : 9} opacity={(i % 4 ? 0.28 : 0.5) + (0.35 * o * (0.5 + 0.5 * wave(t, 3, -i / 8)))} />)}</g>
      <circle cx={960} cy={440} r={900} fill="url(#k363h)" opacity={o * 0.9} />
      {/* menara bertingkat di kiri kanan */}
      {[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`}>{[0, 1, 2, 3].map((k) => <g key={k}><rect x={372 + k * 92} y={330 + k * 130} width={84} height={640 - k * 130} fill={k % 2 ? '#0f3b33' : '#132222'} stroke={G} strokeWidth={5} /><path d={`M${372 + k * 92} ${330 + k * 130}a42 42 0 0 1 84 0Z`} fill={G} />{Array.from({length: 4}, (_, j) => <path key={j} d={`M${390 + k * 92 + j * 16} ${370 + k * 130}V950`} stroke={G} strokeWidth={3} opacity={0.6} />)}</g>)}</g>)}
      <path d="M612 970V410a348 348 0 0 1 696 0V970Z" fill="#132222" stroke={G} strokeWidth={10} /><path d="M640 970V410a320 320 0 0 1 640 0V970Z" fill="none" stroke={G} strokeWidth={5} strokeDasharray="24 14" />
      <g clipPath="url(#k363c)"><rect x={640} y={90} width={640} height={880} fill="url(#k363l)" /><g transform={`translate(960 ${560 - o * 60})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 30})`} d="M130 -13L620 -46V46L130 13Z" fill={i % 2 ? '#fff3bd' : '#f0a23c'} opacity={0.65} />)}<circle r={140} fill="#fffdf0" /><circle r={112} fill="#ffd668" /><circle r={82} fill="#fff3bd" /></g><path d="M640 800Q800 720 960 790T1280 770V970H640Z" fill="#c9752c" /><path d="M640 860Q840 790 1010 850T1280 840V970H640Z" fill="#8a4a22" /><path d="M940 970Q1000 900 950 850Q930 820 962 796" stroke="#ffe59a" strokeWidth={20} fill="none" strokeLinecap="round" /></g>
      {[1, -1].map((s) => <g key={s} transform={`translate(${s > 0 ? 660 : 1260} 540) scale(${s} 1)`}><g transform={`matrix(${sx} ${sk} 0 1 0 0) translate(300 0)`}><Leaf t={t} /><path d="M0 -430A300 300 0 0 0 -300 -130V420H0Z" fill="#000" opacity={o * 0.34} /></g></g>)}
      {/* tangga dan pantulan cahaya */}
      {[0, 1, 2].map((k) => <g key={k}><rect x={560 - k * 90} y={962 + k * 38} width={800 + k * 180} height={40} fill={k % 2 ? '#132222' : '#1a3530'} /><rect x={560 - k * 90} y={962 + k * 38} width={800 + k * 180} height={6} fill={G} /></g>)}<path d="M700 962H1220L1500 1080H420Z" fill="#ffdf8a" opacity={o * 0.4} />
      {Array.from({length: 26}, (_, i) => { const p = (t + i / 26) % 1, a = (i * 2.39) % TAU, d = 120 + p * 760; return <path key={i} transform={`translate(${960 + Math.cos(a) * d} ${460 + Math.sin(a) * d * 0.6}) rotate(45) scale(${Math.sin(p * Math.PI) * o})`} d="M-7 -7H7V7H-7Z" fill="#ffe59a" />; })}
    </svg>
  );
};
