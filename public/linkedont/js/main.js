import { CatBrain } from './cat-personality.js';
import { BossFight } from './boss.js';

const posts = [
  {
    name: 'The Hustle Guru',
    role: 'CEO at Productivity Inc.',
    time: '1h',
    avatar: '👨🏻‍💼',
    text: "I'm thrilled to announce that I have completed my 47th internship at NASA! 🚀✨",
    tags: '#DreamBig #Hustle #Grind',
    likes: 349,
    comments: 87,
    type: 'humble-brag'
  },
  {
    name: 'Motivation Central',
    role: 'Inspiration Daily',
    time: '2h',
    avatar: '🌅',
    text: '"Success is a mindset. If you can dream it, you can achieve it." Agree? 🤔',
    tags: '#Motivation #Success',
    likes: 243,
    comments: 42,
    type: 'motivation'
  },
  {
    name: 'Corporate Wizard',
    role: 'Chief Synergy Officer',
    time: '3h',
    avatar: '🧙',
    text: 'We need to leverage our synergies to optimize scalable paradigms and maximize stakeholder alignment.',
    tags: '#Innovation #Leadership',
    likes: 128,
    comments: 19,
    type: 'corporate'
  }
];

const postPools = {
  1: [
    {
      name: 'The Hustle Guru',
      role: 'CEO at Productivity Inc.',
      avatar: '👨🏻‍💼',
      text: 'I woke up at 4 AM today. While you were sleeping, I was building my empire. 🚀',
      tags: '#Hustle #Grind #NoDaysOff',
      likes: 421,
      comments: 93,
      type: 'humble-brag'
    },
    {
      name: 'Motivation Central',
      role: 'Inspiration Daily',
      avatar: '🌅',
      text: 'Your only competition is who you were yesterday. Agree? 🤔',
      tags: '#Success #Mindset',
      likes: 243,
      comments: 42,
      type: 'motivation'
    }
  ],

  2: [
    {
      name: 'The Achievement Machine',
      role: 'CEO, Founder, Investor, Visionary',
      avatar: '🏆',
      text: 'Thrilled to announce that I have completed 17 certifications this weekend while managing 3 startups and running a marathon!',
      tags: '#Blessed #Humble #Leadership',
      likes: 892,
      comments: 217,
      type: 'humble-brag'
    },
    {
      name: 'Corporate Wizard',
      role: 'Chief Synergy Officer',
      avatar: '🧙',
      text: 'Failure is simply success wearing a disguise. I personally failed 0 times this quarter.',
      tags: '#Innovation #Growth',
      likes: 721,
      comments: 186,
      type: 'corporate'
    }
  ],

  3: [
    {
      name: 'The LinkedIn Legend',
      role: 'Thought Leader | 7x Founder',
      avatar: '🕴️',
      text: 'I rejected a $12M offer today. Money cannot buy purpose. Anyway, my new course is available for only $999.',
      tags: '#Purpose #Entrepreneurship',
      likes: 2401,
      comments: 678,
      type: 'humble-brag'
    },
    {
      name: 'CEO of Everything',
      role: 'Global Visionary',
      avatar: '💼',
      text: 'I hired my 3-year-old as CTO. He has no experience, but his mindset is exceptional.',
      tags: '#Leadership #FamilyBusiness',
      likes: 1872,
      comments: 394,
      type: 'corporate'
    }
  ],

  4: [
    {
      name: 'The Ultimate Thought Leader',
      role: 'CEO of the Universe',
      avatar: '👑',
      text: 'I just laid off my entire company to teach them resilience. Sometimes leadership means making difficult decisions. Agree?',
      tags: '#Disruption #Leadership #Legacy',
      likes: 99999,
      comments: 12004,
      type: 'humble-brag'
    },
    {
      name: 'Hustle Overlord',
      role: 'Founder of 47 Companies',
      avatar: '🔥',
      text: 'I got rejected from a job once. Today I own the company, the building, and the street. Never give up.',
      tags: '#Sigma #Hustle #CEO',
      likes: 9999,
      comments: 2400,
      type: 'motivation'
    }
  ]
};

const initialNotifications = [
  {
    icon: '👀',
    title: 'Someone from STMicroelectronics viewed your profile.',
    sub: 'Upgrade to Premium to see who (spoiler: still nobody)',
    time: '12m',
    unread: true
  },
  {
    icon: '💼',
    title: 'New internship posted: Embedded Linux & Yocto Intern',
    sub: 'Requires 12 yrs kernel dev + bare-metal telepathy',
    time: '34m',
    unread: true
  },
  {
    icon: '🔍',
    title: 'You appeared in 4 searches this week',
    sub: 'Top keyword: "bare metal" (zero recruiters clicked)',
    time: '2h',
    unread: true
  },
  {
    icon: '🤖',
    title: 'A recruiter at Bosch looked at your profile for 0.4s',
    sub: 'See all 1 mysterious views with Premium',
    time: '5h',
    unread: false
  },
  {
    icon: '🎯',
    title: 'Your profile matches "Junior FPGA / Firmware Engineer"',
    sub: '247 applicants already applied 3 minutes ago',
    time: '1d',
    unread: false
  }
];

const extraNotifications = [
  {
    icon: '👀',
    title: '1 person in Embedded Systems & Robotics viewed your profile',
    sub: 'They left immediately. Unlock Premium to feel worse!',
    time: 'Just now'
  },
  {
    icon: '💼',
    title: 'New role: Unpaid STM32 & ROS2 Architect Intern',
    sub: 'Must own your own oscilloscope and FPGA board',
    time: 'Just now'
  },
  {
    icon: '📈',
    title: 'Your search appearances are up 200% (from 1 to 3)',
    sub: 'Someone searched "why won’t Buildroot compile"',
    time: 'Just now'
  },
  {
    icon: '🕵️',
    title: 'Someone from NXP Semiconductors viewed your profile',
    sub: 'Private mode enabled — zero useful info for you!',
    time: 'Just now'
  },
  {
    icon: '⚡',
    title: 'Trending in Embedded: "Is C++ dead? (Thread 1/49)"',
    sub: '412 thought leaders arguing about malloc()',
    time: 'Just now'
  }
];

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="topbar">
    <div class="brand" data-destroyable>
      <span class="brand-icon">in</span>
      <span class="brand-name">LINKEDON'T</span>
    </div>

    <div class="search" data-destroyable>
      <span>⌕</span>
      <input placeholder="Search LinkedIn..." />
    </div>

    <nav class="navigation">
      <a class="active" href="#" data-destroyable>⌂ <small>Home</small></a>
      <a href="#" data-destroyable>♧ <small>My Network</small></a>
      <a href="#" data-destroyable>▣ <small>Jobs</small></a>
      <a href="#" data-destroyable>▤ <small>Messaging</small></a>
      <a href="#" class="notification-link" data-destroyable>
        🔔 <small>Notifications</small><i id="nav-notif-badge">3</i>
      </a>
    </nav>

    <div class="top-avatar" data-destroyable>🐱</div>
  </header>

  <main class="layout">

    <aside class="left-column">
      <section class="card profile-card">
        <div class="cover" data-destroyable>
          <span class="cover-stars">✦ ✧ ✦</span>
          <div class="profile-cat">😺</div>
        </div>

        <div class="profile-info" data-destroyable>
          <h2>Meow Professional</h2>
          <p>Cat at Large 🐾</p>

          <div class="profile-stats">
            <span>Connections</span>
            <strong>500+</strong>
            <span>Who viewed your profile</span>
            <strong>42</strong>
          </div>

          <button class="nap-button">
            Dream big...<br>(or just nap) 🐾
          </button>
        </div>
      </section>

      <section class="card recent-card">
        <a href="#" data-destroyable>▣ &nbsp; Embedded & Cat</a>
        <a href="#" data-destroyable>▣ &nbsp; Good Vibes Only</a>
        <a href="#" data-destroyable>🐾 &nbsp; Caffeine Lovers</a>
        <a href="#" data-destroyable>🐾 &nbsp; Cat Memes</a>
        <a href="#" data-destroyable>▣ &nbsp; Student Life</a>
      </section>

    </aside>

    <section class="feed-column">

      <section class="card composer" data-destroyable>
        <div class="composer-top">
          <div class="mini-avatar">🐱</div>
          <button class="post-input">Start a post...</button>
        </div>

        <div class="composer-actions">
          <button>🖼️ Photo</button>
          <button>▶️ Video</button>
          <button>📰 Article</button>
        </div>
      </section>

      <div class="feed-heading" data-destroyable>
        <span>Your professional feed</span>
        <span class="sort">Sort by: Top ▾</span>
      </div>

      <div id="posts-container"></div>

    <section class="mascot-stage">
  <div class="mascot" id="mascot">
    <div class="cat-sparkle sparkle-one">✦</div>
    <div class="cat-sparkle sparkle-two">✧</div>

    <div class="cat-body">
      <div class="cat-tail"></div>
      <div class="cat-emoji" id="cat-emoji">🐈</div>
    </div>

    <!-- Our cat's weapon -->
    <div class="cat-hammer" aria-hidden="true">
      <div class="hammer-handle"></div>
      <div class="hammer-head">
        <span class="hammer-band"></span>
      </div>
    </div>

    <!-- Wrecking Ball (boss fight weapon) -->
    <div class="cat-wrecking" aria-hidden="true">
      <div class="wb-chain"></div>
      <div class="wb-shackle"></div>
      <div class="wb-sphere">
        <span class="wb-stripe"></span>
        <span class="wb-rivets"></span>
      </div>
    </div>

    <!-- Bazooka (unlocked after 30 destructions) -->
    <div class="cat-bazooka" aria-hidden="true">
      <div class="baz-inner">
        <div class="baz-flare"></div>
        <div class="baz-tube"></div>
        <div class="baz-muzzle"></div>
        <div class="baz-grip"></div>
        <div class="baz-sight"></div>
      </div>
    </div>

    <div class="cat-shadow"></div>
  </div>
</section>


    </section>

    <aside class="right-column">

      <section class="rage-card weapon-meter-card" data-destroyable>
        <div class="weapon-meter-head">
          <span class="rage-title">🔨 WEAPON PROGRESS</span>
          <span class="weapon-tier-badge">TIER 1/3</span>
        </div>
        <div class="rage-track">
          <div class="rage-fill"></div>
        </div>
        <div class="rage-status">
          0 / 15 → GIANT MALLET
        </div>
        <div class="weapon-meter-foot">
          <small class="weapon-current-label">Equipped: Demolition Hammer</small>
          <span class="rage-cat">😺</span>
        </div>
      </section>

      <section class="card notif-card">
        <div class="notif-header" data-destroyable>
          <h2>🔔 Notifications</h2>
          <span class="notif-pill">3 new</span>
        </div>

        <div class="notif-list" id="notif-list"></div>
      </section>

      <section class="card ad-card" data-destroyable>
        <span>ADVERTISEMENT</span>
        <div>Need a break?</div>
        <strong>Have you tried taking a nap? 💤</strong>
      </section>

    </aside>

  </main>
`;


const postsContainer = document.querySelector('#posts-container');
const notifList = document.querySelector('#notif-list');

let destructionCount = 0;
let lastSpawnedText = '';
let extraNotifIdx = 0;

function renderNotification(notif) {
  return `
    <div class="notif-item ${notif.unread ? 'is-unread' : ''}" data-destroyable>
      <div class="notif-icon">${notif.icon}</div>
      <div class="notif-body">
        <strong>${notif.title}</strong>
        <small>${notif.sub}</small>
        <time>${notif.time}</time>
      </div>
      ${notif.unread ? '<span class="notif-dot" aria-hidden="true"></span>' : ''}
    </div>
  `;
}

notifList.innerHTML = initialNotifications.map(renderNotification).join('');

function updateNotifCounts() {
  if (!notifList) return;
  const remaining = notifList.querySelectorAll('.notif-item:not(.destroying)').length;
  const pill = document.querySelector('.notif-pill');
  const navBadge = document.querySelector('#nav-notif-badge');
  if (pill) pill.textContent = remaining > 0 ? `${remaining} vague` : '0 left';
  if (navBadge) {
    navBadge.textContent = String(remaining);
    navBadge.style.display = remaining > 0 ? '' : 'none';
  }
}

function maybePushNotification() {
  if (!notifList || !notifList.isConnected || notifList.classList.contains('destroying')) return;
  const liveCount = notifList.querySelectorAll('.notif-item:not(.destroying)').length;
  if (liveCount === 0 || liveCount >= 6) return;

  const next = extraNotifications[extraNotifIdx % extraNotifications.length];
  extraNotifIdx++;
  notifList.insertAdjacentHTML('afterbegin', renderNotification({ ...next, unread: true }));
  updateNotifCounts();
}

const runStats = { startedAt: 0, bestMulti: 0 };
let pendingSpawns = 0;

const staticLeft = () => document.querySelector('[data-destroyable]:not(.destroying)') !== null;
const postsLeft = () => document.querySelector('.post-card:not(.destroying):not(.shatter-piece)') !== null;

function checkBossTrigger() {
  if (BossFight.hasStarted()) return;
  if (staticLeft() || postsLeft() || pendingSpawns > 0) return;
  BossFight.start();
}

function scheduleReplacement() {
  if (!staticLeft()) return;
  pendingSpawns++;
  setTimeout(() => {
    pendingSpawns--;
    if (BossFight.isActive()) return;
    if (staticLeft()) spawnNewPost();
    else checkBossTrigger();
  }, 4000 + Math.random() * 3000);
}

function getLevel() {
  if (destructionCount >= 30) return 3;
  if (destructionCount >= 15) return 2;
  return 1;
}

function renderPost(post) {
  return `
    <article class="card post-card post-entering" data-type="${post.type}">
      <div class="post-header">
        <div class="post-avatar">${post.avatar}</div>

        <div class="post-author">
          <strong>${post.name}</strong>
          <small>${post.role}</small>
          <small>Just now · 🌐</small>
        </div>

        <button class="more-button">•••</button>
      </div>

      <div class="post-content">
        <p>${post.text}</p>
        <a>${post.tags}</a>
      </div>

      <div class="post-reactions">
        <span>👍 ❤️ 😆</span>
        <span>${post.likes} reactions · ${post.comments} comments</span>
      </div>

      <div class="post-actions">
        <button>♡ Like</button>
        <button>▢ Comment</button>
        <button>⟳ Repost</button>
        <button>➤ Send</button>
      </div>
    </article>
  `;
}

postsContainer.innerHTML = posts.map(renderPost).join('');

function updateLevelIndicator() {
  const status = document.querySelector('.rage-status');
  const fill = document.querySelector('.rage-fill');
  const tierBadge = document.querySelector('.weapon-tier-badge');
  const currentLabel = document.querySelector('.weapon-current-label');
  const rageCat = document.querySelector('.rage-cat');

  if (BossFight.isActive()) {
    if (tierBadge) tierBadge.textContent = 'BOSS TIER';
    if (currentLabel) currentLabel.textContent = 'Equipped: Iron Wrecking Balls';
    if (status) status.textContent = '🏗️ UNLIMITED WRECKING BALLS';
    if (fill) fill.style.width = '100%';
    if (rageCat) rageCat.textContent = '🤬';
    return;
  }

  let tier = 'TIER 1/3';
  let equipped = 'Equipped: Demolition Hammer';
  let catFace = '😺';
  let pct = 0;
  let statusText = '';

  if (destructionCount < 15) {
    const progress = destructionCount;
    pct = (progress / 15) * 100;
    tier = 'TIER 1/3';
    equipped = 'Equipped: Demolition Hammer';
    catFace = progress >= 10 ? '😾' : '😺';
    statusText = `${progress} / 15 → GIANT MALLET`;
  } else if (destructionCount < 30) {
    const progress = destructionCount - 15;
    pct = (progress / 15) * 100;
    tier = 'TIER 2/3';
    equipped = 'Equipped: Giant Mallet';
    catFace = progress >= 10 ? '🤬' : '😾';
    statusText = `${progress} / 15 → BAZOOKA`;
  } else {
    pct = 100;
    tier = 'MAX TIER';
    equipped = 'Equipped: Bazooka 🚀';
    catFace = '💀';
    statusText = '🚀 MAX WEAPON UNLOCKED!';
  }

  if (tierBadge) tierBadge.textContent = tier;
  if (currentLabel) currentLabel.textContent = equipped;
  if (status) status.textContent = statusText;
  if (rageCat) rageCat.textContent = catFace;

  if (fill) {
    if (destructionCount === 15 || destructionCount === 30) {
      fill.style.transition = 'none';
      fill.style.width = `${pct}%`;
      void fill.offsetWidth;
      fill.style.transition = '';
    } else {
      fill.style.width = `${pct}%`;
    }
  }
}

function createReplacementPost() {
  const level = getLevel();
  const pool = postPools[level] || postPools[1];

  const availablePosts = pool.filter(
    post => post.text !== lastSpawnedText
  );

  const choices = availablePosts.length ? availablePosts : pool;
  const post = choices[Math.floor(Math.random() * choices.length)];

  lastSpawnedText = post.text;

  return {
    ...post,
    time: 'Just now'
  };
}

function spawnNewPost() {
  const post = createReplacementPost();

  postsContainer.insertAdjacentHTML(
    'afterbegin',
    renderPost(post)
  );

  CatBrain.onPostSpawn(post);
}

const breakSound = new Audio('/linkedont/sounds/break.mp3');

function playBreakSound() {
  breakSound.currentTime = 0;
  breakSound.play().catch(() => {});
}

function destroyElement(element, opts = {}) {
  if (element.classList.contains('destroying')) return;
  if (!opts.silent) playBreakSound();
  const isPost = element.classList.contains('post-card');
  const isNotif = element.classList.contains('notif-item');
  const rect = element.getBoundingClientRect();

  const rows = 3;
  const cols = 4;
  const fragments = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {

      const fragment = element.cloneNode(true);

      fragment.classList.remove('destroying');
      fragment.classList.add('shatter-piece');
      if (opts.burning) fragment.classList.add('burning');

      fragment.removeAttribute('id');
      fragment.removeAttribute('data-destroyable');

      fragment.style.setProperty('left', `${rect.left}px`, 'important');
      fragment.style.setProperty('top', `${rect.top}px`, 'important');
      fragment.style.setProperty('width', `${rect.width}px`, 'important');
      fragment.style.setProperty('height', `${rect.height}px`, 'important');

      const x1 = col * 25;
      const x2 = (col + 1) * 25;
      const y1 = row * (100 / rows);
      const y2 = (row + 1) * (100 / rows);

      const jitterX = () => Math.random() * 5 - 2.5;
      const jitterY = () => Math.random() * 5 - 2.5;

      fragment.style.clipPath = `polygon(
        ${x1 + 1}% ${y1 + 1}%,
        ${x2 - 1}% ${y1 + jitterY()}%,
        ${x2 + jitterX()}% ${y2 - 1}%,
        ${x1 + jitterX()}% ${y2 + jitterY()}%
      )`;

      const fallX = Math.random() * 300 - 150;
      const fallY = window.innerHeight - rect.top + 150 + Math.random() * 200;
      const rotation = Math.random() * 180 - 90;

      fragment.style.setProperty('--fall-x', `${fallX}px`);
      fragment.style.setProperty('--fall-y', `${fallY}px`);
      fragment.style.setProperty('--fall-rotate', `${rotation}deg`);

      fragment.style.animationDelay = `${Math.random() * 0.15}s`;

      document.body.appendChild(fragment);
      fragments.push(fragment);
    }
  }

  if (!opts.noCount) {
    destructionCount++;
    updateLevelIndicator();
    if (destructionCount % 4 === 0 && !isNotif) {
      maybePushNotification();
    }
  }

  element.classList.add('destroying');
  if (isNotif) updateNotifCounts();

  setTimeout(() => {
    fragments.forEach(fragment => fragment.remove());
    element.remove();

    if (isPost && !opts.noCount) scheduleReplacement();
    checkBossTrigger();
  }, 2100);
}

// =========================
// CAT WEAPON THROWING SYSTEM
// =========================

let activeHammerThrows = 0;
let successfulDestructions = 0;
let catReactionTimer;

function reactCat(reaction) {
    const mascot = document.querySelector('#mascot');
    if (!mascot) return;

    clearTimeout(catReactionTimer);

    mascot.classList.remove('cat-impact', 'cat-celebrate');

    void mascot.offsetWidth;

    mascot.classList.add(
        reaction === 'celebrate' ? 'cat-celebrate' : 'cat-impact'
    );

    catReactionTimer = setTimeout(() => {
        mascot.classList.remove('cat-impact', 'cat-celebrate');
    }, reaction === 'celebrate' ? 850 : 500);
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

const WEAPONS = {
    hammer:   { flight: 750, back: 650, splash: null, burning: false, splashFx: null },
    mallet:   { flight: 820, back: 720, splash: { radius: 90, max: 2 }, burning: false, splashFx: null },
    bazooka:  { splash: { radius: 190, max: 5 }, burning: true, splashFx: 'mini' },
    wrecking: { splash: null, burning: false, splashFx: null }
};

const WEAPON_STEPS = [
    { name: 'bazooka', from: 30 },
    { name: 'mallet', from: 15 },
    { name: 'hammer', from: 0 }
];

const BAZ = { left: 20, top: 26, pivotX: 53, pivotY: 22, barrel: 82 };

let currentWeapon = 'hammer';
let bazookaAim = -25;

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function weaponForCount() {
    if (BossFight.isActive()) return 'wrecking';
    const step = WEAPON_STEPS.find(s => destructionCount >= s.from);
    return step ? step.name : 'hammer';
}

function syncWeapon() {
    const next = weaponForCount();
    if (next === currentWeapon) return;

    const mascot = document.querySelector('#mascot');
    const hammer = mascot?.querySelector('.cat-hammer');
    if (!mascot || !hammer) return;

    currentWeapon = next;
    mascot.dataset.weapon = next;
    hammer.classList.toggle('is-mallet', next === 'mallet');

    updateLevelIndicator();
    CatBrain.onWeaponChange(next);
}

let audioCtx = null;

function getAudioCtx() {
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    } catch {
        return null;
    }
}

function noiseBuffer(ctx, seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    return buffer;
}

function playBoomSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + 0.6);
    oscGain.gain.setValueAtTime(0.9, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
    osc.connect(oscGain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.7);

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, 0.6);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1800, t);
    lowpass.frequency.exponentialRampToValueAtTime(120, t + 0.6);
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.7;
    src.connect(lowpass).connect(noiseGain).connect(ctx.destination);
    src.start(t);
}

function playLaunchSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, 0.28);
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.Q.value = 0.8;
    bandpass.frequency.setValueAtTime(400, t);
    bandpass.frequency.exponentialRampToValueAtTime(2400, t + 0.25);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    src.connect(bandpass).connect(gain).connect(ctx.destination);
    src.start(t);
}

function playClangSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    [310, 468, 725].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq + (Math.random() * 18 - 9), t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.88, t + 0.35);
        gain.gain.setValueAtTime(0.28 / (i + 1), t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.4);
    });
}

function spawnImpactFx(x, y, kind) {
    const fx = document.createElement('div');
    fx.className = `boom boom-${kind}`;
    fx.style.left = `${x}px`;
    fx.style.top = `${y}px`;

    let html = '';

    if (kind === 'smash') {
        html = `
            <i class="boom-ring dust"></i>
            <i class="boom-dust"></i>
            <span class="boom-text smash">SMASH!</span>
        `;
    } else if (kind === 'clang') {
        html = `
            <i class="boom-flash"></i>
            <i class="boom-ring clang"></i>
            <span class="boom-text clang">CLANG!</span>
        `;
        for (let i = 0; i < 8; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 55 + Math.random() * 90;
            html += `<b class="boom-ember spark" style="--dx:${Math.cos(angle) * distance}px; --dy:${Math.sin(angle) * distance - 20}px; --t:${0.45 + Math.random() * 0.35}s"></b>`;
        }
    } else {
        html = `
            <i class="boom-flash"></i>
            <i class="boom-fire"></i>
            <i class="boom-ring"></i>
            <i class="boom-smoke"></i>
        `;

        const embers = kind === 'boom' ? 16 : 7;

        for (let i = 0; i < embers; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 70 + Math.random() * 120;
            html += `<b class="boom-ember" style="--dx:${Math.cos(angle) * distance}px; --dy:${Math.sin(angle) * distance - 30}px; --t:${0.7 + Math.random() * 0.5}s"></b>`;
        }

        if (kind === 'boom') html += '<span class="boom-text">BOOM!</span>';
    }

    fx.innerHTML = html;
    document.body.appendChild(fx);
    setTimeout(() => fx.remove(), 1700);
}

function shatterWreckingBall(x, y, radius = 34) {
    const pieces = 7;
    for (let i = 0; i < pieces; i++) {
        const shard = document.createElement('div');
        shard.className = 'wb-shard';
        const size = 12 + Math.random() * 12;
        const startAngle = (i / pieces) * Math.PI * 2 + Math.random() * 0.4;
        const ox = Math.cos(startAngle) * (radius * 0.35);
        const oy = Math.sin(startAngle) * (radius * 0.35);

        shard.style.left = `${x + ox - size / 2}px`;
        shard.style.top = `${y + oy - size / 2}px`;
        shard.style.width = `${size}px`;
        shard.style.height = `${size}px`;

        const fallX = Math.cos(startAngle) * (90 + Math.random() * 140);
        const fallY = window.innerHeight - y + 120 + Math.random() * 140;
        const rot = (Math.random() * 540 - 270);

        shard.style.setProperty('--fall-x', `${fallX}px`);
        shard.style.setProperty('--fall-y', `${fallY}px`);
        shard.style.setProperty('--fall-rotate', `${rot}deg`);

        document.body.appendChild(shard);
        setTimeout(() => shard.remove(), 1300);
    }
}

function screenFlash(x, y) {
    if (prefersReducedMotion()) return;

    const flash = document.createElement('div');
    flash.className = 'screen-flash';
    flash.style.setProperty('--fx', `${x}px`);
    flash.style.setProperty('--fy', `${y}px`);
    flash.addEventListener('animationend', () => flash.remove());
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 700);
}

let quakeTimer;

function quake(kind) {
    if (prefersReducedMotion()) return;

    const body = document.body;
    clearTimeout(quakeTimer);
    body.classList.remove('quake-soft', 'quake-hard');
    void body.offsetWidth;
    body.classList.add(kind === 'hard' ? 'quake-hard' : 'quake-soft');

    quakeTimer = setTimeout(() => {
        body.classList.remove('quake-soft', 'quake-hard');
    }, kind === 'hard' ? 700 : 400);
}

function spawnPuff(x, y, size = 16) {
    const puff = document.createElement('div');
    puff.className = 'smoke-puff';
    puff.style.left = `${x - size / 2}px`;
    puff.style.top = `${y - size / 2}px`;
    puff.style.width = `${size}px`;
    puff.style.height = `${size}px`;
    puff.addEventListener('animationend', () => puff.remove());
    document.body.appendChild(puff);
    setTimeout(() => puff.remove(), 1100);
}

function spawnMuzzleBlast(x, y) {
    const flash = document.createElement('div');
    flash.className = 'muzzle-flash';
    flash.style.left = `${x - 26}px`;
    flash.style.top = `${y - 26}px`;
    flash.addEventListener('animationend', () => flash.remove());
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 400);

    for (let i = 0; i < 4; i++) {
        spawnPuff(
            x + (Math.random() * 30 - 15),
            y + (Math.random() * 30 - 15),
            24 + Math.random() * 18
        );
    }
}

function splashDestroy(x, y, splash, exclude, burning, fxKind) {
    if (!splash) return 0;

    const victims = [...document.querySelectorAll('[data-destroyable], .post-card')]
        .filter(el =>
            el !== exclude &&
            el.isConnected &&
            !el.classList.contains('destroying') &&
            !el.dataset.pendingDestruction
        )
        .map(el => {
            const rect = el.getBoundingClientRect();
            const dx = Math.max(rect.left - x, 0, x - rect.right);
            const dy = Math.max(rect.top - y, 0, y - rect.bottom);
            return { el, rect, dist: Math.hypot(dx, dy) };
        })
        .filter(v => v.rect.width > 0 && v.rect.height > 0 && v.dist <= splash.radius)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, splash.max);

    victims.forEach(({ el, rect }, i) => {
        setTimeout(() => {
            if (
                !el.isConnected ||
                el.classList.contains('destroying') ||
                el.dataset.pendingDestruction
            ) {
                return;
            }

            if (fxKind) {
                spawnImpactFx(
                    rect.left + rect.width / 2,
                    rect.top + rect.height / 2,
                    fxKind
                );
            }

            destroyElement(el, { burning });
            syncWeapon();
        }, 90 + i * 110);
    });

    return victims.length;
}

function scorchNearby(x, y, radius, exclude) {
    document.querySelectorAll('.card, [data-destroyable]').forEach(el => {
        if (el === exclude || el.classList.contains('destroying')) return;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);

        if (Math.hypot(dx, dy) <= radius) el.classList.add('scorched');
    });
}

function handleImpact(target, weapon, x, y) {
    if (!target.isConnected || target.classList.contains('destroying')) return;

    if (target.classList.contains('boss')) {
        BossFight.hit(x, y);
        return;
    }

    const cfg = WEAPONS[weapon];
    const isPost = target.classList.contains('post-card');

    if (weapon === 'mallet') {
        spawnImpactFx(x, y, 'smash');
        quake('soft');
    }

    if (weapon === 'bazooka') {
        spawnImpactFx(x, y, 'boom');
        screenFlash(x, y);
        quake('hard');
        playBoomSound();
        scorchNearby(x, y, cfg.splash.radius * 1.9, target);
    }

    const splash = splashDestroy(x, y, cfg.splash, target, cfg.burning, cfg.splashFx);
    runStats.bestMulti = Math.max(runStats.bestMulti, 1 + splash);

    destroyElement(target, { burning: cfg.burning });

    successfulDestructions++;

    if (successfulDestructions % 5 === 0) {
        reactCat('celebrate');
    } else {
        reactCat('impact');
    }

    CatBrain.onImpact({
        isPost,
        count: successfulDestructions,
        splash,
        weapon
    });

    syncWeapon();
}

function aimBazooka(bazooka, radians) {
    const degrees = radians * 180 / Math.PI;
    const diff = ((degrees - bazookaAim + 540) % 360) - 180;
    bazookaAim += diff;

    bazooka.style.setProperty('--aim', `${bazookaAim}deg`);
    bazooka.style.setProperty('--flip', Math.cos(radians) < 0 ? '-1' : '1');
}

function bazookaGeometry(mascot, target) {
    const mascotRect = mascot.getBoundingClientRect();
    const pivotX = mascotRect.left + BAZ.left + BAZ.pivotX;
    const pivotY = mascotRect.top + BAZ.top + BAZ.pivotY;

    const targetRect = target.getBoundingClientRect();
    const tx = targetRect.left + targetRect.width / 2;
    const ty = targetRect.top + targetRect.height / 2;

    const angle = Math.atan2(ty - pivotY, tx - pivotX);

    return {
        angle,
        tx,
        ty,
        muzzleX: pivotX + Math.cos(angle) * BAZ.barrel,
        muzzleY: pivotY + Math.sin(angle) * BAZ.barrel
    };
}

function createRocket(x, y, angle) {
    const rocket = document.createElement('div');
    rocket.className = 'rocket';
    rocket.innerHTML = `
        <div class="rocket-flame"></div>
        <div class="rocket-body"></div>
        <div class="rocket-tip"></div>
    `;

    Object.assign(rocket.style, {
        left: `${x - 29}px`,
        top: `${y - 10}px`,
        rotate: `${angle * 180 / Math.PI}deg`
    });

    return rocket;
}

async function fireRocketAt(target, mascot, bazooka) {
    const g = bazookaGeometry(mascot, target);

    aimBazooka(bazooka, g.angle);
    playLaunchSound();

    const inner = bazooka.querySelector('.baz-inner');
    if (inner) {
        inner.classList.remove('recoil');
        void inner.offsetWidth;
        inner.classList.add('recoil');
        setTimeout(() => inner.classList.remove('recoil'), 320);
    }

    CatBrain.onFire({ dir: Math.cos(g.angle) });

    spawnMuzzleBlast(g.muzzleX, g.muzzleY);

    const rocket = createRocket(g.muzzleX, g.muzzleY, g.angle);
    document.body.appendChild(rocket);

    const dx = g.tx - g.muzzleX;
    const dy = g.ty - g.muzzleY;
    const duration = clamp(Math.hypot(dx, dy) * 0.75, 320, 640);

    const trail = setInterval(() => {
        const r = rocket.getBoundingClientRect();
        spawnPuff(
            r.left + r.width / 2,
            r.top + r.height / 2,
            14 + Math.random() * 8
        );
    }, 45);

    try {
        const flight = rocket.animate(
            [
                { translate: '0px 0px' },
                { translate: `${dx}px ${dy}px` }
            ],
            {
                duration,
                easing: 'cubic-bezier(.4, 0, .9, .6)',
                fill: 'forwards'
            }
        );

        await flight.finished;
    } finally {
        clearInterval(trail);
        rocket.remove();
    }

    handleImpact(target, 'bazooka', g.tx, g.ty);
}

function flyWreckingBall(ball, target, sx, sy, duration) {
    return new Promise(resolve => {
        const t0 = performance.now();
        const arcHeight = 55 + Math.random() * 45;
        const spinDir = Math.random() < 0.5 ? 1 : -1;
        let last = { x: sx, y: sy };

        (function step(now) {
            if (!target.isConnected) {
                resolve(last);
                return;
            }
            const t = clamp((now - t0) / duration, 0, 1);
            const ease = t * (0.4 + 0.6 * t);

            const r = BossFight.getActiveTargetRect?.() || target.getBoundingClientRect();
            const tx = r.left + r.width / 2;
            const ty = r.top + r.height / 2;

            const arc = Math.sin(t * Math.PI) * arcHeight * (1 - t * 0.3);
            const dx = (tx - sx) * ease;
            const dy = (ty - sy) * ease - arc;
            const rot = spinDir * 720 * t;

            ball.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${1 + Math.sin(t * Math.PI) * 0.16})`;
            last = { x: sx + dx, y: sy + dy };

            if (t < 1) {
                requestAnimationFrame(step);
            } else {
                resolve({ x: tx, y: ty });
            }
        })(t0);
    });
}

async function throwWreckingBallAt(target, mascot, wreckingProp) {
    const startRect = (wreckingProp || mascot).getBoundingClientRect();
    const sx = startRect.left + startRect.width / 2;
    const sy = startRect.top + startRect.height * 0.35;

    const ball = document.createElement('div');
    ball.className = 'flying-wrecking-ball';
    ball.innerHTML = `
        <div class="wb-chain"></div>
        <div class="wb-shackle"></div>
        <div class="wb-sphere">
            <span class="wb-stripe"></span>
            <span class="wb-rivets"></span>
        </div>
    `;
    Object.assign(ball.style, {
        left: `${sx - 34}px`,
        top: `${sy - 34}px`
    });
    document.body.appendChild(ball);

    CatBrain.onFire?.({ dir: 1 });
    playLaunchSound();

    const targetRect = BossFight.getActiveTargetRect?.() || target.getBoundingClientRect();
    const tx = targetRect.left + targetRect.width / 2;
    const ty = targetRect.top + targetRect.height / 2;
    const duration = clamp(Math.hypot(tx - sx, ty - sy) * 0.65, 320, 560);

    const trail = setInterval(() => {
        const b = ball.getBoundingClientRect();
        spawnPuff(b.left + b.width / 2, b.top + b.height / 2, 12 + Math.random() * 6);
    }, 55);

    let hit = { x: tx, y: ty };
    try {
        hit = await flyWreckingBall(ball, target, sx, sy, duration);
    } finally {
        clearInterval(trail);
        ball.remove();
    }

    shatterWreckingBall(hit.x, hit.y, 34);
    handleImpact(target, 'wrecking', hit.x, hit.y);
}

async function throwHammerAt(target) {
    const isBoss = target.classList.contains('boss');

    if (
        !target.isConnected ||
        target.classList.contains('destroying') ||
        (!isBoss && target.dataset.pendingDestruction)
    ) {
        return;
    }

    if (!runStats.startedAt) runStats.startedAt = performance.now();

    const mascot = document.querySelector('#mascot');
    const hammer = mascot?.querySelector('.cat-hammer');
    const bazooka = mascot?.querySelector('.cat-bazooka');
    const wrecking = mascot?.querySelector('.cat-wrecking');

    if (!mascot || !hammer) return;

    syncWeapon();

    const weapon = isBoss
        ? 'wrecking'
        : (currentWeapon === 'bazooka' && !bazooka) ? 'mallet' : currentWeapon;
    const cfg = WEAPONS[weapon];

    if (!isBoss) target.dataset.pendingDestruction = 'true';
    activeHammerThrows++;

    CatBrain.onThrowStart(target);

    let projectile = null;

    if (weapon === 'bazooka') {
        aimBazooka(bazooka, bazookaGeometry(mascot, target).angle);
    }

    mascot.classList.add('is-armed');

    try {
        await wait(isBoss ? 110 : 350);

        if (!target.isConnected) return;

        if (weapon === 'wrecking') {
            await throwWreckingBallAt(target, mascot, wrecking);
            return;
        }

        if (weapon === 'bazooka') {
            await fireRocketAt(target, mascot, bazooka);
            return;
        }

        const hammerRect = hammer.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        const hammerWidth = hammer.offsetWidth;
        const hammerHeight = hammer.offsetHeight;

        const startX = hammerRect.left + hammerRect.width / 2;
        const startY = hammerRect.top + hammerRect.height / 2;

        const targetX = targetRect.left + targetRect.width / 2;
        const targetY = targetRect.top + targetRect.height / 2;

        const deltaX = targetX - startX;
        const deltaY = targetY - startY;

        projectile = hammer.cloneNode(true);
        projectile.classList.add('flying-hammer');
        if (weapon === 'mallet') projectile.classList.add('is-mallet');

        Object.assign(projectile.style, {
            position: 'fixed',
            left: `${startX - hammerWidth / 2}px`,
            top: `${startY - hammerHeight / 2}px`,
            right: 'auto',
            bottom: 'auto',
            width: `${hammerWidth}px`,
            height: `${hammerHeight}px`,
            opacity: '1',
            visibility: 'visible',
            animation: 'none',
            transform: 'rotate(28deg) scale(1)',
            transformOrigin: '50% 50%'
        });

        document.body.appendChild(projectile);

        mascot.classList.add('hammer-thrown');

        const flight = projectile.animate(
            [
                {
                    transform: 'translate(0, 0) rotate(28deg) scale(1)'
                },
                {
                    transform: `translate(${deltaX}px, ${deltaY}px) rotate(1108deg) scale(0.85)`
                }
            ],
            {
                duration: cfg.flight,
                easing: 'cubic-bezier(.25, .8, .35, 1)',
                fill: 'forwards'
            }
        );

        await flight.finished;

        const impactRect = target.getBoundingClientRect();
        handleImpact(
            target,
            weapon,
            impactRect.left + impactRect.width / 2,
            impactRect.top + impactRect.height / 2
        );

        const returning = projectile.animate(
            [
                {
                    transform: `translate(${deltaX}px, ${deltaY}px) rotate(1108deg) scale(0.85)`
                },
                {
                    transform: 'translate(0, 0) rotate(748deg) scale(1)'
                }
            ],
            {
                duration: cfg.back,
                easing: 'cubic-bezier(.5, 0, .75, .3)',
                fill: 'forwards'
            }
        );

        await returning.finished;

    } finally {
        if (projectile) projectile.remove();

        activeHammerThrows--;

        CatBrain.onThrowEnd();

        if (activeHammerThrows === 0) {
            mascot.classList.remove('hammer-thrown');
            mascot.classList.remove('is-armed');
        }

        delete target.dataset.pendingDestruction;
    }
}

// UNIVERSAL CLICK DETECTION (broad container matching)
// =========================

document.addEventListener('click', (event) => {
    if (event.target.closest('.mascot-stage')) return;

    const bossEl = event.target.closest('.boss');
    if (bossEl) {
        event.preventDefault();
        throwHammerAt(bossEl);
        return;
    }

    const post = event.target.closest('.post-card');
    if (post) {
        event.preventDefault();
        throwHammerAt(post);
        return;
    }

    const target = event.target.closest('[data-destroyable]');
    if (target) {
        event.preventDefault();
        throwHammerAt(target);
    }
});

updateLevelIndicator();
updateNotifCounts();

document.querySelector('#mascot').dataset.weapon = 'hammer';
CatBrain.init({ getLevel });

BossFight.init({
    syncWeapon, quake, screenFlash, spawnImpactFx, spawnPuff, playBoomSound,
    playBreakSound, playClangSound, reactCat, destroyElement,
    getStats: () => ({
        destructions: destructionCount,
        startedAt: runStats.startedAt,
        bestMulti: runStats.bestMulti
    })
});

window.setDestructions = (n) => {
  destructionCount = n;
  updateLevelIndicator();
  syncWeapon();
};
window.bossNow = () => BossFight.start();