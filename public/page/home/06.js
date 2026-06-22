      (() => {
        const menu = document.getElementById("ccMenu");
        const burger = document.getElementById("navToggle");
        const closer = document.getElementById("ccMenuClose");
        const page = document.getElementById("cc-page");
        if (!menu || !burger || !closer || !page) return;
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        const SCROLL_KEYS = [
          " ", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "Home", "End",
        ];
        let open = false;
        let lastFocus = null;

        function setOpen(next) {
          if (next === open) return;
          open = next;
          menu.classList.toggle("is-open", open);
          burger.classList.toggle("is-open", open);
          closer.classList.toggle("is-open", open);
          burger.setAttribute("aria-expanded", String(open));
          burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
          document.documentElement.classList.toggle("cc-menu-open", open);
          if (open) {
            // recede the page about the point currently at the viewport center
            page.style.transformOrigin =
              "50% " + Math.round(window.scrollY + window.innerHeight / 2) + "px";
            page.setAttribute("inert", "");
            page.setAttribute("aria-hidden", "true");
            if (window.ccLenis) window.ccLenis.stop();
            lastFocus = document.activeElement;
            closer.focus({ preventScroll: true });
          } else {
            page.removeAttribute("inert");
            page.removeAttribute("aria-hidden");
            if (window.ccLenis) window.ccLenis.start();
            const back =
              lastFocus && document.contains(lastFocus) ? lastFocus : burger;
            back.focus({ preventScroll: true });
          }
        }

        burger.addEventListener("click", () => setOpen(!open));
        closer.addEventListener("click", () => setOpen(false));
        window.addEventListener("hashchange", () => setOpen(false));

        /* scroll lock — block page scroll WITHOUT touching scrollY, so the
           scrubbed WebGL dive behind the overlay keeps its exact state */
        function blockScroll(e) {
          if (!open) return;
          if (menu.contains(e.target) && menu.scrollHeight > menu.clientHeight)
            return; // let an overflowing menu scroll itself (short screens)
          e.preventDefault();
        }
        window.addEventListener("wheel", blockScroll, { passive: false });
        window.addEventListener("touchmove", blockScroll, { passive: false });

        document.addEventListener("keydown", (e) => {
          if (!open) return;
          if (e.key === "Escape") {
            e.preventDefault();
            setOpen(false);
            return;
          }
          if (
            SCROLL_KEYS.includes(e.key) &&
            !/^(BUTTON|INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)
          ) {
            e.preventDefault();
            return;
          }
          if (e.key === "Tab") {
            // focus trap — cycle within the dialog
            const f = Array.from(
              menu.querySelectorAll("a[href], button:not([disabled])")
            );
            if (!f.length) return;
            const first = f[0];
            const last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (
              !e.shiftKey &&
              (document.activeElement === last ||
                !menu.contains(document.activeElement))
            ) {
              e.preventDefault();
              first.focus();
            }
          }
        });

        /* in-page anchors: close the takeover, then glide to the section.
           offsetTop sums (not rects) — immune to the page's 0.96 scale */
        function docTop(el) {
          let y = 0;
          for (; el; el = el.offsetParent) y += el.offsetTop;
          return y;
        }
        function targetY(href) {
          if (href === "#stage") return 0;
          const el = document.querySelector(href);
          if (!el) return null;
          // #void is a 560vh scrubbed dive — land where the statements begin
          if (href === "#void")
            return docTop(el) + 0.48 * (el.offsetHeight - window.innerHeight);
          return docTop(el);
        }
        menu.querySelectorAll(".cc-menu-link").forEach((a) => {
          a.addEventListener("click", (e) => {
            const y = targetY(a.getAttribute("href"));
            if (y === null) return;
            e.preventDefault();
            setOpen(false);
            setTimeout(() => {
              if (window.ccLenis) window.ccLenis.scrollTo(y, { duration: 1.6 });
              else
                window.scrollTo({
                  top: y,
                  behavior: reduceMotion ? "auto" : "smooth",
                });
            }, reduceMotion ? 0 : 150);
          });
        });
        /* external / mailto links: just drop the takeover */
        menu.querySelectorAll(".cc-menu-aside a").forEach((a) =>
          a.addEventListener("click", () => setOpen(false))
        );
      })();
