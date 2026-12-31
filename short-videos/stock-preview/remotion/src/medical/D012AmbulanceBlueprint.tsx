import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Pelan ambulans: garis dilukis masuk kemudian dipadam ke hujung yang sama; roda sentiasa berputar. */
const OUT = 'M-420 -60V-330Q-420 -366 -384 -366H150Q196 -366 226 -334L322 -226L418 -196Q446 -186 448 -150V-60H380A84 84 0 0 0 212 -60H-190A84 84 0 0 0 -358 -60Z';
const DET = ['M-380 -326H-250V-250H-380Z', 'M150 -334H168Q184 -334 196 -320L276 -228Q280 -210 262 -210H150Q138 -210 138 -222V-322Q138 -334 150 -334Z', 'M122 -352V-74M-90 -352V-74M284 -208V-74', 'M-420 -176H444M-420 -142H448', 'M60 -392H166V-366H60ZM-400 -390H-326V-366H-400Z', 'M0 -330h40v36h36v40h-36v36h-40v-36h-36v-40h36z', 'M404 -180L444 -166V-146H410Z', 'M-60 -118H-22M150 -118H188'];
const TOP = ['M-420 -110Q-420 -130 -400 -130H340Q440 -120 446 0Q440 120 340 130H-400Q-420 130 -420 110Z', 'M190 -112Q240 0 190 112L280 96Q312 0 280 -96Z', 'M60 -100H112V100H60Z', 'M-380 -90H20V90H-380Z', 'M-300 -34H-120V34H-300ZM-300 -34L-270 0L-300 34'];
export const D012AmbulanceBlueprint: React.FC = () => {
  const t = useT();
  const Ln: React.FC<{d: string; i: number; w?: number}> = ({d, i, w = 3}) => { const o = i * 0.022, a = seg(t, 0.02 + o, 0.34 + o), b = seg(t, 0.66 + o * 0.8, 0.95 + o * 0.1); return <g><path d={d} stroke="#bfe0ff" strokeOpacity={0.14} strokeWidth={w} fill="none" />{a > b && <path d={d} pathLength={1} stroke="#f2f9ff" strokeWidth={w} fill="none" strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} strokeLinejoin="round" />}</g>; };
  const wh = (x: number) => <g transform={`translate(${x} -60)`}><circle r={66} stroke="#f2f9ff" strokeWidth={4} fill="#17498a" /><circle r={42} stroke="#f2f9ff" strokeWidth={2.5} fill="none" /><g transform={`rotate(${t * 720})`}>{N(6).map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M-5 -12V-40M5 -12V-40" stroke="#f2f9ff" strokeWidth={2.5} />)}</g><circle r={12} fill="#f2f9ff" /></g>;
  const dim = (x1: number, y1: number, x2: number, y2: number, i: number) => { const p = win(t, 0.3 + i * 0.03, 0.4 + i * 0.03, 0.68 + i * 0.03, 0.76 + i * 0.03), v = x1 === x2; return <g key={i} opacity={p} stroke="#8fc4f7" strokeWidth={2} fill="none"><path d={`M${x1} ${y1}L${x2} ${y2}`} /><path d={v ? `M${x1 - 18} ${y1}h36M${x2 - 18} ${y2}h36M${x1 - 7} ${y1 + 16}l7 -16l7 16M${x2 - 7} ${y2 - 16}l7 16l7 -16` : `M${x1} ${y1 - 18}v36M${x2} ${y2 - 18}v36M${x1 + 16} ${y1 - 7}l-16 7l16 7M${x2 - 16} ${y2 - 7}l16 7l-16 7`} /></g>; };
  return (
    <Sv bg="#123f7c">
      <defs><R id="bg" r={0.8} s="0 #1c5aa6, 1 #0d2f60" /></defs><rect width={W} height={H} fill="url(#bg)" />
      <path d={N(49).map((i) => `M${i * 40} 0V1080`).join('') + N(28).map((i) => `M0 ${i * 40}H1920`).join('')} stroke="#9fd0ff" strokeOpacity={0.09} strokeWidth={1.3} /><path d={N(10).map((i) => `M${i * 200} 0V1080`).join('') + N(6).map((i) => `M0 ${i * 200}H1920`).join('')} stroke="#9fd0ff" strokeOpacity={0.2} strokeWidth={1.8} />
      <rect x={44} y={44} width={1832} height={992} fill="none" stroke="#bfe0ff" strokeOpacity={0.55} strokeWidth={3} /><path d="M1480 1036V900H1876M1480 968H1876M1690 900V1036" stroke="#bfe0ff" strokeOpacity={0.45} strokeWidth={2.5} fill="none" />
      <g transform="translate(720 640) scale(1.18)"><path d={OUT} fill="#bfe0ff" opacity={0.07 * win(t, 0.2, 0.4, 0.66, 0.85)} /><Ln d={OUT} i={0} w={4.5} />{DET.map((d, i) => <Ln key={i} d={d} i={i + 1} />)}{wh(296)}{wh(-274)}<path d="M-560 8H590" stroke="#bfe0ff" strokeWidth={3} opacity={0.6} /></g>
      {dim(224, 760, 1249, 760, 0)}{dim(150, 208, 150, 648, 1)}
      <g transform={`translate(720 890) scale(.62)`}>{TOP.map((d, i) => <Ln key={i} d={d} i={i + 4} w={4.5} />)}</g>
      <g transform="translate(1600 380)"><circle r={150} fill="#0f3a72" stroke="#f2f9ff" strokeWidth={4} /><path d={plus(0, 0, 84)} fill="none" stroke="#f2f9ff" strokeWidth={5} /><g transform={`rotate(${t * 360})`}><circle r={118} fill="none" stroke="#8fc4f7" strokeWidth={3} strokeDasharray="22 15.07" /></g><path d="M-106 -106L-350 -220H-420" stroke="#8fc4f7" strokeWidth={2.5} fill="none" /><circle cx={-420} cy={-220} r={7} fill="#f2f9ff" /></g>
    </Sv>
  );
};
