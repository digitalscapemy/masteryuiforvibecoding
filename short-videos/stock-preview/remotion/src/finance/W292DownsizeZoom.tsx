import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Zum tanpa henti melalui pintu rumah yang makin kecil: setiap pintu mendedahkan rumah lain yang berbeza warna. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const PAL = [['#f2c6b4', '#c9654a', '#fff1e6', '#8f3f2f'], ['#b9d8cf', '#3f8a7a', '#f2fbf7', '#265c50'], ['#f3dfa6', '#d99a2b', '#fffaea', '#8f6114'], ['#c3c9ea', '#5a64b4', '#f4f5ff', '#373f80']];
const Q = 0.2, DH = 216, DW = 128;
const Scn: React.FC<{c: string[]; k: number}> = ({c, k}) => <g>
  <rect x={-1000} y={-640} width={2000} height={1280} fill={c[0]} />{k % 2 ? seq(17).map((i) => <circle key={i} cx={-960 + i * 120} cy={-420 + (i % 3) * 70} r={7} fill={c[2]} opacity={0.6} />) : seq(11).map((i) => <rect key={i} x={-1000 + i * 190} y={-640} width={80} height={1000} fill={c[2]} opacity={0.22} />)}
  <path d="M-1000 270H1000V640H-1000Z" fill={c[1]} opacity={0.55} /><path d={`M-150 270H150L420 640H-420Z`} fill={c[2]} opacity={0.65} />
  {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 640} 270)`}><rect x={-10} y={-90} width={20} height={90} fill={c[3]} />{k % 2 ? <circle cy={-160} r={96} fill={c[1]} /> : <path d="M0 -330L-90 -70H90Z" fill={c[1]} />}{k % 2 ? <circle cx={-26} cy={-190} r={44} fill={c[2]} opacity={0.25} /> : <path d="M0 -330L0 -70H90Z" fill={c[3]} opacity={0.25} />}</g>)}
  <path d="M-440 -110L0 -430L440 -110Z" fill={c[1]} /><path d="M0 -430L440 -110H170Z" fill={c[3]} opacity={0.35} /><rect x={210} y={-390} width={70} height={150} fill={c[3]} /><rect x={-370} y={-116} width={740} height={386} fill={c[2]} /><rect x={250} y={-116} width={120} height={386} fill={c[0]} opacity={0.75} /><path d="M-440 -110L0 -430L440 -110" stroke={c[3]} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cy={-240} r={44} fill={c[2]} stroke={c[3]} strokeWidth={12} />
  {[-275, 165].map((x) => <g key={x}><rect x={x} y={-30} width={110} height={120} fill={c[0]} stroke={c[3]} strokeWidth={12} /><path d={`M${x + 55} -30v120M${x} 30h110`} stroke={c[3]} strokeWidth={8} /><rect x={x - 14} y={92} width={138} height={16} fill={c[1]} /></g>)}
  <path d={`M${-DW / 2 - 22} 274V${270 - DH - 20}H${DW / 2 + 22}V274Z`} fill={c[3]} /><rect x={-DW / 2 - 40} y={266} width={DW + 80} height={16} fill={c[3]} />
</g>;

export const W292DownsizeZoom: React.FC = () => {
  const t = useT();
  const u = t * 4, k0 = Math.floor(u), f = u - k0, sc = Math.pow(1 / Q, f), CX = 960, CY = 620, DY = 270 - DH / 2;
  const fy = DY / (1 - Q);
  return (
    <AbsoluteFill style={{background: '#f2c6b4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('vg', '#2a1a14 .55 0', '#2a1a14 1 .4')}<clipPath id="dr"><rect x={-DW / 2} y={270 - DH} width={DW} height={DH} /></clipPath>
        </defs>
        <g transform={`translate(${CX} ${CY - 20}) scale(${sc * 0.98}) translate(0 ${-fy})`}>
          <Scn c={PAL[k0 % 4]} k={k0 % 4} />
          <g clipPath="url(#dr)"><g transform={`translate(0 ${DY}) scale(${Q})`}><Scn c={PAL[(k0 + 1) % 4]} k={(k0 + 1) % 4} /><g clipPath="url(#dr)"><g transform={`translate(0 ${DY}) scale(${Q})`}><Scn c={PAL[(k0 + 2) % 4]} k={(k0 + 2) % 4} /><g clipPath="url(#dr)"><g transform={`translate(0 ${DY}) scale(${Q})`}><Scn c={PAL[(k0 + 3) % 4]} k={(k0 + 3) % 4} /></g></g></g></g></g></g>
          {(() => { const o = ss(-0.1, 0.62, f), w = DW * (1 - o * 0.86); return <g><path d={`M${-DW / 2} ${270 - DH}h${w}l0 ${18 * o}v${DH - 36 * o * 0.5}l0 ${0}h${-w}z`} fill={PAL[k0 % 4][1]} opacity={1 - ss(0.5, 0.72, f)} /><circle cx={-DW / 2 + w - 16} cy={270 - DH / 2} r={7} fill={PAL[k0 % 4][2]} opacity={1 - ss(0.4, 0.6, f)} /></g>; })()}
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
