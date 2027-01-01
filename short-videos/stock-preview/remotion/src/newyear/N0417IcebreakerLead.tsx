import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {fr, LG, RG, Svg} from './N0401Kit';

/** Dari udara: kapal kekal di tempat, padang ais menatal satu period (1080 px × 2); laluan air gelap dan serpih di belakang. */
const PER = 1080, CX = 1200;
const plate = (() => { const r = mulberry32(14), o: {p: string; c: number; y: number}[] = []; const gx = 9, gy = 5, v = Array.from({length: gy}, () => Array.from({length: gx + 1}, () => [(r() - 0.5) * 130, (r() - 0.5) * 120])); const q = (i: number, j: number) => { const e = v[((j % gy) + gy) % gy][i]; return [i * 214 - 20 + e[0], j * (PER / gy) + e[1]]; }; for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) o.push({p: [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)].map((a) => a.map((n) => n.toFixed(0)).join(',')).join(' '), c: r(), y: j}); return o; })();
const CH = (() => { const r = mulberry32(6); return Array.from({length: 76}, () => { const n = 5 + Math.floor(r() * 3), s = 10 + r() * 34; return {x: (r() - 0.5) * 210, y: r() * PER, a: r() * 360, k: r() > 0.5 ? 1 : -1, d: Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = s * (0.7 + r() * 0.5); return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(0)} ${(Math.sin(a) * q).toFixed(0)}`; }).join('') + 'Z'}; }); })();
const jag = (s: number) => { const r = mulberry32(s), n = 12, p = Array.from({length: n}, () => (r() - 0.5) * 60); return (y0: number, rep: number, x: number) => { let o = ''; for (let k = 0; k <= n * rep; k++) o += `L${(x + p[k % n]).toFixed(0)} ${y0 + (k * PER) / n}`; return o; }; };
const jl = jag(2), jr = jag(3);
export const N0417IcebreakerLead: React.FC = () => {
  const t = useT(), off = fr(t * 2) * PER, roll = 0.8 * wave(t, 2), R = jr(0, 3, 150).slice(1).split('L').reverse().join('L');
  const crack = (s: number, a: number, k: number) => { const u = fr(t * 4 + k * 0.37), l = 160 * u + 60; return <path key={`${s}${k}`} d={`M0 0L${l * 0.3} ${-l * 0.25}L${l * 0.5} ${-l * 0.2}L${l} ${-l * 0.6}M${l * 0.5} ${-l * 0.2}L${l * 0.8} ${-l * 0.02}`} transform={`translate(${CX + s * 40} ${330 + 420 * u}) scale(${s} 1) rotate(${a})`} stroke="#3c86ad" strokeWidth={6 * (1 - u) + 1.5} fill="none" opacity={1 - u} />; };
  return (
    <Svg bg="#dfeef5">
      <defs><LG i="w" s={['#0c4a6b', '#072f4a']} v={[0, 0, 1, 0]} /><LG i="hl" s={['#a81e22', '#e2433c@0.5', '#8c1519']} v={[0, 0, 1, 0]} /><RG i="vg" s={['#ffffff/0', '#ffffff/0@0.6', '#9ec4d8/0.5']} c={[0.5, 0.5, 0.75]} /></defs>
      {[-1, 0, 1].map((k) => <g key={k} transform={`translate(0 ${off + k * PER})`}>{plate.map((p, i) => <polygon key={i} points={p.p} fill={['#eef7fb', '#e2f0f7', '#f8fcfe', '#d5e8f2'][Math.floor(p.c * 4)]} stroke="#a9cfe2" strokeWidth={p.c > 0.6 ? 7 : 3} strokeLinejoin="round" />)}{plate.filter((p) => p.c > 0.55).map((p, i) => { const [x, y] = p.p.split(' ')[0].split(',').map(Number); return <path key={i} d={`M${x + 70} ${y + 60}l40 -12l26 16M${x + 120} ${y + 120}l50 8`} stroke="#bcd9e8" strokeWidth={5} fill="none" strokeLinecap="round" />; })}</g>)}
      {/* laluan air: bergerak bersama ais, bermula pada haluan */}
      <clipPath id="ld"><path d={`M${CX} 300L${CX + 120} 470L${CX + 320} 620V1100H${CX - 320}V620L${CX - 120} 470Z`} /></clipPath>
      <g clipPath="url(#ld)"><g transform={`translate(${CX} ${off - PER})`}><path d={`M-150 0${jl(0, 3, -150)}L${R}Z`} fill="#8fc4dc" stroke="#bfe0ee" strokeWidth={26} strokeLinejoin="round" /><path d={`M-150 0${jl(0, 3, -150)}L${R}Z`} fill="url(#w)" /></g>
        {[-1, 0].map((k) => CH.map((c, i) => { const y = c.y + off + k * PER; return y > 380 && y < 1130 && <g key={`${k}${i}`} transform={`translate(${CX + c.x * (0.8 + Math.min(0.35, (y - 380) / 1600))} ${y}) rotate(${c.a + c.k * 90 * 0 + 12 * wave(t, 2, i * 0.1)})`}><path d={c.d} fill="#04263c" opacity={0.5} transform="translate(4 7)" /><path d={c.d} fill={i % 3 ? '#eaf6fb' : '#c4e2ef'} stroke="#ffffff" strokeWidth={2} /></g>; }))}
        {Array.from({length: 9}, (_, i) => { const u = fr(t * 4 + i / 9); return <path key={i} d={`M${CX - 30 - 60 * u} ${780 + 320 * u}Q${CX} ${760 + 320 * u} ${CX + 30 + 60 * u} ${780 + 320 * u}`} stroke="#d5f0fa" strokeWidth={9 * (1 - u) + 2} fill="none" opacity={0.7 * (1 - u)} />; })}</g>
      {[0, 1, 2].map((k) => [crack(1, -6 + k * 12, k), crack(-1, 4 + k * 10, k + 0.4)])}
      <g transform={`translate(${CX} 540) rotate(${roll})`}>
        <path d="M0 -270C70 -200 92 -90 92 20V190Q92 250 60 256H-60Q-92 250 -92 190V20C-92 -90 -70 -200 0 -270Z" fill="#05293f" opacity={0.45} transform="translate(26 22)" />
        <path d="M0 -270C70 -200 92 -90 92 20V190Q92 250 60 256H-60Q-92 250 -92 190V20C-92 -90 -70 -200 0 -270Z" fill="url(#hl)" /><path d="M0 -236C54 -176 72 -84 72 20V184Q72 230 50 236H-50Q-72 230 -72 184V20C-72 -84 -54 -176 0 -236Z" fill="#d9c59a" /><path d="M0 -236C54 -176 72 -84 72 20V184Q72 230 50 236H-50Q-72 230 -72 184V20C-72 -84 -54 -176 0 -236Z" fill="none" stroke="#fff" strokeWidth={4} />
        <circle cy={-150} r={20} fill="#9c8657" /><path d="M-26 -110H26V-70H-26Z" fill="#8c7749" /><rect x={-64} y={-44} width={128} height={74} rx={12} fill="#05293f" opacity={0.3} transform="translate(10 12)" /><rect x={-64} y={-44} width={128} height={110} rx={10} fill="#fff" /><path d="M-56 -36H56V-14H-56Z" fill="#14384d" /><rect x={-40} y={6} width={80} height={46} fill="#e6edf0" /><rect x={-22} y={80} width={44} height={50} rx={8} fill="#e2433c" /><ellipse cy={104} rx={15} ry={17} fill="#26181a" />
        <circle cy={186} r={38} fill="#3f6b57" stroke="#fff" strokeWidth={5} /><circle cy={186} r={18} fill="none" stroke="#fff" strokeWidth={4} /><g transform={`rotate(${360 * 3 * t} 0 20)`}><rect x={-34} y={15} width={68} height={10} rx={4} fill="#8a949b" /></g>
        {[0, 1, 2, 3].map((i) => { const u = fr(t * 3 + i / 4); return <circle key={i} cx={20 * u + 30 * u * u} cy={104 + 190 * u} r={14 + 40 * u} fill="#6f7d86" opacity={0.28 * (1 - u)} />; })}
      </g>
      <rect width={1920} height={1080} fill="url(#vg)" />
    </Svg>
  );
};
