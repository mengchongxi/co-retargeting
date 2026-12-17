'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const player = $('player'), clip = $('clip'), seek = $('seek');
  const cube = $('cubeClip'), rate = $('rate'), poster = $('poster');
  const shortTime = t => {
    const ticks = Math.round(t * 100);
    return Math.floor(ticks / 6000) + ':' + two(Math.floor(ticks / 100) % 60) + '.' + two(ticks % 100);
  };
  const two = n => String(n).padStart(2,'0');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slots = window.projectDemos;
  const available = slots.map((demo,index) => demo ? index : -1).filter(i => i >= 0);
  const strip = $('strip');
  let active = available[0], wantsPlay = !reduced && !navigator.connection?.saveData, visible = true;
  const unfilled = slots.length - available.length;
  $('demoCount').textContent = available.length + (available.length === 1 ? ' demo' : ' demos') +
    (unfilled ? ' · ' + unfilled + ' reserved' : '');
  $('previous').hidden = $('nextDemo').hidden = available.length < 2;

  function tile(item, index) {
    const el = document.createElement('button');
    const number = two(index + 1);
    el.type = 'button';
    if (!item) {
      el.disabled = true;
      el.textContent = number;
      el.setAttribute('aria-label', 'Slot ' + number + ' reserved');
      return el;
    }
    el.dataset.slot = index;
    el.setAttribute('aria-controls', 'player');
    el.title = number + ' · ' + item.source + ' · ' + item.title;
    el.innerHTML = '<span class="thumb"><img loading="lazy" alt="" width="1248" height="520">' +
      '<span class="playBadge"><svg aria-hidden="true"><use href="#play"/></svg></span></span>' +
      '<span class="tileText"><small></small><b></b></span>';
    el.querySelector('img').src = item.poster;
    el.querySelector('small').textContent = number + ' · ' + (item.shortSource || item.source);
    el.querySelector('b').textContent = item.title;
    el.addEventListener('click', () => {
      if (index === active) {
        if (clip.paused) revealPlayer();
        toggle();
      } else choose(index, true);
    });
    return el;
  }
  strip.prepend(...slots.map(tile));
  const buttons = strip.querySelectorAll('[data-slot]');
  // This film has its own timeline, separate from the 50 paired demonstrations.
  const ascentLink = $('box-ascent'), ascentDialog = $('ascentDialog');
  const film = ascentDialog.querySelector('video');
  ascentLink.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !ascentDialog.showModal) return;
    event.preventDefault();
    ascentDialog.showModal();
    playback();
    if (!film.src) film.src = ascentLink.href;
    film.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
  });
  ascentDialog.addEventListener('click', event => {
    if (event.target === ascentDialog) ascentDialog.close();
  });
  ascentDialog.addEventListener('close', () => {
    film.pause();
    playback();
  });
  // Keep the left video as the clock. Display rates relative to the original
  // recordings, including any speed change already encoded in a short edit.
  const multiplier = n => Math.round(n * 100 + 1e-8) / 100 + '×';
  const cubeFactor = () => slots[active].encodedSpeed?.cube ?? 1;
  function configureSpeed() {
    if (!clip.duration || !cube.duration) return;
    const base = cubeFactor() * Math.max(1, cube.duration / clip.duration);
    const options = slots[active].cubeSpeeds ?? [1.25, 1.5, 2, 3, 4, 5, 6, 8, 20, 24, 30];
    const speeds = [base, ...options.filter(n => n > base + .005 && n <= Math.max(4, base * 2))];
    rate.replaceChildren(...speeds.map(n => new Option(multiplier(n), String(n))));
    rate.disabled = speeds.length < 2;
    changeSpeed();
  }
  function changeSpeed() {
    cube.playbackRate = Number(rate.value) / cubeFactor();
    $('cubeRate').textContent = multiplier(Number(rate.value));
    syncCube(true);
  }
  function syncCube(exact = false) {
    if (!cube.duration || !clip.duration) return;
    const expected = Math.min(cube.duration, clip.currentTime * cube.playbackRate);
    const finished = expected >= cube.duration;
    // A faster Cube holds its final frame until the demonstration loops.
    if (finished || clip.paused || clip.seeking || clip.readyState < 3) cube.pause();
    if (Math.abs(cube.currentTime - expected) > (exact || finished ? .004 : .08)) {
      cube.currentTime = expected;
    }
    if (!finished && !clip.paused && !clip.seeking && clip.readyState >= 3 && cube.paused) {
      cube.play().catch(playbackError);
    }
  }
  function playbackError(error) {
    if (error.name === 'AbortError') return;
    clip.pause();
    cube.pause();
    playState();
  }
  function playback() {
    if (wantsPlay && visible && !document.hidden && !ascentDialog.open && $('clipError').hidden) {
      // Don't lose the opening movement while one side is still loading.
      if (!poster.hidden) {
        clip.preload = cube.preload = 'auto';
        if (clip.readyState < 3 || cube.readyState < 3) return;
        poster.hidden = true;
      }
      clip.play().catch(playbackError);
      syncCube();
    } else {
      clip.pause();
      cube.pause();
    }
  }
  function playState() {
    const running = !clip.paused;
    $('toggle').querySelector('use').setAttribute('href', running ? '#pause' : '#play');
    $('toggle').setAttribute('aria-label', running ? 'Pause' : 'Play');
    $('bigPlay').hidden = running || !$('clipError').hidden;
    for (const btn of buttons) {
      const selectedNow = +btn.dataset.slot === active;
      const playing = selectedNow && running;
      const demo = slots[+btn.dataset.slot];
      btn.querySelector('use').setAttribute('href',playing ? '#pause' : '#play');
      btn.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + two(+btn.dataset.slot+1) + ' · ' + demo.title + ' · ' + demo.source);
    }
  }
  let progressFrame;
  function animateProgress() {
    progress();
    if (!clip.paused) progressFrame = requestAnimationFrame(animateProgress);
  }
  clip.addEventListener('playing', () => {
    cancelAnimationFrame(progressFrame);
    animateProgress();
  });
  function progress() {
    const t = clip.currentTime || 0, total = clip.duration || 0;
    $('now').textContent = shortTime(t);
    if (Number(seek.max) !== (total || 1) || !total) seek.max = total || 1;
    if ($('end').textContent !== shortTime(total)) $('end').textContent = shortTime(total);
    seek.value = t;
    seek.style.setProperty('--filled', (t / (total || 1) * 100) + '%');
    seek.setAttribute('aria-valuetext', shortTime(t) + ' of ' + shortTime(total));
  }
  function revealPlayer() {
    const rect = player.getBoundingClientRect();
    if (rect.top < -10 || rect.bottom > innerHeight+10) {
      player.scrollIntoView({block:'nearest', behavior:reduced ? 'instant' : 'smooth'});
    }
  }
  function choose(i, manual=false) {
    const item = slots[i];
    if (!item) return;
    if (manual && linkedDemo() === active && active !== i) {
      history.replaceState(null, '', '#demo-' + two(i+1));
    }
    active = i;
    $('demoName').textContent = item.title;
    $('source').textContent = item.source;
    $('target').textContent = item.target;
    $('description').textContent = item.description;
    $('position').textContent = two(i+1) + ' / ' + two(slots.length);
    $('clipError').hidden = true;
    const leftSpeed = multiplier(item.encodedSpeed?.source ?? 1);
    $('sourceRate').textContent = leftSpeed;
    clip.setAttribute('aria-label', item.source + ' at ' + leftSpeed + '. ' + item.title + '. ' + item.description);
    cube.setAttribute('aria-label', 'Cube simulation with ' + item.target + '. ' + item.title + '.');
    buttons.forEach(btn => btn.setAttribute('aria-pressed', +btn.dataset.slot === i));
    clip.pause();
    cube.pause();
    poster.src = item.poster;
    poster.hidden = false;
    rate.disabled = true;
    rate.replaceChildren(new Option(multiplier(cubeFactor()), String(cubeFactor())));
    $('cubeRate').textContent = multiplier(cubeFactor());
    clip.defaultPlaybackRate = clip.playbackRate = 1;
    cube.defaultPlaybackRate = cube.playbackRate = 1;
    clip.src = item.left;
    cube.src = item.right;
    if (manual) { wantsPlay = true; revealPlayer(); }
    progress();
    playState();
    playback();
  }
  function step(direction) {
    if (available.length < 2) return;
    const at = available.indexOf(active);
    choose(available[(at + direction + available.length) % available.length],true);
  }
  function toggle() { wantsPlay = clip.paused; playback(); }
  $('previous').onclick = () => step(-1);
  $('nextDemo').onclick = () => step(1);
  $('toggle').onclick = $('screen').onclick = toggle;
  rate.onchange = changeSpeed;
  seek.oninput = () => {
    if (clip.duration) clip.currentTime = +seek.value;
    syncCube(true);
    progress();
  };
  for (const video of [clip, cube]) {
    video.addEventListener('loadedmetadata', configureSpeed);
    video.addEventListener('canplay', () => {
      if (!poster.hidden) playback();
    });
    video.onerror = () => {
      $('clipError').hidden = false;
      playback();
      playState();
    };
  }
  for (const event of ['play','pause','loadeddata']) clip.addEventListener(event, playState);
  for (const event of ['pause','loadedmetadata','durationchange','seeked']) clip.addEventListener(event, progress);
  for (const event of ['playing','pause','seeked','seeking']) clip.addEventListener(event, () => syncCube(true));
  clip.addEventListener('waiting', () => cube.pause());
  clip.addEventListener('timeupdate', () => syncCube());
  $('full').onclick = async () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (player.classList.contains('expanded')) return player.classList.remove('expanded');
    try { await player.requestFullscreen(); }
    catch { player.classList.add('expanded'); }
  };
  document.addEventListener('keydown', e => {
    if (ascentDialog.open) return;
    if (e.key === 'Escape') player.classList.remove('expanded');
    if (!visible || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('select,input,button,a,pre')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
  });
  document.addEventListener('visibilitychange', playback);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); }).observe(player);
  // Keep the source index legible without JavaScript and give each demo a shareable link.
  document.querySelectorAll('#sourceIndex dd').forEach(row => {
    const numbers = row.textContent.trim().split(/\s+/);
    row.replaceChildren(...numbers.map(number => {
      const item = slots[Number(number) - 1];
      if (!item) return number;
      const link = document.createElement('a');
      link.href = '#demo-' + number;
      link.textContent = number;
      link.title = item.title;
      link.setAttribute('aria-label', 'Play demo ' + number + ' · ' + item.title);
      return link;
    }));
  });

  function linkedDemo() {
    const match = /^#demo-(\d{2})$/.exec(location.hash);
    return match ? Number(match[1]) - 1 : -1;
  }
  function followDemoLink() {
    const i = linkedDemo();
    if (!slots[i]) return;
    choose(i, true);
    $('toggle').focus({preventScroll:true});
  }
  window.addEventListener('hashchange', followDemoLink);
  $('sourceIndex').addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.hash === location.hash && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      followDemoLink();
    }
  });
  const first = linkedDemo();
  choose(slots[first] ? first : active);
  if (slots[first]) requestAnimationFrame(revealPlayer);

  $('copyBib').onclick = async () => {
    const caption = $('copyBib').querySelector('span');
    try {
      await navigator.clipboard.writeText($('bib').textContent);
      caption.textContent = 'Copied';
    } catch {
      const range = document.createRange(), sel = getSelection();
      range.selectNodeContents($('bib')); sel.removeAllRanges(); sel.addRange(range);
      caption.textContent = document.execCommand('copy') ? 'Copied' : 'Select and copy';
    }
    setTimeout(() => { caption.textContent = 'Copy citation'; },2200);
  };
})();
