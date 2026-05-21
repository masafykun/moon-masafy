/* MASAFY social feed — reads data/feed.json + residents for author info, Twitter-like timeline. */

let FEED_DATA = null;
let RESIDENTS_INDEX = null;

function pickLang(obj, base) {
  const lang = window.MASAFY_I18N.currentLang();
  return obj[base + "_" + lang] || obj[base + "_en"] || obj[base + "_ja"] || "";
}

function fmtAgo(iso) {
  const lang = window.MASAFY_I18N.currentLang();
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (isNaN(diff)) return iso;
  if (diff < 60) return lang === "ja" ? "今" : "now";
  if (diff < 3600) return Math.floor(diff / 60) + (lang === "ja" ? "分前" : "m");
  if (diff < 86400) return Math.floor(diff / 3600) + (lang === "ja" ? "時間前" : "h");
  return Math.floor(diff / 86400) + (lang === "ja" ? "日前" : "d");
}

function initials(name) {
  return (name || "?").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function renderFeed() {
  const root = document.getElementById("feed-list");
  if (!root || !FEED_DATA) return;
  const lang = window.MASAFY_I18N.currentLang();
  const posts = (FEED_DATA.posts || []).slice().sort((a, b) => (b.ts || "").localeCompare(a.ts || ""));
  if (!posts.length) {
    root.innerHTML = '<p class="section-lead" style="text-align:center;" data-i18n="feed.empty"></p>';
    window.MASAFY_I18N.applyI18n(window.MASAFY_I18N.currentLang());
    return;
  }
  root.innerHTML = posts.map(p => {
    const a = (RESIDENTS_INDEX && RESIDENTS_INDEX[p.author_id]) || {};
    const name = (lang === "ja") ? (a.name_ja || a.name || "?") : (a.name || a.name_ja || "?");
    const job = (lang === "ja") ? (a.job_ja || a.job_en || "") : (a.job_en || a.job_ja || "");
    const text = pickLang(p, "text");
    const img = p.image ? `<img class="section-img" style="margin-top:12px;" src="assets/${p.image}" alt="">` : "";
    const ini = initials(a.name || "?");
    const avatarInner = p.author_id
      ? `<img src="assets/avatars/${p.author_id}.webp?v=3" alt="" loading="lazy" onerror="this.parentNode.classList.remove('avatar-img');this.parentNode.textContent='${ini}'">`
      : ini;
    const avatarCls = p.author_id ? "avatar avatar-img" : "avatar";
    return `
      <article class="card" style="margin-bottom:18px;">
        <header style="display:flex;gap:12px;align-items:center;margin-bottom:10px;">
          <div class="${avatarCls}" style="width:44px;height:44px;font-size:1rem;margin:0;">${avatarInner}</div>
          <div style="flex:1;min-width:0;">
            <div style="color:var(--ink);font-weight:700;">${name}</div>
            <div style="color:var(--ink-faint);font-size:.78rem;">${job} · ${fmtAgo(p.ts)}</div>
          </div>
        </header>
        <div style="color:var(--ink-dim);white-space:pre-wrap;">${text}</div>
        ${img}
      </article>`;
  }).join("");
}

window.onLangChange = function () { if (FEED_DATA) renderFeed(); };

Promise.all([
  fetch("data/feed.json?v=2").then(r => r.ok ? r.json() : { posts: [] }).catch(() => ({ posts: [] })),
  fetch("data/residents.json?v=2").then(r => r.json()).catch(() => ({ residents: [] }))
]).then(([feed, res]) => {
  FEED_DATA = feed;
  RESIDENTS_INDEX = {};
  (res.residents || []).forEach(r => { RESIDENTS_INDEX[r.id] = r; });
  renderFeed();
});
