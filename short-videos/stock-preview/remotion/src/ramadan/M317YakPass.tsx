import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Yak berselimut tenun berjalan melawan salji, linocut dua warna. */
const K = '#1c1a22', P = '#f4eee2', R = '#c8372d';
const Loop: React.FC<{L: number; k: number; t: number; children: React.ReactNode}> = ({L, k, t, children}) => { const x = ((k * t) % 1) * L; return <>{Array.from({length: Math.ceil(W / L) + 1}, (_, i) => <g key={i} transform={`translate(${i * L - x} 0)`}>{children}</g>)}</>; };
const Leg: React.FC<{x: number; y: number; t: number; ph: number; far?: boolean}> = ({x, y, t, ph, far}) => {
  const u = (t * 6 + ph) % 1, st = u < 0.6, q = st ? u / 0.6 : (u - 0.6) / 0.4, fx = st ? 62 - 124 * q : -62 + 124 * (0.5 - 0.5 * Math.cos(Math.PI * q)), fy = st ? 0 : -46 * Math.sin(Math.PI * q), kx = fx * 0.45 + (st ? 6 : 24), ky = 84 + fy * 0.4;
  return <g transform={`translate(${x} ${y})`}><path d={`M-34 -20L${kx - 20} ${ky}L${fx - 15} ${176 + fy}H${fx + 17}L${kx + 18} ${ky}L36 -20Z`} fill={far ? '#3a3640' : K} /><path d={`M${fx - 20} ${176 + fy}L${fx - 23} ${200 + fy}H${fx + 25}L${fx + 19} ${176 + fy}Z`} fill={far ? '#3a3640' : K} />{!far && <path d={`M${kx - 6} ${ky - 40}L${kx - 2} ${ky + 30}M${fx - 2} ${ky + 40}L${fx + 2} ${166 + fy}`} stroke={P} strokeWidth={4} strokeLinecap="round" />}</g>;
};
export const M317YakPass: React.FC = () => {
  const t = useT(), b = Math.abs(wave(t, 6, 0.1)) * -9, hd = wave(t, 6, 0.15) * 3 + wave(t, 1) * 2, r = mulberry32(4);
  const fringe = (x: number, y: number, l: number, i: number) => { const s = wave(t, 6, -i * 0.045) * 11 - 8; return `M${x - 13} ${y}Q${x - 12 + s * 0.4} ${y + l * 0.6} ${x + s} ${y + l}Q${x + 12 + s * 0.4} ${y + l * 0.6} ${x + 15} ${y}Z`; };
  const flakes = Array.from({length: 130}, () => ({x: r(), y: r(), s: 4 + r() * 10, k: 1 + Math.floor(r() * 3), p: r()}));
  return (
    <AbsoluteFill style={{background: P}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={P} />
        <circle cx={1470} cy={300} r={170} fill={R} />
        {Array.from({length: 24}, (_, i) => <path key={i} transform={`translate(1470 300) rotate(${i * 15 + 360 / 24 * t})`} d={`M196 -5L${270 + (i % 2) * 54} 0L196 5Z`} fill={R} />)}
        {/* gunung jauh, garis cungkil */}
        <Loop L={1920} k={1} t={t}>
          <path d="M0 640L150 470L240 540L420 300L560 480L640 420L800 600L940 500L1090 330L1240 520L1340 450L1500 590L1660 430L1800 560L1920 640V800H0Z" fill="#7d95a3" />
          <path d="M420 300L560 480L500 450L480 520L420 420L370 500L350 440L280 510ZM1090 330L1240 520L1170 480L1140 560L1090 440L1040 520L1020 450L950 510ZM1660 430L1770 540L1700 510L1680 570L1640 500L1600 540L1600 490ZM150 470L230 540L170 520L140 570L120 520L70 560Z" fill={P} />
          {Array.from({length: 58}, (_, i) => { const x = i * 33 + 6, y = 640 + ((i * 37) % 60) - 30; return <path key={i} d={`M${x} ${y}l${22 + (i % 4) * 8} ${26 + (i % 5) * 9}`} stroke={P} strokeWidth={4 + (i % 3)} strokeLinecap="round" />; })}
        </Loop>
        <Loop L={1920} k={2} t={t}>
          <path d="M0 760Q220 660 480 740T960 730T1420 720T1920 760V1010H0Z" fill={P} stroke={P} /><path d="M0 760Q220 660 480 740T960 730T1420 720T1920 760" fill="none" stroke={K} strokeWidth={7} />
          {Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 48 + 10} ${780 + ((i * 29) % 60)}q${20 + (i % 3) * 14} -8 ${50 + (i % 4) * 16} 0`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" />)}
          {[240, 900, 1500].map((x, i) => <g key={x} transform={`translate(${x} ${742 - i * 8})`}><path d="M-54 24L-34 -34L-18 -34L-12 -84L14 -84L20 -34L36 -30L56 24Z" fill={K} /><path d="M-36 6L-20 -20M-8 -40L-4 -74M8 0L22 -20M30 12L40 6" stroke={P} strokeWidth={5} strokeLinecap="round" />{[0, 1, 2, 3, 4, 5].map((k) => { const px = 20 + k * 38, py = -80 + Math.sin(k * 0.5) * 12 + k * 13; return <g key={k}><path d={`M${px - 38 + 18} ${py - 14}L${px} ${py}`} stroke={K} strokeWidth={3} /><path d={`M${px - 14} ${py}L${px + 14} ${py + 5}L${px + 10 + wave(t, 6, k * 0.1) * 6} ${py + 36}L${px - 16 + wave(t, 6, k * 0.1) * 6} ${py + 30}Z`} fill={k % 2 ? R : K} /></g>; })}</g>)}
        </Loop>
        {/* tanah hadapan */}
        <Loop L={960} k={6} t={t}><path d="M0 938Q240 916 480 938T960 938V1080H0Z" fill={K} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 40 + 6} ${972 + ((i * 41) % 90)}q${18 + (i % 4) * 10} -9 ${40 + (i % 5) * 12} 0`} stroke={P} strokeWidth={5 + (i % 3) * 2} fill="none" strokeLinecap="round" />)}</Loop>
        {/* yak menghadap kanan */}
        <g transform={`translate(700 ${742})`}>
          <Leg x={-190} y={0} t={t} ph={0.5} far /><Leg x={176} y={0} t={t} ph={0} far />
          <Leg x={-240} y={4} t={t} ph={0} /><Leg x={216} y={4} t={t} ph={0.5} />
          <g transform={`translate(0 ${b})`}>
            {/* ekor */}
            <path d={`M-330 -190C-400 -170 -${410 + wave(t, 3) * 20} -60 -${400 + wave(t, 3, 0.1) * 34} 50C-360 30 -350 10 -330 -50C-316 -100 -310 -140 -300 -170Z`} fill={K} /><path d={`M-352 -150C-384 -100 -${384 + wave(t, 3) * 18} -50 -${384 + wave(t, 3, 0.1) * 28} 14`} stroke={P} strokeWidth={5} fill="none" />
            {/* badan */}
            <path d="M-340 -170C-330 -260 -220 -290 -100 -280C0 -290 90 -350 190 -350C280 -340 330 -270 330 -180C330 -80 280 0 220 30H-260C-330 0 -350 -80 -340 -170Z" fill={K} stroke={P} strokeWidth={8} />
            {Array.from({length: 27}, (_, i) => <path key={i} d={fringe(-316 + i * 23, -8 - Math.sin((i / 26) * Math.PI) * 10, 96 + (i % 3) * 18, i)} fill={K} />)}
            {Array.from({length: 26}, (_, i) => { const s = wave(t, 6, -i * 0.045) * 8 - 6; return <path key={i} d={`M${-302 + i * 23} ${-30 - (i % 3) * 18}Q${-300 + i * 23 + s * 0.4} ${20} ${-302 + i * 23 + s} ${54 + (i % 2) * 14}`} stroke={P} strokeWidth={4.5} fill="none" strokeLinecap="round" />; })}
            {Array.from({length: 16}, (_, i) => <path key={i} d={`M${170 + (i % 8) * 18} ${-318 + Math.floor(i / 8) * 80 + (i % 8) * 10}q10 26 4 48`} stroke={P} strokeWidth={5} fill="none" strokeLinecap="round" />)}
            {/* selimut + muatan */}
            <path d="M-230 -286C-130 -296 -30 -290 80 -330L110 -60C20 -30 -140 -26 -238 -56Z" fill={R} stroke={P} strokeWidth={9} />
            {[0, 1, 2].map((k) => <g key={k}>{Array.from({length: 5}, (_, i) => <path key={i} transform={`translate(${-184 + i * 62} ${-238 + k * 66 - i * 5 - (k === 0 ? i * 3 : 0)})`} d="M0 -26L25 0L0 26L-25 0ZM0 -11L10 0L0 11L-10 0Z" fillRule="evenodd" fill={(i + k) % 2 ? P : K} />)}</g>)}
            {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-226 + i * 33} ${-50 + Math.sin((i / 10) * Math.PI) * 16 - i * 0.8}l${-5 + wave(t, 6, -i * 0.06) * 6} 44h11l3 -44Z`} fill={i % 2 ? K : R} stroke={P} strokeWidth={3} />)}
            <path d="M-190 -290Q-200 -372 -110 -380Q-20 -384 -20 -304Z" fill={P} stroke={K} strokeWidth={8} /><path d="M-150 -376L-144 -296M-64 -376L-58 -300" stroke={R} strokeWidth={11} /><path d="M-14 -308Q-10 -376 56 -380Q100 -374 84 -330Z" fill={R} stroke={K} strokeWidth={8} />
            {/* kepala rendah */}
            <g transform={`rotate(${hd} 270 -210)`}>
              <path d="M262 -300C330 -310 384 -260 420 -190C452 -140 478 -100 470 -66C462 -36 420 -30 394 -46C350 -50 310 -90 280 -130C250 -170 240 -250 262 -300Z" fill={K} stroke={P} strokeWidth={6} />
              <path d="M356 -266C390 -300 440 -310 462 -372C484 -330 470 -276 400 -240Z" fill={P} stroke={K} strokeWidth={7} /><path d="M300 -286C300 -330 330 -360 380 -396C376 -350 360 -310 338 -276Z" fill={P} stroke={K} strokeWidth={7} />
              <path d="M330 -240L290 -214L262 -230L300 -262Z" fill={K} stroke={P} strokeWidth={5} />
              <path d="M388 -176q16 -12 30 0q-14 12 -30 0Z" fill={P} /><circle cx={404} cy={-176} r={5} fill={K} /><path d="M440 -84q12 -6 18 4" stroke={P} strokeWidth={6} fill="none" /><path d="M350 -230l20 40M372 -238l16 36M330 -200l24 50" stroke={P} strokeWidth={5} strokeLinecap="round" />
              {[0, 1, 2, 3].map((i) => <path key={i} d={fringe(306 + i * 22, -104 + i * 18, 70, i + 3)} fill={K} />)}
              <path d="M334 -262L400 -58" stroke={R} strokeWidth={15} /><path d="M286 -140C320 -60 380 -30 424 -50" stroke={R} strokeWidth={13} fill="none" />
              {[0, 1, 2].map((i) => <path key={i} transform={`translate(${352 + i * 24} ${-236 - i * 4}) rotate(${wave(t, 6, i * 0.1) * 14})`} d="M-9 0H9L13 38H-13Z" fill={R} stroke={P} strokeWidth={3} />)}
              <g transform={`translate(330 -72) rotate(${wave(t, 6) * 18})`}><path d="M0 -16V6" stroke={P} strokeWidth={6} /><path d="M-24 46C-22 18 -14 4 0 4C14 4 22 18 24 46Z" fill={P} stroke={K} strokeWidth={6} /><circle cy={52} r={8} fill={R} /></g>
            </g>
          </g>
        </g>
        {/* salji dan angin */}
        {flakes.map((f, i) => { const u = (f.y + f.k * t) % 1, x = (((f.x - f.k * t * 1 + f.p * 0) % 1) + 1) % 1, y = -30 + u * (H + 60), X = -40 + x * (W + 80), e = Math.min(1, Math.sin(x * Math.PI) * 12) * Math.min(1, Math.sin(u * Math.PI) * 12); return <path key={i} transform={`translate(${X} ${y}) scale(${e})`} d={`M${-f.s} 0L0 ${-f.s * 0.8}L${f.s} 0L0 ${f.s * 0.8}Z`} fill={P} stroke={K} strokeWidth={3} />; })}
        <path d={`M0 0H${W}V${H}H0ZM34 40L28 ${H - 32}L${W - 36} ${H - 38}L${W - 28} 30Z`} fillRule="evenodd" fill={P} />
      </svg>
    </AbsoluteFill>
  );
};
