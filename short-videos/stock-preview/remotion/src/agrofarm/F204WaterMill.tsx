import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran kayu: rumah kisar tepung berkuasa air; roda berputar 2/16 pusingan (simetri 16) kali 3. */
const INK = '#1d1a18', PAP = '#efe3c8', BLU = '#3f6f8c', OCH = '#c98f3c';
/** Garis cungkilan: satu baris arsir berombak dengan ketebalan berubah. */
const gouge = (x0: number, x1: number, y: number, amp: number, th: number, seed: number, ph = 0) => {
  const r = mulberry32(seed), n = Math.max(3, Math.round((x1 - x0) / 46)); let a = '', b = '';
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, yy = y + Math.sin(i * 0.8 + seed + ph) * amp, w = th * (0.35 + r() * 0.75) * Math.sin(Math.PI * Math.min(1, Math.max(0.04, i / n))) ** 0.4; a += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(yy - w).toFixed(1)}`; b = `L${x.toFixed(1)} ${(yy + w).toFixed(1)}` + b; }
  return a + b + 'Z';
};
const SKY = Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 60), y = 30 + i * 17, x0 = -40 + r() * 500, x1 = 1000 + r() * 960; return gouge(x0, x1, y, 5, 2.2 + i * 0.12, i + 3); }).join('');
const pine = (h: number, seed: number) => { const r = mulberry32(seed); let d = `M-6 0L-4 ${-h}L4 ${-h}L6 0Z`; for (let i = 0; i < 11; i++) { const y = -h + i * h / 12.5, w = 12 + i * h / 34; d += `M0 ${y - 16}L${-w} ${y + 22 + r() * 10}L${-w * 0.5} ${y + 13}L0 ${y + 24}L${w * 0.5} ${y + 13}L${w} ${y + 22 + r() * 10}Z`; } return d; };
const PINES = [[60, 640, 330, 1], [150, 660, 250, 2], [245, 650, 380, 3], [360, 668, 270, 4], [1130, 640, 240, 5], [1210, 660, 330, 6]] as const;
const ROCK = (x: number, y: number, s: number, seed: number) => { const r = mulberry32(seed); const p = Array.from({length: 9}, (_, i) => { const a = i / 9 * TAU, q = s * (0.75 + r() * 0.4); return `${(x + Math.cos(a) * q * 1.4).toFixed(0)} ${(y + Math.sin(a) * q * 0.8).toFixed(0)}`; }); return 'M' + p.join('L') + 'Z'; };

const Wheel: React.FC<{t: number}> = ({t}) => {
  const n = 16, R = 262;
  return (
    <g transform="translate(905 640)">
      <circle r={R + 6} fill={INK} opacity={0.14} cx={14} cy={12} />
      <g transform={`rotate(${t * 360 * 3 / n * 2})`}>
        <circle r={R} fill="none" stroke={INK} strokeWidth={30} /><circle r={R} fill="none" stroke={OCH} strokeWidth={13} /><circle r={R - 62} fill="none" stroke={INK} strokeWidth={22} /><circle r={R - 62} fill="none" stroke={OCH} strokeWidth={8} />
        {Array.from({length: n}, (_, i) => (
          <g key={i} transform={`rotate(${i * 360 / n})`}>
            <path d={`M${R - 66} -9L${R + 34} -34L${R + 40} -20L${R - 60} 9Z`} fill={INK} /><path d={`M${R - 50} -5L${R + 28} -26L${R + 31} -21L${R - 46} 2Z`} fill={PAP} />
            {i % 2 === 0 && <g><path d={`M20 -11H${R - 50}V11H20Z`} fill={INK} /><path d={`M40 -5H${R - 72}L${R - 80} 0H40Z`} fill={OCH} /></g>}
          </g>
        ))}
        <circle r={48} fill={INK} /><circle r={36} fill={OCH} />{[0, 45, 90, 135].map((a) => <path key={a} d="M-36 -3L36 -1.5L36 2L-36 3Z" fill={INK} transform={`rotate(${a})`} />)}<circle r={13} fill={PAP} stroke={INK} strokeWidth={6} />
      </g>
    </g>
  );
};

export const F204WaterMill: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: PAP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={PAP} />
        <circle cx={1540} cy={250} r={96} fill="#d9603b" />{Array.from({length: 9}, (_, i) => <path key={i} d={gouge(1450, 1630, 262 + i * 11, 2, 1.5 + i * 0.5, i + 5)} fill={PAP} />)}
        <g transform={`translate(${wave(t, 1) * 26} 0)`} opacity={0.92}><path d={SKY} fill={BLU} opacity={0.5} /></g>
        {/* gunung */}
        <path d="M-20 640L180 380L300 470L520 250L700 430L820 350L1080 560L1300 420L1520 570L1700 470L1940 600V760H-20Z" fill={INK} />
        {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 400), pk = [[180, 380], [520, 250], [820, 350], [1300, 420], [1700, 470]][i % 5], k = r(), x = pk[0] - 10 - k * 150, y = pk[1] + 14 + k * 190; return <path key={i} d={`M${x} ${y}L${x + 34 + r() * 40} ${y - 8 + r() * 30}L${x + 22} ${y + 18 + r() * 20}Z`} fill={PAP} />; })}
        <path d="M-20 660C200 600 420 640 640 625C900 610 1300 640 1940 600V1100H-20Z" fill="#7d9468" /><path d="M-20 660C200 600 420 640 640 625C900 610 1300 640 1940 600" stroke={INK} strokeWidth={9} fill="none" />
        {Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 900), x = r() * 1920, y = 668 + r() * 170; return <path key={i} d={gouge(x, x + 60 + r() * 130, y, 3, 2.8, i)} fill={INK} />; })}
        {PINES.map(([x, y, h, s]) => <g key={s} transform={`translate(${x} ${y + 30}) skewX(${wave(t, 1, s * 0.13) * 1.6})`}><path d={pine(h, s)} fill={INK} /><path d={pine(h, s)} fill="#56795a" transform="translate(-3 -5) scale(0.62 0.93)" /></g>)}
        {/* jirus kayu + air */}
        <path d="M-20 318L880 356L880 388L-20 352Z" fill={INK} /><path d="M-20 326L874 363L874 374L-20 338Z" fill={OCH} />
        {[90, 300, 510, 700].map((x) => <g key={x}><path d={`M${x} ${350 + x * 0.035}L${x - 24} 700L${x - 4} 700L${x + 14} ${350 + x * 0.035}ZM${x + 10} ${350 + x * 0.035}L${x + 40} 700L${x + 60} 700L${x + 26} ${350 + x * 0.035}Z`} fill={INK} /><path d={`M${x - 20} 520H${x + 48}V536H${x - 20}Z`} fill={INK} /></g>)}
        <path d="M-20 312L884 350" stroke={BLU} strokeWidth={13} /><path d="M-20 311L884 349" stroke={PAP} strokeWidth={5} strokeDasharray="60 40" strokeDashoffset={-t * 100 * 12} />
        <Wheel t={t} />
        {/* air terjun atas roda */}
        <path d="M880 346C960 350 1040 390 1085 470C1130 560 1160 660 1164 830L1236 830C1232 640 1190 500 1130 420C1070 350 980 328 880 330Z" fill={INK} />
        <path d="M880 340C980 342 1056 382 1104 460C1150 545 1190 660 1200 830" stroke={BLU} strokeWidth={42} fill="none" />
        {[-14, 0, 14].map((o, i) => <path key={i} d={`M880 ${340 + o * 0.5}C${980 + o} ${342 + o * 0.4} ${1056 + o} ${382} ${1104 + o} 460C${1150 + o} 545 ${1190 + o} 660 ${1200 + o} 830`} stroke={PAP} strokeWidth={7} strokeDasharray="70 36 22 32" strokeDashoffset={-(t * 160 * (9 + i) + i * 50)} strokeLinecap="round" fill="none" />)}
        {/* rumah kisar */}
        <path d="M1240 480L1240 850L1720 850L1720 480Z" fill={INK} /><path d="M1252 490H1708V842H1252Z" fill="#e6cfa1" />
        <clipPath id="wl"><rect x={1252} y={490} width={450} height={352} /></clipPath>
        <g clipPath="url(#wl)">{Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 50), row = Math.floor(i / 5), c = i % 5; return <path key={i} d={ROCK(1300 + c * 92 + (row % 2) * 36 - 10, 516 + row * 44, 24 + r() * 5, i + 70)} fill={i % 4 === 0 ? '#b99a6a' : PAP} stroke={INK} strokeWidth={5} />; })}</g>
        <path d="M1700 480H1722V850H1700Z" fill={INK} />
        <path d="M1184 500L1330 272H1640L1786 500Z" fill={INK} />
        {Array.from({length: 7}, (_, i) => { const y = 296 + i * 29, k = (y - 272) / 228, a = 1330 - 146 * k + 14, b = 1640 + 146 * k - 14, n = 15; return Array.from({length: n}, (_, j) => <path key={i + '-' + j} d={`M${a + (b - a) * j / n + 3} ${y}H${a + (b - a) * (j + 1) / n - 4}L${a + (b - a) * (j + 0.9) / n - 4} ${y + 20}H${a + (b - a) * (j + 0.1) / n + 3}Z`} fill={(i * 3 + j) % 5 === 0 ? '#e08a5a' : '#d9603b'} />); })}
        <path d="M1560 220H1616V330H1560Z" fill={INK} /><path d="M1568 236H1590V320H1568Z" fill={PAP} />
        <path d="M1420 660C1420 600 1530 600 1530 660V850H1420Z" fill={INK} /><path d="M1434 664C1434 620 1516 620 1516 664V850H1434Z" fill={OCH} /><path d="M1456 640V850M1476 632V850M1496 640V850" stroke={INK} strokeWidth={4} />
        {[1310, 1580].map((x) => <g key={x}><path d={`M${x} 560h84v84h-84Z`} fill={INK} /><path d={`M${x + 10} 570h28v28h-28ZM${x + 46} 570h28v28h-28ZM${x + 10} 606h28v28h-28ZM${x + 46} 606h28v28h-28Z`} fill="#f2b64a" opacity={0.85 + 0.15 * wave(t, 3, x)} /></g>)}
        <path d="M905 628H1250V654H905Z" fill={INK} /><path d="M960 636H1244V642H960Z" fill={OCH} />
        {/* asap */}
        {Array.from({length: 6}, (_, i) => { const u = (t + i / 6) % 1; return <path key={i} d={`M-30 0C-30 -24 0 -30 12 -14C36 -22 46 6 26 14C6 24 -28 18 -30 0Z`} transform={`translate(${1588 + u * 210 + wave(u, 1) * 16} ${212 - u * 150}) scale(${0.4 + u * 1.7})`} fill={PAP} stroke={INK} strokeWidth={5 / (0.4 + u * 1.7)} opacity={Math.min(1, Math.sin(Math.PI * u) * 2.2)} />; })}
        {/* sungai depan */}
        <path d="M-20 850C300 806 700 838 1000 826C1400 810 1700 860 1940 838V1100H-20Z" fill={INK} /><path d="M-20 866C300 822 700 854 1000 842C1400 826 1700 876 1940 854V1100H-20Z" fill={BLU} />
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${-((t * (i % 2 ? 2 : 1) + i * 0.37) % 1) * 640} ${i * 18})`}>{[0, 1, 2, 3].map((k) => <path key={k} d={gouge(k * 640 + 40 * (i % 5), k * 640 + 330 + 40 * (i % 5), 878, 5, 3 + i * 0.35, i + 20)} fill={i % 3 === 0 ? INK : PAP} />)}</g>)}
        {Array.from({length: 22}, (_, i) => { const r = mulberry32(i + 1500), u = (t * (4 + (i % 3)) + r()) % 1, x = 1200 + (r() - 0.5) * 190 * (0.3 + u); return <circle key={i} cx={x} cy={842 - Math.sin(Math.PI * u) * (30 + r() * 66)} r={5 + r() * 9} fill={PAP} stroke={INK} strokeWidth={3} opacity={u < 0.06 || u > 0.94 ? 0 : 1} />; })}
        {[[60, 1040, 70], [230, 1070, 60], [1700, 1050, 84], [1860, 1010, 70]].map(([x, y, s], i) => <g key={i}><path d={ROCK(x, y, s, i + 5)} fill={INK} /><path d={ROCK(x - s * 0.2, y - s * 0.2, s * 0.62, i + 5)} fill="#9aa08e" /><path d={gouge(x - s * 0.7, x + s * 0.4, y - s * 0.1, 3, 4, i)} fill={INK} /></g>)}
        <path d="M0 0H1920V1080H0ZM26 26V1054H1894V26Z" fillRule="evenodd" fill={PAP} /><rect x={26} y={26} width={1868} height={1028} fill="none" stroke={INK} strokeWidth={8} />
      </svg>
    </AbsoluteFill>
  );
};
