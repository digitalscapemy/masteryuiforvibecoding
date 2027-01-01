import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Buku timbul: halaman terbuka, gunung, pain dan lembu Brown Swiss tegak melalui unjuran ortografik. */
const P = 0.95, CP = Math.cos(P), SP = Math.sin(P); // sudut kamera
const pj = (x: number, y: number, z: number) => [960 + x, 640 - y * CP + z * SP]; // z ke arah penonton
/** Matriks satah yang berdiri pada z0 dengan sudut th dari halaman; tempatan: x kanan, y ke bawah negatif. */
const up = (x0: number, z0: number, th: number) => { const [a, b] = pj(x0, 0, z0), h = Math.sin(th) * CP + Math.cos(th) * SP * 1; return {m: `matrix(1 0 0 ${h.toFixed(4)} ${a} ${b.toFixed(1)})`, h}; };
export const G0007BrownSwissPopup: React.FC = () => {
  const t = useT(), op = gate(t, 0.02, 0.3, 0.78, 0.98), th = (d: number) => Math.PI * 0.5 * Math.min(1, ease((op - d) / (1 - d))), nod = wave(t, 4) * 3 * op;
  const pg = (s: number) => { const a = (1 - op) * 1.25, c = Math.cos(a), q = Math.sin(a), pt = (u: number, z: number) => pj(s * u * c, u * q * 0.9, z).join(' '); return <g key={s}><path d={`M${pt(0, -330)}L${pt(760, -330)}L${pt(760, 360)}L${pt(0, 360)}Z`} fill={s > 0 ? '#cfe3b4' : '#bfd8a2'} /><path d={`M${pt(0, -330)}L${pt(760, -330)}L${pt(760, 360)}L${pt(0, 360)}Z`} fill="#000" opacity={s < 0 ? 0.1 + a * 0.2 : a * 0.3} />{[0.3, 0.6].map((k) => <path key={k} d={`M${pt(0, k * 360 - 20)}L${pt(760, k * 360 + 30)}`} stroke="#8fb474" strokeWidth={5} opacity={0.7} />)}<path d={`M${pt(760, 360)}L${pt(0, 360)}l0 22L${pt(760, 360).split(' ')[0]} ${+pt(760, 360).split(' ')[1] + 22}Z`} fill="#f3e9d2" stroke="#b7a684" strokeWidth={2} /></g>; };
  const Pl: React.FC<{x: number; z: number; d: number; children: React.ReactNode}> = ({x, z, d, children}) => { const u = up(x, z, Math.max(0.03, th(d))); return <g><g transform={`matrix(1 0 ${0.35 * op} ${-0.42 * op} ${pj(x, 0, z).join(' ')})`} opacity={0.0}>{children}</g><g transform={u.m}>{children}</g></g>; };
  const pine = (x: number, s: number, c: string) => <g key={x} transform={`translate(${x} 0) scale(${s})`}><path d="M-8 0V-40H8V0Z" fill="#6b4326" /><path d="M0 -230L46 -140H24L62 -80H30L74 -26H-74L-30 -80H-62L-24 -140H-46Z" fill={c} /><path d="M0 -230L46 -140H24L62 -80H30L74 -26H0Z" fill="#000" opacity={0.12} /></g>;
  return (
    <AbsoluteFill style={{background: '#e9b872'}}><Svg>
      <defs>{rg('tb', [[0, '#f3d08f'], [1, '#c98f4b']], 0.5, 0.45, 0.75)}{rg('s', [[0, '#3a1e08', 0.55], [1, '#3a1e08', 0]])}{lg('mt', [[0, '#8fb6d8'], [1, '#4f7fae']])}</defs>
      <rect width={W} height={H} fill="url(#tb)" />{R(5, 26, (r, i) => <path key={i} d={`M0 ${i * 44 + r() * 20}Q960 ${i * 44 + r() * 50} 1920 ${i * 44 + r() * 20}`} stroke="#a86f33" strokeWidth={2 + r() * 3} opacity={0.22} fill="none" />)}
      <ellipse cx={960} cy={700} rx={560 + op * 420} ry={420} fill="url(#s)" />
      <path d={`M${960 - 790 * (0.35 + op * 0.65)} ${640 - 350 * SP}H${960 + 790 * (0.35 + op * 0.65)}V${655 + 384 * SP}H${960 - 790 * (0.35 + op * 0.65)}Z`} fill="#8c2f2a" opacity={op} />
      {pg(-1)}{pg(1)}<path d={`M960 ${640 - 330 * SP}V${640 + 360 * SP}`} stroke="#6f8f55" strokeWidth={6} opacity={0.6} />
      <Pl x={0} z={-280} d={0.05}><path d="M-640 0L-560 -250L-470 -330L-400 -290L-260 -520L-170 -620L-70 -500L10 -540L130 -380L240 -460L330 -400L460 -260L560 -230L650 0Z" fill="url(#mt)" stroke="#fff" strokeWidth={6} /><path d="M-310 -440L-170 -620L-70 -500L-110 -440L-150 -480L-190 -430L-230 -470L-270 -410ZM180 -420L240 -460L330 -400L300 -360L260 -400L220 -370ZM-520 -290L-470 -330L-400 -290L-440 -262L-470 -285Z" fill="#fff" /><path d="M-170 -620L-70 -500L10 -540L130 -380L60 0H-120Z" fill="#1f3f63" opacity={0.18} /><circle cx={440} cy={-520} r={74} fill="#ffd25e" stroke="#fff" strokeWidth={6} /></Pl>
      <Pl x={0} z={-150} d={0.12}><path d="M-700 0C-600 -170 -420 -200 -300 -130C-160 -250 60 -230 200 -140C340 -220 560 -180 700 0Z" fill="#7fb35f" stroke="#fff" strokeWidth={6} />{pine(-520, 0.9, '#2f6b45')}{pine(-400, 1.1, '#3c7f52')}{pine(420, 1.1, '#2f6b45')}{pine(540, 0.85, '#3c7f52')}{pine(300, 0.8, '#3c7f52')}<g transform="translate(-180 -70)"><path d="M-70 70V-10H70V70Z" fill="#e8c48f" /><path d="M-96 0L0 -74L96 0Z" fill="#a43d2b" /><rect x={-18} y={20} width={36} height={50} fill="#6b3a20" /></g></Pl>
      <Pl x={70} z={60} d={0.2}><g transform="scale(1.25)">
        {[[-170, '#5f4634'], [-120, '#7c5d46'], [90, '#5f4634'], [140, '#7c5d46']].map(([x, c], i) => <path key={i} d={tube([+x, -110, +x - 4, -50, +x, 0], [26, 15, 14])} fill={c as string} />)}
        <path d={tube([-206, -240, -236, -170, -226 + wave(t, 3) * 14 * op, -90], [11, 7, 13])} fill="#5f4634" /><path d={sm([-206, -240, -120, -262, 0, -256, 110, -284, 180, -300, 206, -230, 170, -140, 60, -96, -90, -90, -190, -110, -216, -180])} fill="#8a6a52" stroke="#fff" strokeWidth={5} /><path d={sm([-190, -120, -80, -96, 60, -100, 150, -140, 40, -130, -100, -124])} fill="#d9c5ad" />
        <g transform={`rotate(${nod} 160 -270)`}><path d={tube([214, -334, 226, -366, 254, -374], [9, 6, 2])} fill="#f6e9cc" /><path d={sm([160, -312, 214, -340, 256, -322, 290, -268, 306, -226, 282, -200, 240, -206, 190, -236, 160, -260])} fill="#7c5d46" stroke="#fff" strokeWidth={5} /><path d={sm([268, -254, 300, -236, 302, -212, 276, -198, 256, -214])} fill="#efe3d0" /><path d={sm([282, -246, 304, -230, 296, -216, 280, -226])} fill="#2b1b14" /><circle cx={240} cy={-282} r={8} fill="#1c110c" /><path d={sm([190, -316, 140, -330, 116, -312, 140, -292, 186, -292])} fill="#6b4f3c" /></g>
        <path d="M150 -240Q196 -196 214 -222" stroke="#b5292a" strokeWidth={11} fill="none" /><g transform={`rotate(${wave(t, 8) * 10 * op} 184 -214)`}><path d="M170 -214H200L210 -176H160Z" fill="#e6b64c" /></g></g></Pl>
      <Pl x={0} z={250} d={0.3}>{[-640, -500, -360, -220, 330, 470, 610].map((x, i) => <g key={i}><path d={`M${x} 0q-6 -40 4 -70M${x + 30} 0q8 -30 2 -50`} stroke="#3f8048" strokeWidth={7} fill="none" /><circle cx={x + 4} cy={-78} r={19} fill={['#f05d5e', '#fff', '#f7c52f'][i % 3]} stroke="#fff" strokeWidth={4} /><circle cx={x + 4} cy={-78} r={7} fill="#e79f1c" /><circle cx={x + 32} cy={-56} r={14} fill={['#7f8fe0', '#f05d5e', '#fff'][i % 3]} stroke="#fff" strokeWidth={4} /></g>)}<path d="M-710 0C-600 -26 -300 -22 -160 0Z M260 0C400 -26 600 -24 710 0Z" fill="#5c9a52" /></Pl>
    </Svg></AbsoluteFill>
  );
};
