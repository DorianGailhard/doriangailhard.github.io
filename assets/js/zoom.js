// Initialize medium zoom.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee", // + 'ee' for trasparency.
  });

  // Medium Zoom's enlarged copy lives outside the slider. Dismiss it when
  // its source slide stops being active, including on keyboard navigation.
  document.addEventListener("swiperrealindexchange", (event) => {
    const zoomedImage = medium_zoom.getZoomedImage();
    if (zoomedImage?.closest("swiper-container") === event.target) {
      medium_zoom.close();
    }
  });

  // close() is ignored while the zoom-in animation is still running.
  document.addEventListener("medium-zoom:opened", (event) => {
    const image = event.target;
    const swiper = image.closest("swiper-container")?.swiper;
    if (swiper && !swiper.slides[swiper.activeIndex]?.contains(image)) {
      medium_zoom.close();
    }
  }, true);
});
