(function () {
  const scriptUrl = document.currentScript ? document.currentScript.getAttribute("src") || "site-local.js" : "site-local.js";
  const assetRoot = scriptUrl.replace(/site-local\.js(?:\?.*)?$/, "");
  const homeHref = assetRoot + "index.html";
  const previewMode = new URLSearchParams(window.location.search).has("preview");
  if (previewMode) {
    document.documentElement.classList.add("pascal-preview");
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("pascal-ready");
    const isHomePage = Boolean(document.querySelector("[data-pascal-card]"));

    if (!previewMode && !isHomePage && !document.querySelector(".pascal-utility-bar")) {
      const utility = document.createElement("div");
      utility.className = "pascal-utility-bar";

      const home = document.createElement("a");
      home.className = "pascal-home-button";
      home.href = homeHref;
      home.textContent = "Accueil";

      const fullscreen = document.createElement("button");
      fullscreen.className = "pascal-fullscreen-button";
      fullscreen.type = "button";
      fullscreen.textContent = "Plein ecran";
      fullscreen.setAttribute("aria-label", "Passer en plein ecran");

      utility.append(home, fullscreen);
      document.body.appendChild(utility);

      fullscreen.addEventListener("click", function () {
        const root = document.documentElement;
        if (document.fullscreenElement) {
          document.exitFullscreen();
          fullscreen.textContent = "Plein ecran";
        } else if (root.requestFullscreen) {
          root.requestFullscreen().then(function () {
            fullscreen.textContent = "Quitter";
          }).catch(function () {
            fullscreen.textContent = "Plein ecran";
          });
        }
      });

      document.addEventListener("fullscreenchange", function () {
        fullscreen.textContent = document.fullscreenElement ? "Quitter" : "Plein ecran";
      });
    }

    const filters = Array.from(document.querySelectorAll("[data-pascal-filter]"));
    const cards = Array.from(document.querySelectorAll("[data-pascal-card]"));
    filters.forEach(function (button) {
      button.addEventListener("click", function () {
        const target = button.dataset.pascalFilter;
        filters.forEach(function (item) {
          item.classList.toggle("is-active", item === button);
        });
        cards.forEach(function (card) {
          const show = target === "all" || card.dataset.category === target;
          card.hidden = !show;
        });
      });
    });

    const audioButton = document.querySelector("[data-pascal-music]");
    const tracks = Array.isArray(window.PASCAL_MUSIC) ? window.PASCAL_MUSIC : [];
    if (audioButton && tracks.length) {
      const audio = new Audio();
      audio.preload = "auto";
      audio.volume = 0.42;
      let current = Math.floor(Math.random() * tracks.length);
      let unlocked = false;

      function loadTrack() {
        audio.src = tracks[current];
      }

      function setMusicLabel(text) {
        audioButton.textContent = text;
        audioButton.setAttribute("aria-label", text);
      }

      function tryPlay(fromUserAction) {
        return audio.play().then(function () {
          unlocked = true;
          setMusicLabel("Pause musique");
        }).catch(function () {
          setMusicLabel(fromUserAction ? "Musique bloquee" : "Activer musique");
        });
      }

      function nextTrack() {
        current = Math.floor(Math.random() * tracks.length);
        loadTrack();
        tryPlay(false);
      }

      audio.addEventListener("ended", nextTrack);
      loadTrack();
      setMusicLabel("Musique");

      audioButton.addEventListener("click", function () {
        if (audio.paused) {
          tryPlay(true);
        } else {
          audio.pause();
          setMusicLabel("Musique");
        }
      });
    } else if (audioButton) {
      audioButton.textContent = "Aucune musique locale";
      audioButton.disabled = true;
    }

    if (!previewMode) {
      document.querySelectorAll("a[href$='.html'], a[href*='.html?']").forEach(function (link) {
        if (link.target) return;
        link.addEventListener("click", function () {
          document.documentElement.classList.add("pascal-leaving");
        });
      });
    }
  });
}());
