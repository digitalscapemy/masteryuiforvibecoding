import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Vektor industri: tablet lalu bawah pengimbas; tablet retak dikesan (merah) dan ditolak omboh ke tong; yang baik terus ke hopper. */
const GAP = 160, N = 14, CYC = 7; // 7 tablet setiap kitaran, 2 kitaran setiap loop
const BAD = [2, 5];
const C = [['#ffffff', '#d5e3ee'], ['#8fd8f2', '#4aa9d4'], ['#a6e3b8', '#5bb983']];
const r = mulberry32(3), DUST = Array.from({length: 20}, () => ({x: r() * W, y: r() * 420, s: 3 + r() * 6, p: r()}));
export const D253PillConveyor: React.FC = () => {
  const t = useT(), Y = 690, SC = 860, KX = 1260, sh = t * CYC * 2;
  const pills = Array.from({length: N + 2}, (_, i) => {const v = i - 1 + (sh % 1), id = (((i - 1 - Math.floor(sh + 1e-9)) % CYC) + CYC) % CYC, x = -60 + v * GAP; return {id, x, bad: BAD.includes(id)};});
  const near = pills.reduce((a, p) => (Math.abs(p.x - SC) < Math.abs(a.x - SC) ? p : a)), scan = Math.exp(-(((near.x - SC) / 46) ** 2));
  const kick = pills.filter((p) => p.bad).reduce((a, p) => Math.max(a, Math.exp(-(((p.x - KX - 10) / 40) ** 2))), 0);
  const tab = (id: number, bad: boolean) => {const [a, b] = C[id % 3]; return id % 3 === 1 ? <g><rect x={-56} y={-48} width={112} height={48} rx={24} fill={b} /><rect x={-56} y={-50} width={112} height={44} rx={22} fill={a} /><rect x={0} y={-50} width={56} height={44} rx={22} fill="#fff" /><rect x={0} y={-50} width={24} height={44} fill="#fff" /><path d="M-34 -38H34" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />{bad && <path d="M-20 -50L-8 -34L-22 -22L-10 -6" stroke="#2f5d74" strokeWidth={5} fill="none" />}</g> : <g><path d="M-52 -34C-52 -56 52 -56 52 -34V-16C52 6 -52 6 -52 -16Z" fill={b} /><ellipse cy={-34} rx={52} ry={17} fill={a} /><path d="M-30 -34H30" stroke={b} strokeWidth={6} />{bad && <path d="M-6 -50L4 -36L-8 -24L4 -4L20 -2L30 -14L16 -26L22 -40Z" fill="#33596e" opacity={0.75} />}</g>;};
  return (
    <AbsoluteFill style={{background: '#dff0f8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef8fc" /><stop offset="1" stopColor="#bcdcea" /></linearGradient><linearGradient id="be" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#51708a" /><stop offset="1" stopColor="#2c475c" /></linearGradient><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={near.bad ? '#ff5a5a' : '#3fe0a0'} stopOpacity="0.75" /><stop offset="1" stopColor={near.bad ? '#ff5a5a' : '#3fe0a0'} stopOpacity="0.12" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={60 + i * 320} y={90} width={220} height={300} rx={14} fill="#fff" opacity={0.6} /><rect x={78 + i * 320} y={108} width={184} height={264} rx={8} fill="#cfe7f2" opacity={0.7} /></g>)}
        <rect y={430} width={W} height={16} fill="#a3c8da" opacity={0.7} /><path d="M0 60H1920" stroke="#a3c8da" strokeWidth={22} opacity={0.5} />
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 30} cy={d.y} r={d.s} fill="#fff" opacity={0.7} />)}
        <rect y={940} width={W} height={140} fill="#9cc4d6" />
        {/* konveyor */}
        {[180, 640, 1080, 1620].map((x) => <g key={x}><rect x={x - 26} y={Y + 80} width={52} height={190} fill="#6e8ea4" /><rect x={x - 50} y={Y + 260} width={100} height={22} rx={8} fill="#4f6d83" /></g>)}
        <rect x={-40} y={Y} width={W + 80} height={86} rx={0} fill="url(#be)" /><rect x={-40} y={Y} width={W + 80} height={15} fill="#7d9bb1" />
        {Array.from({length: 27}, (_, i) => <path key={i} d={`M${-80 + (i + ((sh * 2) % 1)) * 80} ${Y}v15`} stroke="#3c586d" strokeWidth={6} />)}
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${70 + i * 150} ${Y + 50}) rotate(${(sh * GAP * 360) / (TAU * 25.5) * 0 + t * 360 * 14})`}><circle r={25} fill="#c9dbe6" /><circle r={9} fill="#51708a" /><path d="M-18 0H18M0 -18V18" stroke="#8fabbd" strokeWidth={5} /></g>)}
        {/* tong tolak */}
        <path d={`M${KX - 100} 1010L${KX - 76} 850H${KX + 76}L${KX + 100} 1010Z`} fill="#ff8e7a" /><path d={`M${KX - 84} 850H${KX + 84}V872H${KX - 84}Z`} fill="#e2604f" />
        {/* pil */}
        {pills.map((p, i) => {
          const u = p.bad ? Math.max(0, (p.x - KX) / 220) : 0, y = Y - u * 150 * (1 - u) * 1.2 + u * u * 220, x = p.bad && u > 0 ? KX + (p.x - KX) * 0.16 : p.x;
          return u < 1 ? <g key={i} transform={`translate(${x} ${y}) rotate(${u * 220}) scale(${1 - u * 0.35})`}>{tab(p.id, p.bad)}</g> : null;
        })}
        {/* tong depan menutup */}
        <path d={`M${KX - 92} 960L${KX - 78} 866H${KX + 78}L${KX + 92} 960Z`} fill="#ff8e7a" /><path d={`M${KX - 24} 896L${KX + 24} 944M${KX + 24} 896L${KX - 24} 944`} stroke="#fff" strokeWidth={15} strokeLinecap="round" /><path d={`M${KX - 88} 850H${KX + 88}V874H${KX - 88}Z`} fill="#e2604f" />
        {/* pengimbas */}
        <path d={`M${SC - 34} 420L${SC - 90} ${Y}H${SC + 90}L${SC + 34} 420Z`} fill="url(#bm)" opacity={0.35 + scan * 0.65} />
        <rect x={SC - 150} y={250} width={300} height={176} rx={24} fill="#2f6f95" /><rect x={SC - 150} y={250} width={300} height={56} rx={24} fill="#4a93bd" /><rect x={SC - 118} y={320} width={150} height={78} rx={10} fill="#12384f" />
        <path d={'M' + Array.from({length: 26}, (_, i) => `${SC - 108 + i * 5.2} ${358 - 26 * Math.exp(-(((i - 13) / 2.4) ** 2)) * scan * (near.bad ? 1 : 0.5) + (near.bad ? Math.sin(i * 2.2) * 9 * scan : 0)}`).join('L')} stroke={near.bad ? '#ff7a7a' : '#57f0b0'} strokeWidth={5} fill="none" />
        <circle cx={SC + 72} cy={344} r={18} fill="#ff5a5a" opacity={near.bad ? 0.3 + scan * 0.7 : 0.25} /><circle cx={SC + 114} cy={344} r={18} fill="#3fe0a0" opacity={near.bad ? 0.25 : 0.3 + scan * 0.7} /><rect x={SC + 54} y={376} width={76} height={14} rx={7} fill="#6fb4d8" /><rect x={SC - 44} y={418} width={88} height={18} rx={6} fill="#12384f" /><path d={`M${SC} 250V0`} stroke="#4a93bd" strokeWidth={34} />
        {/* omboh penolak dari atas */}
        <path d={`M${KX} 0V380`} stroke="#4a93bd" strokeWidth={34} /><rect x={KX - 62} y={330} width={124} height={120} rx={16} fill="#2f6f95" /><rect x={KX - 13} y={440} width={26} height={70 + kick * 110} fill="#c9dbe6" /><rect x={KX - 50} y={500 + kick * 110} width={100} height={28} rx={10} fill="#ffb13d" />
      </svg>
    </AbsoluteFill>
  );
};
