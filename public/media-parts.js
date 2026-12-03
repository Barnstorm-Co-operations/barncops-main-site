/** /media — swap YouTube embed to a segment range (D18 v2). No auto-advance. */
document.querySelectorAll(".media-video").forEach((root) => {
  const id = root.dataset.youtubeId;
  const iframe = root.querySelector("iframe");
  if (!id || !iframe) return;

  root.querySelectorAll(".media-parts button[data-start][data-end]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const start = btn.dataset.start;
      const end = btn.dataset.end;
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        id +
        "?start=" +
        start +
        "&end=" +
        end +
        "&rel=0";
      iframe.title = btn.textContent.trim();
      root.querySelectorAll(".media-parts button").forEach((b) => {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    });
  });
});