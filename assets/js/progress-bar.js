{
  const root = document.documentElement;
  const header = document.querySelector(".site-header-sticky");
  const progress = document.getElementById("progress");

  function updateProgress() {
    if (!progress) return;
    const remaining = root.scrollHeight - root.clientHeight;
    progress.value = remaining > 0 ? Math.max(0, Math.min(1, window.scrollY / remaining)) : 0;
  }

  function updateLayout() {
    root.style.setProperty("--site-header-height", `${header?.offsetHeight ?? 0}px`);
    updateProgress();
  }

  updateLayout();
  window.addEventListener("resize", updateLayout);
  if (progress) window.addEventListener("scroll", updateProgress, { passive: true });

  const observer = new ResizeObserver(updateLayout);
  for (const element of [header, progress && document.body]) {
    if (element) observer.observe(element);
  }
}
