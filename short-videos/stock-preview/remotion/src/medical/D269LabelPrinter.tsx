import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Line art: pencetak label farmasi mengeluarkan jalur label berikon dan bar (tanpa teks), jalur berombak ke kanan lantai. */
const INK = '#14342b', GR = '#23b37d', PA = '#f7fbf8';
export const D269LabelPrinter: React.FC = () => {
  const t = useT(), adv = t * 6; // 6 label setiap loop (kelipatan 3)
  const LW = 230;
  // laluan jalur: keluar dari slot kiri ke kanan, beralun, jatuh
  const path = (s: number): [number, number] => {
    const x0 = 720, y0 = 560; if (s < 120) return [x0 + s, y0];
    const u = s - 120, x = x0 + 120 + u * 0.93, amp = 1 - Math.exp(-((u / 260) ** 2)), y = y0 + (1 - Math.exp(-((u / 380) ** 2))) * 190 + Math.sin(u / 120 - t * Math.PI * 4) * 44 * amp; return [x, y];
  };
  const L = Array.from({length: 9}, (_, i) => ({s: -LW + (i + (adv % 1)) * LW, id: ((i - Math.floor(adv + 1e-9)) % 3 + 3) % 3}));
  const strip = (off: number) => 'M' + Array.from({length: 74}, (_, i) => {const [x, y] = path(i * 20); return `${x.toFixed(1)} ${(y + off).toFixed(1)}`;}).join('L');
  const HT = 190;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinejoin="round" strokeLinecap="round">
        <defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="24" cy="24" r="2.2" fill="#b9dccd" /></pattern><clipPath id="sl"><rect x={724} y={0} width={1300} height={H} /></clipPath></defs>
        <rect width={W} height={H} fill={PA} /><rect width={W} height={H} fill="url(#g)" />
        <circle cx={520} cy={470} r={400} fill="#d6f3e6" />
        <path d="M60 900H1860" stroke={INK} strokeWidth={8} /><path d="M160 940H420M480 940H560M1240 940H1500" stroke={INK} strokeWidth={6} opacity={0.5} />
        {/* jalur label */}
        <g clipPath="url(#sl)">
          <path d={strip(-HT / 2) + 'L' + strip(HT / 2).slice(1).split('L').reverse().join('L') + 'Z'} fill="#fff" stroke={INK} strokeWidth={7} />
          {L.map(({s, id}, i) => {
            if (s < -LW + 1) return null;
            const p = (q: number, v: number): [number, number] => {const [x, y] = path(Math.max(0, s + q)); return [x, y + v];}, a = p(LW / 2, 0), b = p(LW / 2 + 12, 0), an = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, e = p(0, -HT / 2), f = p(0, HT / 2);
            return (
              <g key={i}>
                <path d={`M${e}L${f}`} stroke={INK} strokeWidth={5} strokeDasharray="4 13" />
                <g transform={`translate(${a[0]} ${a[1]}) skewY(${an})`}>
                  <rect x={-98} y={-78} width={196} height={156} rx={16} fill={id === 0 ? '#d6f3e6' : '#fff'} stroke={INK} strokeWidth={6} />
                  <g transform="translate(-52 -26)" stroke={INK} strokeWidth={6} fill={GR}>{id === 0 ? <g transform="rotate(-35)"><rect x={-30} y={-14} width={60} height={28} rx={14} fill="#fff" /><path d="M0 -14H-16A14 14 0 0 0 -16 14H0Z" /></g> : id === 1 ? <path d="M0 -30C12 -12 22 0 22 10A22 22 0 0 1 -22 10C-22 0 -12 -12 0 -30Z" /> : <path d="M-9 -28H9V-9H28V9H9V28H-9V9H-28V-9H-9Z" />}</g>
                  <path d={`M-6 -44H74M-6 -20H${[60, 40, 70][id]}M-6 4H${[30, 66, 48][id]}`} stroke={INK} strokeWidth={9} />
                  {Array.from({length: 17}, (_, k) => <path key={k} d={`M${-76 + k * 9.4} 30V60`} stroke={INK} strokeWidth={[3, 6, 2, 4, 7, 3][(k * 5 + id) % 6]} strokeLinecap="butt" />)}
                </g>
              </g>
            );
          })}
        </g>
        {/* pencetak */}
        <g stroke={INK} strokeWidth={9}>
          <path d="M210 900V470C210 410 250 380 300 380H640C700 380 730 410 730 470V900Z" fill="#fff" /><path d="M210 700H730V900H210Z" fill={GR} /><path d="M730 452H770V676H730" fill="#fff" /><path d="M752 466V662" strokeWidth={6} />
          <path d="M300 380C300 250 380 190 470 190S640 250 640 380" fill="#d6f3e6" /><circle cx={470} cy={350} r={118} fill="#fff" />
          <g transform={`translate(470 350) rotate(${t * 360 * 2})`} strokeWidth={6}><circle r={40} fill={GR} />{[0, 1, 2].map((k) => <path key={k} d="M0 -40V-100" transform={`rotate(${k * 120})`} />)}<circle r={12} fill="#fff" /></g>{[96, 76, 58].map((q) => <circle key={q} cx={470} cy={350} r={q} fill="none" strokeWidth={3.5} />)}
          <rect x={250} y={500} width={250} height={140} rx={16} fill="#eafaf2" /><path d="M210 900H730" />
          <path d={'M272 580' + Array.from({length: 21}, (_, i) => `L${272 + i * 10.3} ${(580 - 34 * Math.exp(-((((((i / 20 - ((t * 4) % 1) + 1.5) % 1) - 0.5) / 0.07) ** 2)))).toFixed(1)}`).join('')} fill="none" strokeWidth={7} stroke={GR} />
          <circle cx={580} cy={540} r={22} fill={wave(t, 6) > 0 ? GR : '#fff'} /><circle cx={650} cy={540} r={22} fill="#fff" /><rect x={556} y={590} width={118} height={34} rx={17} fill="#fff" /><circle cx={590 + 25 * wave(t, 3)} cy={607} r={10} fill={INK} strokeWidth={0} />
          <path d="M260 760H440M260 800H380" stroke="#fff" /><path d="M620 760h40M640 740v40" stroke="#fff" strokeWidth={15} />
        </g>
        {/* botol menunggu */}
        <g transform="translate(990 900)" stroke={INK} strokeWidth={8} fill="#fff"><g transform={`rotate(${wave(t, 2) * 0})`} /></g>
        {[[1010, 170, 1], [1260, 260, -1], [1500, 150, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 2, i * 0.3) * 16}) rotate(${s * (20 + wave(t, 1, i * 0.2) * 14)})`} stroke={INK} strokeWidth={6}>{i === 1 ? <circle r={34} fill="#fff" /> : <><rect x={-48} y={-22} width={96} height={44} rx={22} fill="#fff" /><path d="M0 -22H26A22 22 0 0 1 26 22H0Z" fill={GR} /></>}{i === 1 && <path d="M-18 0H18" />}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
