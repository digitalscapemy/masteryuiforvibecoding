import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Etsa sepia: mesin penekan salinan antik. Skru turun, helaian salinan keluar atas landasan penggelek. */
const INK = '#3b2314', PAP = '#efe0c0';
const R = mulberry32(216);
const hatch = (x: number, y: number, w: number, h: number, g: number, a: number, seed = 1) => { const r = mulberry32(seed); let d = ''; for (let i = 0; i < h / g; i++) { const yy = y + i * g + (r() - 0.5) * 2; d += `M${(x + r() * 8).toFixed(0)} ${yy.toFixed(1)}L${(x + w - r() * 8).toFixed(0)} ${(yy + a + (r() - 0.5) * 3).toFixed(1)}`; } return d; };
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const WALL = Array.from({length: 70}, (_, i) => { const y = 24 + i * 12; return `M0 ${y}` + Array.from({length: 24}, (_, k) => `L${(k + 1) * 80} ${(y + (R() - 0.5) * 4).toFixed(1)}`).join(''); }).join('');
const SPEC = Array.from({length: 260}, () => ({x: R() * W, y: R() * H, r: 0.8 + R() * 2}));
const MX = 720;

const Doc: React.FC = () => <g><path d="M-120 26L-84 -26H132L96 26Z" fill="#fbf1d9" stroke={INK} strokeWidth={4} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-88 + i * 8} ${15 - i * 11}H${i === 3 ? 20 : 72 + i * 8}`} stroke={INK} strokeWidth={3.4} opacity={0.75} />)}</g>;

export const Y216CopyPress: React.FC = () => {
  const t = useT(), cyc = (t * 3) % 1;
  const down = ss(cyc / 0.32) * (1 - ss((cyc - 0.45) / 0.35)), ang = down * 540, py = 560 + down * 96;
  const threads = Array.from({length: 24}, (_, i) => `M${MX - 27} ${166 + i * 17 + ((down * 96) % 17)}l54 -12`).join('');
  return (
    <AbsoluteFill style={{background: PAP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="p" cx="0.55" cy="0.42" r="0.8"><stop offset="0" stopColor="#fbf3dd" /><stop offset="0.6" stopColor="#efdfba" /><stop offset="1" stopColor="#c9ab78" /></radialGradient>
          <radialGradient id="cl" cx="0.72" cy="0.36" r="0.6"><stop offset="0" stopColor="#000" /><stop offset="0.5" stopColor="#333" /><stop offset="1" stopColor="#fff" /></radialGradient><mask id="mw"><rect width={W} height={H} fill="url(#cl)" /></mask>
          <clipPath id="sk"><rect x={MX - 28} y={150} width={56} height={py - 190} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#p)" />
        <path d={WALL} stroke={INK} strokeWidth={2} fill="none" opacity={0.3} mask="url(#mw)" />
        {/* tingkap bulat kerja */}
        <path d={hatch(0, 850, W, 230, 9, 0, 4)} stroke={INK} strokeWidth={2.6} opacity={0.5} /><path d="M0 846H1920" stroke={INK} strokeWidth={7} />
        {/* kaki meja mesin */}
        <path d="M380 770H1910V812H380Z" fill="#d9bd8a" stroke={INK} strokeWidth={6} /><path d={hatch(386, 790, 1520, 20, 5, 0, 6)} stroke={INK} strokeWidth={2} opacity={0.6} />
        {[440, 960, 1420, 1840].map((x, i) => <g key={x}><path d={`M${x} 812C${x + 22} 850 ${x - 18} 880 ${x + 4} 930L${x - 14} 990H${x + 58}L${x + 40} 930C${x + 62} 880 ${x + 22} 850 ${x + 44} 812Z`} fill="#cfae78" stroke={INK} strokeWidth={5} /><path d={hatch(x + 22, 820, 20, 160, 7, 5, i)} stroke={INK} strokeWidth={2} /></g>)}
        <path d={hatch(360, 996, 1540, 40, 6, 3, 7)} stroke={INK} strokeWidth={3} opacity={0.6} />
        {/* rangka penekan */}
        <path d="M430 300C430 180 560 150 720 150C880 150 1010 180 1010 300V770H944V330C944 260 860 232 720 232C580 232 496 260 496 330V770H430Z" fill="#dcbf8b" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d={hatch(472, 330, 22, 436, 7, 6, 8) + hatch(984, 300, 24, 466, 7, 6, 9) + hatch(560, 212, 320, 22, 5, 0, 10)} stroke={INK} strokeWidth={2.4} opacity={0.85} />
        {[[463, 420], [977, 420], [463, 640], [977, 640]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill="#b98f52" stroke={INK} strokeWidth={4} /><path d={`M${x - 9} ${y + 5}l18 -10`} stroke={INK} strokeWidth={3} /></g>)}
        <path d="M548 178C590 160 650 158 690 158M750 158C800 160 850 164 890 178" stroke="#fff6e0" strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* skru */}
        <rect x={MX - 28} y={110} width={56} height={py - 150} fill="#e9d3a2" stroke={INK} strokeWidth={5} /><g clipPath="url(#sk)"><path d={threads} stroke={INK} strokeWidth={5} /></g><path d={`M${MX + 14} 120V${py - 50}`} stroke={INK} strokeWidth={8} opacity={0.3} />
        <path d="M660 216H780V262H660Z" fill="#b98f52" stroke={INK} strokeWidth={6} /><path d={hatch(728, 220, 48, 40, 6, 0, 12)} stroke={INK} strokeWidth={2.4} />
        {/* roda tangan (elips) */}
        <g transform={`translate(${MX} ${104 + down * 34})`}>
          <path d="M-14 0h28v40h-28z" fill="#b98f52" stroke={INK} strokeWidth={4} />
          <ellipse rx={196} ry={42} fill="none" stroke={INK} strokeWidth={34} /><ellipse rx={196} ry={42} fill="none" stroke="#c99f60" strokeWidth={22} />
          {[0, 90, 180, 270].map((a) => { const q = ((a + ang) / 360) * TAU, x = Math.cos(q) * 196, y = Math.sin(q) * 42; return <g key={a}><path d={`M0 0L${x} ${y}`} stroke={INK} strokeWidth={20} /><path d={`M0 0L${x} ${y}`} stroke="#dcbf8b" strokeWidth={11} /><circle cx={x} cy={y - 14} r={19} fill="#7a4a24" stroke={INK} strokeWidth={5} /><circle cx={x - 5} cy={y - 20} r={5} fill="#f4dfb4" /></g>; })}
          <ellipse rx={34} ry={14} fill="#b98f52" stroke={INK} strokeWidth={5} />
        </g>
        {/* landasan + helaian */}
        <path d="M516 738H1920V770H516Z" fill="#b98f52" stroke={INK} strokeWidth={5} />
        {Array.from({length: 15}, (_, i) => <g key={i} transform={`translate(${1056 + i * 64} 742) rotate(${t * 360 * 6})`}><circle r={20} fill="#e2c794" stroke={INK} strokeWidth={5} /><path d="M-12 0H12M0 -12V12" stroke={INK} strokeWidth={4} /></g>)}
        {Array.from({length: 5}, (_, i) => { const u = i + (cyc < 0.62 ? 0 : ss((cyc - 0.62) / 0.38)); return <g key={i} transform={`translate(${MX + u * 300} ${u < 0.6 ? 706 : 696})`}><Doc /></g>; })}
        <g transform={`translate(${MX - 300 + (cyc < 0.62 ? 0 : ss((cyc - 0.62) / 0.38)) * 300} 706)`} opacity={cyc < 0.62 ? 0 : 1}><Doc /></g>
        {/* plat */}
        <path d={`M${MX - 176} ${py - 44}H${MX + 176}L${MX + 196} ${py}V${py + 26}H${MX - 196}V${py}Z`} fill="#dcbf8b" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={hatch(MX - 186, py + 4, 372, 22, 5, 0, 13) + hatch(MX + 60, py - 40, 118, 40, 6, 0, 14)} stroke={INK} strokeWidth={2.4} />
        <path d={`M${MX - 60} ${py - 74}H${MX + 60}L${MX + 82} ${py - 44}H${MX - 82}Z`} fill="#b98f52" stroke={INK} strokeWidth={5} /><path d={`M${MX - 160} ${py - 34}H${MX + 20}`} stroke="#fff6e0" strokeWidth={5} />
        {/* kesan tekanan */}
        {[-1, 1].map((s) => [0, 1, 2].map((i) => { const u = pulseAt(cyc, 0.36); return <path key={`${s}${i}`} d={`M${MX + s * (214 + i * 6 + 26 * u)} ${676 + i * 20}l${s * 30 * u} ${(i - 1) * 9}`} stroke={INK} strokeWidth={5} opacity={u} strokeLinecap="round" />; }))}
        {SPEC.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={INK} opacity={0.16 + 0.06 * wave(t, 2, i * 0.07)} />)}
        <path d="M34 34H1886V1046H34Z" fill="none" stroke={INK} strokeWidth={4} opacity={0.55} /><path d="M48 48H1872V1032H48Z" fill="none" stroke={INK} strokeWidth={1.6} opacity={0.55} />
      </svg>
    </AbsoluteFill>
  );
};
function pulseAt(x: number, c: number) { return Math.exp(-(((x - c) / 0.07) ** 2)); }
