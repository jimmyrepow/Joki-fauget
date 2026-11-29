/* ============================================================
   Joki Fauget — portfolio.js
   Merender filter + kartu portfolio dari JF.data, lalu menangani
   filter kategori dan modal detail.
   Isi portfolio: assets/js/data.js
   ============================================================ */
window.JF = window.JF || {};

(function (JF) {
  "use strict";

  var $$ = JF.utils.$$;
  var esc = JF.utils.escapeHtml;
  var ARROW =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CHECK_ICON =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* ---------- Preview dekoratif bila sebuah item tidak punya gambar ---------- */
  function previewMock(type) {
    if (type === "web") {
      return (
        '<div class="pf-mock">' +
        '<div class="h"></div><div class="l"></div><div class="l s"></div>' +
        '<div class="pf-cols"><span class="a"></span><span class="b"></span><span class="c"></span></div>' +
        "</div>"
      );
    }
    if (type === "dash") {
      return (
        '<div class="pf-mock">' +
        '<div class="h"></div><div class="l s"></div>' +
        '<div class="pf-bars"><span></span><span></span><span></span><span></span><span></span></div>' +
        "</div>"
      );
    }
    if (type === "table") {
      return (
        '<div class="pf-mock">' +
        '<div class="h"></div>' +
        '<div class="pf-table"><i></i><i></i><i></i><i></i><i></i></div>' +
        "</div>"
      );
    }
    if (type === "poster") {
      return (
        '<div class="pf-poster">' +
        '<div class="pf-poster-head"></div>' +
        '<div class="pf-poster-line"></div>' +
        '<div class="pf-poster-line short"></div>' +
        '<div class="pf-poster-block"></div>' +
        "</div>"
      );
    }
    if (type === "video") {
      return (
        '<div class="pf-video">' +
        '<div class="pf-video-screen"><span class="pf-play"></span></div>' +
        '<div class="pf-timeline"><i></i><i></i><i></i><i></i></div>' +
        "</div>"
      );
    }
    return (
      '<div class="pf-doc">' +
      '<div class="h"></div><div class="l"></div><div class="l"></div>' +
      '<div class="l s"></div><div class="l"></div>' +
      "</div>"
    );
  }

  function livePreview(item, modal) {
    var url = esc(item.url || "");
    var host = esc((item.url || "").replace(/^https?:\/\//, "").replace(/\/$/, ""));
    var title = esc(item.title);

    if (item.embed === false) {
      return (
        '<div class="pf-live-blocked' + (modal ? " is-modal" : "") + '">' +
        '<span class="pf-live-host">' + host + "</span>" +
        '<span class="pf-live-note">Situs ini memblokir pratinjau tertanam</span>' +
        '<a class="pf-live-open" href="' + url + '" target="_blank" rel="noopener"' +
        ' aria-label="Buka website ' + title + ' di tab baru">Buka Website Live ' + ARROW + "</a>" +
        "</div>"
      );
    }

    return (
      '<div class="pf-live-wrap' + (modal ? " is-modal" : "") + '">' +
      '<iframe class="pf-live-frame" src="' + url + '" title="Tampilan langsung ' + title +
      '" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>' +
      (modal
        ? ""
        : '<a class="pf-live-hit" href="' + url + '" target="_blank" rel="noopener"' +
          ' aria-label="Buka website ' + title + ' di tab baru"></a>') +
      "</div>"
    );
  }

  function fitLiveFrames() {
    $$(".pf-live-frame").forEach(function (frame) {
      var box = frame.parentNode;
      var w = box.clientWidth;
      var h = box.clientHeight;
      if (!w || !h) return;
      frame.style.setProperty("--pf-scale", Math.min(w / 1280, h / 800));
    });
  }

  function card(item, index, preview) {
    var action = preview
      ? (item.live
        ? '<a href="' + esc(item.url || "") + '" class="btn-preview-link" target="_blank" rel="noopener" aria-label="Buka website ' + esc(item.title) + '">Buka Website ' + ARROW + "</a>"
        : '<a href="portfolio.html" class="btn-preview-link" aria-label="Buka portfolio lengkap">Lihat Portfolio ' + ARROW + "</a>")
      : '<button type="button" class="btn-detail" aria-label="Lihat detail ' + esc(item.title) + '"' +
        ' data-title="' + esc(item.title) + '"' +
        ' data-cat="' + esc(item.categoryLabel) + '"' +
        ' data-desc="' + esc(item.desc) + '"' +
        ' data-image="' + esc(item.image || "") + '"' +
        ' data-alt="' + esc(item.alt || "") + '"' +
        ' data-points="' + esc(item.points.join("|")) + '"' +
        ' data-url="' + esc(item.url || "") + '"' +
        ' data-live="' + (item.live ? "true" : "false") + '"' +
        ' data-embed="' + (item.embed ? "true" : "false") + '">Lihat Detail</button>' +
        (item.live
          ? '<a class="pf-live-link" href="' + esc(item.url || "") + '" target="_blank" rel="noopener">Buka Website Live ' + ARROW + "</a>"
          : "");

    var visual = item.live
      ? livePreview(item, false)
      : (item.image
        ? '<img class="pf-img" src="' + esc(item.image) + '" alt="' + esc(item.alt) +
          '" width="800" height="500" loading="lazy" decoding="async" />'
        : previewMock(item.mock));

    return (
      '<div class="col-12 col-sm-6 col-lg-4 reveal' +
      (index % 3 === 1 ? " d1" : index % 3 === 2 ? " d2" : "") +
      '" data-category="' + esc(item.category) + '" data-live="' +
      (item.live ? "true" : "false") + '">' +
      '<article class="portfolio-card card-lift">' +
      '<div class="pf-preview ' + esc(item.mock || "") + '">' +
      '<span class="pf-badge' + (item.live ? " is-live" : "") + '">' +
      (item.live ? "Website Live" : "Demo Project") + "</span>" +
      visual +
      "</div>" +
      '<div class="pf-body">' +
      '<p class="pf-tag">' + esc(item.categoryLabel) + "</p>" +
      "<h3>" + esc(item.title) + "</h3>" +
      "<p>" + esc(item.desc) + "</p>" +
      action +
      "</div></article></div>"
    );
  }

  function filterButton(cat, index) {
    var active = index === 0;
    return (
      '<button type="button" class="filter-btn' + (active ? " active" : "") +
      '" data-filter="' + esc(cat.key) + '" aria-pressed="' + (active ? "true" : "false") +
      '">' + esc(cat.label) + "</button>"
    );
  }

  function render() {
    var bar = document.getElementById("filterBar");
    var grid = document.getElementById("portfolioGrid");

    if (bar) {
      bar.innerHTML = JF.data.categories.map(filterButton).join("");
    }
    if (grid) {
      grid.innerHTML = JF.data.portfolio
        .map(function (item, index) { return card(item, index, false); })
        .join("");
    }

    var previewGrid = document.getElementById("portfolioPreviewGrid");
    if (previewGrid) {
      previewGrid.innerHTML = JF.data.portfolio
        .slice(0, 3)
        .map(function (item, index) { return card(item, index, true); })
        .join("");
    }

    requestAnimationFrame(fitLiveFrames);
  }

  /* ---------- Filter ---------- */
  function initFilter() {
    var bar = document.getElementById("filterBar");
    var grid = document.getElementById("portfolioGrid");
    var empty = document.getElementById("pfEmpty");
    if (!bar || !grid) return;

    var total = JF.data.portfolio.length;

    bar.addEventListener("click", function (event) {
      var button = event.target.closest(".filter-btn");
      if (!button) return;

      var filter = button.getAttribute("data-filter");

      $$(".filter-btn", bar).forEach(function (other) {
        other.classList.remove("active");
        other.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      var shown = 0;
      $$("#portfolioGrid > [data-category]").forEach(function (column) {
        var isLiveFilter = filter === "live";
        var match =
          filter === "all" ||
          (isLiveFilter
            ? column.getAttribute("data-live") === "true"
            : column.getAttribute("data-category") === filter);

        column.classList.toggle("hide", !match);

        if (match) {
          shown++;
          column.classList.remove("in");
          void column.offsetWidth;
          column.classList.add("in");
        }
      });

      if (empty) {
        empty.textContent = shown
          ? "Menampilkan " + shown + " dari " + total + " contoh project."
          : "Belum ada contoh pada kategori ini.";
      }
    });
  }

  /* ---------- Modal detail ---------- */
  function initModal() {
    var modalEl = document.getElementById("pfModal");
    if (!modalEl || !window.bootstrap) return;

    var modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    var title = document.getElementById("pfModalTitle");
    var cat = document.getElementById("pfModalCat");
    var desc = document.getElementById("pfModalDesc");
    var preview = document.getElementById("pfModalPreview");
    var list = document.getElementById("pfModalPoints");
    var liveLink = document.getElementById("pfModalLive");
    if (!title || !cat || !desc || !list) return;

    modalEl.addEventListener("shown.bs.modal", fitLiveFrames);

    document.addEventListener("click", function (event) {
      var button = event.target.closest(".btn-detail");
      if (!button || !button.hasAttribute("data-title")) return;

      title.textContent = button.getAttribute("data-title") || "";
      cat.textContent = button.getAttribute("data-cat") || "";
      desc.textContent = button.getAttribute("data-desc") || "";

      if (liveLink) {
        var liveUrl = button.getAttribute("data-url") || "";
        if (liveUrl) {
          liveLink.href = liveUrl;
          liveLink.classList.remove("d-none");
        } else {
          liveLink.classList.add("d-none");
          liveLink.removeAttribute("href");
        }
      }

      if (preview) {
        preview.textContent = "";
        if (button.getAttribute("data-live") === "true") {
          preview.innerHTML = livePreview(
            {
              url: button.getAttribute("data-url") || "",
              title: button.getAttribute("data-title") || "",
              embed: button.getAttribute("data-embed") === "true"
            },
            true
          );
          requestAnimationFrame(fitLiveFrames);
        } else {
          var source = button.getAttribute("data-image") || "";
          if (source) {
            var image = document.createElement("img");
            image.className = "pf-modal-img";
            image.src = source;
            image.alt = button.getAttribute("data-alt") || "";
            image.width = 800;
            image.height = 500;
            image.loading = "lazy";
            preview.appendChild(image);
          }
        }
      }

      list.textContent = "";
      (button.getAttribute("data-points") || "").split("|").forEach(function (point) {
        if (!point.trim()) return;
        var item = document.createElement("li");
        var span = document.createElement("span");
        item.innerHTML = CHECK_ICON;
        span.textContent = point;
        item.appendChild(span);
        list.appendChild(item);
      });

      modal.show();
    });
  }

  JF.portfolio = {
    init: function () {
      render();
      initFilter();
      initModal();

      var timer;
      window.addEventListener("resize", function () {
        clearTimeout(timer);
        timer = setTimeout(fitLiveFrames, 120);
      });
    }
  };
})(window.JF);
