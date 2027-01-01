import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** 2028 komposisi suprematis: satah meluncur senget. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const PX = '#1a1a1c', RD = '#c9291e', OL = '#7b7a3a', OC = '#d79b2e';
const el = [[380, 250, 620, 44, 0, 1, 0.1], [1320, 900, 520, 30, 1, -1, 0.5], [1620, 300, 360, 70, 2, 1, 0.7], [240, 860, 300, 60, 3, -1, 0.3], [1180, 160, 460, 16, 0, 1, 0.9], [620, 960, 380, 16, 0, -1, 0.2], [1740, 700, 200, 26, 1, 1, 0.4]];

export const N0917TiltedPlanes: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f1ece0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#f8f4ea #e6dfce" r={0.75} /></defs><rect {...R(W, H)} fill="url(#b)" />
<g transform="translate(960 540) rotate(-16) translate(-960 -540)">
<rect x={430 + 24 * wave(t, 1)} y={150} width={1080} height={790} fill="#e2d9c3" />
<circle cx={1560} cy={260 + 20 * wave(t, 1, 0.2)} r={130} fill={PX} /><circle cx={360} cy={870 + 16 * wave(t, 1, 0.6)} r={74} fill={RD} />
{el.map(([x, y, w, h, c, d, p], i) => <rect key={i} x={x - w / 2 + d * 90 * wave(t, 1, p)} y={y} width={w} height={h} fill={[PX, RD, OC, OL][c]} />)}
{[0, 2].map((j) => <g key={j} transform={`translate(${260 + j * 370 + 10 * wave(t, 1, j * 0.2)} ${300 + 10 * wave(t, 1, j * 0.15)})`}><path d="M0 30L270 0V80L0 110Z" fill={j ? RD : PX} /><path d="M200 0H290V220L200 240Z" fill={j ? PX : RD} /><path d="M290 170L70 430H-10L200 180Z" fill={j ? OL : OC} /><path d="M-20 400H310V490H-20Z" fill={j ? OC : PX} /></g>)}
<g transform={`translate(630 ${300 + 10 * wave(t, 1, 0.3)})`}><path d="M10 0H260V70H10Z" fill={RD} /><path d="M0 40L86 20V470L0 450Z" fill={PX} /><path d="M196 10H284V480L196 460Z" fill={OL} /><path d="M10 420H290V490H10Z" fill={PX} /></g>
<g transform={`translate(1370 ${300 + 10 * wave(t, 1, 0.5)})`}><path d="M26 0H250V60H26Z" fill={PX} /><path d="M20 20H92V230L20 220Z" fill={OC} /><path d="M188 20H262V230H188Z" fill={RD} /><path d="M6 200H280V262H6Z" fill={PX} /><path d="M0 230H84V470H0Z" fill={OL} /><path d="M200 230H290V480L200 460Z" fill={PX} /><path d="M0 430H290V492H0Z" fill={RD} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
