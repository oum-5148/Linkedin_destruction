// =====================================================
// BOSS FIGHT — "LinkedIn Premium: Upgrade Now!"
// -----------------------------------------------------
// Triggered when the page is completely empty. A giant
// funky popup-monster hunts the cursor, lunges at the cat,
// and takes rapid metallic wrecking ball throws, breaking
// apart piece by piece:
// horns -> arms -> legs -> eyes -> popup -> head.
// =====================================================
import { CatBrain } from './cat-personality.js';

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const make = (tag, cls, html = '') => {
  const n = document.createElement(tag);
  n.className = cls;
  if (html) n.innerHTML = html;
  return n;
};

// Sequential destruction stages: each part cracks on hit and shatters on its final HP
const BOSS_PARTS = [
  { key: 'horn-l', label: 'Left Horn',   selector: '.boss-horn.l', hp: 2 },
  { key: 'horn-r', label: 'Right Horn',  selector: '.boss-horn.r', hp: 2 },
  { key: 'arm-l',  label: 'Left Arm',    selector: '.boss-arm.l',  hp: 2 },
  { key: 'arm-r',  label: 'Right Arm',   selector: '.boss-arm.r',  hp: 2 },
  { key: 'leg-l',  label: 'Left Leg',    selector: '.boss-leg.l',  hp: 2 },
  { key: 'leg-r',  label: 'Right Leg',   selector: '.boss-leg.r',  hp: 2 },
  { key: 'eye-1',  label: 'Left Eye',    selector: '.boss-eye:nth-child(1)', hp: 2 },
  { key: 'eye-2',  label: 'Center Eye',  selector: '.boss-eye:nth-child(2)', hp: 2 },
  { key: 'eye-3',  label: 'Right Eye',   selector: '.boss-eye:nth-child(3)', hp: 2 },
  { key: 'belly',  label: 'Popup Belly', selector: '.boss-popup',  hp: 3 },
  { key: 'head',   label: 'Head',        selector: '.boss-head',   hp: 4 }
];

const BOSS_MAX_HP = BOSS_PARTS.reduce((sum, p) => sum + p.hp, 0);

const LINES = {
  intro: ['YOU HAVE REACHED YOUR FREE LIMIT OF DELETING.', 'GET. PREMIUM.'],
  bark: [
    'GET PREMIUM!',
    'WHERE DO YOU THINK YOU’RE GOING?',
    'JUST $39.99/MO!',
    'I SEE YOU VIEWED MY PROFILE 👀',
    'UPGRADE. NOW.',
    'YOU CAN’T UNSUBSCRIBE FROM ME',
    'FREE TRIAL! (not free)',
    'HOLD STILL, I HAVE AN OFFER'
  ],
  charge: ['UPGRAAAADE!', 'COMING FOR YOU!', 'LIMITED TIME OFFER!'],
  partBreak: {
    'horn-l': 'MY HORN! That wrecking ball dented my Gold Tier!',
    'horn-r': 'NOT BOTH HORNS!!',
    'arm-l': 'MY NETWORKING ARM!!',
    'arm-r': 'HOW WILL I ENDORSE PEOPLE NOW?!',
    'leg-l': 'OW! My engagement leg!',
    'leg-r': 'I’M FLOATING ON PURE SYNERGY NOW!',
    'eye-1': 'MY EYE! I can’t see who viewed my profile!',
    'eye-2': 'MY BIG EYE!!',
    'eye-3': 'I’M BLIND! STILL CHARGING $39.99/MO!',
    'belly': 'MY POP-UP BELLY!! MY CALL TO ACTION!!'
  },
  hit: {
    1: [
      'OW! Where is a cat getting cast-iron wrecking balls?!',
      'My notifications!!',
      'You need Premium to throw that hard.',
      'Rude. I have 500+ connections!',
      'Endorse me for “getting pelted with iron”!'
    ],
    2: [
      'I’M FALLING APART HERE!!',
      'Stop! You’re ruining my engagement!',
      'The algorithm will avenge me!',
      'Please accept my connection request!!',
      'This hurts more than a rejected application.'
    ],
    3: [
      'I’ll give you 3 MONTHS FREE!',
      'Okay okay, 50% OFF!!',
      'I’m literally just a floating head now!',
      'Tell my recruiter… I was open to work…',
      'Not the Premium badge!'
    ]
  },
  phase: {
    2: ['NOW I’M ANGRY. GOLD TIER ANGRY.', 'You’ve activated my RAGE subscription!'],
    3: ['FINAL OFFER: PAIN.', 'I AM THE ALGORITHM!!']
  },
  defeat: ['I’m thrilled to announce… I’m deleted. 💀', 'Please… leave… a review…']
};

const CHIPS = ['GET PREMIUM!', '$39.99/MO', 'UPGRADE NOW', '1 MONTH FREE*', 'WHO VIEWED YOU? 👀', 'InMail credits!', 'TRY PREMIUM'];

export const BossFight = (() => {
  let api = null;
  let state = 'idle';             // idle | warning | fight | dying | won

  let el, bubble, hud, hpFill, hpLag, hpText, partLabel, vignette, pupils = [];
  let parts = [];
  let partIdx = 0;
  let hp = BOSS_MAX_HP, phase = 1, hits = 0, endedAt = 0;

  const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
  const pos = { x: 0, y: 0 };
  const kick = { x: 0, y: 0 };
  let from = { x: 0, y: 0 };
  let lean = 0;

  let mode = 'enter', modeStart = 0;
  let nextLunge = 0, nextChip = 0, nextBark = 0;
  let lastFrame = 0, raf = 0;
  let bubbleTimer, talkTimer;

  // ---------- helpers ----------

  const catCenter = () => {
    const r = document.querySelector('#mascot').getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  function talk(text, ms = 2200) {
    if (!bubble) return;
    bubble.textContent = text;
    bubble.classList.add('show');
    el.classList.add('talking');
    clearTimeout(bubbleTimer);
    clearTimeout(talkTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), ms);
    talkTimer = setTimeout(() => el.classList.remove('talking'), Math.min(ms, 1400));
  }

  function setMode(next, now) {
    mode = next;
    modeStart = now;
    el.classList.toggle('charging', next === 'charge');
    if (next === 'charge') talk(pick(LINES.charge), 900);
  }

  function place(w, h) {
    el.style.translate = `${pos.x - w / 2}px ${pos.y - h / 2}px`;
    el.style.rotate = `${lean}deg`;
  }

  function updateHud() {
    const pct = (hp / BOSS_MAX_HP) * 100;
    hpFill.style.width = `${pct}%`;
    hpLag.style.width = `${pct}%`;
    const active = parts[partIdx];
    hpText.textContent = `${Math.ceil(pct)}%`;
    if (partLabel) {
      partLabel.textContent = active ? `TARGET: ${active.label.toUpperCase()}` : 'SHATTERED';
    }
    hud.dataset.phase = String(phase);
  }

  // ---------- lifecycle ----------

  function init(options) {
    api = options;
    const track = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; };
    addEventListener('pointermove', track, { passive: true });
    addEventListener('pointerdown', track, { passive: true });
  }

  async function start() {
    if (state !== 'idle') return;
    state = 'warning';

    await wait(900);                                   // let the silence sink in
    api.syncWeapon();                                  // switch to wrecking balls
    CatBrain.onBossSpawn?.();

    vignette = make('div', 'boss-vignette');
    document.body.append(vignette);
    requestAnimationFrame(() => vignette.classList.add('on'));

    const warn = make('div', 'boss-warning', '<span>⚠ FREE LIMIT REACHED ⚠ PREMIUM POPUP INCOMING</span>');
    document.body.append(warn);
    api.quake('soft');
    await wait(2300);
    warn.remove();

    spawnBoss();
  }

  function spawnBoss() {
    parts = BOSS_PARTS.map((p) => ({ ...p, maxHp: p.hp }));
    partIdx = 0;
    hp = BOSS_MAX_HP;
    phase = 1;
    hits = 0;

    hud = make('div', 'boss-hud', `
      <div class="boss-hud-name">👑 LINKEDIN PREMIUM <small>— popup, 99+ notifications</small></div>
      <div class="boss-hp"><div class="boss-hp-lag"></div><div class="boss-hp-fill"></div></div>
      <div class="boss-hp-meta">
        <span class="boss-hp-part">TARGET: LEFT HORN</span>
        <span class="boss-hp-text">100%</span>
      </div>
    `);
    hpFill = hud.querySelector('.boss-hp-fill');
    hpLag = hud.querySelector('.boss-hp-lag');
    hpText = hud.querySelector('.boss-hp-text');
    partLabel = hud.querySelector('.boss-hp-part');
    hud.dataset.phase = '1';

    el = make('div', 'boss', `
      <div class="boss-say" role="status" aria-live="polite"></div>
      <div class="boss-body">
        <i class="boss-horn l"></i><i class="boss-horn r"></i>
        <i class="boss-arm l"></i><i class="boss-arm r"></i>
        <div class="boss-head">
          <div class="boss-eyes">
            <span class="boss-eye"><i class="boss-pupil"></i></span>
            <span class="boss-eye"><i class="boss-pupil"></i></span>
            <span class="boss-eye"><i class="boss-pupil"></i></span>
          </div>
          <div class="boss-mouth"><i class="boss-tongue"></i></div>
        </div>
        <div class="boss-popup">
          <div class="boss-popup-bar"><span>★ LinkedIn Premium</span><b class="boss-x">✕</b></div>
          <div class="boss-popup-body">
            <strong>Upgrade Now!</strong>
            <p>See who viewed your profile (it was you).</p>
            <span class="boss-cta">TRY 1 MONTH FREE*</span>
            <small>*then $39.99/mo. Forever.</small>
          </div>
        </div>
        <i class="boss-leg l"></i><i class="boss-leg r"></i>
      </div>
    `);
    el.dataset.phase = '1';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'LinkedIn Premium popup monster');

    document.body.append(hud, el);
    pupils = [...el.querySelectorAll('.boss-pupil')];
    bubble = el.querySelector('.boss-say');

    highlightActivePart();

    pos.x = innerWidth / 2;
    pos.y = -el.offsetHeight;
    kick.x = kick.y = 0;
    lean = 0;
    place(el.offsetWidth, el.offsetHeight);

    state = 'fight';
    const now = performance.now();
    lastFrame = 0;
    nextLunge = now + 9000;
    nextChip = now + 3500;
    nextBark = now + 5000;
    setMode('enter', now);
    raf = requestAnimationFrame(frame);
  }

  function highlightActivePart() {
    el.querySelectorAll('.part-target').forEach((n) => n.classList.remove('part-target'));
    const active = parts[partIdx];
    if (!active) return;
    const node = el.querySelector(active.selector);
    if (node && !node.classList.contains('part-broken')) {
      node.classList.add('part-target');
    }
  }

  // ---------- the hunt ----------

  function frame(now) {
    if (state !== 'fight') return;
    const dt = Math.min(50, now - (lastFrame || now));
    lastFrame = now;

    const vw = innerWidth, vh = innerHeight;
    const w = el.offsetWidth, h = el.offsetHeight;
    const speed = 1 + (phase - 1) * 0.45;
    const prevX = pos.x;

    if (mode === 'enter') {
      const ty = vh * 0.38;
      pos.y += (ty - pos.y) * Math.min(1, dt * 0.005);
      if (Math.abs(ty - pos.y) < 10) {
        api.quake('hard');
        api.playBoomSound();
        talk(pick(LINES.intro), 2800);
        setMode('hunt', now);
      }
    } else if (mode === 'hunt') {
      const tx = pointer.x + Math.cos(now / 1100) * 150;
      const ty = pointer.y + Math.sin(now / 850) * 90 - 40;
      const k = 1 - Math.exp(-dt * 0.0022 * speed);
      pos.x += (tx - pos.x) * k;
      pos.y += (ty - pos.y) * k;

      if (now > nextChip) { spitChip(speed); nextChip = now + rand(1700, 2800) / speed; }
      if (now > nextBark) { talk(pick(LINES.bark), 1800); nextBark = now + rand(3800, 6200); }
      if (now > nextLunge) setMode('charge', now);
    } else if (mode === 'charge') {
      if (now - modeStart > 700) { from = { x: pos.x, y: pos.y }; setMode('lunge', now); }
    } else if (mode === 'lunge') {
      const t = clamp((now - modeStart) / 380, 0, 1);
      const target = catCenter();
      pos.x = from.x + (target.x - from.x) * t * t;
      pos.y = from.y + (target.y - from.y) * t * t;
      if (t >= 1) { slam(); setMode('recoil', now); }
    } else if (mode === 'recoil') {
      pos.y -= dt * 0.5;
      if (now - modeStart > 650) {
        setMode('hunt', now);
        nextLunge = now + rand(6500, 9500) / speed;
      }
    }

    if (mode !== 'enter') {
      pos.x += kick.x * dt;
      pos.y += kick.y * dt;
      const decay = Math.pow(0.9, dt / 16);
      kick.x *= decay; kick.y *= decay;
      pos.x = clamp(pos.x, w / 2, vw - w / 2);
      pos.y = clamp(pos.y, h / 2 + 110, vh - h / 2);
    }

    lean += (clamp((pos.x - prevX) * 2.2, -14, 14) - lean) * 0.15;
    place(w, h);

    const look = mode === 'lunge' ? catCenter() : pointer;
    const em = w / 20;
    for (const p of pupils) {
      if (!p.isConnected || p.closest('.part-broken')) continue;
      const r = p.parentElement.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const ang = Math.atan2(look.y - cy, look.x - cx);
      const dist = Math.min(1, Math.hypot(look.x - cx, look.y - cy) / 160) * em * 0.85;
      p.style.translate = `${Math.cos(ang) * dist}px ${Math.sin(ang) * dist}px`;
    }

    raf = requestAnimationFrame(frame);
  }

  function slam() {
    const c = catCenter();
    api.quake('hard');
    for (let i = 0; i < 6; i++) {
      api.spawnPuff(c.x + rand(-60, 60), c.y + rand(-30, 40), 26 + rand(0, 26));
    }
    CatBrain.onBossLunge?.();
    talk('PREMIUM!!!', 1200);
  }

  function spitChip(speed) {
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height * 0.36;
    const chip = make('div', 'boss-chip');
    chip.textContent = pick(CHIPS);
    chip.style.left = `${x}px`;
    chip.style.top = `${y}px`;
    chip.style.opacity = '0';
    document.body.append(chip);

    const dx = pointer.x - x + rand(-30, 30);
    const dy = pointer.y - y + rand(-30, 30);
    const rot = rand(-25, 25);
    const t = (k, s = 1) =>
      `translate(calc(-50% + ${dx * k}px), calc(-50% + ${dy * k}px)) scale(${s}) rotate(${rot * k}deg)`;

    chip.animate(
      [
        { transform: t(0, 0.3), opacity: 0 },
        { transform: t(0.15, 1), opacity: 1, offset: 0.12 },
        { transform: t(1, 1), opacity: 1, offset: 0.85 },
        { transform: t(1, 1.7), opacity: 0 }
      ],
      { duration: 1500 / speed, easing: 'ease-in', fill: 'forwards' }
    ).onfinish = () => chip.remove();
  }

  // ---------- part-by-part cracking & shattering ----------

  function shatterPartNode(node) {
    if (!node || node.classList.contains('part-broken')) return;

    const rect = node.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const rows = 2;
      const cols = 3;
      const fragments = [];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const frag = node.cloneNode(true);
          frag.classList.remove('part-cracked', 'part-target');
          frag.classList.add('shatter-piece', 'boss-debris');

          frag.style.setProperty('position', 'fixed', 'important');
          frag.style.setProperty('left', `${rect.left}px`, 'important');
          frag.style.setProperty('top', `${rect.top}px`, 'important');
          frag.style.setProperty('right', 'auto', 'important');
          frag.style.setProperty('bottom', 'auto', 'important');
          frag.style.setProperty('width', `${rect.width}px`, 'important');
          frag.style.setProperty('height', `${rect.height}px`, 'important');
          frag.style.setProperty('margin', '0', 'important');
          frag.style.setProperty('animation', 'wall-collapse 1.8s cubic-bezier(.45, 0, .85, .35) forwards', 'important');

          const x1 = col * (100 / cols);
          const x2 = (col + 1) * (100 / cols);
          const y1 = row * (100 / rows);
          const y2 = (row + 1) * (100 / rows);
          const jx = () => Math.random() * 6 - 3;
          const jy = () => Math.random() * 6 - 3;

          frag.style.clipPath = `polygon(
            ${x1 + 1}% ${y1 + 1}%,
            ${x2 - 1}% ${y1 + jy()}%,
            ${x2 + jx()}% ${y2 - 1}%,
            ${x1 + jx()}% ${y2 + jy()}%
          )`;

          const fallX = Math.random() * 340 - 170;
          const fallY = window.innerHeight - rect.top + 160 + Math.random() * 200;
          const rotation = Math.random() * 240 - 120;

          frag.style.setProperty('--fall-x', `${fallX}px`);
          frag.style.setProperty('--fall-y', `${fallY}px`);
          frag.style.setProperty('--fall-rotate', `${rotation}deg`);
          frag.style.animationDelay = `${Math.random() * 0.1}s`;

          document.body.appendChild(frag);
          fragments.push(frag);
        }
      }

      setTimeout(() => {
        fragments.forEach((f) => f.remove());
      }, 2000);
    }

    node.classList.remove('part-cracked', 'part-target');
    node.classList.add('part-broken');

    pupils = pupils.filter((p) => !node.contains(p));
  }

  function addCracks(node, stage) {
    if (!node) return;
    node.classList.add('part-cracked');
    node.dataset.crackStage = String(stage);

    if (!node.querySelector('.crack-overlay')) {
      const overlay = make('span', 'crack-overlay');
      node.appendChild(overlay);
    }
  }

  function getActiveTargetRect() {
    if (!el) return null;
    const active = parts[partIdx];
    if (active) {
      const partNode = el.querySelector(active.selector);
      if (partNode && !partNode.classList.contains('part-broken')) {
        const r = partNode.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return r;
      }
    }
    return el.getBoundingClientRect();
  }

  // ---------- taking damage ----------

  function hit(x, y) {
    if (state !== 'fight') return;
    const active = parts[partIdx];
    if (!active) return;

    const partNode = el.querySelector(active.selector);
    const partRect = partNode?.getBoundingClientRect();
    const fx = partRect && partRect.width > 0 ? partRect.left + partRect.width / 2 : x;
    const fy = partRect && partRect.height > 0 ? partRect.top + partRect.height / 2 : y;

    active.hp = Math.max(0, active.hp - 1);
    hp = Math.max(0, hp - 1);
    hits++;

    const partDestroyed = active.hp <= 0;

    api.spawnImpactFx(fx, fy, partDestroyed ? 'boom' : 'clang');
    if (partDestroyed) api.screenFlash(fx, fy);
    api.quake(partDestroyed ? 'hard' : 'soft');
    api.playClangSound?.();
    if (partDestroyed) {
      api.playBreakSound?.();
      api.playBoomSound();
    }
    api.reactCat(partDestroyed ? 'celebrate' : 'impact');

    const pop = make('div', 'boss-dmg', partDestroyed ? `💥 ${active.label.toUpperCase()}!` : 'CLANG!');
    pop.style.left = `${fx}px`;
    pop.style.top = `${fy}px`;
    document.body.append(pop);
    setTimeout(() => pop.remove(), 950);

    // Heavy wrecking ball knockback
    const dx = pos.x - fx, dy = pos.y - fy, d = Math.hypot(dx, dy) || 1;
    kick.x += (dx / d) * (partDestroyed ? 1.05 : 0.65);
    kick.y += (dy / d) * (partDestroyed ? 1.05 : 0.65);

    el.classList.remove('hit');
    void el.offsetWidth;
    el.classList.add('hit');

    if (partDestroyed) {
      shatterPartNode(partNode);
      partIdx++;
      highlightActivePart();
    } else {
      const damageTaken = active.maxHp - active.hp;
      addCracks(partNode, damageTaken);
    }

    const newPhase = hp <= BOSS_MAX_HP * 0.33 ? 3 : hp <= BOSS_MAX_HP * 0.66 ? 2 : 1;
    const phaseUp = newPhase > phase;
    phase = newPhase;
    updateHud();

    if (hp <= 0 || partIdx >= parts.length) {
      defeat();
      return;
    }

    CatBrain.onBossHit?.({ hp, part: active.label, broken: partDestroyed });

    if (partDestroyed && LINES.partBreak[active.key]) {
      talk(LINES.partBreak[active.key], 2200);
    } else if (phaseUp) {
      el.dataset.phase = String(phase);
      el.classList.add('enraged');
      talk(pick(LINES.phase[phase]), 2400);
      CatBrain.onBossPhase?.(phase);
      nextLunge = Math.min(nextLunge, performance.now() + 1500);
    } else {
      talk(pick(LINES.hit[phase]), 1700);
    }
  }

  // ---------- victory ----------

  async function defeat() {
    state = 'dying';
    endedAt = performance.now();
    cancelAnimationFrame(raf);
    el.classList.remove('charging');
    el.classList.add('dying');
    hud.classList.add('out');
    talk(pick(LINES.defeat), 2400);

    const b = el.getBoundingClientRect();
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    api.screenFlash(cx, cy);
    api.spawnImpactFx(cx, cy, 'boom');
    api.quake('hard');
    api.playBoomSound();

    await wait(450);
    el.remove();
    hud.remove();
    vignette?.classList.remove('on');

    await wait(600);
    putOnShades();
    api.reactCat('celebrate');
    CatBrain.onBossDefeat?.();

    await wait(900);
    const total = collapseEverything();
    await wait(total);

    state = 'won';
    showEnd();
  }

  function putOnShades() {
    const mascot = document.querySelector('#mascot');
    const host = mascot.querySelector('.cat-pose') || mascot.querySelector('.cat-body');
    const shades = make('div', 'cat-shades', '🕶️');
    host.append(shades);
    mascot.dataset.shades = 'on';
  }

  function collapseEverything() {
    const list = [...document.querySelectorAll('.topbar, .card, .rage-card, .feed-heading, .tiny-note')]
      .filter((n) =>
        n.isConnected &&
        !n.classList.contains('destroying') &&
        !n.closest('.mascot-stage') &&
        n.getBoundingClientRect().height > 0
      )
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);

    list.forEach((n, i) => {
      setTimeout(() => {
        api.destroyElement(n, { silent: i % 2 === 1, noCount: true });
        api.quake('soft');
      }, i * 170);
    });
    return list.length * 170 + 2300;
  }

  function countUp(node, to, prefix = '') {
    const t0 = performance.now();
    (function step(now) {
      const k = clamp((now - t0) / 900, 0, 1);
      node.textContent = prefix + Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  function showEnd() {
    const s = api.getStats();
    const secs = Math.max(1, Math.round((endedAt - (s.startedAt || endedAt)) / 1000));
    const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

    const end = make('div', 'end-screen', `
      <h1 class="end-title">YOU DELETED<br>LINKEDIN</h1>
      <p class="end-sub">Thought leadership: <s>thriving</s> deleted. Premium: <s>$39.99/mo</s> $0.</p>
      <div class="end-stats">
        <div class="end-stat"><b data-count="${s.destructions}">0</b><span>Things destroyed</span></div>
        <div class="end-stat"><b>${time}</b><span>Time</span></div>
        <div class="end-stat"><b data-count="${s.bestMulti}" data-prefix="x">x0</b><span>Biggest multi-kill</span></div>
        <div class="end-stat"><b data-count="${hits}">0</b><span>Wrecking balls thrown</span></div>
      </div>
      <button class="restore-btn" type="button">⟲ Restore LinkedIn</button>
    `);
    document.body.append(end);

    end.querySelectorAll('[data-count]').forEach((n) =>
      countUp(n, Number(n.dataset.count), n.dataset.prefix || '')
    );
    end.querySelector('.restore-btn').addEventListener('click', (e) => {
      e.currentTarget.textContent = 'Restoring…';
      location.reload();
    });

    CatBrain.onBossWin?.();
  }

  return {
    init,
    start,
    hit,
    getActiveTargetRect,
    isActive: () => state !== 'idle',
    hasStarted: () => state !== 'idle'
  };
})();