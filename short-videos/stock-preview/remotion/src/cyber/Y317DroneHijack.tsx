import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dron low-poly ditarik keluar laluan oleh gelombang palsu dari menara merah di atas bukit ladang. */
const TER = (() => {
  const r = mulberry32(77), nx = 17, ny = 7, g = Array.from({length: ny + 1}, (_, j) => Array.from({length: nx + 1}, (_, i) => [((i + (j % 2) * 0.5) / nx) * (W + 300) - 150 + (r() - 0.5) * 40, 610 + (j / ny) ** 1.35 * 520 + (r() - 0.5) * (46 + j * 9) - (j < 3 ? 60 * Math.exp(-((((i / nx) * W - 1520) / 260) ** 2)) : 0)]));
  const o: {d: string; c: string}[] = [], pal = [['#6fb0a0', '#5a9c92', '#83c0a8'], ['#4f9a72', '#418a68', '#69ad79'], ['#8fb35a', '#7aa14e', '#a5c465'], ['#3d8560', '#327556', '#4f9668']];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i], d = g[j + 1][i + 1], p = pal[(j + Math.floor(i / 3)) % 4]; const T = (q: number[][], k: number) => o.push({d: `M${q.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`, c: p[k]}); const k = Math.floor(r() * 3); if (j % 2) { T([a, b, d], k); T([a, d, c], (k + 1) % 3); } else { T([a, b, c], k); T([b, d, c], (k + 1) % 3); } }
  return o;
})();
const Tree: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-40 10L60 26L20 4Z" fill="#1c4a40" opacity={0.4} /><path d="M-7 0H7V-26H-7Z" fill="#6e4b3a" /><path d="M0 -130L-44 -20L0 -12Z" fill="#2f7a5a" /><path d="M0 -130L44 -20L0 -12Z" fill="#1f5c48" /><path d="M0 -150L-30 -76L0 -70Z" fill="#46946a" /><path d="M0 -150L30 -76L0 -70Z" fill="#2a6b52" /></g>;

export const Y317DroneHijack: React.FC = () => {
  const t = useT(), pull = 0.5 - 0.5 * Math.cos(TAU * t), x = 960 + pull * 190 + 14 * wave(t, 5) * pull, y = 400 - pull * 26 + 20 * wave(t, 2), rot = pull * 13 + 4 * wave(t, 5) * pull - 3 * wave(t, 1, 0.25);
  const TX = 1590, TY = 292;
  const Rotor: React.FC<{x: number; y: number; s: number; p: number}> = ({x: a, y: b, s, p}) => { const c = Math.cos(TAU * (30 * t + p)), d = Math.cos(TAU * (30 * t + p) + 1.57); return <g transform={`translate(${a} ${b}) scale(${s})`}><path d="M-15 0L-10 -34H10L15 0Z" fill="#26324a" /><ellipse cy={-38} rx={104} ry={17} fill="#dff3ff" opacity={0.3} />{[c, d].map((q, i) => <path key={i} d={`M${-100 * q} -40L0 -46L${100 * q} -36L0 -32Z`} fill="#26324a" opacity={0.7} />)}<path d="M-8 -34L0 -48L8 -34Z" fill="#ffb03a" /></g>; };
  return (
    <AbsoluteFill style={{background: '#bfe3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb2d8" /><stop offset="0.5" stopColor="#c5e6e9" /><stop offset="0.75" stopColor="#ffe3bf" /></linearGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff3d4d" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3d4d" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        <path d="M150 210L210 150L290 160L330 214L286 262L196 264Z" fill="#fff4d4" /><path d="M210 150L290 160L240 214Z" fill="#fff" />
        {[[260, 330, 1.1, 0], [1180, 150, 0.8, 0.4], [1760, 420, 0.7, 0.7]].map(([a, b, s, p], i) => <g key={i} transform={`translate(${a + 46 * wave(t, 1, p)} ${b}) scale(${s})`}><path d="M-150 20L-96 -26L-30 -8L10 -54L86 -30L120 -4L168 20Z" fill="#fff" /><path d="M-150 20L-96 -26L-60 20ZM-30 -8L10 -54L30 20H-20ZM86 -30L120 -4L90 20Z" fill="#d7ecf1" /></g>)}
        <path d="M-20 640L180 500L330 590L560 460L760 600L980 510L1190 620L1420 480L1640 600L1940 490V760H-20Z" fill="#93c0c4" /><path d="M180 500L330 590L240 660ZM560 460L760 600L600 660ZM980 510L1190 620L1040 660ZM1420 480L1640 600L1500 660Z" fill="#7fb0ba" />
        {TER.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={1.2} />)}
        {/* barisan tanaman */}
        {[[300, 830, 1], [430, 870, 1.15], [150, 900, 1.3], [980, 780, 0.8], [1090, 800, 0.85], [1770, 850, 1.2], [1860, 900, 1.35], [620, 960, 1.5]].map(([a, b, s], i) => <Tree key={i} x={a} y={b} s={s} />)}
        <g transform="translate(720 800)"><path d="M-70 0V-54L-20 -84L40 -54V0Z" fill="#f4e3cf" /><path d="M40 0V-54L110 -60V-4Z" fill="#cfae94" /><path d="M-84 -50L-20 -96L46 -54L-14 -46ZM-20 -96L62 -100L122 -56L46 -50Z" fill="#d9664f" /><path d="M-24 0V-34H4V0Z" fill="#7d4a3a" /></g>
        {/* menara penyerang */}
        <circle cx={TX} cy={TY} r={230} fill="url(#rg)" opacity={0.6 + 0.3 * wave(t, 4)} />
        <path d={`M${TX - 74} 640L${TX - 12} ${TY + 20}H${TX}V640Z`} fill="#4a2b48" /><path d={`M${TX + 74} 640L${TX + 12} ${TY + 20}H${TX}V640Z`} fill="#32193a" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${TX - 66 + i * 12} ${590 - i * 60}L${TX + 56 - i * 11} ${540 - i * 60}M${TX + 66 - i * 12} ${590 - i * 60}L${TX - 56 + i * 11} ${540 - i * 60}`} stroke="#ff7d6e" strokeWidth={5} opacity={0.8} />)}
        <g transform={`translate(${TX - 8} ${TY}) rotate(-6)`}><path d="M10 -74L-44 -44L-58 0L-44 44L10 74L-8 0Z" fill="#ff6a5e" /><path d="M10 -74L-44 -44L-8 0Z" fill="#ff9a86" /><path d="M-58 0L-44 44L-8 0Z" fill="#d63d4a" /><path d="M-8 0H-84" stroke="#32193a" strokeWidth={8} /><circle cx={-86} r={13} fill="#fff" /></g>
        {/* gelombang ke dron */}
        {Array.from({length: 7}, (_, i) => { const k = (t * 3 + i / 7) % 1, a = Math.atan2(y - TY, x + 120 - (TX - 80)), d = Math.hypot(y - TY, x + 120 - (TX - 80)), q = k * d, cx = TX - 80 + Math.cos(a) * q, cy = TY + Math.sin(a) * q, h = 24 + k * 92; return <path key={i} d={`M${cx - Math.sin(a) * h} ${cy + Math.cos(a) * h}L${cx + Math.cos(a) * h * 0.42 - Math.sin(a) * h * 0.45} ${cy + Math.sin(a) * h * 0.42 + Math.cos(a) * h * 0.45}L${cx + Math.cos(a) * h * 0.42 + Math.sin(a) * h * 0.45} ${cy + Math.sin(a) * h * 0.42 - Math.cos(a) * h * 0.45}L${cx + Math.sin(a) * h} ${cy - Math.cos(a) * h}`} fill="none" stroke="#ff3d4d" strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" opacity={Math.sin(Math.PI * k) * (0.35 + 0.65 * pull)} />; })}
        {/* laluan asal */}
        <path d="M-20 520L300 440L640 400L960 400" fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="28 24" strokeDashoffset={-t * 52 * 8} strokeLinecap="round" opacity={0.85} />
        {/* bayang dron */}
        <path d={`M${x - 170} ${880}L${x} 860L${x + 170} 882L${x} 902Z`} fill="#17443b" opacity={0.35} />
        {/* dron */}
        <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1.25)`}>
          <Rotor x={-120} y={-34} s={0.72} p={0.1} /><Rotor x={128} y={-34} s={0.72} p={0.3} />
          <path d="M-120 -30L-40 -8L-44 6L-124 -20ZM128 -30L44 -8L48 6L130 -20Z" fill="#5d6f8f" />
          <path d="M-96 -6L-54 -46H58L100 -6L60 34H-58Z" fill="#eef4fb" /><path d="M-96 -6L-54 -46L-20 -6ZM58 -46L100 -6L24 -6Z" fill="#c9d6e8" /><path d="M-54 -46H58L24 -6H-20Z" fill="#ffffff" /><path d="M-96 -6H100L60 34H-58Z" fill="#a9bad2" /><path d="M-20 -6H24L60 34H0Z" fill="#8fa3c0" />
          <path d="M-70 26L-92 92M70 26L94 92M-116 94H-64M68 94H120" stroke="#26324a" strokeWidth={9} strokeLinecap="round" />
          <path d="M-28 34H28L20 62H-20Z" fill="#26324a" /><path d="M-24 60L0 48L24 60L18 88L0 98L-18 88Z" fill="#33415f" /><circle cy={75} r={13} fill="#101726" /><circle cy={75} r={6} fill="#6fd6ff" />
          <path d="M-176 26L-60 4L-52 18L-170 44ZM180 26L64 4L56 18L174 44Z" fill="#7688a8" /><Rotor x={-172} y={26} s={1} p={0} /><Rotor x={176} y={26} s={1} p={0.6} />
          <circle cy={12} r={12} fill={pull > 0.5 ? '#ff3d4d' : '#4be09a'} /><circle cy={12} r={36} fill="url(#rg)" opacity={pull} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
