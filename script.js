(() => {
  const EVENT_ISO = "2026-12-12T19:00:00+05:30";
  const PETAL_COLORS = ["#CDB587", "#DCC79A", "#E9D9B8", "#F9F1E6"];

  const coverGate = document.getElementById("cover-gate");
  const openBtn = document.getElementById("open-invitation-btn");
  const particlesContainer = document.getElementById("cover-particles");
  const countdownEl = document.getElementById("countdown-display");
  const calendarGrid = document.getElementById("calendar-grid");
  const musicToggle = document.getElementById("music-toggle");
  const bgAudio = document.getElementById("bg-audio");

  let audioAvailable = true;

  /* -------------------- 1. COVER FALLING FLORAL PARTICLES -------------------- */
  function createCoverParticles() {
    if (!particlesContainer) return;
    const count = 22;
    for (let i = 0; i < count; i += 1) {
      const size = 12 + Math.random() * 14;
      const color = PETAL_COLORS[i % PETAL_COLORS.length];
      const left = Math.random() * 100;
      const dur = 8 + Math.random() * 7;
      const delay = -(Math.random() * dur);
      const sway = (Math.random() - 0.5) * 90;

      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("width", String(size));
      svg.setAttribute("height", String(size));
      svg.classList.add("ambient-petal");
      svg.style.left = `${left}%`;
      svg.style.setProperty("--dur", `${dur.toFixed(2)}s`);
      svg.style.setProperty("--delay", `${delay.toFixed(2)}s`);
      svg.style.setProperty("--sway", `${sway.toFixed(0)}px`);

      for (let p = 0; p < 6; p += 1) {
        const petal = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        petal.setAttribute("cx", "12");
        petal.setAttribute("cy", "6.2");
        petal.setAttribute("rx", "2.6");
        petal.setAttribute("ry", "4.8");
        petal.setAttribute("fill", color);
        petal.setAttribute("transform", `rotate(${p * 60} 12 12)`);
        svg.appendChild(petal);
      }
      const center = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      center.setAttribute("cx", "12");
      center.setAttribute("cy", "12");
      center.setAttribute("r", "2.2");
      center.setAttribute("fill", "#9E753C");
      svg.appendChild(center);

      particlesContainer.appendChild(svg);
    }
  }

  /* -------------------- 2. COVER OPEN & AUDIO CONTROLS -------------------- */
  function setPlayingState(playing) {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-label", playing ? "Pause music" : "Play background music");
  }

  function revealInvitation(autoPlayAudio = true) {
    document.body.classList.remove("is-locked");
    if (coverGate) {
      coverGate.classList.add("is-closing");
      window.setTimeout(() => {
        coverGate.style.display = "none";
      }, 750);
    }

    if (musicToggle && audioAvailable) {
      musicToggle.hidden = false;
      if (autoPlayAudio && bgAudio) {
        bgAudio.volume = 0.45;
        bgAudio
          .play()
          .then(() => setPlayingState(true))
          .catch(() => setPlayingState(false));
      }
    }
  }

  if (bgAudio) {
    bgAudio.addEventListener("error", () => {
      audioAvailable = false;
      if (musicToggle) musicToggle.hidden = true;
    });
  }

  if (musicToggle && bgAudio) {
    musicToggle.addEventListener("click", () => {
      if (bgAudio.paused) {
        bgAudio
          .play()
          .then(() => setPlayingState(true))
          .catch(() => setPlayingState(false));
      } else {
        bgAudio.pause();
        setPlayingState(false);
      }
    });
  }

  if (openBtn) {
    openBtn.addEventListener("click", () => revealInvitation(true));
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get("open") === "1") {
    revealInvitation(false);
  }

  /* -------------------- 3. LIVE COUNTDOWN -------------------- */
  function updateCountdown() {
    if (!countdownEl) return;
    const target = new Date(EVENT_ISO).getTime();
    const diff = target - Date.now();

    if (diff <= 0) {
      countdownEl.textContent = "Welcome to the Valima Reception!";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const dayLabel = days === 1 ? "day" : "days";
    const hourLabel = hours === 1 ? "hour" : "hours";
    countdownEl.textContent = `${days} ${dayLabel}  ${hours} ${hourLabel}  ${minutes} min  ${seconds} sec`;
  }

  /* -------------------- 4. DECEMBER 2026 CALENDAR -------------------- */
  function renderDecember2026Calendar() {
    if (!calendarGrid) return;
    const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    weekdays.forEach((day) => {
      const header = document.createElement("div");
      header.className = "cal-weekday";
      header.setAttribute("role", "columnheader");
      header.textContent = day;
      calendarGrid.appendChild(header);
    });

    // December 1, 2026 is a Tuesday (1 leading empty cell on a Mon-Sun grid)
    const leadingBlanks = 1;
    for (let b = 0; b < leadingBlanks; b += 1) {
      const blank = document.createElement("div");
      blank.className = "cal-day";
      blank.setAttribute("aria-hidden", "true");
      calendarGrid.appendChild(blank);
    }

    const totalDays = 31;
    for (let d = 1; d <= totalDays; d += 1) {
      const cell = document.createElement("div");
      cell.className = "cal-day";
      cell.setAttribute("role", "gridcell");

      if (d === 12) {
        cell.classList.add("cal-day--valima");
        cell.setAttribute("aria-label", "December 12, 2026 — Valima Reception");
        cell.innerHTML = `
          <svg class="cal-heart-bg" viewBox="0 0 32 32" aria-hidden="true">
            <path fill="#9E753C" d="M16 28.5C15.5 28.5 3 20.1 3 11.4C3 6.9 6.5 3.5 10.7 3.5C13.2 3.5 15.1 4.8 16 6.5C16.9 4.8 18.8 3.5 21.3 3.5C25.5 3.5 29 6.9 29 11.4C29 20.1 16.5 28.5 16 28.5Z"/>
          </svg>
          <span>12</span>
        `;
      } else {
        cell.textContent = String(d);
      }

      calendarGrid.appendChild(cell);
    }
  }

  /* -------------------- 5. SCROLL REVEAL & PARALLAX -------------------- */
  function initScrollEffects() {
    const revealItems = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    }

    const parallaxEls = document.querySelectorAll(".parallax-accent");
    if (parallaxEls.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let ticking = false;
      const updateParallax = () => {
        const scrollY = window.scrollY || 0;
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.dataset.speed || "0.06");
          const offset = Math.min(36, scrollY * speed);
          el.style.translate = `0 ${offset.toFixed(1)}px`;
        });
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
          }
        },
        { passive: true }
      );
    }
  }

  createCoverParticles();
  renderDecember2026Calendar();
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  initScrollEffects();
})();
