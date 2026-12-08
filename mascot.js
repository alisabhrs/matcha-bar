// Chachi, the matcha mascot (DESIGN.md: Chachi). Scattered on every page; tap for a tip, hover to wiggle.
(() => {
  const POSES = ['wave', 'whisk', 'cup', 'sleep', 'jump'];
  const TIPS = [
    'Sift your matcha first. No lumps!',
    'Water around 175°F (80°C), never boiling.',
    'Soak the whisk in warm water first so the tines bend.',
    'Whisk in a quick M shape, not circles!',
    'Usucha is thin and frothy. Koicha is thick and silky.',
    'Open tins taste best within a few weeks.',
    'Keep your tin cold and the lid on tight.',
    'Uji is a short train ride from Kyoto!',
    'Sip. Stamp. Repeat. 🍵'
  ];
  const PAGE = {
    'index.html': ['Welcome in! Not sure where to start? Try Get my picks.', 'Tap ♡ Want to try on a powder to save it.'],
    'make.html': ['Tell cha-bot an idea and we\'ll make it together!', 'Heat the kettle first, then bloom the whisk.'],
    'chat.html': ['Ask cha-bot anything about matcha!'],
    'where.html': ['Tap Directions and Google Maps takes you there.'],
    'lists.html': ['Tried one? Give it stars!', 'Finished a tin? Move it to your collection.'],
    'signin.html': ['Sign in so your lists follow you to your phone!'],
    'about.html': ['Hi, I\'m Chachi! Dress me up!', 'Try me in sakura pink!']
  };
  // where Chachi sits on each page: [selector, pose, kind]  kind: 'title' (after the heading text) | 'corner' (sits on the element's corner)
  const SPOTS = {
    'index.html': [['.hero .shop', 'whisk', 'corner'], ['.steps h2', 'wave', 'title'], ['#catalog h2', 'cup', 'title']],
    'make.html': [['aside h1', 'whisk', 'title'], ['#dh', 'wave', 'title'], ['#done h2', 'jump', 'title']],
    'chat.html': [['main h1, h1', 'wave', 'title']],
    'where.html': [['h1', 'cup', 'title']],
    'lists.html': [['h1', 'jump', 'title']],
    'signin.html': [['h1', 'wave', 'title']],
    'about.html': [['#who h2', 'jump', 'title']]
  };
  const page = location.pathname.split('/').pop() || 'index.html';
  const lines = [...(PAGE[page] || []), ...TIPS];
  let n = Math.floor(Math.random() * TIPS.length);
  const src = (pose) => `img/chachi-${pose}.webp`;
  const all = [];

  function make(pose, kind) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `chachi ${kind}`; b.dataset.pose = pose;
    b.setAttribute('aria-label', 'Chachi the matcha sprite. Tap for a tip');
    b.style.setProperty('--tilt', (Math.random() * 14 - 7).toFixed(1) + 'deg');
    b.style.setProperty('--delay', (-Math.random() * 3).toFixed(2) + 's');
    b.innerHTML = `<img src="${src(pose)}" alt="" draggable="false"><span class="cbub" role="status" aria-live="polite"></span>`;
    b.addEventListener('pointerdown', (e) => e.stopPropagation()); // don't start a drag on the 3D counter
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); talk(b, lines[n++ % lines.length]); });
    all.push(b);
    return b;
  }
  function talk(b, text, pose = 'jump') {
    const img = b.querySelector('img'), bub = b.querySelector('.cbub');
    b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop');
    img.src = src(pose); clearTimeout(b._p); b._p = setTimeout(() => { img.src = src(b.dataset.pose); }, 900);
    bub.textContent = text; b.classList.add('talk');
    fit(bub); requestAnimationFrame(() => fit(bub)); // again after layout settles (fonts can move the heading)
    clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('talk'), 4000);
  }
  // keep the bubble inside the screen
  function fit(bub) {
    const btn = bub.parentNode.getBoundingClientRect(), w = bub.offsetWidth, pad = 8, vw = document.documentElement.clientWidth;
    const want = btn.left + btn.width / 2 - w / 2, left = Math.max(pad, Math.min(vw - pad - w, want));
    bub.style.left = Math.round(left - btn.left) + 'px';
  }
  function place() {
    (SPOTS[page] || []).forEach(([sel, pose, kind]) => {
      const el = document.querySelector(sel);
      if (!el || el.querySelector(':scope > .chachi')) return;
      if (kind === 'corner') { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; }
      el.appendChild(make(pose, kind));
    });
  }
  // a sleepy Chachi in empty states (they are drawn later by each page's script)
  function napInEmpties() {
    document.querySelectorAll('.empty:not([data-chachi])').forEach((e) => { e.dataset.chachi = '1'; e.prepend(make('sleep', 'nap')); });
  }
  place(); napInEmpties();
  new MutationObserver(() => { place(); napInEmpties(); }).observe(document.body, { childList: true, subtree: true });

  // other scripts can make Chachi cheer: window.chachi.cheer('You made it!')
  window.chachi = {
    // add a Chachi to any element: window.chachi.spawn(el, 'wave', 'feed')
    spawn(el, pose, kind) { const b = make(pose, kind); el.appendChild(b); return b; },
    // make one talk; keep = true changes its resting pose too
    say(b, text, pose, keep) { if (keep) b.dataset.pose = pose; talk(b, text, pose || 'jump'); },
    cheer(text) {
      const vis = all.filter((b) => b.isConnected && b.getClientRects().length);
      const inView = vis.find((b) => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
      const b = inView || vis[0]; if (b) talk(b, text);
    }
  };
})();
