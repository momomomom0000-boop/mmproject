document.addEventListener("DOMContentLoaded", () => {
  // 1. ジャケ写クリック（Enter / Space対応）で裏面の解説カードに3D回転
  const albumStage = document.getElementById("albumJacketStage");
  if (albumStage) {
    const toggleFlip = () => {
      const flipped = albumStage.classList.toggle("is-flipped");
      albumStage.setAttribute("aria-pressed", String(flipped));
    };
    albumStage.addEventListener("click", toggleFlip);
    albumStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
  }

  // 2. レトロモニター枠クリックでYouTube埋め込みプレイヤー（iframe）を展開
  const playerBoxes = document.querySelectorAll(".kz-mv-player");
  playerBoxes.forEach((box) => {
    box.addEventListener("click", () => {
      const cover = box.querySelector(".kz-mv-cover");
      const slot = box.querySelector(".kz-mv-iframe-slot");
      const videoId = box.getAttribute("data-video-id");
      const songTitle = box.getAttribute("data-song-title") || "YouTube";

      if (!slot || !videoId || slot.dataset.loaded === "true") return;

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = `${songTitle} - YouTube video player`;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;

      slot.appendChild(iframe);
      slot.dataset.loaded = "true";

      if (cover) cover.classList.add("is-hidden");
      slot.classList.remove("is-hidden");
    });
  });

  // 3. スクロールに応じたセクションのフェードイン演出
  const revealTargets = document.querySelectorAll(".kz-reveal");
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

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
});