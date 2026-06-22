      // Animated mesh-gradient hero background — a clone of the reference's
      // canvas: soft blue nodes drift additively, brightest up top, fading to
      // near-black toward the bottom.
      (function () {
        var canvas = document.getElementById("kbBg");
        if (!canvas) return;
        var ctx = canvas.getContext("2d");
        if (!ctx) return;
        var hero = canvas.parentElement;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var W = 0,
          H = 0,
          t = 0,
          raf = 0;
        function resize() {
          var r = hero.getBoundingClientRect();
          W = canvas.width = Math.max(1, Math.round(r.width * dpr));
          H = canvas.height = Math.max(1, Math.round(r.height * dpr));
        }
        // royal-blue glow (not cyan): one main node at the top + low-alpha wave
        // nodes kept off-centre so the centre never over-brightens to cyan
        var nodes = [
          { x: 0.5, y: -0.05, rad: 0.64, col: "46,102,228", a: 0.92, ax: 0.07, ay: 0.05, p: 0.0 },
          { x: 0.26, y: 0.08, rad: 0.4, col: "34,82,200", a: 0.3, ax: 0.12, ay: 0.06, p: 1.7 },
          { x: 0.74, y: 0.04, rad: 0.4, col: "52,112,236", a: 0.32, ax: 0.1, ay: 0.07, p: 3.0 },
          { x: 0.5, y: 0.2, rad: 0.4, col: "24,58,150", a: 0.34, ax: 0.09, ay: 0.05, p: 4.4 },
        ];
        function frame() {
          t += 0.0015;
          // near-black base (reference hero is essentially black)
          ctx.globalCompositeOperation = "source-over";
          var base = ctx.createLinearGradient(0, 0, 0, H);
          base.addColorStop(0, "#081225");
          base.addColorStop(0.35, "#050a16");
          base.addColorStop(0.7, "#040508");
          base.addColorStop(1, "#040406");
          ctx.fillStyle = base;
          ctx.fillRect(0, 0, W, H);
          ctx.globalCompositeOperation = "lighter";
          for (var i = 0; i < nodes.length; i++) {
            var n = nodes[i];
            var cx = (n.x + Math.sin(t * 6.2 * n.ax + n.p) * 0.08) * W;
            var cy = (n.y + Math.cos(t * 6.2 * n.ay + n.p) * 0.06) * H;
            var rr = n.rad * W;
            var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
            g.addColorStop(0, "rgba(" + n.col + "," + n.a + ")");
            g.addColorStop(1, "rgba(" + n.col + ",0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, W, H);
          }
          // fade the glow to black below the top third
          ctx.globalCompositeOperation = "source-over";
          var fade = ctx.createLinearGradient(0, 0, 0, H);
          fade.addColorStop(0, "rgba(4,4,7,0)");
          fade.addColorStop(0.4, "rgba(4,4,7,0.32)");
          fade.addColorStop(0.72, "rgba(4,4,7,0.86)");
          fade.addColorStop(1, "rgba(4,4,7,0.99)");
          ctx.fillStyle = fade;
          ctx.fillRect(0, 0, W, H);
          raf = requestAnimationFrame(frame);
        }
        resize();
        window.addEventListener("resize", resize);
        var reduce =
          window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        frame();
        if (reduce) cancelAnimationFrame(raf);
      })();

      // Hero scroll choreography:
      //   #3 the pinned hero text scales down + fades behind the card
      //   #4 the blue showcase card scales 0.9 → 1 as it reaches centre screen
      (function () {
        if (!window.gsap || !window.ScrollTrigger) return;
        var gsap = window.gsap;
        gsap.registerPlugin(window.ScrollTrigger);
        var hero = document.querySelector(".kb-hero");
        if (!hero) return;
        var text = hero.querySelector(".kb-herotext");
        var card = hero.querySelector(".kb-herocard");
        if (text) {
          gsap.to(text, {
            scale: 0.84,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "+=560",
              scrub: true,
            },
          });
        }
        if (card) {
          gsap.fromTo(
            card,
            { scale: 0.9 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                end: "center 46%",
                scrub: true,
              },
            },
          );
        }
      })();

      // Case images: 2-state IntersectionObserver — a card gets ".leaving"
      // (scaled down + faded, via a CSS transition) once its top approaches the
      // top of the viewport, and reverts when it's back in the comfortable view.
      (function () {
        var cards = document.querySelectorAll(".case .show");
        if (!cards.length || !("IntersectionObserver" in window)) return;
        // root is just the top 18% band of the viewport: a card "intersects" it
        // only once its top crosses into that band, so the toggle fires exactly
        // at the line (both scroll directions) instead of lagging on ratio.
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (e) {
              e.target.classList.toggle("leaving", e.isIntersecting);
            });
          },
          { rootMargin: "0px 0px -82% 0px", threshold: 0 }
        );
        cards.forEach(function (c) {
          io.observe(c);
        });
      })();

      // Mobile: stack each tab card directly above its own images (and undo on
      // desktop, where the rail is sticky and the images scroll on the right).
      (function () {
        var rail = document.querySelector(".case-rail");
        var main = document.querySelector(".case-main");
        if (!rail || !main) return;
        var blocks = Array.prototype.slice.call(main.querySelectorAll(".block"));
        var mq = window.matchMedia("(max-width: 900px)");
        function toMobile() {
          rail.querySelectorAll(".tab").forEach(function (tab) {
            var block = document.getElementById(tab.getAttribute("data-tab"));
            if (block) tab.insertAdjacentElement("afterend", block);
          });
        }
        function toDesktop() {
          blocks.forEach(function (b) {
            main.appendChild(b);
          });
        }
        function apply() {
          mq.matches ? toMobile() : toDesktop();
        }
        apply();
        if (mq.addEventListener) mq.addEventListener("change", apply);
        else if (mq.addListener) mq.addListener(apply);
      })();

      // Scroll-driven active tab in the sticky case-study rail.
      (function () {
        var tabs = {};
        document.querySelectorAll(".tab").forEach(function (t) {
          tabs[t.getAttribute("data-tab")] = t;
        });
        var blocks = document.querySelectorAll(".block");
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) {
                var id = e.target.id;
                Object.values(tabs).forEach(function (t) {
                  t.classList.remove("active");
                });
                if (tabs[id]) tabs[id].classList.add("active");
              }
            });
          },
          { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
        );
        blocks.forEach(function (b) {
          io.observe(b);
        });
      })();
