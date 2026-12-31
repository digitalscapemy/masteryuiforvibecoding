import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Garisan tebal dua warna: pen merah menulis baris demi baris dalam lejar terbuka; baris lama menganjak naik. */
const G = '#0c7a55', GD = '#08573d', RD = '#e8392f', K = 4, ROW = 74;
// koordinat halaman: u 0..1 (kiri→kanan), v baris → skrin perspektif ringkas
const PG = (x: number, y: number) => { const u = x / 620, v = y / 640, tx = 960 + u * 560, ty = 250 - u * 30, bx = 960 + u * 690, by = 900 - u * 10; const sag = -46 * Math.sin(Math.PI * Math.min(1, u * 1.0)) * (1 - 0.2 * v); return [tx + (bx - tx) * v, ty + (by - ty) * v + sag]; };
const poly = (f: (u: number) => number[], n = 20) => Array.from({length: n + 1}, (_, i) => f(i / n).map((q) => q.toFixed(1)).join(' ')).join('L');
const mir = (p: number[]) => [1920 - p[0], p[1]];
/** Tulisan berombak tanpa huruf. */
const scr = (x0: number, w: number, y: number, k: number, prog: number) => { const n = Math.max(2, Math.floor(w / 4)), m = Math.max(1, Math.floor(n * prog)), a = [11, 8, 13, 9][k % 4]; return 'M' + Array.from({length: m + 1}, (_, i) => { const x = x0 + (i / n) * w; return PG(x, y + Math.sin((x - x0) / 5.2 + k) * a * (0.5 + 0.5 * Math.sin((x - x0) / 23 + k * 2)) - 3).map((q) => q.toFixed(1)).join(' '); }).join('L'); };
const WD = [300, 230, 330, 260];

export const W138RedPenLedger: React.FC = () => {
  const t = useT(), s = t * K, n = Math.floor(s), u = s - n, wr = Math.min(1, u / 0.62), up = u < 0.7 ? 0 : (1 - Math.cos((Math.PI * (u - 0.7)) / 0.3)) / 2, lift = u > 0.62 ? Math.sin((Math.PI * (u - 0.62)) / 0.38) : 0;
  const Y0 = 470, w = WD[n % K], w2 = 96, a = Math.min(1, wr / 0.72), b = Math.max(0, (wr - 0.8) / 0.2);
  const tipX = wr < 0.72 ? 50 + w * a : wr < 0.8 ? 50 + w + ((wr - 0.72) / 0.08) * (440 - 50 - w) : wr < 1 ? 440 + w2 * b : 536 - ((u - 0.62) / 0.38) * 486, tipY = Y0 + (u < 0.62 ? (wr < 0.8 ? Math.sin((tipX - 50) / 5.2 + n) * 5 : 0) : 0);
  const tip = PG(tipX, tipY - lift * 40);
  return (
    <AbsoluteFill style={{background: '#ffffff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="pr"><path d={`M${poly((q) => PG(q * 620, 96))}L${poly((q) => PG(620 - q * 620, 625))}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#fdfdf9" /><circle cx={1180} cy={560} r={470} fill="#dff3e6" /><circle cx={360} cy={250} r={120} fill="none" stroke="#dff3e6" strokeWidth={34} />
        <g transform="translate(150 20) translate(960 560) scale(.84) translate(-960 -560)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M250 930L370 256H1550L1670 930Z" fill={GD} opacity={0.16} transform="translate(26 40)" />
          <path d={`M${mir(PG(640, 655)).join(' ')}L${mir(PG(640, -14)).join(' ')}L960 240L${PG(640, -14).join(' ')}L${PG(640, 655).join(' ')}L960 948Z`} fill={G} stroke={GD} strokeWidth={13} />
          {[14, 7, 0].map((o) => [0, 1].map((m) => { const f = m ? mir : (p: number[]) => p; return <path key={`${o}${m}`} d={`M${poly((q) => f(PG(q * 620, 0 + o)))}L${poly((q) => f(PG(620, q * 640 + o)))}L${poly((q) => f(PG(620 - q * 620, 640 + o)))}Z`} fill={o ? '#e9efe6' : '#ffffff'} stroke={GD} strokeWidth={o ? 5 : 10} />; }))}
          {/* halaman kiri: carta dan jadual lama */}
          {Array.from({length: 8}, (_, i) => <path key={i} d={`M${poly((q) => mir(PG(40 + q * 540, 80 + i * ROW)))}`} stroke="#bfe0cd" strokeWidth={5} fill="none" />)}
          {[470, 360, 300, 330, 210, 150].map((h, i) => { const x = 540 - i * 86, y0 = 560, A = mir(PG(x, y0)), B = mir(PG(x - 52, y0)), C = mir(PG(x - 52, y0 - h * 0.85)), D = mir(PG(x, y0 - h * 0.85)); return <path key={i} d={`M${A.join(' ')}L${D.join(' ')}L${C.join(' ')}L${B.join(' ')}Z`} fill={i > 3 ? RD : '#7cc9a0'} stroke={GD} strokeWidth={8} />; })}
          <path d={`M${[[560, 100], [430, 190], [340, 220], [250, 180], [160, 330], [70, 430]].map((p) => mir(PG(p[0], p[1])).join(' ')).join('L')}`} stroke={RD} strokeWidth={11} fill="none" strokeDasharray="2 26" strokeDashoffset={-t * 28 * 6} />
          {/* halaman kanan */}
          <path d={`M${PG(36, 26).join(' ')}L${PG(260, 26).join(' ')}L${PG(260, 66).join(' ')}L${PG(36, 66).join(' ')}Z`} fill={G} /><path d={`M${PG(430, 46).join(' ')}L${PG(570, 46).join(' ')}`} stroke={G} strokeWidth={13} />
          <g clipPath="url(#pr)">
            {Array.from({length: 11}, (_, i) => <path key={i} d={`M${poly((q) => PG(30 + q * 560, Y0 + 16 + (i - 7) * ROW - up * ROW))}`} stroke="#bfe0cd" strokeWidth={5} fill="none" />)}
            {[6, 5, 4, 3, 2, 1].map((d) => { const k = (((n - d) % K) + K) % K, y = Y0 - d * ROW - up * ROW; return <g key={d} stroke={RD} strokeWidth={9} fill="none"><path d={scr(50, WD[k], y, k, 1)} /><path d={scr(440, w2, y, k + 1, 1)} /><path d={`M${PG(396, y).join(' ')}L${PG(420, y).join(' ')}`} /></g>; })}
            <g stroke={RD} strokeWidth={9} fill="none"><path d={scr(50, w, Y0 - up * ROW, n % K, a)} />{wr > 0.8 && <><path d={`M${PG(396, Y0 - up * ROW).join(' ')}L${PG(420, Y0 - up * ROW).join(' ')}`} /><path d={scr(440, w2, Y0 - up * ROW, (n % K) + 1, b)} /></>}</g>
          </g>
          <path d={`M${PG(370, 90).join(' ')}L${PG(370, 620).join(' ')}`} stroke={G} strokeWidth={5} /><path d="M960 250V936" stroke={GD} strokeWidth={9} />
          <path d={`M940 246L944 ${1010 + wave(t, 1) * 6}L960 986L976 ${1010 + wave(t, 1) * 6}L980 246Z`} fill={RD} stroke={GD} strokeWidth={7} />
          {/* pen */}
          <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${34 + Math.sin(u * 70) * 1.6 * (u < 0.62 ? 1 : 0)})`}>
            <ellipse cx={40 + lift * 40} cy={6 + lift * 40} rx={34} ry={9} fill={GD} opacity={0.2} /><path d="M0 0L-30 -84H30Z" fill="#fff" stroke={GD} strokeWidth={9} /><path d="M0 0L-10 -28H10Z" fill={RD} /><path d="M0 -30V-62" stroke={GD} strokeWidth={5} /><path d="M-38 -84H38V-124H-38Z" fill="#7cc9a0" stroke={GD} strokeWidth={9} /><path d="M-38 -124H38L32 -430H-32Z" fill={RD} stroke={GD} strokeWidth={10} /><path d="M-14 -150L-12 -400" stroke="#ffb4aa" strokeWidth={11} /><path d="M-34 -430H34V-500C34 -524 -34 -524 -34 -500Z" fill={G} stroke={GD} strokeWidth={10} /><path d="M34 -480H56V-300" stroke={GD} strokeWidth={11} fill="none" />
          </g>
        </g>
        <circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
