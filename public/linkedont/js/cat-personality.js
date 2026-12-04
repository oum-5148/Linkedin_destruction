// =====================================================
// CAT PERSONALITY — the brain behind the mascot
// -----------------------------------------------------
// Pure "reaction" layer. It never starts, stops or edits an
// attack: it only listens to a few hooks and drives data
// attributes (data-mood / data-pose / data-level) and an FX
// layer on #mascot. Core classes (is-armed, hammer-thrown,
// cat-impact, cat-celebrate) are untouched.
// =====================================================

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
};
const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const grrSound = new Audio('/linkedont/sounds/grrr.mp3');

function playGrrSound() {
  grrSound.currentTime = 0;
  grrSound.play().catch(() => {});
}

const LINES = {
  greet: ['Meow. Let’s ruin some careers.'],
  hit: ['Thud.', 'Bye, thought leader.', 'Another one for the pile.', 'Synergy: shattered.', 'That felt right.'],
  five: ['High five. I have no hands.', 'Five down. Hydrate, hunt, repeat.', 'Quota exceeded.'],
  showoff: ['Too easy. Watch this.', 'I do this with my eyes closed.', 'Autograph? Later.'],
  unstoppable: ['UNSTOPPABLE.', 'Do not blink.', 'The hammer is hot.'],
  comboEnd: ['That’s all you’ve got?', 'Cooldown. Barely.'],
  nudge: ['Well? Any other posts to ruin?', 'I’m waiting.', 'Hello? Click something.'],
  drowsy: ['Eyes… heavy…', 'Five more minutes…', 'Maybe just a quick nap…'],
  wake: ['I was NOT sleeping.', 'I was resting my eyes!', 'Who. What. Hammer?'],
  impatient: [
    'Faster.',
    'FASTER.',
    'Is that the best you can click?',
    'I’m a cat. I have nine lives, not nine seconds.',
    'CLICK. CLICK. CLICK.'
  ],
  exhausted: ['…need… synergy… nap…', 'Hammer… heavy… so… heavy…'],
  pushThrough: ['Fine. FINE.', 'Back to work. Ugh.'],
  recover: ['Okay. I’m back.', 'Stretch. Ready.'],
  spawnBrag: ['Another “humbled” announcement?', 'Wow. So humble. Many brag.', 'Is that a new internship?'],
  spawnCorp: ['“Paradigm”? What does that even mean?', 'Synergy? I hardly know her.', 'Is this even English?'],
  spawnMotiv: ['Hustle. Gag.', 'Not another quote…', 'I feel inspired. To break things.'],
  empty: ['Wait… where did they all go?', 'Oops. The feed’s empty.', 'Did I just… fix LinkedIn?'],
  levelUp: {
    2: 'Oh, we’re doing this now.',
    3: 'Corporate nightmare unlocked.',
    4: 'EVERYTHING. MUST. GO.'
  },
  weapon: {
    mallet: 'GIANT MALLET UNLOCKED 🔨',
    bazooka: 'BAZOOKA UNLOCKED 🚀',
    wrecking: 'WRECKING BALLS UNLOCKED 🏗️'
  },
  weaponSay: {
    mallet: ['Now THIS is a mallet.', 'Bigger. Heavier. Better.'],
    bazooka: ['Is that… a bazooka?', 'Cats should NOT have these.', 'Fire in the hole.'],
    wrecking: ['Demolition time!!', 'Unlimited iron wrecking balls!']
  },
  fire: ['Pew.', 'Rocket go brrr.', 'Incoming!', 'Eat synergy.'],
  pet: ['mrrp?', 'Pet tax collected.', '…okay, that’s nice.', 'prrrr'],
  pokeAnnoyed: ['Hey.', 'Stop poking the destruction machine.', 'I have a hammer.'],
  pokeMad: ['HSSSS!', 'That’s it. You’re next.', 'I will push you off the page.'],
  fourthWall: [
    'Psst. You can click anything.',
    'Did you know I’m a cat?',
    'Fun fact: I’ve never had a job.',
    'What does “thought leader” even mean?'
  ]
};

const BOSS_CAT = {
  spawn: ['Oh no. It’s… Premium.', 'Break out the wrecking balls!!', 'Time to dismantle this pop-up!'],
  hit: ['CLANG!', 'Crack that pop-up!', 'Unsubscribed!', 'Right in the notifications!'],
  partBreak: ['SHATTERED!!', 'One piece down!', 'Keep throwing!'],
  phase2: ['It’s cracking apart!', 'Keep hurling!'],
  phase3: ['FINISH IT!', 'Shatter that giant head!'],
  lunge: ['Personal space!', 'Back off, sales guy!'],
  win: ['Account deleted. No refunds.', 'Cancel my subscription.']
};

export const CatBrain = (() => {
  let mascot, fx, quipEl;
  let getLevel = () => 1;
  let level = 1;

  // activity bookkeeping
  let busy = 0;                 // attacks currently in flight
  let bossMode = false;
  let lastActivity = performance.now();
  let lastImpact = 0;
  let streak = 0;
  let clicks = [];
  let impatience = 0;
  let lastImpatient = 0;
  let nudged = false;
  let pokes = [];
  let totalPokes = 0;

  // timers / priorities
  let poseTimer, posePriority = 0, poseUntil = 0;
  let quipTimer, quipUntil = 0, quipCooldown = 0;
  let restTimer;

  // ---------- building ----------

  function buildLayers() {
    const body = mascot.querySelector('.cat-body');
    const tail = body.querySelector('.cat-tail');
    const emoji = body.querySelector('.cat-emoji');

    // body > mood > pose > (tail + emoji)
    const mood = el('div', 'cat-mood');
    const pose = el('div', 'cat-pose');
    pose.append(tail, emoji);
    mood.append(pose);
    body.append(mood);

    fx = el('div', 'cat-fx');
    fx.innerHTML = `
      <div class="fx-zzz" aria-hidden="true"><span>z</span><span>z</span><span>Z</span></div>
      <span class="fx-sweat" aria-hidden="true">💦</span>
      <span class="fx-vein" aria-hidden="true">💢</span>
      <span class="fx-question" aria-hidden="true">❓</span>
      <span class="fx-bang" aria-hidden="true">❗</span>
      <div class="cat-quip" role="status" aria-live="polite"></div>
    `;
    mascot.append(fx);
    quipEl = fx.querySelector('.cat-quip');
  }

  // ---------- speech, popups, poses, moods ----------

  function say(text, { priority = 1, ms = 2400 } = {}) {
    const now = performance.now();
    if (priority === 0 && now < quipCooldown) return;
    if (priority === 1 && now < quipUntil) return;
    quipUntil = now + ms;
    quipCooldown = now + ms + 3500;
    quipEl.textContent = text;
    quipEl.classList.add('show');
    clearTimeout(quipTimer);
    quipTimer = setTimeout(() => quipEl.classList.remove('show'), ms);
  }

  function pop(emoji) {
    const live = fx.querySelectorAll('.cat-pop');
    if (live.length >= 6) live[0].remove();
    const node = el('span', 'cat-pop', emoji);
    node.style.setProperty('--dx', `${Math.round(Math.random() * 70 - 35)}px`);
    node.addEventListener('animationend', () => node.remove(), { once: true });
    setTimeout(() => node.remove(), 1600);
    fx.append(node);
  }

  function clearPose() {
    clearTimeout(poseTimer);
    delete mascot.dataset.pose;
    posePriority = 0;
    poseUntil = 0;
  }

  function setPose(name, ms, priority = 1) {
    const now = performance.now();
    if (now < poseUntil && priority < posePriority) return false;
    clearTimeout(poseTimer);
    delete mascot.dataset.pose;
    void mascot.offsetWidth;
    mascot.dataset.pose = name;
    posePriority = priority;
    poseUntil = now + ms;
    poseTimer = setTimeout(clearPose, ms);
    return true;
  }

  function setMood(name) {
    if (mascot.dataset.mood !== name) mascot.dataset.mood = name;
  }

  function wake() {
    lastActivity = performance.now();
    nudged = false;
    const mood = mascot.dataset.mood;
    if (mood === 'asleep') {
      setMood('awake');
      setPose('startle', 700, 3);
      say(pick(LINES.wake), { priority: 2 });
    } else if (mood === 'drowsy') {
      setMood('awake');
    } else if (mood === 'exhausted') {
      clearTimeout(restTimer);
      setMood('awake');
      say(pick(LINES.pushThrough), { priority: 2 });
    }
  }

  function exhaust() {
    setMood('exhausted');
    say(pick(LINES.exhausted), { priority: 2, ms: 3000 });
    clearTimeout(restTimer);
    restTimer = setTimeout(() => {
      if (mascot.dataset.mood !== 'exhausted') return;
      setMood('awake');
      lastActivity = performance.now();
      pop('✨');
      say(pick(LINES.recover), { priority: 2 });
    }, 5200);
  }

  function checkLevel() {
    const next = getLevel();
    if (next === level) return;
    const up = next > level;
    level = next;
    mascot.dataset.level = String(next);
    if (up) {
      pop(['😺', '😾', '🤬', '💀'][next - 1] || '😾');
      setPose('powerup', 1000, 2);
      say(LINES.levelUp[next] || '…', { priority: 2, ms: 2800 });
    }
  }

  function rareIdle() {
    const roll = Math.random();
    if (reducedMotion() || roll < 0.34) {
      pop('👀');
      say(pick(LINES.fourthWall), { priority: 1, ms: 3200 });
    } else if (roll < 0.67) {
      setPose('zoomies', 2600, 1);
      pop('💨');
      say('3 AM ENERGY!!', { priority: 1 });
    } else {
      setPose('backflip', 1000, 1);
      pop('✨');
      say('Nailed it.', { priority: 1 });
    }
  }

  // ---------- heartbeat ----------

  function tick() {
    if (document.hidden) return;
    const now = performance.now();

    if (streak > 0 && busy === 0 && now - lastImpact > 2600) {
      if (streak >= 7 && mascot.dataset.mood === 'awake') exhaust();
      else if (streak >= 3) say(pick(LINES.comboEnd), { priority: 0 });
      streak = 0;
    }

    if (busy > 0 || bossMode) return;
    const mood = mascot.dataset.mood;
    if (mood === 'exhausted') return;

    const idle = now - lastActivity;
    if (idle > 5000) impatience = 0;

    if (idle > 24000 && mood !== 'asleep') {
      clearPose();
      setMood('asleep');
    } else if (idle > 13000 && mood === 'awake') {
      setMood('drowsy');
      say(pick(LINES.drowsy), { priority: 1 });
    } else if (idle > 6500 && mood === 'awake' && !nudged) {
      nudged = true;
      setPose('tap', 1800, 1);
      say(pick(LINES.nudge), { priority: 1 });
    } else if (mood === 'awake' && idle > 4000 && Math.random() < 1 / 70) {
      rareIdle();
    }
  }

  // ---------- hooks ----------

  function onThrowStart() {
    busy++;
    const now = performance.now();
    wake();

    const pose = mascot.dataset.pose;
    if (pose === 'zoomies' || pose === 'backflip') {
      clearPose();
      pop('💨');
    }

    clicks = clicks.filter((t) => now - t < 2200);
    clicks.push(now);
    if (clicks.length >= 5 && now - lastImpatient > 3500 && !bossMode) {
      lastImpatient = now;
      setPose('impatient', 1500, 2);
      say(LINES.impatient[Math.min(impatience++, LINES.impatient.length - 1)], { priority: 1 });
    }
  }

  function onThrowEnd() {
    busy = Math.max(0, busy - 1);
    lastActivity = performance.now();
  }

  function onImpact({ isPost = false, count = 0 } = {}) {
    const now = performance.now();
    streak = now - lastImpact <= 2600 ? streak + 1 : 1;
    lastImpact = now;
    lastActivity = now;
    checkLevel();

    if (count > 0 && count % 5 === 0) {
      pop('🎉');
      setTimeout(() => pop('🎊'), 160);
      say(pick(LINES.five), { priority: 1 });
    } else if (streak >= 3) {
      pop('💥');
      say(`COMBO x${streak}!`, { priority: 1 });
    }

    if (streak === 5 || streak === 10) {
      setPose('showoff', 1400, 2);
      pop('😎');
      say(pick(LINES.showoff), { priority: 2 });
    } else if (streak >= 7 && streak % 2 === 1) {
      say(pick(LINES.unstoppable), { priority: 1 });
    }

    if (Math.random() < 1 / 30) {
      pop('🎤');
      say('Meeting adjourned.', { priority: 2, ms: 2800 });
    }

    if (isPost) {
      pop('🗑️');
      setPose('smug', 1100, 1);
      if (!document.querySelector('.post-card:not(.destroying)')) {
        setPose('shocked', 900, 2);
        say(pick(LINES.empty), { priority: 2, ms: 3200 });
      }
    } else if (Math.random() < 0.15) {
      say(pick(LINES.hit), { priority: 0 });
    }
  }

  function onPostSpawn(post = {}) {
    const mood = mascot.dataset.mood;
    if (mood === 'asleep') {
      wake();
      say('WHO KEEPS POSTING?!', { priority: 2 });
      return;
    }
    if (mood === 'exhausted') return;
    if (mood === 'drowsy') setMood('awake');

    setPose('peek', 1500, 1);
    if (post.type === 'humble-brag') {
      pop('🙄');
      say(pick(LINES.spawnBrag));
    } else if (post.type === 'corporate') {
      setPose('confused', 1600, 2);
      pop('❓');
      say(pick(LINES.spawnCorp));
    } else {
      pop('🤢');
      say(pick(LINES.spawnMotiv));
    }

    if (getLevel() >= 4 && Math.random() < 0.4) {
      setPose('shocked', 900, 2);
      say('They’re getting WORSE.', { priority: 2 });
    }
  }

  function onPoke() {
    playGrrSound();

    const now = performance.now();
    pokes = pokes.filter((t) => now - t < 4000);
    pokes.push(now);
    totalPokes++;

    const mood = mascot.dataset.mood;
    if (mood === 'exhausted') {
      pop('💦');
      say('Not now. Dying.', { priority: 2 });
      return;
    }
    wake();
    if (mood === 'asleep') return;

    const n = pokes.length;
    if (n >= 6) {
      pokes = [];
      pop('💢');
      setPose('shocked', 900, 2);
      say(pick(LINES.pokeMad), { priority: 2 });
    } else if (n >= 3) {
      pop('💢');
      setPose('impatient', 1000, 2);
      say(pick(LINES.pokeAnnoyed), { priority: 1 });
    } else {
      pop('💗');
      setPose('pet', 1300, 1);
      say(pick(LINES.pet), { priority: 1 });
    }

    if (totalPokes === 10) {
      pop('🏆');
      say('Achievement: Bothered The Cat', { priority: 2, ms: 3200 });
    }
  }

  // ---------- weapons ----------

  function onWeaponChange(name) {
    if (!mascot || name === 'hammer') return;

    const banner = el('div', 'weapon-banner', LINES.weapon[name] || 'NEW WEAPON');
    banner.addEventListener('animationend', () => banner.remove(), { once: true });
    setTimeout(() => banner.remove(), 3200);
    document.body.append(banner);

    pop('✨');
    setPose('powerup', 1000, 2);
    say(pick(LINES.weaponSay[name] || ['Upgrade!']), { priority: 2, ms: 2800 });
  }

  function onFire({ dir = 1 } = {}) {
    if (!mascot) return;
    mascot.style.setProperty('--kick', `${dir >= 0 ? -22 : 22}px`);
    mascot.style.setProperty('--kick-rot', `${dir >= 0 ? -9 : 9}deg`);
    setPose('recoil', 450, 2);
    if (!bossMode && Math.random() < 0.2) {
      pop('💨');
      say(pick(LINES.fire), { priority: 0, ms: 1400 });
    }
  }

  // ---------- boss fight ----------

  function onBossSpawn() {
    bossMode = true;
    wake();
    setMood('awake');
    setPose('shocked', 900, 3);
    pop('😱');
    say(pick(BOSS_CAT.spawn), { priority: 2, ms: 3200 });
  }

  function onBossHit({ broken = false } = {}) {
    if (broken) {
      pop('💥');
      say(pick(BOSS_CAT.partBreak), { priority: 2, ms: 1800 });
    } else if (Math.random() < 0.45) {
      pop(pick(['💣', '😼', '🎯']));
      say(pick(BOSS_CAT.hit), { priority: 1, ms: 1600 });
    }
  }

  function onBossPhase(p) {
    setPose(p === 3 ? 'powerup' : 'shocked', 1000, 2);
    say(pick(p === 3 ? BOSS_CAT.phase3 : BOSS_CAT.phase2), { priority: 2 });
  }

  function onBossLunge() {
    setPose('shocked', 900, 2);
    pop('💢');
    say(pick(BOSS_CAT.lunge), { priority: 2, ms: 1800 });
  }

  function onBossDefeat() {
    setPose('showoff', 1400, 3);
    pop('😎');
    setTimeout(() => pop('🎉'), 200);
  }

  function onBossWin() {
    say(pick(BOSS_CAT.win), { priority: 2, ms: 6000 });
  }

  // ---------- init ----------

  function init(options = {}) {
    if (mascot) return;
    mascot = document.querySelector('#mascot');
    if (!mascot) return;

    getLevel = options.getLevel || getLevel;
    level = getLevel();

    buildLayers();
    mascot.dataset.mood = 'awake';
    mascot.dataset.level = String(level);

    document.addEventListener(
      'pointerdown',
      (event) => {
        if (event.target.closest('.mascot')) return;
        wake();
      },
      true
    );
    mascot.addEventListener('click', onPoke);

    setInterval(tick, 1000);
    setTimeout(() => say(pick(LINES.greet), { priority: 1, ms: 3000 }), 1200);
  }

  return {
    init,
    onThrowStart,
    onThrowEnd,
    onImpact,
    onPostSpawn,
    onWeaponChange,
    onFire,
    onBossSpawn,
    onBossHit,
    onBossPhase,
    onBossLunge,
    onBossDefeat,
    onBossWin
  };
})();