"use strict";

/* ---- Custom Cursor ---- */
(function initCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  let mx = -100,
    my = -100,
    rx = -100,
    ry = -100;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top = my + "px";
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document
    .querySelectorAll(
      "a, button, .skill-card, .proj-card, .tl-card, .social-btn, .tag, .about-badge",
    )
    .forEach((el) => {
      el.addEventListener("mouseenter", () =>
        document.body.classList.add("cursor-hover"),
      );
      el.addEventListener("mouseleave", () =>
        document.body.classList.remove("cursor-hover"),
      );
    });

  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });
  document.addEventListener("mouseenter", () => {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
  });
})();

/* ---- Navbar ---- */
(function initNavbar() {
  const navbar = document.getElementById("navbar");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach((link) =>
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current,
      ),
    );
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ---- Hamburger ---- */
(function initHamburger() {
  const btn = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");
  if (!btn || !links) return;

  btn.addEventListener("click", () => {
    const open = btn.classList.toggle("open");
    links.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      btn.classList.remove("open");
      links.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
})();

/* ---- Scroll Reveal (bulletproof) ---- */
(function initReveal() {
  const els = Array.from(
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right"),
  );

  function revealEl(el) {
    el.classList.add("in");
  }

  function checkAll() {
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (!el.classList.contains("in")) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh - 50) revealEl(el);
      }
    });
  }

  // Run immediately, after fonts load, and on every scroll
  checkAll();
  window.addEventListener("load", checkAll);
  window.addEventListener("scroll", checkAll, { passive: true });
  window.addEventListener("resize", checkAll, { passive: true });

  // Also use IntersectionObserver as backup
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) revealEl(e.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
    );
    els.forEach((el) => io.observe(el));
  }

  // Force reveal everything after 2s as absolute fallback
  setTimeout(() => els.forEach((el) => revealEl(el)), 2000);
})();

/* ---- Typed Text ---- */
(function initTyped() {
  const el = document.getElementById("typedText");
  if (!el) return;

  const phrases = [
    "IoT Platforms",
    "Cloud-Native APIs",
    "Real-Time Systems",
    "Scalable Backends",
    "Smart Data Pipelines",
  ];
  let pi = 0,
    ci = 0,
    deleting = false;

  function tick() {
    const phrase = phrases[pi];
    if (deleting) {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 400);
      } else setTimeout(tick, 40);
    } else {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(tick, 2000);
      } else setTimeout(tick, 80);
    }
  }
  setTimeout(tick, 800);
})();

/* ---- Counters ---- */
(function initCounters() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();

        function frame(now) {
          const p = Math.min((now - start) / 1800, 1);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(e * target) + suffix;
          if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
        io.unobserve(el);
      });
    },
    { threshold: 0.5 },
  );

  document
    .querySelectorAll(".stat-val[data-count]")
    .forEach((el) => io.observe(el));
})();

/* ---- Particles ---- */
(function initParticles() {
  const container = document.getElementById("heroParticles");
  if (!container) return;
  const colors = ["#63b3ed", "#818cf8", "#22d3ee", "#34d399"];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = `
      left:${Math.random() * 100}%;
      width:${Math.random() * 3 + 2}px;
      height:${Math.random() * 3 + 2}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      --dur:${Math.random() * 14 + 10}s;
      --delay:${Math.random() * 12}s;
      --dx:${(Math.random() - 0.5) * 120}px;
    `;
    container.appendChild(p);
  }
})();

/* ---- Contact Form ---- */
(function initForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector(".form-submit-btn");
    btn.innerHTML = "Sending…";
    btn.disabled = true;

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        if (res.ok) {
          form.reset();
          if (success) {
            success.classList.add("show");
            setTimeout(() => success.classList.remove("show"), 5000);
          }
        } else {
          alert(
            "Something went wrong. Please email me at sanskarjain.dev@gmail.com",
          );
        }
      })
      .catch(() =>
        alert("Network error. Please email me at sanskarjain.dev@gmail.com"),
      )
      .finally(() => {
        btn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
        btn.disabled = false;
      });
  });
})();

/* ---- Smooth Scroll ---- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 72,
        behavior: "smooth",
      });
    });
  });
})();
