/* MASAFY residency application — fills district select, issues a provisional permit. */

function fillDistricts() {
  const sel = document.getElementById("f-district");
  if (!sel) return;
  fetch("data/residents.json?v=2")
    .then(r => r.json())
    .then(data => {
      const lang = window.MASAFY_I18N.currentLang();
      data.districts.forEach(d => {
        const o = document.createElement("option");
        o.value = d.id;
        o.textContent = window.MASAFY_I18N.resolve(lang, "dist." + d.id + ".n");
        sel.appendChild(o);
      });
    });
}

function makePermitId() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return "MO-J05-" + n;
}

function issuePermit(e) {
  e.preventDefault();
  const lang = window.MASAFY_I18N.currentLang();
  const get = id => document.getElementById(id).value.trim();
  const districtSel = document.getElementById("f-district");
  const districtName = districtSel.options[districtSel.selectedIndex].textContent;

  document.getElementById("p-name").textContent = get("f-name") || "—";
  document.getElementById("p-email").textContent = get("f-email") || "—";
  document.getElementById("p-origin").textContent = get("f-origin") || "—";
  document.getElementById("p-skill").textContent = get("f-skill") || "—";
  document.getElementById("p-district").textContent = districtName;
  document.getElementById("p-id").textContent = makePermitId();
  document.getElementById("p-issued-v").textContent = new Date().toISOString().slice(0, 10);

  const permit = document.getElementById("permit");
  permit.classList.add("show");
  permit.scrollIntoView({ behavior: "smooth", block: "center" });
}

document.addEventListener("DOMContentLoaded", () => {
  fillDistricts();
  const form = document.getElementById("apply-form");
  if (form) form.addEventListener("submit", issuePermit);
});
