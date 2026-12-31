import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(44), dm = Array.from({length: 90}, () => [r(), r(), r()]);
const Horn: React.FC<{s: number; t: number}> = ({s, t}) => { const n = 26, pt = Array.from({length: n}, (_, i) => { const u = i / (n - 1), a = -1.9 + u * 6.4, R = 118 * (1 - u * 0.72); return {x: 128 + Math.cos(a) * R, y: -112 + Math.sin(a) * R * 0.96, w: 46 * (1 - u * 0.62), a}; }); return (
  <g transform={`scale(${s} 1) rotate(${wave(t, 1, 0.1) * 0.8})`}>{pt.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${(p.a * 360) / TAU})`}><ellipse rx={p.w} ry={p.w * 0.62} fill={i % 2 ? '#fdf9ef' : '#e9dfcb'} stroke="#cdbd9c" strokeWidth={2.5} /></g>)}</g>); };
export const K344NapkinRam: React.FC = () => {
  const t = useT(), g = 0.85 + 0.15 * wave(t, 5) * wave(t, 3, 0.2), sh = ((t * 2) % 1) * 1.6 - 0.3;
  const cut = (d: string, x: number, rot: number) => <g transform={`translate(${x} 560) rotate(${rot})`}><path d={d} fill="#07150f" opacity={0.5} transform="translate(14 18)" /><path d={d} fill="url(#k344g)" /><path d={d} fill="#fff" opacity={0.55} clipPath="url(#k344q)" /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="k344b" cx="0.3" cy="0.35" r="0.95"><stop offset="0" stopColor="#2f6a50" /><stop offset="1" stopColor="#0b2419" /></radialGradient><radialGradient id="k344p" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#d9cdb3" /></radialGradient>
        <linearGradient id="k344g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a6320" /><stop offset="0.4" stopColor="#ffe7a6" /><stop offset="1" stopColor="#a97b2c" /></linearGradient><radialGradient id="k344f"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.8" /><stop offset="0.35" stopColor="#ffb84f" stopOpacity="0.3" /><stop offset="1" stopColor="#ff9a2c" stopOpacity="0" /></radialGradient>
        <linearGradient id="k344n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dccfb4" /></linearGradient><clipPath id="k344q"><rect x={-90} y={-330 + sh * 700} width={180} height={64} transform="rotate(-24)" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#k344b)" />{dm.map(([a, b, c], i) => <path key={i} transform={`translate(${a * W} ${b * H}) rotate(${c * 360})`} d="M0 0C16 -26 48 -20 46 4C44 24 18 24 18 6" stroke="#8fc4a5" strokeOpacity={0.12} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {/* pinggan */}
      <g transform="translate(760 560)"><circle r={450} fill="#04100a" opacity={0.5} cx={22} cy={32} /><circle r={440} fill="url(#k344g)" /><circle r={424} fill="#174c37" />{Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${i * 10 + t * 10}) translate(0 -388)`} d="M0 -20C14 -8 14 8 0 20C-14 8 -14 -8 0 -20Z" fill="#d9a94a" opacity={0.85} />)}<circle r={352} fill="url(#k344g)" /><circle r={344} fill="url(#k344p)" /><circle r={262} fill="none" stroke="#cbbd9c" strokeWidth={5} /><path d="M-300 -100A316 316 0 0 1 -120 -290" stroke="#fff" strokeWidth={15} strokeOpacity={0.9} fill="none" strokeLinecap="round" />
        {/* napkin biri-biri */}
        <g transform={`translate(0 34) scale(${1.12 + 0.008 * wave(t, 2)})`}>
          <g transform="translate(12 22)" opacity={0.22}><path d="M-104 -150H104L78 120L0 218L-78 120Z" fill="#2a2010" /><circle cx={-150} cy={-110} r={130} fill="#2a2010" /><circle cx={150} cy={-110} r={130} fill="#2a2010" /></g>
          <path d="M-96 -86L-250 -10L-150 40L-70 -10ZM96 -86L250 -10L150 40L70 -10Z" fill="#e4d8bf" stroke="#cdbd9c" strokeWidth={3} /><path d="M-96 -86L-150 40L-70 -10ZM96 -86L150 40L70 -10Z" fill="#fbf6ea" />
          <Horn s={-1} t={t} /><Horn s={1} t={t} />
          <path d="M-106 -150L0 -196L106 -150L80 116L0 214L-80 116Z" fill="url(#k344n)" stroke="#cdbd9c" strokeWidth={3} /><path d="M0 -196L-106 -150L-80 116L0 214Z" fill="#fff" opacity={0.5} /><path d="M-106 -150L0 -60L106 -150L0 -196Z" fill="#f0e6d0" stroke="#cdbd9c" strokeWidth={3} /><path d="M0 -60V120M-80 116L0 120L80 116" stroke="#cdbd9c" strokeWidth={3.5} fill="none" /><path d="M-80 116L0 120L80 116L0 214Z" fill="#e4d8bf" />
          <circle cx={-44} cy={-2} r={10} fill="#174c37" /><circle cx={44} cy={-2} r={10} fill="#174c37" /><g transform="translate(0 -128)"><circle r={28} fill="url(#k344g)" />{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a + 180})`} d="M0 0Q22 -30 0 -62Q-22 -30 0 0Z" fill="#5c9a6c" />)}<circle r={15} fill="#e8b84e" /><circle cx={-4} cy={-5} r={4} fill="#fff" opacity={0.8} /></g>
        </g>
      </g>
      {cut('M-34 -330V-190Q-34 -140 -12 -128V320Q0 334 12 320V-128Q34 -140 34 -190V-330H24V-200H14V-330H4V-200H-6V-330H-16V-200H-24V-330Z', 220, -2)}{cut('M-14 -330Q44 -280 40 -60L12 -40V320Q0 334 -12 320V-330Z', 1290, 2)}{cut('M-6 -20Q-46 -50 -46 -190Q-40 -300 0 -304Q40 -300 46 -190Q46 -50 6 -20L12 320Q0 334 -12 320Z', 1400, 3)}
      {/* lilin dan ranting */}
      {[[1690, 330, 0], [1610, 690, 0.4]].map(([x, y, p], i) => { const f = 1 + 0.1 * wave(t, 7, p) + 0.06 * wave(t, 11, p); return <g key={i} transform={`translate(${x} ${y})`}><circle r={390} fill="url(#k344f)" opacity={g} /><circle cx={12} cy={18} r={104} fill="#04100a" opacity={0.45} /><circle r={98} fill="url(#k344g)" /><circle r={80} fill="#fff3d2" /><circle r={66} fill="#ffe3a0" /><circle r={9} fill="#5a3a14" /><path transform={`scale(${f}) rotate(${wave(t, 3, p) * 14})`} d="M0 26C-30 10 -20 -26 0 -58C20 -26 30 10 0 26Z" fill="#ffb03a" /><path transform={`scale(${f * 0.6}) rotate(${wave(t, 3, p) * 14})`} d="M0 26C-30 10 -20 -26 0 -58C20 -26 30 10 0 26Z" fill="#fffbe0" /></g>; })}
      <g transform={`translate(1840 1010) rotate(${-64 + wave(t, 1) * 1.5})`}><path d="M0 0Q-20 -260 40 -560" stroke="#7a5a38" strokeWidth={9} fill="none" />{Array.from({length: 13}, (_, i) => <path key={i} transform={`translate(${-10 + i * i * 0.35} ${-40 - i * 40}) rotate(${(i % 2 ? 58 : -58) + wave(t, 2, i * 0.08) * 4})`} d="M0 0Q22 -40 0 -92Q-22 -40 0 0Z" fill={i % 3 ? '#6fa57b' : '#8fc098'} />)}</g>
    </svg>
  );
};
