import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan dialiser: darah mengalir ke kanan dalam gentian berongga, dialisat biru mengalir ke kiri di luar, toksin kuning merentas membran. */
const r = mulberry32(17);
const F = Array.from({length: 7}, (_, i) => 410 + i * 62);
const RBC = F.flatMap((y, k) => Array.from({length: 15}, (_, i) => ({y, u: i / 15 + r() * 0.03, a: r() * 360, d: (r() - 0.5) * 9, f: 0.5 + r() * 0.5, k})));
const TOX = Array.from({length: 90}, () => ({f: Math.floor(r() * 7), s: r() > 0.5 ? 1 : -1, x: 480 + r() * 900, p: r(), z: 5 + r() * 4}));
const BUB = Array.from({length: 40}, () => ({y: 388 + r() * 420, u: r(), s: 2 + r() * 5}));
const X0 = 430, X1 = 1490;

export const D226DialyzerFibers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#eaf4f8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7fcfd" /><stop offset="1" stopColor="#c9e2ec" /></linearGradient>
          <linearGradient id="cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a7e" /><stop offset="0.35" stopColor="#e23f4c" /><stop offset="1" stopColor="#8f1730" /></linearGradient>
          <linearGradient id="cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc2f5" /><stop offset="0.35" stopColor="#3f86d6" /><stop offset="1" stopColor="#1c4a94" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.85" /><stop offset="0.2" stopColor="#d5ecf7" stopOpacity="0.45" /><stop offset="0.8" stopColor="#a9d2e6" stopOpacity="0.35" /><stop offset="1" stopColor="#6fa8c6" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9cf" /><stop offset="0.3" stopColor="#f08478" /><stop offset="1" stopColor="#c43e4e" /></linearGradient>
          <linearGradient id="di" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9d36a" stopOpacity="0.55" /><stop offset="0.5" stopColor="#7cc6df" stopOpacity="0.5" /><stop offset="1" stopColor="#4aa9e6" stopOpacity="0.55" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#3f7793" stopOpacity="0.4" /><stop offset="1" stopColor="#3f7793" stopOpacity="0" /></radialGradient>
          <clipPath id="c"><rect x={X0} y={376} width={X1 - X0} height={448} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={900} width={W} height={180} fill="#b5d5e2" /><ellipse cx={960} cy={924} rx={740} ry={34} fill="url(#fl)" />
        {/* tiub darah & dialisat */}
        <path d="M-40 600H240" stroke="#a51f36" strokeWidth={56} /><path d="M-40 600H240" stroke="#e23f4c" strokeWidth={40} /><path d="M-40 600H240" stroke="#ffb3a7" strokeWidth={7} strokeDasharray="30 50" strokeDashoffset={-t * 80 * 12} opacity={0.8} />
        <path d="M1680 600H1960" stroke="#a51f36" strokeWidth={56} /><path d="M1680 600H1960" stroke="#ee4a52" strokeWidth={40} /><path d="M1680 600H1960" stroke="#ffd0c6" strokeWidth={7} strokeDasharray="30 50" strokeDashoffset={-t * 80 * 12} opacity={0.8} />
        {[[1380, '#3f9fe0', 1], [540, '#c9c25a', -1]].map(([x, c, d], i) => <g key={i}><path d={`M${x} 380V240Q${x} 190 ${+x + (i ? -60 : 60)} 190H${i ? -40 : 1960}`} stroke="#5b8ca5" strokeWidth={48} fill="none" /><path d={`M${x} 380V240Q${x} 190 ${+x + (i ? -60 : 60)} 190H${i ? -40 : 1960}`} stroke={c as string} strokeWidth={34} fill="none" /><path d={`M${x} 380V240Q${x} 190 ${+x + (i ? -60 : 60)} 190H${i ? -40 : 1960}`} stroke="#fff" strokeWidth={6} fill="none" strokeDasharray="24 46" strokeDashoffset={+d * t * 70 * 12} opacity={0.75} /></g>)}
        {/* badan */}
        <rect x={400} y={352} width={1120} height={496} rx={26} fill="#fff" opacity={0.6} /><rect x={X0 - 10} y={368} width={X1 - X0 + 20} height={464} fill="url(#di)" />
        <g clipPath="url(#c)">
          {BUB.map((b, i) => <circle key={i} cx={X1 - ((b.u + t * 2) % 1) * (X1 - X0)} cy={b.y + wave(t, 2, b.u) * 6} r={b.s} fill="#fff" opacity={0.65} />)}
          {F.map((y, i) => (
            <g key={i}>
              <rect x={X0} y={y - 23} width={X1 - X0} height={50} fill="#1f5f86" opacity={0.18} transform="translate(0 8)" /><rect x={X0} y={y - 23} width={X1 - X0} height={46} fill="url(#fb)" /><rect x={X0} y={y - 16} width={X1 - X0} height={32} fill="#a51f36" opacity={0.75} />
              <path d={`M${X0} ${y - 21}H${X1}M${X0} ${y + 21}H${X1}`} stroke="#fff3ea" strokeWidth={5} strokeDasharray="13 5" />
            </g>
          ))}
          {RBC.map((c, i) => <g key={i} transform={`translate(${X0 - 20 + ((c.u + t) % 1) * (X1 - X0 + 40)} ${c.y + c.d}) rotate(${c.a + wave(t, 2, c.u) * 40}) scale(1 ${c.f})`}><circle r={14} fill="#7f1026" /><circle r={13} cy={-1} fill="#ee4a52" /><circle r={6} fill="#a51f36" /></g>)}
          {TOX.map((q, i) => {const u = (t * 2 + q.p) % 1, y = F[q.f] + q.s * (4 + 27 * Math.min(1, u * 1.8)), x = q.x + (u < 0.5 ? u * 90 : 45 - (u - 0.5) * 420); return <path key={i} d="M0 -1L0.87 0.5H-0.87Z" transform={`translate(${x} ${y}) rotate(${u * 360}) scale(${q.z * 1.4 * Math.min(1, u * 6, (1 - u) * 4)})`} fill="#ffd43b" stroke="#a87900" strokeWidth={0.18} />;})}
        </g>
        <rect x={400} y={352} width={1120} height={496} rx={26} fill="url(#sh)" opacity={0.55} /><rect x={400} y={352} width={1120} height={496} rx={26} fill="none" stroke="#6fa8c6" strokeWidth={6} />
        <path d="M440 372H1480" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.9} />
        {/* penutup */}
        {[0, 1].map((k) => <g key={k} transform={k ? 'translate(1920 0) scale(-1 1)' : ''}>
          <path d="M228 560H262C300 560 330 470 352 392H424V808H352C330 730 300 640 262 640H228Z" fill={`url(#${k ? 'cab' : 'cap'})`} /><rect x={394} y={336} width={62} height={528} rx={15} fill={`url(#${k ? 'cab' : 'cap'})`} />
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M400 ${362 + i * 40}H450`} stroke="#000" strokeWidth={4} opacity={0.16} />)}<path d="M404 350V600" stroke="#fff" strokeWidth={8} opacity={0.45} strokeLinecap="round" />
        </g>)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
