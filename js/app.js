/* Houdini Pets single-page store. Routes live in location.hash (#dogs, #c-dog-food, #p-<id> ...). */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('hp-' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hp-' + k, JSON.stringify(v)); } catch {} }
};

/* ---------- icons ---------- */
const IC = {
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  bowl: 'M3 11h18a9 9 0 0 1-18 0z M7 7c1-1.5 2-1.5 3 0 M13 6c1-1.5 2-1.5 3 0',
  bone: 'M8 8l8 8 M5.5 4a2.5 2.5 0 0 0-1.5 4.5A2.5 2.5 0 0 0 8 10l6 6a2.5 2.5 0 0 0 1.5 4A2.5 2.5 0 0 0 20 18.5a2.5 2.5 0 0 0-2-4.5l-6-6a2.5 2.5 0 0 0-4-1.5A2.5 2.5 0 0 0 5.5 4z',
  leash: 'M4 20c3-3 4-7 4-10a4 4 0 1 1 8 0c0 2-1 3-3 4 M16 10h4v4',
  ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M4 8c4 1 6 5 5 12 M20 16c-4-1-6-5-5-12',
  bed: 'M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6 M3 15h18 M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2',
  shirt: 'M8 4l-5 3 2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z',
  brush: 'M4 20l7-7 M10 14l-2-2 7-7a2.8 2.8 0 0 1 4 4l-7 7z M14 6l4 4',
  plus: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z M12 8v8 M8 12h8',
  crate: 'M3 7h18v13H3z M3 7l3-3h12l3 3 M8 7v13 M12 7v13 M16 7v13',
  cone: 'M12 3 6 20h12z M8.5 13h7 M10 8h4 M4 20h16',
  spray: 'M9 9h6v12H9z M10 9V6h4v3 M14 4h3 M18 2v1 M19 5h1',
  snow: 'M12 2v20 M3.3 7l17.4 10 M20.7 7 3.3 17 M9 4l3 2 3-2 M9 20l3-2 3 2',
  gift: 'M3 9h18v4H3z M5 13v8h14v-8 M12 9v12 M12 9c-2-4-6-4-6-1s4 1 6 1c2 0 6 2 6-1s-4-3-6 1',
  fish: 'M2 12c4-6 12-6 16 0-4 6-12 6-16 0z M18 12l4-4v8z M7 11h.01',
  litter: 'M3 10h18l-2 9H5z M7 10V7 M17 10V7 M8 14h.01 M12 15h.01 M16 14h.01',
  yarn: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M5 9c5 0 10 3 13 8 M4 13c5 0 8 3 10 7 M9 3.5c4 3 6 7 6 11',
  tree: 'M7 21h10 M12 21V8 M5 8h14 M7 8V4h10v4 M9 14h6',
  paw: 'M12 13c-3 0-5 3-5 5s2 3 5 2c3 1 5 0 5-2s-2-5-5-5z M5 9.5a1.5 2 0 1 0 3 0 1.5 2 0 1 0-3 0z M8.5 5.5a1.5 2 0 1 0 3 0 1.5 2 0 1 0-3 0z M12.5 5.5a1.5 2 0 1 0 3 0 1.5 2 0 1 0-3 0z M16 9.5a1.5 2 0 1 0 3 0 1.5 2 0 1 0-3 0z',
  dog: 'M5 9l2-5 3 3h4l3-3 2 5v5a7 7 0 0 1-14 0z M10 12h.01 M14 12h.01 M11 16h2',
  cat: 'M5 4l3 4h8l3-4v9a7 7 0 0 1-14 0z M10 12h.01 M14 12h.01 M11 15l1 1 1-1',
  rabbit: 'M9 3c-1 3 0 6 1 7 M15 3c1 3 0 6-1 7 M6 15a6 5 0 1 0 12 0 6 5 0 1 0-12 0 M10 15h.01 M14 15h.01',
  play: 'M8 5v14l11-7z',
  photo: 'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M15 9h.01',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-4-4',
  heart: 'M12 20s-7-4.5-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.5-9 9-9 9z',
  bag: 'M5 8h14l-1 12H6z M9 8V6a3 3 0 0 1 6 0v2',
  user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21c1-4 4-6 8-6s7 2 8 6',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6 6 18',
  home: 'M3 11l9-7 9 7v9h-6v-6H9v6H3z',
  grid: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
  tag: 'M3 12V4h8l10 10-8 8z M7.5 7.5h.01',
  spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z M12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  truck: 'M2 6h12v10H2z M14 10h4l3 3v3h-7 M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  ret: 'M4 12a8 8 0 1 0 3-6 M4 4v4h4',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M9 12l2 2 4-4',
  chat: 'M4 5h16v11H8l-4 4z',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  filter: 'M4 6h16 M7 12h10 M10 18h4',
  ig: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M17.5 6.5h.01',
  yt: 'M3 7c0-2 1-3 3-3h12c2 0 3 1 3 3v10c0 2-1 3-3 3H6c-2 0-3-1-3-3z M10 9v6l5-3z',
  li: 'M4 4h16v16H4z M8 10v6 M8 7h.01 M12 16v-6 M12 13c0-2 4-3 4 0v3',
  fb: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z'
};
const icon = (k, cls = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${cls}"><path d="${IC[k] || IC.paw}"/></svg>`;
const ph = (label, ic = 'paw', tint = 0, extra = '') => `<div class="ph t${tint % 5} ${extra}"><div class="in">${icon(ic)}<span>${esc(label)}</span></div></div>`;

/* ---------- catalogue ---------- */
const BRAND = Object.fromEntries(BRANDS.map(b => [b.slug, b]));
const GROUPS = [], SUBS = {}, P = [], PID = {};
let tintN = 0;
CATALOGUE.forEach(({ pet, label }) => {
  const petGroups = CATALOGUE.find(c => c.pet === pet).groups;
  petGroups.forEach(([gslug, gname, gicon, gbrands, subs]) => {
    const g = { slug: gslug, name: gname, icon: gicon, pet, petLabel: label, subs: [] };
    GROUPS.push(g);
    subs.forEach(([sslug, sname, lines], si) => {
      const s = { slug: sslug, name: sname, group: g, pet };
      g.subs.push(s); SUBS[sslug] = s;
      lines.forEach((ln, i) => {
        const [name, price, mrp, badge, vk] = ln.split(';');
        let id = slug((pet === 'cats' ? 'cat ' : '') + name);
        while (PID[id]) id += '-2';
        const p = { id, name, price: +price, mrp: +mrp || 0, badge: badge || '', vk: vk || '', brand: gbrands[(i + si) % gbrands.length], sub: s, group: g, pet, icon: gicon, tint: tintN++ % 5, n: P.length };
        P.push(p); PID[id] = p;
      });
    });
  });
});
const SVC = Object.fromEntries(SERVICES.map(s => [s.id, s]));
const offPct = p => p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
const vprice = (p, v) => { const m = (VARIANTS[p.vk] || [])[v]?.[1] || 1; return m === 1 ? p.price : Math.round(p.price * m / 10) * 10 - 1; };
const vmrp = (p, v) => { const m = (VARIANTS[p.vk] || [])[v]?.[1] || 1; return p.mrp ? (m === 1 ? p.mrp : Math.round(p.mrp * m / 10) * 10 - 1) : 0; };
const vname = (p, v) => (VARIANTS[p.vk] || [])[v]?.[0] || '';
const groupOf = s => GROUPS.find(g => g.slug === s);
const byPet = pet => P.filter(p => p.pet === pet);
const isTreat = p => /treats/.test(p.group.slug);

/* ---------- state: cart, wishlist, recent, pincode ---------- */
let cart = store.get('cart', []).filter(l => PID[l.id] || SVC[l.id]);
let wish = store.get('wish', []).filter(id => PID[id]);
let recent = store.get('recent', []).filter(id => PID[id]);
let pincode = store.get('pin', '');
const saveCart = () => { store.set('cart', cart); paintCounts(); };
const saveWish = () => { store.set('wish', wish); paintCounts(); };
const lineItem = l => SVC[l.id] ? { name: SVC[l.id].name, price: SVC[l.id].price, icon: SVC[l.id].icon, tint: 2, meta: 'Service, booked on request' } :
  (p => ({ name: p.name, price: vprice(p, l.v), mrp: vmrp(p, l.v), icon: p.icon, tint: p.tint, meta: [BRAND[p.brand].name, vname(p, l.v)].filter(Boolean).join(' · '), p }))(PID[l.id]);
const cartTotal = () => cart.reduce((t, l) => t + lineItem(l).price * l.q, 0);
const cartCount = () => cart.reduce((t, l) => t + l.q, 0);
function addToCart(id, v = 0, q = 1) {
  const l = cart.find(x => x.id === id && x.v === v);
  l ? l.q += q : cart.push({ id, v, q });
  saveCart(); toast('Added to your bag'); paintCart();
}
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(x => x !== id) : [id, ...wish];
  saveWish();
  $$(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle('on', wish.includes(id)); b.setAttribute('aria-pressed', wish.includes(id)); });
  toast(wish.includes(id) ? 'Saved to your wishlist' : 'Removed from your wishlist');
  if (route().name === 'wishlist') render();
}
let tT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 1800); }
function paintCounts() {
  $$('[data-count=cart]').forEach(e => e.textContent = cartCount() || '');
  $$('[data-count=wish]').forEach(e => e.textContent = wish.length || '');
}
const FREE = 999;

/* ---------- cards ---------- */
function card(p, opts = {}) {
  const off = offPct(p), on = wish.includes(p.id);
  const badge = p.badge ? `<span class="badge">${esc(p.badge)}</span>` : off >= 10 ? `<span class="badge off">${off}% OFF</span>` : '';
  return `<article class="card">
    <a href="#p-${p.id}" aria-label="${esc(p.name)}" style="position:relative;display:block">${badge}${ph(p.name, p.icon, p.tint)}</a>
    <button class="heart ${on ? 'on' : ''}" data-wish="${p.id}" aria-pressed="${on}" aria-label="Save ${esc(p.name)} to wishlist">${icon('heart')}</button>
    <a class="brand" href="#b-${p.brand}">${esc(BRAND[p.brand].name)}</a>
    <h3><a href="#p-${p.id}">${esc(p.name)}${p.vk && !['size', 'bed', 'gift'].includes(p.vk) ? ', ' + esc(vname(p, 0)) : ''}</a></h3>
    <div class="price"><b>${inr(p.price)}</b>${p.mrp ? `<s>${inr(p.mrp)}</s><em>${off}% off</em>` : ''}</div>
    ${opts.add ? `<button class="add" data-add="${p.id}">Add to bag</button>` : ''}
  </article>`;
}
function svcCard(s) {
  return `<article class="card">
    <a href="#spa-${s.id}" style="position:relative;display:block"><span class="badge">${esc(s.badge)}</span>${ph(s.name, s.icon, 2)}<span class="book">BOOK A SLOT</span></a>
    <span class="brand">Houdini Spa & Vet</span>
    <h3><a href="#spa-${s.id}">${esc(s.name)}</a></h3>
    <div class="price"><b>${s.from ? 'From ' : ''}${inr(s.price)}</b><small>per visit</small></div>
  </article>`;
}
const rail = (items, fn = card) => `<div class="scroll rail" tabindex="0">${items.map(x => fn(x)).join('')}</div>`;
const railNav = id => `<div style="display:flex;gap:8px" class="only-d"><button class="ib" data-rail="${id}" data-dir="-1" aria-label="Scroll back" style="border:1.5px solid var(--line)"><svg viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="${IC.arrow}"/></svg></button><button class="ib" data-rail="${id}" data-dir="1" aria-label="Scroll forward" style="border:1.5px solid var(--line)">${icon('arrow')}</button></div>`;
const secHead = (title, sub = '', right = '') => `<div class="sec-head"><div><h2 class="h2">${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${right}</div>`;
const faqList = list => list.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

/* ---------- chrome: header, menus, footer ---------- */
const OWN = ['houdini', 'houdini-kitchen', 'houdini-bites', 'meowdini'];
function megaFor(pet) {
  const gs = GROUPS.filter(g => g.pet === pet);
  return `<div class="mega"><div class="wrap">${gs.map(g => `<div><h4><a href="#c-${g.slug}">${esc(g.name)}</a></h4>${g.subs.length > 1 ? `<ul>${g.subs.map(s => `<li><a href="#s-${s.slug}">${esc(s.name)}</a></li>`).join('')}<li><a href="#c-${g.slug}"><b>All ${esc(g.name)}</b></a></li></ul>` : ''}</div>`).join('')}</div></div>`;
}
function chrome() {
  $('#promo').innerHTML = `<div class="wrap prow"><div class="pl only-d"><a href="#adopt">Adopt <span class="new">NEW</span></a><a href="#stores">${icon('pin', 'sr')}Store Locator</a><a href="#track">${icon('truck', 'sr')}Track Order</a></div><span class="pr">Buy 4, get 1 free on all <a href="#b-houdini-bites">Houdini Bites</a> treats</span></div>`;
  $('#header').innerHTML = `
  <div class="wrap hbar">
    <button class="ib only-m" data-open="menu" aria-label="Open menu">${icon('menu')}</button>
    <a href="#home" class="logo" aria-label="Houdini Pets home"><i><svg viewBox="0 0 24 24"><path d="${IC.paw}"/></svg></i><span><b>Houdini</b> Pets</span></a>
    <button class="searchbox" data-open="search">${icon('search')}<span>Search for sweaters</span></button>
    <button class="ib only-m" data-open="search" aria-label="Search">${icon('search')}</button>
    <button class="hact only-d" data-open="pin">${icon('pin')}<span>Location<b data-pin>${pincode ? esc(pincode) : 'Add pincode'}</b></span></button>
    <a class="hact" href="#wishlist" aria-label="Wishlist">${icon('heart')}<span class="only-d">Wishlist</span><span class="count" data-count="wish"></span></a>
    <button class="hact" data-open="cart" aria-label="Open cart">${icon('bag')}<span class="only-d">Cart</span><span class="count" data-count="cart"></span></button>
    <a class="btn sm login only-d" href="#account">Login / Sign up</a>
  </div>
  <button class="mpin only-m" data-open="pin">${icon('pin', 'sr')}Deliver to <b data-pin>${pincode ? esc(pincode) : 'Add pincode'}</b></button>
  <nav class="main only-d" aria-label="Main"><ul class="wrap">
    <li><a href="#dogs" data-nav="dogs">Dogs <i class="car"></i></a>${megaFor('dogs')}</li>
    <li><a href="#cats" data-nav="cats">Cats <i class="car"></i></a>${megaFor('cats')}</li>
    <li><a href="#brands" data-nav="brands">Brands <i class="car"></i></a><div class="mega"><div class="wrap" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[0, 1, 2, 3].map(c => `<ul>${BRANDS.filter((_, i) => i % 4 === c).map(b => `<li><a href="#b-${b.slug}">${esc(b.name)}</a></li>`).join('')}</ul>`).join('')}</div></div></li>
    <li><a href="#hub" data-nav="hub">Hub <i class="car"></i></a><div class="mega"><div class="wrap" style="grid-template-columns:repeat(4,minmax(0,1fr))"><ul><li><a href="#adopt">Adopt a Pet</a></li><li><a href="#foundation">Houdini Foundation</a></li></ul><ul><li><a href="#learn">Learn with Houdini</a></li><li><a href="#birthday-club">Birthday Club</a></li></ul><ul><li><a href="#stores">Store & Spa Locator</a></li><li><a href="#about">About Us</a></li></ul><ul><li><a href="#hub"><b>All of Houdini Hub</b></a></li></ul></div></div></li>
    <li><a href="#spa" data-nav="spa">Spa <span class="new">NEW</span></a></li>
    <li><a href="#offers" data-nav="offers">Offer Zone <span class="otag">40% OFF</span></a></li>
    <li><a href="#franchise" data-nav="franchise">Become a Franchisee</a></li>
    <li class="nbr"><a href="#b-houdini">Houdini</a><a href="#b-houdini-bites">Houdini Bites</a><a href="#b-meowdini">Meowdini</a></li>
  </ul></nav>`;

  const accPet = pet => GROUPS.filter(g => g.pet === pet).map(g => g.subs.length > 1
    ? `<div class="acc"><button>${esc(g.name)}</button><div class="panel">${g.subs.map(s => `<a class="sl" href="#s-${s.slug}">${esc(s.name)}</a>`).join('')}<a class="sl" href="#c-${g.slug}"><b>All ${esc(g.name)}</b></a></div></div>`
    : `<div class="acc"><a href="#c-${g.slug}">${esc(g.name)}</a></div>`).join('');
  $('#menu').innerHTML = `<div class="dh"><a href="#home" class="logo"><i><svg viewBox="0 0 24 24"><path d="${IC.paw}"/></svg></i><span><b>Houdini</b> Pets</span></a><button class="ib" data-close aria-label="Close menu">${icon('close')}</button></div>
  <div class="db">
    <div class="acc"><button>Dogs</button><div class="panel">${accPet('dogs')}<a class="sl" href="#dogs"><b>Shop all dogs</b></a></div></div>
    <div class="acc"><button>Cats</button><div class="panel">${accPet('cats')}<a class="sl" href="#cats"><b>Shop all cats</b></a></div></div>
    <div class="acc"><button>Shop by Brand</button><div class="panel">${BRANDS.map(b => `<a class="sl" href="#b-${b.slug}">${esc(b.name)}</a>`).join('')}<a class="sl" href="#brands"><b>All brands A to Z</b></a></div></div>
    <div class="dlinks">
      <a href="#offers">Offer Zone</a><a href="#spa">Spa & Vet at Home</a><a href="#new">Winter '26 New</a><a href="#adopt">Adopt a Pet <span class="new">NEW</span></a>
      <a href="#hub">Houdini Hub</a><a href="#stores">Store Locator</a><a href="#track">Track Order</a><a href="#account">Login or sign up</a><a href="#contact">Contact us</a>
    </div>
  </div>`;

  $('#bnav').innerHTML = `<a href="#home" data-b="home">${icon('home')}Home</a><button data-open="menu">${icon('grid')}Category</button><a href="#offers" data-b="offers">${icon('tag')}Offer Zone</a><a href="#hub" data-b="hub">${icon('spark')}Hub</a><a href="#account" data-b="account">${icon('user')}Account</a>`;

  const own = OWN.map(s => `<li><a href="#b-${s}">${esc(BRAND[s].name)}</a></li>`).join('');
  const pops = ['Dog food:c-dog-food', 'Cat food:c-cat-food', 'Puppy food:s-puppy-food', 'Harnesses:s-harnesses', 'Collars:s-collars', 'Leashes:s-leashes', 'Dog beds:s-beds', 'Dog toys:c-dog-toys', 'Chew toys:s-chew-toys', 'Interactive toys:s-interactive-toys', 'Dog treats:c-dog-treats', 'Cat treats:c-cat-treats', 'Dog sweaters:s-sweaters', 'Dog jackets:s-jackets', 'Bandanas:s-bow-ties', 'Dog bowls:s-bowls', 'Cat litter:s-litter', 'Cat trees:s-trees-scratchers', 'Cat toys:c-cat-toys', 'Shampoo:s-shampoo', 'Tick shampoo:s-tick-flea', 'Brushes & combs:s-brushes-combs', 'Crates & carriers:s-crates-carriers', 'Name tags:s-personalised', 'Pet mats:s-mats', 'Gift cards:c-dog-gift-cards', 'Offers:offers', 'Spa near me:spa', 'Pet store near me:stores'];
  $('#footer').innerHTML = `<div class="wrap">
    <div class="fgrid">
      <div><h5>Shop by pet</h5><ul><li><a href="#dogs">Dogs</a></li><li><a href="#cats">Cats</a></li><li><a href="#puppies">Puppies</a></li><li><a href="#kittens">Kittens</a></li><li><a href="#small-animals">Small Animals</a></li></ul></div>
      <div><h5>Customer care</h5><ul><li><a href="#track">Track Your Order</a></li><li><a href="#contact">Contact Us</a></li><li><a href="#returns">Return & Exchange</a></li><li><a href="#shipping">Shipping & Delivery</a></li><li><a href="#privacy">Privacy Policy</a></li><li><a href="#terms">Terms of Use</a></li><li><a href="#faq">FAQs</a></li><li><a href="#franchise">Houdini Franchise</a></li></ul></div>
      <div><h5>House of Houdini</h5><ul>${own}<li><a href="#brands">All brands</a></li></ul></div>
      <div><h5>The world of Houdini</h5><ul><li><a href="#about">About Us</a></li><li><a href="#stores">Store Locator</a></li><li><a href="#hub">Houdini App</a></li><li><a href="#spa">Houdini Spa <span class="new">NEW</span></a></li><li><a href="#birthday-club">Birthday Club</a></li><li><a href="#adopt">Adopt a Pet <span class="new">NEW</span></a></li><li><a href="#foundation">Houdini Foundation</a></li><li><a href="#learn">Community & Blog</a></li></ul></div>
      <div class="fjoin"><h5>Join the family</h5><p>Care tips, new arrivals and members-only offers in your inbox.</p>
        <form class="news" data-form="news"><input type="email" id="f-news" required placeholder="Enter your email" aria-label="Email"><button class="btn">Subscribe</button></form>
        <p class="ok" data-ok="news" hidden style="color:var(--mustard);margin-top:10px">Thanks. Sign-ups start working once the store goes live.</p></div>
    </div>
  </div>
  <div class="perks wrap">
    <div class="perk"><b>Free shipping</b><span>On all orders above ₹999</span></div>
    <div class="perk"><b>Free returns</b><span>Within 7 days</span></div>
    <div class="perk"><b>Best deals</b><span>On pet care products</span></div>
    <div class="perk"><b>Customer care</b><span>Mon to Sat, 10 AM to 7 PM</span></div>
  </div>
  <div class="wrap">
    <div class="pop"><h5>Popular searches</h5><p>${pops.map(x => { const [t, h] = x.split(':'); return `<a href="#${h}">${esc(t)}</a>`; }).join('<i>|</i>')}</p>
      <h5>Shop by breed</h5><p>${BREEDS.map(b => `<a href="#breed-${slug(b)}">${esc(b)}</a>`).join('<i>|</i>')}</p></div>
    <div class="fbottom"><div><b>Head office address</b><p>Your registered office address goes here.</p></div>
      <div><b>Download the Houdini Pets app</b><div class="appbtns"><a href="#hub" class="appbtn">${icon('phone', 'sr')}App Store</a><a href="#hub" class="appbtn">${icon('phone', 'sr')}Google Play</a></div></div>
      <div><b>Follow us on</b><div class="social"><a href="#home" aria-label="Instagram">${icon('ig')}</a><a href="#home" aria-label="YouTube">${icon('yt')}</a><a href="#home" aria-label="LinkedIn">${icon('li')}</a><a href="#home" aria-label="Facebook">${icon('fb')}</a></div></div></div>
  </div>
  <div class="copy">© 2026 Houdini Pets. All rights reserved.</div>
  <div id="fseo"></div>`;
  paintCounts();
}

/* ---------- cart drawer ---------- */
function shipBar(t) {
  const left = FREE - t;
  return `<div class="ship">${left > 0 ? `Add <b>${inr(left)}</b> more for free shipping` : `<b>You've unlocked free shipping</b>`}<div class="bar"><i style="width:${Math.min(100, t / FREE * 100)}%"></i></div></div>`;
}
function lineHTML(l, i) {
  const it = lineItem(l);
  return `<div class="line">${ph(it.name, it.icon, it.tint)}<div><h4>${it.p ? `<a href="#p-${l.id}">${esc(it.name)}</a>` : esc(it.name)}</h4><div class="meta">${esc(it.meta)}</div>
    <div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div><b>${inr(it.price * l.q)}</b></div>
    <button class="rm" data-rm="${i}">Remove</button></div></div>`;
}
function paintCart() {
  const t = cartTotal();
  $('#cart').innerHTML = `<div class="dh"><h3>My bag (${cartCount()})</h3><button class="ib" data-close aria-label="Close bag">${icon('close')}</button></div>
  <div class="db">${cart.length ? shipBar(t) + cart.map(lineHTML).join('') : `<div class="empty" style="margin-top:20px">${icon('bag', 'big')}<p><b>Your bag is empty.</b></p><p class="muted">Add a few things they'll love.</p><a class="btn" href="#home" data-close>Continue shopping</a></div>`}</div>
  ${cart.length ? `<div class="sum"><form class="coupon" data-form="dcoupon"><input id="f-dcoupon" placeholder="Apply coupon" aria-label="Coupon code"><button class="btn ghost sm">Apply</button></form><p class="ok muted" data-ok="dcoupon" hidden style="font-size:13.5px;margin:-4px 0 0">No coupons are set up yet.</p><div><span>Subtotal</span><b>${inr(t)}</b></div><div class="muted" style="font-size:14px"><span>Shipping</span><span>${t >= FREE ? 'Free' : inr(79)}</span></div><a class="btn block" href="#cart" data-close>View bag and check out</a><p class="givenote">${icon('heart', 'sr')}<span><b>Your purchase makes a difference.</b> Part of every order helps the <a href="#foundation" data-close>Houdini Foundation</a> feed street animals.</span></p></div>` : ''}`;
  if (route().name === 'cart') render();
}

/* ---------- search ---------- */
function paintSearch(q) {
  const res = $('#srch .res'); q = q.trim().toLowerCase();
  if (!q) {
    res.innerHTML = `<p class="kicker" style="margin:4px 0 14px">Popular right now</p><div class="chips">${['Dog food', 'Harness', 'Cat litter', 'Treats', 'Sweater', 'Bed', 'Shampoo', 'Scratching post'].map(t => `<button class="chip" data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <p class="kicker" style="margin:30px 0 14px">Categories</p><div class="chips">${GROUPS.slice(0, 10).map(g => `<a class="chip" style="display:inline-flex;align-items:center" href="#c-${g.slug}">${esc(g.petLabel)}: ${esc(g.name)}</a>`).join('')}</div>`;
    return;
  }
  const words = q.split(/\s+/);
  const hits = P.filter(p => { const h = `${p.name} ${BRAND[p.brand].name} ${p.sub.name} ${p.group.name} ${p.pet}`.toLowerCase(); return words.every(w => h.includes(w.replace(/s$/, ''))); });
  const subs = Object.values(SUBS).filter(s => s.name.toLowerCase().includes(q.replace(/s$/, ''))).slice(0, 6);
  res.innerHTML = (subs.length ? `<div class="chips" style="margin-bottom:20px">${subs.map(s => `<a class="chip" style="display:inline-flex;align-items:center" href="#s-${s.slug}">${esc(s.group.petLabel)}: ${esc(s.name)}</a>`).join('')}</div>` : '') +
    (hits.length ? `<p class="muted" style="margin:0 0 16px">${hits.length} result${hits.length > 1 ? 's' : ''} for “${esc(q)}”</p><div class="grid g4">${hits.slice(0, 24).map(p => card(p)).join('')}</div>` : `<div class="empty"><p><b>Nothing matches “${esc(q)}”.</b></p><p class="muted">Try a shorter word, like “food” or “toy”.</p></div>`);
}

/* ---------- open / close layers ---------- */
function openLayer(id) {
  closeLayers();
  if (id === 'search') { $('#srch').classList.add('on'); paintSearch($('#q').value); setTimeout(() => $('#q').focus(), 30); return; }
  if (id === 'cart') paintCart();
  if (id === 'pin') { $('#pinsheet').innerHTML = `<div class="dh"><h3>Where should we deliver?</h3><button class="ib" data-close aria-label="Close">${icon('close')}</button></div><div class="db"><form class="form" data-form="pin"><label>Pincode<input id="f-pin" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required value="${esc(pincode)}" placeholder="6-digit pincode"></label><button class="btn block">Save pincode</button></form><p class="sample">We use this to show delivery dates.</p></div>`; id = 'pinsheet'; }
  $('#' + id).classList.add('on'); $('#scrim').classList.add('on');
}
function closeLayers() { $$('.drawer.on,.sheet.on,.srch.on').forEach(e => e.classList.remove('on')); $('#scrim').classList.remove('on'); }

/* ---------- views ---------- */
const pick = names => names.map(n => P.find(p => p.name === n)).filter(Boolean);
let quickTab = 'cat-toys';
const QUICK = [['cat-toys', 'Cat Toys', 'yarn'], ['litter-trays', 'Litter Trays', 'litter'], ['cat-treats', 'Cat Treats', 'fish'], ['cat-beds-sub', 'Cat Beds', 'bed']];
const quickItems = () => quickTab === 'cat-treats' ? P.filter(p => p.group.slug === 'cat-treats') : quickTab === 'cat-toys' ? P.filter(p => p.group.slug === 'cat-toys') : P.filter(p => p.sub.slug === quickTab || (quickTab === 'cat-beds-sub' && /cat-tents|cat-beds-sub/.test(p.sub.slug)));

function viewHome() {
  const arrow = icon('arrow', 'a');
  const go = (t, h) => `<span class="go">${esc(t)} ${arrow}</span>`;
  const slides = [
    ['mustard', 'Houdini Pets', 'All their favourite things, delivered today.', 'Use code HELLO10 for 10% off your first order.', [['Shop now', 'dogs']], 'dog'],
    ['orange', "Winter '26", 'Warm knits for chilly walks.', 'Sweaters, jackets and heated mats for the cold months.', [["Shop Winter '26", 'new']], 'shirt'],
    ['peach', 'Houdini Spa', 'Grooming at home, from ₹799.', 'A bath, trim and nail clip without leaving the house.', [['Book a session', 'spa']], 'brush'],
    ['dark', 'Offer Zone', 'Up to 40% off this week.', 'Deals on food, treats and toys from brands they love.', [['See all offers', 'offers']], 'tag']
  ];
  const circles = [['Sweaters', 's-sweaters', 'shirt'], ['Sweatshirts', 's-sweatshirts', 'shirt'], ['Houdini', 'b-houdini', 'paw'], ['Dog Toys', 'c-dog-toys', 'ball'], ['Dog Treats', 'c-dog-treats', 'bone'], ['Cat Treats', 'c-cat-treats', 'fish'], ['Dog Bowls', 'c-dog-bowls', 'bowl'], ['Cat Toys', 'c-cat-toys', 'yarn']];
  const coupons = [['c1', 150, 1499, 'HOUDINI150'], ['c2', 300, 2999, 'WAGS300'], ['c3', 500, 4999, 'PURR500']];
  const winter = [['Sweaters', 's-sweaters'], ['Jackets', 's-jackets'], ['Sweatshirts', 's-sweatshirts'], ['T-Shirts', 's-tshirts-dresses']];
  const superfoods = pick(['Chicken Jerky Strips', 'Chicken Bone Broth Gravy', 'Paneer & Veggie Topper', 'Fish Flakes Topper']);
  const sf = superfoods.length === 4 ? superfoods : P.filter(p => p.group.slug === 'dog-treats').slice(0, 4);
  const bigger = ['tailwise', 'kibble-kraft', 'snoutbox', 'furrow-co', 'trailtails', 'whiskerwell'];
  const nutrition = [['Fresh Meals', 189, 's-fresh-meals', 'bowl'], ['Supplements', 249, 's-supplements', 'plus'], ['Natural Treats', 149, 's-natural-treats', 'bone'], ['Gravy & Toppers', 99, 's-food-toppers', 'bowl']];
  const faves = [['Plush toys', 's-plush-toys', 'f1'], ['Beds', 's-beds', 'f2'], ['Blankets', 's-blankets', 'f3'], ['Raincoats', 's-raincoats', 'f4']];
  const catEss = [['Wet & dry food', 'c-cat-food', 'fish'], ['Chewy & creamy treats', 'c-cat-treats', 'fish'], ['Odour-free litter', 's-litter', 'litter']];
  const meals = [['Wet food', 'Soft chunks and pâté', 's-cat-wet-food'], ['For kittens', 'Gentle first recipes', 's-kitten-food'], ['For adults', 'Complete and balanced', 's-cat-grain-free'], ['Dry food', 'Crunchy everyday kibble', 's-cat-dry-food']];
  const kinds = [['Snug as a cuddle', 'All-new t-shirts', 's-tshirts-dresses', 'shirt'], ['Walk in style', 'Harnesses for every size', 's-harnesses', 'leash'], ['Nap o\'clock', 'Beds they won\'t leave', 's-beds', 'bed'], ['Climb, scratch, repeat', 'Cat trees and scratchers', 's-trees-scratchers', 'tree']];
  const app = [['₹300 off your first app order', 'On orders above ₹1,499'], ['₹500 off your first spa booking', 'Book a groom from the app'], ['New drops, better offers', 'See them on the app first'], ['Download the app', 'On iPhone and Android']];
  const stories = ['Our first store, the day it opened', 'A morning with the spa team', 'How we test every toy', 'Meet the shop dogs'];
  const guides = GUIDES.slice(0, 4);
  return `
  <section class="bnr"><div class="wrap"><div class="bwrap"><div class="slides scroll" id="bnr">${slides.map(([c, k, h, p, btns, ic], i) => `<div class="slide s-${c}"><div class="txt"><span class="kicker">${esc(k)}</span>${i ? `<h2>${esc(h)}</h2>` : `<h1>${esc(h)}</h1>`}<p>${esc(p)}</p><div class="btns">${btns.map(([t, hh]) => `<a class="btn" href="#${hh}">${esc(t)}</a>`).join('')}</div></div>${ph('Banner image', ic, i)}</div>`).join('')}</div>
    <button class="barr prev only-d" data-sdir="-1" aria-label="Previous banner"><svg viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="${IC.arrow}"/></svg></button><button class="barr next only-d" data-sdir="1" aria-label="Next banner">${icon('arrow')}</button>
    <div class="dots">${slides.map((_, i) => `<button data-slide="${i}" aria-label="Show banner ${i + 1}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div></div></div></section>

  <section class="ccirc"><div class="wrap"><div class="scroll crow">${circles.map(([t, h, ic], i) => `<a class="cc" href="#${h}">${ph('', ic, i)}<span>${esc(t)}</span></a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap">${secHead('Who are we shopping for today?')}
    <div class="who"><a href="#dogs" class="whot">${ph('Dogs', 'dog', 0)}<b>Doggos, puppies & senior pups ${arrow}</b></a><a href="#cats" class="whot">${ph('Cats', 'cat', 2)}<b>Cats, kittens & senior cats ${arrow}</b></a></div></div></section>

  <section class="sec"><div class="wrap">${secHead('Coupons for you')}
    <div class="scroll coups">${coupons.map(([c, off, min, code]) => `<button class="coup ${c}" data-copy="${code}" aria-label="Copy code ${code}"><span class="pct">%</span><span><b>Get ₹${off} off on orders above ${inr(min)}</b><small>Use code: ${code} | Website exclusive</small></span></button>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap">${secHead("Winter '26 is here")}
    <div class="scroll q4">${winter.map(([t, h], i) => `<a class="tall" href="#${h}">${ph(t, 'shirt', i)}<span class="cap">Shop ${esc(t.toLowerCase())} ${arrow}</span></a>`).join('')}</div></div></section>

  <section class="tint"><div class="wrap sfood">
    <a class="sfban" href="#b-houdini-bites">${ph('Promo banner', 'bone', 1)}<div class="sfcap"><span class="kicker">Houdini Bites</span><b>Buy 4, get 1 free on every treat</b></div></a>
    <div class="sfr"><h2 class="h2">Seasonal superfoods</h2><p class="sub">Starting at ₹99</p>
      <div class="sfgrid">${sf.map(p => `<a class="sfp" href="#p-${p.id}">${ph(p.name, p.icon, p.tint)}<b>${esc(p.name)}</b><span class="tagp">Starts at ${inr(p.price)}</span></a>`).join('')}</div>
      <a class="btn" href="#c-dog-treats">Shop dog treats ${arrow}</a></div>
  </div></section>

  <section class="sec"><div class="wrap">${secHead('Brands on bigger deals')}
    <div class="scroll baubles">${bigger.map((s, i) => `<a class="bau b${i % 6}" href="#b-${s}"><span class="ball"><b>${esc(BRAND[s].name)}</b><em>${esc(BRAND[s].deal)}</em></span><span class="go">Shop now</span></a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap"><h2 class="h2 ctr">Why choose us?</h2>
    <div class="why">${ph('Brand image', 'dog', 2)}<div class="whyr">${[['spark', 'No added preservatives', 'Our own recipes skip artificial preservatives.'], ['bowl', 'Real, natural ingredients', 'Meat, grains and veggies you can read on the label.'], ['heart', 'Made with care', 'Planned with pet nutrition experts and tested by our own pets.']].map(([ic, t, s]) => `<div class="whyc">${icon(ic, 'pi')}<b>${t}</b><span>${s}</span></div>`).join('')}</div></div></div></section>

  <section class="sec"><div class="wrap">${secHead('Formulated by canine nutritionists')}
    <div class="scroll q4">${nutrition.map(([t, from, h, ic], i) => `<a class="ncard" href="#${h}">${ph(t, ic, i + 1)}<span class="lab">${esc(t)}</span><b>Starting at ${inr(from)}</b>${go('Shop now')}</a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap">${secHead('Meet your winter faves')}
    <div class="scroll q4">${faves.map(([t, h, c], i) => `<a class="tall ${c}" href="#${h}">${ph(t, 'paw', i + 2)}<span class="cap">Shop ${esc(t.toLowerCase())} ${arrow}</span></a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap"><button class="express" data-open="pin">${icon('truck', 'pi')}<span><b>Get 3,000+ products delivered within 2 hours from your nearest store</b><small>In selected cities. Add your pincode to check.</small></span></button></div></section>

  <section class="sec"><div class="wrap">${secHead('Essentials for every cat')}
    <div class="ess">${catEss.map(([t, h, ic], i) => `<a class="esst" href="#${h}">${ph(t, ic, i)}<span class="row"><b>${esc(t)}</b><i class="rb">${arrow}</i></span></a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap">${secHead('Complete meals for cats')}
    <div class="scroll q4">${meals.map(([t, s, h], i) => `<a class="ncard" href="#${h}">${ph(t, 'fish', i)}<span class="lab red">${esc(t)}</span><b>${esc(s)}</b>${go('Shop now')}</a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap">${secHead('Quick add-to-carts!', '', railNav('quickr'))}
    <div class="tabs qtabs">${QUICK.map(([k, l, ic]) => `<button class="qtab" data-quick="${k}" aria-pressed="${k === quickTab}">${icon(ic)}${l}</button>`).join('')}</div>
    <div data-quick-box id="quickr">${rail(quickItems(), p => card(p, { add: true }))}</div></div></section>

  <section class="sec"><div class="wrap"><a class="bday" href="#birthday-club"><span class="bunting" aria-hidden="true"></span><span class="pill">Join the Birthday Club!</span><b>A free treat box and 15% off in their birthday month</b><span class="go">Sign up ${arrow}</span></a></div></section>

  <section class="sec"><div class="wrap">${secHead('Winter care for your pets', '', '<a class="link" href="#learn">All guides ' + arrow + '</a>')}
    <div class="scroll q4">${guides.map((g, i) => `<a class="care k${i}" href="#g-${g.id}"><b>${esc(g.title)}</b><span>By Houdini editorial · For ${esc(g.pet.toLowerCase())}</span><span class="tips">${g.tips} tips ${arrow}</span></a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap">${secHead('For every kind of pet', '', railNav('kinds'))}
    <div id="kinds"><div class="scroll peek">${kinds.map(([t, s, h, ic], i) => `<a class="kind" href="#${h}">${ph('Banner image', ic, i + 1)}<span class="kt"><b>${esc(t)}</b><span>${esc(s)}</span><span class="btn sm">Shop now</span></span></a>`).join('')}</div></div></div></section>

  <section class="sec"><div class="wrap">${secHead('Get the app!')}
    <div class="scroll q4">${app.map(([t, s], i) => `<a class="acard" href="#hub">${ph('App image', 'phone', i)}<b>${esc(t)}</b><span>${esc(s)}</span></a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap">${secHead('Explore the world of Houdini')}
    <div class="scroll q4">${stories.map(s => `<div class="story">${ph('Video', 'play', 0)}<span class="playb">${icon('play')}</span><b>${esc(s)}</b></div>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap"><div class="appbox">
    <div class="abl"><h2 class="h2">Get the app today</h2><p>Use this code on your first app order:</p><button class="code" data-copy="APP300">APP300</button>
      <ul><li>${icon('tag', 'sr')}₹300 off your first app order</li><li>${icon('truck', 'sr')}Live order tracking</li><li>${icon('spark', 'sr')}Early access to new drops</li></ul></div>
    <div class="abq">${ph('QR code', 'grid', 4, 'qr')}<a class="btn" href="#hub">Scan & get the app</a></div>
    ${ph('Pets image', 'paw', 1, 'abimg')}
  </div></div></section>

  <section class="vision"><div class="wrap"><h2 class="h2">Our vision</h2><p class="sub">A happier, healthier life for every pet, and an easier day for every pet parent.</p>
    <div class="vgrid">${[['bowl', 'Food and care you can trust', 'Shop food', 'c-dog-food'], ['brush', 'Grooming by trained hands', 'Book a spa', 'spa'], ['plus', 'Vet advice when you need it', 'Vet at home', 'spa-svc-vet'], ['heart', 'A home for every rescue', 'Adopt a pet', 'adopt'], ['spark', 'Meals for street animals', 'Houdini Foundation', 'foundation']].map(([ic, t, l, h]) => `<div class="vi"><span class="vc">${icon(ic)}</span><p>${t}</p><a href="#${h}">${l}</a></div>`).join('')}</div>
    <div class="vaw">${[1, 2, 3].map(() => `<span class="laurel">${icon('spark')}Award name</span>`).join('')}<span class="muted2">Your awards and press mentions go here.</span></div>
  </div></section>`;
}
function homeSeo() {
  return `<div class="wrap fseo">
    <h3>Houdini Pets: a pet store for dogs and cats</h3><p>Welcome to Houdini Pets. We are pet parents too, and we built the shop we always wanted for our own dogs and cats.</p>
    <h3>Find a Houdini store near you</h3><p>Sometimes you want to see a bed or try a harness before you buy. Our stores carry most of the range, and our team can help you pick. Use the store locator to find the closest one.</p>
    <h3>Our story</h3><p>Houdini Pets started with one simple idea: pet parents should find good food, sturdy toys and honest advice in one place, without running between shops.</p>
    <h3>Why Houdini Pets?</h3><p><b>Quality checked:</b> every product is tested for safety and quality before it reaches the shelf.<br><b>Pet people:</b> our team are pet parents and trained groomers.<br><b>Wide choice:</b> from fresh meals to puzzle toys, for every age and size.<br><b>Easy shopping:</b> order online or walk into a store, whichever suits your day.</p>
    <h3>One stop for everything they need</h3><p>Dry and wet food, fresh meals, treats, beds, toys, collars, harnesses, clothes, bowls, grooming kits and travel gear, all in one place.</p>
    <h3>Pet products</h3><p><b>For dogs:</b> food and treats for every life stage, beds, toys, walk gear and winter wear.<br><b>For cats:</b> food, treats, litter, scratchers, beds and toys.<br><b>For small animals:</b> food and bedding for rabbits, guinea pigs and birds.</p>
    <h3>Pet services</h3><p>Book grooming or a vet visit at home, or visit a Houdini spa for a bath, trim and nail clip by trained groomers.</p>
    <h3>Brands you can trust</h3><p>Our own Houdini, Houdini Kitchen, Houdini Bites and Meowdini ranges sit beside independent makers we have tested and love.</p>
    <h3>FAQs</h3>${FAQS.slice(0, 5).map(([q, a], i) => `<p class="fq"><b>${i + 1}. ${esc(q)}</b><br>A: ${esc(a)}</p>`).join('')}
  </div>`;
}
function awardsBand() {
  return `<section class="sec"><div class="wrap"><div class="band peach awards"><div><span class="kicker">Awards & recognition</span><h2 style="margin-top:10px">Loved by pet parents.</h2><p style="margin:10px 0 0">Your awards and press mentions go here.</p></div>
    <div class="alogos">${[1, 2, 3, 4].map(i => ph('Award logo', 'spark', i % 5)).join('')}</div></div></div></section>`;
}

/* ---------- collection ---------- */
const PRICE = [['u500', 'Under ₹500', p => p.price < 500], ['500-1000', '₹500 to ₹1,000', p => p.price >= 500 && p.price <= 1000], ['1000-2500', '₹1,000 to ₹2,500', p => p.price > 1000 && p.price <= 2500], ['o2500', 'Above ₹2,500', p => p.price > 2500]];
const TAGS = [['deal', 'On sale', p => offPct(p) > 0], ['NEW', 'New', p => p.badge === 'NEW'], ['BESTSELLER', 'Bestseller', p => p.badge === 'BESTSELLER'], ['REFILL', 'Refill friendly', p => p.badge === 'REFILL'], ['VEG', 'Vegetarian', p => p.badge === 'VEG']];
let C = null; // current collection state
function collection({ key, title, intro, crumbs, items, circles }) {
  if (!C || C.key !== key) C = { key, f: { sub: new Set(), brand: new Set(), price: new Set(), tag: new Set() }, sort: key === 'offers' ? 'off' : 'featured', n: 24 };
  C.items = items;
  const circ = circles && circles.length > 1 ? `<h2 class="kicker" style="margin:4px 0 12px">Shop by sub category</h2><div class="scroll" style="margin:0 0 26px">${circles.map(([n, h, ic], i) => `<a class="circle" href="#${h}">${ph('', ic, i)}<span style="font-size:14.5px">${esc(n)}</span></a>`).join('')}</div>` : '';
  return `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a>${crumbs.map(([t, h]) => h ? `<span><a href="#${h}">${esc(t)}</a></span>` : `<span>${esc(t)}</span>`).join('')}</nav>
    <div class="chead"><h1 class="h2">${esc(title)}</h1>${intro ? `<p class="sub" style="max-width:62ch">${esc(intro)}</p>` : ''}</div>
    ${circ}
    <div class="clayout"><aside class="side" aria-label="Filters" data-filters></aside><div>
      <div class="toolbar"><span class="muted" data-cnt></span><div style="display:flex;gap:10px"><button class="chip only-m" data-open="filtersheet" style="display:inline-flex;align-items:center;gap:6px">${icon('filter', 'fi')}Filter</button>
        <select id="sort" aria-label="Sort by"><option value="featured">Featured</option><option value="new">Newest</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="off">Biggest discount</option></select></div></div>
      <div data-active class="chips" style="margin-bottom:16px"></div>
      <div data-cgrid></div></div></div>
    ${seoBlock(title, items)}</div>`;
}
function seoBlock(title, items) {
  if (!items.length) return '';
  const top = [...items].sort((a, b) => (b.badge === 'BESTSELLER') - (a.badge === 'BESTSELLER') || offPct(b) - offPct(a)).slice(0, 10);
  const lo = Math.min(...items.map(p => p.price)), hi = Math.max(...items.map(p => p.price));
  const brands = [...new Set(items.map(p => BRAND[p.brand].name))];
  const t = title.toLowerCase();
  return `<section class="sec seo cseo"><h2 class="h3">Buy ${esc(t)} online at Houdini Pets</h2>
    <p>Browse ${items.length} ${esc(t)} picks from ${brands.length} brand${brands.length > 1 ? 's' : ''}, including ${esc(brands.slice(0, 3).join(', '))}. Prices start at ${inr(lo)} and go up to ${inr(hi)}, with free shipping on orders above ₹999 and free returns within 7 days.</p>
    <h3>How to choose</h3><p>Check the size or weight options on each product page, read the details for materials and ingredients, and enter your pincode to see when it will reach you.</p>
    <h3>Popular ${esc(t)} and their prices</h3>
    <div class="ptable"><table><thead><tr><th>Product</th><th>Price</th></tr></thead><tbody>${top.map(p => `<tr><td><a href="#p-${p.id}">${esc(p.name)}</a></td><td>${inr(p.price)}</td></tr>`).join('')}</tbody></table></div></section>`;
}
function facets(items) {
  const count = (fn) => items.filter(fn).length;
  const subs = [...new Map(items.map(p => [p.sub.slug, p.sub])).values()];
  const brands = [...new Set(items.map(p => p.brand))];
  const grp = (k, title, opts) => opts.length > 1 ? `<div class="fgroup"><h4>${title}</h4>${opts.map(([v, l, n]) => `<label class="fopt"><input type="checkbox" data-f="${k}" value="${esc(v)}" ${C.f[k].has(v) ? 'checked' : ''}>${esc(l)}<em>${n}</em></label>`).join('')}</div>` : '';
  return grp('sub', 'Category', subs.map(s => [s.slug, s.name, count(p => p.sub === s)])) +
    grp('brand', 'Brand', brands.map(b => [b, BRAND[b].name, count(p => p.brand === b)])) +
    grp('price', 'Price', PRICE.map(([v, l, fn]) => [v, l, count(fn)]).filter(x => x[2])) +
    grp('tag', 'Highlights', TAGS.map(([v, l, fn]) => [v, l, count(fn)]).filter(x => x[2]));
}
function applyC() {
  const f = C.f;
  let list = C.items.filter(p => (!f.sub.size || f.sub.has(p.sub.slug)) && (!f.brand.size || f.brand.has(p.brand)) &&
    (!f.price.size || PRICE.some(([v, , fn]) => f.price.has(v) && fn(p))) && (!f.tag.size || TAGS.some(([v, , fn]) => f.tag.has(v) && fn(p))));
  const s = { featured: (a, b) => a.n - b.n, new: (a, b) => (b.badge === 'NEW') - (a.badge === 'NEW') || b.n - a.n, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, off: (a, b) => offPct(b) - offPct(a) }[C.sort];
  return list.slice().sort(s);
}
function paintC() {
  if (!C || !$('[data-cgrid]')) return;
  const list = applyC();
  $('[data-filters]').innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><h3 class="h3" style="font-size:20px">Filter</h3><button class="link" data-clear>Clear all</button></div>` + facets(C.items);
  $('#filtersheet .db').innerHTML = facets(C.items);
  $('#filtersheet [data-seeall]').textContent = `Show ${list.length} product${list.length === 1 ? '' : 's'}`;
  $('[data-cnt]').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
  $('#sort').value = C.sort;
  const act = Object.entries(C.f).flatMap(([k, set]) => [...set].map(v => [k, v]));
  const lab = (k, v) => k === 'sub' ? SUBS[v].name : k === 'brand' ? BRAND[v].name : k === 'price' ? PRICE.find(x => x[0] === v)[1] : TAGS.find(x => x[0] === v)[1];
  $('[data-active]').innerHTML = act.map(([k, v]) => `<button class="chip" aria-pressed="true" data-unf="${k}|${esc(v)}">${esc(lab(k, v))} ×</button>`).join('');
  $('[data-cgrid]').innerHTML = list.length ? `<div class="grid">${list.slice(0, C.n).map(p => card(p, { add: true })).join('')}</div>${list.length > C.n ? `<div style="text-align:center;margin-top:30px"><button class="btn ghost" data-more>Show more (${list.length - C.n} left)</button></div>` : ''}`
    : `<div class="empty"><p><b>No products match these filters.</b></p><button class="btn ghost sm" data-clear>Clear filters</button></div>`;
}
const circlesOfGroup = g => g.subs.map((s, i) => [s.name, 's-' + s.slug, g.icon]);
const circlesOfPet = pet => GROUPS.filter(g => g.pet === pet).map(g => [g.name, 'c-' + g.slug, g.icon]);

/* ---------- product page ---------- */
const DESC = {
  'dog-food': ['A complete, balanced recipe made with real meat as the first ingredient and no artificial colours.', ['Real meat for strong muscles', 'Prebiotic fibre for easy digestion', 'Omega 3 and 6 for skin and coat', 'Made without artificial colours'], 'Split the daily amount into two meals. Change food slowly over 7 days, mixing more of the new recipe each day. Keep fresh water out at all times.'],
  'cat-food': ['A recipe built for how cats eat: high protein, the right minerals and a taste even fussy cats finish.', ['High animal protein', 'Taurine for heart and eyes', 'Balanced minerals for urinary health', 'Easy to digest'], 'Feed the amount for your cat\'s weight, split across the day. Move from old food to new over a week.'],
  treats: ['A small-batch treat for training, rewarding or just because.', ['Short ingredient list', 'Easy to break into small pieces', 'Resealable pack'], 'Treats should make up no more than 10% of daily calories. Keep water out nearby.'],
  toys: ['Built to survive enthusiastic play, with safe, non-toxic materials.', ['Non-toxic materials', 'Reinforced stitching or tough rubber', 'Sized for safe play'], 'Play together and check the toy often. Replace it if pieces come loose.'],
  bed: ['Soft where it matters and easy to clean, so naps stay cosy.', ['Supportive filling', 'Removable, washable cover', 'Non-slip base'], 'Machine wash the cover cold and air dry. Fluff the filling every week.'],
  wear: ['Comfortable, easy-on pieces cut to let them move freely.', ['Soft, breathable fabric', 'Easy to put on', 'Machine washable'], 'Measure neck, chest and back length, then check the size guide. Wash inside out.'],
  walk: ['Strong hardware and soft webbing for comfortable daily walks.', ['Rust-resistant metal fittings', 'Adjustable fit', 'Reflective details on most styles'], 'Fit two fingers under the strap. Check buckles before every walk.'],
  groom: ['Gentle care made for pet skin, so grooming at home is easy.', ['pH balanced for pets', 'No parabens', 'Mild scent'], 'Patch test first. Keep away from eyes, and rinse well where needed.'],
  other: ['A well-made everyday essential for pet homes, chosen and tested by our team.', ['Sturdy, safe materials', 'Easy to clean', 'Thoughtful design'], 'Follow the instructions on the pack.']
};
const descKey = p => /dog-food/.test(p.group.slug) ? 'dog-food' : /cat-food/.test(p.group.slug) ? 'cat-food' : isTreat(p) ? 'treats' : /toys/.test(p.group.slug) ? 'toys' : /bedding|cat-beds|winter/.test(p.group.slug) && p.vk !== 'size' ? 'bed' : /clothing|winter/.test(p.group.slug) ? 'wear' : /walk/.test(p.group.slug) ? 'walk' : /grooming/.test(p.group.slug) ? 'groom' : 'other';
let pdp = { v: 0, q: 1, img: 0 };
function viewProduct(p) {
  recent = [p.id, ...recent.filter(x => x !== p.id)].slice(0, 12); store.set('recent', recent);
  const vs = VARIANTS[p.vk] || [];
  const price = vprice(p, pdp.v), mrp = vmrp(p, pdp.v), off = mrp > price ? Math.round((1 - price / mrp) * 100) : 0;
  const [desc, bens, use] = DESC[descKey(p)];
  const views = ['Front', 'Back', 'Detail', 'In use'];
  const similar = P.filter(x => x.sub === p.sub && x !== p).concat(P.filter(x => x.group === p.group && x.sub !== p.sub)).slice(0, 10);
  const rv = recent.filter(x => x !== p.id).map(x => PID[x]).slice(0, 10);
  const on = wish.includes(p.id);
  return `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span><a href="#${p.pet}">${p.group.petLabel}</a></span><span><a href="#c-${p.group.slug}">${esc(p.group.name)}</a></span><span><a href="#s-${p.sub.slug}">${esc(p.sub.name)}</a></span></nav>
    <div class="pdp">
      <div class="gallery"><div style="position:relative">${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : off ? `<span class="badge off">${off}% OFF</span>` : ''}<button class="heart ${on ? 'on' : ''}" data-wish="${p.id}" aria-pressed="${on}" aria-label="Save to wishlist">${icon('heart')}</button>${ph(p.name + ' · ' + views[pdp.img], p.icon, p.tint + pdp.img, 'main')}</div>
        <div class="thumbs">${views.map((v, i) => `<button data-img="${i}" aria-pressed="${i === pdp.img}" aria-label="${v} view">${ph(v, p.icon, p.tint + i)}</button>`).join('')}</div></div>
      <div class="info">
        <a class="kicker" href="#b-${p.brand}">${esc(BRAND[p.brand].name)}</a>
        <h1>${esc(p.name)}</h1>
        <div class="price"><b>${inr(price)}</b>${mrp ? `<s>MRP ${inr(mrp)}</s><em>${off}% off</em>` : ''}</div>
        <div class="muted" style="font-size:14px">Inclusive of all taxes</div>
        ${vs.length ? `<div class="opt"><h4>${p.vk === 'size' ? 'Size' : p.vk === 'bed' ? 'Bed size' : p.vk === 'gift' ? 'Card value' : 'Pack size'}${p.vk === 'size' || p.vk === 'bed' ? ' · <a class="link" href="#faq" style="font-size:14px">Size guide</a>' : ''}</h4><div class="chips">${vs.map(([n], i) => `<button class="chip" data-v="${i}" aria-pressed="${i === pdp.v}">${esc(n)}</button>`).join('')}</div></div>` : ''}
        <div class="buy"><div class="qty"><button data-pq="-1" aria-label="Less">−</button><span>${pdp.q}</span><button data-pq="1" aria-label="More">+</button></div>
          <button class="btn" data-addp="${p.id}">Add to bag</button><button class="btn ghost" data-buyp="${p.id}">Buy now</button></div>
        <div class="pinbox"><b>Check delivery date</b><form data-form="pdpin"><input id="f-pdpin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" value="${esc(pincode)}" aria-label="Pincode"><button class="btn sm">Check</button></form><p class="pinmsg" data-pinmsg>${pincode ? deliveryMsg(pincode) : ''}</p></div>
        <div class="offerlist">${isTreat(p) ? '<div><b>Buy 4, get 1 free</b> on all treats. Added at checkout.</div>' : ''}<div><b>Free shipping</b> on orders above ₹999.</div><div><b>₹300 off</b> your first app order above ₹1,499.</div></div>
        <div class="trust"><div>${icon('truck')}Fast delivery</div><div>${icon('ret')}7-day returns</div><div>${icon('shield')}Secure payment</div></div>
        <div style="margin-top:20px">
          <details class="faq" open><summary>Description</summary><p>${esc(desc)}</p></details>
          <details class="faq"><summary>Key benefits</summary><p>${bens.map(esc).join('<br>')}</p></details>
          <details class="faq"><summary>How to use</summary><p>${esc(use)}</p></details>
          <details class="faq"><summary>Specifications</summary><p>Brand: ${esc(BRAND[p.brand].name)}<br>For: ${p.group.petLabel}<br>Category: ${esc(p.sub.name)}${vs.length ? '<br>Options: ' + vs.map(v => v[0]).join(', ') : ''}<br>Product code: HP-${String(p.n + 1).padStart(4, '0')}</p></details>
          <details class="faq"><summary>Returns</summary><p>Return or exchange unused items within 7 days. Opened food, treats and grooming liquids can't be returned.</p></details>
        </div>
      </div>
    </div>
    <section class="sec"><div class="reviews"><h2 class="h3">Ratings & reviews</h2><p class="muted" style="margin:0">No reviews yet. Bought this? Tell other pet parents how it went.</p><div><a class="btn ghost sm" href="#account">Write a review</a></div></div></section>
    <section class="sec" style="padding-top:0">${secHead('You may also like', '', railNav('sim'))}<div id="sim">${rail(similar)}</div></section>
    ${rv.length ? `<section class="sec" style="padding-top:0">${secHead('Recently viewed')}${rail(rv)}</section>` : ''}
  </div>`;
}
function deliveryMsg(pin) {
  if (!/^[1-8]\d{5}$/.test(pin)) return 'Enter a valid 6-digit pincode.';
  const d = new Date(); d.setDate(d.getDate() + (/^(11|12|20|40|56|60|50|41)/.test(pin) ? 1 : 3));
  return `Estimated delivery by ${d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })} to ${pin}.`;
}

/* ---------- content pages ---------- */
const page = (title, intro, body, crumbs = []) => `<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a>${crumbs.map(([t, h]) => `<span>${h ? `<a href="#${h}">${esc(t)}</a>` : esc(t)}</span>`).join('')}<span>${esc(title)}</span></nav>
  <div class="chead"><h1 class="h2">${esc(title)}</h1>${intro ? `<p class="sub lead">${intro}</p>` : ''}</div>${body}</div>`;
const LIVE = 'This preview doesn\'t send anything yet. The form starts working once the store is connected to its backend.';
const formBox = (name, fields, btn) => `<form class="form panelbox" data-form="${name}">${fields}<button class="btn">${btn}</button></form><p class="note" data-ok="${name}" hidden style="margin-top:12px">${LIVE}</p>`;
const field = (id, label, type = 'text', extra = '') => `<label>${label}<input id="f-${id}" type="${type}" ${extra}></label>`;
const sel = (id, label, opts) => `<label>${label}<select id="f-${id}">${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;

function viewBrands() {
  const letters = [...new Set(BRANDS.map(b => b.name[0].toUpperCase()))].sort();
  return page('Shop by brand', `${BRANDS.length} brands, from our own Houdini ranges to small independent makers.`,
    `<div class="az">${letters.map(l => `<a href="#brands" data-jump="L-${l}">${l}</a>`).join('')}</div>
    ${letters.map(l => `<section id="L-${l}" style="margin-bottom:26px"><h2 class="h3" style="margin-bottom:12px">${l}</h2><div class="brands">${BRANDS.filter(b => b.name[0].toUpperCase() === l).map(b => `<a class="btile" href="#b-${b.slug}"><span class="bn">${esc(b.name)}</span><span class="muted" style="font-size:14px">${esc(b.tag)} · ${P.filter(p => p.brand === b.slug).length} products</span><span class="deal">${esc(b.deal)}</span></a>`).join('')}</div></section>`).join('')}`);
}
let spaPick = 'svc-grooming', spaSlot = '';
function viewSpa() {
  const d = new Date(); const days = [...Array(5)].map((_, i) => { const x = new Date(d); x.setDate(d.getDate() + i + 1); return x.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); });
  return page('Spa & vet at home', 'Grooming, vet visits, vaccinations and training, at your home or in our spas.',
    `<div class="grid g4" style="margin-bottom:40px">${SERVICES.map(svcCard).join('')}</div>
    <div class="clayout" style="grid-template-columns:minmax(0,1fr)"><section id="book"><h2 class="h3" style="margin-bottom:14px">Book a slot</h2>
    ${formBox('spa', `<div class="two">${sel('svc', 'Service', SERVICES.map(s => s.name))}${sel('pet', 'Pet', ['Dog', 'Cat'])}</div>
      <label>Day<select id="f-day">${days.map(x => `<option>${x}</option>`).join('')}</select></label>
      <div><b style="font-size:15px">Time</b><div class="chips" style="margin-top:8px">${['9 to 11 AM', '11 AM to 1 PM', '2 to 4 PM', '4 to 6 PM', '6 to 8 PM'].map(t => `<button type="button" class="chip" data-slot="${t}" aria-pressed="${t === spaSlot}">${t}</button>`).join('')}</div></div>
      <div class="two">${field('spaname', 'Your name')}${field('spaphone', 'Phone', 'tel', 'inputmode="tel"')}</div>${field('spapin', 'Pincode', 'text', 'inputmode="numeric" maxlength="6"')}`, 'Request this slot')}</section></div>
    <section class="sec">${secHead('Spa questions')}${faqList([['What does a home grooming visit include?', 'Bath, blow-dry, brushing, nail trim, ear cleaning and a paw balm. Haircuts cost extra.'], ['Do I need to provide anything?', 'Just a spot near a tap and a power socket. Our groomer brings towels, products and a mat.'], ['Can I reschedule?', 'Yes, up to 4 hours before your slot, at no cost.']])}</section>`);
}
function viewStores(city = '') {
  const cities = [...new Set(STORES.map(s => s.city))];
  const list = STORES.filter(s => !city || s.city === city);
  return page('Store & spa locator', 'Visit a store to see everything in person, or book the spa while you shop.',
    `<div class="chips" style="margin-bottom:22px"><button class="chip" data-city="" aria-pressed="${!city}">All cities</button>${cities.map(c => `<button class="chip" data-city="${c}" aria-pressed="${c === city}">${c}</button>`).join('')}</div>
    <div class="tiles t3">${list.map((s, i) => `<div class="store">${ph(s.city + ' store', 'pin', i)}<b>Houdini Pets, ${esc(s.city)}</b><span class="muted">${esc(s.area)}</span><span>Open ${esc(s.hours)}</span><span style="color:var(--orange);font-weight:800">${s.spa ? 'Store and spa' : 'Store only'}</span></div>`).join('')}</div>
    <p class="sample">Store names, addresses and hours here are samples. Replace them with your real locations.</p>`);
}
function viewHub() {
  const items = [['Adopt a Pet', 'Meet dogs and cats from rescue partners.', 'adopt', 'c-peach'], ['Houdini Foundation', 'Food, vaccines and shelter for street animals.', 'foundation', 'c-sage'], ['Learn with Houdini', 'Guides on food, grooming and training.', 'learn', 'c-sky'], ['Houdini Spa', 'Book grooming and vet visits.', 'spa', 'c-mustard'], ['Store Locator', 'Find a store near you.', 'stores', 'c-sand'], ['Offer Zone', 'This week\'s best prices.', 'offers', 'c-rose'], ['Birthday Club', 'Celebrate their day with us.', 'birthday-club', 'c-peach'], ['Gift Cards', 'For the pet lover who has everything.', 'c-dog-gift-cards', 'c-sage'], ['Become a Franchisee', 'Open a Houdini store in your city.', 'franchise', 'c-sky']];
  return page('Houdini Hub', 'Everything we do beyond the shop shelves.', `<div class="hub">${items.map(([t, s, h, c]) => `<a class="hubc ${c}" href="#${h}"><div><b>${t}</b><br><span>${s}</span></div><span class="link">Open ${icon('arrow', 'a')}</span></a>`).join('')}</div>
  <section class="sec"><div class="band dark split"><div><h2>Get the Houdini Pets app</h2><p style="color:#D6C7B6;margin:10px 0 0">Reorder in two taps, track deliveries live and get app-only offers.</p></div><div class="offers"><div class="offer"><b>₹300 off</b>First app order above ₹1,499</div><div class="offer"><b>₹500 off</b>First spa booking</div></div></div></section>`);
}
function viewAdopt() {
  return page('Adopt a pet', 'We never sell pets. Instead, we help rescue partners find loving homes for dogs and cats.',
    `<div class="pillars">${[['1. Tell us about your home', 'Space, routine, other pets and who lives with you.'], ['2. Meet a match', 'A rescue partner suggests pets that fit, and you meet them.'], ['3. Bring them home', 'We send a starter kit with food, a bed and a toy.']].map(([t, s]) => `<div class="pillar"><b>${t}</b><p>${s}</p></div>`).join('')}</div>
    <section class="sec">${secHead('Looking for a home')}<div class="grid g4">${['Dog for adoption', 'Cat for adoption', 'Puppy for adoption', 'Kitten for adoption'].map((t, i) => `<div class="card">${ph(t, i % 2 ? 'cat' : 'dog', i)}<h3 style="margin-top:8px">Name to come</h3><span class="muted">Profiles appear here once rescue partners are added.</span></div>`).join('')}</div></section>
    <h2 class="h3" style="margin-bottom:14px">Register your interest</h2>${formBox('adopt', `<div class="two">${field('adname', 'Your name')}${field('adphone', 'Phone', 'tel')}</div><div class="two">${sel('adpet', 'Looking for', ['A dog', 'A cat', 'Either'])}${field('adcity', 'City')}</div>`, 'Send my details')}`);
}
function viewFoundation() {
  return page('Houdini Foundation', 'Our programme for street and shelter animals.', `<div class="pillars">${[['A meal for a stray', 'A share of every order buys food for community dogs and cats.'], ['Vaccination drives', 'Anti-rabies and core vaccine camps with local vets.'], ['Shelter supplies', 'Beds, bowls and medicines for partner shelters.']].map(([t, s]) => `<div class="pillar">${icon('heart', 'pi')}<b>${t}</b><p>${s}</p></div>`).join('')}</div>
  <section class="sec"><div class="band mustard split"><div><h2>Want to help?</h2><p style="margin:10px 0 0;font-size:18px">Volunteer, donate supplies or partner with us as a shelter.</p></div><a class="btn" href="#contact">Get in touch</a></div></section>`, [['Houdini Hub', 'hub']]);
}
function viewLearn() {
  return page('Learn with Houdini', 'Short, practical guides for everyday pet care.', `<div class="tiles t3">${GUIDES.map((g, i) => `<a class="guide" href="#g-${g.id}">${ph(g.title, g.pet === 'Cats' || g.pet === 'Kittens' ? 'cat' : 'dog', i)}<div class="tt"><span class="kicker">${g.pet}</span><b>${esc(g.title)}</b><span class="muted">${g.tips} tips · ${g.read} min read</span></div></a>`).join('')}</div>`, [['Houdini Hub', 'hub']]);
}
function viewGuide(g) {
  return page(g.title, `${g.tips} tips · ${g.read} min read`, `<div class="pdp"><div>${ph(g.title, 'photo', 2, 'main')}</div><div class="prose"><ol style="padding-left:20px;display:grid;gap:12px;font-size:17px">${g.body.map(b => `<li>${esc(b)}</li>`).join('')}</ol><p class="muted">These tips are general. Ask your vet about your own pet's needs.</p></div></div>
  <section class="sec">${secHead('More guides')}${rail(GUIDES.filter(x => x !== g), x => `<a class="guide" href="#g-${x.id}">${ph(x.title, 'photo', 1)}<div class="tt"><span class="kicker">${x.pet}</span><b>${esc(x.title)}</b></div></a>`)}</section>`, [['Learn', 'learn']]);
}
function viewAbout() {
  const ownCount = P.filter(p => OWN.includes(p.brand)).length;
  const hub = [['Adopt a Pet', 'adopt', 'c-peach'], ['Houdini Foundation', 'foundation', 'c-sage'], ['Learn with Houdini', 'learn', 'c-sky'], ['Store & Spa Locator', 'stores', 'c-sand'], ['Houdini Spa', 'spa', 'c-mustard'], ['Offer Zone', 'offers', 'c-rose']];
  return page('About us', 'Houdini Pets is a pet store built by people who share their homes with dogs and cats.',
    `<div class="pdp" style="align-items:center"><div>${ph('Founders photo', 'photo', 0, 'main')}</div><div class="prose">
      <p class="lead" style="font-family:var(--serif);font-size:clamp(22px,3vw,28px);line-height:1.3;color:var(--ink)">“Founder quote goes here: why you started Houdini Pets and what you want every pet parent to feel.”</p>
      <p><b>Founder name</b><br><span class="muted">Founder, Houdini Pets</span></p></div></div>
    <section class="sec">${secHead('Key stakeholders', 'The people, and pets, behind Houdini.')}<div class="grid g4">${[['Founder name', 'Founder'], ['Name', 'Co-founder'], ['Pet name', 'Chief Wagging Officer'], ['Pet name', 'Chief Purring Officer']].map(([n, r], i) => `<div class="card">${ph(r, i > 1 ? 'paw' : 'user', i)}<h3 style="margin-top:8px">${n}</h3><span class="muted">${r}</span></div>`).join('')}</div></section>
    <section class="sec" style="padding-top:0">${secHead('Senior leadership')}<div class="grid g4">${['Head of Stores', 'Head of Spa', 'Head of Product', 'Head of Customer Care'].map((r, i) => `<div class="card">${ph(r, 'user', i + 1)}<h3 style="margin-top:8px">Name</h3><span class="muted">${r}</span></div>`).join('')}</div></section>
    <section class="sec" style="padding-top:0"><div class="band mustard"><h2>A little about us</h2><p class="lead" style="margin:0">Houdini Pets began with a simple frustration: finding good food, sturdy toys and honest advice meant visiting three different shops. So we put it all in one place, and added groomers and vets who come to you.</p></div></section>
    <section class="sec" style="padding-top:0"><div class="band orange split"><div><span class="kicker" style="color:#FFE2B8">Houdini Foundation</span><h2 style="margin-top:10px">A meal for every stray.</h2><p style="margin:12px 0 0;font-size:18px">Feeding drives, vaccination camps and shelter supplies, funded by every order.</p></div><div><a class="btn" style="background:#fff;color:var(--orange)" href="#foundation">Know more</a></div></div></section>
    <section class="sec" style="padding-top:0"><div class="pillars" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))"><div class="pillar">${icon('spark', 'pi')}<b>Our vision</b><p>A country where every pet, at home or on the street, is fed, safe and loved.</p></div><div class="pillar">${icon('heart', 'pi')}<b>Our mission</b><p>Make great pet care simple, affordable and close to home for every pet parent.</p></div></div></section>
    <section class="sec" style="padding-top:0">${secHead('Our mission in numbers')}<div class="stats s6">
      <div class="stat"><b>${P.length}</b><span>Products in our range</span></div><div class="stat"><b>${BRANDS.length}</b><span>Brands, including our own</span></div>
      <div class="stat"><b>${ownCount}</b><span>Houdini-made products</span></div><div class="stat"><b>${GROUPS.length}</b><span>Categories for dogs and cats</span></div>
      <div class="stat"><b>${Object.keys(SUBS).length}</b><span>Sub categories</span></div><div class="stat"><b>${SERVICES.length}</b><span>Spa and vet services</span></div></div></section>
    <section class="sec" style="padding-top:0">${secHead('Our values')}<div class="tiles t4" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${[['Innovation', 'Always testing, always improving.'], ['Joy', 'Make every day a little happier.'], ['Impact', 'Leave things better for animals.'], ['Commitment', 'Clear labels, fair prices.'], ['Courage', 'Stand up for animals.']].map(([t, s], i) => `<div class="hubc ${['c-peach', 'c-sage', 'c-sky', 'c-mustard', 'c-rose'][i]}"><b>${t}</b><span>${s}</span></div>`).join('')}</div></section>
    ${awardsBand()}
    <section class="sec" style="padding-top:0">${secHead('Collaborations', 'Limited editions made with artists and designers.')}<div class="tiles t4">${['Artist collab', 'Designer collab', 'Character collab', 'Festive collab'].map((t, i) => `<div class="tile">${ph(t, 'spark', i)}<div class="tt"><b>${t}</b><span>Coming soon</span></div></div>`).join('')}</div></section>
    <section class="sec" style="padding-top:0">${secHead('Hear from pet parents and the media')}<div class="grid g4">${['Customer review', 'Customer review', 'Press mention', 'Press mention'].map((t, i) => `<div class="card">${ph(t, i > 1 ? 'photo' : 'chat', i)}<p class="muted" style="margin:8px 0 0">Add real ${i > 1 ? 'press quotes' : 'reviews'} once you have them.</p></div>`).join('')}</div></section>
    <section class="sec" style="padding-top:0">${secHead('Frequently asked questions')}${faqList(FAQS)}</section>
    <section class="sec" style="padding-top:0">${secHead('Brands in spotlight', '', '<a class="link" href="#brands">All brands ' + icon('arrow', 'a') + '</a>')}<div class="brands">${BRANDS.slice(0, 5).map(b => `<a class="btile" href="#b-${b.slug}"><span class="bn">${esc(b.name)}</span><span class="deal">${esc(b.deal)}</span></a>`).join('')}</div></section>
    <section class="sec" style="padding-top:0">${secHead('Houdini Hub')}<div class="hub">${hub.map(([t, h, c]) => `<a class="hubc ${c}" href="#${h}"><b>${t}</b><span class="link">Explore ${icon('arrow', 'a')}</span></a>`).join('')}</div></section>
    <section class="sec" style="padding-top:0"><div class="pets">
      <a class="pet" href="#dogs"><div class="txt"><h3>Shop for dogs</h3><span class="link">Shop now ${icon('arrow', 'a')}</span></div>${ph('Dog photo', 'dog', 1)}</a>
      <a class="pet cat" href="#cats"><div class="txt"><h3>Shop for cats</h3><span class="link">Shop now ${icon('arrow', 'a')}</span></div>${ph('Cat photo', 'cat', 3)}</a></div></section>
    <section class="sec" style="padding-top:0"><div class="tiles" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      <a class="hubc c-mustard" href="#birthday-club"><b>Birthday Club</b><span>A treat and an offer on their big day.</span><span class="link">Join ${icon('arrow', 'a')}</span></a>
      <a class="hubc c-peach" href="#adopt"><b>Adopt a Pet <span class="new">NEW</span></b><span>Meet rescues looking for a home.</span><span class="link">Meet them ${icon('arrow', 'a')}</span></a></div></section>`);
}
function viewWishlist() {
  const list = wish.map(id => PID[id]);
  return page('Wishlist', list.length ? `${list.length} saved item${list.length > 1 ? 's' : ''}` : '', list.length ? `<div class="grid g4">${list.map(p => card(p, { add: true })).join('')}</div>` : `<div class="empty"><p><b>Nothing saved yet.</b></p><p class="muted">Tap the heart on any product to save it here.</p><a class="btn" href="#home">Start shopping</a></div>`);
}
function viewCart() {
  const t = cartTotal(), ship = t >= FREE || !t ? 0 : 79;
  return page('My bag', '', cart.length ? `<div class="cartpage"><div class="panelbox">${shipBar(t)}${cart.map(lineHTML).join('')}</div>
    <div class="panelbox" style="align-self:start;display:grid;gap:10px"><h2 class="h3" style="font-size:22px">Order summary</h2>
    <div style="display:flex;justify-content:space-between"><span>Subtotal</span><b>${inr(t)}</b></div><div style="display:flex;justify-content:space-between"><span>Shipping</span><span>${ship ? inr(ship) : 'Free'}</span></div>
    <div style="display:flex;justify-content:space-between;font-size:20px;border-top:1px solid var(--line);padding-top:10px"><b>Total</b><b>${inr(t + ship)}</b></div>
    <form class="news" data-form="coupon"><input id="f-coupon" placeholder="Coupon code" aria-label="Coupon code"><button class="btn ghost sm">Apply</button></form><p class="ok muted" data-ok="coupon" hidden style="font-size:14px">No coupons are set up yet.</p>
    <button class="btn block" data-checkout>Check out</button><p class="note" data-ok="checkout" hidden>Checkout opens once payments are connected (for example Shopify or Razorpay). Your bag is saved in this browser.</p></div></div>
    <section class="sec">${secHead('You might also need')}${rail(pick(['Chicken Bone Broth Gravy', 'Poop Bags, 8 Rolls', 'Bone Biscuits', 'Aloe Pet Wipes, 72', 'Creamy Lickable Tuna, Pack of 4', 'Tennis Balls, Pack of 3']), p => card(p, { add: true }))}</section>`
    : `<div class="empty"><p><b>Your bag is empty.</b></p><a class="btn" href="#home">Continue shopping</a></div>`);
}
function viewAccount() {
  return page('Login or sign up', 'Track orders, save addresses and get member offers.', `<div style="max-width:520px">${formBox('login', `${field('phone', 'Mobile number', 'tel', 'inputmode="tel" placeholder="10-digit mobile number"')}`, 'Send OTP')}
    <div class="dlinks" style="margin-top:24px"><a href="#track">${icon('truck', 'fi')} My orders</a><a href="#wishlist">${icon('heart', 'fi')} Wishlist</a><a href="#birthday-club">${icon('gift', 'fi')} Birthday Club</a><a href="#contact">${icon('chat', 'fi')} Help</a></div></div>`);
}
function viewTrack() {
  return page('Track your order', 'Enter your order number and the phone number you ordered with.', `<div style="max-width:560px">${formBox('track', `${field('order', 'Order number', 'text', 'placeholder="For example HP12345"')}${field('tphone', 'Phone', 'tel')}`, 'Track order')}</div>`);
}
function viewContact() {
  return page('Contact us', 'We reply Monday to Saturday, 10 AM to 7 PM.', `<div class="pdp"><div>${formBox('contact', `<div class="two">${field('cname', 'Name')}${field('cemail', 'Email', 'email')}</div>${sel('topic', 'Topic', ['An order', 'Returns', 'Spa booking', 'Product question', 'Partnership', 'Something else'])}<label>Message<textarea id="f-msg"></textarea></label>`, 'Send message')}</div>
    <div class="prose"><h2>Customer care</h2><p>Phone and email go here once you have them.</p><h2>Head office</h2><p>Your registered office address goes here.</p><h2>Quick help</h2><p><a class="link" href="#track">Track an order</a><br><a class="link" href="#returns">Returns & exchanges</a><br><a class="link" href="#faq">FAQs</a></p></div></div>`);
}
const POLICY = {
  returns: ['Return & exchange policy', ['Unused items in original packaging can be returned or exchanged within 7 days of delivery.', 'Food, treats and grooming liquids can be returned only if the seal is unbroken.', 'Personalised items can\'t be returned unless they arrive damaged.', 'Refunds go back to your original payment method within 5 to 7 working days after we receive the item.']],
  shipping: ['Shipping & delivery policy', ['Free shipping on orders above ₹999. Below that, shipping is ₹79.', 'Most metro orders arrive in 1 to 3 days. Other areas take 3 to 7 days.', 'You get a tracking link by SMS and email once your order ships.']],
  privacy: ['Privacy policy', ['We collect only what we need to deliver your order and support you.', 'We never sell your personal data.', 'You can ask us to delete your account and data at any time.', 'Replace this summary with your full, lawyer-checked privacy policy before launch.']],
  terms: ['Terms of use', ['Prices and offers can change without notice.', 'Product images are for illustration.', 'Replace this summary with your full terms before launch.']]
};
const viewPolicy = k => page(POLICY[k][0], '', `<div class="prose"><ul style="display:grid;gap:12px;font-size:17px;padding-left:20px">${POLICY[k][1].map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="muted">Related: ${Object.entries(POLICY).filter(([x]) => x !== k).map(([x, v]) => `<a class="link" href="#${x}">${v[0]}</a>`).join(' · ')}</p></div>`);
const viewBirthday = () => page('Birthday Club', 'Tell us their birthday and we\'ll send a treat and an offer every year.', `<div style="max-width:560px">${formBox('bday', `${field('bpet', 'Pet\'s name')}<div class="two">${sel('btype', 'Pet', ['Dog', 'Cat'])}${field('bdate', 'Birthday', 'date')}</div>${field('bemail', 'Your email', 'email')}`, 'Join the club')}</div>`, [['Houdini Hub', 'hub']]);
const viewFranchise = () => page('Become a franchisee', 'Open a Houdini Pets store and spa in your city, with our range, training and marketing behind you.', `<div class="pillars" style="margin-bottom:30px">${[['Full range', `All ${P.length} products and our own brands.`], ['Training', 'Store, spa and customer care training for your team.'], ['Marketing', 'Launch support and listing on our app and website.']].map(([t, s]) => `<div class="pillar"><b>${t}</b><p>${s}</p></div>`).join('')}</div><div style="max-width:640px">${formBox('fran', `<div class="two">${field('fname', 'Name')}${field('fphone', 'Phone', 'tel')}</div><div class="two">${field('fcity', 'City')}${sel('fspace', 'Space available', ['Under 500 sq ft', '500 to 1,000 sq ft', 'Over 1,000 sq ft'])}</div>`, 'Send enquiry')}</div>`, [['Houdini Hub', 'hub']]);
const viewSmall = () => page('Small pets', 'Food, bedding and toys for rabbits, guinea pigs and birds are coming soon.', `<div class="empty">${icon('rabbit', 'big')}<p><b>This range is on its way.</b></p><p class="muted">Leave your email and we'll tell you when it launches.</p><form class="news" data-form="small" style="max-width:420px;margin:0 auto"><input type="email" id="f-small" required placeholder="Your email" aria-label="Email"><button class="btn sm">Notify me</button></form><p class="ok" data-ok="small" hidden style="margin-top:10px">${LIVE}</p></div>`);

/* ---------- router ---------- */
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  const m = h.match(/^(c|s|b|p|g|breed|spa)-(.+)$/);
  return m ? { name: m[1], arg: m[2], h } : { name: h, h };
}
const petIntro = { dogs: 'Food, treats, toys, beds and walk gear for every dog, from first-week puppies to slow-walking seniors.', cats: 'Food, litter, trees, toys and treats for indoor explorers and sunny-window nappers.' };
let bnrTimer = 0;
function render() {
  const r = route(); const app = $('#app'); let html = '', coll = null;
  if (r.name !== 'p') pdp = { v: 0, q: 1, img: 0 };
  switch (r.name) {
    case 'home': html = viewHome(); break;
    case 'dogs': case 'cats': coll = { key: r.name, title: `Shop for ${r.name}`, intro: petIntro[r.name], crumbs: [[r.name === 'dogs' ? 'Dogs' : 'Cats']], items: byPet(r.name), circles: circlesOfPet(r.name) }; break;
    case 'c': { const g = groupOf(r.arg); if (g) coll = { key: r.h, title: g.name, intro: `${g.petLabel}: ${g.subs.map(s => s.name).join(', ')}.`, crumbs: [[g.petLabel, g.pet], [g.name]], items: P.filter(p => p.group === g), circles: circlesOfGroup(g) }; break; }
    case 's': { const s = SUBS[r.arg]; if (s) coll = { key: r.h, title: s.name === s.group.name ? s.name : `${s.group.petLabel === 'Cats' && !/cat/i.test(s.name) ? 'Cat ' : ''}${s.name}`, intro: '', crumbs: [[s.group.petLabel, s.pet], [s.group.name, 'c-' + s.group.slug], [s.name]], items: P.filter(p => p.sub === s), circles: circlesOfGroup(s.group) }; break; }
    case 'b': { const b = BRAND[r.arg]; if (b) coll = { key: r.h, title: b.name, intro: `${b.tag}. ${b.deal}.`, crumbs: [['Brands', 'brands'], [b.name]], items: P.filter(p => p.brand === b.slug) }; break; }
    case 'breed': { const b = BREEDS.find(x => slug(x) === r.arg); if (b) coll = { key: r.h, title: `Shop for your ${b}`, intro: `Everyday essentials that suit a ${b}. Check the size guide on clothing, beds and harnesses.`, crumbs: [['Dogs', 'dogs'], [b]], items: byPet('dogs'), circles: circlesOfPet('dogs') }; break; }
    case 'treats': coll = { key: 'treats', title: 'Treats', intro: 'Biscuits, chews and lickables for dogs and cats. Buy 4, get 1 free on Houdini Bites.', crumbs: [['Treats']], items: P.filter(isTreat), circles: [...circlesOfGroup(groupOf('dog-treats')), ...circlesOfGroup(groupOf('cat-treats'))] }; break;
    case 'beds-toys': coll = { key: 'beds-toys', title: 'Beds & toys', intro: 'Somewhere soft to sleep and something to chase.', crumbs: [['Beds & toys']], items: P.filter(p => /bedding|toys|cat-beds/.test(p.group.slug)), circles: ['dog-bedding', 'dog-toys', 'cat-toys', 'cat-beds'].map(s => groupOf(s)).map(g => [`${g.petLabel === 'Cats' && !/cat|trees/i.test(g.name) ? 'Cat ' : ''}${g.name}`, 'c-' + g.slug, g.icon]) }; break;
    case 'puppies': coll = { key: 'puppies', title: 'For puppies', intro: 'Food, treats, toys and training basics for the first year.', crumbs: [['Dogs', 'dogs'], ['Puppies']], items: P.filter(p => /puppy|teething|training|chew-toys|plush|crate|pee/i.test(p.name + p.sub.slug)) }; break;
    case 'kittens': coll = { key: 'kittens', title: 'For kittens', intro: 'Gentle food, first toys and a cosy bed for little climbers.', crumbs: [['Cats', 'cats'], ['Kittens']], items: P.filter(p => p.pet === 'cats' && /kitten|plush|wand|scratch|litter|tent|carrier/i.test(p.name + p.sub.slug)) }; break;
    case 'offers': coll = { key: 'offers', title: 'Offer Zone', intro: 'Every product on sale right now, biggest discounts first.', crumbs: [['Offer Zone']], items: P.filter(p => offPct(p) > 0) }; break;
    case 'new': coll = { key: 'new', title: "Winter '26 and new arrivals", intro: 'The latest drops for dogs and cats.', crumbs: [['New']], items: P.filter(p => p.badge === 'NEW' || /winter/.test(p.group.slug)) }; break;
    case 'p': { const p = PID[r.arg]; if (p) html = viewProduct(p); break; }
    case 'g': { const g = GUIDES.find(x => x.id === r.arg); if (g) html = viewGuide(g); break; }
    case 'spa': if (r.arg && SVC[r.arg]) spaPick = r.arg; html = viewSpa(); break;
    case 'brands': html = viewBrands(); break;
    case 'stores': html = viewStores(); break;
    case 'hub': html = viewHub(); break;
    case 'adopt': html = viewAdopt(); break;
    case 'foundation': html = viewFoundation(); break;
    case 'learn': html = viewLearn(); break;
    case 'about': html = viewAbout(); break;
    case 'wishlist': html = viewWishlist(); break;
    case 'cart': html = viewCart(); break;
    case 'account': html = viewAccount(); break;
    case 'track': html = viewTrack(); break;
    case 'contact': html = viewContact(); break;
    case 'returns': case 'shipping': case 'privacy': case 'terms': html = viewPolicy(r.name); break;
    case 'faq': html = page('Frequently asked questions', '', faqList(FAQS)); break;
    case 'birthday-club': html = viewBirthday(); break;
    case 'franchise': html = viewFranchise(); break;
    case 'small-animals': html = viewSmall(); break;
  }
  if (coll) html = collection(coll);
  if (!html) html = page('Page not found', 'That page has moved or doesn\'t exist.', '<a class="btn" href="#home">Back to home</a>');
  app.innerHTML = html;
  if (coll) paintC(); else C = null;
  clearInterval(bnrTimer);
  const bnr = $('#bnr');
  if (bnr) {
    const dots = $$('[data-slide]');
    const cur = () => Math.round(bnr.scrollLeft / (bnr.clientWidth || 1));
    bnr.addEventListener('scroll', () => { const i = cur(); dots.forEach((d, j) => d.toggleAttribute('aria-current', i === j)); }, { passive: true });
    bnrTimer = setInterval(() => { if (document.hidden || !bnr.isConnected) return; const n = (cur() + 1) % dots.length; bnr.scrollTo?.({ left: bnr.clientWidth * n, behavior: 'smooth' }); }, 6000);
  }
  $('#fseo').innerHTML = r.name === 'home' ? homeSeo() : '';
  if (r.name === 'spa') { const s = $('#f-svc'); if (s) s.value = SVC[spaPick].name; }
  const top = { dogs: 'dogs', cats: 'cats', brands: 'brands', offers: 'offers', spa: 'spa', hub: 'hub', franchise: 'franchise' };
  const navKey = r.name === 'p' ? PID[r.arg]?.pet : r.name === 'c' ? groupOf(r.arg)?.pet : r.name === 's' ? SUBS[r.arg]?.pet : r.name === 'b' ? 'brands' : top[r.name];
  $$('[data-nav]').forEach(a => a.classList.toggle('act', a.dataset.nav === navKey));
  $$('[data-b]').forEach(a => a.classList.toggle('act', a.dataset.b === r.name));
  const t = $('#app h1')?.textContent; document.title = r.name === 'home' || !t ? 'Houdini Pets: pet store for dogs and cats' : `${t} | Houdini Pets`;
  if (r.name === 'spa' && r.arg) setTimeout(() => $('#book')?.scrollIntoView(), 30);
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button, a'); if (!t) return;
  const d = t.dataset;
  if (d.open) { e.preventDefault(); openLayer(d.open); return; }
  if ('close' in d) { closeLayers(); if (t.tagName === 'BUTTON') return; }
  if (t.parentElement?.classList.contains('acc') && t.tagName === 'BUTTON') { t.parentElement.classList.toggle('open'); return; }
  if (d.wish) { e.preventDefault(); toggleWish(d.wish); return; }
  if (d.add) { addToCart(d.add); return; }
  if (d.sdir) { const b = $('#bnr'), n = $$('[data-slide]').length, i = (Math.round(b.scrollLeft / (b.clientWidth || 1)) + +d.sdir + n) % n; b.scrollTo ? b.scrollTo({ left: b.clientWidth * i, behavior: 'smooth' }) : (b.scrollLeft = b.clientWidth * i); return; }
  if (d.copy) { navigator.clipboard?.writeText(d.copy).catch(() => {}); toast(`Code ${d.copy} copied`); return; }
  if (d.slide) { const b = $('#bnr'); b.scrollTo ? b.scrollTo({ left: b.clientWidth * +d.slide, behavior: 'smooth' }) : (b.scrollLeft = b.clientWidth * +d.slide); return; }
  if (d.quick) { quickTab = d.quick; $$('[data-quick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.quick === quickTab)); $('[data-quick-box]').innerHTML = rail(quickItems(), p => card(p, { add: true })); return; }
  if (d.rail) { const s = $('#' + d.rail + ' .scroll'); s.scrollBy({ left: d.dir * s.clientWidth * .8, behavior: 'smooth' }); return; }
  if (d.q !== undefined && t.closest('#srch')) { $('#q').value = d.q; paintSearch(d.q); return; }
  if (d.q !== undefined) { const l = cart[+d.q]; l.q += +d.d; if (l.q < 1) cart.splice(+d.q, 1); saveCart(); paintCart(); return; }
  if (d.rm !== undefined) { cart.splice(+d.rm, 1); saveCart(); paintCart(); return; }
  if (d.v !== undefined) { pdp.v = +d.v; keepScroll(render); return; }
  if (d.img !== undefined) { pdp.img = +d.img; keepScroll(render); return; }
  if (d.pq) { pdp.q = Math.max(1, pdp.q + +d.pq); t.parentElement.querySelector('span').textContent = pdp.q; return; }
  if (d.addp) { addToCart(d.addp, pdp.v, pdp.q); return; }
  if (d.buyp) { addToCart(d.buyp, pdp.v, pdp.q); location.hash = 'cart'; return; }
  if ('clear' in d) { Object.values(C.f).forEach(s => s.clear()); C.n = 24; paintC(); return; }
  if (d.unf) { const [k, v] = d.unf.split('|'); C.f[k].delete(v); paintC(); return; }
  if ('more' in d) { C.n += 24; paintC(); return; }
  if ('seeall' in d) { closeLayers(); $('[data-cgrid]')?.scrollIntoView(); return; }
  if (d.slot) { spaSlot = d.slot; $$('[data-slot]').forEach(b => b.setAttribute('aria-pressed', b.dataset.slot === spaSlot)); return; }
  if (d.city !== undefined) { keepScroll(() => { $('#app').innerHTML = viewStores(d.city); }); return; }
  if (d.jump) { e.preventDefault(); $('#' + d.jump)?.scrollIntoView({ behavior: 'smooth' }); return; }
  if ('checkout' in d) { $('[data-ok=checkout]').hidden = false; return; }
});
const keepScroll = fn => { const y = scrollY; fn(); scrollTo(0, y); };
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.f) { const s = C.f[t.dataset.f]; t.checked ? s.add(t.value) : s.delete(t.value); C.n = 24; paintC(); }
  if (t.id === 'sort') { C.sort = t.value; paintC(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, k = f.dataset.form;
  if (k === 'pin') { const v = $('#f-pin').value.trim(); if (!/^[1-8]\d{5}$/.test(v)) { toast('Enter a valid 6-digit pincode'); return; } pincode = v; store.set('pin', v); $$('[data-pin]').forEach(x => x.textContent = v); closeLayers(); toast('Pincode saved'); return; }
  if (k === 'pdpin') { const v = $('#f-pdpin').value.trim(); $('[data-pinmsg]').textContent = deliveryMsg(v); if (/^[1-8]\d{5}$/.test(v)) { pincode = v; store.set('pin', v); $$('[data-pin]').forEach(x => x.textContent = v); } return; }
  const ok = $(`[data-ok="${k}"]`); if (ok) ok.hidden = false;
  f.reset();
});
$('#q').addEventListener('input', e => paintSearch(e.target.value));
$('#scrim').addEventListener('click', closeLayers);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLayers(); });
addEventListener('hashchange', () => { closeLayers(); render(); if (!/^spa-/.test(location.hash.slice(1))) scrollTo(0, 0); });
addEventListener('claude:export', e => e.detail?.setRows?.('#app', P.map(p => ({ Product: p.name, Brand: BRAND[p.brand].name, Pet: p.group.petLabel, Category: p.group.name, Subcategory: p.sub.name, Price: inr(p.price), MRP: p.mrp ? inr(p.mrp) : '' }))));

chrome(); render();
window.HP = { P, GROUPS, BRANDS, SUBS };
}
