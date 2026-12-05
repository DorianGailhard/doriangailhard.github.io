{
  const root = document.documentElement;
  const header = document.querySelector(".site-header-sticky");
  const footer = document.querySelector(".site-footer-fixed");
  const progress = document.getElementById("progress");

  function updateProgress() {
    if (footer) {
      const bounds = footer.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(root.clientHeight - bounds.top, bounds.height));
      root.style.setProperty("--site-footer-visible-height", `${visibleHeight}px`);
    }
    if (!progress) return;
    const remaining = root.scrollHeight - root.clientHeight;
    progress.value = remaining > 0 ? Math.max(0, Math.min(1, window.scrollY / remaining)) : 0;
  }

  function updateLayout() {
    root.style.setProperty("--site-header-height", `${header?.offsetHeight ?? 0}px`);
    const fixedFooter = footer && getComputedStyle(footer).position === "fixed";
    root.style.setProperty("--site-footer-height", `${fixedFooter ? footer.offsetHeight : 0}px`);
    updateProgress();
  }

  updateLayout();
  window.addEventListener("resize", updateLayout);
  if (progress || footer) window.addEventListener("scroll", updateProgress, { passive: true });

  const observer = new ResizeObserver(updateLayout);
  for (const element of [header, footer, progress && document.body]) {
    if (element) observer.observe(element);
  }
}
