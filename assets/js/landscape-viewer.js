{
  const gallery = document.querySelector(".landscape-gallery");
  const dialog = document.querySelector(".landscape-viewer");
  const slides = dialog.querySelector("swiper-container");
  const compact = window.matchMedia("(max-width: 767.98px)");
  const portrait = window.matchMedia("(max-width: 767.98px) and (orientation: portrait)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const direction = () => (portrait.matches ? "vertical" : "horizontal");

  gallery.addEventListener("click", (event) => {
    const preview = event.target.closest(".landscape-preview");
    if (!preview) return;

    // Handle preview clicks here so Medium Zoom's document handler cannot
    // also open an image it previously attached on a wider viewport.
    event.stopPropagation();
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    if (!compact.matches) {
      if (typeof medium_zoom === "undefined") return;
      event.preventDefault();
      const image = preview.querySelector("img");
      medium_zoom.attach(image).open({ target: image });
      return;
    }

    if (!dialog.showModal || !slides.initialize) return;
    event.preventDefault();
    const index = Number(preview.dataset.screenshotIndex);
    dialog.showModal();
    if (slides.swiper) {
      slides.swiper.changeDirection(direction(), false);
      slides.swiper.update();
      slides.swiper.slideToLoop(index, 0);
      return;
    }

    Object.assign(slides, {
      initialSlide: index,
      direction: direction(),
      speed: reducedMotion.matches ? 0 : 300,
      navigation: {
        prevEl: dialog.querySelector(".landscape-viewer-prev"),
        nextEl: dialog.querySelector(".landscape-viewer-next"),
      },
      mousewheel: { enabled: true, eventsTarget: ".landscape-viewer", thresholdDelta: 6 },
    });
    slides.initialize();
  });

  async function closeViewer() {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;

    // Keep the dialog in the top layer and the page locked until the fade ends.
    dialog.classList.add("is-closing");
    const fade = dialog.getAnimations().find((animation) => animation.transitionProperty === "opacity");
    if (fade) await fade.finished.catch(() => {});
    dialog.close();
    dialog.classList.remove("is-closing");
  }

  dialog.querySelector(".landscape-viewer-close").addEventListener("click", closeViewer);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeViewer();
  });
  document.addEventListener(
    "keydown",
    (event) => {
      if (!dialog.open) return;
      const previous = event.key === "ArrowLeft" || (portrait.matches && event.key === "ArrowUp");
      const next = event.key === "ArrowRight" || (portrait.matches && event.key === "ArrowDown");
      if (!previous && !next) return;
      event.preventDefault();
      event.stopPropagation();
      if (dialog.classList.contains("is-closing")) return;
      if (previous) slides.swiper.slidePrev();
      else slides.swiper.slideNext();
    },
    { capture: true }
  );

  portrait.addEventListener("change", () => {
    if (dialog.open) slides.swiper.changeDirection(direction());
  });
  reducedMotion.addEventListener("change", () => {
    if (slides.swiper) slides.swiper.params.speed = reducedMotion.matches ? 0 : 300;
  });
}
