import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cat air: pokok pejabat di ambang tingkap layu dan menggugurkan daun, kemudian perlahan-lahan segar semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const r = mulberry32(334);
const blob = (x: number, y: number, s: number, n = 14) => { const p = Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2, q = s * (0.72 + r() * 0.5); return [x + Math.cos(a) * q * 1.3, y + Math.sin(a) * q]; }); return p.map((v, i) => { const w = p[(i + 1) % n]; return `${i ? 'Q' : `M${(p[n - 1][0] + v[0]) / 2} ${(p[n - 1][1] + v[1]) / 2}Q`}${v[0].toFixed(0)} ${v[1].toFixed(0)} ${((v[0] + w[0]) / 2).toFixed(0)} ${((v[1] + w[1]) / 2).toFixed(0)}`; }).join('') + 'Z'; };
const WASH = Array.from({length: 34}, (_, i) => ({d: blob(r() * W, r() * 760, 90 + r() * 210), c: ['#cfdde0', '#e4e6dd', '#b9ccd2', '#f0e6d2', '#d6dfe6'][i % 5], o: 0.16 + r() * 0.22}));
const SPL = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * 6, c: ['#7f9a8a', '#a9b9bd', '#c8a878'][Math.floor(r() * 3)]}));
const ST = [[-70, -300, -58, 1.05], [-34, -420, -26, 1.15], [6, -500, 4, 1.25], [44, -410, 30, 1.15], [80, -290, 62, 1.05], [-52, -190, -78, 0.85], [58, -180, 80, 0.85], [22, -330, 18, 0.95]];
const POT = blob(0, 0, 10);
export const W334DeskPlant: React.FC = () => {
  const t = useT(), w = ss((t - 0.08) / 0.36) * (1 - ss((t - 0.66) / 0.28));
  return (
    <AbsoluteFill style={{background: '#f7f3ea'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#f7f3ea" />{WASH.map((q, i) => <path key={i} d={q.d} fill={q.c} opacity={q.o} />)}
      {/* tingkap */}
      <g><path d="M150 -10H890V700H150Z" fill="#c4d8de" opacity={0.75} /><path d="M150 300C300 220 520 320 890 240V700H150Z" fill="#a8bfc4" opacity={0.5} />{[[190, 300, 90], [300, 220, 110], [440, 340, 80], [560, 190, 120], [710, 290, 100], [820, 360, 66]].map(([x, y, q]) => <path key={x} d={`M${x} ${y}L${x + q} ${y + 6}V700H${x}Z`} fill="#8aa4ad" opacity={0.32} />)}
        {Array.from({length: 26}, (_, i) => { const q = (t * (2 + (i % 2)) + i * 0.381) % 1; return <path key={i} d={`M${170 + ((i * 97) % 700)} ${-40 + q * 700}l-8 50`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={(0.2 + 0.6 * w) * Math.sin(q * Math.PI)} />; })}
        <g stroke="#a88a66" fill="none" opacity={0.85}><path d="M146 -10V706M894 -10V706" strokeWidth={26} /><path d="M520 -10V700M150 340H890" strokeWidth={15} /></g><path d="M155 -10V700M530 -10V700" stroke="#e8d6ba" strokeWidth={6} opacity={0.8} /></g>
      <path d="M-20 700C300 690 700 706 1040 700C1080 700 1090 720 1086 744C700 756 300 744 -20 752Z" fill="#c9a87c" /><path d="M-20 700C300 690 700 706 1040 700L1060 712C700 716 300 706 -20 714Z" fill="#ead2aa" /><path d="M-20 750C300 744 700 756 1086 744C1000 800 500 790 -20 800Z" fill="#8f7a66" opacity={0.3} />
      <ellipse cx={560} cy={722} rx={200} ry={16} fill="#6d5a4a" opacity={0.42} />
      {/* dahan dan daun */}
      <g transform="translate(520 510)">{ST.map(([bx, by, an, s], i) => {
        const o = w * (0.9 + 0.2 * Math.sin(i * 2.1)), sw = (1 - w * 0.7) * 3 * wave(t, 2, i * 0.13), dir = an < 0 ? -1 : 1, dr = o * (150 - Math.abs(an) * 0.5) * dir, ex = bx * (1.6 + o * 1.7) + dir * o * 70 + sw * 3, ey = by * 0.6 * (1 - o * 0.5) + o * 20, c1 = mix([86, 140, 92], [176, 138, 84], o), c2 = mix([54, 104, 78], [132, 98, 66], o), c3 = mix([150, 190, 120], [214, 184, 128], o);
        return <g key={i}><path d={`M${bx * 0.3} 20C${bx * 0.35} ${by * 0.5} ${bx * 1.0} ${by * (0.95 - o * 0.2)} ${ex} ${ey}`} stroke={c2} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} /><g transform={`translate(${ex} ${ey}) rotate(${an + dr + sw}) scale(${s * 0.92 * (1 - o * 0.16)} ${s * 0.86})`}><path d="M0 10C-70 -20 -84 -130 -8 -224C10 -214 78 -120 0 10Z" fill={c1} opacity={0.78} /><path d="M0 10C-48 -26 -66 -120 -8 -224C-20 -150 -16 -60 0 10Z" fill={c2} opacity={0.55} /><path d="M6 -14C44 -60 44 -130 6 -196C16 -130 16 -70 6 -14Z" fill={c3} opacity={0.6} /><path d="M0 8C-10 -70 -10 -150 -7 -216" stroke={c2} strokeWidth={3.5} fill="none" opacity={0.8} /></g></g>; })}</g>
      {/* daun gugur */}
      {[0, 1, 2, 3].map((i) => { const q = (t - 0.3 - i * 0.055) / 0.16, f = Math.min(1, q), b = 1 - ss((t - 0.8 - i * 0.02) / 0.1); return q > 0 && b > 0 ? <g key={i} transform={`translate(${[330, 740, 400, 660][i] + Math.sin(f * 9) * 46 * (1 - f)} ${380 + f * [318, 330, 340, 322][i]}) rotate(${f * [250, -200, 130, -300][i]}) scale(.5)`} opacity={b * Math.min(1, q * 5)}><path d="M0 60C-70 30 -84 -60 -8 -150C78 -60 60 20 0 60Z" fill="#c79a5c" opacity={0.85} /><path d="M0 60C-10 0 -10 -80 -8 -144" stroke="#8a6238" strokeWidth={6} fill="none" /></g> : null; })}
      {/* pasu */}
      <g transform="translate(520 712)"><path d="M-130 -216C-60 -226 60 -226 130 -216L102 -4C40 8 -40 8 -102 -4Z" fill="#d98a66" /><path d="M-130 -216L-102 -4C-80 2 -60 4 -46 4C-66 -70 -74 -150 -70 -221Z" fill="#b9664a" opacity={0.65} /><path d="M50 -221C62 -150 54 -60 34 5L70 2C92 -70 100 -150 96 -219Z" fill="#f4bf9d" opacity={0.6} /><path d="M-144 -240C-60 -252 60 -252 144 -240L138 -200C60 -190 -60 -190 -138 -200Z" fill="#e39c78" /><path d="M-138 -200C-60 -190 60 -190 138 -200L136 -190C60 -178 -60 -178 -136 -190Z" fill="#8f4d38" opacity={0.5} /><ellipse cy={-240} rx={138} ry={11} fill="#5f4a3a" opacity={0.8} /></g>
      {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={0.22} />)}
      <path d="M-20 800C500 770 1200 850 1940 790V1100H-20Z" fill="#dfe3dc" opacity={0.5} /><g opacity={0}><path d={POT} /></g>
    </svg></AbsoluteFill>
  );
};
