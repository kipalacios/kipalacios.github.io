/* Draws every .route-map figure on the page (see _includes/blog/route-map.html). */
(function () {
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; }

  function draw(fig) {
    var data = JSON.parse(fig.querySelector('.route-map__data').textContent);
    var el = fig.querySelector('.route-map__canvas');
    var map = L.map(el, { scrollWheelZoom: false, tap: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    var colors = {}, layers = {}, all = L.featureGroup().addTo(map);
    data.days.forEach(function (d) { colors[d.day] = d.color; layers[d.day] = L.featureGroup(); });

    data.days.forEach(function (d) {
      var pts = data.routes[String(d.day)];
      if (pts) L.polyline(pts, { color: d.color, weight: 4, opacity: 0.85, dashArray: d.dashed ? '6 8' : null }).addTo(layers[d.day]);
    });
    data.stops.forEach(function (s) {
      var icon = L.divIcon({ className: 'route-map__pin', html: '<span style="background:' + colors[s.day] + '">' + s.n + '</span>', iconSize: [26, 26], iconAnchor: [13, 13] });
      L.marker([s.lat, s.lng], { icon: icon, title: s.name, keyboard: true })
        .bindPopup('<strong>' + esc(s.n + '. ' + s.name) + '</strong><br><em>Day ' + s.day + '</em><br>' + esc(s.note))
        .addTo(layers[s.day]);
    });
    Object.keys(layers).forEach(function (k) { layers[k].addTo(all); });
    map.fitBounds(all.getBounds(), { padding: [20, 20] });

    fig.querySelectorAll('.route-map__day').forEach(function (btn) {
      btn.addEventListener('click', function () {
        fig.querySelectorAll('.route-map__day').forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', b === btn); });
        var day = btn.dataset.day;
        Object.keys(layers).forEach(function (k) {
          var on = day === 'all' || day === k;
          if (on && !all.hasLayer(layers[k])) all.addLayer(layers[k]);
          if (!on && all.hasLayer(layers[k])) all.removeLayer(layers[k]);
        });
        map.flyToBounds((day === 'all' ? all : layers[day]).getBounds(), { padding: [30, 30], duration: 0.6, maxZoom: 13 });
      });
    });
  }

  function init() { if (window.L) document.querySelectorAll('.route-map').forEach(draw); }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
