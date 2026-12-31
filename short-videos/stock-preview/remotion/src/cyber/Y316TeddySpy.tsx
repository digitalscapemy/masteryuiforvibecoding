import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Beruang felt bersulam dengan butang kamera: cahaya imbasan menyapu, telinga dan tangan bergerak. */
const fur = (seed: number, rx: number, ry: number, n: number, l: number) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.97, x = Math.cos(a) * rx * d, y = Math.sin(a) * ry * d, b = Math.atan2(y, x) + (r() - 0.5) * 0.9 + 0.5, q = l * (0.6 + r() * 0.8); return `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(b) * q).toFixed(1)} ${(Math.sin(b) * q).toFixed(1)}`; }).join(''); };
const stitch = (rx: number, ry: number) => Array.from({length: Math.round((rx + ry) / 9)}, (_, i) => { const q = (i / Math.round((rx + ry) / 9)) * TAU; return `M${Math.cos(q) * (rx - 14)} ${Math.sin(q) * (ry - 14)}L${Math.cos(q + 0.035) * (rx + 5)} ${Math.sin(q + 0.035) * (ry + 5)}`; }).join('');
const F: Record<string, [string, string, string]> = {head: [fur(1, 200, 172, 460, 20), fur(2, 200, 172, 460, 18), stitch(200, 172)], body: [fur(3, 196, 214, 460, 20), fur(4, 196, 214, 460, 18), stitch(196, 214)], ear: [fur(5, 74, 72, 110, 16), fur(6, 74, 72, 110, 14), stitch(74, 72)], arm: [fur(7, 66, 128, 170, 17), fur(8, 66, 128, 170, 15), stitch(66, 128)], leg: [fur(9, 104, 90, 180, 17), fur(10, 104, 90, 180, 15), stitch(104, 90)]};
const Felt: React.FC<{k: string; rx: number; ry: number}> = ({k, rx, ry}) => <g><ellipse rx={rx + 6} ry={ry + 6} cy={9} fill="#2a1710" opacity={0.35} /><ellipse rx={rx} ry={ry} fill="url(#fb)" /><path d={F[k][0]} stroke="#e2a86c" strokeWidth={4} strokeLinecap="round" opacity={0.75} /><path d={F[k][1]} stroke="#8a4f28" strokeWidth={4} strokeLinecap="round" opacity={0.6} /><path d={F[k][2]} stroke="#5b2f17" strokeWidth={5} strokeLinecap="round" /></g>;
const LINEN = Array.from({length: 97}, (_, i) => `M${i * 20} 0V1080`).join(''), LINEN2 = Array.from({length: 55}, (_, i) => `M0 ${i * 20}H1920`).join('');

export const Y316TeddySpy: React.FC = () => {
  const t = useT(), nod = wave(t, 1) * 3.2, ear = pulse(t, 0.3, 0.03) * 14 + pulse(t, 0.42, 0.03) * 14, sc = wave(t, 1, 0.25) * 0.62, on = 0.6 + 0.4 * wave(t, 6);
  const X = 660, bx = Math.cos(sc), by = Math.sin(sc);
  const Eye: React.FC<{x: number; cam?: boolean}> = ({x, cam}) => (
    <g transform={`translate(${x} -34)`}>{cam ? <><circle r={90} fill="url(#lg)" opacity={on} /><circle r={35} fill="#23181d" /><circle r={35} fill="none" stroke="#b5b0c4" strokeWidth={6} /><circle r={22} fill="#4d1330" /><circle cx={bx * 5} cy={by * 6} r={12} fill="#ff3347" /><circle cx={-9} cy={-10} r={6} fill="#fff" /></> : <><circle r={33} fill="#1d1210" /><circle r={33} fill="none" stroke="#4a332c" strokeWidth={5} />{[[-9, -9], [9, -9], [-9, 9], [9, 9]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4.5} fill="#7a5a4e" />)}<path d="M-9 -9L9 9M9 -9L-9 9" stroke="#d9b48c" strokeWidth={4} /></>}</g>
  );
  return (
    <AbsoluteFill style={{background: '#efe0c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="fb" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#d79a5e" /><stop offset="0.7" stopColor="#b9763f" /><stop offset="1" stopColor="#8f542b" /></radialGradient><radialGradient id="lg"><stop offset="0" stopColor="#ff3347" stopOpacity="0.8" /><stop offset="1" stopColor="#ff3347" stopOpacity="0" /></radialGradient><radialGradient id="v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.4" stopColor="#6b3f22" stopOpacity="0" /><stop offset="1" stopColor="#6b3f22" stopOpacity="0.4" /></radialGradient><linearGradient id="bm" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1150" y2="0"><stop offset="0" stopColor="#ff3347" stopOpacity="0.62" /><stop offset="1" stopColor="#ff3347" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="#f0dfc3" /><path d={LINEN} stroke="#cfb78f" strokeWidth={7} opacity={0.28} /><path d={LINEN2} stroke="#fff7e6" strokeWidth={7} opacity={0.5} />
        {/* bunting bintang bersulam di latar */}
        {[[1240, 210, '#d96a5b'], [1500, 320, '#4a8f8a'], [1760, 200, '#e2a23c'], [1370, 640, '#4a8f8a'], [1690, 610, '#d96a5b']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${8 * wave(t, 1, i * 0.2)})`}><path d="M0 -52L15 -17L52 -14L24 11L32 48L0 28L-32 48L-24 11L-52 -14L-15 -17Z" fill={c as string} stroke="#fff7e6" strokeWidth={6} strokeDasharray="13 9" strokeLinejoin="round" /></g>)}
        {/* rak felt */}
        <path d="M0 936H1920V1080H0Z" fill="#4a8f8a" /><path d="M0 958H1920M0 1052H1920" stroke="#d9f0e6" strokeWidth={7} strokeDasharray="26 18" /><ellipse cx={X} cy={948} rx={360} ry={30} fill="#1d3b3a" opacity={0.5} />
        {/* blok mainan */}
        {[[1250, 836, 104, '#e2a23c'], [1362, 836, 104, '#d96a5b'], [1308, 730, 100, '#f7efdc']].map(([x, y, s, c], i) => <g key={i} transform={`rotate(${i === 2 ? 2.5 * wave(t, 2) : 0} ${+x + 50} ${+y + 100})`}><rect x={x} y={y} width={s} height={s} rx={12} fill={c as string} stroke="#6b3f22" strokeWidth={5} /><rect x={+x + 13} y={+y + 13} width={+s - 26} height={+s - 26} rx={6} fill="none" stroke="#fff7e6" strokeWidth={5} strokeDasharray="12 8" />{i === 0 ? <circle cx={+x + 52} cy={+y + 52} r={20} fill="#fff7e6" /> : i === 1 ? <path d={`M${+x + 52} ${+y + 30}L${+x + 76} ${+y + 72}H${+x + 28}Z`} fill="#fff7e6" /> : <rect x={+x + 32} y={+y + 32} width={36} height={36} fill="#4a8f8a" />}</g>)}
        {/* beruang */}
        <g transform={`translate(${X} 0)`}>
          <g transform={`translate(-186 700) rotate(${32 + 4 * wave(t, 2)}) translate(0 70)`}><Felt k="arm" rx={66} ry={128} /></g>
          <g transform={`translate(186 690) rotate(${-34 - 9 * wave(t, 2, 0.2)}) translate(0 70)`}><Felt k="arm" rx={66} ry={128} /></g>
          <g transform={`translate(0 730) scale(1 ${1 + 0.008 * wave(t, 2)})`}><Felt k="body" rx={196} ry={214} /><ellipse cy={34} rx={118} ry={136} fill="#f0d3a4" /><ellipse cy={34} rx={108} ry={126} fill="none" stroke="#b9763f" strokeWidth={6} strokeDasharray="16 11" />
            <g transform="translate(0 30)" stroke="#d96a5b" fill="none" strokeWidth={13} strokeLinecap="round" strokeDasharray="15 4">{[0, 1, 2].map((i) => <path key={i} d={`M${-20 - i * 18} ${4 - i * 24}A${28 + i * 28} ${28 + i * 28} 0 0 1 ${20 + i * 18} ${4 - i * 24}`} strokeDashoffset={-t * 19 * 6} opacity={0.35 + 0.65 * Math.max(0, wave(t, 4, -i / 5))} />)}</g><circle cy={62} r={12} fill="#d96a5b" /></g>
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 138} 884) rotate(${s * 9})`}><Felt k="leg" rx={104} ry={90} /><ellipse cx={s * 6} cy={6} rx={56} ry={50} fill="#f0d3a4" stroke="#b9763f" strokeWidth={6} strokeDasharray="13 9" /></g>)}
          <g transform={`translate(0 540) rotate(${nod}) translate(0 -190)`}>
            {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 146} -138) rotate(${s * ear})`}><Felt k="ear" rx={74} ry={72} /><circle cy={6} r={36} fill="#e8a58c" stroke="#a3573f" strokeWidth={5} strokeDasharray="10 7" /></g>)}
            <Felt k="head" rx={200} ry={172} /><ellipse cy={58} rx={92} ry={70} fill="#f0d3a4" stroke="#b9763f" strokeWidth={6} strokeDasharray="15 10" /><path d="M-30 22Q0 6 30 22Q22 52 0 54Q-22 52 -30 22Z" fill="#3a2018" /><path d="M0 54V78M0 78Q-26 104 -46 82M0 78Q26 104 46 82" stroke="#3a2018" strokeWidth={8} strokeLinecap="round" fill="none" />
            <Eye x={-78} /><Eye x={78} cam />
          </g>
          <g transform="translate(0 548)"><path d="M0 0L-88 -44V44ZM0 0L88 -44V44Z" fill="#d96a5b" stroke="#fff7e6" strokeWidth={6} strokeDasharray="14 9" strokeLinejoin="round" /><circle r={25} fill="#b94a40" /></g>
        </g>
        {/* cahaya imbasan */}
        <g transform={`translate(${X + 78 + nod * 3} 316) rotate(${(sc * 180) / Math.PI + 8})`}><path d="M30 -7L1150 -190V190L30 7Z" fill="url(#bm)" opacity={0.55 + 0.2 * on} /><path d="M34 0H1100" stroke="#ff3347" strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={-t * 38 * 20} opacity={0.75} /></g>
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
