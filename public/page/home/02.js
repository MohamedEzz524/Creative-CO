      /* match the description width to the heading width */
      (() => {
        const studio = document.querySelector(".studio");
        const lede = document.querySelector(".lede");
        if (!studio || !lede) return;
        function matchWidth() {
          lede.style.maxWidth =
            Math.round(studio.getBoundingClientRect().width) + "px";
        }
        matchWidth();
        if (document.fonts && document.fonts.ready)
          document.fonts.ready.then(matchWidth);
        window.addEventListener("load", matchWidth);
        window.addEventListener("resize", matchWidth);
      })();
