(function () {
  const mobileToggle = document.querySelector("[data-mobile-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener("click", function () {
      mobileNav.classList.toggle("is-open");
    });
  }

  document.querySelectorAll("[data-hero-slider]").forEach(function (slider) {
    const slides = Array.from(slider.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(slider.querySelectorAll("[data-hero-dot]"));
    const prev = slider.querySelector("[data-hero-prev]");
    const next = slider.querySelector("[data-hero-next]");
    let index = slides.findIndex(function (slide) {
      return slide.classList.contains("is-active");
    });
    let timer = null;

    if (index < 0) {
      index = 0;
    }

    function show(nextIndex) {
      if (!slides.length) {
        return;
      }
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle("is-active", slideIndex === index);
      });
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === index);
      });
    }

    function start() {
      stop();
      timer = window.setInterval(function () {
        show(index + 1);
      }, 5800);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        show(Number(dot.getAttribute("data-hero-dot")) || 0);
        start();
      });
    });

    if (prev) {
      prev.addEventListener("click", function () {
        show(index - 1);
        start();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        show(index + 1);
        start();
      });
    }

    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    show(index);
    start();
  });

  document.querySelectorAll("[data-filter-scope]").forEach(function (scope) {
    const input = scope.querySelector("[data-filter-input]");
    const typeSelect = scope.querySelector("[data-type-select]");
    const reset = scope.querySelector("[data-filter-reset]");
    const cards = Array.from(scope.querySelectorAll("[data-card]"));
    const empty = scope.querySelector("[data-empty-state]");

    function applyFilter() {
      const keyword = input ? input.value.trim().toLowerCase() : "";
      const type = typeSelect ? typeSelect.value : "";
      let visible = 0;

      cards.forEach(function (card) {
        const text = (card.getAttribute("data-text") || "").toLowerCase();
        const cardType = card.getAttribute("data-type") || "";
        const matchedKeyword = !keyword || text.indexOf(keyword) !== -1;
        const matchedType = !type || cardType === type;
        const matched = matchedKeyword && matchedType;
        card.style.display = matched ? "" : "none";
        if (matched) {
          visible += 1;
        }
      });

      if (empty) {
        empty.classList.toggle("is-visible", visible === 0);
      }
    }

    if (input) {
      input.addEventListener("input", applyFilter);
    }

    if (typeSelect) {
      typeSelect.addEventListener("change", applyFilter);
    }

    if (reset) {
      reset.addEventListener("click", function () {
        if (input) {
          input.value = "";
        }
        if (typeSelect) {
          typeSelect.value = "";
        }
        applyFilter();
      });
    }
  });

  const searchForm = document.querySelector("[data-site-search]");
  const searchInput = document.querySelector("[data-search-input]");
  const searchResults = document.querySelector("[data-search-results]");
  const searchEmpty = document.querySelector("[data-search-empty]");

  if (searchForm && searchInput && searchResults && Array.isArray(window.movieIndex)) {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q") || "";
    searchInput.value = initialQuery;

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, function (char) {
        return {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          """: "&quot;",
          "'": "&#39;"
        }[char];
      });
    }

    function cardTemplate(movie) {
      return [
        "<article class="movie-card">",
        "<a class="movie-card-link" href="./" + escapeHtml(movie.file) + "">",
        "<span class="poster-wrap">",
        "<img src="" + escapeHtml(movie.cover) + "" alt="" + escapeHtml(movie.title) + " 在线观看" loading="lazy">",
        "<span class="poster-badge">" + escapeHtml(movie.year) + "</span>",
        "<span class="poster-shade"></span>",
        "<span class="poster-play">▶</span>",
        "</span>",
        "<h3 class="movie-title">" + escapeHtml(movie.title) + "</h3>",
        "<p class="movie-meta">" + escapeHtml(movie.year) + " · " + escapeHtml(movie.region) + " · " + escapeHtml(movie.genre) + "</p>",
        "<p class="movie-summary">" + escapeHtml(movie.oneLine) + "</p>",
        "</a>",
        "</article>"
      ].join("");
    }

    function render() {
      const query = searchInput.value.trim().toLowerCase();
      const source = window.movieIndex;
      const matches = query
        ? source.filter(function (movie) {
            return movie.searchText.indexOf(query) !== -1;
          })
        : source.slice(0, 80);

      searchResults.innerHTML = matches.slice(0, 240).map(cardTemplate).join("");
      if (searchEmpty) {
        searchEmpty.classList.toggle("is-visible", matches.length === 0);
      }
    }

    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const query = searchInput.value.trim();
      const url = query ? "./search.html?q=" + encodeURIComponent(query) : "./search.html";
      window.history.replaceState({}, "", url);
      render();
    });

    searchInput.addEventListener("input", render);
    render();
  }
})();
