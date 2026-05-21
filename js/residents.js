/* MASAFY residents page — loads residents.json, renders cards with district filter. */

let RESIDENTS = null;
let DISTRICTS = null;
let activeDistrict = "all";

function langPick(obj, base) {
  const lang = window.MASAFY_I18N.currentLang();
  return obj[base + "_" + lang] || obj[base + "_en"] || obj[base + "_ja"] || "";
}

function districtName(id) {
  const lang = window.MASAFY_I18N.currentLang();
  return window.MASAFY_I18N.resolve(lang, "dist." + id + ".n");
}

function initials(name) {
  return name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function renderFilters() {
  const row = document.getElementById("filter-row");
  if (!row) return;
  const lang = window.MASAFY_I18N.currentLang();
  let html = `<button class="filter-btn${activeDistrict === "all" ? " active" : ""}" data-d="all">`
    + window.MASAFY_I18N.resolve(lang, "res.filter_all") + `</button>`;
  DISTRICTS.forEach(d => {
    html += `<button class="filter-btn${activeDistrict === d.id ? " active" : ""}" data-d="${d.id}">`
      + districtName(d.id) + `</button>`;
  });
  row.innerHTML = html;
  row.querySelectorAll(".filter-btn").forEach(b => {
    b.addEventListener("click", () => {
      activeDistrict = b.getAttribute("data-d");
      renderFilters();
      renderCards();
    });
  });
}

function renderCards() {
  const grid = document.getElementById("residents-grid");
  if (!grid) return;
  const lang = window.MASAFY_I18N.currentLang();
  const joinedLabel = window.MASAFY_I18N.resolve(lang, "res.joined");
  const diaryLabel = window.MASAFY_I18N.resolve(lang, "res.diary");
  const list = RESIDENTS.filter(r => activeDistrict === "all" || r.district === activeDistrict);

  grid.innerHTML = list.map(r => {
    const name = (lang === "ja") ? r.name_ja : r.name;
    const origin = (lang === "ja") ? r.origin_ja : r.origin_en;
    const job = (lang === "ja") ? r.job_ja : r.job_en;
    const ageStr = (lang === "ja") ? (r.age + "歳") : ("Age " + r.age);
    const bio = langPick(r, "bio");
    const diary = r.diary.map(e => `
      <div class="diary-entry">
        <div class="diary-date">${e.date}</div>
        <div class="diary-text">${(lang === "ja" ? e.ja : e.en) || e.en}</div>
      </div>`).join("");
    const ini = initials(r.name);
    return `
      <div class="card resident-card">
        <div class="avatar avatar-img"><img src="assets/avatars/${r.id}.webp?v=3" alt="" loading="lazy" onerror="this.parentNode.classList.remove('avatar-img');this.parentNode.textContent='${ini}'"></div>
        <h3>${name}</h3>
        <div class="resident-job">${job}</div>
        <div class="resident-meta">${ageStr} · ${origin} · ${joinedLabel} ${r.joined} · ${districtName(r.district)}</div>
        <p style="margin-top:10px;">${bio}</p>
        <div style="margin-top:6px;font-size:.74rem;letter-spacing:.08em;color:var(--ink-faint);">${diaryLabel}</div>
        ${diary}
      </div>`;
  }).join("");
}

window.onLangChange = function () {
  if (RESIDENTS) { renderFilters(); renderCards(); }
};

fetch("data/residents.json?v=2")
  .then(r => r.json())
  .then(data => {
    RESIDENTS = data.residents;
    DISTRICTS = data.districts;
    renderFilters();
    renderCards();
  })
  .catch(() => {
    const grid = document.getElementById("residents-grid");
    if (grid) grid.innerHTML = '<p style="color:var(--ink-dim)">Could not load resident data.</p>';
  });
