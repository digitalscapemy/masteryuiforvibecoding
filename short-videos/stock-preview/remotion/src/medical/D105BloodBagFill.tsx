import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Beg transfusi pada tiang keluli: permukaan darah mengocak, titisan jatuh dalam ruang titis, latar hijau pudar. */
const BAG = 'M-175 -250C-175 -285 -150 -300 -115 -300H115C150 -300 175 -285 175 -250C188 -90 190 90 168 215C160 262 120 285 70 292L36 330H-36L-70 292C-120 285 -160 262 -168 215C-190 90 -188 -90 -175 -250Z';
export const D105BloodBagFill: React.FC = () => {
  const t = useT(), sw = wave(t, 1) * 1.7, D = 12;
  const surf = (a: number, ph: number, y: number) => { let p = ''; for (let x = -200; x <= 200; x += 10) p += `${x > -200 ? 'L' : 'M'}${x} ${y + Math.sin(x / 62 + 6.283 * (2 * t + ph)) * a + (x / 200) * wave(t, 1, 0.25) * 11}`; return p + 'V360H-200Z'; };
  const u = (t * D) % 1, fall = u < 0.55 ? 0 : (u - 0.55) / 0.45, drop = u < 0.55 ? u / 0.55 : 1;
  return (
    <AbsoluteFill style={{background: '#cfdccf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6eee2" /><stop offset="0.55" stopColor="#c6d6c8" /><stop offset="1" stopColor="#98b3a5" /></linearGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d0716" /><stop offset="0.22" stopColor="#b3132a" /><stop offset="0.5" stopColor="#d22238" /><stop offset="0.82" stopColor="#9a0d22" /><stop offset="1" stopColor="#58040f" /></linearGradient>
          <linearGradient id="pl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.2" stopColor="#f4fbf7" stopOpacity="0.4" /><stop offset="0.8" stopColor="#e7f3ee" stopOpacity="0.36" /><stop offset="1" stopColor="#fff" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5f7078" /><stop offset="0.35" stopColor="#f7fbfc" /><stop offset="0.6" stopColor="#a9b8bd" /><stop offset="1" stopColor="#5b6b72" /></linearGradient>
          <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdfff6" stopOpacity="0.7" /><stop offset="1" stopColor="#fdfff6" stopOpacity="0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4b6a5e" stopOpacity="0.45" /><stop offset="1" stopColor="#4b6a5e" stopOpacity="0" /></radialGradient>
          <clipPath id="b"><path d={BAG} transform="scale(0.93 0.94)" /></clipPath><clipPath id="ch"><rect x={-29} y={-78} width={58} height={156} rx={22} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="skewX(-18)"><rect x={960} y={0} width={210} height={860} fill="url(#win)" /><rect x={1210} y={0} width={210} height={860} fill="url(#win)" /><rect x={1460} y={0} width={210} height={860} fill="url(#win)" /></g>
        <rect y={905} width={W} height={175} fill="#8ba798" /><rect y={905} width={W} height={7} fill="#e2ede2" opacity={0.7} />
        {/* bayang beg pada dinding */}
        <g transform={`translate(770 470) rotate(${sw}) scale(1.04)`} opacity={0.16}><path d={BAG} fill="#2f4d43" /></g>
        {/* tiang */}
        <ellipse cx={600} cy={985} rx={330} ry={34} fill="url(#sh)" />
        <rect x={262} y={96} width={26} height={880} fill="url(#st)" /><path d="M275 108H640" stroke="#61717a" strokeWidth={24} strokeLinecap="round" /><path d="M275 103H640" stroke="#eef5f6" strokeWidth={7} strokeLinecap="round" />
        <path d="M640 108C690 108 690 170 652 172" stroke="#61717a" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M640 104C684 106 684 164 652 167" stroke="#f3f8f8" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M120 985C200 950 350 950 430 985" stroke="#6b7b82" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M120 980C200 945 350 945 430 980" stroke="#e9f0f1" strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={122} cy={1000} r={18} fill="#33443f" /><circle cx={428} cy={1000} r={18} fill="#33443f" />
        <g transform={`translate(652 160) rotate(${sw})`}>
          <g transform="translate(0 322)">
            <path d={BAG} fill="url(#pl)" stroke="#ffffff" strokeWidth={5} />
            <rect x={-26} y={-306} width={52} height={22} rx={11} fill="#a6bcb1" stroke="#f9fffb" strokeWidth={5} />
            <g clipPath="url(#b)"><path d={surf(9, 0.4, -176)} fill="#8d0c20" /><path d={surf(11, 0, -166)} fill="url(#bl)" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => { const k = (i / 7 + t) % 1; return <circle key={i} cx={-110 + ((i * 83) % 220)} cy={270 - 430 * k} r={4 + (i % 3) * 2.5} fill="#ff7b80" opacity={0.55 * Math.sin(Math.PI * k)} />; })}
              <path d="M-140 -150C-156 0 -150 130 -132 220" stroke="#ff8d92" strokeWidth={16} fill="none" opacity={0.5} strokeLinecap="round" /></g>
            {/* label kosong dengan simbol titis */}
            <rect x={-92} y={-92} width={184} height={210} rx={12} fill="#fbfdf8" /><rect x={-92} y={-92} width={184} height={46} rx={12} fill="#3d8f7b" /><rect x={-92} y={-60} width={184} height={14} fill="#3d8f7b" />
            <path d="M0 -28C22 4 34 20 34 38A34 34 0 0 1 -34 38C-34 20 -22 4 0 -28Z" fill="#cf2037" /><path d="M-18 38A18 18 0 0 0 -4 55" stroke="#ffb0ae" strokeWidth={6} fill="none" strokeLinecap="round" />
            {[90, 76, 58, 96].map((w, i) => <rect key={i} x={-70 + (i % 2) * 0} y={84 + i * 0} width={0} height={0} />)}<rect x={-66} y={86} width={132} height={7} rx={3.5} fill="#c4d3c9" /><rect x={-66} y={100} width={84} height={7} rx={3.5} fill="#d9e3db" />
            <path d="M150 -240C164 -90 164 60 148 190" stroke="#fff" strokeWidth={11} fill="none" opacity={0.75} strokeLinecap="round" /><path d="M-150 -272H-60" stroke="#fff" strokeWidth={8} opacity={0.8} strokeLinecap="round" />
            {/* saluran dan ruang titis */}
            <rect x={-15} y={322} width={30} height={40} fill="#d7e6df" stroke="#fff" strokeWidth={4} />
            <g transform="translate(0 440)">
              <rect x={-31} y={-80} width={62} height={160} rx={24} fill="#ffffff" fillOpacity={0.42} stroke="#fff" strokeWidth={5} />
              <g clipPath="url(#ch)"><path d={`M-40 ${22 + 0}Q0 ${22 + 9 * Math.exp(-(((u - 0.02) / 0.09) ** 2))} 40 22V90H-40Z`} fill="#b5152c" /><ellipse cx={0} cy={23} rx={30 * (0.4 + u * 0.6)} ry={4} fill="none" stroke="#ff9aa0" strokeWidth={2.5} opacity={1 - u} />
                <path transform={`translate(0 ${-66 + 88 * fall * fall}) scale(${drop})`} d="M0 -14C7 -4 10 2 10 7A10 10 0 0 1 -10 7C-10 2 -7 -4 0 -14Z" fill="#c4172f" /></g>
              <rect x={-20} y={-62} width={8} height={120} rx={4} fill="#fff" opacity={0.75} />
            </g>
          </g>
        </g>
        {/* tiub ke luar bingkai: bermula dari hujung ruang titis yang berayun */}
        {(() => { const a = (sw * Math.PI) / 180, x = 652 - Math.sin(a) * 846, y = 160 + Math.cos(a) * 846; const d = `M${x} ${y - 6}C${x} 1080 840 1010 980 955C1100 905 1180 960 1260 1100`; return <g fill="none" strokeLinecap="round"><path d={d} stroke="#fff" strokeOpacity={0.8} strokeWidth={22} /><path d={d} stroke="#b5152c" strokeWidth={13} /><path d={d} stroke="#ff8f95" strokeWidth={4} strokeDasharray="26 54" strokeDashoffset={-80 * 9 * t} opacity={0.85} /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
