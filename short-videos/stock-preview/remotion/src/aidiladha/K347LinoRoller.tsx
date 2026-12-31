import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(47), TW = 300, TH = 270, spk = Array.from({length: 60}, () => [r() * 1200, r() * 1080, 1.5 + r() * 3]);
/** Satu blok: biri-biri + bunga, gaya potongan lino. */
const Block: React.FC<{c: string}> = ({c}) => (
  <g><path d="M-96 34C-124 30 -122 -10 -98 -12C-104 -46 -66 -62 -50 -44C-36 -72 10 -72 20 -46C38 -64 72 -54 72 -30C80 -46 116 -48 122 -22C126 2 106 14 92 8C92 30 76 42 58 40L62 84H40L36 44H-30L-34 84H-56L-54 42C-70 48 -90 44 -96 34Z" fill={c} />
    <path d="M-80 4q12 -14 24 0M-44 -20q12 -14 24 0M-10 -34q12 -14 24 0M-28 10q12 -14 24 0M16 -4q12 -14 24 0M44 -26q10 -12 20 0M-60 24q10 -10 20 0M30 22q10 -10 20 0" stroke="#e3c9a0" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={106} cy={-18} r={5} fill="#e3c9a0" /><path d="M84 -30Q64 -40 60 -22Q74 -14 86 -20Z" fill="#e3c9a0" />
    {[[-128, -96], [126, 86]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -7C11 -18 9 -34 0 -40C-9 -34 -11 -18 0 -7Z" fill={c} />)}<circle r={5} fill={c} /></g>)}
    <path d="M-120 104Q-40 88 40 104M-86 100l-8 -16M-50 97l-4 -18M-12 98l4 -18M22 101l10 -16" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M60 -96Q90 -116 128 -100M84 -106l6 -16M104 -106l12 -14" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" /></g>);
export const K347LinoRoller: React.FC = () => {
  const t = useT(), PER = TH * 2, RX = 560, RW = 1100, RY = 420, off = (t * PER * 2) % PER, R = 120, G = '#1f4a38';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k347t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b9c4bd" /><stop offset="1" stopColor="#8a9a92" /></linearGradient><linearGradient id="k347p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9bb8b" /><stop offset="0.5" stopColor="#e8cfa6" /><stop offset="1" stopColor="#d3b383" /></linearGradient><linearGradient id="k347r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.55" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></linearGradient><linearGradient id="k347w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d4a26" /><stop offset="0.4" stopColor="#d39a62" /><stop offset="1" stopColor="#6d3f1f" /></linearGradient>
        <clipPath id="k347a"><rect x={0} y={RY + 20} width={RW} height={H} /></clipPath><clipPath id="k347c"><rect x={20} y={RY - R} width={RW - 40} height={R * 2} rx={10} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#k347t)" />
      <g transform="translate(120 0)">
        <rect x={0} width={RW} height={H} fill="#36423c" opacity={0.35} transform="translate(22 10)" /><rect width={RW} height={H} fill="url(#k347p)" />
        <g transform={`translate(0 ${off})`}>{[-1, 0, 1].map((j) => spk.map(([x, y, s], i) => <circle key={`${j}${i}`} cx={x % RW} cy={(y % PER) + j * PER + PER * 0.5} r={s} fill={i % 2 ? '#a5824f' : '#f7e7c8'} opacity={0.6} />))}</g>
        {/* hasil cetakan keluar di bawah penggelek */}
        <g clipPath="url(#k347a)"><g transform={`translate(0 ${off})`}>{Array.from({length: 7}, (_, rw) => Array.from({length: 5}, (_, c) => <g key={`${rw}${c}`} transform={`translate(${-60 + c * TW + (rw % 2) * 150 + 60} ${RY - PER + rw * TH})`}><Block c={G} /></g>))}</g></g>
        <rect y={RY + 16} width={RW} height={130} fill="#36423c" opacity={0.2} /><path d={`M0 ${RY + R - 4}H${RW}V${RY + R + 40}Q${RX} ${RY + R + 70} 0 ${RY + R + 40}Z`} fill="#2a1f0c" opacity={0.3} />
        {/* penggelek: motif berpusing pada permukaan silinder */}
        <rect x={20} y={RY - R} width={RW - 40} height={R * 2} rx={10} fill="#2b5f49" /><g clipPath="url(#k347c)">{Array.from({length: 4}, (_, rw) => { const a = ((rw * TH - off + PER * 4) / PER) * Math.PI + Math.PI * 0.5, s = Math.cos(a), y = Math.sin(a) * R * -1; return s > 0.06 && Array.from({length: 5}, (_, c) => <g key={`${rw}${c}`} transform={`translate(${c * TW + (rw % 2) * 150 - 0} ${RY + y}) scale(-1 ${s * 0.78})`}><Block c="#0f2f22" /></g>); })}</g>
        <rect x={20} y={RY - R} width={RW - 40} height={R * 2} rx={10} fill="url(#k347r)" />{Array.from({length: 5}, (_, i) => <path key={i} d={`M40 ${RY - 60 + i * 8}H${RW - 40}`} stroke="#9fe0bd" strokeOpacity={0.1 + 0.08 * wave(t, 4, i * 0.2)} strokeWidth={3} />)}
        <rect x={-34} y={RY - 34} width={60} height={68} rx={12} fill="#aeb9b6" /><rect x={RW - 26} y={RY - 34} width={60} height={68} rx={12} fill="#aeb9b6" /><circle cx={-14} cy={RY} r={13} fill="#5f6d69" /><circle cx={RW + 14} cy={RY} r={13} fill="#5f6d69" />
        <path d={`M-10 ${RY}V${RY - 210}Q-10 ${RY - 244} 30 ${RY - 244}H${RW - 30}Q${RW + 10} ${RY - 244} ${RW + 10} ${RY - 210}V${RY}`} stroke="#36423c" strokeOpacity={0.35} strokeWidth={26} fill="none" transform="translate(12 18)" /><path d={`M-10 ${RY}V${RY - 210}Q-10 ${RY - 244} 30 ${RY - 244}H${RW - 30}Q${RW + 10} ${RY - 244} ${RW + 10} ${RY - 210}V${RY}`} stroke="#c9d2cf" strokeWidth={24} fill="none" /><rect x={RX - 46} y={-40} width={92} height={RY - 210} rx={30} fill="url(#k347w)" transform={`rotate(${wave(t, 2) * 0.6} ${RX} ${RY - 240})`} /><rect x={RX - 54} y={RY - 268} width={108} height={46} rx={10} fill="#d9a441" />
      </g>
      {/* dakwat dan pahat di kanan */}
      <g transform="translate(1590 330)"><circle cx={14} cy={20} r={150} fill="#36423c" opacity={0.3} /><circle r={146} fill="#dfe5e2" /><circle r={122} fill="#1f4a38" /><path d={'M' + Array.from({length: 60}, (_, i) => { const u = i / 59, a = u * TAU * 2.4 + t * TAU, R2 = 100 * (1 - u); return `${Math.cos(a) * R2} ${Math.sin(a) * R2}`; }).join('L')} stroke="#4f9a78" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(1590 800) rotate(-20)"><g opacity={0.3} transform="translate(12 18)"><rect x={-190} y={-22} width={230} height={44} rx={22} fill="#36423c" /></g><rect x={-190} y={-22} width={230} height={44} rx={22} fill="url(#k347w)" /><rect x={36} y={-14} width={28} height={28} fill="#d9a441" /><path d="M64 -9H190L206 0L190 9H64Z" fill="#dfe5e2" /></g>
    </svg>
  );
};
