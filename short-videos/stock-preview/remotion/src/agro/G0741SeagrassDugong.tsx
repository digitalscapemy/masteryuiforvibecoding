import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Sulaman: isian jahitan satin digaris benang, rumput berlapis beralun, duyung menjamah dan mengangguk. */
const r = mulberry32(41), GR = R(150, (i) => ({x: r() * 2000 - 40, h: 110 + r() * 190, p: r(), c: ['#2f7d5a', '#4fa36a', '#7cc07a', '#1f5f52', '#a3d08a'][Math.floor(r() * 5)], l: i % 3})), ST = R(260, () => [r() * W, 850 + r() * 220, r()]);
const BODY = 'M-330 -10C-300 -110 -150 -170 20 -160C170 -150 260 -110 320 -60C370 -40 400 10 396 60C392 110 350 130 310 116C270 104 250 90 220 100C80 150 -120 140 -230 60C-280 50 -320 30 -330 -10Z';
export const G0741SeagrassDugong: React.FC = () => {
  const t = useT();
  const nod = 3.5 * wave(t, 2), ta = 9 * wave(t, 2, 0.2);
  const Gr = (l: number) => GR.filter((g) => g.l === l).map((g, i) => { const a = 34 * Math.sin(TAU * (2 * t - g.x / 1400 + g.p * 0.1)), y = 900 + l * 66, h = g.h * (0.8 + l * 0.2); return <g key={i} fill="none" strokeLinecap="round"><path d={`M${g.x} ${y}C${g.x} ${y - h * 0.4} ${g.x + a * 0.5} ${y - h * 0.7} ${g.x + a} ${y - h}`} stroke={g.c} strokeWidth={17} /><path d={`M${g.x} ${y}C${g.x} ${y - h * 0.4} ${g.x + a * 0.5} ${y - h * 0.7} ${g.x + a} ${y - h}`} stroke="#e6f7d0" strokeWidth={15} strokeDasharray="2.5 7" strokeLinecap="butt" opacity={0.35} /></g>; });
  return (
    <Sv bg="#bfe0e6">
      <defs><pattern id="li" width={9} height={9} patternUnits="userSpaceOnUse"><rect width={9} height={9} fill="#c4e4e8" /><path d="M0 2H9M0 6.5H9" stroke="#a9d2da" strokeWidth={2} /><path d="M2 0V9M6.5 0V9" stroke="#d9f0f2" strokeWidth={1.6} /></pattern><pattern id="sa" width={15} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M0 3.5H15" stroke="#fff" strokeWidth={2} opacity={0.4} /><path d="M0 0H15" stroke="#3c4f66" strokeWidth={1.6} opacity={0.45} /></pattern><clipPath id="bo"><path d={BODY} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#li)" />
      {R(7, (k) => <path key={k} d={wl(-20, W + 20, 70, (x) => 90 + k * 62 + 17 * Math.sin(TAU * (x / 480 + (k % 2 ? 1 : -1) * t) + k))} stroke={['#4f9fc4', '#7fc0d6', '#2f7fa8'][k % 3]} strokeWidth={6} strokeDasharray="26 14" strokeLinecap="round" fill="none" opacity={0.7 - k * 0.07} />)}
      {Gr(0)}<path d={wl(-10, W + 10, 50, (x) => 872 + 13 * Math.sin(x / 190)) + 'V1090H-10Z'} fill="#ecd3a0" />
      {Gr(1)}
      {/* duyung */}
      <g transform={`translate(${930 + 26 * wave(t, 1)} ${640 + 10 * wave(t, 2, 0.1)}) rotate(${9 + nod * 0.4}) scale(1.08)`} strokeLinejoin="round">
        <g transform={`rotate(${ta} -300 -10)`}><path d="M-290 -50C-370 -50 -430 -40 -470 -20C-520 -80 -580 -110 -610 -104C-596 -60 -570 -20 -560 0C-580 40 -590 80 -580 110C-540 100 -500 60 -466 24C-420 30 -350 36 -290 30Z" fill="#7f95ab" stroke="#3c4f66" strokeWidth={8} /><path d="M-290 -50C-370 -50 -430 -40 -470 -20C-520 -80 -580 -110 -610 -104C-596 -60 -570 -20 -560 0C-580 40 -590 80 -580 110C-540 100 -500 60 -466 24C-420 30 -350 36 -290 30Z" fill="url(#sa)" /></g>
        <path d={BODY} fill="#93a9bd" stroke="#3c4f66" strokeWidth={9} /><g clipPath="url(#bo)"><path d="M-330 30C-100 130 150 100 400 60V200H-330Z" fill="#dfe6e6" /><path d={BODY} fill="url(#sa)" />{[-200, -130, -60, 10, 80].map((x) => <path key={x} d={`M${x} -150Q${x - 30} -50 ${x + 6} 40`} stroke="#6c8299" strokeWidth={5} strokeDasharray="15 10" fill="none" strokeLinecap="round" />)}</g>
        <g transform={`rotate(${14 * wave(t, 2, 0.3)} 150 60)`}><path d="M110 50C90 110 100 190 150 220C190 200 210 130 196 66Z" fill="#7f95ab" stroke="#3c4f66" strokeWidth={8} /><path d="M110 50C90 110 100 190 150 220C190 200 210 130 196 66Z" fill="url(#sa)" /></g>
        <g transform={`rotate(${nod} 260 0)`}><path d="M330 0C400 -10 430 50 420 104C414 142 360 150 330 124C306 104 300 30 330 0Z" fill="#b5c6d3" stroke="#3c4f66" strokeWidth={8} /><path d="M330 0C400 -10 430 50 420 104C414 142 360 150 330 124C306 104 300 30 330 0Z" fill="url(#sa)" /><circle cx={384} cy={36} r={6} fill="#3c4f66" /><circle cx={406} cy={50} r={6} fill="#3c4f66" />{R(8, (i) => <path key={i} d={`M${344 + (i % 4) * 20} ${86 + Math.floor(i / 4) * 22}v10`} stroke="#3c4f66" strokeWidth={4} strokeLinecap="round" />)}<circle cx={268} cy={-34} r={14} fill="#26344a" /><circle cx={264} cy={-39} r={5} fill="#fff" /><path d="M246 -58Q268 -70 290 -56" stroke="#3c4f66" strokeWidth={5} fill="none" strokeLinecap="round" /><ellipse cx={286} cy={10} rx={24} ry={15} fill="#f2a9a0" opacity={0.7} /><path d={`M360 134Q${390 + 10 * wave(t, 6)} 190 ${360 + 16 * wave(t, 6)} 220M390 130Q420 170 ${430 + 12 * wave(t, 6)} 206`} stroke="#4fa36a" strokeWidth={13} strokeLinecap="round" fill="none" /></g>
      </g>
      {/* debu pasir */}
      {R(16, (i) => { const u = fr(t * 2 + i / 16), a = -Math.PI * (0.15 + 0.7 * ((i * 7) % 16) / 15), q = 40 + 190 * u, x = 1350 + Math.cos(a) * q, y = 880 + Math.sin(a) * q * 0.7; return <g key={i} transform={`translate(${x} ${y})`} opacity={hp(u)} stroke={i % 2 ? '#f6e2b4' : '#d9b46c'} strokeWidth={6} strokeLinecap="round">{[0, 60, 120].map((b) => <path key={b} d="M-15 0H15" transform={`rotate(${b})`} />)}</g>; })}
      {[[330, 560, 1], [1560, 420, 0.8], [230, 420, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 60 * wave(t, 1, i * 0.3)} ${y}) scale(${Math.cos(TAU * (t + i * 0.3)) > 0 ? s : -s} ${s})`}><path d="M-40 0L-70 -22V22Z" fill="#e8703c" /><ellipse rx={50} ry={27} fill="#ffb03c" stroke="#b8642c" strokeWidth={6} /><ellipse rx={50} ry={27} fill="url(#sa)" /><path d="M-10 -24V24M12 -24V24" stroke="#fff" strokeWidth={6} strokeDasharray="5 4" /><circle cx={30} cy={-5} r={6} fill="#26344a" /></g>)}
      {ST.map((s, i) => <path key={i} d={`M${s[0]} ${s[1] + 24}l${10 + s[2] * 9} ${s[2] * 8 - 4}`} stroke={i % 3 ? '#cda865' : '#fff3d3'} strokeWidth={4} strokeLinecap="round" />)}{Gr(2)}
    </Sv>
  );
};
