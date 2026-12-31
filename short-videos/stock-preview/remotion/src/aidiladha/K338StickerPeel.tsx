import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const A: Record<string, React.ReactNode> = {
  sheep: <g><path d="M-46 40V78M-16 44V82M22 44V82M50 40V78" stroke="#3b3346" strokeWidth={14} strokeLinecap="round" />{Array.from({length: 11}, (_, i) => <circle key={i} cx={Math.cos((i / 11) * TAU) * 70} cy={Math.sin((i / 11) * TAU) * 40} r={32} fill="#fff" stroke="#e6ddf2" strokeWidth={3} />)}<ellipse rx={74} ry={46} fill="#fff" /><ellipse cx={84} cy={-26} rx={32} ry={38} fill="#3b3346" /><path d="M64 -46Q22 -54 20 -26Q48 -16 70 -30Z" fill="#54496a" /><circle cx={96} cy={-32} r={6} fill="#fff" /><path d="M86 -8q10 8 20 0" stroke="#ff9fb6" strokeWidth={5} fill="none" strokeLinecap="round" /></g>,
  cow: <g><path d="M-52 -46Q-96 -60 -84 -100Q-50 -92 -24 -64ZM52 -46Q96 -60 84 -100Q50 -92 24 -64Z" fill="#ffe2a8" /><path d="M-60 -20Q-120 -34 -118 10Q-80 26 -54 4ZM60 -20Q120 -34 118 10Q80 26 54 4Z" fill="#8c5437" /><path d="M-66 -40Q0 -88 66 -40Q74 30 44 74Q0 96 -44 74Q-74 30 -66 -40Z" fill="#c47a4d" /><path d="M-20 -66Q0 -74 20 -66L10 10H-10Z" fill="#fff" /><ellipse cy={52} rx={56} ry={34} fill="#ffc6b0" /><circle cx={-28} cy={-6} r={9} fill="#3b2418" /><circle cx={28} cy={-6} r={9} fill="#3b2418" /><circle cx={-18} cy={48} r={6} fill="#a4604a" /><circle cx={18} cy={48} r={6} fill="#a4604a" /></g>,
  camel: <g><path d="M-70 40V92M-40 44V92M34 44V92M60 40V92" stroke="#c78634" strokeWidth={15} strokeLinecap="round" /><path d="M-92 20C-96 -20 -76 -34 -56 -36C-46 -92 6 -92 18 -36C50 -34 60 -34 66 -60C70 -96 84 -112 112 -108C136 -104 142 -90 134 -82L106 -76C102 -40 100 10 72 40C40 60 -60 60 -84 44Z" fill="#eeb04e" /><path d="M-56 -30Q-18 -6 18 -30L28 24Q-20 40 -64 24Z" fill="#e2475a" /><path d="M-60 6Q-18 26 24 6" stroke="#ffe08a" strokeWidth={7} fill="none" /><circle cx={106} cy={-92} r={5} fill="#3b2418" /></g>,
  ketupat: <g><path d="M0 -84L84 0L0 84L-84 0Z" fill="#5cb85a" />{[-56, -28, 0, 28, 56].map((k, i) => <g key={k}>{[-56, -28, 0, 28, 56].map((j, m) => (i + m) % 2 ? <path key={j} transform={`rotate(45) translate(${k * 0.85} ${j * 0.85})`} d="M-11.5 -11.5H11.5V11.5H-11.5Z" fill="#c9ea8a" /> : null)}</g>)}<path d="M0 84Q-26 110 -20 130M0 84Q20 108 30 124M0 -84Q-20 -118 0 -124Q20 -118 0 -84" stroke="#3f8f45" strokeWidth={9} fill="none" strokeLinecap="round" /></g>,
  star: <g><path d="M0 -86L24 -30L84 -26L38 14L54 74L0 42L-54 74L-38 14L-84 -26L-24 -30Z" fill="#ffc93a" stroke="#ffc93a" strokeWidth={16} strokeLinejoin="round" /><circle cx={-20} cy={-4} r={7} fill="#5a3a10" /><circle cx={20} cy={-4} r={7} fill="#5a3a10" /><path d="M-10 14Q0 26 10 14" stroke="#5a3a10" strokeWidth={6} fill="none" strokeLinecap="round" /></g>,
  gift: <g><rect x={-70} y={-34} width={140} height={108} rx={10} fill="#4d8df0" /><rect x={-80} y={-50} width={160} height={38} rx={9} fill="#6ea6ff" /><rect x={-14} y={-50} width={28} height={124} fill="#ffdf5e" /><path d="M0 -50C-40 -110 -90 -90 -60 -60C-46 -48 -16 -48 0 -50C40 -110 90 -90 60 -60C46 -48 16 -48 0 -50Z" fill="#ffdf5e" stroke="#e6b72a" strokeWidth={4} /></g>};
const BK: Record<string, React.ReactNode> = {
  sheep: <><ellipse rx={92} ry={60} /><ellipse cx={84} cy={-26} rx={32} ry={38} /><path d="M-46 30V78M-16 30V82M22 30V82M50 30V78" /></>, cow: <><path d="M-52 -46Q-96 -60 -84 -100Q-50 -92 -24 -64ZM52 -46Q96 -60 84 -100Q50 -92 24 -64ZM-60 -20Q-120 -34 -118 10Q-80 26 -54 4ZM60 -20Q120 -34 118 10Q80 26 54 4Z" /><path d="M-66 -40Q0 -88 66 -40Q74 30 44 74Q0 96 -44 74Q-74 30 -66 -40Z" /></>,
  camel: <><path d="M-92 20C-96 -20 -76 -34 -56 -36C-46 -92 6 -92 18 -36C50 -34 60 -34 66 -60C70 -96 84 -112 112 -108C136 -104 142 -90 134 -82L106 -76C102 -40 100 10 72 40C40 60 -60 60 -84 44Z" /><path d="M-70 40V92M-40 44V92M34 44V92M60 40V92" /></>, ketupat: <><path d="M0 -84L84 0L0 84L-84 0Z" /><path d="M0 84Q-26 110 -20 130M0 84Q20 108 30 124M0 -84V-118" /></>,
  star: <path d="M0 -94L26 -34L92 -29L42 16L60 82L0 48L-60 82L-42 16L-92 -29L-26 -34Z" />, gift: <><rect x={-80} y={-50} width={160} height={124} rx={9} /><path d="M0 -50C-40 -110 -90 -90 -60 -60C-46 -48 -16 -48 0 -50C40 -110 90 -90 60 -60C46 -48 16 -48 0 -50Z" /></>};
const L = [['sheep', 330, 250, -8, 1.15], ['ketupat', 800, 190, 10, 0.95], ['cow', 1250, 240, 6, 1.05], ['star', 1650, 230, -10, 1], ['gift', 260, 800, 8, 1.05], ['camel', 700, 850, -6, 1.1], ['star', 1180, 850, 12, 0.85], ['sheep', 1640, 800, 7, 1.1]] as const;
export const K338StickerPeel: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k338b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b7a6f5" /><stop offset="1" stopColor="#8f7be8" /></linearGradient><pattern id="k338p" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={2.5} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k338b)" /><rect width={W} height={H} fill="url(#k338p)" />
      {L.map(([k, x, y, r, s], i) => {
        const u = (t - i / 8 + 1 + 0.06) % 1, peel = S(u / 0.07), fly = Math.sin(Math.PI * S((u - 0.04) / 0.2)), back = S((u - 0.2) / 0.06), z = fly, press = Math.exp(-(((u - 0.25) / 0.02) ** 2)), spin = S((u - 0.04) / 0.2) * 360, w = 1 - 0.34 * peel * (1 - back) * Math.abs(Math.sin(u * 60)) * 0.4;
        return (
          <g key={i} transform={`translate(${x} ${y - z * 60})`}>
            {z > 0.03 && <g transform={`translate(0 ${z * 60}) rotate(${r})`}><ellipse rx={124 * s} ry={100 * s} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} strokeDasharray="16 14" /></g>}
            <g transform={`translate(${8 + z * 46} ${12 + z * 88}) rotate(${r + spin}) scale(${s * (1 + z * 0.1)})`} opacity={0.24 - z * 0.08}><g fill="#2a1766" stroke="#2a1766" strokeWidth={32} strokeLinejoin="round" strokeLinecap="round">{BK[k]}</g></g>
            <g transform={`rotate(${r + spin + wave(t, 1, i / 8) * 1.5}) scale(${s * (1 + z * 0.28 - press * 0.07) * w} ${s * (1 + z * 0.28 - press * 0.07)})`}><g fill="#fffef8" stroke="#fffef8" strokeWidth={32} strokeLinejoin="round" strokeLinecap="round">{BK[k]}</g>{A[k]}
              <path d="M-60 -70Q-20 -96 30 -86" stroke="#fff" strokeOpacity={0.55} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
            {press > 0.05 && Array.from({length: 8}, (_, j) => { const a = (j / 8) * TAU; return <path key={j} d={`M${Math.cos(a) * 160 * s} ${Math.sin(a) * 140 * s}L${Math.cos(a) * (190 + press * 20) * s} ${Math.sin(a) * (168 + press * 20) * s}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={press} />; })}
          </g>);
      })}
    </svg>
  );
};
