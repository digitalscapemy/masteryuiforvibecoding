import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Potongan kayu: penapis air tanah liat dibelah; air keruh meresap melalui kerikil, pasir, arang, jadi jernih dan menitis. */
const r = mulberry32(342), INK = '#2b1d17', CX = 1200;
const hatch = (x: number, y: number, w: number, h: number, n: number, sl = 14) => Array.from({length: n}, () => { const X = x + r() * w, Y = y + r() * h, l = 18 + r() * 50; return `M${X.toFixed(0)} ${Y.toFixed(0)}l${sl} ${l.toFixed(0)}`; }).join('');
const SK = Array.from({length: 26}, (_, i) => { const y = 30 + i * 38; let d = `M0 ${y}`; for (let x = 0; x <= W; x += 60) d += `L${x} ${(y + 9 * Math.sin(x / 210 + i * 0.8) + 4 * Math.sin(x / 70 + i)).toFixed(1)}`; return {d, w: 2 + r() * 5, da: `${120 + r() * 300} ${14 + r() * 40}`}; });
const HP = [hatch(CX - 330, 220, 90, 640, 90), hatch(CX + 250, 220, 80, 640, 90, -12)];
const ST = [Array.from({length: 38}, (_, i) => ({x: -196 + (i % 13) * 33 + r() * 10, y: 400 + Math.floor(i / 13) * 30 + r() * 8, s: 15 + r() * 7})), Array.from({length: 190}, () => ({x: -206 + r() * 412, y: 506 + r() * 84, s: 3 + r() * 3})), Array.from({length: 74}, () => ({x: -196 + r() * 392, y: 606 + r() * 72, s: 8 + r() * 9}))];
const DR = Array.from({length: 22}, () => ({x: -190 + r() * 380, p: r(), k: 1 + Math.floor(r() * 2)}));
const MU = Array.from({length: 26}, () => ({x: -196 + r() * 392, y: 285 + r() * 95, p: r(), s: 5 + r() * 8}));

export const D342ClayFilter: React.FC = () => {
  const t = useT(), wv = (y: number, x0: number, x1: number, bot: number, k: number) => { let d = `M${x0} ${bot}`; for (let x = x0; x <= x1; x += 14) d += `L${x} ${(y + 5 * Math.sin(x / 34 + TAU * k * t)).toFixed(1)}`; return d + `L${x1} ${bot}Z`; };
  const f = (t * 5) % 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinejoin="round">
      <rect width={W} height={H} fill="#efd9b4" />{SK.map((s, i) => <path key={i} d={s.d} stroke={i < 15 ? '#4f86a0' : '#c98a55'} strokeWidth={s.w} strokeDasharray={s.da} fill="none" opacity={0.4} />)}
      <circle cx={420} cy={300} r={132} fill="#d9603b" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M420 ${300 - 158}v${-26 - (i % 2) * 24 - 8 * wave(t, 2, i / 13)}`} transform={`rotate(${i * (360 / 26)} 420 300)`} stroke="#d9603b" strokeWidth={9} strokeLinecap="round" />)}
      <path d={`M0 760L170 640L330 730L520 600L760 770V${H}H0Z`} fill="#6f9a72" stroke={INK} strokeWidth={6} /><path d={hatchA} stroke={INK} strokeWidth={4} opacity={0.6} />
      <rect y={890} width={W} height={190} fill="#a9623a" stroke={INK} strokeWidth={7} /><path d={hatchB} stroke={INK} strokeWidth={4} opacity={0.45} />
      <ellipse cx={CX + 20} cy={958} rx={420} ry={34} fill={INK} opacity={0.6} />
      {/* balang luar */}
      <path d={`M${CX - 270} 230C${CX - 380} 330 ${CX - 370} 760 ${CX - 270} 940H${CX + 270}C${CX + 370} 760 ${CX + 380} 330 ${CX + 270} 230Z`} fill="#c8703f" stroke={INK} strokeWidth={10} /><path d={HP[0]} stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d={HP[1]} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${CX - 296} 206H${CX + 296}V248H${CX - 296}Z`} fill="#e08a54" stroke={INK} strokeWidth={9} />
      <path d={`M${CX - 230} 206C${CX - 200} 130 ${CX + 200} 130 ${CX + 230} 206Z`} fill="#c8703f" stroke={INK} strokeWidth={9} /><circle cx={CX} cy={132} r={26} fill="#e08a54" stroke={INK} strokeWidth={8} />
      {/* rongga */}
      <g transform={`translate(${CX} 0)`}>
        <rect x={-218} y={264} width={436} height={640} rx={16} fill="#f6e6c6" stroke={INK} strokeWidth={8} />
        <path d={wv(286, -212, 212, 392, 2)} fill="#8a6a3a" />{MU.map((m, i) => <circle key={i} cx={m.x + 12 * wave(t, 1, m.p)} cy={m.y + 5 * wave(t, 2, m.p)} r={m.s} fill={i % 3 ? '#4a3418' : '#c9a35e'} />)}
        <rect x={-214} y={390} width={428} height={104} fill="#b8a78c" />{ST[0].map((s, i) => <ellipse key={i} cx={s.x} cy={s.y + 4} rx={s.s} ry={s.s * 0.75} fill={['#8d8272', '#cfc3ac', '#a3937a'][i % 3]} stroke={INK} strokeWidth={4} />)}
        <rect x={-214} y={494} width={428} height={104} fill="#e3b45f" />{ST[1].map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={INK} opacity={0.65} />)}
        <rect x={-214} y={598} width={428} height={96} fill="#5a4a42" />{ST[2].map((s, i) => <path key={i} d={`M${s.x - s.s} ${s.y}l${s.s} ${-s.s}l${s.s} ${s.s * 0.8}l${-s.s * 0.9} ${s.s}Z`} fill={INK} stroke="#8a7a6e" strokeWidth={2.5} />)}
        {[390, 494, 598, 694].map((y) => <path key={y} d={`M-214 ${y}H214`} stroke={INK} strokeWidth={7} />)}
        {/* titisan meresap: warna dari coklat ke biru */}
        {DR.map((d, i) => { const q = (t * d.k + d.p) % 1, y = 394 + q * 300; return <path key={i} d="M0 -13C7 -2 9 3 9 7A9 9 0 0 1 -9 7C-9 3 -7 -2 0 -13Z" transform={`translate(${d.x} ${y})`} fill={q < 0.35 ? '#8a6a3a' : q < 0.7 ? '#8fae9a' : '#4fa5c9'} stroke="#f6e6c6" strokeWidth={3} />; })}
        {[-150, -75, 0, 75, 150].map((x, i) => { const q = (t * 4 + i * 0.23) % 1, y = 700 + q * q * 92; return <path key={i} d="M0 -18C9 -4 12 3 12 9A12 12 0 0 1 -12 9C-12 3 -9 -4 0 -18Z" transform={`translate(${x} ${y}) scale(${Math.min(1, q * 5)})`} fill="#4fa5c9" stroke={INK} strokeWidth={4} />; })}
        <path d={wv(800, -212, 212, 896, 3)} fill="#4fa5c9" /><path d={wv(800, -212, 212, 812, 3)} fill="#bfe3ec" />{[0, 1, 2].map((i) => <path key={i} d={`M${-170 + i * 120} ${836 + (i % 2) * 24}q26 -10 52 0t52 0`} transform={`translate(${14 * wave(t, 2, i * 0.3)} 0)`} stroke="#eef8f6" strokeWidth={5} fill="none" strokeLinecap="round" />)}
      </g>
      {/* pili + gelas */}
      <path d={`M${CX + 330} 850H${CX + 420}V884`} stroke={INK} strokeWidth={34} fill="none" /><path d={`M${CX + 330} 850H${CX + 420}V880`} stroke="#e3b45f" strokeWidth={18} fill="none" /><path d={`M${CX + 380} 846V806M${CX + 352} 806H${CX + 408}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M0 -18C9 -4 12 3 12 9A12 12 0 0 1 -12 9C-12 3 -9 -4 0 -18Z" transform={`translate(${CX + 420} ${902 + f * f * 72}) scale(${Math.min(1, f * 5)})`} fill="#4fa5c9" stroke={INK} strokeWidth={4} />
      <path d={`M${CX + 356} 900H${CX + 484}L${CX + 470} 1040H${CX + 370}Z`} fill="#f6e6c6" fillOpacity={0.75} stroke={INK} strokeWidth={8} /><path d={`M${CX + 364} ${972 + 3 * Math.sin(TAU * f)}H${CX + 476}L${CX + 469} 1034H${CX + 371}Z`} fill="#4fa5c9" /><path d={`M${CX + 384} 916l6 100`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    </svg>
  );
};
const hatchA = hatch(60, 730, 620, 120, 70, -20), hatchB = Array.from({length: 40}, () => `M${(r() * W).toFixed(0)} ${(910 + r() * 150).toFixed(0)}h${(60 + r() * 180).toFixed(0)}`).join('');
