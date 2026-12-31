import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ksar plastisin Tunisia selatan: bilik gandum berkubah bertingkat, pintu palma terbuka tutup bergilir menampakkan lampu, balang dan gandum. */
const r = mulberry32(55);
type G = {x: number; y: number; w: number; h: number; hue: number; p: number; k: number; items: number};
const GS: G[] = [];
const ROW = [{y: 905, n: 7, x: 300, w: 202, h: 222}, {y: 690, n: 6, x: 402, w: 198, h: 208}, {y: 488, n: 4, x: 610, w: 192, h: 196}];
ROW.forEach((q, j) => { for (let i = 0; i < q.n; i++) GS.push({x: q.x + i * (q.w - 6), y: q.y + (r() - 0.5) * 9, w: q.w * (0.96 + r() * 0.07), h: q.h * (0.95 + r() * 0.08), hue: r(), p: ((i * 3 + j * 2) % 8) / 8, k: 1, items: Math.floor(r() * 4)}); });
const vault = (w: number, h: number, j: number) => `M${-w / 2} 6C${-w / 2 - 5} ${-h * 0.3} ${-w / 2 + j} ${-h * 0.62} ${-w * 0.36} ${-h * 0.84}C${-w * 0.2} ${-h * 1.03} ${w * 0.2} ${-h * 1.04} ${w * 0.36} ${-h * 0.83}C${w / 2 - j} ${-h * 0.6} ${w / 2 + 5} ${-h * 0.3} ${w / 2} 6C${w * 0.2} 12 ${-w * 0.2} 12 ${-w / 2} 6Z`;
const DENTS = GS.map(() => Array.from({length: 11}, () => ({x: r() - 0.5, y: r(), s: 6 + r() * 12, a: r() * 180})));
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const Cloud: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><g fill="#2a6f98" opacity={0.28} transform="translate(12 18)"><ellipse rx={120} ry={34} /><circle cx={-40} cy={-24} r={42} /><circle cx={30} cy={-36} r={52} /></g><ellipse rx={120} ry={34} fill="url(#wh)" /><circle cx={-40} cy={-24} r={42} fill="url(#wh)" /><circle cx={30} cy={-36} r={52} fill="url(#wh)" /><circle cx={82} cy={-10} r={32} fill="url(#wh)" /><path d="M-60 -34q14 -14 30 -10M14 -62q16 -8 30 0" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" /></g>;

export const M133GhorfaClay: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#4fb3d9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sk" cx="0.3" cy="0.2" r="1"><stop offset="0" stopColor="#8fdcf0" /><stop offset="1" stopColor="#3a97c4" /></radialGradient>
          <radialGradient id="wh" cx="0.36" cy="0.26" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f0f4f2" /><stop offset="1" stopColor="#bcd0d8" /></radialGradient>
          {['#f3c79a', '#eab583', '#f7d3ab'].map((c, i) => <radialGradient key={i} id={`c${i}`} cx="0.32" cy="0.2" r="0.95"><stop offset="0" stopColor={['#ffe6c4', '#fbd4a6', '#fff0d6'][i]} /><stop offset="0.45" stopColor={c} /><stop offset="1" stopColor={['#b9764a', '#ad6b41', '#c08355'][i]} /></radialGradient>)}
          <linearGradient id="hole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2030" /><stop offset="1" stopColor="#a5522c" /></linearGradient>
          <radialGradient id="lm"><stop offset="0" stopColor="#fff2b4" /><stop offset="0.3" stopColor="#ffc85a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient>
          <linearGradient id="dr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3fa7b8" /><stop offset="1" stopColor="#1c6a80" /></linearGradient><linearGradient id="dr2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c98a52" /><stop offset="1" stopColor="#84502a" /></linearGradient>
          <radialGradient id="jr" cx="0.34" cy="0.28"><stop offset="0" stopColor="#f59a6a" /><stop offset="0.6" stopColor="#cf5f38" /><stop offset="1" stopColor="#8a3520" /></radialGradient>
          <radialGradient id="gn" cx="0.34" cy="0.24"><stop offset="0" stopColor="#9fd67a" /><stop offset="0.6" stopColor="#57a04c" /><stop offset="1" stopColor="#2f6b38" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d59f" /><stop offset="1" stopColor="#c98f58" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {/* cap jari pada langit plastisin */}
        {Array.from({length: 34}, (_, i) => <ellipse key={i} cx={(i * 271) % 1920} cy={(i * 149) % 640} rx={46} ry={26} fill="#fff" opacity={0.055} transform={`rotate(${i * 37} ${(i * 271) % 1920} ${(i * 149) % 640})`} />)}
        <g transform={`translate(1600 190) rotate(${t * 30})`}><circle r={84} fill="#2a6f98" opacity={0.25} cx={10} cy={14} />{Array.from({length: 12}, (_, i) => <path key={i} d="M-13 -92Q0 -140 13 -92Z" fill="#ffb53c" stroke="#e08a22" strokeWidth={3} strokeLinejoin="round" transform={`rotate(${i * 30})`} />)}</g><circle cx={1600} cy={190} r={82} fill="#ffcf4e" /><path d="M1548 160Q1566 128 1604 124" stroke="#fff3b8" strokeWidth={13} strokeLinecap="round" fill="none" />
        <Cloud x={330 + wave(t, 1) * 40} y={210} s={1.15} /><Cloud x={1120 + wave(t, 1, 0.4) * 34} y={130} s={0.75} /><Cloud x={1810 + wave(t, 1, 0.7) * 24} y={420} s={0.65} />
        <path d="M-20 800C160 720 300 760 460 780S1500 760 1640 740S1860 760 1940 730V960H-20Z" fill="#e2ab74" /><path d="M-20 890Q500 860 960 888T1940 880V1100H-20Z" fill="url(#gd)" />
        {Array.from({length: 40}, (_, i) => <ellipse key={i} cx={(i * 211) % 1920} cy={940 + ((i * 67) % 130)} rx={20 + (i % 4) * 9} ry={7} fill={i % 2 ? '#fff0cc' : '#a8683c'} opacity={0.3} />)}
        <ellipse cx={960} cy={918} rx={820} ry={34} fill="#7a4526" opacity={0.45} />
        {[...GS].map((g, i) => ({g, i})).sort((a, b) => a.g.y - b.g.y || a.i - b.i).map(({g, i}) => {
          const p = (((t - g.p) % 1) + 1) % 1, o = smooth(p / 0.12) * (1 - smooth((p - 0.42) / 0.12)), bob = 1 + 0.018 * Math.sin(Math.min(1, p / 0.3) * TAU * 1.5) * (1 - Math.min(1, p / 0.3)), dw = g.w * 0.46, dh = g.h * 0.6, c = Math.cos(o * 1.75), sk = Math.sin(o * 1.75), dx = -dw / 2;
          const hole = `M${-dw / 2} 4V${-dh * 0.62}C${-dw / 2} ${-dh * 1.04} ${dw / 2} ${-dh * 1.04} ${dw / 2} ${-dh * 0.62}V4Z`;
          return (
            <g key={i} transform={`translate(${g.x} ${g.y}) scale(${2 - bob} ${bob})`}>
              <path d={vault(g.w, g.h, 6)} fill="#6b3820" opacity={0.4} transform="translate(8 7)" /><path d={vault(g.w, g.h, 6)} fill={`url(#c${i % 3})`} stroke="#a5663c" strokeWidth={3} strokeOpacity={0.5} />
              {DENTS[i].map((q, k) => { const ex = q.x * g.w * 0.84, ey = -q.y * g.h * 0.86; return Math.abs(ex) > dw * 0.62 || ey < -dh ? <g key={k} transform={`translate(${ex} ${ey}) rotate(${q.a})`}><ellipse rx={q.s} ry={q.s * 0.55} fill="#8f532e" opacity={0.17} /><ellipse cx={2} cy={2.5} rx={q.s * 0.85} ry={q.s * 0.4} fill="#fff3dc" opacity={0.24} /></g> : null; })}
              <path d={hole} fill="none" stroke="#c78a58" strokeWidth={15} strokeLinejoin="round" /><path d={hole} fill="none" stroke="#fbe0b8" strokeWidth={6} strokeLinejoin="round" transform="translate(-3 -3)" opacity={0.7} /><path d={hole} fill="url(#hole)" />
              <g opacity={Math.min(1, o * 1.6)}><circle cy={-dh * 0.58} r={dw * 0.78} fill="url(#lm)" />
                {g.items === 0 && <g transform="translate(0 0)"><path d="M-26 2C-40 -22 -30 -50 -14 -56V-66H14V-56C30 -50 40 -22 26 2Z" fill="url(#jr)" /><path d="M-26 -30Q0 -22 26 -30" stroke="#ffd9a6" strokeWidth={5} fill="none" /></g>}
                {g.items === 1 && <g><path d="M-34 2Q-40 -34 -18 -46Q0 -54 18 -46Q40 -34 34 2Z" fill="#e9d2a0" /><path d="M-16 -46Q0 -64 16 -46Q0 -38 -16 -46Z" fill="#f1b53c" />{[-8, 0, 8].map((q) => <circle key={q} cx={q} cy={-50} r={5} fill="#ffd66a" />)}<path d="M-26 -14h52" stroke="#c0573a" strokeWidth={6} /></g>}
                {g.items === 2 && [-22, 0, 22].map((q, k) => <g key={q}><circle cx={q} cy={k === 1 ? -40 : -14} r={16} fill={['#e86a4a', '#f5b942', '#7cc06a'][k]} /><circle cx={q - 5} cy={(k === 1 ? -40 : -14) - 5} r={4.5} fill="#fff" opacity={0.6} /></g>)}
                {g.items === 3 && <g><path d="M-24 2H24L20 -10H-20Z" fill="#b57a2c" /><path d="M-15 -12H15V-44L0 -62L-15 -44Z" fill="#fff0b0" stroke="#b57a2c" strokeWidth={5} strokeLinejoin="round" /><path d={`M0 -18Q-8 -28 0 ${-42 - 3 * wave(t, 8, g.p)}Q8 -28 0 -18Z`} fill="#ff8a2a" /></g>}</g>
              {/* daun pintu, engsel kiri */}
              <g transform={`translate(${dx} 0) matrix(${c} ${-sk * 0.16} 0 1 0 0)`}><path d={`M0 4V${-dh * 0.62}C0 ${-dh * 1.04} ${dw} ${-dh * 1.04} ${dw} ${-dh * 0.62}V4Z`} fill={i % 3 === 1 ? 'url(#dr2)' : 'url(#dr)'} stroke={i % 3 === 1 ? '#5f3618' : '#134d5e'} strokeWidth={3} />{[0.28, 0.5, 0.72].map((q) => <path key={q} d={`M${dw * q} 2V${-dh * 0.86}`} stroke="#0d3a48" strokeWidth={3} opacity={0.4} />)}{[-0.2, -0.58].map((q) => <path key={q} d={`M6 ${dh * q}H${dw - 6}`} stroke="#ffd9a0" strokeWidth={8} strokeLinecap="round" opacity={0.85} />)}<circle cx={dw * 0.84} cy={-dh * 0.38} r={6} fill="#ffcf4e" /></g>
            </g>);
        })}
        {/* tangga luar plastisin */}
        {Array.from({length: 7}, (_, i) => <g key={i}><rect x={1480 + i * 30} y={700 + i * 29} width={96} height={36} rx={13} fill="#8a4f2c" opacity={0.35} transform="translate(6 7)" /><rect x={1480 + i * 30} y={700 + i * 29} width={96} height={36} rx={13} fill={`url(#c${i % 3})`} /></g>)}
        {/* pokok kurma plastisin */}
        {[[136, 930, 1.05], [1796, 950, 1.25]].map(([x, y, s], j) => <g key={j} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, j * 0.4) * 1.6})`}><ellipse cx={20} cy={4} rx={70} ry={12} fill="#7a4526" opacity={0.4} />{Array.from({length: 8}, (_, i) => <ellipse key={i} cx={Math.sin(i * 0.5) * 5} cy={-i * 29 - 8} rx={22 - i} ry={19} fill="url(#jr)" stroke="#8a3f20" strokeWidth={2} />)}{[-168, -132, -96, -60, -24, 12, 192].map((a, i) => <g key={a} transform={`translate(4 -238) rotate(${a + wave(t, 2, i * 0.12 + j * 0.3) * 6})`}><path d="M0 -10C40 -34 98 -26 126 18C132 30 118 34 108 24C78 4 40 2 0 12Z" fill="url(#gn)" stroke="#2f6b38" strokeWidth={2.5} /><path d="M12 -4C44 -16 80 -12 104 10" stroke="#c4eb9a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} /></g>)}{[-12, 6, 20].map((q) => <circle key={q} cx={q} cy={-218 + Math.abs(q)} r={11} fill="#f0a03c" />)}</g>)}
        {[[250, 1004, 1.1], [1620, 1010, 0.95]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={14} cy={2} rx={58} ry={12} fill="#7a4526" opacity={0.4} /><path d="M-30 0C-66 -30 -54 -78 -20 -92V-110H20V-92C54 -78 66 -30 30 0Z" fill={i ? 'url(#dr)' : 'url(#jr)'} /><rect x={-28} y={-122} width={56} height={17} rx={8} fill={i ? '#5fc0cc' : '#f0a070'} /><path d="M-47 -46Q0 -30 47 -46" stroke="#ffe6b8" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-34 -70Q-26 -82 -14 -86" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
