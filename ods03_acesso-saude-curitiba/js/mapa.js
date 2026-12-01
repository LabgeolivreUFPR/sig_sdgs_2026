// Mapa interativo: camadas, pop-ups, legenda e navegação entre os três mapas.
const fmt = (n, d = 0) => Number(n).toLocaleString('pt-BR', {minimumFractionDigits: d, maximumFractionDigits: d});
const tab = rows => '<table>' + rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('') + '</table>';
const map = L.map('map', {zoomSnap: 0.25, preferCanvas: false}).fitBounds(D.bounds, {padding: [8, 8]});
map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19,
  attribution: '&copy; colaboradores do <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
const swap = r => r.map(p => [p[1], p[0]]);
const semFundo = L.layerGroup(D.rmc.map(m => L.polygon(m.g.map(swap), {color: '#000', weight: 0.8, fill: false, interactive: false})));
osm.addTo(map);
L.control.scale({imperial: false, position: 'bottomleft'}).addTo(map);
const imgs = D.img.map(src => L.imageOverlay(src, D.bounds, {opacity: 1, interactive: false}));
const limites = L.imageOverlay(D.lines, D.bounds, {interactive: false}).addTo(map);
function utm(lat, lon) {
  const a = 6378137, f = 1 / 298.257222101, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2), rad = Math.PI / 180;
  const p = lat * rad, l = (lon + 51) * rad, N = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * l;
  const M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * p - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * p)
    + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * p) - (35 * e2 ** 3 / 3072) * Math.sin(6 * p));
  return [500000 + k0 * N * (A + (1 - T + C) * A ** 3 / 6 + (5 - 18 * T + T * T + 72 * C - 58 * ep2) * A ** 5 / 120),
          10000000 + k0 * (M + N * Math.tan(p) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * A ** 4 / 24 + (61 - 58 * T + T * T + 600 * C - 330 * ep2) * A ** 6 / 720))];
}
const G = D.grid, gb = Uint8Array.from(atob(G.b64), c => c.charCodeAt(0));
map.on('click', e => {
  const [x, y] = utm(e.latlng.lat, e.latlng.lng);
  const c = Math.floor((x - G.x0) / G.res), r = Math.floor((G.y1 - y) / G.res);
  if (c < 0 || r < 0 || c >= G.nx || r >= G.ny) return;
  const b = D.bairros[gb[r * G.nx + c]]; if (!b) return;
  L.popup().setLatLng(e.latlng).setContent('<b>Bairro ' + b.n + '</b>' + tab([
    ['População (Censo 2022)', fmt(b.pop)], ['Densidade (hab./km²)', fmt(b.dens)],
    ['População a mais de 1 km de UBS', fmt(b.p1) + ' (' + fmt(b.pc1, 1) + '%)'],
    ['Índice de prioridade médio', fmt(b.idx, 2)], ['População em favelas (%)', fmt(b.fav, 1)], ['Agrupamento LISA', b.lisa]])).openOn(map);
});
const ubs = L.layerGroup(D.ubs.map(u => L.circleMarker([u.la, u.lo], {radius: 3.5, color: '#fff', weight: 1, fillColor: '#000', fillOpacity: 1})
  .bindPopup('<b>' + u.n + '</b>' + tab([['Tipo', 'Unidade Básica de Saúde'], ['Bairro', u.b], ['UPA mais próxima pela rede', u.upa], ['Distância pela rede', fmt(u.d, 1) + ' km']])))).addTo(map);
const upa = L.layerGroup(D.upa.map(u => L.marker([u.la, u.lo], {icon: L.divIcon({className: '', iconSize: [18, 18], iconAnchor: [9, 9],
  html: '<svg width="18" height="18" viewBox="0 0 18 18"><path d="M6 1h6v5h5v6h-5v5H6v-5H1V6h5z" fill="#c00000" stroke="#fff" stroke-width="1"/></svg>'})})
  .bindPopup('<b>' + u.n + '</b>' + tab([['População alocada pela rede', fmt(u.pop_rede)], ['População pelo Voronoi', fmt(u.pop_vor)],
    ['Distância média pela rede', fmt(u.dist_media_rede_km, 1) + ' km'], ['Distância máxima pela rede', fmt(u.dist_max_rede_km, 1) + ' km']])))).addTo(map);
L.control.layers({'OpenStreetMap': osm, 'Sem mapa de fundo': semFundo},
  {'Unidades Básicas de Saúde': ubs, 'Unidades de Pronto Atendimento': upa, 'Limites de bairro e município': limites},
  {collapsed: false, position: 'topright'}).addTo(map);
const S = D.s;
const sw = (img, t) => `<div class="i"><img class="sw" src="legend/${img}" alt="">${t}</div>`;
const ln = (s, t) => `<div class="i"><span class="ln" style="border-top:${s}"></span>${t}</div>`;
const pt = sw('ubs.png', 'Unidade Básica de Saúde');
const cr = sw('upa.png', 'Unidade de Pronto Atendimento');
const fx = s => s.replace('–', ' a ');
const MAPAS = [
  {t: 'Mapa 1. Cobertura da Atenção Primária à Saúde em Curitiba (PR)',
   s: `População por faixa de distância às UBS (buffers em anéis). ${fmt(S.a1.acumulado[1].pct, 1)}% da população mora a até 1 km de uma UBS em linha reta e ${fmt(S.a1.rede_1km_pct, 1)}% pela rede viária.`,
   l: '<b>Distância à UBS mais próxima</b>' + S.a1.faixas.map((f, i) => sw(`mapa1-faixa-${i}.png`, `${fx(f.faixa)}: ${fmt(f.pop)} hab. (${fmt(f.pct_pop, 1)}%)`)).join('') + pt},
  {t: 'Mapa 2. Áreas de influência das UPAs em Curitiba (PR)',
   s: `Alocação pela rede viária comparada aos polígonos de Voronoi. Distância média até a UPA: ${fmt(S.a2.dist_media_pond_rede_km, 1)} km pela rede e ${fmt(S.a2.dist_media_pond_eucl_km, 1)} km em linha reta.`,
   l: '<b>População alocada pela rede</b>' + S.a2.upas.map((u, i) => sw(`mapa2-upa-${i}.png`, `${u.upa.replace('UPA ', '')}: ${fmt(u.pop_rede)} hab.`)).join('') + sw('mapa2-limite-voronoi.png', 'Limite dos polígonos de Voronoi') + cr},
  {t: 'Mapa 3. Áreas prioritárias para a saúde pública em Curitiba (PR)',
   s: `Índice de prioridade por álgebra de mapas (acesso, densidade e vulnerabilidade social). Moran global I = ${fmt(S.a3.moran_I, 3)} (p = ${fmt(S.a3.moran_p, 3)}).`,
   l: '<b>Índice de prioridade (0 a 10)</b>' + S.a3.classes.map((c, i) => sw(`mapa3-classe-${i}.png`, `${c.classe} (${fx(c.intervalo.replace('.', ','))}): ${fmt(c.pct_pop, 1)}% da pop.`)).join('') + sw('mapa3-alto-alto.png', 'Agrupamento Alto-Alto (LISA)') + pt}
];
const Leg = L.Control.extend({onAdd() { this.d = L.DomUtil.create('div', 'leg'); return this.d; }});
const leg = new Leg({position: 'bottomright'}).addTo(map);
const Fonte = L.Control.extend({onAdd() { const d = L.DomUtil.create('div', 'fonte');
  d.innerHTML = 'SIRGAS 2000. Fontes: IBGE, Censo 2022; OpenStreetMap, 2026; Prefeitura de Curitiba. Elaboração: Victor Soares Martins, UFPR, 2026.'; return d; }});
new Fonte({position: 'bottomleft'}).addTo(map);
let cur = -1;
function show(i) {
  if (cur >= 0) map.removeLayer(imgs[cur]);
  imgs[i].addTo(map); cur = i; limites.bringToFront();
  document.querySelectorAll('#nav button[data-i]').forEach(b => b.classList.toggle('ativo', +b.dataset.i === i));
  document.getElementById('titulo').textContent = MAPAS[i].t; document.getElementById('sub').textContent = MAPAS[i].s;
  leg.d.innerHTML = MAPAS[i].l;
}
document.querySelectorAll('#nav button[data-i]').forEach(b => b.onclick = () => show(+b.dataset.i));
document.getElementById('bsobre').onclick = () => document.getElementById('sobre').style.display = 'block';
document.getElementById('fechar').onclick = () => document.getElementById('sobre').style.display = 'none';
show(0);
