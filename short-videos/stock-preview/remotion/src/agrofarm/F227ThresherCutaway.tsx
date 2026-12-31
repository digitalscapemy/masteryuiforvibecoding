import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Plat mekanikal vintaj: mesin peluruh dengan sisi dibuka; dram bergigi, penggoncang jerami, kipas, ayak, karung. */
const K = '#2b2a2c', GRN = '#3f7058', DGN = '#28503f', RD = '#b8402e', CR = '#f0e4c8', GO = '#e2ac3e';
const DR = {x: 760, y: 420, r: 132};
const Pulley: React.FC<{x: number; y: number; r: number; k: number; t: number; c?: string}> = ({x, y, r, k, t, c = RD}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="none" stroke={K} strokeWidth={17} /><circle r={r} fill="none" stroke={c} strokeWidth={10} /><g transform={`rotate(${t * 360 * k})`}>{Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72})`} d={`M-5 0C-9 ${-r * 0.4} 9 ${-r * 0.6} 0 ${-r + 4}`} stroke={K} strokeWidth={9} fill="none" />)}{Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72})`} d={`M-5 0C-9 ${-r * 0.4} 9 ${-r * 0.6} 0 ${-r + 4}`} stroke={c} strokeWidth={4} fill="none" />)}</g><circle r={13} fill={K} /><circle r={7} fill={GO} /></g>;
const Belt: React.FC<{a: [number, number, number]; b: [number, number, number]; t: number; k: number}> = ({a, b, t, k}) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]), o = Math.acos((a[2] - b[2]) / d), p = (c: number[], q: number) => `${(c[0] + Math.cos(q) * (c[2] + 9)).toFixed(1)} ${(c[1] + Math.sin(q) * (c[2] + 9)).toFixed(1)}`; const D = `M${p(a, an + o)}L${p(b, an + o)}M${p(a, an - o)}L${p(b, an - o)}`; const arcs = `M${p(a, an + o)}A${a[2] + 9} ${a[2] + 9} 0 ${o < Math.PI / 2 ? 1 : 0} 1 ${p(a, an - o)}M${p(b, an - o)}A${b[2] + 9} ${b[2] + 9} 0 ${o > Math.PI / 2 ? 1 : 0} 1 ${p(b, an + o)}`; return <g fill="none"><path d={D + arcs} stroke={K} strokeWidth={9} /><path d={D} stroke="#8d6a48" strokeWidth={5} strokeDasharray="22 8" strokeDashoffset={-t * 30 * k} /></g>; };
const Straw: React.FC<{x: number; y: number; r: number; s?: number; ear?: boolean}> = ({x, y, r, s = 1, ear}) => <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s})`}><path d="M-52 0Q0 -5 50 2" stroke="#8d6420" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-52 0Q0 -5 50 2" stroke="#efc760" strokeWidth={3.6} fill="none" strokeLinecap="round" />{ear && <g>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={50 + i * 10} cy={(i % 2 ? 4 : -4) + 2} rx={8} ry={4.6} fill={GO} stroke={K} strokeWidth={1.6} transform={`rotate(${i % 2 ? 22 : -22} ${50 + i * 10} 0)`} />)}<path d="M90 0l22 -6M90 2l24 2M88 4l20 9" stroke="#8d6420" strokeWidth={1.8} /></g>}</g>;

export const F227ThresherCutaway: React.FC = () => {
  const t = useT(), sh = TAU * t * 10, ox = Math.cos(sh) * 9, oy = Math.sin(sh) * 7;
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="hat" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V9" stroke={K} strokeWidth={1.6} opacity={0.24} /></pattern>
          <radialGradient id="pap" cx="0.5" cy="0.4" r="0.85"><stop offset="0" stopColor="#f7eed6" /><stop offset="1" stopColor="#dcc89c" /></radialGradient>
          <clipPath id="in"><path d="M560 330L660 250H1420V560L1300 760H600L560 560Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pap)" />
        {Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 3); return <ellipse key={i} cx={r() * W} cy={r() * H} rx={3 + r() * 26} ry={2 + r() * 12} fill="#b48f56" opacity={0.05} />; })}
        <path d="M0 930C400 918 900 938 1920 926V1080H0Z" fill="#cdb27c" /><path d="M0 930C400 918 900 938 1920 926" stroke={K} strokeWidth={5} fill="none" /><rect y={930} width={W} height={150} fill="url(#hat)" />
        {/* timbunan jerami kanan */}
        <path d="M1440 932C1480 800 1560 700 1640 690C1730 700 1800 800 1846 932Z" fill="#d9a840" stroke={K} strokeWidth={5} />{Array.from({length: 90}, (_, i) => { const r = mulberry32(i + 10), v = r(), w = 200 * (1 - v * v) + 20; return <Straw key={i} x={1642 + (r() * 2 - 1) * w * 0.86} y={914 - v * 210} r={r() * 180} s={0.7} />; })}
        {/* roda besar pengangkut */}
        {[660, 1290].map((x, i) => <g key={x}><path d={`M${x - 90} 780H${x + 90}V820H${x - 90}Z`} fill={DGN} stroke={K} strokeWidth={5} /><circle cx={x} cy={850} r={i ? 80 : 74} fill="none" stroke={K} strokeWidth={24} /><circle cx={x} cy={850} r={i ? 80 : 74} fill="none" stroke="#8d8f92" strokeWidth={12} />{Array.from({length: 12}, (_, j) => <path key={j} transform={`rotate(${j * 30} ${x} 850)`} d={`M${x} 836V${770 + (i ? 0 : 6)}`} stroke={RD} strokeWidth={8} />)}<circle cx={x} cy={850} r={18} fill={RD} stroke={K} strokeWidth={5} /></g>)}
        {/* badan: dalam gelap */}
        <path d="M560 330L660 250H1420V560L1300 760H600L560 560Z" fill="#5a4a3c" /><path d="M560 330L660 250H1420V560L1300 760H600L560 560Z" fill="url(#hat)" />
        <g clipPath="url(#in)">
          {/* jerami masuk dan lalu atas dram */}
          {Array.from({length: 26}, (_, i) => { const u = (t * 2 + i / 26) % 1, x = 470 + u * 1010, rr = mulberry32(i), y0 = u < 0.3 ? 392 - u * 330 : 296 + (u - 0.3) * 40, y = y0 + 90 * (u > 0.42 ? Math.min(1, (u - 0.42) * 4) : 0) + (u > 0.42 ? Math.sin(sh + x / 70) * 9 : 0) + (rr() - 0.5) * 44; return <Straw key={i} x={x} y={y} r={(rr() - 0.5) * 40 + (u < 0.3 ? -20 : 0) + (u > 0.4 ? Math.sin(sh * 0.5 + i) * 0 : 0)} s={0.95} ear={u < 0.3} />; })}
          {/* penggoncang jerami */}
          <g transform={`translate(${ox} ${oy})`}><path d="M930 452L1440 418V446L930 482Z" fill="#a9743f" stroke={K} strokeWidth={5} />{Array.from({length: 10}, (_, i) => <path key={i} d={`M${950 + i * 50} ${450 - i * 3.4}l26 -26l4 24Z`} fill="#c98f52" stroke={K} strokeWidth={4} />)}</g>
          {/* bijirin gugur */}
          {Array.from({length: 120}, (_, i) => { const r = mulberry32(i + 200), u = (t * (4 + (i % 3)) + r()) % 1, x0 = 660 + r() * 640, y0 = x0 < 900 ? 566 : 480, y1 = 640, v = u * u; return <ellipse key={i} cx={x0 + (r() - 0.5) * 20 + u * 24} cy={y0 + (y1 - y0) * v} rx={7} ry={4} fill={i % 3 ? GO : '#f6d680'} stroke={K} strokeWidth={1.3} transform={`rotate(${r() * 360 + u * 200} ${x0 + u * 24} ${y0 + (y1 - y0) * v})`} />; })}
          {/* ayak + lapisan bijirin bergerak */}
          <g transform={`translate(${-ox} ${oy * 0.6})`}><path d="M640 640L1290 676V700L640 664Z" fill="#8d8f92" stroke={K} strokeWidth={5} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${652 + i * 16} ${642 + i * 0.9}v20`} stroke={K} strokeWidth={2.4} />)}{Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 340), u = (t * 3 + i / 60) % 1; return <ellipse key={i} cx={1280 - u * 640} cy={672 - u * 35 - 6 - Math.abs(Math.sin(sh + i)) * 9 - r() * 6} rx={7} ry={4} fill={GO} stroke={K} strokeWidth={1.2} />; })}</g>
          {/* kipas */}
          <g transform="translate(1180 736)"><g transform={`rotate(${t * 360 * 5})`}>{Array.from({length: 6}, (_, i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 0L-8 -42L14 -46L6 0Z" fill="#cfd2d0" stroke={K} strokeWidth={3} />)}</g></g>
          {[0, 1, 2].map((i) => <path key={i} d={`M1120 ${716 + i * 14}C1000 ${690 + i * 12} 860 ${700 + i * 10} 700 ${690 + i * 14}`} stroke="#bfe0e4" strokeWidth={4} fill="none" strokeDasharray="46 34" strokeDashoffset={t * 80 * 12} opacity={0.65} strokeLinecap="round" />)}
        </g>
        {/* dram bergigi */}
        <path d={`M${DR.x - 168} ${DR.y + 20}A168 168 0 0 0 ${DR.x + 160} ${DR.y + 52}`} stroke={K} strokeWidth={26} fill="none" /><path d={`M${DR.x - 168} ${DR.y + 20}A168 168 0 0 0 ${DR.x + 160} ${DR.y + 52}`} stroke="#9aa0a0" strokeWidth={14} fill="none" strokeDasharray="14 9" />
        <g transform={`translate(${DR.x} ${DR.y}) rotate(${t * 360 * 4})`}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M-12 ${-DR.r + 6}L-7 ${-DR.r - 24}H7L12 ${-DR.r + 6}Z`} fill="#cfd2d0" stroke={K} strokeWidth={4} /><path d={`M-28 ${-DR.r + 22}H28V${-DR.r - 2}H-28Z`} fill="#8b5a34" stroke={K} strokeWidth={4} /><path d={`M-6 0V${-DR.r + 22}H6V0Z`} fill={RD} stroke={K} strokeWidth={3} /></g>)}<circle r={DR.r - 22} fill="none" stroke={K} strokeWidth={15} /><circle r={DR.r - 22} fill="none" stroke={RD} strokeWidth={8} /><circle r={30} fill={RD} stroke={K} strokeWidth={5} /><circle r={11} fill={GO} stroke={K} strokeWidth={3} /></g>
        {/* rangka hijau (tepi potongan) */}
        <path fillRule="evenodd" d="M520 316L646 214H1470V574L1330 800H570L520 570ZM560 330L660 250H1420V560L1300 760H600L560 560Z" fill={GRN} stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M534 322L650 228H1456" stroke="#8fb79c" strokeWidth={5} fill="none" />
        {[[600, 250], [700, 232], [860, 232], [1020, 232], [1180, 232], [1340, 232], [1445, 300], [1445, 420], [1445, 540], [1380, 690], [1200, 780], [1000, 780], [800, 780], [640, 780], [540, 480]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill={GO} stroke={K} strokeWidth={2.6} />)}
        {/* corong masuk */}
        <path d="M280 300L560 372V420L300 372Z" fill={GRN} stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M292 312L552 380" stroke="#8fb79c" strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1, r = mulberry32(i + 60); return <g key={i} opacity={Math.min(1, u * 8)}><Straw x={286 + u * 260} y={272 + u * 74 + (r() - 0.5) * 26} r={14 + (r() - 0.5) * 16} ear /></g>; })}
        <path d="M556 330V420" stroke={K} strokeWidth={7} />
        {/* jerami keluar belakang */}
        <path d="M1460 380L1580 420V452L1460 430Z" fill={GRN} stroke={K} strokeWidth={6} strokeLinejoin="round" />
        {Array.from({length: 13}, (_, i) => { const u = (t * 3 + i / 13) % 1, r = mulberry32(i + 90); return <g key={i} opacity={Math.min(1, u * 6) * Math.min(1, (1 - u) * 6)}><Straw x={1480 + u * 160} y={384 + u * 20 + u * u * 300 + (r() - 0.5) * 30} r={20 + u * 160 * (r() > 0.5 ? 1 : -0.6)} s={0.85} /></g>; })}
        {/* saluran bijirin ke karung */}
        <path d="M600 760L470 800V840L640 800Z" fill="#a9743f" stroke={K} strokeWidth={5} /><path d="M400 760C380 830 372 900 390 934H530C550 900 540 830 520 770Q460 796 400 760Z" fill="#dcc391" stroke={K} strokeWidth={5} /><path d="M400 764Q460 800 520 772L514 800Q460 822 404 794Z" fill={GO} stroke={K} strokeWidth={4} /><path d="M400 850C440 862 490 862 534 850M396 890C440 902 490 902 536 890M430 800C424 850 424 890 432 930M490 806C498 850 498 890 490 930" stroke="#a98a56" strokeWidth={2.6} fill="none" />
        {Array.from({length: 22}, (_, i) => { const r = mulberry32(i + 150), u = (t * 6 + i / 22) % 1; return <ellipse key={i} cx={u < 0.5 ? 600 - u * 250 : 475 - (u - 0.5) * 20} cy={u < 0.5 ? 774 + u * 76 - 2 : 812 + (u - 0.5) * -30 - 20 + (u - 0.5) * 60} rx={7} ry={4.4} fill={GO} stroke={K} strokeWidth={1.4} transform={`rotate(${r() * 90} 475 800)`} />; })}
        <path d="M260 934C270 850 262 800 286 776H372C392 800 386 850 398 934Z" fill="#cdb27c" stroke={K} strokeWidth={5} /><path d="M286 776C300 740 280 730 300 716H356C376 730 356 744 372 776Z" fill="#dcc391" stroke={K} strokeWidth={5} /><path d="M290 772H370" stroke={RD} strokeWidth={8} />
        {/* takal dan tali sawat luar */}
        <Belt a={[1080, 330, 66]} b={[DR.x + 3, DR.y, 44]} t={t} k={40} /><Belt a={[1080, 330, 40]} b={[1180, 736, 30]} t={t} k={40} />
        <Pulley x={1080} y={330} r={66} k={-3} t={t} /><Pulley x={DR.x} y={DR.y} r={44} k={4} t={t} c={GO} /><Pulley x={1180} y={736} r={32} k={5} t={t} c={GO} />
        {/* habuk */}
        {Array.from({length: 30}, (_, i) => { const r = mulberry32(i + 700), u = (t * (1 + (i % 2)) + r()) % 1; return <circle key={i} cx={1500 + r() * 200 + u * 160} cy={420 - u * 260 + r() * 60} r={(3 + r() * 9) * (0.4 + u)} fill="#d9b978" opacity={Math.sin(Math.PI * u) * 0.35} />; })}
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={K} strokeWidth={5} /><rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={K} strokeWidth={1.8} />
      </svg>
    </AbsoluteFill>
  );
};
