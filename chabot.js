// Peeking Chachi chat (PRD 18, DESIGN.md: Peeking Chachi chat). Chachi peeks in from the right; tap her to chat with cha-bot.
(() => {
  const page = location.pathname.split('/').pop() || 'index.html';
  if (page === 'chat.html') return; // the full chat is already on that page
  const KEY = 'chabotChat';
  const SUGG = ["I'm a beginner. Where do I start?", 'Best powder for an iced latte?', 'What should I buy in Uji?'];
  const HELLO = "Hi! I'm cha-bot, Chachi's matcha helper. Ask me anything about matcha!";
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY) || '[]').filter((m) => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant')); } catch (e) { history = []; }
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-20))); } catch (e) { /* storage full or blocked: chat still works */ } };

  const peek = document.createElement('button');
  peek.type = 'button'; peek.className = 'peek'; peek.setAttribute('aria-label', 'Chat with Chachi'); peek.setAttribute('aria-expanded', 'false'); peek.setAttribute('aria-controls', 'chabot');
  peek.innerHTML = '<span class="pbub" aria-hidden="true">chat?</span><img src="img/chachi-wave.webp" alt="" draggable="false">';

  const card = document.createElement('section');
  card.className = 'chabot'; card.id = 'chabot'; card.hidden = true; card.setAttribute('role', 'dialog'); card.setAttribute('aria-labelledby', 'cb-title');
  card.innerHTML = `<header><img src="img/chachi-wave.webp" alt=""><h2 class="sweet" id="cb-title">cha-bot</h2><button type="button" class="cbx" aria-label="Close chat">✕</button></header>
<div class="cblog" aria-live="polite"></div>
<div class="cbsugg"></div>
<form class="cbask" novalidate><label for="cb-q" class="vh">Your question</label><textarea id="cb-q" rows="2" maxlength="500" placeholder="Ask about matcha…"></textarea><button class="btn go" type="submit">Send</button></form>
<p class="cbbad" role="alert" hidden></p>
<a class="cbfull" href="chat.html">Open full chat →</a>`;
  document.body.append(peek, card);

  const log = card.querySelector('.cblog'), q = card.querySelector('textarea'), send = card.querySelector('.cbask button'), bad = card.querySelector('.cbbad'), sugg = card.querySelector('.cbsugg');
  function bubble(role, text) { const d = document.createElement('div'); d.className = 'cbmsg ' + (role === 'user' ? 'me' : 'her'); d.textContent = text; log.appendChild(d); log.scrollTop = log.scrollHeight; }
  function draw() {
    log.innerHTML = ''; bubble('assistant', HELLO); history.forEach((m) => bubble(m.role, m.content));
    sugg.innerHTML = history.length ? '' : SUGG.map((s) => `<button type="button" class="btn line">${esc(s)}</button>`).join('');
  }
  function open() { draw(); card.hidden = false; peek.classList.add('away'); peek.setAttribute('aria-expanded', 'true'); log.scrollTop = log.scrollHeight; q.focus(); }
  function close() { card.hidden = true; peek.classList.remove('away'); peek.setAttribute('aria-expanded', 'false'); peek.focus(); }
  peek.addEventListener('click', (e) => { e.stopPropagation(); open(); });
  card.querySelector('.cbx').addEventListener('click', close);
  card.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  card.addEventListener('pointerdown', (e) => e.stopPropagation()); // don't start drags on the page behind
  sugg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { q.value = b.textContent; ask(); } });
  q.addEventListener('input', () => (bad.hidden = true));
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(); } });
  card.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ask(); });

  let busy = false;
  async function ask() {
    if (busy) return;
    const text = q.value.trim();
    if (!text) { bad.textContent = '✗ Type a question first.'; bad.hidden = false; return; }
    if (text.length > 500) { bad.textContent = '✗ Keep it under 500 characters.'; bad.hidden = false; return; }
    busy = true; history.push({ role: 'user', content: text }); sugg.innerHTML = ''; bubble('user', text); q.value = '';
    send.disabled = true; send.textContent = 'Sending…';
    const typing = document.createElement('div'); typing.className = 'cbtyping'; typing.textContent = 'cha-bot is typing…'; log.appendChild(typing); log.scrollTop = log.scrollHeight;
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history }) });
      if (!response.ok) throw new Error('Chat request failed: ' + response.status);
      const data = await response.json();
      if (!data || typeof data.reply !== 'string') throw new Error('Chat reply missing');
      typing.remove(); history.push({ role: 'assistant', content: data.reply }); keep(); bubble('assistant', data.reply);
    } catch (error) {
      console.error(error); typing.remove(); history.pop(); log.lastElementChild && log.lastElementChild.remove();
      bad.textContent = "cha-bot isn't responding right now. Your question is back in the box. Try again in a moment."; bad.hidden = false; q.value = text;
    } finally { busy = false; send.disabled = false; send.textContent = 'Send'; }
  }
})();
