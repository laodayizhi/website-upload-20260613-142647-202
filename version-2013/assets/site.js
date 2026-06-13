document.addEventListener("DOMContentLoaded", function() {
    var menuButton = document.querySelector("[data-mobile-menu-button]");
    var menu = document.querySelector("[data-mobile-menu]");

    if (menuButton && menu) {
        menuButton.addEventListener("click", function() {
            menu.classList.toggle("is-open");
        });
    }

    var hero = document.querySelector("[data-hero-slider]");

    if (hero) {
        var slides = Array.prototype.slice.call(hero.querySelectorAll("[data-hero-slide]"));
        var dots = Array.prototype.slice.call(hero.querySelectorAll("[data-hero-dot]"));
        var current = 0;
        var timer = null;

        var activate = function(index) {
            current = index;
            slides.forEach(function(slide, slideIndex) {
                slide.classList.toggle("is-active", slideIndex === current);
            });
            dots.forEach(function(dot, dotIndex) {
                dot.classList.toggle("is-active", dotIndex === current);
            });
        };

        var next = function() {
            activate((current + 1) % slides.length);
        };

        dots.forEach(function(dot, dotIndex) {
            dot.addEventListener("click", function() {
                activate(dotIndex);
                if (timer) {
                    window.clearInterval(timer);
                }
                timer = window.setInterval(next, 5200);
            });
        });

        if (slides.length > 1) {
            timer = window.setInterval(next, 5200);
        }
    }

    var applySearch = function(input) {
        var scopeSelector = input.getAttribute("data-search-scope");
        var scope = scopeSelector ? document.querySelector(scopeSelector) : document;
        if (!scope) {
            return;
        }
        var cards = Array.prototype.slice.call(scope.querySelectorAll("[data-card]"));
        var empty = input.closest(".search-panel") ? input.closest(".search-panel").querySelector("[data-empty-result]") : null;
        var query = input.value.trim().toLowerCase();
        var visibleCount = 0;

        cards.forEach(function(card) {
            var haystack = ((card.getAttribute("data-title") || "") + " " + (card.getAttribute("data-meta") || "")).toLowerCase();
            var hidden = query && haystack.indexOf(query) === -1;
            card.classList.toggle("is-query-hidden", Boolean(hidden));
            if (!hidden && !card.classList.contains("is-filtered-out")) {
                visibleCount += 1;
            }
        });

        if (empty) {
            empty.classList.toggle("is-visible", visibleCount === 0);
        }
    };

    document.querySelectorAll("[data-search-input]").forEach(function(input) {
        input.addEventListener("input", function() {
            applySearch(input);
        });
    });

    document.querySelectorAll("[data-filter-group]").forEach(function(group) {
        var scopeSelector = group.getAttribute("data-search-scope");
        var scope = scopeSelector ? document.querySelector(scopeSelector) : document;
        var panel = group.closest(".search-panel");
        var input = panel ? panel.querySelector("[data-search-input]") : null;
        var cards = scope ? Array.prototype.slice.call(scope.querySelectorAll("[data-card]")) : [];
        var empty = panel ? panel.querySelector("[data-empty-result]") : null;

        group.querySelectorAll("[data-filter-value]").forEach(function(button) {
            button.addEventListener("click", function() {
                var value = button.getAttribute("data-filter-value") || "all";
                group.querySelectorAll("[data-filter-value]").forEach(function(item) {
                    item.classList.toggle("is-active", item === button);
                });
                var visibleCount = 0;
                cards.forEach(function(card) {
                    var type = card.getAttribute("data-type") || "";
                    var hidden = value !== "all" && type.indexOf(value) === -1;
                    card.classList.toggle("is-filtered-out", hidden);
                    if (!hidden && !card.classList.contains("is-query-hidden")) {
                        visibleCount += 1;
                    }
                });
                if (input) {
                    applySearch(input);
                }
                if (empty) {
                    empty.classList.toggle("is-visible", visibleCount === 0);
                }
            });
        });
    });
});
