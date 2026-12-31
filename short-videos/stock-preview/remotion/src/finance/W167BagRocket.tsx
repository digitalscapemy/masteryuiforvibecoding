import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph oren + biru tua: beg kertas barang dapur melancar ke angkasa seperti roket dengan kepulan asap. */
const OR = '#ff6a2b', NV = '#1f2c66', PA = '#f8efdd', r = mulberry32(87), X = 1240;
const STAR = Array.from({length: 46}, () => ({x: r() * W, y: r(), s: 5 + r() * 12, k: 1 + Math.floor(r() * 2), c: r() > 0.5})), GR = Array.from({length: 520}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 1.9, k: r()})), PUF = Array.from({length: 30}, (_, i) => ({p: i / 30, d: (r() - 0.5) * 2, s: 50 + r() * 60}));
const HT: React.FC<{d: string; id: string; o?: number}> = ({d, id, o = 1}) => <path d={d} fill={`url(#${id})`} opacity={o} />;

export const W167BagRocket: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 14, sh = wave(t, 30) * 2.2, Y = 470 + bob;
  const fl = (w: number, l: number, p: number) => { const k = l * (1 + 0.1 * wave(t, 11, p) + 0.06 * wave(t, 17, p)); return `M${-w} 0C${-w * 1.15} ${k * 0.4} ${-w * 0.4 + wave(t, 13, p) * 9} ${k * 0.66} ${wave(t, 9, p) * 14} ${k}C${w * 0.4 + wave(t, 15, p) * 9} ${k * 0.66} ${w * 1.15} ${k * 0.4} ${w} 0Z`; };
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{([['n1', NV, 15, 4.6], ['n2', NV, 12, 2.4], ['o1', OR, 16, 4.6], ['p1', PA, 15, 3.4]] as [string, string, number, number][]).map(([i, c, s, q], k) => <pattern key={i} id={i} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform={`rotate(${20 + k * 25})`}><circle cx={s / 2} cy={s / 2} r={q} fill={c} /></pattern>)}</defs>
        <rect width={W} height={H} fill={PA} /><rect width={W} height={620} fill="url(#n2)" /><rect width={W} height={270} fill={NV} /><path d={`M0 270H${W}V430H0Z`} fill="url(#n1)" />
        <circle cx={400} cy={360} r={190} fill={PA} /><circle cx={400} cy={360} r={180} fill={OR} /><HT d="M400 180A180 180 0 0 1 400 540A300 300 0 0 0 400 180Z" id="n1" /><g transform={`rotate(-18 400 360)`}><path d="M130 360C200 440 600 440 670 360C640 480 160 480 130 360Z" fill={PA} /><path d="M112 352C190 440 610 440 688 352" stroke={NV} strokeWidth={13} fill="none" /></g>
        {STAR.map((s, i) => { const y = (((s.y + t * s.k) % 1) * 760) - 40; return <path key={i} transform={`translate(${s.x} ${y}) scale(${s.s / 10 * Math.min(1, (720 - y) / 160)})`} d="M0 -12C1.6 -2 2 -1.6 12 0C2 1.6 1.6 2 0 12C-1.6 2 -2 1.6 -12 0C-2 -1.6 -1.6 -2 0 -12Z" fill={y < 280 ? (s.c ? OR : PA) : NV} />; })}
        {Array.from({length: 9}, (_, i) => { const u = (t * 6 + i / 9) % 1, x = 760 + ((i * 331) % 980); return Math.abs(x - X) > 210 ? <path key={i} d={`M${x} ${-160 + u * 1300}v${90 + (i % 3) * 40}`} stroke={i % 2 ? OR : NV} strokeWidth={9} strokeLinecap="round" opacity={0.8} /> : null; })}
        {/* asap */}
        {PUF.map((p, i) => { const u = (t * 3 + p.p) % 1, x = X + p.d * (30 + u * 330), y = Y + 440 + u * 330, s = p.s * (0.5 + u * 1.5); return <g key={i}><circle cx={x + 9} cy={y + 9} r={s} fill={OR} opacity={0.75} /><circle cx={x} cy={y} r={s} fill={PA} stroke={NV} strokeWidth={8} /><path d={`M${x - s * 0.55} ${y + s * 0.4}A${s * 0.7} ${s * 0.7} 0 0 0 ${x + s * 0.6} ${y + s * 0.34}`} stroke={NV} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} /></g>; })}
        <g transform={`translate(${X + sh} ${Y}) rotate(${6 + wave(t, 1) * 2.4})`}>
          <g transform="translate(0 312)"><path d={fl(86, 330, 0)} fill={OR} stroke={NV} strokeWidth={9} strokeLinejoin="round" /><path d={fl(50, 220, 0.3)} fill={PA} /><path d={fl(24, 130, 0.6)} fill={OR} /></g>
          {/* sirip */}
          <path d="M-170 120L-288 270V350L-160 290Z" fill={OR} stroke={NV} strokeWidth={10} strokeLinejoin="round" /><path d="M170 120L288 270V350L160 290Z" fill={OR} stroke={NV} strokeWidth={10} strokeLinejoin="round" /><HT d="M170 120L288 270V350L160 290Z" id="n1" />
          <path d="M-90 290H90L112 326H-112Z" fill={NV} />
          {/* isi beg */}
          <g stroke={NV} strokeWidth={9} strokeLinejoin="round"><path d="M-138 -170L-190 -400C-196 -440 -146 -452 -134 -414L-70 -170Z" fill={PA} /><path d="M-176 -372l44 -22M-164 -322l44 -22M-150 -270l44 -22" stroke={OR} /><path d="M-60 -170V-330L-30 -372V-420H36V-372L66 -330V-170Z" fill={PA} /><path d="M-60 -290H66V-220H-60Z" fill={OR} /><path d="M-34 -430H40V-402H-34Z" fill={NV} /><g transform={`rotate(${wave(t, 2, 0.2) * 3} 120 -200)`}>{[-34, -8, 20, 44].map((a, i) => <path key={i} d="M0 0C-34 -60 -26 -140 0 -190C26 -140 34 -60 0 0Z" fill={i % 2 ? NV : PA} transform={`translate(122 -190) rotate(${a})`} />)}</g><circle cx={-6} cy={-176} r={0} /></g>
          <path d="M-184 -200L-160 -176L-126 -204L-92 -176L-58 -204L-24 -176L10 -204L44 -176L78 -204L112 -176L146 -204L184 -180L168 300H-168Z" fill={PA} stroke={NV} strokeWidth={12} strokeLinejoin="round" /><path d="M-168 -160L-154 286" stroke={OR} strokeWidth={9} /><HT d="M60 -190L112 -176L146 -204L184 -180L168 300H40Z" id="o1" /><path d="M-164 210H164L166 236H-164Z" fill={NV} />
          <circle cy={36} r={84} fill={NV} /><circle cy={36} r={66} fill={OR} /><path d="M-38 58L0 14L38 58M-38 28L0 -16L38 28" stroke={PA} strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={Math.cos((i / 8) * TAU) * 75} cy={36 + Math.sin((i / 8) * TAU) * 75} r={4.6} fill={PA} />)}
        </g>
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k > 0.5 ? PA : NV} opacity={g.k > 0.5 ? 0.6 : 0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
