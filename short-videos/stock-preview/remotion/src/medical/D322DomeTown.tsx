import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Diorama: pekan kecil dalam kubah kaca, virus jatuh melengkung dan melantun, riak cahaya di titik sentuh. */
const r = mulberry32(322), CX = 960, CY = 830, R = 520, FL = 0.3;
const V = Array.from({length: 13}, (_, i) => ({a: -Math.PI + 0.25 + (i / 12) * (Math.PI - 0.5), p: (i * 0.618) % 1, s: 20 + r() * 18, d: r() < 0.5 ? -1 : 1}));
const RC = ['#f08a5d', '#e2574c', '#f3b95f', '#5f9ea0', '#c86b85'], WC = ['#fff4df', '#ffe3c7', '#f2f0e4'];
const HS = Array.from({length: 30}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.86; return {x: CX + Math.cos(a) * d * 400, y: CY + Math.sin(a) * d * 400 * FL, w: 50 + r() * 26, h: 34 + r() * 44, c: Math.floor(r() * 5), k: Math.floor(r() * 3), tr: r() < 0.42, p: r()}; }).filter((h, i, A) => !A.slice(0, i).some((g) => Math.abs(g.x - h.x) < 58 && Math.abs(g.y - h.y) < 24) && Math.abs(h.x - CX) + Math.abs(h.y - CY) * 2 > 100).concat([{x: CX, y: CY + 8, w: 110, h: 130, c: 9, k: 0, tr: false, p: 0}]).sort((a, b) => a.y - b.y);
const Germ: React.FC<{s: number; a: number}> = ({s, a}) => (<g transform={`rotate(${a})`}>{Array.from({length: 9}, (_, i) => <g key={i} transform={`rotate(${i * 40})`}><path d={`M0 0V${-s * 1.35}`} stroke="#a3283a" strokeWidth={s * 0.2} /><circle cy={-s * 1.42} r={s * 0.24} fill="#d9445a" /></g>)}<circle r={s} fill="url(#gm)" /></g>);

export const D322DomeTown: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.5" cy="0.62" r="0.8"><stop offset="0" stopColor="#eef7e4" /><stop offset="0.6" stopColor="#b7dcc0" /><stop offset="1" stopColor="#6aa894" /></radialGradient>
        <radialGradient id="gm" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ff9c9c" /><stop offset="0.6" stopColor="#e0485a" /><stop offset="1" stopColor="#8e2034" /></radialGradient>
        <radialGradient id="dm" cx="0.5" cy="1" r="1"><stop offset="0.6" stopColor="#fff" stopOpacity="0.02" /><stop offset="0.93" stopColor="#dffcff" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0.7" /></radialGradient>
        <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b87a4b" /><stop offset="1" stopColor="#6f4326" /></linearGradient><radialGradient id="sh"><stop offset="0.5" stopColor="#1f4a40" stopOpacity="0.45" /><stop offset="1" stopColor="#1f4a40" stopOpacity="0" /></radialGradient>
        <radialGradient id="hit"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#aef7ff" stopOpacity="0.7" /><stop offset="1" stopColor="#aef7ff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      <ellipse cx={CX} cy={985} rx={820} ry={110} fill="url(#sh)" />
      <path d={`M${CX - 590} ${CY}V${CY + 70}A590 178 0 0 0 ${CX + 590} ${CY + 70}V${CY}Z`} fill="url(#wd)" /><ellipse cx={CX} cy={CY} rx={590} ry={178} fill="#d39a66" /><ellipse cx={CX} cy={CY} rx={560} ry={168} fill="none" stroke="#a96d40" strokeWidth={5} />
      <ellipse cx={CX} cy={CY} rx={R} ry={R * FL} fill="#8fc97a" /><ellipse cx={CX - 20} cy={CY - 8} rx={R - 60} ry={(R - 60) * FL} fill="#a5d88b" />
      <path d={`M${CX - 480} ${CY + 40}C${CX - 200} ${CY - 20} ${CX - 100} ${CY + 80} ${CX + 60} ${CY + 60}S${CX + 330} ${CY - 60} ${CX + 470} ${CY + 30}`} stroke="#f1e3c4" strokeWidth={17} fill="none" /><path d={`M${CX - 480} ${CY + 40}C${CX - 200} ${CY - 20} ${CX - 100} ${CY + 80} ${CX + 60} ${CY + 60}S${CX + 330} ${CY - 60} ${CX + 470} ${CY + 30}`} stroke="#fff" strokeWidth={3} strokeDasharray="14 14" strokeDashoffset={-t * 280} fill="none" />
      {HS.map((h, i) => (h.tr ? <g key={i} transform={`translate(${h.x} ${h.y})`}><ellipse cx={9} cy={3} rx={26} ry={8} fill="#4b7d47" opacity={0.5} /><rect x={-4} y={-20} width={8} height={22} fill="#8a5a36" /><g transform={`rotate(${3 * wave(t, 2, h.p)})`}><path d="M-26 -14L0 -62L26 -14Z" fill="#3f8f5d" /><path d="M-20 -38L0 -84L20 -38Z" fill="#54aa6d" /></g></g>
        : h.c === 9 ? <g key={i} transform={`translate(${h.x} ${h.y})`}><path d="M55 -6l44 -18v18l-40 16Z" fill="#4b7d47" opacity={0.4} /><rect x={-62} y={-150} width={124} height={150} fill="#fff" /><path d="M62 0V-150L92 -164V-16Z" fill="#cfe0dc" /><path d="M-62 -150L-32 -164H92L62 -150Z" fill="#e9f5f2" />{Array.from({length: 12}, (_, k) => <rect key={k} x={-50 + (k % 4) * 27} y={-88 + Math.floor(k / 4) * 27} width={17} height={17} rx={3} fill={wave(t, 1, k * 0.23) > 0 ? '#ffd873' : '#8fc3c4'} />)}<rect x={-26} y={-142} width={52} height={44} rx={8} fill="#2fa36f" /><path d="M0 -134v28M-14 -120h28" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>
          : <g key={i} transform={`translate(${h.x} ${h.y})`}><path d={`M${h.w / 2} 0l22 -8v-14l-22 10Z`} fill="#4b7d47" opacity={0.4} /><rect x={-h.w / 2} y={-h.h} width={h.w} height={h.h} fill={WC[h.k]} /><rect x={h.w / 2 - 13} y={-h.h} width={13} height={h.h} fill="#c9a98a" opacity={0.4} /><path d={`M${-h.w / 2 - 7} ${-h.h}L0 ${-h.h - 32}L${h.w / 2 + 7} ${-h.h}Z`} fill={RC[h.c]} /><rect x={-h.w / 4 - 6} y={-h.h + 10} width={13} height={14} fill={wave(t, 1, h.p) > 0 ? '#ffd873' : '#7fa7a5'} /><rect x={4} y={-20} width={12} height={20} fill="#9a6242" />
            {h.k === 1 && [0, 1, 2].map((k) => { const q = (t * 2 + k / 3 + h.p) % 1; return <circle key={k} cx={12 + 14 * q} cy={-h.h - 30 - 60 * q} r={4 + 8 * q} fill="#fff" opacity={0.75 * (1 - q) * Math.min(1, q * 6)} />; })}</g>))}
      {/* kubah */}
      <path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}A${R} ${R * FL} 0 0 1 ${CX - R} ${CY}Z`} fill="url(#dm)" stroke="#fff" strokeWidth={5} />
      <path d={`M${CX - R + 48} ${CY - 90}A${R - 40} ${R - 40} 0 0 1 ${CX - 190} ${CY - R + 105}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.7} /><path d={`M${CX - 130} ${CY - R + 76}l40 -12`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.7} /><path d={`M${CX + R - 40} ${CY - 160}A${R - 40} ${R - 40} 0 0 1 ${CX + R - 30} ${CY - 50}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} />
      {V.map((v, i) => {
        const q = (t * 2 + v.p) % 1, hx = CX + Math.cos(v.a) * (R + v.s), hy = CY + Math.sin(v.a) * (R + v.s), h = 0.45, nx = Math.cos(v.a), ny = Math.sin(v.a);
        let x, y; if (q < h) { const u = 1 - q / h; x = hx + u * (nx * 260 + v.d * 90); y = hy - u * 620 * (0.5 + 0.5 * u); } else { const u = (q - h) / (1 - h); x = hx + u * nx * 620 + v.d * 40 * u; y = hy + u * ny * 260 + (560 * u * u - 190 * u); }
        const im = q > h ? (q - h) / 0.2 : 2, deg = (v.a * 180) / Math.PI + 90;
        return <g key={i}>{im < 1 && <g transform={`translate(${CX + nx * R} ${CY + ny * R}) rotate(${deg})`} opacity={1 - im}><ellipse rx={60 + 80 * im} ry={24 + 22 * im} fill="url(#hit)" /><path d={`M${-40 - 90 * im} ${8 + 14 * im}Q0 -10 ${40 + 90 * im} ${8 + 14 * im}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}<g transform={`translate(${x} ${y})`} opacity={Math.min(1, (1 - q) * 6)}><Germ s={v.s} a={q * 300 * v.d} /></g></g>;
      })}
    </svg>
  );
};
