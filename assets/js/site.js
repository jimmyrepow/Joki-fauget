/* ============================================================
   Joki Fauget — site.js
    Menyuntikkan nilai dari config.js ke dalam halaman:
      [data-site="..."]            -> teks dari config.site
      [data-contact="..."]         -> teks dari config.contact
      [data-link="instagram"]      -> href profil Instagram
      [data-link="whatsapp"]       -> href wa.me (disembunyikan bila kosong)
      [data-link="tel"]            -> href tel: nomor WhatsApp
    data-service pada tautan WhatsApp mengisi pesan sesuai kategori.
    Jadi mengubah nomor, brand, tahun, atau sosial cukup di config.js.
   ============================================================ */
window.JF = window.JF || {};

(function (JF) {
  "use strict";

  var $$ = JF.utils.$$;

  function applyText(attribute, source) {
    $$("[" + attribute + "]").forEach(function (el) {
      var key = el.getAttribute(attribute);
      var value = source[key];
      if (value !== undefined && value !== null && value !== "") {
        el.textContent = value;
      }
    });
  }

  function initText() {
    var site = JF.config.site;
    var year = site.year || String(new Date().getFullYear());

    applyText("data-site", {
      name: site.name,
      tagline: site.tagline,
      description: site.description,
      note: site.note,
      footerTag: site.footerTag,
      year: year
    });

    applyText("data-contact", {
      instagramHandle: JF.config.contact.instagramHandle,
      whatsappDisplay: JF.config.contact.whatsappDisplay,
      email: JF.config.contact.email
    });

    if (
      document.body.getAttribute("data-page") === "home" &&
      site.title
    ) {
      document.title = site.title;
    }
  }

  function initInstagram() {
    var handle = JF.config.contact.instagram;
    $$('[data-link="instagram"]').forEach(function (el) {
      if (handle) el.setAttribute("href", "https://instagram.com/" + handle);
    });
  }

  function initWhatsApp() {
    var links = $$('[data-link="whatsapp"]');
    if (!links.length) return;

    links.forEach(function (el) {
      var service = el.getAttribute("data-service");
      var url = service
        ? JF.utils.waLink(JF.utils.serviceMessage(service))
        : JF.utils.waLink();

      if (url) {
        el.setAttribute("href", url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      } else {
        /* Nomor belum diisi: sembunyikan agar tidak ada nomor palsu */
        el.hidden = true;
        el.setAttribute("aria-hidden", "true");
      }
    });
  }

  function initTel() {
    var url = JF.utils.telLink();
    $$('[data-link="tel"]').forEach(function (el) {
      if (url) el.setAttribute("href", url);
      else el.setAttribute("aria-disabled", "true");
    });
  }

  JF.site = {
    init: function () {
      initText();
      initInstagram();
      initWhatsApp();
      initTel();
    }
  };
})(window.JF);
