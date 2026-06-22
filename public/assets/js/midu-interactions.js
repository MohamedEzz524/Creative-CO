/* ============================================================
 *  Creative & Co — shared interaction layer
 *  - hover menu (expand panel from the center pill)
 *  - hero entrance (load) + icon marquee (stepped carousel)
 *  - draggable node graph w/ reactive bezier wires + light flow
 *  - scroll reveals / parallax (GSAP + Lenis)
 *  Degrades: no-JS shows everything; reduced-motion = static.
 * ========================================================== */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";

  function revealAll() {
    root.classList.add("reveal-done");
  }

  /* ---------------------------------------------------------
   *  Hover / click menu panel
   * ------------------------------------------------------- */
  function initMenu() {
    var menu = document.querySelector(".nav-menu");
    if (!menu) return;
    var head = menu.querySelector(".nm-head");
    var hoverTimer = null;
    var isTouch = window.matchMedia("(hover: none)").matches;

    function open() {
      clearTimeout(hoverTimer);
      menu.classList.add("open");
      root.classList.add("menu-open");
      if (head) head.setAttribute("aria-expanded", "true");
    }
    function close() {
      menu.classList.remove("open");
      root.classList.remove("menu-open");
      if (head) head.setAttribute("aria-expanded", "false");
    }
    function toggle() {
      menu.classList.contains("open") ? close() : open();
    }

    if (!isTouch) {
      menu.addEventListener("mouseenter", open);
      menu.addEventListener("mouseleave", function () {
        hoverTimer = setTimeout(close, 180);
      });
    }
    if (head)
      head.addEventListener("click", function (e) {
        e.preventDefault();
        toggle();
      });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    var scrim = document.querySelector(".menu-scrim");
    if (scrim) scrim.addEventListener("click", close);
    menu.querySelectorAll(".nm-body a").forEach(function (a) {
      a.addEventListener("click", function () {
        setTimeout(close, 60);
      });
    });
  }

  /* ---------------------------------------------------------
   *  Icon marquee — stepped carousel (slide left, wrap, label)
   * ------------------------------------------------------- */
  function initMarquee() {
    var box = document.querySelector("[data-marquee]");
    if (!box) return;
    var track = box.querySelector(".pm-track");
    var labelEl = box.querySelector(".pm-label");
    var label = box.querySelector(".pm-label b");
    if (!track) return;
    var items = Array.prototype.slice.call(track.children);
    if (items.length < 2) return;

    var cs = getComputedStyle(track);
    var PAD = parseFloat(cs.paddingLeft) || 0;
    var GAP = parseFloat(cs.gap) || 14;
    var IW = items[0].getBoundingClientRect().width || 104;
    var PITCH = IW + GAP;
    var VISIBLE = 3; // icons shown at full opacity; the next one waits at op 0
    var SPOT = 0; // spotlight slot — the active icon is always the leftmost

    // rest state: first VISIBLE icons solid, the rest (incl. the one waiting at
    // the right edge) transparent
    function rest() {
      var kids = track.children;
      for (var i = 0; i < kids.length; i++)
        kids[i].style.opacity = i < VISIBLE ? "1" : "0";
    }
    function spotlight() {
      var kids = track.children;
      for (var i = 0; i < kids.length; i++)
        kids[i].classList.toggle("is-active", i === SPOT);
      if (label && kids[SPOT])
        label.textContent = kids[SPOT].getAttribute("data-name") || "";
    }
    if (labelEl) labelEl.style.left = Math.round(PAD + SPOT * PITCH) + "px";

    rest();
    spotlight();

    // reduced-motion / no-GSAP: leave it static
    if (reduce || !window.gsap) return;

    var gsap = window.gsap;
    gsap.set(track, { x: 0 });

    var period = 1900,
      dur = 0.62,
      busy = false,
      paused = false;

    // one period: slide the track left by a pitch, the leftmost icon fades out
    // while the next icon fades in at the right, then recycle and reset.
    function step() {
      if (busy || paused) return;
      busy = true;
      var kids = track.children;
      var first = kids[0]; // current spotlight — fades out and exits left
      var entering = kids[VISIBLE]; // waiting at the right — fades in
      // the next icon slides into the left slot and becomes the spotlight now,
      // so the highlighted icon is always the solid one at the left
      var nextActive = kids[1] || first;
      for (var a = 0; a < kids.length; a++)
        kids[a].classList.toggle("is-active", kids[a] === nextActive);
      if (label && nextActive)
        label.textContent = nextActive.getAttribute("data-name") || "";
      var tl = gsap.timeline({
        onComplete: function () {
          track.appendChild(first); // recycle to the end for an endless loop
          gsap.set(track, { x: 0 });
          rest();
          spotlight();
          busy = false;
        },
      });
      tl.to(track, { x: -PITCH, duration: dur, ease: "power2.inOut" }, 0);
      tl.to(first, { opacity: 0, duration: dur * 0.8, ease: "power1.out" }, 0);
      if (entering)
        tl.to(entering, { opacity: 1, duration: dur * 0.9, ease: "power1.in" }, dur * 0.12);
    }

    var iv = setInterval(step, period);
    box.addEventListener("mouseenter", function () {
      paused = true;
    });
    box.addEventListener("mouseleave", function () {
      paused = false;
    });
  }

  /* ---------------------------------------------------------
   *  Draggable node graph + reactive wires + light flow
   * ------------------------------------------------------- */
  function initGraph() {
    var map = document.querySelector("[data-graph]");
    if (!map) return;
    var svg = map.querySelector("svg.wires");
    if (!svg) return;
    var nodes = {};
    map.querySelectorAll(".gnode").forEach(function (n) {
      nodes[n.getAttribute("data-node")] = n;
    });
    var conns = [];
    var isMobile = window.matchMedia("(max-width: 900px)").matches;
    var connAttr =
      (isMobile && map.getAttribute("data-conns-mobile")) ||
      map.getAttribute("data-conns") ||
      "[]";
    try {
      conns = JSON.parse(connAttr);
    } catch (e) {}

    // defs: soft blur for the glow + per-wire gradients (fade along the line)
    var defs = document.createElementNS(NS, "defs");
    var filt = document.createElementNS(NS, "filter");
    filt.setAttribute("id", "wireGlowBlur");
    filt.setAttribute("x", "-60%");
    filt.setAttribute("y", "-60%");
    filt.setAttribute("width", "220%");
    filt.setAttribute("height", "220%");
    var fb = document.createElementNS(NS, "feGaussianBlur");
    fb.setAttribute("stdDeviation", "3.5");
    filt.appendChild(fb);
    defs.appendChild(filt);
    svg.appendChild(defs);

    function mkGrad(id, c0, c1) {
      var g = document.createElementNS(NS, "linearGradient");
      g.setAttribute("id", id);
      g.setAttribute("gradientUnits", "userSpaceOnUse");
      var s0 = document.createElementNS(NS, "stop");
      s0.setAttribute("offset", "0");
      s0.setAttribute("stop-color", c0);
      var s1 = document.createElementNS(NS, "stop");
      s1.setAttribute("offset", "1");
      s1.setAttribute("stop-color", c1);
      g.appendChild(s0);
      g.appendChild(s1);
      defs.appendChild(g);
      return g;
    }

    // connector = gradient base line + traveling glow segment + sharp segment,
    // with a small joint dot where each end meets a node (matches reference).
    var wires = conns.map(function (c, i) {
      var lg = mkGrad("wlg" + i, "rgba(255,255,255,0.07)", "rgba(255,255,255,0.4)");
      var sg = mkGrad("wsg" + i, "rgba(255,255,255,0)", "rgba(255,255,255,0.55)");
      var base = document.createElementNS(NS, "path");
      base.setAttribute("class", "wire-base");
      base.setAttribute("stroke", "url(#wlg" + i + ")");
      var glow = document.createElementNS(NS, "path");
      glow.setAttribute("class", "wire-glow");
      glow.setAttribute("stroke", "url(#wsg" + i + ")");
      glow.setAttribute("filter", "url(#wireGlowBlur)");
      var flow = document.createElementNS(NS, "path");
      flow.setAttribute("class", "wire-flow");
      flow.setAttribute("stroke", "url(#wsg" + i + ")");
      var delay = (i * 0.5).toFixed(2) + "s";
      glow.style.animationDelay = delay;
      flow.style.animationDelay = delay;
      var j1 = document.createElementNS(NS, "circle");
      j1.setAttribute("class", "wire-joint");
      j1.setAttribute("r", "2.4");
      var j2 = document.createElementNS(NS, "circle");
      j2.setAttribute("class", "wire-joint");
      j2.setAttribute("r", "2.4");
      svg.appendChild(base);
      svg.appendChild(glow);
      svg.appendChild(flow);
      svg.appendChild(j1);
      svg.appendChild(j2);
      return { a: c[0], b: c[1], lg: lg, sg: sg, base: base, glow: glow, flow: flow, j1: j1, j2: j2 };
    });

    // connect to the IMAGE/card element (not the gnode box, which includes the
    // badge sticking out + the caption below) so lines meet the image cleanly.
    function visual(n) {
      return n.querySelector(".gnode-img, .gnode-studio, .gnode-research") || n;
    }
    function rectIn(n) {
      var r = visual(n).getBoundingClientRect(), m = map.getBoundingClientRect();
      return { x: r.left - m.left, y: r.top - m.top, w: r.width, h: r.height };
    }
    function center(n) {
      var r = rectIn(n);
      return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    }
    // point on the image edge toward 'other' (where the wire joins the node)
    function edge(n, other) {
      var r = rectIn(n);
      var c = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
      var dx = other.x - c.x, dy = other.y - c.y;
      if (!dx && !dy) return c;
      var t = Math.min(dx ? r.w / 2 / Math.abs(dx) : Infinity, dy ? r.h / 2 / Math.abs(dy) : Infinity);
      return { x: c.x + dx * t, y: c.y + dy * t };
    }
    function dOf(a, b) {
      var dx = b.x - a.x;
      return (
        "M " + a.x + " " + a.y +
        " C " + (a.x + dx * 0.5) + " " + a.y +
        " " + (b.x - dx * 0.5) + " " + b.y +
        " " + b.x + " " + b.y
      );
    }
    function update() {
      var w = map.clientWidth, h = map.clientHeight;
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      wires.forEach(function (wire) {
        var na = nodes[wire.a], nb = nodes[wire.b];
        if (!na || !nb) return;
        var A = edge(na, center(nb)), B = edge(nb, center(na));
        var d = dOf(A, B);
        wire.base.setAttribute("d", d);
        wire.glow.setAttribute("d", d);
        wire.flow.setAttribute("d", d);
        wire.lg.setAttribute("x1", A.x); wire.lg.setAttribute("y1", A.y);
        wire.lg.setAttribute("x2", B.x); wire.lg.setAttribute("y2", B.y);
        wire.sg.setAttribute("x1", A.x); wire.sg.setAttribute("y1", A.y);
        wire.sg.setAttribute("x2", B.x); wire.sg.setAttribute("y2", B.y);
        wire.j1.setAttribute("cx", A.x); wire.j1.setAttribute("cy", A.y);
        wire.j2.setAttribute("cx", B.x); wire.j2.setAttribute("cy", B.y);
      });
    }
    update();
    window.addEventListener("resize", update);
    // recompute once images are in (fixes any first-paint shift)
    window.addEventListener("load", update);
    map.querySelectorAll("img").forEach(function (im) {
      if (!im.complete) im.addEventListener("load", update);
    });

    // drag
    var active = null, off = { x: 0, y: 0 };
    function freeze(n) {
      if (n.dataset.frozen) return;
      var r = n.getBoundingClientRect(), m = map.getBoundingClientRect();
      n.style.left = r.left - m.left + "px";
      n.style.top = r.top - m.top + "px";
      n.style.transform = "none";
      n.style.margin = "0";
      n.dataset.frozen = "1";
    }
    Object.keys(nodes).forEach(function (k) {
      var n = nodes[k];
      n.addEventListener("pointerdown", function (e) {
        active = n;
        freeze(n);
        n.classList.add("dragging");
        try { n.setPointerCapture(e.pointerId); } catch (er) {}
        off.x = e.clientX - n.getBoundingClientRect().left;
        off.y = e.clientY - n.getBoundingClientRect().top;
        e.preventDefault();
      });
      n.addEventListener("pointermove", function (e) {
        if (active !== n) return;
        var m = map.getBoundingClientRect();
        var x = e.clientX - m.left - off.x;
        var y = e.clientY - m.top - off.y;
        x = Math.max(-20, Math.min(map.clientWidth - n.offsetWidth + 20, x));
        y = Math.max(-20, Math.min(map.clientHeight - n.offsetHeight + 20, y));
        n.style.left = x + "px";
        n.style.top = y + "px";
        update();
      });
      function release() {
        if (active === n) {
          active = null;
          n.classList.remove("dragging");
        }
      }
      n.addEventListener("pointerup", release);
      n.addEventListener("pointercancel", release);
    });
  }

  /* ---------------------------------------------------------
   *  Scroll reveals / parallax / hero entrance (GSAP + Lenis)
   * ------------------------------------------------------- */
  function initAnim() {
    var hasGSAP = !!(window.gsap && window.ScrollTrigger);
    if (reduce || !hasGSAP) {
      revealAll();
      return;
    }
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (window.Lenis) {
      var lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.6 });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) {
        lenis.raf(t * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    root.classList.add("reveal-done");

    // hero entrance: glow already CSS; stagger the content (measured ~0.5s, small rise)
    var heroBits = gsap.utils.toArray("[data-hero] [data-hero-item]");
    if (!heroBits.length) heroBits = gsap.utils.toArray("[data-hero] > *");
    if (heroBits.length) {
      gsap.fromTo(
        heroBits,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.07, delay: 0.12 }
      );
    }

    gsap.utils.toArray("[data-reveal]").forEach(function (el) {
      var dist = parseFloat(el.getAttribute("data-reveal")) || 28;
      gsap.fromTo(
        el,
        { opacity: 0, y: dist },
        {
          opacity: 1, y: 0, duration: 0.95, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        }
      );
    });

    gsap.utils.toArray("[data-reveal-stagger]").forEach(function (group) {
      gsap.fromTo(
        group.children,
        { opacity: 0, y: 26 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 82%", once: true },
        }
      );
    });

    gsap.utils.toArray("[data-parallax]").forEach(function (el) {
      var amt = parseFloat(el.getAttribute("data-parallax")) || 60;
      gsap.fromTo(
        el, { y: -amt }, {
          y: amt, ease: "none",
          scrollTrigger: { trigger: el.closest("section, header") || el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });

    gsap.utils.toArray("[data-rise]").forEach(function (el) {
      gsap.fromTo(
        el, { opacity: 0, y: 60, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    });

    // Build hero: the bg image AND the floating phone are visible from the
    // start. On scroll a black overlay dims the background and the phone's
    // caption (text + button) fades in on top.
    var build = document.querySelector("[data-build]");
    if (build) {
      var ov = build.querySelector(".build-overlay");
      var cap = build.querySelector(".bp-overlay");
      if (cap) gsap.set(cap, { opacity: 0, y: 16 });
      var tl = gsap.timeline({
        scrollTrigger: { trigger: build, start: "top 68%", once: true },
      });
      if (ov) tl.to(ov, { opacity: 0.45, duration: 0.9, ease: "power2.out" }, 0);
      if (cap) tl.to(cap, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.25);
    }

    ScrollTrigger.refresh();
  }

  /* ---- Contact form + live clock --------------------------- */
  function initForm() {
    // segmented toggle (single-select) — also swaps the form's variant body
    document.querySelectorAll("[data-cf-toggle]").forEach(function (g) {
      var form = g.closest("form") || document;
      var apply = function (seg) {
        form.querySelectorAll("[data-variant]").forEach(function (v) {
          v.hidden = v.getAttribute("data-variant") !== seg;
        });
      };
      g.querySelectorAll(".cf-seg").forEach(function (b) {
        b.addEventListener("click", function () {
          g.querySelectorAll(".cf-seg").forEach(function (x) {
            x.classList.remove("active");
          });
          b.classList.add("active");
          if (b.hasAttribute("data-seg")) apply(b.getAttribute("data-seg"));
        });
      });
    });
    // chips: multi-select by default; single-select inside [data-single] groups
    document.querySelectorAll("[data-cf-chips]").forEach(function (group) {
      var single = group.hasAttribute("data-single");
      group.querySelectorAll(".cf-chip").forEach(function (c) {
        c.addEventListener("click", function () {
          if (single) {
            group.querySelectorAll(".cf-chip").forEach(function (x) {
              x.classList.remove("active");
            });
            c.classList.add("active");
          } else {
            c.classList.toggle("active");
          }
        });
      });
    });
    // live London clock in the footer (12-hour, e.g. "06:04 AM London, UK")
    var clock = document.querySelector("[data-clock]");
    if (clock) {
      var clockText = clock.querySelector("[data-clock-text]") || clock;
      var tick = function () {
        var t = "";
        try {
          t = new Date()
            .toLocaleTimeString("en-US", {
              timeZone: "Europe/London",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
            .toUpperCase();
        } catch (e) {}
        clockText.textContent = (t ? t + " " : "") + "London, UK";
      };
      tick();
      setInterval(tick, 15000);
    }
  }

  /* ---- Boot ------------------------------------------------ */
  function boot() {
    initMenu();
    initMarquee();
    initGraph();
    initForm();
    initAnim();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.addEventListener("load", function () {
    setTimeout(function () {
      if (!root.classList.contains("reveal-done")) revealAll();
    }, 1200);
  });
})();
