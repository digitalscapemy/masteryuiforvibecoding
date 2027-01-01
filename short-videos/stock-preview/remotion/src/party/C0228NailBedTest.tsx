import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** belon ditekan atas katil paku | papan turun, belon memipih tanpa letup | makmal | sisi | keratan teknikal | kelabu, merah jambu | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;


export const C0228NailBedTest: React.FC = () => {
  const t = useT();
const p = hold(t, 0.08, 0.4, 0.58, 0.86), R = 190, h = R * 2 * (1 - 0.44 * p), rx = R * (1 + 0.42 * p), ty = 742 - h, cx = 720;
  const jit = p > 0.9 ? wave(t, 50) * 1.6 : 0;
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#dfe3ea'], [1, '#c2c9d4']]} /><Lg id="st" s={[[0, '#aab4c2'], [0.5, '#7d8899'], [1, '#596476']]} /><Lg id="ro" a={[0, 0, 1, 0]} s={[[0, '#68748a'], [0.35, '#e9eef5'], [1, '#59647a']]} /><Rg id="pk" c={[0.38, 0.28, 0.85]} s={[[0, '#ffe0ec'], [0.35, '#ff85b3'], [0.8, '#ec4a88'], [1, '#a8245c']]} /></defs>
    <rect width={W} height={H} fill="url(#bg)" /><g stroke="#aeb7c5" strokeWidth={2} opacity={0.5}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 0V1080M0 ${i * 84}H1920`} />)}</g>
    <rect x={260} y={940} width={920} height={60} rx={8} fill="#4b5567" /><rect x={290} y={90} width={46} height={860} fill="url(#ro)" /><rect x={1104} y={90} width={46} height={860} fill="url(#ro)" /><rect x={250} y={60} width={940} height={74} rx={10} fill="#4b5567" />
    <rect x={650} y={120} width={140} height={110} rx={8} fill="#39424f" /><rect x={690} y={210} width={60} height={Math.max(0, ty - 250)} fill="url(#ro)" /><rect x={370} y={ty - 54 + jit} width={700} height={54} rx={9} fill="url(#st)" /><rect x={270} y={ty - 44} width={90} height={34} rx={6} fill="#ffb020" /><rect x={1080} y={ty - 44} width={90} height={34} rx={6} fill="#ffb020" />
    <rect x={370} y={790} width={700} height={74} rx={6} fill="url(#st)" /><rect x={420} y={864} width={70} height={80} fill="#59647a" /><rect x={950} y={864} width={70} height={80} fill="#59647a" />
    {Array.from({length: 33}, (_, i) => { const x = 392 + i * 20.5; return <path key={i} d={`M${x - 4.5} 792V756L${x} 728L${x + 4.5} 756V792Z`} fill={i % 2 ? '#eef2f7' : '#98a4b5'} stroke="#59647a" strokeWidth={1} />; })}
    <g transform={`translate(${cx + jit} ${742 - h / 2})`}><path d={`M${-rx} 0C${-rx} ${-h * 0.34 - p * 30} ${-rx * 0.66} ${-h / 2} ${-rx * 0.34 * p - 1} ${-h / 2}H${rx * 0.34 * p + 1}C${rx * 0.66} ${-h / 2} ${rx} ${-h * 0.34 - p * 30} ${rx} 0C${rx} ${h * 0.34 + p * 30} ${rx * 0.66} ${h / 2} ${rx * 0.34 * p + 1} ${h / 2}H${-rx * 0.34 * p - 1}C${-rx * 0.66} ${h / 2} ${-rx} ${h * 0.34 + p * 30} ${-rx} 0Z`} fill="url(#pk)" fillOpacity={0.95} /><path d={`M${rx - 3} -12L${rx + 26} -18V18L${rx - 3} 12Z`} fill="#a8245c" /><ellipse cx={-rx * 0.55} cy={-h * 0.24} rx={22} ry={46 - p * 14} transform={`rotate(${40 + p * 20} ${-rx * 0.55} ${-h * 0.24})`} fill="#fff" opacity={0.75} />{Array.from({length: 15}, (_, i) => <circle key={i} cx={(i - 7) * 20.5} cy={h / 2 - 7} r={3.5 + p * 2} fill="#a8245c" opacity={p * 0.7 * (Math.abs(i - 7) * 20.5 < rx * 0.55 ? 1 : 0)} />)}</g>
    {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${cx + s * (rx + 70 + i * 34)} ${742 - h / 2 - 36}l${s * 22} 36l${-s * 22} 36`} stroke="#ec4a88" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={p * (0.25 + 0.75 * Math.max(0, wave(t, 6, -i / 3)))} />))}
    <g transform="translate(1310 250)"><circle r={104} fill="#fff" stroke="#4b5567" strokeWidth={14} />{Array.from({length: 13}, (_, i) => { const a = ((150 + i * 20) * Math.PI) / 180; return <path key={i} d={`M${Math.cos(a) * 70} ${Math.sin(a) * 70}L${Math.cos(a) * 86} ${Math.sin(a) * 86}`} stroke={i > 8 ? '#ec4a88' : '#4b5567'} strokeWidth={6} />; })}<path d="M0 -9L74 0L0 9Z" fill="#ec4a88" transform={`rotate(${150 + p * 176 + jit * 2})`} /><circle r={13} fill="#4b5567" /></g>
  </Svg></AbsoluteFill>;
};
