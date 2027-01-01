// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';



/** Robot papan selaju berayun ulang-alik di halfpipe, melompat di kedua-dua hujung. */
export const Z0284HalfpipeBot: React.FC = () => {
  const t = (useT() + 0.14) % 1;
  const u = (t * 4) % 1, s = (Math.floor(t * 4) % 2) ? -1 : 1, CX = 960, CY = 330, R = 560, L = 0.76;
  // separuh kitaran: gelongsor -90..90 kemudian terbang
  let x, y, a, air = 0; if (u < L) { const q = -Math.cos((u / L) * Math.PI) * 0.5 + 0.5, th = Math.PI - q * Math.PI; x = CX + s * -1 * Math.cos(Math.PI - th) * R * 1; const ang = Math.PI * (1 - q); x = CX + s * Math.cos(ang) * R; y = CY + Math.sin(ang) * R; a = (s * (90 - q * 180)); a = s * (q * -180 + 90); } else { const v = (u - L) / (1 - L); x = CX + s * R - s * 0 * v; y = CY - 4 * 230 * v * (1 - v); air = Math.sin(Math.PI * v); a = s * (-90 - v * 180 + 0) ; if (true) a = s * -90 + s * 24 * Math.sin(TAU * v); x = CX + s * (R + 0) - s * 60 * air; }
  const SP = Math.sin(Math.min(1, u / L) * Math.PI), rad = (a * Math.PI) / 180, flip = u < L ? s : s * Math.cos(Math.PI * ((u - L) / (1 - L)));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b2bd6" /><stop offset="1" stopColor="#ff6fa8" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={960} cy={560} r={330} fill="#ffb02e" /><circle cx={960} cy={560} r={250} fill="#ffcf4a" />
{[[40, 300], [150, 420], [250, 260], [330, 380], [1500, 360], [1600, 250], [1700, 430], [1800, 300]].map(([q, h], i) => <g key={i}><rect x={q} y={800 - h} width={96} height={h + 300} fill="#4420a8" opacity={0.75} />{[0, 1, 2, 3].map((j) => [0, 1].map((k) => <rect key={j + '-' + k} x={q + 18 + k * 36} y={824 - h + j * 52} width={22} height={28} fill="#c8ff3d" opacity={pulse(t * 2 % 1, (i * 0.17 + j * 0.3 + k * 0.5) % 1, 0.2) > 0.4 ? 0.9 : 0.2} />))}</g>)}
<path d={`M0 ${CY}H${CX - R - 54}V1080H0ZM1920 ${CY}H${CX + R + 54}V1080H1920Z`} fill="#2b1470" /><path d={`M${CX - R - 54} ${CY}A${R + 54} ${R + 54} 0 0 0 ${CX + R + 54} ${CY}V1080H${CX - R - 54}Z`} fill="#3a1d94" /><path d={`M0 ${CY}H${CX - R - 54}M1920 ${CY}H${CX + R + 54}`} stroke="#c8ff3d" strokeWidth={16} /><path d={`M${CX - R - 50} ${CY}A${R + 50} ${R + 50} 0 0 0 ${CX + R + 50} ${CY}`} stroke="#fff" strokeWidth={22} fill="none" /><path d={`M${CX - R - 76} ${CY + 30}A${R + 76} ${R + 76} 0 0 0 ${CX + R + 76} ${CY + 30}`} stroke="#ff6fa8" strokeWidth={13} fill="none" strokeDasharray="70 44" />{[-1, 1].map((q) => <circle key={q} cx={CX + q * (R + 50)} cy={CY} r={19} fill="#ffb02e" />)}{[200, 420, 1500, 1720].map((q, i) => <path key={q} d={i % 2 ? `M${q} 520l60 90h-120Z` : `M${q - 60} 560a60 60 0 1 0 120 0a60 60 0 1 0 -120 0`} fill={['#ff6fa8', '#c8ff3d'][i % 2]} opacity={0.85} />)}
{Array.from({length: 9}, (_, i) => { const d = (i + 1) * 0.0035, uu = ((t - d) * 4 % 1 + 1) % 1; if (u >= L || u < 0.06) return null; const qq = -Math.cos((Math.min(L, uu) / L) * Math.PI) * 0.5 + 0.5, an = Math.PI * (1 - qq); return uu < L && <circle key={i} cx={CX + s * Math.cos(an) * (R + 26)} cy={CY + Math.sin(an) * (R + 26)} r={14 - i} fill="#fff" opacity={(1 - i / 9) * 0.6 * SP} />; })}
<g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip} 1)`}><g transform={`translate(0 ${40 - 0})`}><path d="M-120 -16Q-100 0 -80 0H80Q100 0 120 -16" stroke="#c8ff3d" strokeWidth={17} fill="none" strokeLinecap="round" />{[-58, 58].map((q) => <g key={q}><circle cx={q} cy={18} r={17} fill="#1c0d4d" /><circle cx={q} cy={18} r={7} fill="#ffb02e" /></g>)}</g>
<g transform={`translate(0 ${10 + SP * 26})`}><path d={`M-50 24L${-66 - SP * 14} ${-26}L-20 ${-66}M50 24L${62 + SP * 12} ${-22}L20 ${-66}`} stroke="#1c0d4d" strokeWidth={27} fill="none" strokeLinejoin="round" strokeLinecap="round" transform={`translate(0 ${-SP * 20})`} /><g transform={`translate(0 ${-SP * 16}) rotate(${8 * SP})`}><path d="M-52 -150H52L40 -52H-40Z" fill="#fff" /><path d="M-52 -150H52L48 -120H-48Z" fill="#ff6fa8" /><circle cx={0} cy={-88} r={15} fill="#5b2bd6" /><path d={`M-50 -134L${-110} ${-104 - 60 * air - 20 * wave(t, 8)}L${-150} ${-130 - 76 * air}`} stroke="#d9d4f5" strokeWidth={23} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M50 -134L${104} ${-110 + 90 * air}L${140 - 50 * air} ${-150 + 180 * air}`} stroke="#d9d4f5" strokeWidth={23} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M-74 -174Q-82 -276 0 -280Q82 -276 74 -174Q70 -154 0 -154T-74 -174Z" fill="#fff" /><path d="M-82 -214Q-86 -298 0 -300Q86 -298 82 -214Z" fill="#ffb02e" /><path d="M-24 -299L-20 -214H20L24 -299Z" fill="#ff7a3d" /><rect x={-46} y={-212} width={108} height={42} rx={20} fill="#1c0d4d" /><circle cx={-8} cy={-191} r={11} fill="#c8ff3d" /><circle cx={34} cy={-191} r={11} fill="#c8ff3d" /></g></g></g>
    </svg></AbsoluteFill>
  );
};
