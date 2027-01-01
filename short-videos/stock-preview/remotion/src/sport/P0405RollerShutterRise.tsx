import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, lerp, clamp, hold, mix, arr, Shuttle, camera, d3, quad, linesD, floorD, netD, Grain, Svg, LG, RG} from './bm';

const cam = camera([-13, 0, 1.8], [0, 0, 1.75], 46);
export const P0405RollerShutterRise: React.FC = () => {
  const t = mod(useT() + 0.47), o = hold(t, 0.06, 0.36, 0.62, 0.92), y1 = lerp(900, 190, o), sl = 46, off = (900 - y1) % sl, n = netD(cam, undefined, 40, 7);
  const L = 430, R = 1490;
  return (
    <AbsoluteFill><Svg bg="#15191d">
      <defs><LG id="w" s={[[0, '#22282d'], [1, '#3a4248']]} /><LG id="in" s={[[0, '#eafff0'], [0.5, '#bff0cf'], [1, '#7fd3a0']]} /><LG id="sl" s={[[0, '#5f6b73'], [0.18, '#aab6bd'], [0.5, '#7b8890'], [1, '#434d54']]} /><LG id="sp" s={[[0, '#d9ffe2', 0.85], [1, '#a9f5c4', 0]]} /><RG id="h" s={[[0, '#dcffe6', 0.5], [1, '#8ff0b5', 0]]} /><clipPath id="d"><rect x={L} y={190} width={R - L} height={710} /></clipPath><clipPath id="ds"><rect x={L} y={190} width={R - L} height={Math.max(0, y1 - 190)} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#w)" />
      {arr(13, (r) => arr(13, (i) => <rect key={`${r}-${i}`} x={i * 160 - (r % 2) * 80} y={r * 70} width={154} height={64} fill={mix('#2d353b', '#414b52', ((i * 7 + r * 13) % 9) / 9)} />))}
      <path d={`M0 900H${W}V${H}H0Z`} fill="#20262a" />
      <g clipPath="url(#d)"><rect x={L} y={190} width={R - L} height={710} fill="url(#in)" />
        {arr(5, (i) => <path key={i} d={`M${700 + i * 130} 190L${560 + i * 200} 900H${640 + i * 200}L${720 + i * 130} 190Z`} fill="#fff" opacity={0.28 + 0.1 * wave(t, 1, i / 5)} />)}
        <path d={d3(cam, quad([-12.5, -5, 9, 5]))} fill="#57c184" /><path d={floorD(cam, 0.5)} fill="#1f9a62" /><path d={linesD(cam, 1.3)} fill="#fff" />
        <path d={n.mesh} stroke="#1d5a40" strokeWidth={1.3} opacity={0.6} fill="none" /><path d={n.post} stroke="#e2a72e" strokeWidth={n.pw * 1.4} /><path d={n.tape} fill="#fff" />
      </g>
      <g clipPath="url(#ds)">{arr(18, (i) => <g key={i}><rect x={L} y={y1 - (i + 1) * sl} width={R - L} height={sl} fill="url(#sl)" /><rect x={L} y={y1 - (i + 1) * sl + sl - 5} width={R - L} height={5} fill="#2b3237" /></g>)}</g>
      <rect x={L - 8} y={y1 - 16} width={R - L + 16} height={22} rx={5} fill="#e3a52f" /><rect x={W / 2 - 46} y={y1 - 6} width={92} height={18} rx={6} fill="#22282c" />
      <rect x={L - 50} y={150} width={50} height={750} fill="#566068" /><rect x={R} y={150} width={50} height={750} fill="#3b444a" /><rect x={L - 70} y={96} width={R - L + 140} height={98} rx={10} fill="#6a767e" /><rect x={L - 70} y={96} width={R - L + 140} height={18} rx={9} fill="#93a0a8" />
      {arr(8, (i) => <circle key={i} cx={L - 25 + (i % 2) * (R - L + 50)} cy={240 + Math.floor(i / 2) * 190} r={8} fill="#2b3237" />)}
      <path d={`M${L} 900H${R}L${R + 330} ${H}H${L - 330}Z`} fill="url(#sp)" opacity={clamp(o * 1.3)} /><ellipse cx={W / 2} cy={900} rx={1000} ry={560} fill="url(#h)" opacity={o} />
      <g transform="translate(1660 420)"><rect x={-44} y={-70} width={88} height={140} rx={12} fill="#2b3237" /><circle cy={-28} r={19} fill={mix('#2f6f4b', '#7dffae', hold(t, 0.02, 0.05, 0.5, 0.54))} /><circle cy={26} r={19} fill={mix('#6b3327', '#ff7b5c', hold(t, 0.54, 0.58, 0.95, 0.99))} /></g>
      <Shuttle x={690} y={975} s={2.3} rot={150} tilt={0.35} spin={0.3} /><ellipse cx={650} cy={1034} rx={170} ry={14} fill="#000" opacity={0.28} />
    </Svg><Grain a={0.06} /></AbsoluteFill>
  );
};
