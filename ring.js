// shared webring nav
const RING = [
  'index.html',
  'warez.html',
  'phreak.html',
  'bbs.html',
  'wrestling.html',
  'recipes.html',
  'goth.html',
  'pokemon.html',
  'cats.html',
  'y2k.html',
  'anime.html',
  'dino.html',
  'skate.html',
  'mlm.html'
];
(function(){
  const here = location.pathname.split('/').pop() || 'index.html';
  const i = Math.max(0, RING.indexOf(here));
  const prev = RING[(i - 1 + RING.length) % RING.length];
  const next = RING[(i + 1) % RING.length];
  const rand = () => { let r; do { r = RING[Math.floor(Math.random()*RING.length)]; } while (r===here); return r; };
  const set = (id, href) => { const el = document.getElementById(id); if (el) el.href = href; };
  set('prev', prev);
  set('next', next);
  const r = document.getElementById('rand');
  if (r) r.onclick = e => { e.preventDefault(); location.href = rand(); };
})();
