// Original vector illustration, built from repeated engraving marks.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const scene = `<svg viewBox="0 0 660 420" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#da633d"/><stop offset="1" stop-color="#f5c580"/></linearGradient>
<linearGradient id="gold"><stop stop-color="#733a23"/><stop offset=".24" stop-color="#e6a449"/><stop offset=".55" stop-color="#fac977"/><stop offset=".77" stop-color="#bd692a"/><stop offset="1" stop-color="#74391e"/></linearGradient>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3" stitchTiles="stitch"/></filter>
<clipPath id="vista"><path d="M27 352Q121 323 143 202C192 -48 509 -38 567 191Q584 289 641 352Z"/></clipPath>
<g id="tree"><path fill="#193f3c" d="M0 0Q-3 -8 -1 -21Q-15 -22 -7 -76L0 -112Q8 -102 10 -53Q13 -24 2 -21L2 0Z"/><path d="M0 -16Q-7 -53 0 -103" stroke="#799282" fill="none"/></g>
<g id="arm" stroke="#422e20" stroke-width="2">
<path d="M-77 27C-50 99 -124 131 -105 206Q-99 227 -78 244L-55 223C-98 173 -29 113 -62 39Q-68 25 -77 27" fill="url(#gold)"/>
<path d="M-71 41C-48 110 -121 164 -85 217" stroke="#743f21" fill="none"/>
<path d="M-69 47C-44 110 -117 164 -80 217" stroke="#ffe3a3" fill="none"/>
<circle cx="-73" cy="33" r="9" fill="url(#gold)"/><circle cx="-73" cy="33" r="3"/>
${repeat(5,i=>`<path d="M-84 ${61+i*4}l34 1" stroke="#6e4229" stroke-width="3"/>`)}
</g>
<g id="leaf"><path d="M0 0Q-6 -20 -41 -28Q-25 -1 0 0" fill="#173d38"/><path d="M0 0L-35 -24" stroke="#a6ae84"/></g>
<g id="sprig"><path d="M0 0Q-26 -101 9 -173" fill="none" stroke="#244941" stroke-width="3"/>
${repeat(8,i=>`<g transform="translate(${.0025*(i*21-75)**2-12} ${-10-i*20})"><use href="#leaf" transform="rotate(${i*4})"/><use href="#leaf" transform="scale(-.85 1) rotate(${i*2+13}) translate(0 -5)"/></g>`)}
<use href="#leaf" transform="translate(6 -166) rotate(75)"/></g>
</defs>
<g clip-path="url(#vista)">
<rect x="40" y="5" width="600" height="350" fill="#f3dfbc"/>
<circle cx="361" cy="199" r="157" fill="url(#sun)"/>
${repeat(19,i=>`<path d="M87 ${119+i*10}h491" stroke="#fff4d9" opacity=".45" stroke-width="${.25+i*.065}"/>`)}
<path d="M45 255L140 221L170 232L228 196L245 203L295 158L366 195L448 136L576 224L639 257V358H45" fill="#b47452"/>
<path d="M40 273L201 235L288 255L368 232L448 223L531 174L660 254V355H40" fill="#65867c"/>
<path d="M30 265H650V360H30" fill="#ebcca0"/>
${repeat(34,i=>`<path d="M${65+(i*97%441)} ${268+i*2.4}h${32+i%4*29}" stroke="#a97650"/>`)}
<path d="M65 262L210 233L279 243L349 274L170 280ZM680 205L537 221L462 238L393 267L630 291Z" fill="#335e56"/>
<path d="M0 250Q187 277 305 350L633 276V366H0" fill="#183c39"/>
<rect width="660" height="400" opacity=".22" filter="url(#grain)" style="mix-blend-mode:multiply"/>
</g>
<g transform="translate(135 144)" fill="#f9dfad" stroke="#684729" stroke-width="1.4">
${repeat(6,i=>`<g transform="translate(${i*20} 0)"><path d="M0 31h16l-3 6L15 95h-15l3 -58Z"/><path d="M6 37L5 94M10 37L11 94M0 39H14" stroke-width=".8"/></g>`)}
<path d="M-7 31H124V21L58 -4L-7 21ZM5 18L58 1L111 18Z" fill-rule="evenodd"/><path d="M-7 22H124M-6 27H124M-4 95H120M-10 99H126M-14 103H130" stroke-width="3"/>
</g>
<path d="M74 315L95 257L119 251L128 239L223 235L249 269Z" fill="#335e56"/><use href="#tree" transform="translate(125 262) scale(.88)"/><use href="#tree" transform="translate(106 268) scale(.64)"/>
<use href="#tree" transform="translate(529 288) scale(1.12)"/><use href="#tree" transform="translate(552 296) scale(.78)"/>
<g transform="translate(364 21) rotate(11 0 173) scale(1.14)">
<use href="#arm"/><use href="#arm" transform="scale(-1 1)"/>
<rect x="-97" y="66" width="194" height="11" rx="5" stroke="#492d1a" stroke-width="2" fill="#a85f2b"/>
<path d="M-94 69H94" stroke="#ffdc88" stroke-width="2"/>
<path d="M-99 198Q0 235 99 198C112 322 -112 322 -99 198" stroke="#4e2b19" stroke-width="4" fill="url(#gold)"/>
<path d="M-96 204Q0 240 96 204Q0 343 -96 204" fill="#6f351e"/>
${repeat(5,i=>`<path d="M-94 ${207+i*3}Q0 ${247+i*14} 94 ${207+i*3}" fill="none" stroke="#edac58"/>`)}
${repeat(9,i=>`<path d="M${(i-4)*11} 66L${(i-4)*6} 244" stroke="#51341c" stroke-width="1.5"/><rect x="${(i-4)*11-3}" y="62" width="6" height="18" rx="2" fill="url(#gold)" stroke="#48321b"/>`)}
<rect x="-35" y="241" width="70" height="6" rx="2" fill="#f8c16b" stroke="#502f20"/>
<path d="M0 254l7 8 -7 8 -7 -8Z" fill="#ffdb80"/>
</g>
<use href="#sprig" transform="translate(244 360) rotate(-48) scale(.79)"/>
<use href="#sprig" transform="translate(198 357) rotate(-76) scale(.68)"/>
<use href="#sprig" transform="translate(444 359) rotate(50) scale(.91)"/>
<use href="#sprig" transform="translate(503 354) rotate(73) scale(.72)"/>
<path d="M67 358Q292 349 620 358M154 365H552M234 373H454" fill="none" stroke="#1d413d" stroke-width="2"/>
${[[155,98],[198,64],[528,90],[558,135],[103,134],[578,232],[68,271]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${.55+i%3*.28})" d="M0 -14Q1 -1 10 0Q1 1 0 14Q-1 1 -10 0Q-1 -1 0 -14" fill="#a06129"/>`).join('')}
<path d="M224 115q11 0 16 8q4 -10 15 -12M247 91q7 0 11 6q3 -6 11 -9M463 142q7 -2 13 4q4 -9 13 -9" fill="none" stroke="#3c3e2d" stroke-width="2"/>
</svg>`;
