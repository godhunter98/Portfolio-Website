(() => {
  const cat = document.getElementById('desk-cat');
  const track = cat.parentElement;
  const canvas = cat.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const ink = getComputedStyle(cat).color;
  cat.hidden = false;

  // Sprite coordinates are whole pixels, with the divider just below row 23.
  function block(x, y, width, height, color = ink) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }

  function head(x, y, gaze, blink) {
    block(x + 1, y, 1, 3);
    block(x + 2, y + 1, 1, 2);
    block(x + 9, y, 1, 3);
    block(x + 8, y + 1, 1, 2);
    block(x + 1, y + 2, 9, 6);
    block(x, y + 3, 11, 4);
    for (const eye of [2, 7]) {
      block(x + eye + gaze, y + 4, 2, blink ? 1 : 2, 'white');
    }
    block(x + 5 + gaze, y + 6, 1, 1, '#bcd0ff');
  }

  function tail(flick) {
    block(14, 21, 6, 2);
    block(19, 20, 2, 2);
    block(20, 17, 2, 4);
    block(flick ? 19 : 21, 16, 2, 2);
    block(flick ? 18 : 21, 15, 2, 2);
  }

  function sit(gaze, blink, flick) {
    tail(flick);
    block(7, 15, 8, 7);
    block(6, 19, 10, 4);
    block(5, 22, 3, 2);
    block(9, 22, 3, 2);
    block(13, 22, 3, 2);
    head(5, 9, gaze, blink);
  }

  function walk(step) {
    const bob = step % 2;
    block(4, 15 + bob, 14, 5);
    block(6, 18, 11, 3);
    block(3, 13 + bob, 2, 5);
    block(2, 10 + bob, 2, 4);
    block(3, 9 + bob, 2, 2);
    // Front and back legs move in opposite pairs.
    const stride = [2, 0, -2, 0][step];
    for (const hip of [6, 15]) {
      const offset = hip === 6 ? stride : -stride;
      block(hip - 1, 20, 2, 2);
      block(hip - 1 - offset, 21, 2, 3, '#6282ec');
      block(hip - 1 + offset, 21, 2, 3);
      block(hip + offset, 23, 2, 1);
    }
    head(12, 10 + bob, 1, false);
  }

  function sleep(phase) {
    block(3, 19, 17, 5);
    block(5, 17 - phase, 10, 4);
    block(2, 21, 2, 2);
    head(11, 15, 0, true);
    block(4, 21, 10, 1, 'white');
    block(12, 22, 3, 1, 'white');
    for (let i = 0; i <= phase; i++) {
      const x = 15 + 4 * i;
      const y = 10 - 5 * i;
      block(x, y, 3, 1);
      block(x + 1, y + 1, 1, 1);
      block(x, y + 2, 3, 1);
    }
  }

  function heart() {
    block(9, 1, 2, 1);
    block(12, 1, 2, 1);
    block(8, 2, 7, 2);
    block(9, 4, 5, 1);
    block(10, 5, 3, 1);
    block(11, 6, 1, 1);
  }

  let limit = 0;
  let x = 0;
  let target = 0;
  let facing = 1;
  let state = 'sit';
  let deadline = performance.now() + 3200;
  let walks = 0;
  let nearbyUntil = 0;
  let gaze = 0;
  let visible = true;
  let timer;

  function draw(now) {
    const still = motion.matches;
    const blink = !still && now % 3600 > 3390;
    ctx.clearRect(0, 0, 24, 24);
    ctx.save();
    if (facing === -1) {
      ctx.translate(24, 0);
      ctx.scale(-1, 1);
    }
    if (state === 'walk') {
      walk(Math.floor(now / 125) % 4);
    } else if (state === 'sleep') {
      sleep(Math.floor(now / 900) % 2);
    } else {
      sit(gaze * facing, blink, !still && now % 1600 < 410);
    }
    ctx.restore();
    if (state === 'pet') heart();
    cat.style.transform = 'translateX(' + Math.round(x) + 'px)';
  }

  function tick() {
    clearTimeout(timer);
    if (!visible || document.hidden) return;
    const now = performance.now();
    if (state === 'pet' && now >= deadline) {
      state = 'sit';
      deadline = now + 3000;
    }
    if (state !== 'pet') {
      if (now >= nearbyUntil) gaze = 0;
      if (motion.matches || cat.matches(':focus-visible') || now < nearbyUntil) {
        state = 'sit';
        deadline = now + 1800;
      } else if (state === 'walk') {
        x += facing * Math.min(3, Math.abs(target - x));
        if (x === target) {
          walks++;
          state = walks % 2 === 0 ? 'sleep' : 'sit';
          deadline = now + (state === 'sleep' ? 10000 : 4200);
        }
      } else if (now >= deadline) {
        facing = x < limit / 2 ? 1 : -1;
        const distance = Math.min(230, limit * 0.55) * (0.7 + Math.random() * 0.3);
        target = Math.max(0, Math.min(limit, x + facing * distance));
        state = 'walk';
      }
    }
    draw(now);
    if (!motion.matches || state === 'pet') {
      timer = setTimeout(tick, state === 'walk' ? 60 : 180);
    }
  }

  new ResizeObserver(() => {
    const fraction = limit ? x / limit : 0.12;
    limit = Math.max(0, track.clientWidth - cat.offsetWidth);
    x = fraction * limit;
    if (state === 'walk') state = 'sit';
    tick();
  }).observe(track);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    tick();
  }).observe(cat);
  document.addEventListener('visibilitychange', tick);
  motion.addEventListener('change', () => {
    if (motion.matches) {
      canvas.getAnimations().forEach(animation => animation.cancel());
      gaze = 0;
    }
    tick();
  });
  cat.addEventListener('focus', tick);

  document.addEventListener('pointermove', event => {
    if (!visible || motion.matches || event.pointerType === 'touch') return;
    const rect = cat.getBoundingClientRect();
    const dx = event.clientX - rect.left - rect.width / 2;
    const dy = event.clientY - rect.bottom + 14;
    if (Math.hypot(dx, dy) > 110) return;
    nearbyUntil = performance.now() + 2100;
    gaze = Math.abs(dx) < 6 ? 0 : Math.sign(dx);
    if (gaze) facing = gaze;
    if (state === 'walk' || state === 'sleep') tick();
  });

  cat.addEventListener('click', () => {
    state = 'pet';
    deadline = performance.now() + 1100;
    tick();
    if (!motion.matches) {
      const height = canvas.offsetWidth < 48 ? 10 : 16;
      canvas.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(-' + height + 'px)', offset: 0.42 },
        { transform: 'translateY(0)' }
      ], { duration: 430, easing: 'ease-in-out' });
    }
  });
})();
