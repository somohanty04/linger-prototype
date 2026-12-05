// Linger quick tour: bubbles point at each feature on a practice letter, and the reader does each step themselves.
// A step only moves on when the reader has really done it (Linger's page script tells us through window events).
// Loaded before content.js: LINGER_TOUR tells it to underline here whatever the settings say, and to keep this page's
// changes (easier words, saving) from touching the reader's real settings and saved words.
window.LINGER_TOUR = true;
(() => {
  'use strict';
  const mac = /Mac|iPhone|iPad/.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '');
  const ui = () => { const h = document.getElementById('linger-ui'); return h && h.shadowRoot; };
  const card = () => { const r = ui(); return r && r.querySelector('.wc'); };
  const STEPS = [
    {
      emoji: '👆', title: 'Click a word with dots under it',
      text: 'Try <b>delinquent</b>. A card explains it.',
      target: () => document.querySelector('.linger-w[data-k="delinquent"]'),
      prefer: ['below', 'above'],
      done: 'word'
    },
    {
      emoji: '✋', title: 'Drag the card by its blue top',
      text: 'Move it anywhere, so you can keep reading.',
      alt: 'Click a word with dots first, then drag its card by the blue top.',
      target: () => { const c = card(); return c ? c.querySelector('.wc-top') : document.querySelector('.linger-w[data-k="delinquent"]'); },
      prefer: ['right', 'left', 'above', 'below'],
      done: 'moved'
    },
    {
      emoji: '🖍️', title: 'Highlight a few words',
      text: 'Drag over the words in the box, then click <b>✦ Explain</b>.',
      start: () => window.__lingerAPI && window.__lingerAPI.closeCard(),
      target: () => document.getElementById('t-phrase'),
      prefer: ['above', 'below'],
      done: 'phrase'
    },
    {
      emoji: '🪄', title: 'Show easier words',
      text: `Press <kbd>${mac ? '⌥ Option' : 'Alt'}</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>. Easier words pop up next to hard ones.`,
      target: () => document.getElementById('t-para'),
      prefer: ['above', 'below'],
      done: 'easy'
    }
  ];
  let i = 0, root, ring, bubble, timer, finished = false;

  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function mount() {
    root = el('div'); root.id = 'tour';
    ring = el('div', 't-ring'); ring.hidden = true;
    root.append(ring);
    document.documentElement.appendChild(root);
    show();
    timer = setInterval(position, 200); // the card moves and grows; keep up with it
    addEventListener('resize', position); addEventListener('scroll', position, { passive: true });
  }
  const dots = () => `<span class="t-dots" aria-label="Step ${i + 1} of ${STEPS.length}">${STEPS.map((_, n) => `<i class="${n < i ? 'done' : n === i ? 'on' : ''}"></i>`).join('')}</span>`;
  function show() {
    const s = STEPS[i];
    if (s.start) s.start();
    if (bubble) bubble.remove();
    bubble = el('div', 't-bubble', `<div class="t-head">${dots()}<button type="button" class="t-skip">Skip tour</button></div>
      <div class="t-main"><span class="t-emoji" aria-hidden="true">${s.emoji}</span><div><p class="t-title">${s.title}</p><p class="t-text">${s.text}</p></div></div>
      <p class="t-wait">Your turn!</p>
      <div class="t-cheer" aria-hidden="true"><span>✓</span>${['Nice!', 'You got it!', 'Great!', 'Perfect!'][i % 4]}</div>`);
    bubble.setAttribute('role', 'dialog'); bubble.setAttribute('aria-live', 'polite'); bubble.setAttribute('aria-label', `Linger tour, step ${i + 1} of ${STEPS.length}`);
    bubble.querySelector('.t-skip').onclick = stop;
    root.append(bubble);
    position();
  }
  // Put the bubble next to its target without covering the open Linger card or the Explain button.
  const hit = (a, b) => b && !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
  function position() {
    if (!bubble || finished) return;
    if (document.documentElement.lastElementChild !== root) document.documentElement.appendChild(root); // stay above Linger's layer
    const s = STEPS[i], t = s.target();
    const c = card(), chip = ui() && ui().querySelector('.selchip');
    const textEl = bubble.querySelector('.t-text');
    const useAlt = s.alt && !c;
    if (s.alt && textEl.dataset.alt !== String(useAlt)) { textEl.dataset.alt = String(useAlt); textEl.innerHTML = useAlt ? s.alt : s.text; }
    const bw = bubble.offsetWidth, bh = bubble.offsetHeight, m = 16;
    bubble.classList.remove('t-below', 't-above', 't-free');
    if (!t || !t.getClientRects().length) { ring.hidden = true; free(bw, bh); return; }
    const r = t.getBoundingClientRect();
    ring.hidden = false;
    Object.assign(ring.style, { left: r.left - 6 + 'px', top: r.top - 5 + 'px', width: r.width + 12 + 'px', height: r.height + 10 + 'px' });
    const avoid = [c && c.getBoundingClientRect(), chip && chip.getBoundingClientRect()].filter(Boolean);
    const cx = r.left + Math.min(r.width, 200) / 2;
    const spots = {
      below: [cx - 36, r.bottom + m, 't-below'],
      above: [cx - 36, r.top - m - bh, 't-above'],
      right: [(c ? c.getBoundingClientRect().right : r.right) + m, r.top, 't-free'],
      left: [(c ? c.getBoundingClientRect().left : r.left) - m - bw, r.top, 't-free']
    };
    for (const k of s.prefer) {
      let [x, y, cls] = spots[k];
      if ((k === 'right' && x + bw > innerWidth - 8) || (k === 'left' && x < 8)) continue;
      x = Math.min(Math.max(12, x), innerWidth - bw - 12);
      if (y < 8 || y + bh > innerHeight - 8) { if (k === 'right' || k === 'left') y = Math.min(Math.max(8, y), innerHeight - bh - 8); else continue; }
      const box = { left: x, top: y, right: x + bw, bottom: y + bh };
      if (avoid.some((a) => hit(box, a))) continue;
      bubble.classList.add(cls);
      bubble.style.left = x + 'px'; bubble.style.top = y + 'px';
      bubble.style.setProperty('--ax', Math.min(Math.max(20, cx - x), bw - 20) + 'px');
      return;
    }
    free(bw, bh);
  }
  // No good spot next to the target: the bottom corner farthest from the open card.
  function free(bw, bh) {
    const c = card(), left = c && c.getBoundingClientRect().left > innerWidth / 2;
    bubble.classList.add('t-free');
    bubble.style.left = (left ? 16 : innerWidth - bw - 16) + 'px';
    bubble.style.top = innerHeight - bh - 16 + 'px';
  }
  function advance(kind) {
    if (finished || !bubble || STEPS[i].done !== kind || bubble.classList.contains('t-yay')) return;
    bubble.classList.add('t-yay'); ring.hidden = true;
    setTimeout(() => { i += 1; if (i < STEPS.length) show(); else end(); }, 1100);
  }
  addEventListener('linger-card-opened', (e) => advance(e.detail && e.detail.type));
  addEventListener('linger-card-moved', () => advance('moved'));
  // Easier words: watch for the first purple box on the page.
  setInterval(() => { if (!finished && STEPS[i] && STEPS[i].done === 'easy' && document.querySelector('.linger-w[data-ez]')) advance('easy'); }, 300);

  function end() {
    finished = true; clearInterval(timer); ring.hidden = true;
    if (window.__lingerAPI) window.__lingerAPI.closeCard();
    if (bubble) bubble.remove();
    bubble = el('div', 't-bubble t-end t-free', `<span class="t-emoji" aria-hidden="true">🎉</span>
      <p class="t-title">You’re ready!</p>
      <p class="t-text">Linger works like this on every website. Use the round Linger button in the corner to ask about a page. Open this tour again any time from the Linger menu.</p>
      <div class="t-btns"><button type="button" class="t-btn" id="tAgain">Do it again</button><button type="button" class="t-btn primary" id="tDone">Start reading</button></div>`);
    bubble.setAttribute('role', 'dialog'); bubble.setAttribute('aria-label', 'Linger tour finished');
    root.append(bubble);
    bubble.style.left = (innerWidth - bubble.offsetWidth) / 2 + 'px';
    bubble.style.top = Math.max(16, (innerHeight - bubble.offsetHeight) / 2) + 'px';
    bubble.querySelector('#tAgain').onclick = () => location.reload();
    bubble.querySelector('#tDone').onclick = () => window.close();
    bubble.querySelector('#tDone').focus();
    confetti();
  }
  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#5362FF', '#6D79FF', '#B1B7FF', '#44C9E6', '#FFD98A', '#1F2AA8'];
    for (let n = 0; n < 60; n++) {
      const p = el('i', 't-confetti');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[n % colors.length];
      p.style.setProperty('--x', (Math.random() * 200 - 100).toFixed(0) + 'px');
      p.style.setProperty('--r', (Math.random() * 900 - 450).toFixed(0) + 'deg');
      p.style.setProperty('--d', (1.2 + Math.random() * 1.2).toFixed(2) + 's');
      p.style.animationDelay = (Math.random() * 0.3).toFixed(2) + 's';
      root.append(p); setTimeout(() => p.remove(), 3000);
    }
  }
  function stop() { finished = true; clearInterval(timer); if (root) root.remove(); }
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && finished && bubble && bubble.classList.contains('t-end')) stop(); });

  // Start once the words are underlined (Linger's page script does that in small batches).
  addEventListener('DOMContentLoaded', () => {
    let tries = 0;
    const wait = setInterval(() => { if (document.querySelector('.linger-w[data-k="delinquent"]') || ++tries > 40) { clearInterval(wait); mount(); } }, 150);
  });
})();
