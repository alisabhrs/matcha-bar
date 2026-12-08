// Shared helpers for every page: catalog, sign-in, saved lists (Supabase), nav and safe text.
// SUPABASE_URL and SUPABASE_ANON_KEY come from config.js. They are public by design:
// Row Level Security on the "saved" table is what keeps each person's lists private.

const db = window.supabase && /^https:\/\//.test(window.SUPABASE_URL || '') ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY) : null;

// ---------- catalog ----------
async function loadCatalog() {
  try {
    const response = await fetch('matcha.json');
    if (!response.ok) throw new Error('Catalog request failed: ' + response.status);
    const data = await response.json();
    return data.powders || [];
  } catch (error) {
    console.error(error);
    throw new Error("Couldn't load the catalog. Check your connection and reload.");
  }
}

// ---------- auth ----------
async function currentUser() {
  if (!db) return null;
  try { const { data } = await db.auth.getSession(); return data.session ? data.session.user : null; } catch (e) { return null; }
}
async function signOut() { try { await db.auth.signOut(); } catch (e) { console.error(e); } location.href = 'index.html'; }

// ---------- saved lists ----------
// Rows in "saved": { powder_id, list: 'watch' | 'pantry' | 'shelf' (shown as "My collection") | 'fav', rating, again (true / false / null = not decided), tried_on, note (up to 500 characters) }
async function getLists() {
  const empty = { watch: [], pantry: [], shelf: [], fav: [] };
  if (!db) return empty;
  try {
    const { data, error } = await db.from('saved').select('powder_id,list,rating,again,tried_on,position,note').order('position').order('created_at');
    if (error) throw error;
    const lists = { watch: [], pantry: [], shelf: [], fav: [] };
    for (const r of data) {
      if (r.list === 'shelf') lists.shelf.push({ id: r.powder_id, rating: r.rating || 0, again: r.again === true ? true : r.again === false ? false : null, date: r.tried_on, note: r.note || '' });
      else lists[r.list].push(r.powder_id);
    }
    return lists;
  } catch (error) {
    console.error(error);
    throw new Error("Couldn't load your lists. Try again in a moment.");
  }
}
async function addTo(list, powderId, extra) {
  // A new pantry tin goes at the end of the shelves: seconds since 1970 sort after the 1, 2, 3… a drag saves.
  const at = list === 'pantry' ? { position: Math.floor(Date.now() / 1000) } : {};
  const { error } = await db.from('saved').upsert({ powder_id: powderId, list, ...at, ...(extra || {}) }, { onConflict: 'user_id,powder_id,list' });
  if (error) throw error;
}
async function removeFrom(list, powderId) {
  const { error } = await db.from('saved').delete().eq('list', list).eq('powder_id', powderId);
  if (error) throw error;
}
async function setPantryOrder(ids) {
  const results = await Promise.all(ids.map((id, i) => db.from('saved').update({ position: i + 1 }).eq('list', 'pantry').eq('powder_id', id)));
  const failed = results.find((r) => r.error); if (failed) throw failed.error;
}
// tasting goal (PRD 17): one row per user in `goals`
async function getGoal() {
  if (!db) return null;
  const { data, error } = await db.from('goals').select('target').maybeSingle();
  if (error) throw error;
  return data ? data.target : null;
}
async function setGoal(userId, target) {
  const { error } = await db.from('goals').upsert({ user_id: userId, target, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) throw error;
}
// feedback to the creator (PRD 22): insert only, nobody can read it back
async function sendFeedback(kind, message, replyOk) {
  if (!db) throw new Error('no database');
  const { error } = await db.from('feedback').insert({ kind, message, reply_ok: replyOk, page: 'about.html' });
  if (error) throw error;
}
async function updateShelf(powderId, patch) {
  const { error } = await db.from('saved').update(patch).eq('list', 'shelf').eq('powder_id', powderId);
  if (error) throw error;
}

// ---------- nav ----------
async function renderNav(current) {
  const nav = document.querySelector('nav');
  const user = await currentUser();
  const link = (href, text) => `<a href="${href}"${current === href ? ' aria-current="page"' : ''}>${text}</a>`;
  nav.innerHTML = `<a class="logo" href="index.html" aria-label="matcha bar, home"><img src="img/chachi-wave.webp" alt="" width="52" height="51"><span class="sweet">matcha bar</span></a>
<div class="links">${link('index.html', 'Catalog')}${link('make.html', 'Make your matcha')}${link('chat.html', 'Ask cha-bot')}${link('where.html', 'Where to buy')}${link('lists.html', 'My lists')}${link('about.html', 'About')}</div>
${user ? `<span class="who"><span class="mono">${esc(user.email)}</span><button class="btn cta" id="signout" title="Signed in as ${esc(user.email)}">Sign out</button></span>` : `<a class="btn cta" href="signin.html?next=${encodeURIComponent(location.pathname.split('/').pop() || 'index.html')}">Sign in</a>`}`;
  const so = document.getElementById('signout'); if (so) so.onclick = signOut;
  return user;
}

// ---------- small helpers ----------
function esc(text) {
  return String(text ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function formatPrice(p) {
  return p.currency === 'JPY' ? '¥' + Number(p.price).toLocaleString('en-US') : '$' + Number(p.price).toFixed(2);
}
const BRAND_COLORS = { 'Ippodo': '#A9C27A', 'Marukyu Koyamaen': '#F2C4D3', 'Nakamura Tokichi': '#B9C9D8', 'Yamamasa Koyamaen': '#E7C98A', 'Kanbayashi Shunsho': '#D9B8E0', 'Horii Shichimeien': '#9FCFC0' };
function tinHTML(p) {
  if (p.img) return `<div class="tin photo"><img src="${esc(p.img)}" alt="" loading="lazy" width="90" height="120" onerror="this.parentNode.classList.remove('photo');this.remove()"></div>`;
  return `<div class="tin" aria-hidden="true"><i style="background:${BRAND_COLORS[p.brand] || '#A9C27A'}"><b></b><span>${esc(p.name)}</span></i></div>`;
}
function goSignIn() { location.href = 'signin.html?next=' + encodeURIComponent(location.pathname.split('/').pop() || 'index.html'); }
