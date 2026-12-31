import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** X-ray: filem kaki pandangan sisi pada kotak lampu; bar imbasan melintas dan mencerahkan tulang. */
const r = mulberry32(354);
// tulang (pandangan sisi, jari di kanan)
const B: string[] = [
  'M300 40C330 34 372 34 396 44C390 160 386 260 398 356C404 392 380 408 350 408C318 408 296 396 300 360C312 250 306 150 300 40Z',
  'M236 60C250 54 268 56 276 64C274 180 268 280 276 372C278 400 262 414 246 410C232 406 230 388 236 366C246 270 242 160 236 60Z',
  'M286 424C330 404 402 408 430 436C452 460 446 492 424 506C390 520 330 516 298 502C268 488 262 444 286 424Z',
  'M128 540C140 500 200 482 260 494C300 510 370 520 410 528C430 548 420 588 390 598C330 606 270 606 226 640C180 672 128 664 116 620C108 590 116 566 128 540Z',
  'M438 474C468 462 498 480 504 508C508 540 492 558 466 556C442 552 430 530 430 510C430 494 430 480 438 474Z',
  'M426 566C450 558 484 562 502 574C512 592 506 612 486 618C462 622 436 616 426 602C420 588 420 574 426 566Z',
  'M516 500C540 494 566 506 572 528C574 552 566 568 546 570C526 570 514 556 512 538C510 522 510 508 516 500Z',
  'M584 524C606 522 640 548 712 588C734 594 748 608 744 626C738 642 716 644 698 634C640 610 596 594 582 578C574 560 574 538 584 524Z',
  'M514 586C560 584 630 616 690 640C704 648 704 664 690 668C640 670 560 640 514 622C502 610 502 594 514 586Z',
  'M758 612C780 606 806 622 846 634C858 642 858 658 846 664C816 668 780 660 758 652C746 640 746 622 758 612Z',
  'M868 638C888 634 912 642 934 656C940 666 934 676 922 676C900 678 880 674 868 668C860 658 860 646 868 638Z',
  'M706 662C726 660 752 668 776 676C782 684 778 692 768 692C744 692 722 688 706 684C698 676 698 668 706 662Z',
  'M790 680C806 678 824 684 840 692C842 700 836 704 828 704C812 704 798 702 790 698C784 692 784 684 790 680Z'];
const SK = 'M196 30C200 170 196 300 178 420C150 470 90 520 84 590C80 660 120 700 190 704C300 700 420 690 560 712C680 730 830 736 940 728C1000 720 1004 660 960 632C880 600 780 560 690 510C600 460 500 430 462 380C440 320 440 180 440 30Z';
const TRB = Array.from({length: 240}, () => { const x = 120 + r() * 800, y = 420 + r() * 260; return `M${x.toFixed(0)} ${y.toFixed(0)}q${((r() - 0.5) * 30).toFixed(0)} ${((r() - 0.5) * 20).toFixed(0)} ${((r() - 0.5) * 50).toFixed(0)} ${((r() - 0.5) * 34).toFixed(0)}`; }).join('');
const NS = Array.from({length: 420}, () => [r() * 1100, r() * 800, 0.8 + r() * 1.5, r()]);

export const D354FootFilm: React.FC = () => {
  const t = useT(), sx = -80 + 1260 * (0.5 - 0.5 * Math.cos(TAU * t)), fl = 0.93 + 0.04 * wave(t, 7) * wave(t, 3);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="rm" cx="0.35" cy="0.5" r="0.85"><stop offset="0" stopColor="#16303f" /><stop offset="1" stopColor="#04090e" /></radialGradient><radialGradient id="lb" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#5f93ad" /><stop offset="1" stopColor="#1d4257" /></radialGradient>
        <linearGradient id="sc"><stop offset="0" stopColor="#bff4ff" stopOpacity="0" /><stop offset="0.5" stopColor="#dffaff" stopOpacity="0.75" /><stop offset="1" stopColor="#bff4ff" stopOpacity="0" /></linearGradient>
        <radialGradient id="bn" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#cfeaf5" stopOpacity="0.72" /><stop offset="0.75" stopColor="#dff4fc" stopOpacity="0.86" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.98" /></radialGradient>
        <clipPath id="fm"><rect width={1100} height={800} rx={14} /></clipPath><clipPath id="bs">{B.map((d, i) => <path key={i} d={d} />)}</clipPath><radialGradient id="gl"><stop offset="0" stopColor="#7fc4dd" stopOpacity="0.4" /><stop offset="1" stopColor="#7fc4dd" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#rm)" /><ellipse cx={680} cy={540} rx={950} ry={700} fill="url(#gl)" />
      <g transform="translate(80 100)"><rect x={-34} y={-44} width={1168} height={912} rx={30} fill="#2b3a44" /><rect x={-34} y={-44} width={1168} height={16} rx={8} fill="#5b707c" /><rect x={-14} y={-24} width={1128} height={848} rx={16} fill="#dff6ff" opacity={fl} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={40 + i * 44} cy={846} r={10} fill={i === 3 ? '#7df0d2' : '#5b707c'} opacity={i === 3 ? 0.6 + 0.4 * wave(t, 2) : 1} />)}
        <g clipPath="url(#fm)"><rect width={1100} height={800} fill="#081722" opacity={0.94} /><rect width={1100} height={800} fill="url(#lb)" opacity={0.28} />
          <g transform="translate(46 24)"><path d={SK} fill="#6fa6bf" opacity={0.22} /><path d={SK} fill="none" stroke="#a9d6e8" strokeWidth={6} opacity={0.28} /><path d={SK} transform="translate(18 14) scale(.965)" fill="#7fb8d0" opacity={0.12} />
            {B.map((d, i) => <g key={i}><path d={d} fill="url(#bn)" opacity={0.78} /><path d={d} fill="none" stroke="#fff" strokeWidth={5} opacity={0.75} /></g>)}
            <g clipPath="url(#bs)"><path d={TRB} stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.5} /><path d="M322 50C330 180 326 270 332 390M368 50C362 180 360 270 368 390" stroke="#4f86a0" strokeWidth={15} opacity={0.3} fill="none" /><rect x={sx - 170} y={0} width={248} height={760} fill="#fff" opacity={0.55} /></g>
            {/* tanda pemeriksaan */}
            {[[356, 412], [420, 545], [746, 622]].map(([x, y], i) => { const v = Math.exp(-(((sx - 46 - x) / 150) ** 2)); return <g key={i} transform={`translate(${x} ${y})`} opacity={0.25 + 0.75 * v}><circle r={48 - 12 * v} fill="none" stroke="#7df0d2" strokeWidth={5} strokeDasharray="34 24" strokeDashoffset={-t * 58 * 4} /><path d="M0 -64v14M0 64v-14M-64 0h14M64 0h-14" stroke="#7df0d2" strokeWidth={4} /></g>; })}</g>
          {NS.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill={p < 0.5 ? '#fff' : '#000'} opacity={0.16} />)}
          <rect x={sx - 120} width={240} height={800} fill="url(#sc)" opacity={0.6} /><path d={`M${sx} 0V800`} stroke="#eaffff" strokeWidth={5} />
          <g transform="translate(1012 70)"><rect x={-44} y={-32} width={88} height={64} rx={8} fill="none" stroke="#dff4fc" strokeWidth={5} /><path d="M-20 0H20M0 -18V18" stroke="#dff4fc" strokeWidth={8} /></g></g>
        {[180, 550, 920].map((x) => <g key={x}><rect x={x - 46} y={-40} width={92} height={40} rx={7} fill="#93a8b4" /><rect x={x - 46} y={-40} width={92} height={10} rx={5} fill="#dbe7ed" /></g>)}</g>
      <path d="M1330 1080V700" stroke="none" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1330 + i * 6} y={930 + i * 26} width={470 - i * 50} height={16} rx={8} fill="#7fc4dd" opacity={0.1 + 0.03 * i} />)}
    </svg>
  );
};
