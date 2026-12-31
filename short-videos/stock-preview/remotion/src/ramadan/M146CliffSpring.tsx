import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut berlapis: rumah putih di tepi mata air bawah tebing Blagaj, sungai zamrud mengalir keluar dari gua, layang-layang berpusing. */
const r = mulberry32(146);
const jag = (pts: [number, number][], amp: number, seed: number) => { const q = mulberry32(seed); let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 62)); for (let k = 1; k <= n; k++) { const u = k / n, e = k === n ? 0 : 1; d += `L${(a[0] + (b[0] - a[0]) * u + (q() - 0.5) * amp * e).toFixed(0)} ${(a[1] + (b[1] - a[1]) * u + (q() - 0.5) * amp * e).toFixed(0)}`; } } return d + 'Z'; };
const CLIFF = [
  {d: jag([[-60, 250], [300, 190], [620, 250], [980, 170], [1360, 240], [1700, 180], [1980, 250], [1980, 900], [-60, 900]], 46, 1), c: '#c9d3d6'},
  {d: jag([[-60, 330], [260, 300], [560, 370], [900, 320], [1240, 380], [1560, 300], [1980, 350], [1980, 900], [-60, 900]], 50, 2), c: '#aebcc2'},
  {d: jag([[-60, 400], [240, 420], [520, 480], [780, 440], [1000, 470], [1340, 430], [1640, 400], [1980, 420], [1980, 900], [1420, 900], [1360, 700], [1180, 590], [960, 572], [760, 620], [640, 760], [620, 900], [-60, 900]], 44, 3), c: '#8fa1ab'},
  {d: jag([[-60, 520], [180, 540], [420, 600], [560, 700], [540, 900], [-60, 900]], 46, 4), c: '#70858f'}, {d: jag([[1980, 500], [1760, 540], [1560, 600], [1450, 700], [1470, 900], [1980, 900]], 46, 5), c: '#70858f'},
];
const CRACK = Array.from({length: 38}, () => { const x = r() * W, y = 260 + r() * 330; return `M${x.toFixed(0)} ${y.toFixed(0)}l${(r() * 30 - 15).toFixed(0)} ${(20 + r() * 40).toFixed(0)}l${(r() * 40 - 20).toFixed(0)} ${(16 + r() * 40).toFixed(0)}`; }).join('');
const BUSH = Array.from({length: 26}, (_, i) => ({x: (i / 26) * W + r() * 60, y: 250 + r() * 300, s: 0.5 + r() * 0.7, c: ['#5f8a5a', '#7da56a', '#46704c'][i % 3]}));
const WL = [{y: 806, a: 9, l: 150, c: '#0d4f52', k: 1}, {y: 838, a: 11, l: 190, c: '#12696a', k: 2}, {y: 876, a: 13, l: 230, c: '#188a82', k: 1}, {y: 924, a: 15, l: 280, c: '#28a998', k: 2}, {y: 980, a: 18, l: 340, c: '#4cc7b0', k: 1}, {y: 1036, a: 20, l: 400, c: '#7eddc4', k: 2}];
const Sh: React.FC<{d: string; c: string; dy?: number}> = ({d, c, dy = 11}) => <g><path d={d} fill="#0f2a33" opacity={0.14} transform={`translate(4 ${-dy * 1.5})`} /><path d={d} fill="#0f2a33" opacity={0.2} transform={`translate(2 ${-dy * 0.7})`} /><path d={d} fill={c} /></g>;
const win = (x: number, y: number, w: number, h: number) => `M${x} ${y + h}V${y + h * 0.32}Q${x + w / 2} ${y - h * 0.14} ${x + w} ${y + h * 0.32}V${y + h}Z`;

export const M146CliffSpring: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#eaf1ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7efdc" /><stop offset="1" stopColor="#dfeae8" /></linearGradient>
          <radialGradient id="cv" cx="0.5" cy="0.8" r="0.75"><stop offset="0" stopColor="#0a3a40" /><stop offset="1" stopColor="#0b1f28" /></radialGradient>
          <pattern id="fb" width="110" height="90" patternUnits="userSpaceOnUse"><path d="M8 14l12 4M60 30l14 -4M30 66l10 4M90 74l11 -3M76 8l8 5" stroke="#23404a" strokeWidth="1.6" opacity="0.13" strokeLinecap="round" /></pattern>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.32" /><stop offset="0.5" stopColor="#fff6d8" stopOpacity="0" /><stop offset="1" stopColor="#0f2a33" stopOpacity="0.2" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <g><circle cx={1500} cy={120} r={66} fill="#0f2a33" opacity={0.12} transform="translate(4 -10)" /><circle cx={1500} cy={120} r={66} fill="#f3c566" /></g>
        <Sh d={CLIFF[0].d} c={CLIFF[0].c} /><Sh d={CLIFF[1].d} c={CLIFF[1].c} /><path d={CRACK} stroke="#6f828c" strokeWidth={5} fill="none" opacity={0.4} strokeLinejoin="round" />
        {BUSH.filter((b) => b.y < 430).map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s}) rotate(${wave(t, 1, i * 0.13) * 2})`}><path d="M-60 10C-74 -14 -44 -34 -26 -24C-16 -50 26 -46 32 -22C54 -30 70 -6 58 10Z" fill="#0f2a33" opacity={0.18} transform="translate(3 -8)" /><path d="M-60 10C-74 -14 -44 -34 -26 -24C-16 -50 26 -46 32 -22C54 -30 70 -6 58 10Z" fill={b.c} /></g>)}
        {/* gua */}
        <path d="M600 900V740Q640 560 960 552Q1310 560 1400 740V900Z" fill="url(#cv)" />{[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 60} 900V${760 - i * 20}Q${760 + i * 40} ${636 + i * 26} 980 ${628 + i * 28}Q${1240 - i * 40} ${636 + i * 26} ${1300 - i * 60} ${760 - i * 20}V900Z`} fill={['#0f3a42', '#0c2f38', '#08222b'][i]} />)}
        {[760, 850, 1060, 1190].map((x, i) => <path key={x} d={`M${x - 16} ${590 + (i % 2) * 8}L${x} ${650 + i * 11}L${x + 16} ${592 + (i % 2) * 8}Z`} fill="#70858f" />)}
        <Sh d={CLIFF[2].d} c={CLIFF[2].c} />
        {/* aliran keluar gua */}
        {[0, 1, 2, 3, 4, 5].map((i) => { const p = (t * 2 + i / 6) % 1, y = 768 + p * p * 60, w = 90 + p * 330; return <path key={i} d={`M${985 - w} ${y}Q${985 - w * 0.4} ${y + 12} 985 ${y + 4}T${985 + w} ${y}L${985 + w} ${y + 5 + p * 7}Q${985 + w * 0.4} ${y + 20} 985 ${y + 12}T${985 - w} ${y + 5 + p * 7}Z`} fill="#9be8d6" opacity={Math.sin(p * Math.PI) * 0.75} />; })}
        <Sh d={CLIFF[4].d} c={CLIFF[4].c} /><Sh d={CLIFF[3].d} c={CLIFF[3].c} />
        {/* rumah tekke */}
        <g transform="translate(300 0)">
          <Sh d="M-20 850V560H210V520H430V850Z" c="#fbf6ea" /><path d="M330 850V520H430V850Z" fill="#dcd9cf" /><path d="M-20 850V800H430V850Z" fill="#b9b6aa" />
          <Sh d="M-52 566L20 486H190L232 566Z" c="#b5533c" dy={7} /><Sh d="M176 526L238 432H404L468 526Z" c="#c8654a" dy={7} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${192 + i * 15} ${506 - i * 22}H${452 - i * 15}`} stroke="#8f3d2c" strokeWidth={4} strokeDasharray="15 5" opacity={0.6} />)}{[0, 1, 2].map((i) => <path key={i} d={`M${-36 + i * 17} ${548 - i * 20}H${222 - i * 10}`} stroke="#7f3325" strokeWidth={4} strokeDasharray="15 5" opacity={0.6} />)}
          <path d="M300 432V396H338V432Z" fill="#e9e2d2" /><path d="M294 396H344L319 372Z" fill="#8f3d2c" />
          {/* anjung kayu */}
          <Sh d="M190 690V586H452V690Z" c="#8a5a38" dy={6} /><path d="M190 690V676H452V690ZM190 598V586H452V598Z" fill="#5f3a22" />{Array.from({length: 7}, (_, i) => <g key={i}><path d={win(203 + i * 35, 604, 25, 66)} fill="#ffd98a" opacity={0.86 + 0.14 * wave(t, 2, i * 0.21)} /><path d={`M${215.5 + i * 35} 610V670M${203 + i * 35} 642h25`} stroke="#5f3a22" strokeWidth={3} /></g>)}{[206, 260, 380, 436].map((x) => <path key={x} d={`M${x - 5} 690L${x - 26} 742H${x - 14}L${x + 9} 690Z`} fill="#5f3a22" />)}
          {[8, 66, 124].map((x, i) => <g key={x}><path d={win(x, 600, 34, 62)} fill="#5f3a22" /><path d={win(x + 5, 607, 24, 53)} fill={i === 1 ? '#ffd98a' : '#3f6f78'} /></g>)}{[8, 66, 240, 300, 380].map((x) => <g key={x}><path d={win(x, 724, 34, 60)} fill="#5f3a22" /><path d={win(x + 5, 731, 24, 51)} fill="#3f6f78" /></g>)}<path d={win(126, 712, 58, 138)} fill="#5f3a22" /><path d={win(133, 722, 44, 128)} fill="#1f6f68" /><path d="M155 722V850" stroke="#5f3a22" strokeWidth={3} />
        </g>
        {/* teres batu + pasu bunga + dewangga */}
        <Sh d="M180 860V816H800L836 860Z" c="#d9d4c6" dy={6} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${226 + i * 66} 818V858`} stroke="#a5a294" strokeWidth={3} />)}{[250, 520, 700, 770].map((x, i) => <g key={x} transform={`translate(${x} 816)`}><path d="M-17 -28H17L12 0H-12Z" fill="#c8654a" />{[-14, -5, 5, 14].map((q, k) => <g key={q} transform={`rotate(${q * 2 + wave(t, 2, i * 0.2 + k * 0.1) * 4} 0 -28)`}><path d={`M0 -28V${-54 - (k % 2) * 8}`} stroke="#46704c" strokeWidth={4} /><circle cy={-58 - (k % 2) * 8} r={9} fill={['#e4577a', '#f3c566', '#e4577a', '#fff'][k]} transform={`translate(${q * 0.5} 0)`} /></g>)}</g>)}
        {/* pokok kanan */}
        <g transform={`translate(1660 850) rotate(${wave(t, 1) * 1.2})`}><path d="M-13 30C-6 -60 -10 -120 -34 -170L-20 -176C-2 -130 2 -110 4 -80C14 -130 30 -160 56 -186L66 -176C36 -130 16 -60 16 30Z" fill="#6b4a34" />{[[-60, -210, 1.2, '#46704c'], [50, -230, 1.35, '#5f8a5a'], [-6, -290, 1.25, '#7da56a']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-84 34C-112 0 -76 -44 -42 -32C-30 -76 40 -76 50 -34C86 -40 106 4 80 34C40 48 -40 48 -84 34Z" fill="#0f2a33" opacity={0.2} transform="translate(4 -9)" /><path d="M-84 34C-112 0 -76 -44 -42 -32C-30 -76 40 -76 50 -34C86 -40 106 4 80 34C40 48 -40 48 -84 34Z" fill={c as string} /></g>)}</g>
        {/* lapisan sungai */}
        {WL.map((w, i) => { const n = Math.ceil(W / w.l) + 3, dir = 1, off = ((t * w.k + i * 0.21) % 1) * w.l * dir; return <g key={i}><g transform={`translate(${off - w.l * 1.5} 0)`}><Sh d={`M0 ${w.y}` + `q${w.l / 4} ${-w.a * 1.6} ${w.l / 2} 0t${w.l / 2} 0`.repeat(n) + `V1120H0Z`} c={w.c} dy={8} />{Array.from({length: n}, (_, k) => <path key={k} d={`M${k * w.l + w.l * 0.08} ${w.y + 17 + i * 2}q${w.l * 0.17} ${-w.a} ${w.l * 0.34} 0`} stroke="#e8fff6" strokeWidth={4 + i} fill="none" strokeLinecap="round" opacity={0.5} />)}</g></g>; })}
        {/* burung layang mengelilingi tebing */}
        {Array.from({length: 7}, (_, i) => { const a = (t + i / 7 + (i % 3) * 0.02) * TAU, R = 250 + (i % 3) * 60, x = 960 + Math.cos(a) * R * 1.5, y = 210 + Math.sin(a) * R * 0.3, f = wave(t, 9, i * 0.3) * 0.4, d = Math.sin(a) > 0 ? -1 : 1, s = 0.8 + 0.25 * Math.sin(a); return <g key={i} transform={`translate(${x} ${y}) scale(${s * d} ${s})`}><path d={`M34 0Q14 -10 0 -4Q-14 ${-34 * (0.7 + f)} -44 ${-40 * (0.7 + f)}Q-22 -8 -14 2L-44 14L-20 11L-34 26Q0 14 34 0Z`} fill="#0f2a33" opacity={0.16} transform="translate(6 12)" /><path d={`M34 0Q14 -10 0 -4Q-14 ${-34 * (0.7 + f)} -44 ${-40 * (0.7 + f)}Q-22 -8 -14 2L-44 14L-20 11L-34 26Q0 14 34 0Z`} fill="#23404a" /></g>; })}
        <rect width={W} height={H} fill="url(#fb)" /><rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
