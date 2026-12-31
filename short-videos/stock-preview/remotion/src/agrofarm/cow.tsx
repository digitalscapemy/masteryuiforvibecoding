import React from 'react';
import {mulberry32, pulse, wave} from '../lib';

/** Lembu sisi, menghadap kiri. Kotak tempatan ~ x -90..660, tanah di y = 560. */
export type Coat = {base: string; shade: string; patch?: string; muzzle: string; hoof: string; rim: string};
export const HOLSTEIN: Coat = {base: '#fbf3e6', shade: '#a08e8b', patch: '#2a2226', muzzle: '#e3a598', hoof: '#3a2c28', rim: '#ffe0a3'};
export const BROWN: Coat = {base: '#b56a38', shade: '#54270f', muzzle: '#5b3a2c', hoof: '#2e1d16', rim: '#ffd08a'};
export const CREAM: Coat = {base: '#e6cfae', shade: '#836248', muzzle: '#5a4238', hoof: '#33241c', rim: '#ffe6b0'};

const TORSO = 'M150 150C190 118 226 112 262 122C330 138 420 138 496 120C540 108 588 112 614 140C638 170 644 236 640 290C636 336 622 372 606 396C580 398 556 384 530 380C490 384 460 388 420 394C350 408 286 412 226 406C184 386 150 346 138 300C126 250 126 190 150 150Z';
const NECK = {
  stand: 'M60 62C98 52 140 74 176 104C206 122 240 126 262 134C262 220 240 330 196 366C160 356 140 330 128 296C112 250 84 214 40 176C24 140 34 88 60 62Z',
  graze: 'M262 122C214 116 168 140 124 204C84 262 40 326 4 384C-6 420 24 452 60 446C104 412 142 380 186 364C240 340 262 220 262 122Z',
};
const HIND = 'M520 250C560 232 626 226 632 262C634 310 622 350 612 384C606 408 614 428 612 446C606 474 604 500 604 522L612 558L570 558L574 522C574 496 576 470 574 448C566 424 548 404 536 380C520 350 508 300 520 250Z';
const FORE = 'M176 300C200 280 256 284 262 316C262 352 250 384 246 410C244 430 248 444 244 460C240 484 240 504 240 524L248 558L206 558L210 524C210 502 208 482 206 462C200 446 202 430 198 410C186 380 170 340 176 300Z';
const PATCHES = [
  'M196 96C250 96 300 110 318 150C330 196 300 236 270 262C240 292 196 286 178 250C160 210 160 120 196 96Z',
  'M392 118C440 126 500 110 536 128C560 160 540 200 510 226C486 250 470 292 430 290C392 286 396 240 380 210C366 180 366 130 392 118Z',
  'M596 120C660 130 660 260 628 300C598 318 584 280 590 246C594 210 570 150 596 120Z',
];

export const Cow: React.FC<{
  id: string; coat: Coat; t: number; pose?: 'stand' | 'graze'; ph?: number; detail?: boolean; hump?: boolean; udder?: boolean; far?: number; haze?: string;
}> = ({id, coat, t, pose = 'stand', ph = 0, detail, hump, udder, far = 0, haze = '#f3c79a'}) => {
  const u = t + ph;
  const breath = wave(u, 3) * 0.006;
  const nod = pose === 'stand' ? wave(u, 1) * 1.6 + wave(u, 2, 0.2) * 0.7 : wave(u, 2) * 2.2;
  const chewEnv = 0.55 + 0.45 * wave(u, 1, 0.1);
  const chew = (0.5 + 0.5 * wave(u, 11)) * chewEnv;
  const chewX = wave(u, 11, 0.25) * chewEnv;
  const flick = pulse(u, 0.22, 0.012) + 0.7 * pulse(u, 0.255, 0.012) + pulse(u, 0.71, 0.014);
  const blink = Math.max(pulse(u, 0.12, 0.007), pulse(u, 0.47, 0.007), pulse(u, 0.5, 0.007), pulse(u, 0.83, 0.007));
  const url = (n: string) => `url(#${id}-${n})`;

  // Ekor: rantai titik dengan fasa lewat, supaya hujung melibas.
  const tail: [number, number][] = [];
  let x = 618, y = 142;
  for (let i = 0; i < 10; i++) {
    tail.push([x, y]);
    const a = 0.36 - i * 0.035 + (wave(u, 3, -i * 0.045) * 0.26 + pulse(u, 0.6 + i * 0.006, 0.05) * 0.4) * (i / 9);
    x += Math.sin(a) * 27; y += Math.cos(a) * 27;
  }
  const tp = 'M' + tail.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L');
  const [ex, ey] = tail[9];
  const ta = (Math.atan2(ex - tail[7][0], ey - tail[7][1]) * -180) / Math.PI;

  const rnd = mulberry32(id.length * 97 + 5);
  const hairs = detail ? Array.from({length: 620}, () => {
    const hx = 120 + rnd() * 515, hy = 112 + rnd() * 285, l = 7 + rnd() * 11;
    return `M${hx.toFixed(0)} ${hy.toFixed(0)}q${(l * 0.5).toFixed(1)} ${(l * 0.2).toFixed(1)} ${l.toFixed(1)} ${(l * 0.62).toFixed(1)}`;
  }) : [];

  const leg = (d: string, dx: number, dark: boolean, key: string) => (
    <g key={key} transform={`translate(${dx} ${dark ? -8 : 0})`}>
      <path d={d} fill={url('leg')} />
      {dark ? <path d={d} fill={coat.shade} opacity={0.72} /> : null}
      <clipPath id={`${id}-${key}`}><path d={d} /></clipPath>
      <g clipPath={`url(#${id}-${key})`}>
        <rect x={150} y={534} width={500} height={30} fill={coat.hoof} />
        <rect x={150} y={532} width={500} height={3} fill="#000" opacity={0.25} />
        {!dark && detail ? <><path d="M590 376C584 410 592 430 588 470C586 490 586 510 586 530" stroke={coat.shade} strokeWidth={5} fill="none" opacity={0.25} />
          <path d="M224 400C222 430 228 450 224 480C222 500 224 515 224 530" stroke={coat.shade} strokeWidth={5} fill="none" opacity={0.25} /></> : null}
      </g>
    </g>
  );
  const headAt = pose === 'stand' ? 'translate(66 92) rotate(-37)' : 'translate(34 398) rotate(-58)';

  return (
    <g>
      <defs>
        <linearGradient id={`${id}-body`} gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="40" y2="410">
          <stop offset="0" stopColor={coat.base} /><stop offset="0.5" stopColor={coat.base} /><stop offset="1" stopColor={coat.shade} />
        </linearGradient>
        <linearGradient id={`${id}-leg`} gradientUnits="userSpaceOnUse" x1="0" y1="270" x2="0" y2="560">
          <stop offset="0" stopColor={coat.base} stopOpacity="0" /><stop offset="0.16" stopColor={coat.base} stopOpacity="0.12" /><stop offset="0.34" stopColor={coat.shade} stopOpacity="0.9" /><stop offset="0.42" stopColor={coat.shade} /><stop offset="0.62" stopColor={coat.base} /><stop offset="1" stopColor={coat.base} />
        </linearGradient>
        <linearGradient id={`${id}-under`} gradientUnits="userSpaceOnUse" x1="0" y1="180" x2="20" y2="405">
          <stop offset="0" stopColor={coat.shade} stopOpacity="0" /><stop offset="0.55" stopColor={coat.shade} stopOpacity="0.16" /><stop offset="1" stopColor="#2b1a24" stopOpacity="0.62" />
        </linearGradient>
        <radialGradient id={`${id}-sheen`} gradientUnits="userSpaceOnUse" cx="330" cy="165" r="230" gradientTransform="translate(0 90) scale(1 0.45)">
          <stop offset="0" stopColor={coat.rim} stopOpacity="0.55" /><stop offset="1" stopColor={coat.rim} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-dk`}><stop offset="0" stopColor="#1d1118" stopOpacity="0.24" /><stop offset="1" stopColor="#1d1118" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-lt`}><stop offset="0" stopColor={coat.rim} stopOpacity="0.2" /><stop offset="1" stopColor={coat.rim} stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-head`} gradientUnits="userSpaceOnUse" x1="-90" y1="-44" x2="-70" y2="66">
          <stop offset="0" stopColor={coat.patch ?? coat.base} /><stop offset="0.55" stopColor={coat.patch ?? coat.base} /><stop offset="1" stopColor={coat.patch ? '#120d10' : coat.shade} />
        </linearGradient>
        <linearGradient id={`${id}-muz`} gradientUnits="userSpaceOnUse" x1="-180" y1="-20" x2="-160" y2="50">
          <stop offset="0" stopColor={coat.muzzle} /><stop offset="1" stopColor={coat.shade} />
        </linearGradient>
        <clipPath id={`${id}-tc`}><path d={TORSO} /><path d={NECK[pose]} /></clipPath>
      </defs>

      {/* kaki jauh */}
      {leg(HIND, -52, true, 'hf')}
      {leg(FORE, 40, true, 'ff')}
      {udder ? (
        <g>
          <path d="M452 372C470 420 500 436 530 424C556 412 560 380 552 356Z" fill="#e9b2a2" />
          <path d="M452 372C470 420 500 436 530 424C520 400 490 380 452 372Z" fill="#b87a72" opacity={0.5} />
          <path d="M484 418q2 16 6 20q6 -2 6 -18M516 420q2 16 6 19q6 -3 5 -20" fill="#d69788" />
        </g>
      ) : null}
      {/* ekor */}
      <path d={tp} stroke={coat.shade} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={tp} stroke={coat.base} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g transform={`translate(${ex} ${ey}) rotate(${ta})`}>
        <path d="M-6 -10C-20 20 -18 60 -4 92C0 84 4 92 8 84C20 54 18 14 6 -10Z" fill={coat.patch ?? coat.shade} />
        {detail ? <path d="M-6 4C-12 30 -8 60 -3 82M2 4C2 30 4 60 5 78M7 4C12 26 12 50 9 70" stroke="#fff" strokeOpacity={0.18} strokeWidth={2} fill="none" /> : null}
      </g>

      {/* badan + leher */}
      <g transform={`translate(380 260) scale(${1 + breath * 0.4} ${1 + breath}) translate(-380 -260)`}>
        {hump ? <path d="M168 128C182 70 226 58 254 84C270 100 276 116 290 130Z" fill={coat.base} /> : null}
        {hump ? <path d="M96 250C110 330 130 390 176 398C206 400 216 380 220 340Z" fill={coat.shade} /> : null}
        <path d={TORSO} fill={url('body')} />
        <path d={NECK[pose]} fill={url('body')} />
        <g clipPath={url('tc')}>
          {coat.patch ? PATCHES.map((d, i) => <path key={i} d={d} fill={coat.patch} />) : null}
          {coat.patch && pose === 'stand' ? <path d="M20 40C90 30 130 70 150 110C150 150 130 190 104 226C70 220 20 170 10 120Z" fill={coat.patch} /> : null}
          {coat.patch && pose === 'graze' ? <path d="M-20 360C40 270 90 220 130 230C150 290 110 380 60 460L-20 460Z" fill={coat.patch} /> : null}
          <rect x={-40} y={60} width={700} height={400} fill={url('sheen')} />
          {/* isi otot: gradient lembut sahaja, tiada garis */}
          <ellipse cx={288} cy={270} rx={34} ry={130} fill={url('dk')} /><ellipse cx={512} cy={260} rx={34} ry={120} fill={url('dk')} />
          <ellipse cx={226} cy={235} rx={62} ry={110} fill={url('lt')} /><ellipse cx={576} cy={210} rx={48} ry={86} fill={url('lt')} /><ellipse cx={400} cy={250} rx={95} ry={90} fill={url('lt')} />
          <rect x={-40} y={60} width={700} height={400} fill={url('under')} />
          {detail ? <><path d={hairs.slice(0, 310).join('')} stroke="#fff" strokeOpacity={0.07} strokeWidth={1.1} fill="none" />
            <path d={hairs.slice(310).join('')} stroke="#22141c" strokeOpacity={0.06} strokeWidth={1.1} fill="none" /></> : null}
        </g>
        <path d={pose === 'stand' ? 'M66 62C98 54 140 76 176 106C210 122 236 118 262 123C330 139 420 139 496 121C540 109 588 113 614 141C634 166 642 220 641 280' : 'M10 374C44 322 86 260 124 206C168 142 214 117 262 123C330 139 420 139 496 121C540 109 588 113 614 141C634 166 642 220 641 280'}
          stroke={coat.rim} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.85} />
      </g>
      {leg(HIND, 0, false, 'hn')}
      {leg(FORE, 0, false, 'fn')}
      {coat.patch && detail ? <path d="M526 300C560 280 600 292 600 326C596 356 566 372 546 362C528 346 520 320 526 300Z" fill={coat.patch} /> : null}

      {/* kepala */}
      <g transform={headAt}>
        <g transform={`rotate(${nod})`}>
          {/* telinga jauh */}
          <path d="M-14 -34C2 -58 34 -66 58 -58C52 -40 24 -26 0 -22Z" fill={coat.patch ? '#4a3e44' : coat.shade} />
          {/* rahang bawah */}
          <g transform={`translate(${chewX * 3} ${chew * 7}) rotate(${-chew * 2} -40 40)`}>
            <path d="M-40 20C-90 26 -140 24 -178 24C-186 38 -174 52 -154 50C-120 46 -90 54 -50 62Z" fill={coat.patch ? '#d8c5b8' : coat.shade} />
            <path d="M-184 28C-186 42 -172 53 -152 50C-146 42 -148 32 -152 26Z" fill={url('muz')} />
          </g>
          <path d="M14 -34C-10 -50 -44 -50 -72 -42C-110 -34 -146 -26 -172 -24C-194 -22 -206 -6 -202 12C-198 28 -182 34 -160 32C-130 30 -108 36 -84 48C-54 66 -14 68 10 52C34 32 34 -14 14 -34Z" fill={url('head')} />
          {coat.patch ? <path d="M-40 -48C-60 -46 -110 -35 -146 -27C-158 -10 -156 10 -146 31C-136 30 -128 31 -122 33C-126 14 -116 -4 -96 -14C-72 -24 -50 -34 -40 -48Z" fill={coat.base} /> : null}
          {/* muncung */}
          <path d="M-150 -27C-180 -26 -206 -14 -202 12C-198 28 -182 34 -158 32C-144 14 -142 -10 -150 -27Z" fill={url('muz')} />
          <path d="M-190 -8C-182 -14 -174 -8 -176 2C-182 6 -190 2 -190 -8Z" fill="#4b2326" />
          <path d="M-198 20C-184 28 -166 28 -140 26" stroke="#4b2326" strokeWidth={2.6} fill="none" opacity={0.7} strokeLinecap="round" />
          {detail ? <g fill="#fff"><ellipse cx={-176} cy={-18} rx={13} ry={3.4} opacity={0.5} transform="rotate(-10 -176 -18)" />
            <g fill="#6b3a3a" opacity={0.45}>{[[-164, 10], [-158, 2], [-168, 18], [-156, 16], [-162, -8]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={1.5} />)}</g></g> : null}
          {/* pipi, tulang muka */}
          <ellipse cx={-26} cy={22} rx={40} ry={32} fill={url('lt')} />
          <path d="M12 -34C-10 -49 -44 -49 -72 -41C-110 -33 -146 -25 -172 -23" stroke={coat.rim} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.85} />
          {/* mata */}
          <g transform="translate(-58 -14)">
            <ellipse rx={17} ry={13} fill="#000" opacity={0.28} />
            <ellipse rx={12.5} ry={9.6} fill="#1b0f0c" />
            <ellipse cx={-1} cy={1.5} rx={9} ry={6.4} fill="#4a2a18" />
            <ellipse cx={-1} cy={1} rx={5.5} ry={4.4} fill="#0c0605" />
            <circle cx={-5} cy={-3.4} r={2.9} fill="#fff" opacity={0.95} /><circle cx={4} cy={3.4} r={1.4} fill="#fff" opacity={0.55} />
            <ellipse cy={-10 + blink * 10} rx={14.5} ry={0.5 + blink * 11} fill={coat.patch ? '#3a3034' : coat.base} />
            <path d={`M-14 ${-3 + blink * 8}C-8 ${-13 + blink * 20} 8 ${-13 + blink * 20} 14 ${-2 + blink * 6}`} stroke="#0c0605" strokeWidth={3} fill="none" strokeLinecap="round" />
            {detail ? <path d={`M-12 ${-6 + blink * 12}l-7 -4M-7 ${-9 + blink * 17}l-5 -7M0 ${-11 + blink * 20}l-2 -7`} stroke="#0c0605" strokeWidth={1.8} strokeLinecap="round" /> : null}
          </g>
          {/* jambul */}
          <path d="M18 -34C4 -54 -20 -58 -40 -46C-28 -44 -30 -36 -36 -30C-20 -36 -18 -28 -20 -22C-8 -32 2 -30 18 -34Z" fill={coat.patch ? '#3b3135' : coat.base} />
          {/* telinga dekat + tag kosong */}
          <g transform={`translate(2 -20) rotate(${24 + wave(u, 2) * 3 - flick * 26})`}>
            <path d="M-8 -6C14 -34 60 -40 92 -18C76 10 34 24 2 14Z" fill={coat.patch ?? coat.base} />
            <path d="M8 -4C26 -20 56 -24 80 -14C62 4 34 12 12 8Z" fill={coat.muzzle} opacity={0.75} />
            <path d="M-6 -8C16 -34 60 -39 91 -18" stroke={coat.rim} strokeWidth={3} fill="none" opacity={0.8} strokeLinecap="round" />
            <g transform={`translate(46 2) rotate(${14 + flick * 14})`}><rect x={-10} y={0} width={21} height={25} rx={5} fill="#f6b73c" /><rect x={-10} y={0} width={21} height={8} rx={4} fill="#ffd77a" /><circle cx={0.5} cy={5} r={2.4} fill="#a8661a" /></g>
          </g>
          {/* rumput dalam mulut */}
          {pose === 'stand' && detail ? <g transform={`translate(-186 27) rotate(${chewX * 7 + 4})`} stroke="#6f9a35" strokeWidth={3.4} fill="none" strokeLinecap="round">
            <path d="M0 0C-16 6 -30 18 -36 40" /><path d="M4 1C-8 14 -14 26 -12 44" stroke="#8fb84a" /><path d="M-2 -1C-20 0 -38 4 -52 16" stroke="#557f2a" /></g> : null}
        </g>
      </g>
      {far ? <g opacity={far} fill={haze}><path d={TORSO} /><path d={NECK[pose]} /></g> : null}
    </g>
  );
};
