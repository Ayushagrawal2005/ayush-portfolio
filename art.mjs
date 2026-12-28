const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');

const paths = {
  star: 'M47 4 Q51 -3 55 4 L65 28 Q67 34 75 38 L96 46 Q103 49 96 54 L74 62 Q66 65 63 74 L54 97 Q50 104 46 97 L36 73 Q34 67 26 63 L5 54 Q-2 50 5 46 L27 37 Q34 34 37 26 Z',
  bolt: 'M62 4 Q68 -2 66 7 L58 36 Q56 46 66 50 L77 54 Q83 57 77 63 L26 119 Q20 125 23 115 L31 88 Q34 75 23 71 L10 67 Q4 65 10 59 Z',
};

export function ornament(type) {
  const star = type === 'star',
    edge = type + '-edge';
  return `<svg aria-hidden="true" class="ornament ${type}" viewBox="${star ? '-3 -4 112 112' : '-3 -3 90 130'}">
    <defs>
      <linearGradient id="${edge}" x1="0" y1="0" x2="${star ? '.28' : '.5'}" y2="1">
        ${['#181818', '#c7cad7', '#7726ec', '#322978', '#e2dec4', '#111', '#938fa2', '#3c4047', '#e2e1ce', '#171717', '#bca0f9', '#f4f4f6', '#302c36'].map((c, i) => `<stop offset="${i / 12}" stop-color="${c}"/>`).join('')}
      </linearGradient>
      <linearGradient id="${edge}-face" x2="1" y2=".35"><stop stop-color="#0d0c10"/><stop offset=".45" stop-color="#040406"/><stop offset="1" stop-color="#101013"/></linearGradient>
      <path id="${type}-shape" d="${paths[type]}"/>
    </defs>
    ${repeat(8, (i) => `<use href="#${type}-shape" x="${(star ? 1 : -1) * (7 - i) * 0.95}" y="${(7 - i) * 0.35}" fill="url(#${edge})" stroke="url(#${edge})" stroke-width="1.7"/>`)}
    <use href="#${type}-shape" fill="url(#${edge}-face)" stroke="#272628" stroke-width="1"/>
  </svg>`;
}

const icons = {
  email: '<rect x="2" y="4.5" width="20" height="15" rx="2.2"/><path d="m3 6 9 7 9-7"/>',
  phone:
    '<path d="M6 2.7H4q-2 0-2 2.5C3.5 16 10 21 18.5 22q3 0 3-2v-3q0-1.2-1-1.5l-4.1-1.4q-.9-.4-1.6.5L13 16.5a15 15 0 0 1-6-6L9 8.6q.7-.6.3-1.5L7.6 3.7Q7.3 2.7 6 2.7Z"/>',
  github:
    '<path d="M9 21c-4 .9-4-2-6-2.5M15.5 22v-3.4a3.2 3.2 0 0 0-1-2.5c3-.4 6.3-1.6 6.3-6a5.3 5.3 0 0 0-1.4-3.8c.5-1.6.4-3-.1-4-1.5-.1-3.1.8-4.2 1.6a14 14 0 0 0-6.3 0C7.9 3 5.7 2 4.6 2.3a6 6 0 0 0 0 4 5.2 5.2 0 0 0-1.5 3.8c0 4.4 3.2 5.6 6.3 6a3.4 3.4 0 0 0-1 2.5V22"/>',
  linkedin:
    '<rect x="2" y="2" width="20" height="20" rx="4"/><path d="M7 10v7m0-10h.02M11 17v-7m0 3.1c0-4.2 6-4.4 6 0V17" stroke-width="2.2"/>',
  code: '<path d="m7 7-5 5 5 5m10 0 5-5-5-5m-3-14L10 21"/>',
  school: '<path d="m1 9 11-5 11 5-11 5L1 9Zm4 2v6q7 5 14 0v-6m3-1v7"/>',
  data: '<ellipse cx="12" cy="5.5" rx="8" ry="3.5"/><path d="M4 5.5v13a8 3.5 0 0 0 16 0v-13M4 12a8 3.5 0 0 0 16 0"/>',
  cloud: '<path d="M6 19a5 5 0 1 1 0-10 7 7 0 0 1 13 1 4.5 4.5 0 1 1 0 9Z"/>',
  arrow: '<path d="M5 19 19 5M6 5h13v13"/>',
};
export function icon(type) {
  return `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none">${icons[type]}</svg>`;
}

// Artwork is rendered once per build and shared by all pages.
export const art = {
  wave: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
    <defs><linearGradient id="a" x2=".9" y2=".85"><stop stop-color="#f7e4ff"/><stop offset=".26" stop-color="#9665fa"/><stop offset=".58" stop-color="#4c20b9"/><stop offset=".77" stop-color="#e3bbff"/><stop offset="1" stop-color="#6834dc"/></linearGradient></defs>
    <g stroke="url(#a)" fill="none" stroke-width="2.5">
    ${repeat(108, (i) => `<ellipse rx="235" ry="${94 + 24 * Math.sin(i / 18)}" cx="300" cy="300" transform="rotate(${i * 1.68} 300 300) translate(${28 * Math.cos(i / 9)} ${28 * Math.sin(i / 9)})"/>`)}
    </g></svg>`,
  tower: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 940" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky" x2=".5" y2=".8"><stop stop-color="#fff"/><stop offset=".49" stop-color="#bdbdbd"/><stop offset="1" stop-color="#252525"/></linearGradient>
    <linearGradient id="glass"><stop stop-color="#282828"/><stop offset=".8" stop-color="#070707"/><stop offset="1" stop-color="#202020"/></linearGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="7"/></filter></defs>
    <rect width="900" height="940" fill="url(#sky)"/>
    <g filter="url(#blur)"><path d="M80 740V310l180-74 133 98V800M300 770V120l90-36 110 50v690" fill="url(#glass)"/>
    ${repeat(28, (i) => `<path d="M80 ${320 + i * 16}l180 -74 135 100" fill="none" stroke="#777" stroke-width="3"/>`)}</g>
    <path d="M226 563 920 183V940H226Z" fill="#050505"/>
    ${repeat(50, (i) => `<path d="M226 ${565 + i * 11}L920 ${190 + i * 16}" fill="none" stroke="#303030" stroke-width="3"/>`)}
    <path d="M135 493 920 96v170L286 579Z" fill="url(#glass)"/></svg>`,
  tunnel: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="metal"><stop stop-color="#161616"/><stop offset=".54" stop-color="#ddd"/><stop offset="1" stop-color="#333"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="13 2"/></filter></defs>
    <rect width="800" height="1000" fill="#191919"/><g filter="url(#blur)" transform="rotate(-7 400 500)">
    ${repeat(40, (i) => `<rect x="${80 - i * 22}" y="${390 - i * 27}" width="${40 + i * 62}" height="${78 + 55 * i}" stroke="url(#metal)" stroke-width="${5 + i * 0.55}" fill="none" rx="${30 + i * 6}"/>`)}
    <path d="M-60 82h990v23H-60zm0 49h990v8H-60Z" fill="#fafafa"/></g></svg>`,
};
