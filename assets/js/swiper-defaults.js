// Set defaults before the Swiper bundle registers and initializes the elements.
for (const slider of document.querySelectorAll("swiper-container:not([loop]):not([rewind])")) {
  if (slider.querySelectorAll(":scope > swiper-slide").length > 1) {
    slider.setAttribute("loop", "true");
  }
}
