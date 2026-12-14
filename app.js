/* =========================================================
   KOMAL & CHAITANYA — INTERACTIVE WEDDING INVITATION
   GSAP + ScrollTrigger Choreography, Particles, Countdown,
   ICS Calendar, WhatsApp RSVP & Ambient Flute Synthesizer
========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initGoldenDust();
  initGSAPChoreography();
  initCountdown();
  initDotNavigation();
  initCalendarDownload();
  initRSVPForm();
  initAmbientAudio();
});

/* ---------------------------------------------------------
   1. FLOATING GOLDEN DUST PARTICLES (HERO CANVAS)
--------------------------------------------------------- */
function initGoldenDust() {
  const canvas = document.getElementById('dust-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particleCount = Math.min(65, Math.floor((width * height) / 18000));
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.8 + 0.5,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -(Math.random() * 0.35 + 0.12),
    alpha: Math.random() * 0.65 + 0.2
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(243, 229, 171, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* ---------------------------------------------------------
   2. GSAP + SCROLLTRIGGER CHOREOGRAPHY
--------------------------------------------------------- */
function initGSAPChoreography() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Stage 1: Entrance Animation
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .from('#hero-mandala', { scale: 0.85, opacity: 0, duration: 1.4 })
    .from('#hero-sanskrit', { y: 18, opacity: 0, duration: 0.75 }, '-=0.45')
    .from('#hero-names', { y: 24, opacity: 0, duration: 0.85 }, '-=0.5')
    .from('#hero-tagline', { y: 18, opacity: 0, duration: 0.75 }, '-=0.5')
    .from('#scroll-cue', { opacity: 0, duration: 0.75 }, '-=0.35');

  // Stage 1: Scroll-Scrubbed Pin & Parallax Scale-Up / Fade-Out
  gsap.fromTo(
    '#hero-mandala',
    { scale: 1, opacity: 1 },
    {
      scale: 1.25,
      opacity: 0.08,
      ease: 'none',
      immediateRender: false,
      scrollTrigger: {
        trigger: '#stage-1',
        start: 'top top',
        end: '+=75%',
        scrub: true,
        pin: true
      }
    }
  );

  // Stage 2: Bride & Groom Cards Slide-In
  gsap.from('.union-card--left', {
    x: -60,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#stage-2',
      start: 'top 72%',
      once: true
    }
  });

  gsap.from('.union-card--right', {
    x: 60,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#stage-2',
      start: 'top 72%',
      once: true
    }
  });

  // Stage 3: Vertical Golden Progress Line Fill
  gsap.to('#timeline-progress', {
    height: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: '#muhurat-timeline',
      start: 'top 75%',
      end: 'bottom 65%',
      scrub: true
    }
  });

  gsap.utils.toArray('.timeline-item').forEach((item) => {
    gsap.from(item, {
      y: 35,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 82%',
        once: true
      }
    });
  });

  // Stage 4: Venue Card Reveal
  gsap.from('.venue-card', {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#stage-4',
      start: 'top 75%',
      once: true
    }
  });

  // Stage 5: RSVP Form Reveal
  gsap.from('.rsvp-form', {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#stage-5',
      start: 'top 75%',
      once: true
    }
  });
}

/* ---------------------------------------------------------
   3. LIVE COUNTDOWN TIMER (Feb 12, 2027 1:00 PM IST)
--------------------------------------------------------- */
function initCountdown() {
  const targetDate = new Date('2027-02-12T13:00:00+05:30').getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  function update() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(3, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ---------------------------------------------------------
   4. PERSISTENT DOT NAVIGATION
--------------------------------------------------------- */
function initDotNavigation() {
  const navItems = document.querySelectorAll('.dot-nav__item');
  const sections = document.querySelectorAll('section.stage');

  navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navItems.forEach((item) => {
            item.classList.toggle('is-active', item.dataset.target === id);
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ---------------------------------------------------------
   5. SAVE TO CALENDAR (.ICS)
--------------------------------------------------------- */
function initCalendarDownload() {
  const btn = document.getElementById('save-calendar-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    // Feb 12, 2027 1:00 PM IST = 07:30 UTC
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Komal and Chaitanya Wedding//EN',
      'BEGIN:VEVENT',
      'UID:komal-chaitanya-20270212@wedding',
      'DTSTAMP:20261214T110000Z',
      'DTSTART:20270212T073000Z',
      'DTEND:20270212T123000Z',
      'SUMMARY:Komal & Chaitanya Wedding — Shubh Vivah',
      'DESCRIPTION:With the heavenly blessings of Lord Shiva & Goddess Parvati, join us for the wedding union of Komal Mehta & Chaitanya Kansara.',
      'LOCATION:Kunteshwar Mahadev Temple (Kunta Mahadev Mandir), Kunta, Vapi - Daman Main Road, Near Nani Daman, Dunetha, Daman - 396210',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Komal-Chaitanya-Wedding-Feb-12-2027.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

/* ---------------------------------------------------------
   6. INTERACTIVE RSVP FORM & WHATSAPP MODAL
--------------------------------------------------------- */
function initRSVPForm() {
  const form = document.getElementById('rsvp-form');
  const modal = document.getElementById('rsvp-modal');
  const closeBtn = document.getElementById('modal-close');
  const backdrop = document.getElementById('modal-backdrop');
  const waLink = document.getElementById('whatsapp-confirm-link');
  const modalMsg = document.getElementById('modal-message');

  if (!form || !modal) return;

  const closeModal = () => {
    modal.hidden = true;
  };

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('guest-name');
    const statusInput = document.getElementById('attending-status');
    const countInput = document.getElementById('guest-count');
    const blessingInput = document.getElementById('guest-blessing');

    const name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      return;
    }

    const status = statusInput.value;
    const count = countInput.value;
    const blessing = blessingInput.value.trim();

    const messageLines = [
      `|| Om Namah Shivaya ||`,
      `Wedding RSVP for Komal & Chaitanya (Feb 12, 2027)`,
      `Name: ${name}`,
      `Status: ${status}`,
      `Guests: ${count}`
    ];
    if (blessing) {
      messageLines.push(`Blessings: ${blessing}`);
    }

    const encodedText = encodeURIComponent(messageLines.join('\n'));
    waLink.href = `https://wa.me/?text=${encodedText}`;
    modalMsg.textContent = `Thank you, ${name}! Click below to send your RSVP (${status}) via WhatsApp.`;
    modal.hidden = false;
  });
}

/* ---------------------------------------------------------
   7. AMBIENT INDIAN FLUTE / TANPURA SYNTHESIZER (WEB AUDIO)
--------------------------------------------------------- */
function initAmbientAudio() {
  const toggleBtn = document.getElementById('audio-toggle');
  if (!toggleBtn) return;

  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;
  let melodyTimer = null;

  // Gentle Raag Yaman / Pentatonic Flute Notes (Hz)
  const fluteNotes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

  function startAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    if (!audioCtx) {
      audioCtx = new AudioContext();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.08;
      masterGain.connect(audioCtx.destination);

      // Soft Tanpura Drone (Sa - Pa)
      [130.81, 196.0].forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const droneGain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        droneGain.gain.value = 0.18;
        osc.connect(droneGain);
        droneGain.connect(masterGain);
        osc.start();
      });
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const playFluteNote = () => {
      if (!isPlaying || !audioCtx) return;
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      const freq = fluteNotes[Math.floor(Math.random() * fluteNotes.length)];

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      noteGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.22, audioCtx.currentTime + 0.6);
      noteGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.6);

      osc.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start();
      osc.stop(audioCtx.currentTime + 2.7);
    };

    isPlaying = true;
    playFluteNote();
    melodyTimer = setInterval(playFluteNote, 2400);
  }

  function stopAudio() {
    isPlaying = false;
    if (melodyTimer) {
      clearInterval(melodyTimer);
      melodyTimer = null;
    }
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend();
    }
  }

  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopAudio();
      toggleBtn.classList.remove('is-playing');
      toggleBtn.setAttribute('aria-pressed', 'false');
    } else {
      startAudio();
      toggleBtn.classList.add('is-playing');
      toggleBtn.setAttribute('aria-pressed', 'true');
    }
  });
}
