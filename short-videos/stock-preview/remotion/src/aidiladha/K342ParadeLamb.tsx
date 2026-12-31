import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(42), PER = 1920, bl = (seed: number, n: number, h0: number, h1: number) => { const q = mulberry32(seed), raw = Array.from({length: n}, () => 0.7 + q() * 0.6), s = raw.reduce((a, b) => a + b, 0); let x = 0; return raw.map((w) => { const o = {x: (x / s) * PER, w: (w / s) * PER, h: h0 + q() * (h1 - h0), k: Math.floor(q() * 4), c: q()}; x += w; return o; }); };
const FAR = bl(4, 11, 170, 330), NEAR = bl(9, 8, 150, 270), cf = Array.from({length: 46}, () => [r(), r(), r()]);
const Win: React.FC<{w: number; h: number; c: string; n: number}> = ({w, h, c, n}) => <>{Array.from({length: n * 5}, (_, i) => { const y = 34 + Math.floor(i / n) * 58; return y < h + 200 ? <rect key={i} x={((i % n) + 0.5) * (w / n) - 13} y={y} width={26} height={34} rx={13} fill={c} /> : null; })}</>;
export const K342ParadeLamb: React.FC = () => {
  const t = useT(), bx = wave(t, 1) * 26, by = wave(t, 2) * 16, tl = wave(t, 1, 0.15) * 3;
  const pan = (sp: number, ch: React.ReactNode) => { const o = (t * sp * PER) % PER; return <g transform={`translate(${-o} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * PER} 0)`}>{ch}</g>)}</g>; };
  const legs = [[-250, 270], [-130, 300], [150, 300], [270, 270]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k342w" cx="0.4" cy="0.25" r="0.85"><stop offset="0" stopColor="#fffdf4" /><stop offset="0.7" stopColor="#f6ead0" /><stop offset="1" stopColor="#d3b98e" /></radialGradient><radialGradient id="k342r" cx="0.4" cy="0.28" r="0.8"><stop offset="0" stopColor="#4d6e8f" /><stop offset="1" stopColor="#16314d" /></radialGradient><linearGradient id="k342s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8e3b6" /><stop offset="1" stopColor="#f5b98a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k342s)" />
      <g transform="translate(1000 560)">{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 15})`} d="M-70 -1500L0 0L70 -1500Z" fill="#fff3d3" opacity={0.42} />)}</g>
      {pan(1, FAR.map((b, i) => <g key={i} transform={`translate(${b.x} ${900 - b.h})`}><rect width={b.w + 1} height={b.h + 200} fill={['#e38d6a', '#d87a5c', '#e9a07a', '#cf6d54'][b.k]} />{b.k === 0 && <path d={`M0 0L${b.w / 2} -56L${b.w} 0Z`} fill="#b9543f" />}{b.k === 1 && <path d={`M${b.w * 0.2} 0a${b.w * 0.3} ${b.w * 0.3} 0 0 1 ${b.w * 0.6} 0Z`} fill="#3f8f93" />}<Win w={b.w} h={b.h} c="#ffe7b5" n={4} /></g>))}
      {/* belon gergasi */}
      <g transform={`translate(${1010 + bx} ${430 + by}) rotate(${tl})`}>
        {legs.map(([x, y], i) => <g key={i}><path d={`M${x - 44} 120C${x - 56} 210 ${x - 50} ${y} ${x} ${y + 6}C${x + 50} ${y} ${x + 56} 210 ${x + 44} 120Z`} fill="url(#k342r)" /><ellipse cx={x} cy={y - 8} rx={44} ry={20} fill="#c9382c" /></g>)}
        <circle cx={-410} cy={-20 + wave(t, 2, 0.3) * 8} r={66} fill="url(#k342w)" />
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU; return <circle key={i} cx={Math.cos(a) * 300} cy={Math.sin(a) * 146} r={104} fill="url(#k342w)" />; })}<ellipse rx={330} ry={180} fill="url(#k342w)" />
        {[[-220, -80], [-90, -130], [60, -120], [-160, 40], [-20, 0], [120, 30], [-290, 20], [200, -60]].map(([x, y], i) => <path key={i} d={`M${x - 34} ${y}a34 34 0 1 1 40 32a18 18 0 1 1 6 -32`} stroke="#d9bd8c" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        <path d="M-120 -176H130L160 30Q10 70 -150 30Z" fill="#c9382c" /><path d="M-124 -140H134M-146 0Q10 40 156 0" stroke="#ffd35c" strokeWidth={14} fill="none" /><path transform="translate(6 -66)" d="M0 -52L14 -16L52 -15L22 8L33 45L0 23L-33 45L-22 8L-52 -15L-14 -16Z" fill="#ffd35c" />
        <g transform={`translate(356 -150) rotate(${wave(t, 1, 0.3) * 5})`}><path d="M-70 -30Q-210 -70 -220 40Q-130 80 -56 24Z" fill="#16314d" transform={`rotate(${wave(t, 2, 0.1) * 8} -70 -10)`} /><ellipse rx={124} ry={148} fill="url(#k342r)" /><ellipse cx={-44} cy={-70} rx={26} ry={40} fill="#fff" opacity={0.22} transform="rotate(28 -44 -70)" />{[-80, -30, 26, 76].map((x, i) => <circle key={x} cx={x} cy={-128 - (i % 3 ? 22 : 0)} r={58} fill="url(#k342w)" />)}<circle cx={16} cy={-20} r={25} fill="#fff" /><circle cx={24} cy={-18} r={13} fill="#0c1a2a" /><circle cx={88} cy={-26} r={20} fill="#fff" /><circle cx={94} cy={-24} r={11} fill="#0c1a2a" /><path d="M20 66Q58 92 94 56" stroke="#ffb08c" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={-22} cy={42} r={22} fill="#e8644f" opacity={0.5} /></g>
      </g>
      {/* tali ke bawah bumbung */}
      {[[-250, 270, -330], [-130, 300, -170], [150, 300, 180], [270, 270, 350], [-40, 200, 0]].map(([x, y, e], i) => { const a = (tl * Math.PI) / 180, px = 1010 + bx + x * Math.cos(a) - y * Math.sin(a), py = 430 + by + x * Math.sin(a) + y * Math.cos(a); return <path key={i} d={`M${px} ${py}Q${(px + 1010 + e) / 2 + wave(t, 2, i * 0.2) * 14} ${900} ${1010 + e * 1.1} 1100`} stroke="#7a3b22" strokeWidth={5} fill="none" />; })}
      {pan(2, NEAR.map((b, i) => <g key={i} transform={`translate(${b.x} ${1010 - b.h * 0.72})`}><rect width={b.w + 1} height={b.h + 300} fill={['#23466b', '#2f8287', '#b8352b', '#1b3654'][b.k]} /><rect x={-6} y={-14} width={b.w + 12} height={20} fill="#ffe7b5" />{b.c > 0.5 ? <g transform={`translate(${b.w * 0.3} -14)`}><rect x={-22} y={-66} width={44} height={50} rx={8} fill="#8a4a2a" /><path d="M-28 -64L0 -92L28 -64Z" fill="#b8352b" /><path d="M-16 -16V0M16 -16V0" stroke="#5a2f1a" strokeWidth={7} /></g> : <path d={`M${b.w * 0.6} -14V-74M${b.w * 0.6 - 24} -60H${b.w * 0.6 + 24}M${b.w * 0.6 - 16} -44H${b.w * 0.6 + 16}`} stroke="#5a2f1a" strokeWidth={6} />}<Win w={b.w} h={b.h} c={b.k === 2 ? '#ffd35c' : '#ffe7b5'} n={5} /></g>))}
      {cf.map(([a, b, c], i) => { const p = (b + t) % 1, y = -20 + p * 1120; return <rect key={i} x={-9} y={-6} width={18} height={12} fill={['#c9382c', '#ffd35c', '#2f8287', '#fff'][i % 4]} transform={`translate(${a * W + wave(t, 1, c) * 50} ${y}) rotate(${p * 720 + c * 360})`} />; })}
    </svg>
  );
};
