(() => {
  const portfolio = window.__PORTFOLIO__;
  const fieldNotes = window.__FIELD_NOTES__;
  const lyrics = window.__LYRICS__ || [];
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  // Boot
  const boot = $('#boot');
  const bootPct = $('#boot-pct');
  const bootProg = $('#boot-progress');
  const content = $('#portfolio-content');
  let progress = 0, done = 0, closed = false;
  const started = Date.now();
  const close = () => {
    if (closed) return; closed = true;
    progress = 100; if (bootProg) bootProg.style.width = '100%'; if (bootPct) bootPct.textContent = 'Memuat 100%';
    setTimeout(() => { boot?.classList.add('out'); setTimeout(() => { boot?.remove(); document.body.classList.remove('portfolio-shell--loading'); }, 450); }, 150);
  };
  document.body.classList.add('portfolio-shell--loading');
  const img = new Image(); img.onload = img.onerror = () => done++; img.src = portfolio.avatarUrl;
  if (img.complete) done++;
  Promise.resolve(document.fonts?.ready).then(() => done++).catch(() => done++);
  const timer = setInterval(() => {
    const elapsed = Date.now() - started;
    const maxP = 97 + done;
    progress += (Math.min(maxP, elapsed / 3450 * maxP) - progress) * 0.55;
    if (bootProg) bootProg.style.width = progress + '%';
    if (bootPct) bootPct.textContent = `Memuat ${Math.round(progress)}%`;
    if (done >= 2 && elapsed >= 3650) { clearInterval(timer); close(); }
  }, 50);
  setTimeout(() => { clearInterval(timer); close(); }, 3650);

  // Hash routing
  const home = $('#home-page');
  const mom = $('#mom-page');
  const syncRoute = () => {
    const showMom = location.hash === '#for-mom';
    home.hidden = showMom;
    mom.hidden = !showMom;
    document.title = showMom ? 'For Mom | Zaineedyou' : 'Zaineedyou | Software, Archive, and Field Notes';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };
  window.addEventListener('hashchange', syncRoute);
  syncRoute();

  // Filters
  const projects = $$('.project-entry');
  const categories = ['All', ...new Set(projects.map(p => p.dataset.category).filter(Boolean))];
  const filterList = $('#filter-list');
  let active = 'All';
  const renderFilters = () => {
    filterList.innerHTML = '';
    categories.forEach(cat => {
      const b = document.createElement('button');
      b.className = 'filter-button'; b.type = 'button'; b.textContent = cat;
      b.setAttribute('aria-pressed', String(active === cat));
      b.onclick = () => { active = cat; projects.forEach(p => { p.style.display = (active === 'All' || p.dataset.category === active) ? '' : 'none'; }); renderFilters(); };
      filterList.appendChild(b);
    });
  };
  renderFilters();

  // GitHub languages
  const CACHE_PREFIX = 'zaineedyou:github-languages:v1:';
  const TTL = 24*60*60*1000;
  const getRepo = (url) => { try { const u=new URL(url); if(u.hostname!=='github.com') return null; const [o,r]=u.pathname.split('/').filter(Boolean); return o&&r?`${o}/${r.replace(/\.git$/,'')}`:null; } catch { return null; } };
  const readCache = (k) => { try { const raw=localStorage.getItem(CACHE_PREFIX+k); if(!raw) return null; const p=JSON.parse(raw); if(Date.now()-p.cachedAt>TTL) return null; return p.languages; } catch { return null; } };
  const writeCache = (k,l) => { try { localStorage.setItem(CACHE_PREFIX+k, JSON.stringify({cachedAt:Date.now(), languages:l})); } catch {} };
  const renderLang = (slot, languages, status) => {
    if (status === 'loading') { slot.innerHTML = '<p class="language-meter-state" role="status">Reading GitHub languages…</p>'; return; }
    if (status === 'error') { slot.innerHTML = '<p class="language-meter-state">GitHub language data unavailable.</p>'; return; }
    if (!languages?.length) { slot.innerHTML = '<p class="language-meter-state">No language data yet.</p>'; return; }
    const segs = languages.map((l,i)=>`<span class="language-meter-segment" style="width:${l.percentage}%" data-language-index="${i%4}"></span>`).join('');
    const lis = languages.map((l,i)=>`<li><span class="language-meter-dot" data-language-index="${i%4}" aria-hidden="true"></span><span>${l.name}</span><span class="language-meter-percent">${l.percentage}%</span></li>`).join('');
    slot.innerHTML = `<div class="language-meter" aria-label="Languages detected from GitHub"><div class="language-meter-heading"><span>GitHub languages</span><span>by code volume</span></div><div class="language-meter-track" aria-hidden="true">${segs}</div><ul class="language-meter-list">${lis}</ul></div>`;
  };
  $$('.language-meter-slot').forEach(async (slot) => {
    const repo = getRepo(slot.dataset.repo || '');
    if (!repo) { renderLang(slot, null, 'error'); return; }
    const cached = readCache(repo);
    if (cached) { renderLang(slot, cached, 'ready'); return; }
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/languages`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) throw 0;
      const obj = await res.json();
      const entries = Object.entries(obj).filter(([,b]) => typeof b === 'number' && b >= 0);
      const total = entries.reduce((s,[,b])=>s+b,0);
      const langs = total ? entries.sort((a,b)=>b[1]-a[1]).map(([name,bytes])=>({name, bytes, percentage: Math.round(bytes/total*1000)/10})) : [];
      writeCache(repo, langs); renderLang(slot, langs, 'ready');
    } catch { renderLang(slot, null, 'error'); }
  });

  // For Mom player + lyrics
  const audio = $('#mom-audio');
  const playBtn = $('#mom-play');
  const seek = $('#mom-seek');
  const cur = $('#mom-current');
  const dur = $('#mom-duration');
  const err = $('#mom-error');
  const stage = $('#lyrics-stage');
  const center = $('#lyrics-center');
  const prog = $('#lyrics-progress');
  const sr = $('#lyrics-sr');
  const fmt = (s) => { if(!Number.isFinite(s)||s<0) return '0:00'; const m=Math.floor(s/60); return `${m}:${String(Math.floor(s%60)).padStart(2,'0')}`; };
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const cueAt = (t) => { let lo=0,hi=lyrics.length-1,res=-1; while(lo<=hi){const m=(lo+hi)>>1; if(lyrics[m].start<=t){res=m;lo=m+1;} else hi=m-1;} return res; };
  const wordAt = (i,t) => { const ws=lyrics[i]?.words; if(!ws?.length) return -1; let lo=0,hi=ws.length-1; while(lo<=hi){const m=(lo+hi)>>1,w=ws[m]; if(t<w.start) hi=m-1; else if(t>=w.end) lo=m+1; else return m;} return -1; };
  const SCROLL_SECONDS = 0.55;
  let activeCue = -1, renderedCue = -2, wordNodes = [], raf = 0, scrollStartedAt = null;
  const setWord = (node, state, p=0) => { if(!node) return; const cls=`mom-lyric-word--${state}`; if(!node.classList.contains(cls)){ node.classList.remove('mom-lyric-word--active','mom-lyric-word--past','mom-lyric-word--future'); node.classList.add(cls);} const pop=state==='active'?Math.sin(Math.PI*p):0; node.style.setProperty('--lyric-word-sweep', `${(p*100).toFixed(1)}%`); node.style.setProperty('--lyric-word-scale',(1+pop*0.11).toFixed(3)); };
  const paintWords = (nodes, line, t) => {
    if (!line?.words?.length) return;
    line.words.forEach((w,i)=>{
      const st = t>=w.end?'past':t>=w.start?'active':'future';
      const p = st==='active'?clamp((t-w.start)/Math.max(.045,w.end-w.start)):st==='past'?1:0;
      setWord(nodes[i], st, p);
    });
  };
  const applyConveyor = (progress) => {
    const p = clamp(progress); const eased=p*p*(3-2*p); const pr=p*0.24+eased*0.76;
    const l = (a,b) => a+(b-a)*pr;
    const nn = parseFloat(getComputedStyle(center).getPropertyValue('--next-near-distance'))||72;
    center.style.setProperty('--lyrics-shift', `${(nn*pr).toFixed(2)}px`);
    center.style.setProperty('--lyrics-current-scale',l(1.12,.91).toFixed(3));
    center.style.setProperty('--lyrics-current-opacity',l(1,.42).toFixed(3));
    center.style.setProperty('--lyrics-current-blur',`${l(0,3.6).toFixed(2)}px`);
    center.style.setProperty('--lyrics-previous-scale',l(.91,.79).toFixed(3));
    center.style.setProperty('--lyrics-previous-opacity',l(.42,.16).toFixed(3));
    center.style.setProperty('--lyrics-previous-blur',`${l(3.6,7).toFixed(2)}px`);
    center.style.setProperty('--lyrics-next-scale',l(.89,1.12).toFixed(3));
    center.style.setProperty('--lyrics-next-opacity',l(.26,1).toFixed(3));
    center.style.setProperty('--lyrics-next-blur',`${l(4.5,0).toFixed(2)}px`);
    center.style.setProperty('--lyrics-next-far-scale',l(.79,.89).toFixed(3));
    center.style.setProperty('--lyrics-next-far-opacity',l(.16,.26).toFixed(3));
    center.style.setProperty('--lyrics-next-far-blur',`${l(7,4.5).toFixed(2)}px`);
  };
  const lineMarkup = (line, cls, key, state='past') => {
    const body = line ? line.words.map((w,i)=>`<span class="mom-lyric-word mom-lyric-word--${state}" data-i="${i}">${w.text}</span>`).join('') : '';
    return `<p class="mom-lyrics-line ${cls}" aria-hidden="true" data-k="${key}">${body}</p>`;
  };
  const measureConveyor = () => {
    const curEl = center.querySelector('[data-k="cur"]');
    if(!curEl) return;
    const ch = curEl.offsetHeight; const gap = Math.max(9, Math.min(18, center.clientHeight*0.055));
    const h = k => center.querySelector(`[data-k="${k}"]`)?.offsetHeight || 0;
    const pn = ch/2+gap+h('pn')/2, nn = ch/2+gap+h('nn')/2;
    center.style.setProperty('--previous-near-distance', `${pn}px`);
    center.style.setProperty('--next-near-distance', `${nn}px`);
    center.style.setProperty('--previous-far-distance', `${pn+h('pn')/2+gap+h('pf')/2}px`);
    center.style.setProperty('--next-far-distance', `${nn+h('nn')/2+gap+h('nf')/2}px`);
  };
  const renderLyrics = (idx) => {
    renderedCue = idx; wordNodes = [];
    const line = lyrics[idx]; const prev1=lyrics[idx-1], prev2=lyrics[idx-2], next1=lyrics[idx+1], next2=lyrics[idx+2];
    let html = '';
    if(prev2) html += lineMarkup(prev2,'mom-lyrics-line--previous-far','pf');
    if(prev1) html += lineMarkup(prev1,'mom-lyrics-line--previous-near','pn');
    if(line) html += lineMarkup(line,'mom-lyrics-line--current','cur','future');
    else html += `<p class="mom-lyrics-line mom-lyrics-line--current mom-lyrics-line--intro" aria-hidden="true" data-k="cur">A song, a memory, a love that stays.</p>`;
    if(next1) html += lineMarkup(next1,'mom-lyrics-line--next-near','nn','future');
    if(next2) html += lineMarkup(next2,'mom-lyrics-line--next-far','nf','future');
    center.innerHTML = html;
    wordNodes = $$('.mom-lyrics-line--current .mom-lyric-word', center);
    paintWords(wordNodes, line, audio.currentTime);
    center.style.setProperty('--lyrics-shift','0px');
    applyConveyor(0);
    requestAnimationFrame(() => { measureConveyor(); applyConveyor(0); });
  };
  const paintIncoming = (t) => {
    const incoming = center.querySelector('[data-k="nn"]');
    if (incoming) paintWords($$('.mom-lyric-word', incoming), lyrics[activeCue], t);
  };
  const promoteLyrics = (idx, t) => {
    const pf = center.querySelector('[data-k="pf"]');
    const pn = center.querySelector('[data-k="pn"]');
    const cur = center.querySelector('[data-k="cur"]');
    const nn = center.querySelector('[data-k="nn"]');
    const nf = center.querySelector('[data-k="nf"]');
    const setRole = (el, cls, key) => { if(!el) return; el.className = `mom-lyrics-line ${cls}`; el.dataset.k = key; };
    if (pf) pf.remove();
    setRole(pn, 'mom-lyrics-line--previous-far', 'pf');
    setRole(cur, 'mom-lyrics-line--previous-near', 'pn');
    setRole(nn, 'mom-lyrics-line--current', 'cur');
    setRole(nf, 'mom-lyrics-line--next-near', 'nn');
    const next2 = lyrics[idx+2];
    if (next2) center.insertAdjacentHTML('beforeend', lineMarkup(next2,'mom-lyrics-line--next-far','nf','future'));
    renderedCue = idx;
    wordNodes = $$('.mom-lyrics-line--current .mom-lyric-word', center);
    center.style.setProperty('--lyrics-shift','0px');
    measureConveyor();
    applyConveyor(0);
    paintWords(wordNodes, lyrics[idx], t);
  };
  const updateLyrics = (force=false) => {
    const t = audio.currentTime; const idx = cueAt(t);
    if (force) {
      scrollStartedAt = null;
      activeCue = idx;
      if (renderedCue !== idx) renderLyrics(idx);
      paintWords(wordNodes, lyrics[idx], t);
      applyConveyor(0);
      sr.textContent = lyrics[idx]?.text || 'The song is about to begin.';
    } else {
      if (idx !== activeCue) {
        activeCue = idx;
        sr.textContent = lyrics[idx]?.text || 'The song is about to begin.';
        if (renderedCue === idx - 1) {
          scrollStartedAt = t;
          paintWords(wordNodes, lyrics[renderedCue], t);
          paintIncoming(t);
        } else {
          scrollStartedAt = null;
          renderLyrics(idx);
        }
      }
      if (scrollStartedAt !== null) {
        const p = clamp((t - scrollStartedAt) / SCROLL_SECONDS);
        paintIncoming(t);
        applyConveyor(p);
        if (p >= 1) {
          const target = activeCue;
          scrollStartedAt = null;
          promoteLyrics(target, t);
        }
      } else if (renderedCue === idx) {
        paintWords(wordNodes, lyrics[idx], t);
        applyConveyor(0);
      }
    }
    const d = audio.duration; prog.style.transform = `scaleX(${Number.isFinite(d)&&d>0?clamp(t/d):0})`;
  };
  const tick = () => { if(audio.paused) return; updateLyrics(); raf=requestAnimationFrame(tick); };
  playBtn.onclick = async () => { if(audio.paused){ try{ await audio.play(); err.hidden=true; } catch{ err.textContent='Audio tidak dapat diputar. Periksa berkas audio di server.'; err.hidden=false; } } else audio.pause(); };
  seek.oninput = e => { audio.currentTime = Number(e.target.value); cur.textContent=fmt(audio.currentTime); updateLyrics(true); };
  audio.ontimeupdate = () => { cur.textContent=fmt(audio.currentTime); seek.value=String(audio.currentTime); };
  audio.onloadedmetadata = audio.ondurationchange = () => { const d=Number.isFinite(audio.duration)?audio.duration:0; dur.textContent=fmt(d); seek.max=String(Math.max(d,1)); seek.disabled=d===0; };
  audio.onplay = () => { playBtn.textContent='Pause'; playBtn.setAttribute('aria-pressed','true'); stage.dataset.playing='true'; updateLyrics(true); raf=requestAnimationFrame(tick); };
  audio.onpause = () => { playBtn.textContent='Play'; playBtn.setAttribute('aria-pressed','false'); stage.dataset.playing='false'; cancelAnimationFrame(raf); updateLyrics(true); };
  audio.onended = () => { playBtn.textContent='Play'; playBtn.setAttribute('aria-pressed','false'); stage.dataset.playing='false'; };
  audio.onerror = () => { err.textContent='Berkas audio tidak dapat dimuat. Periksa berkas di public/audio.'; err.hidden=false; };
  renderLyrics(-1);
})();
