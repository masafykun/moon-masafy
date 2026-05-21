/* MASAFY city map — Leaflet, pan/zoom over a generated top-down map image,
   with SVG district pins and i18n-aware popups. */

const SIZE = 1000;
const DISTRICT_POS = {
  "habitat-a": [0.16, 0.14],
  "habitat-b": [0.25, 0.25],
  "agri":      [0.39, 0.31],
  "power":     [0.80, 0.15],
  "plaza":     [0.50, 0.57],
  "port":      [0.35, 0.84]
};
const DISTRICT_GLYPH = {
  "habitat-a": "◉", "habitat-b": "◉", "agri": "❀",
  "power": "⚡", "plaza": "★", "port": "▲"
};

let MAP = null;
let DISTRICTS = null;
let markerLayer = null;

function pinIcon(id, label) {
  const html =
    '<div class="map-pin">' +
      '<svg class="map-pin-svg" viewBox="0 0 30 40" aria-hidden="true">' +
        '<path d="M15 0C6.7 0 0 6.7 0 15c0 10.5 15 25 15 25s15-14.5 15-25C30 6.7 23.3 0 15 0z" ' +
        'fill="#4a63c4" stroke="#ffffff" stroke-width="2"/>' +
        '<circle cx="15" cy="15" r="7.5" fill="#ffffff"/>' +
      '</svg>' +
      '<span class="map-pin-glyph">' + (DISTRICT_GLYPH[id] || "") + '</span>' +
      '<span class="map-pin-label">' + label + '</span>' +
    '</div>';
  return L.divIcon({ className: "", html: html, iconSize: [30, 40], iconAnchor: [15, 40], popupAnchor: [0, -38] });
}

function renderMarkers() {
  if (!MAP || !DISTRICTS) return;
  const lang = window.MASAFY_I18N.currentLang();
  if (markerLayer) markerLayer.remove();
  markerLayer = L.layerGroup().addTo(MAP);
  DISTRICTS.forEach(d => {
    const pos = DISTRICT_POS[d.id];
    if (!pos) return;
    const name = window.MASAFY_I18N.resolve(lang, "dist." + d.id + ".n");
    const desc = window.MASAFY_I18N.resolve(lang, "dist." + d.id + ".d");
    const m = L.marker([SIZE * (1 - pos[1]), SIZE * pos[0]], { icon: pinIcon(d.id, name) });
    m.bindPopup('<strong>' + name + '</strong><br>' + desc, { minWidth: 210, maxWidth: 260 });
    m.addTo(markerLayer);
  });
}

window.onLangChange = renderMarkers;

document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("map");
  if (!el || typeof L === "undefined") return;
  const bounds = [[0, 0], [SIZE, SIZE]];
  MAP = L.map(el, {
    crs: L.CRS.Simple,
    minZoom: -1, maxZoom: 2, zoomSnap: 0.25,
    maxBounds: bounds, maxBoundsViscosity: 1.0,
    attributionControl: false
  });
  L.imageOverlay("assets/city-map.webp", bounds).addTo(MAP);
  MAP.fitBounds(bounds);

  fetch("data/residents.json?v=2")
    .then(r => r.json())
    .then(data => { DISTRICTS = data.districts; renderMarkers(); })
    .catch(() => {});
});
