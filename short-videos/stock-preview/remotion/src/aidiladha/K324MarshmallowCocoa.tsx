import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(24), bub = Array.from({length: 90}, () => ({a: r() * TAU, d: Math.sqrt(r()) * 350, s: 3 + r() * 11, p: r()})), dust = Array.from({length: 120}, () => [r() * W, r() * H, 1 + r() * 4, r()]);
const M = [{d: 205, a: 0.2, s: 1.16, w: 1}, {d: 215, a: 2.35, s: 1, w: -1}, {d: 200, a: 4.3, s: 1.08, w: 1}, {d: 20, a: 1, s: 0.82, w: -1}];
export const K324MarshmallowCocoa: React.FC = () => {
  const t = useT(), CX = 1150, CY = 550;
  const spiral = (o: number) => 'M' + Array.from({length: 90}, (_, i) => { const u = i / 89, a = o + u * TAU * 1.9 - t * TAU, R = 24 + u * 336; return `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('L');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k324b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9d8c3" /><stop offset="1" stopColor="#c7a988" /></linearGradient><radialGradient id="k324c"><stop offset="0" stopColor="#8a5130" /><stop offset="0.75" stopColor="#6a3820" /><stop offset="1" stopColor="#3d1c0e" /></radialGradient>
        <radialGradient id="k324m" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#fff3ea" /><stop offset="1" stopColor="#e2c3b2" /></radialGradient><linearGradient id="k324r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3f9d92" /><stop offset="0.5" stopColor="#7fd0c4" /><stop offset="1" stopColor="#1f655d" /></linearGradient>
        <radialGradient id="k324s"><stop offset="0.7" stopColor="#4a2a14" stopOpacity="0.55" /><stop offset="1" stopColor="#4a2a14" stopOpacity="0" /></radialGradient><clipPath id="k324k"><circle r={372} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#k324b)" />
      {Array.from({length: 24}, (_, i) => <path key={i} d={`M0 ${i * 47 + 12}H1920`} stroke="#fff" strokeOpacity={0.14} strokeWidth={10} />)}{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 49 + 12} 0V1080`} stroke="#8a623c" strokeOpacity={0.09} strokeWidth={10} />)}
      {dust.map(([x, y, s, o], i) => <circle key={i} cx={x} cy={y} r={s} fill="#5b2f18" opacity={0.15 + o * 0.35} />)}
      <circle cx={CX + 40} cy={CY + 54} r={520} fill="url(#k324s)" />
      <g transform={`translate(${CX} ${CY})`}>
        <circle r={478} fill="#f6ead9" /><circle r={478} fill="none" stroke="#d9c3a6" strokeWidth={6} /><circle r={452} fill="none" stroke="#e58b6b" strokeWidth={9} strokeDasharray="38 22" />
        <path d="M382 -120C560 -190 590 60 392 70" stroke="#1f655d" strokeWidth={62} fill="none" transform="translate(8 14)" opacity={0.4} /><path d="M382 -120C560 -190 590 60 392 70" stroke="url(#k324r)" strokeWidth={58} fill="none" />
        <circle r={412} fill="url(#k324r)" /><circle r={390} fill="#1b4a44" /><circle r={372} fill="url(#k324c)" />
        <g clipPath="url(#k324k)">
          {[0, TAU / 3, (TAU * 2) / 3].map((o, i) => <g key={i}><path d={spiral(o)} stroke="#c98a5c" strokeOpacity={0.55} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={spiral(o + 0.16)} stroke="#f3d3b0" strokeOpacity={0.6} strokeWidth={11} fill="none" strokeLinecap="round" /></g>)}
          {bub.map((b, i) => { const a = b.a - t * TAU, k = 0.6 + 0.4 * wave(t, 3, b.p); return <g key={i} transform={`translate(${Math.cos(a) * b.d} ${Math.sin(a) * b.d})`}><circle r={b.s * k} fill="#d9a074" opacity={0.6} /><circle cx={-b.s * 0.3} cy={-b.s * 0.3} r={b.s * 0.3 * k} fill="#fff" opacity={0.8} /></g>; })}
          {M.map((m, i) => { const a = m.a - t * TAU, x = Math.cos(a) * m.d, y = Math.sin(a) * m.d, rr = (m.w * wave(t, 1, i * 0.3)) * 22 + (i % 2 ? 12 : -12), bob = 1 + 0.03 * wave(t, 3, i * 0.27); return (
            <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={12} cy={18} rx={122 * m.s} ry={98 * m.s} fill="#2b1208" opacity={0.45} /><g transform={`rotate(${rr}) scale(${m.s * bob})`}>
              <circle r={104} fill="none" stroke="#e8b98e" strokeWidth={7} opacity={0.35 + 0.3 * wave(t, 3, i * 0.27)} />
              {Array.from({length: 11}, (_, k) => <circle key={k} cx={Math.cos((k / 11) * TAU) * 70} cy={Math.sin((k / 11) * TAU) * 56} r={36} fill="url(#k324m)" />)}<ellipse rx={78} ry={62} fill="#fffaf5" />
              <g transform="translate(0 14)"><path d="M-44 -22Q-98 -26 -94 12Q-62 20 -40 2ZM44 -22Q98 -26 94 12Q62 20 40 2Z" fill="#7a432a" /><ellipse rx={48} ry={50} fill="#8f5436" /><circle cx={-18} cy={-6} r={7.5} fill="#1f0d06" /><circle cx={18} cy={-6} r={7.5} fill="#1f0d06" /><circle cx={-16} cy={-9} r={2.6} fill="#fff" /><circle cx={20} cy={-9} r={2.6} fill="#fff" /><path d="M-9 18Q0 27 9 18" stroke="#ffd0ba" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-31} cy={12} r={8} fill="#ff9a8a" opacity={0.55} /><circle cx={31} cy={12} r={8} fill="#ff9a8a" opacity={0.55} /></g><circle cx={-22} cy={-34} r={26} fill="url(#k324m)" /><circle cx={16} cy={-38} r={28} fill="url(#k324m)" />
            </g></g>); })}
          <path d="M-330 -120A352 352 0 0 1 -110 -334" stroke="#fff" strokeOpacity={0.35} strokeWidth={20} fill="none" strokeLinecap="round" />
        </g><path d="M-374 -150A402 402 0 0 1 -140 -377" stroke="#fff" strokeOpacity={0.8} strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(330 830) rotate(-32)"><path d="M-150 6Q-190 -40 -150 -60Q-60 -78 -40 -20H330Q346 -10 330 4H-40Q-70 40 -150 6Z" fill="#3d1c0e" opacity={0.25} transform="translate(8 16)" /><path d="M-150 6Q-190 -40 -150 -60Q-60 -78 -40 -20H330Q346 -10 330 4H-40Q-70 40 -150 6Z" fill="#c9a24b" /><ellipse cx={-104} cy={-26} rx={56} ry={26} fill="#6a3820" /></g>
      <g transform="translate(300 260)">{[0, 24, -30].map((a, i) => <g key={i} transform={`rotate(${a}) translate(0 ${i * 26})`}><rect x={-150} y={-13} width={300} height={26} rx={13} fill="#7a3f1f" /><path d="M-140 -4H140" stroke="#b56f3f" strokeWidth={6} /></g>)}</g>
    </svg>
  );
};
