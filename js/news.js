/* MASAFY news page — reads data/news.json, renders newest first. */

let NEWS_DATA = null;

function pickLang(obj, base) {
  const lang = window.MASAFY_I18N.currentLang();
  return obj[base + "_" + lang] || obj[base + "_en"] || obj[base + "_ja"] || "";
}

function fmtDate(iso) {
  const lang = window.MASAFY_I18N.currentLang();
  try {
    return new Date(iso + "T00:00:00").toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" });
  } catch (e) { return iso; }
}

function renderNews() {
  const root = document.getElementById("news-list");
  if (!root || !NEWS_DATA) return;
  const articles = (NEWS_DATA.articles || []).slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  if (!articles.length) {
    root.innerHTML = '<p class="section-lead" style="text-align:center;" data-i18n="news.empty"></p>';
    window.MASAFY_I18N.applyI18n(window.MASAFY_I18N.currentLang());
    return;
  }
  root.innerHTML = articles.map(a => {
    const title = pickLang(a, "title");
    const body = pickLang(a, "body");
    const cat = pickLang(a, "category");
    const img = a.image ? `<img class="section-img" style="margin:14px 0 18px;" src="assets/${a.image}" alt="">` : "";
    const paras = body.split(/\n\n+/).map(p => `<p style="margin-bottom:14px;">${p}</p>`).join("");
    return `
      <article class="card" style="margin-bottom:26px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="tag" style="margin:0;">${cat}</span>
          <span style="font-family:Menlo,monospace;font-size:.78rem;color:var(--ink-faint);">${fmtDate(a.date)}</span>
        </div>
        <h2 style="color:var(--ink);font-size:1.4rem;margin-bottom:10px;letter-spacing:.02em;">${title}</h2>
        ${img}
        <div style="color:var(--ink-dim);">${paras}</div>
      </article>`;
  }).join("");
}

window.onLangChange = function () { if (NEWS_DATA) renderNews(); };

fetch("data/news.json?v=2")
  .then(r => r.ok ? r.json() : { articles: [] })
  .then(data => { NEWS_DATA = data; renderNews(); })
  .catch(() => { NEWS_DATA = { articles: [] }; renderNews(); });
