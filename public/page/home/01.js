      /* Safety net: if the WebGL preloader never runs (e.g. CDN blocked),
         reveal the hero content anyway so the page is never left blank. */
      window.addEventListener("load", function () {
        setTimeout(function () {
          document.body.classList.add("cc-ready");
        }, 4500);
      });
