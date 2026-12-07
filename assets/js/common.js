{
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    const updateVisibility = () => {
      backToTop.inert = window.scrollY < 1;
    };

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("pageshow", updateVisibility);
    updateVisibility();

    backToTop.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      window.scrollTo({ top: 0 });
    });
  }
}

$(document).ready(function () {
  const newsToggle = document.querySelector("[data-news-toggle]");
  if (newsToggle) {
    const newsTable = document.getElementById(newsToggle.getAttribute("aria-controls"));
    const extraRows = newsTable.querySelectorAll("[data-extra-news]");
    const label = newsToggle.querySelector("span");
    extraRows.forEach((row) => {
      row.inert = true;
    });
    newsTable.classList.add("news-collapsible");
    newsToggle.hidden = false;
    newsToggle.addEventListener("click", () => {
      const expanded = newsToggle.getAttribute("aria-expanded") === "false";
      extraRows.forEach((row) => {
        row.inert = !expanded;
      });
      newsToggle.setAttribute("aria-expanded", String(expanded));
      label.textContent = expanded ? "Show less news" : "Show all news";
    });
  }

  // add toggle functionality to abstract, award and bibtex buttons
  $("a.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.award").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
      offset: 100,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });

  if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const sections = [
      ".post-header:not(.home-hero .post-header)",
      ".home-hero",
      ".home-page article > h2",
      ".news:not(.latest-posts) .table-responsive",
      ".latest-posts",
      ".bibliography > li",
      ".cv-section",
      ".post-list > li",
      ".projects .card",
      ".course-item",
      "#markdown-content > h3",
      "#markdown-content > .row",
      ".post:not(.home-page):not(.cv-page) > article > h4",
      ".post:not(.home-page):not(.cv-page) > article > ul:not(.post-list)",
    ];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("section-awaiting-view");
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -24px 0px" });
    document.querySelectorAll(sections.join(", ")).forEach((section) => {
      // Content already on screen should never blink as the observer starts.
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        section.classList.add("section-reveal", "section-awaiting-view");
        observer.observe(section);
      }
    });
  }
});
