import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, seq, Sv} from './P0601StartCorral';

const K = '#141428';
/** Kasut roket meluncur di angkasa komik. */
export const P0692RocketShoe: React.FC = () => {
  const t = useT(), sh = 4 * Math.sin(TAU * 20 * t), bob = 16 * wave(t, 2);
  const flame = (L: number, w: number, k: number, ph: number) => { const n = 7; return 'M' + seq(n * 2 + 1, (i) => { const u = i / (n * 2), a = Math.sin(u * Math.PI), z = i % 2 ? 1 : 0.68; return `${(-L * a * z * (1 + 0.1 * Math.sin(TAU * (k * t + i * 0.37 + ph)))).toFixed(1)} ${(-w + 2 * w * u + (i % 2 ? 7 * Math.sin(TAU * (k * t + i * 0.2)) : 0)).toFixed(1)}`; }).join('L') + 'Z'; };
  const star = (x: number, y: number, s: number) => `M${x} ${y - s}L${x + s * 0.26} ${y - s * 0.26}L${x + s} ${y}L${x + s * 0.26} ${y + s * 0.26}L${x} ${y + s}L${x - s * 0.26} ${y + s * 0.26}L${x - s} ${y}L${x - s * 0.26} ${y - s * 0.26}Z`;
  return (
    <Sv bg="#2a3fd0">
      <defs><pattern id="d" width={28} height={28} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={14} cy={14} r={7.5} fill="#1d2b9e" /></pattern><pattern id="e" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5} fill="#b3182a" /></pattern><pattern id="f" width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={10} cy={10} r={5.5} fill="#e59a12" /></pattern></defs>
      <rect width={W} height={H} fill="url(#d)" /><path d="M0 0H900L0 760Z" fill="#3b57f0" opacity={0.6} />
      {/* planet */}
      <g transform={`translate(330 800) rotate(-18)`}><circle r={190} fill="#ffd21f" stroke={K} strokeWidth={11} /><path d="M-188 24A190 190 0 0 0 188 24A190 190 0 0 1 -60 180A190 190 0 0 1 -188 24Z" fill="url(#f)" /><ellipse rx={310} ry={64} fill="none" stroke={K} strokeWidth={46} /><ellipse rx={310} ry={64} fill="none" stroke="#ff6fae" strokeWidth={26} /><path d="M-190 0A190 190 0 0 1 190 0Z" fill="#ffd21f" /><path d="M-190 0A190 190 0 0 1 190 0" fill="none" stroke={K} strokeWidth={11} /><circle cx={-70} cy={-90} r={30} fill="#f0b414" stroke={K} strokeWidth={6} /><circle cx={60} cy={-116} r={18} fill="#f0b414" stroke={K} strokeWidth={6} /></g>
      {seq(26, (i) => { const u = fr(t * (2 + (i % 3)) + i * 0.381), d = -400 + fr(i * 0.618) * 2700, x = d + (1 - u) * 900 - 450, y = -120 + u * 1320, s = 12 + (i % 4) * 8; return i % 3 ? <path key={i} d={star(x, y, s)} fill="#fff" stroke={K} strokeWidth={4} strokeLinejoin="round" /> : <path key={i} d={`M${x} ${y}l${120 + (i % 4) * 40} ${-(176 + (i % 4) * 58)}`} stroke="#9fd0ff" strokeWidth={10} strokeLinecap="round" />; })}
      <g transform={`translate(${1130 + sh * 0.5} ${470 + bob + sh}) rotate(-34) scale(1.16)`} stroke={K} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round">
        {/* asap */}
        {seq(9, (i) => { const u = fr(t * 4 + i / 9), R = 34 + 90 * u; return <circle key={i} cx={-430 - 520 * u} cy={30 + 70 * Math.sin(i * 2.4) * u} r={R} fill="#fff" opacity={1 - u ** 3} strokeWidth={9} />; })}
        <g transform="translate(-292 -66)"><path d={flame(330, 78, 9, 0)} fill="#ff3b3b" /><path d={flame(220, 54, 11, 0.3)} fill="#ff9a1f" strokeWidth={8} /><path d={flame(120, 30, 13, 0.6)} fill="#fff27a" strokeWidth={6} /></g><g transform="translate(-270 76)"><path d={flame(220, 42, 12, 0.5)} fill="#ff9a1f" /><path d={flame(120, 22, 10, 0.2)} fill="#fff27a" strokeWidth={6} /></g>
        {/* enjin */}
        <path d="M-214 -140L-296 -150Q-316 -66 -296 20L-214 10Z" fill="#c7cede" /><path d="M-250 -146V14" strokeWidth={7} /><path d="M-206 40L-276 34Q-288 76 -276 118L-206 112Z" fill="#c7cede" />
        {/* sirip */}
        <path d="M-210 -130C-240 -230 -220 -270 -150 -290C-150 -230 -130 -190 -100 -150Z" fill="#ffd21f" /><path d="M-180 -170L-168 -236" strokeWidth={7} />
        <path d="M-218 66C-246 74 -246 116 -220 124C-110 148 120 150 236 126C284 116 286 82 254 68Z" fill="#fff" /><path d="M-234 104C-110 130 120 132 272 100" strokeWidth={8} stroke="#35b5ee" />
        <path d="M-218 70C-240 0 -236 -86 -208 -146C-192 -166 -168 -156 -156 -136C-126 -104 -76 -110 -48 -146C-34 -164 -12 -160 2 -142C50 -66 124 -24 208 -2C262 12 284 44 268 76C130 96 -100 94 -218 70Z" fill="#ff3b3b" /><path d="M-218 70C-234 20 -236 -36 -226 -90C-100 30 60 60 268 76C130 96 -100 94 -218 70Z" fill="url(#e)" stroke="none" />
        <path d="M140 -20C116 8 112 48 120 88C180 86 232 82 268 76C284 44 262 12 208 -2C184 -8 162 -14 140 -20Z" fill="#ffd21f" /><circle cx={-70} cy={-4} r={42} fill="#35b5ee" /><path d="M-92 -22A30 30 0 0 1 -66 -34" stroke="#fff" strokeWidth={9} fill="none" />
        {seq(4, (i) => <path key={i} d={`M${6 + i * 32} ${-112 + i * 26}l-34 36`} stroke="#fff" strokeWidth={17} />)}{seq(4, (i) => <path key={`k${i}`} d={`M${6 + i * 32} ${-112 + i * 26}l-34 36`} strokeWidth={4} opacity={0} />)}
        <path d="M0 -140C14 -176 60 -170 54 -140C50 -122 24 -118 0 -140C-30 -176 -70 -160 -50 -136" fill="none" stroke="#fff" strokeWidth={10} />
        <path d="M-196 -60C-196 -84 -192 -104 -186 -120" stroke="#ffb0b0" strokeWidth={12} fill="none" />
      </g>
      {/* gelung laju */}
      {seq(3, (i) => <path key={i} d={`M${1560 + i * 60} ${640 + i * 76}l-110 162`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.5 + 0.4 * wave(t, 6, i * 0.3)} />)}
      <rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke={K} strokeWidth={24} /><rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke="#fff" strokeWidth={9} />
    </Sv>
  );
};
