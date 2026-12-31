import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Render pastel: botol pam ditekan, gel keluar dari muncung dan membentuk kubah gel di dulang. */
const r = mulberry32(311);
const BB = Array.from({length: 26}, () => ({x: (r() - 0.5) * 220, p: r(), s: 4 + r() * 12}));
const E = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

export const D311GelPump: React.FC = () => {
  const t = useT(), f = (t * 2) % 1, press = E(f / 0.22) * (1 - E((f - 0.42) / 0.3)), dy = press * 62;
  const out = E((f - 0.1) / 0.2) * (1 - E((f - 0.42) / 0.05)), fall = Math.max(0, Math.min(1, (f - 0.42) / 0.22)), blob = f < 0.62 ? 0 : 1 - E((f - 0.62) / 0.38), X = 700, G = 905;
  const wob = 9 * Math.sin((f - 0.62) * 34) * blob;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6d8" /><stop offset="1" stopColor="#ffc9b4" /></linearGradient>
        <radialGradient id="spot" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff8f2" stopOpacity="0.95" /><stop offset="1" stopColor="#fff8f2" stopOpacity="0" /></radialGradient>
        <linearGradient id="bt"><stop offset="0" stopColor="#b9a5ee" stopOpacity="0.95" /><stop offset="0.16" stopColor="#e9e0ff" stopOpacity="0.8" /><stop offset="0.5" stopColor="#cbb9f7" stopOpacity="0.65" /><stop offset="0.86" stopColor="#a78fe6" stopOpacity="0.85" /><stop offset="1" stopColor="#8a70d3" /></linearGradient>
        <linearGradient id="wh"><stop offset="0" stopColor="#e4d8e8" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.75" stopColor="#f3e9f2" /><stop offset="1" stopColor="#c4b1cd" /></linearGradient>
        <linearGradient id="pod"><stop offset="0" stopColor="#ffb79c" /><stop offset="0.35" stopColor="#ffdccb" /><stop offset="1" stopColor="#ec9478" /></linearGradient>
        <radialGradient id="gel" cx="0.35" cy="0.25" r="0.9"><stop offset="0" stopColor="#f8ffff" /><stop offset="0.45" stopColor="#bdeff0" /><stop offset="1" stopColor="#63bfcb" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#b25a49" stopOpacity="0.45" /><stop offset="1" stopColor="#b25a49" stopOpacity="0" /></radialGradient>
        <radialGradient id="orb" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#d9ccfb" /><stop offset="1" stopColor="#a78fe6" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#w)" /><rect y={830} width={W} height={250} fill="#ffbfa6" /><rect y={830} width={W} height={60} fill="#ffd6c4" opacity={0.6} />
      <path d="M1040 830V430A230 230 0 0 1 1500 430V830Z" fill="#ffd3c0" /><path d="M1072 830V430A198 198 0 0 1 1468 430V830Z" fill="#ffb79c" opacity={0.55} />
      <rect width={W} height={H} fill="url(#spot)" />
      <g transform={`translate(1290 ${650 + 12 * wave(t, 1)})`}><ellipse cy={190 - 12 * wave(t, 1)} rx={120} ry={18} fill="url(#sh)" /><circle r={96} fill="url(#orb)" /></g>
      <g transform={`translate(1545 ${560 + 14 * wave(t, 1, 0.4)})`}><circle r={44} fill="url(#gel)" /></g>
      {/* podium */}
      <ellipse cx={X + 30} cy={1010} rx={560} ry={56} fill="url(#sh)" />
      <path d={`M${X - 440} ${G}V975A440 62 0 0 0 ${X + 440} 975V${G}Z`} fill="url(#pod)" /><ellipse cx={X} cy={G} rx={440} ry={62} fill="#ffe7dc" />
      <ellipse cx={X + 20} cy={G + 4} rx={210} ry={30} fill="url(#sh)" />
      {/* dulang gel */}
      <g transform={`translate(${X + 292} ${G - 4})`}><ellipse cy={10} rx={104} ry={20} fill="url(#sh)" /><path d="M-92 -18Q-84 12 0 14Q84 12 92 -18Z" fill="url(#wh)" /><ellipse cy={-18} rx={92} ry={16} fill="#fff" /><ellipse cy={-17} rx={78} ry={11} fill="#d9f4f4" /><path d={`M${-70 - wob} -16Q${-66 - wob} ${-44 - 34 * blob + wob} 0 ${-50 - 40 * blob + wob}Q${66 + wob} ${-44 - 34 * blob + wob} ${70 + wob} -16Q0 0 ${-70 - wob} -16Z`} fill="url(#gel)" opacity={0.95} /><path d={`M-40 -30Q-34 ${-44 - 24 * blob} -6 ${-44 - 30 * blob}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" /></g>
      {/* badan botol */}
      <path d={`M${X - 150} ${G - 60}V470Q${X - 150} 400 ${X - 78} 384V352H${X + 78}V384Q${X + 150} 400 ${X + 150} 470V${G - 60}Q${X + 150} ${G + 8} ${X + 86} ${G + 8}H${X - 86}Q${X - 150} ${G + 8} ${X - 150} ${G - 60}Z`} fill="url(#bt)" />
      <path d={`M${X - 132} ${520}Q${X} ${520 + 10 * wave(t, 2)} ${X + 132} 520V${G - 62}Q${X + 132} ${G - 8} ${X + 82} ${G - 8}H${X - 82}Q${X - 132} ${G - 8} ${X - 132} ${G - 62}Z`} fill="#9be0e6" opacity={0.62} /><ellipse cx={X} cy={521} rx={132} ry={15} fill="#e4fbfb" opacity={0.75} />
      <rect x={X - 7} y={380} width={14} height={470} rx={7} fill="#fff" opacity={0.6} />
      {BB.map((b, i) => { const q = (t + b.p) % 1; return <circle key={i} cx={X + b.x + 5 * wave(t, 3, b.p)} cy={870 - q * 340} r={b.s * Math.min(1, q * 8) * Math.min(1, (1 - q) * 10)} fill="#fff" fillOpacity={0.55} stroke="#fff" strokeWidth={2} />; })}
      <g><rect x={X - 104} y={610} width={208} height={190} rx={34} fill="#fff" opacity={0.92} /><path d={`M${X} 760C${X - 78} 706 ${X - 54} 642 ${X} 676C${X + 54} 642 ${X + 78} 706 ${X} 760Z`} fill="#ff9a86" /><path d={`M${X} 684v44M${X - 22} 706h44`} stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>
      <path d={`M${X - 118} 480V840`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.7} /><path d={`M${X + 128} 500V700`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      {/* pam */}
      <g transform={`translate(0 ${dy})`}><rect x={X - 20} y={200} width={40} height={130} fill="url(#wh)" /><path d={`M${X - 74} 208V174Q${X - 74} 136 ${X - 34} 136H${X + 190}Q${X + 304} 140 ${X + 308} 214H${X + 268}Q${X + 262} 182 ${X + 190} 184H${X + 74}V208Q${X + 74} 220 ${X + 60} 220H${X - 60}Q${X - 74} 220 ${X - 74} 208Z`} fill="url(#wh)" /><path d={`M${X - 48} 158H${X + 190}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" /><path d={`M${X + 268} 214h40v8h-40Z`} fill="#b7a2c3" />
        {out > 0 && <path d={`M${X + 274} 220Q${X + 266} ${240 + 60 * out} ${X + 288} ${250 + 76 * out}Q${X + 310} ${240 + 60 * out} ${X + 302} 220Z`} fill="url(#gel)" />}</g>
      {f > 0.4 && fall < 1 && <g transform={`translate(${X + 288} ${330 + dy * 0.6 + fall * fall * (G - 390)})`}><path d="M0 -52C22 -14 34 4 34 22A34 34 0 0 1 -34 22C-34 4 -22 -14 0 -52Z" fill="url(#gel)" /><ellipse cx={-12} cy={18} rx={7} ry={12} fill="#fff" opacity={0.85} /></g>}
      <path d={`M${X - 88} 384V322Q${X - 88} 306 ${X - 70} 306H${X + 70}Q${X + 88} 306 ${X + 88} 322V384Z`} fill="url(#wh)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${X - 75 + i * 15} 318V376`} stroke="#c9b7d1" strokeWidth={3.5} />)}
    </svg>
  );
};
