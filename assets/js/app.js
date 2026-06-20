/* ============================================================
   MOMENTS — Shared Behaviors
   Used by every page: scroll reveal + a reusable floating
   particle generator (hearts, confetti, sparkles, etc.)
============================================================ */

/* ── Scroll reveal ─────────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.r');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: .12 });
  els.forEach(el => io.observe(el));
}

/* ── Generic floating particles ───────────────────────────────
   containerId : element to fill
   items       : array of emoji / characters to use
   count       : how many particles
   opts        : { minDur, maxDur, minSize, maxSize }
──────────────────────────────────────────────────────────────── */
function initFloaters(containerId, items, count = 14, opts = {}) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  const { minDur = 9, maxDur = 18, minSize = .6, maxSize = 1.4 } = opts;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'floater';
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = (Math.random() * 100) + '%';
    el.style.fontSize = (minSize + Math.random() * (maxSize - minSize)) + 'rem';
    el.style.animationDelay = (Math.random() * maxDur) + 's';
    el.style.animationDuration = (minDur + Math.random() * (maxDur - minDur)) + 's';
    wrap.appendChild(el);
  }
}

/* ── Marquee builder (used on home page from data file) ──────── */
function buildMarquee(trackId, items, renderFn) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const html = items.map(renderFn).join('');
  track.innerHTML = html + html; // duplicate for seamless loop
}

/* Call initReveal() explicitly at the end of each page's own script,
   after any dynamic content has been injected. */
