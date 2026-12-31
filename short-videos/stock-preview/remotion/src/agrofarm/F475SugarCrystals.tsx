import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: hablur gula batu tumbuh pada batang kayu dalam balang sirap ambar, permata bersegi membias cahaya. */
type C = {y: number; x: number; a: number; s: number; w: number; p: number; d: number; h: number};
const CR: C[] = (() => { const r = mulberry32(475), o: C[] = []; for (let i = 0; i < 92; i++) { const u = r(), side = r() * 2 - 1, y = 340 + u * 430; o.push({y, x: side * 34 * Math.sin(Math.PI * (0.12 + u * 0.8)), a: side * 74 + (r() - 0.5) * 30 + (u - 0.5) * 60 * Math.sign(side), s: (64 + r() * 74) * (0.55 + 0.6 * Math.sin(Math.PI * (0.1 + u * 0.82))), w: 0.26 + r() * 0.12, p: r(), d: Math.abs(side), h: r()}); } return o.sort((a, b) => b.d - a.d); })();
const HUE = [['#fff6e0', '#ffd98a', '#f2a63c', '#c4701c'], ['#ffffff', '#ffe6b0', '#f7bd5c', '#d98a2c'], ['#ffeccb', '#f9c66e', '#e08f2a', '#a85a14']];
const Cry: React.FC<{c: C; g: number; t: number}> = ({c, g, t}) => { const L = c.s * g, w = L * c.w, k = HUE[Math.floor(c.h * 3)], sp = Math.max(0, wave(t, 2, c.p)) ** 6; return g > 0.02 ? <g transform={`rotate(${c.a})`}><path d={`M${-w} 0L${-w} ${-L * 0.72}L${-w * 0.2} ${-L}L${-w * 0.2} 0Z`} fill={k[1]} /><path d={`M${-w * 0.2} 0L${-w * 0.2} ${-L}L${w * 0.45} ${-L * 0.92}L${w * 0.45} 0Z`} fill={k[0]} /><path d={`M${w * 0.45} 0L${w * 0.45} ${-L * 0.92}L${w} ${-L * 0.66}L${w} 0Z`} fill={k[2]} /><path d={`M${-w} ${-L * 0.72}L${-w * 0.2} ${-L}L${w * 0.45} ${-L * 0.92}L${-w * 0.2} ${-L * 0.7}Z`} fill="#fff" opacity={0.7} /><path d={`M${-w} 0L${w} 0L${w * 0.45} ${-L * 0.2}L${-w * 0.2} ${-L * 0.24}Z`} fill={k[3]} opacity={0.4} />{sp > 0.05 && <path d="M0 -26L4 -4L26 0L4 4L0 26L-4 4L-26 0L-4 -4Z" fill="#fff" opacity={sp} transform={`translate(${-w * 0.2} ${-L * 0.86}) scale(${0.5 + sp * 0.7})`} />}</g> : null; };

export const F475SugarCrystals: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.56) % 1, CX = 1220, grow = (p: number) => { const a = Math.min(1, Math.max(0, (t - 0.02 - p * 0.3) / 0.26)), b = Math.min(1, Math.max(0, (t - 0.78 - (1 - p) * 0.08) / 0.13)); return (1 - (1 - a) ** 3) * (1 - b * b * (3 - 2 * b)); };
  const jar = `M${CX - 300} 210V880Q${CX - 300} 960 ${CX - 220} 960H${CX + 220}Q${CX + 300} 960 ${CX + 300} 880V210`;
  return (
    <AbsoluteFill style={{background: '#12363d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.45" r="0.8"><stop offset="0" stopColor="#3f8f8c" /><stop offset="0.5" stopColor="#1a5058" /><stop offset="1" stopColor="#0a2229" /></radialGradient>
          <linearGradient id="sy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.5" /><stop offset="0.6" stopColor="#f09a34" stopOpacity="0.58" /><stop offset="1" stopColor="#b8561a" stopOpacity="0.8" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.8" /><stop offset="1" stopColor="#ffc05a" stopOpacity="0" /></radialGradient>
          <linearGradient id="st"><stop offset="0" stopColor="#8a5a30" /><stop offset="0.35" stopColor="#f2cf9a" /><stop offset="1" stopColor="#9c6a3a" /></linearGradient>
          <linearGradient id="gs"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.1" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.88" stopColor="#fff" stopOpacity="0.03" /><stop offset="1" stopColor="#fff" stopOpacity="0.4" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f6a70" /><stop offset="1" stopColor="#0c2a31" /></linearGradient>
          <clipPath id="lq"><path d={`M${CX - 288} 296V876Q${CX - 288} 948 ${CX - 216} 948H${CX + 216}Q${CX + 288} 948 ${CX + 288} 876V296Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={(i * 263) % 1900} cy={80 + ((i * 197) % 700)} r={(40 + ((i * 47) % 80)) * (1 + 0.07 * wave(t0, 1, i * 0.17))} fill={i % 3 ? '#7fd0c4' : '#ffc870'} opacity={0.07} />)}
        <rect y={910} width={W} height={170} fill="url(#tb)" /><ellipse cx={CX + 30} cy={972} rx={430} ry={40} fill="#04161a" opacity={0.55} /><path d={`M${CX - 190} 968H${CX + 220}L${CX + 420} 1050H${CX - 90}Z`} fill="#ffb54a" opacity={0.3 + 0.06 * wave(t0, 2)} />
        <path d={jar + 'Z'} fill="#d9f5ef" opacity={0.1} />
        <g clipPath="url(#lq)"><rect x={CX - 300} y={290} width={600} height={680} fill="url(#sy)" /><circle cx={CX} cy={570} r={330} fill="url(#gl)" opacity={0.75 + 0.12 * wave(t0, 1)} />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${CX - 300} ${380 + i * 62}C${CX - 140} ${360 + i * 62 + 22 * wave(t0, 1, i * 0.2)} ${CX + 130} ${410 + i * 62 - 22 * wave(t0, 1, i * 0.2)} ${CX + 300} ${384 + i * 62}`} stroke="#fff0c0" strokeWidth={5} fill="none" opacity={0.12} />)}
          {Array.from({length: 26}, (_, i) => { const q = (i / 26 + t0 * (1 + (i % 2))) % 1; return <circle key={i} cx={CX - 250 + ((i * 137) % 500) + 10 * wave(t0, 2, i * 0.3)} cy={930 - q * 620} r={3 + (i % 4) * 2.4} fill="none" stroke="#fff6dc" strokeWidth={2.6} opacity={0.6 * Math.sin(Math.PI * q)} />; })}</g>
        {/* batang + penyepit */}
        <rect x={CX - 11} y={70} width={22} height={740} rx={9} fill="url(#st)" /><g><rect x={CX - 330} y={176} width={660} height={30} rx={12} fill="#c98f52" /><rect x={CX - 330} y={176} width={660} height={10} rx={5} fill="#f2cf9a" /><rect x={CX - 40} y={150} width={80} height={82} rx={10} fill="#a86c38" /><path d={`M${CX - 40} 176h80M${CX - 40} 206h80`} stroke="#e8f2f2" strokeWidth={7} /></g>
        <g>{CR.map((c, i) => <g key={i} transform={`translate(${CX + c.x} ${c.y})`}><Cry c={c} g={grow(c.p)} t={t0} /></g>)}</g>
        <g clipPath="url(#lq)"><rect x={CX - 300} y={290} width={600} height={680} fill="#f09a34" opacity={0.1} /></g>
        <ellipse cx={CX} cy={298} rx={288} ry={22} fill="#ffe3a4" opacity={0.55} /><ellipse cx={CX} cy={298} rx={30 + 230 * ((t0 * 2) % 1)} ry={3 + 17 * ((t0 * 2) % 1)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6 * (1 - ((t0 * 2) % 1))} />
        <path d={jar + 'Z'} fill="url(#gs)" /><path d={jar} fill="none" stroke="#dff7f2" strokeWidth={8} opacity={0.65} /><ellipse cx={CX} cy={210} rx={300} ry={24} fill="none" stroke="#dff7f2" strokeWidth={7} opacity={0.6} /><path d={`M${CX - 262} 340V800`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.5} /><path d={`M${CX - 262} 836V862`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.5} />
        {/* ketulan gula di meja */}
        {[[300, 1000, 1, 0], [420, 1024, 0.8, 1], [360, 960, 0.7, 2], [1720, 1010, 0.9, 1], [1800, 1030, 0.7, 0]].map(([x, y, s, h], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={10} cy={30} rx={80} ry={14} fill="#04161a" opacity={0.5} />{[-58, -22, 16, 54].map((a, j) => <g key={a} transform={`translate(${a * 0.4} 28)`}><Cry c={{x: 0, y: 0, a, s: 88 - Math.abs(a) * 0.4, w: 0.32, p: j * 0.23 + i * 0.1, d: 0, h: (h as number) / 3}} g={1} t={t0} /></g>)}</g>)}
        <g opacity={0}>{TAU}</g>
      </svg>
    </AbsoluteFill>
  );
};
