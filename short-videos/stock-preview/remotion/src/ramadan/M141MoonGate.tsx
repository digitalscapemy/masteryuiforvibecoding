import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pintu bulan taman masjid Hui, Xi'an: buluh bergoyang, koi melintas dalam bulatan pintu, bayang buluh atas dinding putih. */
const CX = 1230, CY = 520, R = 370;
const r = mulberry32(38);
type Bm = {x: number; w: number; lean: number; p: number; c: number; lv: {y: number; a: number; s: number; d: number}[]};
const bam = (x: number, w: number, c: number): Bm => ({x, w, lean: (r() - 0.5) * 70, p: r(), c, lv: Array.from({length: 13}, () => ({y: 0.24 + r() * 0.74, a: 20 + r() * 65, s: 0.7 + r() * 0.8, d: r() > 0.5 ? 1 : -1}))});
const BACK = [980, 1050, 1120, 1420, 1500, 1570].map((x) => bam(x, 9, 0)), MIDB = [935, 1010, 1470, 1545].map((x) => bam(x, 15, 1)), SHAD = [120, 250, 400, 560, 690].map((x) => bam(x, 15, 2));
const LF = 'M0 0C16 -11 52 -15 96 0C52 9 16 9 0 0Z';
const KOI = [{p: 0, y: 818, s: 1.05, c: ['#f6f1e6', '#e0452c'], k: 1}, {p: 0.3, y: 850, s: 1.25, c: ['#e8562f', '#fff3e0'], k: 1}, {p: 0.62, y: 800, s: 0.8, c: ['#f3b33f', '#fff'], k: 1}, {p: 0.8, y: 862, s: 1, c: ['#f6f1e6', '#23303a'], k: 1}];
const DRIP = Array.from({length: 26}, () => `M${(r() * W).toFixed(0)} ${(r() * 900).toFixed(0)}q${(r() * 60 - 30).toFixed(0)} ${(10 + r() * 24).toFixed(0)} ${(r() * 120 - 60).toFixed(0)} ${(r() * 30).toFixed(0)}`);

const Bamboo: React.FC<{b: Bm; t: number; h: number; y: number; cols: string[]}> = ({b, t, h, y, cols}) => {
  const sw = (v: number) => (b.lean + wave(t, 1, b.p) * 30 + wave(t, 2, b.p * 2) * 9) * v * v, n = 8;
  return (
    <g>
      {Array.from({length: n}, (_, i) => { const v0 = i / n, v1 = (i + 1) / n - 0.008, x0 = b.x + sw(v0), x1 = b.x + sw(v1), w0 = b.w * (1 - v0 * 0.45), w1 = b.w * (1 - v1 * 0.45); return <g key={i}><path d={`M${x0 - w0 / 2} ${y - h * v0}L${x1 - w1 / 2} ${y - h * v1}H${x1 + w1 / 2}L${x0 + w0 / 2} ${y - h * v0}Z`} fill={cols[0]} /><path d={`M${x0 - w0 * 0.22} ${y - h * v0 - 4}L${x1 - w1 * 0.22} ${y - h * v1 + 4}`} stroke={cols[1]} strokeWidth={w0 * 0.2} strokeLinecap="round" /><path d={`M${x1 - w1 * 0.66} ${y - h * v1}h${w1 * 1.3}`} stroke={cols[2]} strokeWidth={3} strokeLinecap="round" /></g>; })}
      {b.lv.map((l, i) => { const x = b.x + sw(l.y), yy = y - h * l.y; return <g key={i} transform={`translate(${x} ${yy}) scale(${l.d * l.s} ${l.s})`}>{[-26, 0, 27].map((q, k) => <path key={q} d={LF} fill={cols[k === 1 ? 0 : 3]} transform={`rotate(${l.a + q + wave(t, 2, b.p + i * 0.09) * 8})`} />)}</g>; })}
    </g>
  );
};

export const M141MoonGate: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f3efe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="g"><circle cx={CX} cy={CY} r={R} /></clipPath>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdfbf5" /><stop offset="0.6" stopColor="#f1ece0" /><stop offset="1" stopColor="#d9d2c4" /></linearGradient>
          <linearGradient id="mi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfdedb" /><stop offset="0.6" stopColor="#edf0e2" /><stop offset="1" stopColor="#d3dfcf" /></linearGradient>
          <linearGradient id="pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb5ab" /><stop offset="1" stopColor="#2f5f62" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9b6ac" /><stop offset="1" stopColor="#8a8780" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {DRIP.map((d, i) => <path key={i} d={d} stroke="#a8a294" strokeWidth={10 + (i % 4) * 7} fill="none" strokeLinecap="round" opacity={0.07} />)}
        {/* bayang buluh pada dinding */}
        <g opacity={0.17} transform="translate(30 0) skewX(-7)">{SHAD.map((b, i) => <Bamboo key={i} b={b} t={t} h={880} y={930} cols={['#3f4f5a', '#3f4f5a', '#3f4f5a', '#3f4f5a']} />)}</g>
        {/* genting puncak dinding */}
        <path d="M0 0H1920V62H0Z" fill="#5c646a" /><path d="M0 18H1920" stroke="#3c4247" strokeWidth={9} />{Array.from({length: 49}, (_, i) => <g key={i}><path d={`M${i * 40 - 4} 0V58`} stroke="#7f898f" strokeWidth={15} /><path d={`M${i * 40 - 8} 0V56`} stroke="#a9b3b6" strokeWidth={3.4} /><circle cx={i * 40 - 4} cy={64} r={12} fill="#4b5257" stroke="#8f999e" strokeWidth={3} /><path d={`M${i * 40 + 6} 58q10 18 20 0`} fill="#4b5257" /></g>)}<path d="M0 84H1920V96H0Z" fill="#8d8d86" opacity={0.22} />
        {/* dunia dalam pintu bulan */}
        <g clipPath="url(#g)">
          <rect x={CX - R} y={CY - R} width={2 * R} height={2 * R} fill="url(#mi)" />
          <path d={`M${CX - 400} 640Q${CX - 280} 420 ${CX - 160} 520T${CX + 80} 440T${CX + 400} 560V800H${CX - 400}Z`} fill="#b3c8c4" opacity={0.75} /><path d={`M${CX - 400} 690Q${CX - 200} 560 ${CX} 620T${CX + 400} 600V800H${CX - 400}Z`} fill="#93b0a6" opacity={0.7} />
          {BACK.map((b, i) => <g key={i} opacity={0.42}><Bamboo b={b} t={t} h={720} y={760} cols={['#7fa392', '#b5cdbf', '#6c8f80', '#93b5a3']} /></g>)}
          {/* pavilion bumbung melentik */}
          <g transform={`translate(${CX} 730)`}><path d="M-150 0V-150H150V0Z" fill="#efe6d2" /><path d="M-128 0V-140M-46 0V-140M46 0V-140M128 0V-140" stroke="#a8382a" strokeWidth={17} /><path d="M-128 0V-140M-46 0V-140M46 0V-140M128 0V-140" stroke="#dd6a4e" strokeWidth={4} transform="translate(-4 0)" /><path d="M-40 0V-92Q-34 -122 0 -132Q34 -122 40 -92V0Z" fill="#37404a" /><path d="M-30 0V-90Q-24 -112 0 -120Q24 -112 30 -90V0Z" fill="#ffd98f" opacity={0.85 + 0.12 * wave(t, 2)} />{[-87, 87].map((x) => <g key={x}><rect x={x - 27} y={-122} width={54} height={80} fill="#fff3d4" stroke="#5a2f22" strokeWidth={5} /><path d={`M${x} -122V-42M${x - 27} -82H${x + 27}M${x - 27} -122L${x + 27} -42M${x + 27} -122L${x - 27} -42`} stroke="#5a2f22" strokeWidth={3} /></g>)}
            <path d="M-150 -146H150V-132H-150Z" fill="#2f7a72" /><path d="M-212 -164Q-168 -148 -128 -146H128Q168 -148 212 -164Q148 -180 98 -232H-98Q-148 -180 -212 -164Z" fill="#4b565c" /><path d={Array.from({length: 15}, (_, i) => `M${-98 + i * 14} -230Q${-112 + i * 16} -184 ${-160 + i * 23} -150`).join('')} stroke="#87949a" strokeWidth={3.4} fill="none" /><path d="M-120 -232H-104V-246H104V-232H120" stroke="#353d42" strokeWidth={10} fill="none" /><path d="M-86 -246V-272H86V-246Z" fill="#efe6d2" /><path d="M-134 -278Q-96 -268 -74 -270H74Q96 -268 134 -278Q82 -296 0 -352Q-82 -296 -134 -278Z" fill="#4b565c" /><path d="M-134 -278Q-82 -296 0 -352Q82 -296 134 -278" stroke="#353d42" strokeWidth={8} fill="none" /><path d="M0 -350V-370" stroke="#c98f2f" strokeWidth={6} /><circle cy={-374} r={8} fill="#e2ae3f" /><path d="M11 -396A13 13 0 1 1 -11 -396A11 10 0 0 0 11 -396Z" fill="#e2ae3f" /></g>
          {/* batu taman + kolam */}
          <path d={`M${CX - 330} 742Q${CX - 316} 640 ${CX - 270} 610Q${CX - 250} 560 ${CX - 222} 640Q${CX - 190} 660 ${CX - 196} 742Z`} fill="#8b949a" /><path d={`M${CX - 306} 742Q${CX - 296} 660 ${CX - 262} 626M${CX - 246} 700q10 -26 -6 -40M${CX - 226} 742q-4 -40 10 -60`} stroke="#4a5259" strokeWidth={5} fill="none" /><ellipse cx={CX - 268} cy={680} rx={11} ry={17} fill="#5b646b" /><path d={`M${CX + 196} 742Q${CX + 206} 676 ${CX + 246} 668Q${CX + 300} 650 ${CX + 320} 742Z`} fill="#9aa3a6" />
          <path d={`M${CX - 400} 736Q${CX} 726 ${CX + 400} 738V920H${CX - 400}Z`} fill="url(#pd)" /><path d={`M${CX - 400} 740Q${CX} 730 ${CX + 400} 742`} stroke="#d9e2d4" strokeWidth={9} fill="none" /><path d={`M${CX - 120} 748H${CX + 120}L${CX + 90} 812H${CX - 90}Z`} fill="#a8382a" opacity={0.2} />
          {[0, 1, 2, 3].map((i) => { const p = (t * 2 + i / 4) % 1; return <ellipse key={i} cx={CX + [-150, 170, 40, -230][i]} cy={[790, 800, 850, 846][i]} rx={8 + p * 70} ry={2 + p * 15} stroke="#e9f3ea" strokeWidth={2.6} fill="none" opacity={Math.sin(p * Math.PI) * 0.75} />; })}
          {KOI.map((k, i) => { const p = (t * k.k + k.p) % 1, x = CX + 520 - p * 1040, y = k.y + Math.sin(p * TAU * 2 + i) * 9, w = Math.sin(TAU * (7 * t + i * 0.3)) * 10; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.cos(p * TAU * 2 + i) * -5}) scale(${k.s} ${k.s * 0.62})`}><path d="M-52 0Q-20 -24 26 -12Q46 -6 52 0Q46 6 26 12Q-20 24 -52 0Z" fill="#173a40" opacity={0.3} transform="translate(6 22)" /><path d={`M42 0Q64 ${-8 + w} 86 ${-18 + w}Q76 ${w} 86 ${18 + w}Q64 ${8 + w} 42 0Z`} fill={k.c[0]} opacity={0.9} /><path d={`M-12 -16Q2 ${-34 - w * 0.4} 16 -30L8 -12ZM-12 16Q2 ${34 - w * 0.4} 16 30L8 12Z`} fill={k.c[0]} opacity={0.75} /><path d="M-52 0Q-20 -24 26 -12Q46 -6 52 0Q46 6 26 12Q-20 24 -52 0Z" fill={k.c[0]} /><path d="M-40 -7Q-22 -20 -8 -15Q-14 2 -34 5ZM2 -15Q22 -14 30 -9Q22 6 6 7Z" fill={k.c[1]} /><circle cx={-40} cy={-5} r={3} fill="#1a1a1a" /><circle cx={-40} cy={6} r={3} fill="#1a1a1a" /></g>; })}
          {MIDB.map((b, i) => <Bamboo key={i} b={b} t={t} h={860} y={960} cols={['#3f7a55', '#8fc08c', '#28543c', '#57956a']} />)}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#2f3a3c" strokeWidth={44} opacity={0.16} />
        </g>
        {/* bingkai batu bulan */}
        <circle cx={CX} cy={CY} r={R + 20} fill="none" stroke="#6d757a" strokeWidth={44} /><circle cx={CX} cy={CY} r={R + 40} fill="none" stroke="#454c51" strokeWidth={5} /><circle cx={CX} cy={CY} r={R} fill="none" stroke="#3a4044" strokeWidth={6} />{Array.from({length: 30}, (_, i) => { const a = (i * TAU) / 30; return <path key={i} d={`M${CX + Math.cos(a) * (R + 2)} ${CY + Math.sin(a) * (R + 2)}L${CX + Math.cos(a) * (R + 40)} ${CY + Math.sin(a) * (R + 40)}`} stroke="#3f464a" strokeWidth={3.4} />; })}<path d={`M${CX - R - 26} ${CY - 60}A${R + 32} ${R + 32} 0 0 1 ${CX - 60} ${CY - R - 26}`} stroke="#aab3b6" strokeWidth={5} fill="none" opacity={0.8} />
        {/* tapak + lantai + pasu bonsai */}
        <path d="M0 926H1920V1080H0Z" fill="url(#fl)" /><path d="M0 926H1920V940H0Z" fill="#6d6b64" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 940L${i * 150 - 240} 1080`} stroke="#6f6c64" strokeWidth={3} opacity={0.6} />)}<path d="M0 996H1920" stroke="#6f6c64" strokeWidth={3} opacity={0.6} />
        <path d={`M${CX - 190} 926V892H${CX + 190}V926Z`} fill="#8b9195" /><path d={`M${CX - 230} 956V922H${CX + 230}V956Z`} fill="#a2a8aa" /><path d={`M${CX - 230} 922H${CX + 230}M${CX - 190} 892H${CX + 190}`} stroke="#d5dadb" strokeWidth={4} />
        <g transform="translate(1755 960)"><ellipse cx={14} cy={6} rx={92} ry={13} fill="#4a4944" opacity={0.4} /><path d="M-70 -52H70L54 0H-54Z" fill="#2f5f7a" /><path d="M-78 -66H78V-50H-78Z" fill="#3f7a98" /><path d="M-50 -30q12 -14 24 0t24 0t24 0t24 0" stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} /><path d="M-6 -66C-30 -110 26 -130 0 -176C-12 -200 -50 -200 -66 -214" stroke="#5a4030" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M6 -140Q40 -150 58 -178" stroke="#5a4030" strokeWidth={9} fill="none" strokeLinecap="round" />{[[-70, -222, 1], [2, -204, 1.05], [66, -190, 0.85], [-24, -250, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.2) * 3} ${y}) scale(${s})`}><path d="M-56 10C-66 -14 -36 -30 -20 -24C-10 -44 26 -40 30 -20C54 -26 66 -2 52 10Z" fill="#2f6a4c" /><path d="M-44 2C-46 -12 -26 -20 -14 -16C-6 -30 18 -28 22 -14C38 -16 46 -4 40 2Z" fill="#5c9a6a" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
