      (() => {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        /* ---------- 1. cycling slogan word (blur in / blur out) ---------- */
        const words = Array.from(
          document.querySelectorAll(".slogan-words span")
        );
        if (words.length && !reduceMotion) {
          let wi = 0;
          setInterval(() => {
            words[wi].classList.remove("on");
            wi = (wi + 1) % words.length;
            words[wi].classList.add("on");
          }, 2800);
        }

        /* ---------- 2. live office clocks ---------- */
        const branches = Array.from(document.querySelectorAll(".branch[data-tz]"));
        function setClocks() {
          const now = new Date();
          branches.forEach((b) => {
            let h = now.getHours(), m = now.getMinutes();
            try {
              const parts = new Intl.DateTimeFormat("en-US", {
                timeZone: b.dataset.tz,
                hour: "numeric",
                minute: "numeric",
                hour12: false,
              }).formatToParts(now);
              h = +parts.find((p) => p.type === "hour").value;
              m = +parts.find((p) => p.type === "minute").value;
            } catch (e) {
              /* unknown timezone -> fall back to local time */
            }
            const hourEl = b.querySelector(".hand-hour");
            const minEl = b.querySelector(".hand-minute");
            if (hourEl)
              hourEl.style.transform =
                "translateX(-50%) rotate(" + ((h % 12) * 30 + m * 0.5) + "deg)";
            if (minEl)
              minEl.style.transform =
                "translateX(-50%) rotate(" + m * 6 + "deg)";
          });
        }
        setClocks();
        setInterval(setClocks, 30000);

        /* ---------- 3. footer scroll-in reveal ---------- */
        const footer = document.querySelector(".footer");
        if (footer) {
          if (reduceMotion) {
            footer.classList.add("in-view");
          } else {
            const io = new IntersectionObserver(
              (entries) => {
                entries.forEach((e) => {
                  if (e.isIntersecting) {
                    footer.classList.add("in-view");
                    io.disconnect();
                  }
                });
              },
              { threshold: 0.18 }
            );
            io.observe(footer);
          }
        }

        /* ---------- 4. dreamy smooth scroll + velocity haze ----------
         * Lenis eases the scroll position (lerp = the "floaty" feel).
         * While the page is moving fast, content gets a soft blur that
         * relaxes back to crisp as the scroll settles -> hazy & dreamy. */
        if (reduceMotion) return;

        const lenis = window.Lenis
          ? new Lenis({
              lerp: 0.07,          // lower = floatier / dreamier
              smoothWheel: true,
              wheelMultiplier: 1,
            })
          : null;
        window.ccLenis = lenis; // menu module stops/starts + glides with it

        const hazeEls = Array.from(
          document.querySelectorAll(".stage, .footer")
        );
        const MAX_BLUR = 7;        // px at full scroll speed
        const BLUR_GAIN = 0.16;    // velocity -> blur strength
        let blurCur = 0;

        /* fallback velocity from native scroll if Lenis failed to load */
        let lastY = window.scrollY, lastT = performance.now(), nativeVel = 0;
        if (!lenis) {
          window.addEventListener(
            "scroll",
            () => {
              const t = performance.now();
              const dt = Math.max(t - lastT, 1);
              nativeVel = ((window.scrollY - lastY) / dt) * 16.7;
              lastY = window.scrollY;
              lastT = t;
            },
            { passive: true }
          );
        }

        function raf(time) {
          if (lenis) lenis.raf(time);
          const vel = lenis ? lenis.velocity : nativeVel;
          nativeVel *= 0.9; // decay the fallback estimate
          const target = Math.min(MAX_BLUR, Math.abs(vel) * BLUR_GAIN);
          blurCur += (target - blurCur) * 0.085; // slow ease = lingering haze
          const b = blurCur < 0.06 ? 0 : blurCur;
          hazeEls.forEach((el) => {
            // clear the filter entirely at rest so the hero canvas
            // compositing isn't affected while idle
            el.style.filter = b
              ? "blur(" + b.toFixed(2) + "px) saturate(" + (1 + b * 0.025).toFixed(3) + ")"
              : "";
          });
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      })();
