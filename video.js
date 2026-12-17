// Ops Lab · video lessons. Turns an exam-prep lesson (sec, key, tips) into a short animated "video": slides reveal
// one line at a time in step with narration. Narration is the author's own recorded voice when audio files exist:
//   audio/manifest.json  { "<lesson id>": <number of lines recorded>, ... }
//   audio/<lesson id>/01.mp3, 02.mp3 … one file per line of OpsVideo.script(lesson)
// Lessons without audio play silently at a reading pace. tools/voice-scripts.mjs exports the lines to read.
(() => {
const strip = h => String(h).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const spoken = h => strip(h).replace(/→/g, ', then ').replace(/\be\.g\./g, 'for example').replace(/\bi\.e\./g, 'that is').replace(/ · /g, '. ');
const words = t => strip(t).split(' ').length;

// Split a section's bullets into pages that fit the 16:9 stage.
function pages(items) {
  const out = []; let cur = [], n = 0;
  for (const b of items) { const len = strip(b).length; if (cur.length && (n + len > 520 || cur.length >= 4)) { out.push(cur); cur = []; n = 0; } cur.push(b); n += len; }
  if (cur.length) out.push(cur);
  return out;
}

// The lesson as scenes and lines. Each line is one narration cue (one audio file).
function script(o, ctx = {}) {
  const scenes = [];
  scenes.push({ type: 'title', lines: [`${ctx.label || ''} objective ${o.no}: ${o.title}.`.trim(), spoken(o.sum)] });
  for (const [h, items] of o.sec) pages(items).forEach((pg, k, all) => scenes.push({ type: 'bul', head: h + (all.length > 1 ? ` (${k + 1}/${all.length})` : ''), items: pg, steps: pg.every(b => /^<b>\d+\./.test(b)), lines: pg.map(spoken) }));
  scenes.push({ type: 'keys', lines: [`Here are the key facts for objective ${o.no}. Pause here if you want to note them down.`] });
  scenes.push({ type: 'tips', lines: o.tips.map(t => 'Exam tip. ' + spoken(t)) });
  scenes.push({ type: 'end', lines: [`That is objective ${o.no}. Now try the quick check below. Score eighty percent to complete it.`] });
  return scenes;
}

let manifest = null;
const loadManifest = () => manifest || (manifest = fetch('audio/manifest.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})));

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function sceneHTML(s, o, ctx) {
  if (s.type === 'title') return `<div class="vp-title"><span class="vp-badge">${esc(ctx.label || '')} · Objective ${esc(o.no)}</span><div class="vp-big">${esc(o.title)}</div><p class="vp-sub">${esc(o.sum)}</p></div>`;
  if (s.type === 'bul') { const len = s.items.reduce((n, b) => n + strip(b).length, 0); return `<p class="vp-kick">Objective ${esc(o.no)}</p><h3 class="vp-h">${esc(s.head)}</h3><ul class="vp-bul${s.steps ? ' steps' : ''}${len > 380 ? ' sm' : ''}">${s.items.map(b => `<li><span>${b}</span></li>`).join('')}</ul>`; }
  if (s.type === 'keys') return `<p class="vp-kick">Cheat sheet</p><h3 class="vp-h">Key facts</h3><div class="vp-keys${o.key.length > 8 ? ' sm' : ''}">${o.key.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`;
  if (s.type === 'tips') return `<p class="vp-kick">For the exam</p><h3 class="vp-h">Exam tips</h3>${o.tips.map(t => `<div class="vp-tip">${esc(t)}</div>`).join('')}`;
  return `<div class="vp-title"><div class="vp-big">Your turn</div><p class="vp-sub">${o.q.length} quick-check questions. Score 80% to complete objective ${esc(o.no)}.</p><button type="button" class="vp-go" data-quiz>Go to the quick check ↓</button></div>`;
}

function mount(host, o, ctx = {}) {
  const scenes = script(o, ctx), cues = [];
  scenes.forEach((s, si) => s.lines.forEach((t, ci) => cues.push({ si, ci, t })));
  host.innerHTML = `<div class="vp"><div class="vp-stage">${scenes.map((s, si) => `<div class="vp-scene vp-s-${s.type}" data-s="${si}">${sceneHTML(s, o, ctx)}</div>`).join('')}
      <button type="button" class="vp-play" aria-label="Play the video lesson"><span><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span></button></div>
    <div class="vp-cap" hidden></div>
    <div class="vp-ctrl"><button type="button" class="vp-pp" aria-label="Play">▶</button><button type="button" data-prev aria-label="Previous slide">⏮</button><button type="button" data-next aria-label="Next slide">⏭</button>
      <span class="vp-time">0:00</span><div class="vp-bar" role="slider" aria-label="Seek" tabindex="0"><i></i></div>
      <select aria-label="Speed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select>
      <button type="button" data-cc aria-pressed="false" title="Show the narration as captions">CC</button><button type="button" data-fs aria-label="Full screen">⛶</button></div>
    <p class="vp-note"></p></div>`;
  const $ = s => host.querySelector(s), sceneEls = [...host.querySelectorAll('.vp-scene')];
  let ext = 'mp3', cur = 0, playing = false, rate = 1, timer = null, started = 0, audio = null, voiced = 0, token = 0;
  const silentDur = c => Math.max(3, words(c.t) / 2.7 + 1.4);
  const dur = i => (cues[i].d || silentDur(cues[i])) / rate;
  const total = () => cues.reduce((n, _, i) => n + dur(i), 0);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const show = i => {
    const c = cues[i];
    sceneEls.forEach((el, k) => el.classList.toggle('on', k === c.si));
    const items = sceneEls[c.si].querySelectorAll('.vp-bul li, .vp-tip');
    items.forEach((li, k) => { li.classList.toggle('in', k <= c.ci); li.classList.toggle('cur', k === c.ci); });
    sceneEls[c.si].querySelectorAll('.vp-keys div').forEach((d, k) => { d.style.transitionDelay = `${k * 0.08}s`; d.classList.add('in'); });
    $('.vp-cap').textContent = c.t;
  };
  const paint = () => { $('.vp-pp').textContent = playing ? '❚❚' : '▶'; host.querySelector('.vp').classList.toggle('playing', playing); };
  const go = i => {
    clearTimeout(timer); const my = ++token; if (audio) audio.pause();
    if (i >= cues.length) { playing = false; paint(); return; }
    cur = Math.max(0, i); show(cur); started = performance.now();
    if (!playing) return;
    const next = () => { if (my === token && playing) timer = setTimeout(() => go(cur + 1), 300); };
    if (cur < voiced) {
      audio = audio || new Audio(); audio.src = `audio/${o.id}/${String(cur + 1).padStart(2, '0')}.${ext}`; audio.playbackRate = rate;
      audio.onloadedmetadata = () => { cues[cur].d = audio.duration; };
      audio.onended = next; audio.onerror = () => { timer = setTimeout(next, silentDur(cues[cur]) / rate * 1000); };
      audio.play().catch(() => audio.onerror());
    } else timer = setTimeout(next, dur(cur) * 1000);
  };
  const play = () => { playing = true; paint(); go(cur >= cues.length - 1 && !timer ? 0 : cur); };
  const pause = () => { playing = false; paint(); clearTimeout(timer); token++; if (audio) audio.pause(); };
  $('.vp-pp').onclick = () => playing ? pause() : play();
  $('.vp-play').onclick = play;
  const first = si => cues.findIndex(c => c.si === si);
  host.querySelector('[data-prev]').onclick = () => go(first(Math.max(0, cues[cur].ci > 0 ? cues[cur].si : cues[cur].si - 1)));
  host.querySelector('[data-next]').onclick = () => { const si = cues[cur].si + 1; if (si < scenes.length) go(first(si)); };
  host.querySelector('select').onchange = e => { rate = +e.target.value; if (audio) audio.playbackRate = rate; };
  host.querySelector('[data-cc]').onclick = e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', String(on)); $('.vp-cap').hidden = !on; };
  host.querySelector('[data-fs]').onclick = () => { const v = host.querySelector('.vp'); document.fullscreenElement ? document.exitFullscreen() : v.requestFullscreen?.(); };
  host.addEventListener('click', e => { if (e.target.closest('[data-quiz]')) { pause(); ctx.onQuiz?.(); } });
  $('.vp-bar').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(), t = (e.clientX - r.left) / r.width * total(); let acc = 0, i = 0; while (i < cues.length - 1 && acc + dur(i) < t) acc += dur(i++); go(i); });
  $('.vp-bar').addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(Math.min(cues.length - 1, cur + 1)); if (e.key === 'ArrowLeft') go(cur - 1); });
  const tick = () => {
    if (!host.isConnected) { pause(); return; }
    let acc = 0; for (let k = 0; k < cur; k++) acc += dur(k);
    const t = acc + (playing ? Math.min((performance.now() - started) / 1000, dur(cur)) : 0), T = total();
    $('.vp-bar i').style.width = `${t / T * 100}%`; $('.vp-time').textContent = `${fmt(t)} / ${fmt(T)}`;
    requestAnimationFrame(tick);
  };
  show(0); tick();
  loadManifest().then(m => { ext = m._ext || 'mp3'; voiced = Math.min(+m[o.id] || 0, cues.length); $('.vp-note').textContent = voiced ? 'Narrated lesson.' : 'Silent video lesson: slides play at a reading pace. Turn on CC to read along.'; });
  return { play, pause, cues: cues.length };
}

window.OpsVideo = { mount, script, strip, spoken };
})();
