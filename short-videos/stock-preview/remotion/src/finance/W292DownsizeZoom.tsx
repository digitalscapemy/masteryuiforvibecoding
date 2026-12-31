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
const Q = 0.2, DH = 221, DW = 392;
const Scn: React.FC<{c: string[]; k: number; o?: number; children?: React.ReactNode}> = ({c, k, o = 0, children}) => <g>
  <rect x={-1000} y={-640} width={2000} height={1280} fill={c[0]} />{k % 2 ? seq(17).map((i) => <circle key={i} cx={-960 + i * 120} cy={-420 + (i % 3) * 70} r={7} fill={c[2]} opacity={0.6} />) : seq(11).map((i) => <rect key={i} x={-1000 + i * 190} y={-640} width={80} height={1000} fill={c[2]} opacity={0.22} />)}
  <path d="M-1000 270H1000V640H-1000Z" fill={c[1]} opacity={0.55} /><path d={`M-210 270H210L460 640H-460Z`} fill={c[2]} opacity={0.65} />
  {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 640} 270)`}><rect x={-10} y={-90} width={20} height={90} fill={c[3]} />{k % 2 ? <circle cy={-160} r={96} fill={c[1]} /> : <path d="M0 -330L-90 -70H90Z" fill={c[1]} />}{k % 2 ? <circle cx={-26} cy={-190} r={44} fill={c[2]} opacity={0.25} /> : <path d="M0 -330L0 -70H90Z" fill={c[3]} opacity={0.25} />}</g>)}
  <path d="M-440 -110L0 -430L440 -110Z" fill={c[1]} /><path d="M0 -430L440 -110H170Z" fill={c[3]} opacity={0.35} /><rect x={210} y={-390} width={70} height={150} fill={c[3]} /><rect x={-370} y={-116} width={740} height={386} fill={c[2]} /><rect x={250} y={-116} width={120} height={386} fill={c[0]} opacity={0.75} /><path d="M-440 -110L0 -430L440 -110" stroke={c[3]} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cy={-240} r={44} fill={c[2]} stroke={c[3]} strokeWidth={12} />
  {[-346, 236].map((x) => <g key={x}><rect x={x} y={-30} width={110} height={120} fill={c[0]} stroke={c[3]} strokeWidth={12} /><path d={`M${x + 55} -30v120M${x} 30h110`} stroke={c[3]} strokeWidth={8} /><rect x={x - 14} y={92} width={138} height={16} fill={c[1]} /></g>)}
  <path d={`M${-DW / 2 - 22} 274V${270 - DH - 20}H${DW / 2 + 22}V274Z`} fill={c[3]} />{children}
  {[-1, 1].map((s) => { const w = (DW / 2) * (1 - o); return <g key={s} transform={`scale(${s} 1)`}><rect x={DW / 2 - w} y={270 - DH} width={w} height={DH} fill={c[1]} /><path d={`M${DW / 2 - w * 0.86} ${290 - DH}h${w * 0.72}v${DH * 0.4}h${-w * 0.72}zM${DW / 2 - w * 0.86} ${304 - DH + DH * 0.4}h${w * 0.72}v${DH * 0.38}h${-w * 0.72}z`} fill={c[3]} opacity={0.35} /><circle cx={DW / 2 - w * 0.93} cy={270 - DH / 2} r={6 * (1 - o)} fill={c[2]} /></g>; })}
  <rect x={-DW / 2 - 40} y={266} width={DW + 80} height={16} fill={c[3]} />
</g>;

export const W292DownsizeZoom: React.FC = () => {
  const t = useT();
  const u = t * 4, k0 = Math.floor(u), f = u - k0, sc = Math.pow(1 / Q, f), DY = 270 - DH / 2, fy = DY / (1 - Q), a = k0 % 4, b = (k0 + 1) % 4;
  return (
    <AbsoluteFill style={{background: '#f2c6b4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('vg', '#2a1a14 .55 0', '#2a1a14 1 .4')}<clipPath id="dr"><rect x={-DW / 2} y={270 - DH} width={DW} height={DH} /></clipPath>
        </defs>
        <g transform={`translate(960 739) scale(${sc}) translate(0 ${-fy})`}>
          <Scn c={PAL[a]} k={a} o={ss(0, 0.62, f)}><g clipPath="url(#dr)"><g transform={`translate(0 ${DY}) scale(${Q})`}><Scn c={PAL[b]} k={b} /></g></g></Scn>
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
