/* MASAFY shared chrome — injects header & footer, runs before i18n.js */

const PAGES = [
  { href: "index.html", key: "nav.home" },
  { href: "about.html", key: "nav.about" },
  { href: "map.html", key: "nav.map" },
  { href: "infrastructure.html", key: "nav.infra" },
  { href: "residents.html", key: "nav.residents" },
  { href: "news.html", key: "nav.news" },
  { href: "feed.html", key: "nav.feed" },
  { href: "civic.html", key: "nav.civic" },
  { href: "history.html", key: "nav.history" }
];
const CTA = { href: "apply.html", key: "nav.apply" };

function currentPage() {
  const path = location.pathname.split("/").pop() || "index.html";
  return path === "" ? "index.html" : path;
}

function injectChrome() {
  const here = currentPage();

  const links = PAGES.map(p =>
    `<a href="${p.href}" data-i18n="${p.key}"${p.href === here ? ' class="active"' : ""}>${p.key}</a>`
  ).join("");

  const ctaActive = CTA.href === here ? ' active' : '';
  const header = document.querySelector("header.site");
  if (header) {
    header.innerHTML = `
      <div class="nav">
        <a class="brand" href="index.html">MASAFY<span class="dot">·</span></a>
        <button class="nav-toggle" aria-label="menu">&#9776;</button>
        <nav class="nav-links">${links}</nav>
        <a class="nav-cta${ctaActive}" href="${CTA.href}" data-i18n="${CTA.key}">${CTA.key}</a>
        <select class="lang-select" aria-label="language"></select>
      </div>`;
  }

  const footer = document.querySelector("footer.site");
  if (footer) {
    footer.innerHTML = `
      <div class="wrap">
        <div>
          <strong style="color:#fff;letter-spacing:.12em;">MASAFY</strong><br>
          <span data-i18n="footer.tagline"></span><br>
          <span data-i18n="footer.charter"></span>
        </div>
        <div style="max-width:340px;">
          <span data-i18n="footer.note"></span>
        </div>
      </div>`;
  }

  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      document.querySelector(".nav-links").classList.toggle("open");
    });
  }
}

document.addEventListener("DOMContentLoaded", injectChrome);
