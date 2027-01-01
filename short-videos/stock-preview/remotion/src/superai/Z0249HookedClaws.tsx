// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };

/** Dua cakar berlainan bentuk saling mengait, terkunci dan membuka, poster bauhaus. */
export const Z0249HookedClaws: React.FC = () => {
  const t = (useT() + 0.24) % 1;
  const c = kf(t, [0, 0], [0.18, 1], [0.44, 1], [0.58, 0], [0.999, 0]), lk = ez((c - 0.82) / 0.18), sh = kf(t, [0, 0], [0.22, 0], [0.27, 1], [0.32, -1], [0.37, 0.6], [0.42, 0]), gap = (1 - c) * 300, op = (1 - lk), rot = t * 360, idle = (1 - c) * 10 * wave(t, 4);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#ffd9d0" /><path d="M0 0H960V1080H0Z" fill="#1f45c4" /><circle cx={960} cy={590} r={430} fill="#ff7a1f" /><path d="M960 160A430 430 0 0 0 960 1020Z" fill="#ffd9d0" />
<g>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={70} y={80 + i * 34} width={220 - i * 36} height={14} fill="#ffd9d0" />)}<path d="M1640 70H1850V280A210 210 0 0 1 1640 70Z" fill="#1f45c4" /><g transform={`translate(190 920) rotate(${rot})`}><circle r={84} fill="#ff7a1f" /><path d="M0 -84A84 84 0 0 1 0 84Z" fill="#14131a" /></g><g transform={`translate(1730 920) rotate(${-rot})`}><rect x={-64} y={-64} width={128} height={128} fill="#14131a" /><path d="M-64 64L64 -64V64Z" fill="#ffd9d0" /></g></g>
{lk > 0 && Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${-250 - 30 * lk}V${-250 - 110 * lk}`} transform={`translate(960 590) rotate(${i * 30 + 15}) `} stroke={i * 30 + 15 > 180 ? '#ff7a1f' : '#14131a'} strokeWidth={13} opacity={Math.sin(Math.PI * Math.min(1, lk)) + (lk >= 1 ? 0.0 : 0) + 0.0} />)}
<g transform={`translate(0 ${sh * 46})`}><g transform={`translate(${-gap} ${idle})`}><path d="M-420 520H600V660H-420Z" fill="#14131a" />{[0, 1, 2, 3].map((i) => <rect key={i} x={120 + i * 96} y={520} width={40} height={140} fill="#ff7a1f" />)}<path d="M560 450H720V730H560Z" fill="#ffd9d0" stroke="#14131a" strokeWidth={12} /><circle cx={640} cy={590} r={44} fill="#14131a" /><path d="M640 590" /><g transform={`rotate(${-op * 24} 720 500)`}><path d="M710 450H900A150 150 0 0 1 1050 600V640H960V600A60 60 0 0 0 900 540H710Z" fill="#ff7a1f" stroke="#14131a" strokeWidth={12} strokeLinejoin="round" /></g><g transform={`rotate(${op * 20} 720 690)`}><path d="M710 660H850V730H710Z" fill="#ff7a1f" stroke="#14131a" strokeWidth={12} /></g></g>
<g transform={`translate(${gap} ${-idle})`}><path d="M1340 530H2340V650H1340Z" fill="#1f45c4" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={1440 + i * 92} cy={590} r={26} fill="#ffd9d0" />)}<path d="M1200 470H1360V710H1200Z" fill="#14131a" /><path d="M1200 470L1360 710H1200Z" fill="#ffb61f" /><g transform={`rotate(${-op * 24} 1210 690)`}><path d="M1214 740H1010A140 140 0 0 1 870 600V560H960V600A50 50 0 0 0 1010 650H1214Z" fill="#ffb61f" stroke="#14131a" strokeWidth={12} strokeLinejoin="round" /></g><g transform={`rotate(${op * 20} 1210 510)`}><path d="M1214 450H1080V530H1214Z" fill="#ffb61f" stroke="#14131a" strokeWidth={12} /></g></g></g>
    </svg></AbsoluteFill>
  );
};
