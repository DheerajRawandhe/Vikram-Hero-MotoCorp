// Illustrated "photo of the two of us" used on the home page and the sample
// page. Real photos are uploaded by the admin; this is only a stand-in so the
// product can be shown before anyone has uploaded anything.
const skies = [
  ['#2b1b6b', '#c0479a', '#ffb066'],
  ['#14275e', '#6b4fd6', '#ff9a8b'],
  ['#1f1a52', '#d4577e', '#ffc477'],
  ['#0f2a56', '#3f7fd6', '#ffd08a'],
  ['#2a1450', '#9b4fd6', '#ff8fa3'],
];

export function demoPhoto(index = 0) {
  const [top, mid, low] = skies[index % skies.length];
  const stars = [
    [40, 30], [90, 60], [150, 24], [260, 40], [330, 28], [365, 70], [310, 90], [70, 100],
  ]
    .map(([x, y], i) => `<circle cx='${x}' cy='${y}' r='${i % 3 ? 1.2 : 1.8}' fill='#fff' opacity='${i % 2 ? 0.55 : 0.9}'/>`)
    .join('');

  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>` +
    `<defs>` +
    `<linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${top}'/><stop offset='.55' stop-color='${mid}'/><stop offset='1' stop-color='${low}'/></linearGradient>` +
    `<radialGradient id='sun' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='#fff6d6'/><stop offset='.35' stop-color='#ffd27a'/><stop offset='1' stop-color='#ffd27a' stop-opacity='0'/></radialGradient>` +
    `</defs>` +
    `<rect width='400' height='300' fill='url(#sky)'/>` +
    stars +
    `<circle cx='200' cy='168' r='96' fill='url(#sun)'/>` +
    `<circle cx='200' cy='168' r='30' fill='#fff1c9'/>` +
    `<path d='M0 300V190c50-20 90-10 140 4s90-18 140-8 80 4 120-6v120z' fill='#1a1240' opacity='.45'/>` +
    `<path d='M0 300V222c70-26 130-12 200-12s130-16 200 6v84z' fill='#120d2e'/>` +
    `<g fill='#0a0720' stroke='#0a0720' stroke-linecap='round'>` +
    `<circle cx='178' cy='158' r='10' stroke='none'/><path d='M163 214c0-34 6-46 15-46s15 12 15 46z' stroke='none'/>` +
    `<circle cx='216' cy='161' r='9.5' stroke='none'/><path d='M202 214c0-32 5-43 14-43s14 11 14 43z' stroke='none'/>` +
    `<path d='M187 176l20 2' stroke-width='7' fill='none'/>` +
    `</g>` +
    `<g fill='none' stroke='#0a0720' stroke-width='1.6' stroke-linecap='round' opacity='.7'>` +
    `<path d='M300 70q5-6 10 0q5-6 10 0'/><path d='M330 92q4-5 8 0q4-5 8 0'/><path d='M96 80q4-5 8 0q4-5 8 0'/>` +
    `</g></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
