(() => {
  const initKirinjiVisual = (root) => {
    if (!root || root.dataset.kzInit === "true") return;
    root.dataset.kzInit = "true";

    // 1. ジャケット裏返し
    root.querySelectorAll(".kz-v-flip-card").forEach((card) => {
      const toggle = () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    // 2. YouTube遅延読み込み
    root.querySelectorAll(".kz-v-tv-frame").forEach((frame) => {
      const btn = frame.querySelector(".kz-v-play-btn");
      const screen = frame.querySelector(".kz-v-tv-screen");
      const videoId = frame.dataset.youtubeId;
      if (!btn || !screen || !videoId) return;

      btn.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;
        iframe.title = "YouTube video player";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        screen.innerHTML = "";
        screen.appendChild(iframe);
      });
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".kz-visual").forEach(initKirinjiVisual);
  });
})();